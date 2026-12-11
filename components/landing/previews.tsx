/**
 * Small product previews built in HTML/CSS. All figures are sample data and are labelled as such.
 */
import { CalendarClock, Check, FileSpreadsheet, TriangleAlert, X } from "lucide-react";
import type { ReactNode } from "react";
import { Chip, SampleTag } from "./ui";

function Frame({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`rounded-xl border border-hairline bg-white p-4 ${className}`}>
      <figcaption className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</span>
        <SampleTag />
      </figcaption>
      {children}
    </figure>
  );
}

export function EligibilityPreview() {
  const rows = [
    { rule: "Degree", need: "B.E. / B.Tech", you: "B.E.", ok: true },
    { rule: "Branch", need: "CSE, IT, ECE", you: "CSE", ok: true },
    { rule: "CGPA", need: "7.0 or above", you: "7.4", ok: true },
    { rule: "Active backlogs", need: "None", you: "1", ok: false },
  ];
  return (
    <Frame title="Eligibility check">
      <p className="text-sm font-semibold text-navy">Associate Software Engineer</p>
      <table className="mt-3 w-full text-left text-sm">
        <thead className="sr-only">
          <tr><th>Rule</th><th>Required</th><th>You</th><th>Result</th></tr>
        </thead>
        <tbody className="divide-y divide-hairline">
          {rows.map((r) => (
            <tr key={r.rule}>
              <td className="py-2 pr-2 text-muted">{r.rule}</td>
              <td className="py-2 pr-2 text-ink">{r.need}</td>
              <td className="py-2 pr-2 font-medium text-navy">{r.you}</td>
              <td className="py-2 text-right">
                {r.ok ? (
                  <Chip tone="teal"><Check aria-hidden className="size-3" /> Meets</Chip>
                ) : (
                  <Chip tone="danger"><X aria-hidden className="size-3" /> Doesn&apos;t meet</Chip>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 rounded-lg bg-danger-50 px-3 py-2 text-xs text-danger">
        You can apply once your backlog is cleared.
      </p>
    </Frame>
  );
}

const pipeline = [
  { stage: "Applied", count: 42 },
  { stage: "Under review", count: 18 },
  { stage: "Shortlisted", count: 9 },
  { stage: "Interview", count: 5 },
  { stage: "Offered", count: 2 },
];

const candidates = [
  { name: "Aarthi S.", meta: "CSE · CGPA 8.1", stage: "Interview", tone: "blue" as const },
  { name: "Rahul K.", meta: "IT · CGPA 7.6", stage: "Shortlisted", tone: "teal" as const },
  { name: "Fathima N.", meta: "ECE · CGPA 7.9", stage: "Under review", tone: "neutral" as const },
  { name: "Vignesh P.", meta: "CSE · CGPA 7.2", stage: "Under review", tone: "neutral" as const },
  { name: "Divya R.", meta: "IT · CGPA 8.4", stage: "Offered", tone: "teal" as const },
  { name: "Mohammed I.", meta: "ECE · CGPA 7.1", stage: "Applied", tone: "neutral" as const },
];

export function AttendancePreview() {
  const sessions = [
    { label: "React fundamentals", when: "Mon, 6 PM", pct: 92 },
    { label: "APIs with Node.js", when: "Wed, 6 PM", pct: 85 },
    { label: "Mock interview drill", when: "Sat, 11 AM", pct: 78 },
  ];
  return (
    <Frame title="Course · Full-stack basics">
      <p className="text-sm font-semibold text-navy">48 learners · Week 3 of 8</p>
      <ul className="mt-3 divide-y divide-hairline">
        {sessions.map((s) => (
          <li key={s.label} className="flex items-center gap-3 py-2.5 text-sm">
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium text-ink">{s.label}</span>
              <span className="block text-xs text-muted">{s.when}</span>
            </span>
            <span className="text-xs text-muted">Attendance</span>
            <span className="w-10 text-right font-semibold tabular-nums text-navy">{s.pct}%</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-lg bg-teal-50 px-3 py-2 text-xs text-teal-ink">Assignment 2 graded · feedback sent to 46 learners</p>
    </Frame>
  );
}

export function PipelinePreview({ rows = 4 }: { rows?: number }) {
  const max = pipeline[0].count;
  return (
    <Frame title="Applicant pipeline">
      <p className="text-sm font-semibold text-navy">Graduate Engineer Trainee · REQ-0142</p>
      <ol className="mt-3 grid grid-cols-5 gap-1.5" aria-label="Candidates per stage">
        {pipeline.map((p, i) => (
          <li key={p.stage} className="min-w-0">
            <div className="flex h-16 items-end rounded-md bg-surface">
              <div
                className={`w-full rounded-md ${i === pipeline.length - 1 ? "bg-teal" : "bg-blue"}`}
                style={{ height: `${Math.max(10, (p.count / max) * 100)}%`, opacity: 1 - i * 0.12 }}
              />
            </div>
            <p className="mt-1.5 font-display text-base font-bold text-navy">{p.count}</p>
            <p className="truncate text-[0.6875rem] text-muted">{p.stage}</p>
          </li>
        ))}
      </ol>
      <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
        {candidates.slice(0, rows).map((c) => (
          <li key={c.name} className="flex items-center gap-3 py-2.5">
            <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue">
              {c.name.slice(0, 1)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-navy">{c.name}</span>
              <span className="block truncate text-xs text-muted">{c.meta}</span>
            </span>
            <Chip tone={c.tone}>{c.stage}</Chip>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function ImportPreview() {
  return (
    <Frame title="Student import">
      <div className="flex items-center gap-3 rounded-lg border border-dashed border-hairline p-3">
        <FileSpreadsheet aria-hidden className="size-8 text-teal" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-navy">cse-2026-batch.xlsx</p>
          <p className="text-xs text-muted">316 rows checked</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Chip tone="teal"><Check aria-hidden className="size-3" /> 312 imported</Chip>
        <Chip tone="danger"><TriangleAlert aria-hidden className="size-3" /> 4 need fixing</Chip>
      </div>
      <ul className="mt-3 space-y-1.5 text-xs">
        <li className="flex gap-2"><span className="font-semibold text-danger">Row 48</span><span className="text-muted">Graduation year is missing</span></li>
        <li className="flex gap-2"><span className="font-semibold text-danger">Row 113</span><span className="text-muted">Roll number already exists</span></li>
        <li className="flex gap-2"><span className="font-semibold text-danger">Row 201</span><span className="text-muted">CGPA must be between 0 and 10</span></li>
      </ul>
    </Frame>
  );
}

export function ProjectPreview() {
  const milestones = [
    { label: "Requirements & wireframes", state: "Reviewed" },
    { label: "API and database", state: "Submitted" },
    { label: "Final demo", state: "Due 30 Jan" },
  ];
  return (
    <Frame title="Live project">
      <p className="text-sm font-semibold text-navy">Placement analytics dashboard</p>
      <p className="text-xs text-muted">Team of 4 · Mentor assigned · 8 weeks</p>
      <ol className="mt-3 space-y-2">
        {milestones.map((m, i) => (
          <li key={m.label} className="flex items-center gap-3 text-sm">
            <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${i < 2 ? "bg-teal text-white" : "border border-hairline text-muted"}`}>
              {i + 1}
            </span>
            <span className="flex-1 text-ink">{m.label}</span>
            <span className="text-xs text-muted">{m.state}</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

export function ClashPreview() {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 rounded-lg border border-hairline bg-white px-3 py-2.5">
        <CalendarClock aria-hidden className="size-4 text-blue" />
        <span className="flex-1 text-sm text-navy">Round 1 · Panel A</span>
        <span className="text-xs text-muted">10:30–11:15</span>
      </div>
      <div className="flex gap-3 rounded-lg border border-danger/40 bg-danger-50 px-3 py-2.5">
        <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" />
        <span className="text-sm text-danger">
          <span className="block">Clash with Panel A at 11:00</span>
          <span className="block text-xs font-semibold">Next free slot: 11:30</span>
        </span>
      </div>
    </div>
  );
}

const branches = [
  { name: "CSE", pct: 78 },
  { name: "IT", pct: 71 },
  { name: "ECE", pct: 64 },
  { name: "EEE", pct: 52 },
  { name: "MECH", pct: 41 },
  { name: "CIVIL", pct: 33 },
];

export function BranchBars({ onNavy = false }: { onNavy?: boolean }) {
  return (
    <ul className="space-y-2.5" aria-label="Placement percentage by department">
      {branches.map((b) => (
        <li key={b.name} className="grid grid-cols-[3.25rem_1fr_2.75rem] items-center gap-3 text-sm">
          <span className={onNavy ? "text-white/80" : "text-muted"}>{b.name}</span>
          <span className={`h-2 overflow-hidden rounded-full ${onNavy ? "bg-white/10" : "bg-surface"}`}>
            <span className="block h-full rounded-full bg-teal" style={{ width: `${b.pct}%` }} />
          </span>
          <span className={`text-right font-semibold tabular-nums ${onNavy ? "text-white" : "text-navy"}`}>{b.pct}%</span>
        </li>
      ))}
    </ul>
  );
}
