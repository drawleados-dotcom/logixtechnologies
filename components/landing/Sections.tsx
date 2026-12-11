import { Check, Quote } from "lucide-react";
import Image from "next/image";
import mark from "@/public/brand/logixa-mark.png";
import { about, audiences, benefits, contact, features, steps, whatIs } from "@/data/content";
import { Button, Card, Container, IconBadge, SectionHeader, SoonBadge, Tag } from "./ui";

/* ---------- What is Logixa ---------- */
export function WhatIs() {
  return (
    <section aria-labelledby="about-title" id="about" className="py-20 md:py-24">
      <Container>
        <SectionHeader id="about-title" eyebrow="About the platform" title={whatIs.title} sub={whatIs.sub} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {whatIs.pillars.map((p, i) => (
            <Card key={p.title} className="p-7">
              <div className="flex items-center justify-between">
                <IconBadge icon={p.icon} tone={i === 2 ? "teal" : "navy"} />
                <span className="font-display text-sm font-semibold text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Benefits ---------- */
export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" id="benefits" className="border-y border-hairline bg-white py-20 md:py-24">
      <Container>
        <SectionHeader id="benefits-title" eyebrow="Benefits" title={benefits.title} sub={benefits.sub} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((b) => (
            <div key={b.title} className="rounded-[var(--radius-card)] border border-hairline bg-page/60 p-6 transition-colors hover:bg-white hover:shadow-[var(--shadow-card)]">
              <IconBadge icon={b.icon} />
              <h3 className="mt-5 text-lg font-semibold text-ink">{b.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Who it's for, and how each side uses it ---------- */
export function WhoFor() {
  return (
    <section aria-labelledby="who-title" id="who" className="py-20 md:py-24">
      <Container>
        <SectionHeader
          id="who-title"
          eyebrow="Who it's for"
          title="Built for every side of campus hiring."
          sub="Students, employers and placement cells work on the same record, so nobody chases spreadsheets or email threads."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {audiences.map((a) => (
            <Card key={a.id} id={a.id} className="flex scroll-mt-24 flex-col p-7">
              <div className="flex items-start gap-4">
                <IconBadge icon={a.icon} tone={a.soon ? "teal" : "navy"} />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-semibold text-ink">{a.title}</h3>
                    {a.soon && <SoonBadge />}
                  </div>
                  <p className="mt-1 text-sm text-muted">{a.lead}</p>
                </div>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted">How you use it</p>
              <ul className="mt-3 flex-1 space-y-3">
                {a.uses.map((u) => (
                  <li key={u} className="flex gap-3 text-sm text-ink">
                    <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-ink">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {u}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                {a.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- How it works ---------- */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" id="how" className="pb-20 md:pb-24">
      <Container>
        <div className="rounded-[1.75rem] border border-hairline bg-white px-5 py-14 shadow-[var(--shadow-card)] md:px-12 md:py-16">
          <SectionHeader id="how-title" eyebrow="How it works" title="Four steps to the offer." sub="The same flow for every student, employer and college on Logixa." />
          <ol className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-hairline bg-page/50 p-6">
                <span
                  aria-hidden
                  className={`grid size-11 shrink-0 place-items-center rounded-xl font-display text-lg font-semibold text-white ${
                    i === steps.length - 1 ? "bg-teal" : "bg-primary"
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-ink">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    {s.tag}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Platform features (like a stream grid) ---------- */
export function Features() {
  return (
    <section aria-labelledby="features-title" id="features" className="pb-20 md:pb-24">
      <Container>
        <SectionHeader id="features-title" eyebrow="Platform" title="Everything on Logixa" />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.label}>
              <Card className="flex h-full items-center gap-3.5 px-4 py-3.5 shadow-none">
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                  <f.icon className="size-[1.125rem]" strokeWidth={1.75} />
                </span>
                <span className="flex-1 text-sm font-medium text-ink">{f.label}</span>
                {f.soon && <SoonBadge />}
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- About Logixa ---------- */
export function AboutLogixa() {
  return (
    <section aria-labelledby="team-title" className="pb-20 md:pb-24">
      <Container>
        <Card className="grid overflow-hidden lg:grid-cols-[0.85fr_1.15fr]">
          <div className="on-navy flex flex-col justify-between gap-10 bg-navy p-8 text-white md:p-10">
            <div className="grid size-24 place-items-center rounded-3xl bg-white p-3">
              <Image src={mark} alt="" width={96} height={96} loading="eager" className="h-auto w-full" />
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold tracking-[0.12em]">
                LOGI<span className="text-teal">X</span>A
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                IT services · Staffing · Lead generation
              </p>
            </div>
          </div>
          <div className="p-8 md:p-10">
            <h2 id="team-title" className="text-2xl font-semibold text-ink md:text-3xl">About Logixa</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{about.intro}</p>
            <blockquote className="mt-6 flex gap-3 rounded-2xl border-l-4 border-teal bg-page px-5 py-4">
              <Quote aria-hidden className="size-5 shrink-0 text-teal" />
              <p className="font-display text-lg font-medium text-navy">{about.quote}</p>
            </blockquote>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {about.points.map((p) => (
                <li key={p.title} className="flex gap-3 rounded-2xl bg-muted-bg p-4">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-primary">
                    <p.icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{p.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">{p.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </Container>
    </section>
  );
}

/* ---------- CTA band ---------- */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="pb-20 md:pb-24">
      <Container>
        <div className="on-navy relative overflow-hidden rounded-[1.75rem] bg-navy px-6 py-16 text-center text-white md:py-20">
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-[linear-gradient(90deg,var(--color-blue),var(--color-teal))]" />
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-medium md:text-5xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/75">
            Students join free in a few minutes. Employers and colleges are verified within a few working days.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href="#who" variant="white">
              Choose your role
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  return (
    <section aria-labelledby="contact-title" id="contact" className="pb-20 md:pb-24">
      <Container>
        <SectionHeader id="contact-title" eyebrow="Contact" title={contact.title} sub={contact.sub} />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {contact.cards.map((c) => (
            <Card key={c.title} className="p-6">
              <IconBadge icon={c.icon} />
              <h3 className="mt-5 text-lg font-semibold text-ink">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
