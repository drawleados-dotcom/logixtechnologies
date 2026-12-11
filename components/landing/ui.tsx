import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[75rem] px-4 md:px-8 ${className}`} {...props} />;
}

/** Pill label, as used on the live site. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted shadow-sm ring-1 ring-ink/[0.06] ${className}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-teal" />
      {children}
    </span>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  sub,
  onNavy = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  sub?: string;
  onNavy?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className={`mt-4 text-3xl font-medium md:text-5xl ${onNavy ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-base md:text-lg ${onNavy ? "text-white/75" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

type ButtonProps = ComponentProps<"a"> & { variant?: "primary" | "ghost" | "white" };

const variants = {
  primary: "bg-primary text-white hover:bg-primary/90",
  ghost: "text-ink hover:bg-muted-bg",
  white: "bg-white text-ink hover:bg-teal hover:text-white",
};

/** Pill button with the live site's trailing arrow chip. */
export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  return (
    <a
      className={`group inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-1.5 text-sm font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      <span
        aria-hidden
        className={`grid size-9 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 ${
          variant === "primary" ? "bg-white/15" : "bg-accent text-primary group-hover:bg-white/20 group-hover:text-white"
        }`}
      >
        <ArrowRight className="size-4" />
      </span>
    </a>
  );
}

export function IconBadge({ icon: Icon, tone = "navy" }: { icon: LucideIcon; tone?: "navy" | "teal" }) {
  return (
    <span
      aria-hidden
      className={`grid size-11 shrink-0 place-items-center rounded-xl ${
        tone === "teal" ? "bg-teal-50 text-teal-ink" : "bg-accent text-primary"
      }`}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`rounded-[var(--radius-card)] border border-hairline bg-white shadow-[var(--shadow-card)] ${className}`}
      {...props}
    />
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-primary">
      {children}
    </span>
  );
}

export function SoonBadge() {
  return (
    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-teal-ink">
      Coming soon
    </span>
  );
}
