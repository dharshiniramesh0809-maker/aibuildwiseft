import { createFileRoute } from "@tanstack/react-router";
import { streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import { CHAT_INSTRUCTIONS, describeAiError } from "@/lib/ai.server";

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000) }))
    .min(1)
    .max(40),
});

// Streams newline-delimited JSON: {"t":"d","v":"text"} for text, {"t":"e","v":"message"} for an error.
export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = bodySchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });

        const encoder = new TextEncoder();
        const line = (t: "d" | "e", v: string) => encoder.encode(`${JSON.stringify({ t, v })}\n`);

        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              const stream = await streamResponse(
                {
                  model: "openai/gpt-6-astra",
                  reasoning: { effort: "low" },
                  instructions: CHAT_INSTRUCTIONS,
                  input: parsed.data.messages.map((m) =>
                    m.role === "user"
                      ? { role: "user" as const, content: m.content }
                      : { role: "assistant" as const, content: m.content },
                  ),
                },
                { signal: request.signal },
              );
              for await (const event of stream) {
                if (event.type === "response.output_text.delta") controller.enqueue(line("d", event.delta));
              }
            } catch (err) {
              if (!request.signal.aborted) controller.enqueue(line("e", describeAiError(err)));
            } finally {
              controller.close();
            }
          },
        });

        return new Response(body, {
          headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
