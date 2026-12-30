import { createFileRoute } from "@tanstack/react-router";
import { Download, Info, Printer } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  estimate,
  estimateToCsv,
  ESTIMATOR_CONFIG,
  QUALITY_LABELS,
  type Bhk,
  type Estimate,
  type EstimateInput,
  type Quality,
} from "@/lib/estimator";
import { formatDate, formatRupees, PRICE_SHEET } from "@/lib/materials";
import { downloadBlob } from "@/lib/session";

export const Route = createFileRoute("/estimator")({
  head: () => ({
    meta: [
      { title: "Construction Cost Estimator – BuildWise AI" },
      { name: "description", content: "Estimate the construction budget and material quantities for a 1 to 5 BHK house." },
      { property: "og:title", content: "Construction Cost Estimator – BuildWise AI" },
      { property: "og:description", content: "Approximate house construction cost, labour, and material requirements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EstimatorPage,
});

const BHKS: Bhk[] = [1, 2, 3, 4, 5];
const QUALITIES: Quality[] = ["basic", "standard", "premium"];
const CHART_COLORS = ["var(--chart-2)", "var(--chart-1)", "var(--chart-3)"];
const BAR_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-4)", "var(--chart-5)", "var(--chart-3)", "var(--chart-6)", "var(--chart-7)"];

function EstimatorPage() {
  const [bhk, setBhk] = useState<Bhk>(2);
  const [city, setCity] = useState("");
  const [area, setArea] = useState(String(ESTIMATOR_CONFIG.typicalArea[2]));
  const [floors, setFloors] = useState("1");
  const [quality, setQuality] = useState<Quality>("standard");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Estimate | null>(null);

  const chooseBhk = (value: Bhk) => {
    setBhk(value);
    setArea(String(ESTIMATOR_CONFIG.typicalArea[value]));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const areaNum = Number(area);
    const floorsNum = Number(floors);
    const budgetNum = Number(budget);
    if (!city.trim()) return setError("Please enter your location or city.");
    if (!Number.isFinite(areaNum) || areaNum < 100 || areaNum > 50000)
      return setError("Please enter a built-up area between 100 and 50,000 sq ft.");
    if (!Number.isInteger(floorsNum) || floorsNum < 1 || floorsNum > 10)
      return setError("Please enter a number of floors between 1 and 10.");
    if (budget !== "" && (!Number.isFinite(budgetNum) || budgetNum <= 0))
      return setError("Please enter your budget as a positive amount, or leave it empty.");
    setError("");
    const input: EstimateInput = { bhk, city: city.trim(), area: areaNum, floors: floorsNum, quality };
    if (budget !== "") input.budget = budgetNum;
    setResult(estimate(input));
  };

  const download = () => {
    if (!result) return;
    const blob = new Blob(["\uFEFF" + estimateToCsv(result)], { type: "text/csv;charset=utf-8" });
    downloadBlob(blob, `buildwise-estimate-${result.input.bhk}bhk.csv`);
  };

  return (
    <AppShell>
      <PageHeader
        title="Construction Cost Estimator"
        intro="Tell us about the house you plan to build and get an approximate budget with the main material quantities."
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)] print:block print:p-0">
        <form onSubmit={submit} className="h-fit space-y-5 rounded-xl border bg-card p-5 shadow-card print:hidden" noValidate>
          <fieldset>
            <legend className="text-sm font-medium">House type</legend>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {BHKS.map((b) => (
                <Button
                  key={b}
                  type="button"
                  variant={bhk === b ? "default" : "outline"}
                  aria-pressed={bhk === b}
                  onClick={() => chooseBhk(b)}
                  className="px-0"
                >
                  {b} BHK
                </Button>
              ))}
            </div>
          </fieldset>
          <div className="space-y-1.5">
            <Label htmlFor="city">Location / City</Label>
            <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Coimbatore" maxLength={60} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="area">Built-up area (sq ft)</Label>
              <Input id="area" inputMode="numeric" value={area} onChange={(e) => setArea(e.target.value.replace(/[^\d.]/g, ""))} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="floors">Number of floors</Label>
              <Input id="floors" inputMode="numeric" value={floors} onChange={(e) => setFloors(e.target.value.replace(/\D/g, ""))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="quality">Construction quality</Label>
            <Select value={quality} onValueChange={(v) => setQuality(v as Quality)}>
              <SelectTrigger id="quality" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {QUALITIES.map((q) => (
                  <SelectItem key={q} value={q}>
                    {QUALITY_LABELS[q]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="budget">Your budget in ₹ (optional)</Label>
            <Input id="budget" inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))} placeholder="e.g. 2500000" />
            <p className="text-xs text-muted-foreground">We will tell you whether the estimate fits within it.</p>
          </div>
          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" variant="brand" className="h-11 w-full text-base">
            Calculate Estimate
          </Button>
        </form>

        <div className="min-w-0">
          {result ? (
            <Results result={result} onDownload={download} />
          ) : (
            <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-xl border border-dashed bg-card p-8 text-center">
              <Info className="size-8 text-brand" aria-hidden="true" />
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                Fill in the details and press <strong className="text-foreground">Calculate Estimate</strong> to see
                your approximate construction budget here.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function Results({ result, onDownload }: { result: Estimate; onDownload: () => void }) {
  const { input } = result;
  const split = [
    { name: "Material", value: result.materialCost },
    { name: "Labour", value: result.labourCost },
    { name: "Other", value: result.otherCost },
  ];
  const bars = [
    ...result.lines.map((l) => ({ name: l.name, cost: l.cost })),
    { name: "Other", cost: result.otherMaterialsCost },
  ];

  return (
    <section aria-labelledby="estimate-heading" className="space-y-6">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:flex sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 id="estimate-heading" className="text-2xl font-bold">
            Estimate for your {input.bhk} BHK house
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {input.city} · {input.area.toLocaleString("en-IN")} sq ft · {input.floors} floor{input.floors > 1 ? "s" : ""} ·{" "}
            {QUALITY_LABELS[input.quality]} · {formatRupees(result.ratePerSqft)} per sq ft
          </p>
        </div>
        <div className="flex shrink-0 gap-2 print:hidden">
          <Button variant="outline" onClick={onDownload}>
            <Download /> Download Estimate
          </Button>
          <Button variant="outline" onClick={() => window.print()}>
            <Printer /> Print Estimate
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-navy p-5 text-navy-foreground sm:col-span-3">
          <p className="text-sm text-navy-foreground/75">Estimated total construction cost</p>
          <p className="mt-1 font-display text-4xl font-extrabold text-brand">{formatRupees(result.total)}</p>
          {result.overBudgetBy !== undefined && input.budget !== undefined && (
            <p className="mt-2 text-sm">
              {result.overBudgetBy > 0
                ? `About ${formatRupees(result.overBudgetBy)} above your budget of ${formatRupees(input.budget)}.`
                : `Within your budget of ${formatRupees(input.budget)}, with about ${formatRupees(-result.overBudgetBy)} to spare.`}
            </p>
          )}
        </div>
        <Stat label="Material cost" value={formatRupees(result.materialCost)} />
        <Stat label="Labour cost" value={formatRupees(result.labourCost)} />
        <Stat label="Other costs" value={formatRupees(result.otherCost)} hint="Design, approvals, contingency" />
      </div>

      <div className="overflow-x-auto rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
              <TableHead className="text-right">Requirement</TableHead>
              <TableHead className="text-right">Sample rate</TableHead>
              <TableHead className="text-right">Approx. cost</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.lines.map((l) => (
              <TableRow key={l.id}>
                <TableCell className="font-medium">{l.name}</TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {l.quantity.toLocaleString("en-IN")} {l.unit}
                  {l.quantity === 1 ? "" : l.unit === "bag" || l.unit === "brick" ? "s" : ""}
                </TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {formatRupees(l.unitPrice)} / {l.unit}
                </TableCell>
                <TableCell className="text-right whitespace-nowrap">{formatRupees(l.cost)}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell className="font-medium">Other materials &amp; finishes</TableCell>
              <TableCell className="text-right text-muted-foreground" colSpan={2}>
                Wood, electrical, plumbing, paint
              </TableCell>
              <TableCell className="text-right whitespace-nowrap">{formatRupees(result.otherMaterialsCost)}</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3} className="font-semibold">
                Total material cost
              </TableCell>
              <TableCell className="text-right font-semibold whitespace-nowrap">{formatRupees(result.materialCost)}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      <div className="grid gap-4 xl:grid-cols-2 print:hidden">
        <figure className="rounded-xl border bg-card p-4">
          <figcaption className="text-sm font-semibold">Where the money goes</figcaption>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={split} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={2} isAnimationActive={false}>
                  {split.map((s, i) => (
                    <Cell key={s.name} fill={CHART_COLORS[i % CHART_COLORS.length] ?? "var(--chart-1)"} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatRupees(Number(v))} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </figure>
        <figure className="rounded-xl border bg-card p-4">
          <figcaption className="text-sm font-semibold">Material cost by item</figcaption>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bars} margin={{ left: 8, right: 8, top: 12 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-25} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${Math.round(Number(v) / 1000)}k`} width={44} />
                <Tooltip formatter={(v) => formatRupees(Number(v))} />
                <Bar dataKey="cost" radius={[4, 4, 0, 0]} isAnimationActive={false}>
                  {bars.map((b, i) => (
                    <Cell key={b.name} fill={BAR_COLORS[i % BAR_COLORS.length] ?? "var(--chart-1)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </figure>
      </div>

      <p className="rounded-lg border-l-4 border-brand bg-muted p-4 text-sm text-muted-foreground">
        <strong className="text-foreground">These results are approximate estimates, not final contractor quotations.</strong>{" "}
        They use general thumb rules and the sample rate sheet dated {formatDate(PRICE_SHEET.updated)}, and are not
        adjusted for prices in {input.city}. Actual costs depend on design, soil, site conditions and local rates.
      </p>
    </section>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
