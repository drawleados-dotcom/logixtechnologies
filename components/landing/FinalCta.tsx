import { routes } from "@/lib/links";
import { ButtonLink, Container } from "./ui";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-hairline px-6 py-14 text-center md:px-16 md:py-20">
          {/* the single thin brand-gradient line */}
          <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-blue),var(--color-teal))]" />
          <h2 id="cta-title" className="mx-auto max-w-2xl text-2xl font-bold text-navy md:text-4xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted">
            Students sign up free in a few minutes. Employers and colleges are verified within a few working days.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={routes.registerStudent} arrow>I&apos;m a student</ButtonLink>
            <ButtonLink href={routes.registerCompany} variant="secondary" arrow>I&apos;m hiring</ButtonLink>
            <ButtonLink href={routes.registerCollege} variant="secondary" arrow>I run placements</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
