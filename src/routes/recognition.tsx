import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Camera, ScanSearch, TriangleAlert, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { identifyMaterial, type RecognitionResult } from "@/lib/ai.functions";
import { formatDate, formatRupees, getMaterial, PRICE_SHEET, TIER_LABELS } from "@/lib/materials";

export const Route = createFileRoute("/recognition")({
  head: () => ({
    meta: [
      { title: "AI Image Recognition – BuildWise AI" },
      { name: "description", content: "Upload or capture a photo of a building material and let AI identify it and show its details and prices." },
      { property: "og:title", content: "AI Image Recognition – BuildWise AI" },
      { property: "og:description", content: "Identify cement, steel, bricks, sand, blue metal and tiles from a photo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RecognitionPage,
});

const CONFIDENCE_THRESHOLD = 0.6;

/** Shrinks the photo in the browser so only a small JPEG is sent for analysis. */
async function toJpegDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}

function RecognitionPage() {
  const uploadRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [fileError, setFileError] = useState("");
  const identify = useServerFn(identifyMaterial);
  const analysis = useMutation({ mutationFn: (dataUrl: string) => identify({ data: { image: dataUrl } }) });

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    analysis.reset();
    setFileError("");
    if (!file.type.startsWith("image/")) return setFileError("Please choose an image file.");
    try {
      setImage(await toJpegDataUrl(file));
    } catch {
      setImage(null);
      setFileError("This image could not be opened. Please try a JPEG or PNG photo.");
    }
  };

  const response = analysis.data;

  return (
    <AppShell>
      <PageHeader
        title="AI Image Recognition"
        intro="Upload or take a photo of cement, steel, bricks, sand, blue metal or tiles. AI looks at the picture and tells you what the material is, with its details and price information."
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section className="h-fit rounded-xl border bg-card p-5 shadow-card">
          <h2 className="text-lg font-bold">1. Add a photo</h2>
          <div className="mt-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border-2 border-dashed bg-muted">
            {image ? (
              <img src={image} alt="Your uploaded material" className="size-full object-contain" />
            ) : (
              <p className="px-6 text-center text-sm text-muted-foreground">Your photo will appear here.</p>
            )}
          </div>
          <input ref={uploadRef} type="file" accept="image/*" className="sr-only" onChange={onFile} aria-label="Upload image file" tabIndex={-1} />
          <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="sr-only" onChange={onFile} aria-label="Capture image with camera" tabIndex={-1} />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => uploadRef.current?.click()}>
              <Upload /> Upload Image
            </Button>
            <Button variant="outline" onClick={() => cameraRef.current?.click()}>
              <Camera /> Camera Capture
            </Button>
          </div>
          {fileError && (
            <p role="alert" className="mt-3 text-sm font-medium text-destructive">
              {fileError}
            </p>
          )}
          <h2 className="mt-6 text-lg font-bold">2. Analyse</h2>
          <Button
            variant="brand"
            className="mt-3 h-11 w-full text-base"
            disabled={!image || analysis.isPending}
            onClick={() => image && analysis.mutate(image)}
          >
            <ScanSearch /> {analysis.isPending ? "Analysing image…" : "Analyse Image"}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            On a phone, Camera Capture opens your camera. Your photo is sent to the AI service only for this analysis
            and is not saved.
          </p>
        </section>

        <section aria-labelledby="result" aria-live="polite" className="min-w-0">
          <h2 id="result" className="text-2xl font-bold">
            Recognition Result
          </h2>
          {analysis.isPending ? (
            <p className="mt-4 rounded-xl border bg-card p-6 text-sm text-muted-foreground">AI is looking at your photo…</p>
          ) : analysis.isError ? (
            <Notice title="The photo could not be analysed" text="Please check your connection and try again." />
          ) : !response ? (
            <p className="mt-4 rounded-xl border border-dashed bg-card p-6 text-sm text-muted-foreground">
              Add a photo and press <strong className="text-foreground">Analyse Image</strong>. The identified material
              and its price information will be shown here.
            </p>
          ) : !response.ok ? (
            <Notice title="The photo could not be analysed" text={response.error} />
          ) : response.result.material === "unknown" || response.result.confidence < CONFIDENCE_THRESHOLD ? (
            <Notice
              title="We could not identify this material confidently"
              text={`${response.result.observations} Try a clearer, closer photo showing only one of: cement, steel, bricks, sand, blue metal or tiles.`}
            />
          ) : (
            <ResultCard result={response.result} materialId={response.result.material} />
          )}
        </section>
      </div>
    </AppShell>
  );
}

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div role="alert" className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-brand/50 bg-brand/10 p-5">
      <TriangleAlert className="size-6 text-brand" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}

function ResultCard({ result, materialId }: { result: RecognitionResult; materialId: Exclude<RecognitionResult["material"], "unknown"> }) {
  const m = getMaterial(materialId);
  return (
    <div className="mt-4 space-y-5 rounded-xl border bg-card p-5 shadow-card sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Material</p>
          <p className="font-display text-3xl font-extrabold">{m.name}</p>
          {result.visible_type && (
            <p className="mt-1 text-sm">
              <span className="text-muted-foreground">Type: </span>
              <span className="font-semibold">{result.visible_type}</span>
            </p>
          )}
        </div>
        <Badge className="bg-navy text-navy-foreground">{Math.round(result.confidence * 100)}% confident</Badge>
      </div>
      <p className="rounded-lg bg-muted p-3 text-sm">
        <span className="font-semibold">What the AI saw: </span>
        {result.observations}
      </p>
      <div>
        <h3 className="text-sm font-semibold">Details</h3>
        <p className="mt-1 text-sm text-muted-foreground">{m.description}</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
          {m.uses.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold">{m.typesLabel}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{m.types.join(" · ")}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Available brands</h3>
          <p className="mt-1 text-sm text-muted-foreground">{m.brands.join(" · ")}</p>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold">Price information</h3>
        <div className="mt-2 overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quality</TableHead>
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead>Unit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {m.tiers.map((t) => (
                <TableRow key={t.tier}>
                  <TableCell className="font-medium">{TIER_LABELS[t.tier].name}</TableCell>
                  <TableCell>{t.product}</TableCell>
                  <TableCell className="text-right font-semibold">{formatRupees(t.price)}</TableCell>
                  <TableCell className="whitespace-nowrap">per {m.unitShort}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {PRICE_SHEET.label} · last updated {formatDate(PRICE_SHEET.updated)} · illustrative values, not verified market prices.
        </p>
      </div>
      <Button asChild variant="brand">
        <Link to="/materials" search={{ m: m.id }}>
          Open in Material Analyser
        </Link>
      </Button>
    </div>
  );
}
