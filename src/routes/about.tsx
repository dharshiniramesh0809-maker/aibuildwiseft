import { createFileRoute } from "@tanstack/react-router";
import { Bot, Calculator, Camera, Layers } from "lucide-react";
import { AppShell, PageHeader } from "@/components/AppShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us – BuildWise AI" },
      { name: "description", content: "BuildWise AI is an AI-powered construction assistance platform for material price analysis and house budget estimation." },
      { property: "og:title", content: "About Us – BuildWise AI" },
      { property: "og:description", content: "Making construction planning easier, smarter and more accessible." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

const POINTS = [
  { icon: Layers, text: "Understand construction material costs and compare product quality." },
  { icon: Calculator, text: "Estimate house construction budgets for 1 to 5 BHK homes." },
  { icon: Bot, text: "Ask construction questions and get beginner-friendly answers." },
  { icon: Camera, text: "Identify building materials through AI-based image recognition." },
];

function About() {
  return (
    <AppShell>
      <PageHeader title="About Us" intro="Project name: BuildWise AI" />
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
        <section className="rounded-xl border bg-card p-6 shadow-card sm:p-8">
          <h2 className="text-2xl font-bold">Project Description</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              BuildWise AI is an AI-powered construction assistance platform designed to simplify building material
              price analysis and house construction budget estimation.
            </p>
            <p>
              Our website helps users understand construction material costs, compare product quality, estimate house
              construction budgets, and identify building materials through AI-based image recognition.
            </p>
            <p className="rounded-lg border-l-4 border-brand bg-muted p-4 font-medium text-foreground">
              Our main objective is to make construction planning easier, smarter, and more accessible.
            </p>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-bold">What BuildWise AI offers</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl border bg-card p-4">
                <span className="flex size-10 items-center justify-center rounded-lg bg-navy text-brand">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="text-sm">{text}</p>
              </li>
            ))}
          </ul>
        </section>
        <p className="text-sm text-muted-foreground">
          BuildWise AI is a demonstration project. Cost estimates are approximate and the price list contains sample
          values, so always confirm final rates with local suppliers and contractors.
        </p>
      </div>
    </AppShell>
  );
}
