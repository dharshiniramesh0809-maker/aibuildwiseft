import { createServerFn } from "@tanstack/react-start";
import { streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import { describeAiError } from "./ai.server";

const RECOGNITION_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["material", "visible_type", "confidence", "observations"],
  properties: {
    material: {
      type: "string",
      enum: ["cement", "steel", "bricks", "sand", "blue-metal", "tiles", "unknown"],
      description: "The building material shown, or unknown if it is none of these or cannot be told.",
    },
    visible_type: {
      type: "string",
      description:
        "Specific type only if it is visually identifiable (for example M-Sand, river sand, red clay brick, 20 mm aggregate, TMT bar, vitrified tile). Empty string if it cannot be told from the picture.",
    },
    confidence: { type: "number", description: "Confidence from 0 to 1 that the material is correct." },
    observations: {
      type: "string",
      description: "One or two short sentences describing what is visible that supports the answer.",
    },
  },
} as const;

const recognitionResult = z.object({
  material: z.enum(["cement", "steel", "bricks", "sand", "blue-metal", "tiles", "unknown"]),
  visible_type: z.string(),
  confidence: z.number(),
  observations: z.string(),
});

export type RecognitionResult = z.infer<typeof recognitionResult>;
export type RecognitionResponse = { ok: true; result: RecognitionResult } | { ok: false; error: string };

export const identifyMaterial = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        image: z
          .string()
          .max(4_000_000)
          .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/),
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<RecognitionResponse> => {
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        reasoning: { effort: "low" },
        instructions:
          "You identify building materials in photos for a home construction website. Look only at the picture content. Choose exactly one of: cement (bags or powder), steel (TMT reinforcement bars, rods), bricks (clay, fly ash, AAC or concrete blocks), sand, blue-metal (crushed stone / coarse aggregate / gravel), tiles. If the photo shows none of these, shows several mixed materials with no clear main subject, or is too unclear, answer unknown with low confidence. Never guess.",
        input: [
          {
            role: "user",
            content: [
              { type: "input_text", text: "Which building material is shown in this photo?" },
              { type: "input_image", image_url: data.image, detail: "auto" },
            ],
          },
        ],
        text: { format: { type: "json_schema", name: "material_recognition", schema: RECOGNITION_SCHEMA, strict: true } },
      });

      let text = "";
      let completed = false;
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") text += event.delta;
        else if (event.type === "response.completed") completed = true;
      }
      if (!completed) return { ok: false, error: "The AI did not finish analysing the photo. Please try again." };
      const parsed = recognitionResult.safeParse(JSON.parse(text));
      if (!parsed.success) return { ok: false, error: "The AI returned an unreadable result. Please try again." };
      return { ok: true, result: parsed.data };
    } catch (err) {
      return { ok: false, error: describeAiError(err) };
    }
  });
