import { BadgeCheck, Check, X } from "lucide-react";
import type { ReactNode } from "react";
import { BranchBars, ClashPreview, PipelinePreview } from "./previews";
import { Container, SampleTag, SectionHeading } from "./ui";

function Tile({ title, body, children, className = "" }: { title: string; body: string; children?: ReactNode; className?: string }) {
  return (
    <article className={`flex flex-col rounded-2xl border border-hairline bg-white p-6 ${className}`}>
      <h3 className="text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-muted">{body}</p>
      {children && <div className="mt-6 flex-1">{children}</div>}
    </article>
  );
}

export function WhyBento() {
  return (
    <section aria-labelledby="why-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Logixa"
          title={<span id="why-title">The whole placement season, on one screen.</span>}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Tile
            title="One pipeline, end to end"
            body="From application to joining, every candidate moves through the same stages. Recruiter notes stay internal; students see their status."
            className="md:col-span-2 xl:row-span-2"
          >
            <PipelinePreview rows={6} />
          </Tile>

          <Tile title="Eligibility built in" body="Rules are checked when a student applies, not after you've read 400 resumes.">
            <ul className="space-y-2 text-sm [&_li>span:last-child]:whitespace-nowrap [&_li]:gap-3">
              <li className="flex items-center justify-between"><span className="text-ink">B.E. / B.Tech</span><span className="inline-flex items-center gap-1 font-medium text-teal-ink"><Check aria-hidden className="size-4" />Meets</span></li>
              <li className="flex items-center justify-between"><span className="text-ink">CGPA 7.0+</span><span className="inline-flex items-center gap-1 font-medium text-teal-ink"><Check aria-hidden className="size-4" />Meets</span></li>
              <li className="flex items-center justify-between"><span className="text-ink">No active backlogs</span><span className="inline-flex items-center gap-1 font-medium text-danger"><X aria-hidden className="size-4" />Doesn&apos;t meet</span></li>
            </ul>
          </Tile>

          <Tile title="Interviews without clashes" body="Panel, online, in-person or campus rounds. Overlaps are flagged before invites go out.">
            <ClashPreview />
          </Tile>

          <Tile title="Live placement analytics" body="Placement % by department, batch and employer, exportable to CSV or Excel." className="md:col-span-2 xl:col-span-1">
            <div className="mb-3 flex justify-end"><SampleTag /></div>
            <BranchBars />
          </Tile>

          <Tile title="Verified employers & colleges" body="Companies are reviewed before they publish. Colleges are verified before they run drives." className="md:col-span-2 xl:col-span-1">
            <p className="inline-flex items-center gap-2 rounded-lg bg-teal-50 px-3 py-2 text-sm font-medium text-teal-ink">
              <BadgeCheck aria-hidden className="size-4" /> Verified employer
            </p>
          </Tile>

          <Tile
            title="Campus drives made simple"
            body="Colleges invite employers, employers add roles, and only eligible students from that campus can apply."
            className="md:col-span-2 xl:col-span-4"
          >
            <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-navy">
              {["Invite employers", "Add roles", "Eligible list", "Interviews", "Offers"].map((s, i, arr) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="rounded-lg border border-hairline px-3 py-1.5">{s}</span>
                  {i < arr.length - 1 && <span aria-hidden className="text-muted">→</span>}
                </li>
              ))}
            </ol>
          </Tile>
        </div>
      </Container>
    </section>
  );
}
