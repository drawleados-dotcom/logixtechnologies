import { footer } from "@/data/content";
import { Logo } from "./Logo";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="on-navy bg-navy text-white">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <a href="#top" className="inline-block rounded-md">
            <Logo onNavy />
          </a>
          <p className="mt-5 text-sm leading-relaxed text-white/75">{footer.tagline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-white/85 hover:text-white hover:underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-wrap justify-between gap-2 py-6 text-xs text-white/60">
          <p>© 2026 Logixa. All rights reserved.</p>
          <p>From campus to career, on one platform.</p>
        </Container>
      </div>
    </footer>
  );
}
