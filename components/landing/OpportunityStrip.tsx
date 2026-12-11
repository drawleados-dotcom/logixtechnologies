import { jobs } from "@/data/jobs";
import { quickFilters, stats } from "@/data/content";
import { formatPay } from "@/lib/format";
import { routes } from "@/lib/links";
import { Container } from "./ui";

export function OpportunityStrip() {
  const row = jobs.map((j) => (
    <li key={j.id} className="shrink-0">
      <a
        href={routes.job(j.id)}
        className="flex items-center gap-3 rounded-full border border-hairline bg-white py-2 pl-4 pr-5 text-sm transition-colors hover:border-blue"
      >
        <span className="font-semibold text-navy">{j.title}</span>
        <span className="text-muted">{j.company}</span>
        <span aria-hidden className="size-1 rounded-full bg-hairline" />
        <span className="text-muted">{j.mode === "Remote" ? "Remote" : j.locations[0]}</span>
        <span className="font-medium text-teal-ink">{formatPay(j.pay)}</span>
      </a>
    </li>
  ));

  return (
    <section aria-labelledby="strip-title" className="bg-surface py-8">
      <h2 id="strip-title" className="sr-only">
        Open now on Logixa
      </h2>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:px-4 motion-reduce:[mask-image:none]">
        <ul className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {row}
          {/* Duplicate for a seamless loop; hidden from assistive tech and keyboard. */}
          {jobs.map((j) => (
            <li key={`dup-${j.id}`} aria-hidden className="shrink-0 motion-reduce:hidden">
              <span className="flex items-center gap-3 rounded-full border border-hairline bg-white py-2 pl-4 pr-5 text-sm">
                <span className="font-semibold text-navy">{j.title}</span>
                <span className="text-muted">{j.company}</span>
                <span className="size-1 rounded-full bg-hairline" />
                <span className="text-muted">{j.mode === "Remote" ? "Remote" : j.locations[0]}</span>
                <span className="font-medium text-teal-ink">{formatPay(j.pay)}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Container className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-medium text-muted">Browse</span>
          {quickFilters.map((f) => (
            <a
              key={f.label}
              href={f.href}
              className="inline-flex min-h-9 items-center rounded-lg border border-hairline bg-white px-3 text-sm font-medium text-navy transition-colors hover:border-blue hover:text-blue"
            >
              {f.label}
            </a>
          ))}
          <a href={routes.jobs} className="ml-auto text-sm font-semibold text-blue hover:underline">
            All {stats.items[0].value} open roles
          </a>
        </div>
      </Container>
    </section>
  );
}
