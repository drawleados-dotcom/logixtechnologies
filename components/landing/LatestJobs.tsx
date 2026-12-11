import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { JOBS_CAPTURED_ON, latestJobs } from "@/data/jobs";
import { formatPay } from "@/lib/format";
import { routes } from "@/lib/links";
import { ButtonLink, Chip, Container, SectionHeading } from "./ui";

export function LatestJobs() {
  return (
    <section aria-labelledby="jobs-title" className="border-t border-hairline bg-surface py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Open now" title={<span id="jobs-title">Latest opportunities</span>} />
          <ButtonLink href={routes.jobs} variant="secondary" arrow>
            View all jobs
          </ButtonLink>
        </div>

        <ul className="mt-10 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-white">
          {latestJobs.map((j) => (
            <li key={j.id}>
              <a
                href={routes.job(j.id)}
                className="group grid gap-3 px-5 py-5 transition-colors hover:bg-blue-50/50 md:grid-cols-[1.6fr_1fr_0.8fr_auto] md:items-center md:gap-6 md:px-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-navy group-hover:text-blue">{j.title}</h3>
                    {j.type === "Internship" && <Chip tone="blue">Internship</Chip>}
                    {j.freshers && <Chip tone="teal">Freshers welcome</Chip>}
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {j.company} · {j.type} · {j.mode}
                  </p>
                  <p className="mt-2 flex flex-wrap gap-1.5">
                    {j.skills.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </p>
                </div>
                <p className="flex items-center gap-1.5 text-sm text-ink">
                  <MapPin aria-hidden className="size-4 shrink-0 text-muted" />
                  {j.locations.join(", ")}
                </p>
                <div className="text-sm">
                  <p className="font-semibold text-navy">{formatPay(j.pay)}</p>
                  {j.applyBy && (
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      <CalendarDays aria-hidden className="size-3.5" /> Apply by {j.applyBy}
                    </p>
                  )}
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="hidden size-5 text-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block"
                />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">Listings from Logixa as of {JOBS_CAPTURED_ON}. Sign in to see every role and filter by eligibility.</p>
      </Container>
    </section>
  );
}
