import { collegeBand } from "@/data/content";
import { routes } from "@/lib/links";
import { BranchBars } from "./previews";
import { ButtonLink, Container, SampleTag } from "./ui";

export function CollegesBand() {
  return (
    <section aria-labelledby="colleges-title" className="on-navy bg-navy py-20 text-white md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-50">{collegeBand.eyebrow}</p>
          <h2 id="colleges-title" className="mt-3 text-2xl font-bold md:text-4xl">
            {collegeBand.title}
          </h2>
          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {collegeBand.points.map((p) => (
              <div key={p.title} className="border-t border-white/15 pt-4">
                <dt className="font-semibold">{p.title}</dt>
                <dd className="mt-1 text-sm text-white/75">{p.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={routes.registerCollege} variant="white" arrow>
              Set up your campus
            </ButtonLink>
            <ButtonLink href={routes.contact} variant="ghost-white">
              Talk to us
            </ButtonLink>
          </div>
        </div>

        <figure className="rounded-2xl border border-white/15 bg-navy-deep p-6 md:p-8">
          <figcaption className="flex items-start justify-between gap-4">
            <span>
              <span className="block text-sm font-semibold">Placement % by department</span>
              <span className="block text-xs text-white/65">2026 batch · 6 departments</span>
            </span>
            <SampleTag onNavy />
          </figcaption>
          <div className="mt-6">
            <BranchBars onNavy />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/15 pt-5 text-sm">
            <p><span className="block font-display text-2xl font-bold">186</span><span className="text-white/65">offers</span></p>
            <p><span className="block font-display text-2xl font-bold">152</span><span className="text-white/65">joined</span></p>
            <p><span className="block font-display text-2xl font-bold">34</span><span className="text-white/65">employers</span></p>
          </div>
        </figure>
      </Container>
    </section>
  );
}
