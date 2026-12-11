"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Chip, SampleTag } from "./ui";

/** PRD §5.4 application lifecycle. */
const stages = [
  { label: "Applied", detail: "2 Dec" },
  { label: "Under review", detail: "3 Dec" },
  { label: "Shortlisted", detail: "5 Dec" },
  { label: "Interview", detail: "Round 1 · 9 Dec, 10:30 AM" },
  { label: "Offered", detail: "Offer letter ready to review" },
];

/** The logo's three nodes sit on Applied, Shortlisted and Offered. */
const nodes = [
  { x: 34, y: 118, stage: 0 },
  { x: 170, y: 78, stage: 2 },
  { x: 306, y: 30, stage: 4 },
];

const INITIAL = 3;

export function TrackerPreview() {
  const [reduce, setReduce] = useState(true);
  const [stage, setStage] = useState(INITIAL);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(
      () => setStage((s) => (s >= stages.length - 1 ? 0 : s + 1)),
      stage === stages.length - 1 ? 3200 : 1700,
    );
    return () => window.clearTimeout(id);
  }, [stage, reduce]);

  const shown = reduce ? INITIAL : stage;
  const progress = shown / (stages.length - 1);

  return (
    <div className="relative rounded-2xl border border-hairline bg-white p-5 shadow-[0_24px_48px_-24px_rgb(1_32_112/0.25)] md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">Application</p>
          <p className="mt-1 font-display text-lg font-bold text-navy">Graduate Engineer Trainee</p>
          <p className="text-sm text-muted">Campus drive · 2026 batch · Chennai</p>
        </div>
        <SampleTag />
      </div>

      {/* Rising path: the logo's three-node growth line */}
      <div className="mt-5" aria-hidden>
        <svg viewBox="0 0 340 140" className="h-auto w-full overflow-visible">
          <defs>
            <linearGradient id="rise" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="var(--color-blue)" />
              <stop offset="1" stopColor="var(--color-teal)" />
            </linearGradient>
          </defs>
          <path d="M4 134 C 90 132, 200 96, 336 6" fill="none" stroke="var(--color-hairline)" strokeWidth="2" />
          <polyline
            points="34,118 170,78 306,30"
            fill="none"
            stroke="var(--color-hairline)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <polyline
            points="34,118 170,78 306,30"
            fill="none"
            stroke="url(#rise)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - progress}
            className="transition-[stroke-dashoffset] duration-700 ease-in-out"
          />
          <path d="M306 30 L 330 12 M330 12 l-12 1 M330 12 l-2 12" stroke="var(--color-teal)" strokeWidth="3" strokeLinecap="round" fill="none" opacity={shown === 4 ? 1 : 0.25} />
          {nodes.map((n) => {
            const reached = shown >= n.stage;
            return (
              <g key={n.stage}>
                <circle cx={n.x} cy={n.y} r="9" fill="var(--color-white)" stroke={reached ? "var(--color-navy)" : "var(--color-hairline)"} strokeWidth="3" />
                <circle cx={n.x} cy={n.y} r="4" fill={reached ? "var(--color-teal)" : "var(--color-hairline)"} />
                <text
                  x={n.x}
                  y={n.y + 26}
                  textAnchor="middle"
                  className="fill-muted text-[11px] font-medium"
                >
                  {stages[n.stage].label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ol className="mt-4 space-y-0.5" aria-label="Status history">
        {stages.map((s, i) => {
          const done = i < shown;
          const current = i === shown;
          return (
            <li
              key={s.label}
              className={`flex items-center gap-3 rounded-lg px-2 py-2 transition-colors ${current ? "bg-blue-50" : ""}`}
            >
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full border text-white ${
                  done ? "border-teal bg-teal" : current ? "border-blue bg-blue" : "border-hairline bg-white"
                }`}
              >
                {(done || current) && <Check aria-hidden className="size-3" strokeWidth={3} />}
              </span>
              <span className={`text-sm font-semibold ${done || current ? "text-navy" : "text-muted"}`}>{s.label}</span>
              <span className="ml-auto text-right text-xs text-muted">{done || current ? s.detail : "—"}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-hairline pt-4">
        <span className="mr-1 text-xs text-muted">Eligibility</span>
        <Chip tone="teal">B.E. / B.Tech</Chip>
        <Chip tone="teal">CGPA 7.0+</Chip>
        <Chip tone="teal">No active backlogs</Chip>
      </div>
    </div>
  );
}
