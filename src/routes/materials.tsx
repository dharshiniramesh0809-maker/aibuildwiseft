import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Minus, PlugZap, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  formatDate,
  formatRupees,
  getMaterial,
  isMaterialId,
  MATERIALS,
  PRICE_SHEET,
  TIER_LABELS,
  type Material,
  type Tier,
} from "@/lib/materials";
import { useSessionValue } from "@/lib/session";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/materials")({
  validateSearch: (search: Record<string, unknown>): { m?: string } => {
    const m = search["m"];
    return typeof m === "string" ? { m } : {};
  },
  head: () => ({
    meta: [
      { title: "Building Material Cost Analyser – BuildWise AI" },
      { name: "description", content: "Compare cement, steel, bricks, sand, blue metal and tiles across low, medium and high quality levels." },
      { property: "og:title", content: "Building Material Cost Analyser – BuildWise AI" },
      { property: "og:description", content: "Material details, brands, sample prices and three-level quality comparison." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MaterialsPage,
});

interface Note {
  id: string;
  text: string;
  date: string;
}
interface LocalPrice {
  id: string;
  city: string;
  tier: Tier;
  price: number;
  date: string;
}
const TIERS: Tier[] = ["low", "medium", "high"];

function MaterialsPage() {
  const search = Route.useSearch();
  const material = getMaterial(isMaterialId(search.m) ? search.m : "cement");

  return (
    <AppShell>
      <PageHeader
        title="Building Material Cost Analyser"
        intro="Choose a material to see what it is used for, the available types and brands, and how prices compare across three quality levels."
      />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        <nav aria-label="Materials" className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
          {MATERIALS.map((m) => (
            <Link
              key={m.id}
              to="/materials"
              search={{ m: m.id }}
              resetScroll={false}
              aria-current={m.id === material.id ? "true" : undefined}
              className={cn(
                "overflow-hidden rounded-xl border-2 bg-card text-center transition-colors",
                m.id === material.id ? "border-brand shadow-card" : "border-transparent hover:border-input",
              )}
            >
              <img src={m.image} alt="" width={1000} height={750} className="aspect-[4/3] w-full object-cover" />
              <span className="block px-1 py-2 text-sm font-semibold">{m.name}</span>
            </Link>
          ))}
        </nav>

        <p className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-lg border border-brand/40 bg-brand/10 p-4 text-sm">
          <PlugZap className="mt-0.5 size-5 text-brand" aria-hidden="true" />
          <span>
            <strong>Live market prices are not connected.</strong> {PRICE_SHEET.disclaimer} You can record the real
            price in your city below.
          </span>
        </p>

        <MaterialDetail key={material.id} material={material} />
      </div>
    </AppShell>
  );
}

function Change({ current, previous }: { current: number; previous: number }) {
  const diff = current - previous;
  if (diff === 0)
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground">
        <Minus className="size-4" aria-hidden="true" /> No change
      </span>
    );
  const pct = Math.abs((diff / previous) * 100).toFixed(1);
  const Icon = diff > 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span className="inline-flex items-center gap-1 font-medium whitespace-nowrap">
      <Icon className={cn("size-4", diff > 0 ? "text-destructive" : "text-primary")} aria-hidden="true" />
      {diff > 0 ? "Up" : "Down"} {formatRupees(Math.abs(diff))} ({pct}%)
    </span>
  );
}

