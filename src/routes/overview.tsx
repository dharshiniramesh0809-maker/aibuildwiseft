import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Calculator, Camera, Layers } from "lucide-react";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { formatRupees, MATERIALS, PRICE_SHEET, formatDate } from "@/lib/materials";

export const Route = createFileRoute("/overview")({
  head: () => ({
    meta: [
      { title: "Overview – BuildWise AI" },
      { name: "description", content: "Explore the BuildWise AI cost estimator, material analyser, AI chatbot and image recognition." },
      { property: "og:title", content: "Overview – BuildWise AI" },
      { property: "og:description", content: "Everything BuildWise AI offers for planning your house construction." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Overview,
});

const FEATURES = [
  {
    to: "/estimator",
    icon: Calculator,
    title: "Construction Cost Estimator",
    text: "Enter your house type, area and quality level to get an approximate budget with material quantities.",
  },
  {
    to: "/materials",
    icon: Layers,
    title: "Building Material Cost Analyser",
    text: "See types, brands and sample prices for six key materials and compare three quality levels.",
  },
  {
    to: "/chat",
    icon: Bot,
    title: "AI Chatbot",
    text: "Ask the BuildWise AI Assistant about materials, budgets and construction basics in simple words.",
  },
  {
    to: "/recognition",
    icon: Camera,
    title: "AI Image Recognition",
    text: "Upload or take a photo of a building material and let AI tell you what it is.",
  },
] as const;

function Overview() {
  return (
    <AppShell>
      <PageHeader
        title="Welcome to BuildWise AI"
        intro="BuildWise AI helps you make better construction decisions. Plan your budget before you talk to a contractor, understand what each material is for, compare quality levels side by side, and get quick answers whenever you are unsure."
      />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6">
        <section aria-labelledby="features">
          <h2 id="features" className="text-2xl font-bold">
            What you can do
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {FEATURES.map(({ to, icon: Icon, title, text }) => (
              <article key={to} className="flex flex-col rounded-xl border bg-card p-5 shadow-card">
                <span className="flex size-12 items-center justify-center rounded-lg bg-navy text-brand">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{text}</p>
                <Button asChild variant="brand" className="mt-4 w-full">
                  <Link to={to}>
                    Explore Now <ArrowRight />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="materials">
          <h2 id="materials" className="text-2xl font-bold">
            Building Materials Available
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Prices shown are from the {PRICE_SHEET.label.toLowerCase()} last updated {formatDate(PRICE_SHEET.updated)}{" "}
            — illustrative only, not verified market rates.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MATERIALS.map((m) => (
              <article key={m.id} className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-card">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  width={1000}
                  height={750}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
                    <h3 className="text-xl font-bold">{m.name}</h3>
                    <p className="text-sm font-semibold text-primary">
                      {formatRupees(m.tiers[0].price)}–{formatRupees(m.tiers[2].price)}
                      <span className="font-normal text-muted-foreground"> / {m.unitShort}</span>
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{m.short}</p>
                  <p className="mt-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {m.typesLabel}
                  </p>
                  <p className="mt-1 flex-1 text-sm">{m.types.join(" · ")}</p>
                  <Button asChild className="mt-4 w-full">
                    <Link to="/materials" search={{ m: m.id }}>
                      View Details
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
