import { workflow } from "@/data/content";
import { Container, SectionHeading } from "./ui";

/** PRD §7.3 campus workflow as a connected timeline, rising left to right on desktop. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="border-y border-hairline bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title={<span id="how-title">One campus drive, six steps, one record.</span>}
          sub="Every step updates the same record, so students, recruiters and the placement cell always see the same status."
        />

        <ol className="relative mt-14 grid gap-0 lg:grid-cols-6 lg:gap-4">
          {/* Connector: vertical on mobile/tablet, rising line on desktop */}
          <span aria-hidden className="absolute bottom-4 left-[0.9375rem] top-4 w-px bg-hairline lg:hidden" />

          {workflow.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[2rem_1fr] gap-4 pb-10 last:pb-0 lg:block lg:pb-0"
              style={{ ["--rise" as string]: `${(workflow.length - 1 - i) * 10}px` }}
            >
              {i < workflow.length - 1 && (
                <svg
                  aria-hidden
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  className="absolute left-4 top-[calc(var(--rise)+6px)] hidden h-2.5 w-[calc(100%+1rem)] lg:block"
                >
                  <path d="M0 10 L100 0" stroke="var(--color-hairline)" strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" />
                </svg>
              )}
              <span
                className={`relative z-10 grid size-8 place-items-center rounded-full border-[3px] bg-white font-display text-sm font-bold lg:mt-[var(--rise)] ${
                  i === 0 || i === 3 || i === 5 ? "border-navy text-navy" : "border-hairline text-muted"
                }`}
              >
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-ink">{step.who}</p>
                <h3 className="mt-1.5 text-base font-bold text-navy">{step.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
