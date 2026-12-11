import { company, footer } from "@/data/content";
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
          <address className="mt-6 space-y-1 text-sm not-italic text-white/75">
            <span className="block font-semibold text-white">{company.name}</span>
            <span className="block">{company.addressLines.join(" ")}</span>
            <span className="block pt-2">
              {company.phones.map((p, i) => (
                <span key={p.href}>
                  {i > 0 && " · "}
                  <a href={p.href} className="text-white hover:underline">{p.label}</a>
                </span>
              ))}
            </span>
            <a href={company.website.href} target="_blank" rel="noopener noreferrer" className="block text-white hover:underline">
              {company.website.label}
            </a>
          </address>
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
          <p>Photos from Unsplash and Pexels</p>
        </Container>
      </div>
    </footer>
  );
}
