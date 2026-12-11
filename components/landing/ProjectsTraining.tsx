import { BookOpen, FolderKanban, Info } from "lucide-react";
import { routes } from "@/lib/links";
import { ProjectPreview } from "./previews";
import { Container, SectionHeading } from "./ui";

export function ProjectsTraining() {
  return (
    <section aria-labelledby="learn-title" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <span className="inline-flex rounded-full border border-hairline px-2.5 py-0.5 text-xs font-semibold text-muted">
            Coming soon
          </span>
          <SectionHeading
            className="mt-4"
            eyebrow="Live projects & training"
            title={<span id="learn-title">Practice on real projects before your first job.</span>}
          />
          <ul className="mt-8 space-y-6">
            <li className="flex gap-4">
              <FolderKanban aria-hidden className="mt-0.5 size-5 shrink-0 text-blue" />
              <p className="text-sm text-muted">
                <strong className="block text-base font-semibold text-navy">Live projects</strong>
                Industry projects with a mentor, team, milestones and graded submissions. Link your GitHub repo and get feedback on each milestone.
              </p>
            </li>
            <li className="flex gap-4">
              <BookOpen aria-hidden className="mt-0.5 size-5 shrink-0 text-blue" />
              <p className="text-sm text-muted">
                <strong className="block text-base font-semibold text-navy">Training programmes</strong>
                Lessons, live sessions, assignments and assessments, with attendance tracked and a certificate when you finish.
              </p>
            </li>
          </ul>
          <p className="mt-8 flex gap-3 rounded-xl border border-hairline bg-surface p-4 text-sm text-ink">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-teal-ink" />
            <span>
              <strong className="font-semibold text-navy">Always optional.</strong> You never need to buy or finish training to apply for a job on Logixa.
            </span>
          </p>
          <p className="mt-6 text-sm text-muted">
            Trainer or mentor?{" "}
            <a href={routes.contact} className="font-semibold text-blue hover:underline">
              Talk to us
            </a>
          </p>
        </div>
        <ProjectPreview />
      </Container>
    </section>
  );
}
