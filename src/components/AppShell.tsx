import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { clearDemoSession, SESSION_KEY, useSessionValue, type DemoSession } from "@/lib/session";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/overview", label: "Overview" },
  { to: "/estimator", label: "Cost Estimator" },
  { to: "/materials", label: "Material Analyser" },
  { to: "/chat", label: "AI Chatbot" },
  { to: "/recognition", label: "Image Recognition" },
  { to: "/about", label: "About Us" },
] as const;

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-navy-foreground/75 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground data-[status=active]:bg-navy-foreground/10 data-[status=active]:text-brand";

export function AppShell({ children, fill = false }: { children: ReactNode; fill?: boolean }) {
  const navigate = useNavigate();
  const [session, , ready] = useSessionValue<DemoSession | null>(SESSION_KEY, null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (ready && !session) void navigate({ to: "/login" });
  }, [ready, session, navigate]);

  const logout = () => {
    clearDemoSession();
    void navigate({ to: "/" });
  };

  return (
    <div className={fill ? "flex h-dvh flex-col bg-background" : "flex min-h-dvh flex-col bg-background"}>
      <header className="sticky top-0 z-40 bg-navy text-navy-foreground shadow-md print:hidden">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/overview" aria-label="BuildWise AI overview">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} className={linkClass} activeOptions={{ exact: true }}>
                {item.label}
              </Link>
            ))}
            <Button variant="brand" size="sm" className="ml-2" onClick={logout}>
              <LogOut /> Logout
            </Button>
          </nav>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground xl:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-navy bg-navy text-navy-foreground">
              <SheetTitle className="px-4 pt-4 text-navy-foreground">Menu</SheetTitle>
              <nav className="flex flex-col gap-1 px-3 pb-6" aria-label="Mobile">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`${linkClass} py-3 text-base`}
                    activeOptions={{ exact: true }}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button variant="brand" className="mt-3" onClick={logout}>
                  <LogOut /> Logout
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      {session ? (
        <main className={fill ? "flex min-h-0 flex-1 flex-col" : "flex-1"}>{children}</main>
      ) : (
        <main className="flex flex-1 items-center justify-center p-10 text-sm text-muted-foreground">
          Loading your session…
        </main>
      )}
      {!fill && (
        <footer className="border-t bg-card px-4 py-5 text-center text-xs text-muted-foreground print:hidden">
          BuildWise AI · Demonstration website. Estimates and sample prices are approximate and not contractor
          quotations.
        </footer>
      )}
    </div>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="border-b bg-card print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-3xl text-base text-muted-foreground">{intro}</p>
        {children}
      </div>
    </section>
  );
}