function MaterialDetail({ material }: { material: Material }) {
  const [sheetDate, setSheetDate] = useState<string>(PRICE_SHEET.updated);
  const [notes, setNotes] = useSessionValue<Record<string, Note[]>>("buildwise.notes", {});
  const [localPrices, setLocalPrices] = useSessionValue<Record<string, LocalPrice[]>>("buildwise.localPrices", {});
  const [noteText, setNoteText] = useState("");
  const [city, setCity] = useState("");
  const [tier, setTier] = useState<Tier>("medium");
  const [price, setPrice] = useState("");

  const standard = material.tiers[1];
  const myNotes = notes[material.id] ?? [];
  const myPrices = localPrices[material.id] ?? [];
  const today = () => new Date().toISOString();

  const saveNote = (e: FormEvent) => {
    e.preventDefault();
    const text = noteText.trim();
    if (!text) return;
    setNotes({ ...notes, [material.id]: [{ id: crypto.randomUUID(), text, date: today() }, ...myNotes] });
    setNoteText("");
    toast.success("Note saved for this session");
  };

  const savePrice = (e: FormEvent) => {
    e.preventDefault();
    const value = Number(price);
    if (!city.trim() || !Number.isFinite(value) || value <= 0) {
      toast.error("Enter a city and a price greater than zero.");
      return;
    }
    const entry: LocalPrice = { id: crypto.randomUUID(), city: city.trim(), tier, price: value, date: today() };
    setLocalPrices({ ...localPrices, [material.id]: [entry, ...myPrices] });
    setPrice("");
    toast.success("Local price saved for this session");
  };

  return (
    <div className="space-y-8">
      <section className="grid overflow-hidden rounded-xl border bg-card shadow-card lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <img src={material.image} alt={material.name} width={1000} height={750} className="aspect-[4/3] size-full object-cover" />
        <div className="space-y-4 p-5 sm:p-7">
          <div>
            <h2 className="text-3xl font-extrabold">{material.name}</h2>
            <p className="mt-2 text-muted-foreground">{material.description}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg bg-muted p-4 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">Current price</dt>
              <dd className="font-display text-xl font-bold">{formatRupees(standard.price)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Price unit</dt>
              <dd className="font-semibold">per {material.unit}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Previous price</dt>
              <dd className="font-semibold">{formatRupees(standard.previousPrice)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Last updated</dt>
              <dd className="font-semibold">{formatDate(PRICE_SHEET.updated)}</dd>
            </div>
            <div className="col-span-2 sm:col-span-4">
              <dt className="sr-only">Price comparison</dt>
              <dd>
                <Change current={standard.price} previous={standard.previousPrice} />{" "}
                <span className="text-muted-foreground">since {formatDate(PRICE_SHEET.previous)} · medium standard, sample price</span>
              </dd>
            </div>
          </dl>
          <div>
            <h3 className="text-sm font-semibold">Used for</h3>
            <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
              {material.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold">{material.typesLabel}</h3>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {material.types.map((t) => (
                  <Badge key={t} variant="secondary">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold">Available brands</h3>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {material.brands.map((b) => (
                  <Badge key={b} variant="outline">
                    {b}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="compare">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:flex sm:items-end sm:justify-between">
          <div>
            <h2 id="compare" className="text-2xl font-bold">
              Three-Level Price Comparison
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Compare brands and prices across low, medium and high standard.</p>
          </div>
          <div className="space-y-1">
            <Label htmlFor="sheet-date" className="text-xs text-muted-foreground">
              Show prices as of
            </Label>
            <Select value={sheetDate} onValueChange={setSheetDate}>
              <SelectTrigger id="sheet-date" className="w-full sm:w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={PRICE_SHEET.updated}>{formatDate(PRICE_SHEET.updated)} (latest)</SelectItem>
                <SelectItem value={PRICE_SHEET.previous}>{formatDate(PRICE_SHEET.previous)}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quality</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Brand</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Change</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {material.tiers.map((t) => (
                <TableRow key={t.tier}>
                  <TableCell>
                    <span className="font-semibold">{TIER_LABELS[t.tier].name}</span>
                    <span className="block max-w-56 text-xs whitespace-normal text-muted-foreground">{TIER_LABELS[t.tier].note}</span>
                  </TableCell>
                  <TableCell>{t.product}</TableCell>
                  <TableCell>{t.brands.join(", ")}</TableCell>
                  <TableCell className="text-right font-display text-lg font-bold">
                    {formatRupees(sheetDate === PRICE_SHEET.updated ? t.price : t.previousPrice)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">per {material.unitShort}</TableCell>
                  <TableCell>
                    {sheetDate === PRICE_SHEET.updated ? (
                      <Change current={t.price} previous={t.previousPrice} />
                    ) : (
                      <span className="text-muted-foreground">Earlier sheet</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {PRICE_SHEET.label} · last updated {formatDate(PRICE_SHEET.updated)} · illustrative values, not verified market prices.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="local" className="rounded-xl border bg-card p-5 shadow-card">
          <h2 id="local" className="text-xl font-bold">
            Prices in your city
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Record the price a local supplier quoted for {material.name.toLowerCase()} to compare it with the sample sheet.
          </p>
          <form onSubmit={savePrice} className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="lp-city">City</Label>
              <Input id="lp-city" value={city} onChange={(e) => setCity(e.target.value)} maxLength={60} placeholder="e.g. Madurai" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lp-tier">Quality</Label>
              <Select value={tier} onValueChange={(v) => setTier(v as Tier)}>
                <SelectTrigger id="lp-tier" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIERS.map((t) => (
                    <SelectItem key={t} value={t}>
                      {TIER_LABELS[t].name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lp-price">Price in ₹ per {material.unitShort}</Label>
              <Input id="lp-price" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ""))} />
            </div>
            <Button type="submit" className="self-end">
              Save local price
            </Button>
          </form>
          {myPrices.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No local prices recorded yet.</p>
          ) : (
            <ul className="mt-4 divide-y text-sm">
              {myPrices.map((p) => {
                const sample = material.tiers[TIERS.indexOf(p.tier)]?.price ?? p.price;
                return (
                  <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="font-semibold">
                        {formatRupees(p.price)} per {material.unitShort} · {p.city}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {TIER_LABELS[p.tier].name} · {formatDate(p.date)} · sample sheet {formatRupees(sample)} (
                        {p.price === sample ? "same" : `${formatRupees(Math.abs(p.price - sample))} ${p.price > sample ? "higher" : "lower"}`})
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete local price"
                      onClick={() => setLocalPrices({ ...localPrices, [material.id]: myPrices.filter((x) => x.id !== p.id) })}
                    >
                      <Trash2 />
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section aria-labelledby="notes" className="rounded-xl border bg-card p-5 shadow-card">
          <h2 id="notes" className="text-xl font-bold">
            My notes on {material.name}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Notes are kept only until you log out or close this tab.</p>
          <form onSubmit={saveNote} className="mt-4 space-y-3">
            <Label htmlFor="note" className="sr-only">
              Note
            </Label>
            <Textarea
              id="note"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder={`e.g. Dealer near bus stand offers discount on ${material.name.toLowerCase()} for bulk orders`}
            />
            <Button type="submit" disabled={!noteText.trim()}>
              Save note
            </Button>
          </form>
          {myNotes.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No notes yet.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {myNotes.map((n) => (
                <li key={n.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-lg bg-muted p-3 text-sm">
                  <div className="min-w-0">
                    <p className="break-words whitespace-pre-wrap">{n.text}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(n.date)}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Delete note"
                    onClick={() => setNotes({ ...notes, [material.id]: myNotes.filter((x) => x.id !== n.id) })}
                  >
                    <Trash2 />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
