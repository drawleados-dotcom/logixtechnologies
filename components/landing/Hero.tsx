import { ArrowRight } from "lucide-react";
import { hero, stats } from "@/data/content";
import { Card, Container, Eyebrow } from "./ui";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-20 pt-14 md:pb-24 md:pt-20">
      <Container className="text-center">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <h1
          id="hero-title"
          className="mx-auto mt-6 max-w-4xl text-[2.75rem] font-medium leading-[1.04] text-ink sm:text-6xl xl:text-[4.6rem]"
        >
          From campus to <span className="text-teal">career</span>, on one platform.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted md:text-lg">{hero.sub}</p>

        <Card className="mx-auto mt-12 max-w-md p-6 text-left shadow-[var(--shadow-lift)] md:p-8">
          <h2 className="text-center text-2xl font-semibold text-ink">{hero.cardTitle}</h2>
          <p className="mt-1.5 text-center text-sm text-muted">{hero.cardSub}</p>
          <ul className="mt-6 space-y-2.5">
            {hero.roles.map((r, i) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  className={`group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors ${
                    i === 0 ? "bg-primary text-white hover:bg-primary/90" : "bg-muted-bg text-ink hover:bg-accent"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                      i === 0 ? "bg-white/15" : "bg-white text-primary"
                    }`}
                  >
                    <r.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{r.label}</span>
                    <span className={`block text-xs ${i === 0 ? "text-white/75" : "text-muted"}`}>{r.note}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-xs text-muted">{hero.cardFoot}</p>
        </Card>

        <dl className="mx-auto mt-12 grid max-w-2xl grid-cols-3 divide-x divide-hairline">
          {stats.items.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end px-2">
              <dt className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-navy md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-muted">Live on Logixa, {stats.asOf}</p>
      </Container>
    </section>
  );
}
