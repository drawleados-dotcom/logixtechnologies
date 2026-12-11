import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[75rem] px-4 md:px-8 ${className}`} {...props} />;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.14em] text-teal-ink ${className}`}>{children}</p>
  );
}

type ButtonProps = ComponentProps<"a"> & { variant?: "primary" | "secondary" | "white" | "ghost-white"; arrow?: boolean };

const variants = {
  primary: "bg-blue text-white hover:bg-blue-bright",
  secondary: "border border-hairline bg-white text-navy hover:border-blue hover:text-blue",
  white: "bg-white text-navy hover:bg-blue-50",
  "ghost-white": "border border-white/30 text-white hover:border-white hover:bg-white/5",
};

export function ButtonLink({ variant = "primary", arrow = false, className = "", children, ...props }: ButtonProps) {
  return (
    <a
      className={`group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-5 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}

export function Chip({ tone = "neutral", children }: { tone?: "neutral" | "blue" | "teal" | "danger"; children: ReactNode }) {
  const tones = {
    neutral: "bg-surface text-muted border-hairline",
    blue: "bg-blue-50 text-blue border-transparent",
    teal: "bg-teal-50 text-teal-ink border-transparent",
    danger: "bg-danger-50 text-danger border-transparent",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

/** Marks product previews that use made-up sample data. */
export function SampleTag({ onNavy = false }: { onNavy?: boolean }) {
  return (
    <span
      className={`rounded border px-1.5 py-px text-[0.6875rem] font-medium uppercase tracking-wider ${
        onNavy ? "border-white/25 text-white/70" : "border-hairline text-muted"
      }`}
    >
      Sample data
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-2xl font-bold text-navy md:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-muted md:text-lg">{sub}</p>}
    </div>
  );
}
