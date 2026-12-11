import { trust } from "@/data/content";
import { Container, SectionHeading } from "./ui";

function FactList({ heading, items }: { heading: string; items: { title: string; body: string }[] }) {
  return (
    <div>
      <h3 className="border-b border-navy pb-3 text-sm font-semibold uppercase tracking-wider text-navy">{heading}</h3>
      <dl className="divide-y divide-hairline">
        {items.map((f) => (
          <div key={f.title} className="py-5">
            <dt className="font-semibold text-navy">{f.title}</dt>
            <dd className="mt-1 text-sm text-muted">{f.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Trust() {
  return (
    <section aria-labelledby="trust-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Trust & verification"
          title={<span id="trust-title">Who we check, and who sees what.</span>}
          sub="Free for students. Every organisation is verified, and access is limited by role and institution."
        />
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <FactList heading="How we verify" items={trust.verification} />
          <FactList heading="Your data" items={trust.data} />
        </div>
      </Container>
    </section>
  );
}
