import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Calculator, Camera, Layers } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BuildWise AI – Build Your Dream Home with Smart AI Assistance" },
      {
        name: "description",
        content:
          "Estimate your house construction budget, compare building material costs, identify materials from photos and ask an AI construction assistant.",
      },
      { property: "og:title", content: "BuildWise AI – AI-Based Building Material Cost Analyser" },
      {
        property: "og:description",
        content: "Smart AI help for construction budgets, material prices and building guidance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

const HIGHLIGHTS = [
  { icon: Calculator, title: "Cost Estimator", text: "Budget for 1 to 5 BHK homes in seconds." },
  { icon: Layers, title: "Material Analyser", text: "Compare low, medium and high quality options." },
  { icon: Bot, title: "AI Chatbot", text: "Ask construction questions in plain language." },
  { icon: Camera, title: "Image Recognition", text: "Identify a material from a photo." },
];

function Welcome() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col bg-navy text-navy-foreground">
      <img
        src={heroImg}
        alt="A modern house under construction at sunset"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy/85 via-navy/70 to-navy/95" />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <Logo />
        <Button
          asChild
          variant="outline"
          className="border-navy-foreground/40 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
        >
          <Link to="/login">Login / Sign In</Link>
        </Button>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        <p className="mb-4 inline-flex w-fit items-center rounded-full border border-brand/50 bg-brand/15 px-3 py-1 text-xs font-semibold tracking-wide text-brand uppercase">
          AI-Based Building Material Cost Analyser
        </p>
        <h1 className="max-w-3xl text-4xl leading-tight font-extrabold text-balance sm:text-5xl lg:text-6xl">
          Build Your Dream Home with <span className="text-brand">Smart AI Assistance.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-navy-foreground/85">
          Understand construction material prices, estimate your house budget, compare quality levels and get clear
          answers to your building questions — all in one place.
        </p>
        <p className="mt-3 max-w-2xl text-sm text-navy-foreground/70">
          BuildWise AI uses artificial intelligence to explain materials, recognise them from photos and turn a few
          simple details about your home into an approximate construction cost breakdown.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="brand" size="lg" className="h-12 px-8 text-base">
            <Link to="/login">Get Started</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-navy-foreground/40 bg-transparent px-8 text-base text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
          >
            <Link to="/login">Login / Sign In</Link>
          </Button>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-xl border border-navy-foreground/15 bg-navy/60 p-4 backdrop-blur-sm">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <h2 className="mt-2 text-base font-bold">{title}</h2>
              <p className="mt-1 text-sm text-navy-foreground/75">{text}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
