"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { roleTabs, type RoleTab } from "@/data/content";
import { AttendancePreview, EligibilityPreview, ImportPreview, PipelinePreview } from "./previews";
import { ButtonLink, Container, SectionHeading } from "./ui";

const previews: Record<RoleTab["id"], ReactNode> = {
  students: <EligibilityPreview />,
  employers: <PipelinePreview rows={3} />,
  colleges: <ImportPreview />,
  trainers: <AttendancePreview />,
};

export function RoleTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = roleTabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const tab = roleTabs[active];

  return (
    <section aria-labelledby="roles-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Who it's for"
          title={<span id="roles-title">Built for every side of campus hiring.</span>}
          sub="Students, employers and placement cells work on the same record, so nobody chases spreadsheets or email threads."
        />

        <div
          role="tablist"
          aria-label="Choose your role"
          className="mt-10 flex gap-1 overflow-x-auto border-b border-hairline [scrollbar-width:none]"
        >
          {roleTabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === i}
              aria-controls={`panel-${t.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors md:text-base ${
                active === i ? "border-blue text-navy" : "border-transparent text-muted hover:text-navy"
              }`}
            >
              {t.label}
              {t.comingSoon && (
                <span className="rounded bg-surface px-1.5 py-px text-[0.6875rem] font-medium text-muted">Soon</span>
              )}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          tabIndex={0}
          className="grid gap-10 pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-bold text-navy">{tab.title}</h3>
              {tab.comingSoon && (
                <span className="rounded-full border border-hairline px-2.5 py-0.5 text-xs font-semibold text-muted">
                  Coming soon
                </span>
              )}
            </div>
            <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {tab.points.map((p) => (
                <div key={p.title} className="border-l-2 border-hairline pl-4">
                  <dt className="font-semibold text-navy">{p.title}</dt>
                  <dd className="mt-1.5 text-sm text-muted">{p.body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={tab.cta.href} arrow>
                {tab.cta.label}
              </ButtonLink>
              <a href={tab.more.href} className="inline-flex items-center gap-1 text-sm font-semibold text-blue hover:underline">
                {tab.more.label}
                <ArrowRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
          <div className="lg:pt-1">{previews[tab.id]}</div>
        </div>
      </Container>
    </section>
  );
}
