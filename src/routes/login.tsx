import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import heroImg from "@/assets/hero.jpg";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SESSION_KEY, type DemoSession } from "@/lib/session";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login – BuildWise AI" },
      { name: "description", content: "Sign in to the BuildWise AI demonstration with any email and a six-digit password." },
      { property: "og:title", content: "Login – BuildWise AI" },
      { property: "og:description", content: "Sign in to explore the BuildWise AI construction tools." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!EMAIL_RE.test(cleanEmail)) return setError("Please enter a valid email address.");
    if (!/^\d{6}$/.test(password)) return setError("The password must be exactly six digits.");
    // Demo login: only the email is kept, in this browser tab, until logout or the tab closes.
    const session: DemoSession = { email: cleanEmail };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    void navigate({ to: "/overview" });
  };

  return (
    <div className="relative isolate flex min-h-dvh items-center justify-center bg-navy px-4 py-10">
      <img src={heroImg} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy/85" />
      <div className="w-full max-w-md rounded-2xl bg-card p-6 text-card-foreground shadow-card sm:p-8">
        <Link to="/" aria-label="Back to welcome page">
          <Logo />
        </Link>
        <h1 className="mt-6 text-2xl font-extrabold">Sign in to BuildWise AI</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter any valid email address and any six-digit number to continue.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className="h-11"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Six-digit password</Label>
            <Input
              id="password"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={6}
              placeholder="••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value.replace(/\D/g, "").slice(0, 6));
                setError("");
              }}
              className="h-11 tracking-[0.4em]"
            />
          </div>
          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" variant="brand" className="h-11 w-full text-base">
            Login
          </Button>
        </form>
        <p className="mt-5 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
          This is a demonstration website. Your password is not checked, stored or sent anywhere, and your email is
          kept only in this browser tab until you log out.
        </p>
      </div>
    </div>
  );
}
