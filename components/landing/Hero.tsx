import { ArrowUpRight } from "lucide-react";
import { hero, stats } from "@/data/content";
import { SearchBar } from "./SearchBar";
import { TrackerPreview } from "./TrackerPreview";
import { Container, Eyebrow } from "./ui";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-hairline">
      <Container className="grid items-center gap-12 pb-16 pt-10 md:pb-20 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] xl:gap-16">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="mt-4 text-4xl font-extrabold text-navy md:text-6xl">
            From campus to{" "}
            <span className="font-accent text-[1.12em] font-normal italic tracking-normal text-blue">career</span>, on one
            platform.
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted md:text-lg">{hero.sub}</p>

          <div className="mt-8 max-w-2xl">
            <SearchBar />
          </div>

          <ul className="mt-8 grid max-w-2xl gap-2 sm:grid-cols-3">
            {hero.roles.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  className="group flex h-full flex-col rounded-xl border border-hairline px-4 py-3 transition-colors hover:border-blue"
                >
                  <span className="flex items-center justify-between text-sm font-semibold text-navy">
                    {r.label}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 text-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="mt-0.5 text-xs text-muted">{r.note}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-4">
            <dl className="flex gap-8">
              {stats.items.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold text-navy md:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="flex items-center gap-2 pb-1 text-xs text-muted">
              <span aria-hidden className="size-1.5 rounded-full bg-teal" />
              Live on Logixa, {stats.asOf}
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <TrackerPreview />
        </div>
      </Container>
    </section>
  );
}
