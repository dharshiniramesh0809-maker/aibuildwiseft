import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9 shrink-0", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-navy" stroke="currentColor" strokeOpacity="0.15" />
      <path
        d="M12 32 32 14l20 18"
        fill="none"
        className="stroke-brand"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="18" y="38" width="7" height="12" rx="1.5" className="fill-navy-foreground" />
      <rect x="28.5" y="31" width="7" height="19" rx="1.5" className="fill-navy-foreground" />
      <rect x="39" y="24" width="7" height="26" rx="1.5" className="fill-brand" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-lg font-extrabold tracking-tight">
        BuildWise <span className="text-brand">AI</span>
      </span>
    </span>
  );
}
