import { ArrowRight, CalendarClock, Check, Globe, MapPin, Phone, Quote, TriangleAlert, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import campus from "@/public/images/campus.jpg";
import classroom from "@/public/images/classroom.jpg";
import graduation from "@/public/images/graduation.jpg";
import handshake from "@/public/images/interview-handshake.jpg";
import lecture from "@/public/images/lecture.jpg";
import studying from "@/public/images/students-laptop.jpg";
import teamCafe from "@/public/images/team-cafe.jpg";
import teamLaptop from "@/public/images/team-laptop.jpg";
import mark from "@/public/brand/logixa-mark.png";
import {
  about,
  audiences,
  company,
  comingSoon,
  contact,
  featureGroups,
  platformBasics,
  steps,
  whatIs,
  type Audience,
} from "@/data/content";
import { Button, Container, Eyebrow, IconBadge, SoonBadge, Tag } from "./ui";

/* ================= What is Logixa — photo + numbered list ================= */
export function WhatIs() {
  return (
    <section aria-labelledby="about-title" id="about" className="bg-white py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
            <Image src={campus} alt="A college campus with a large lawn in front of the main building" fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl bg-navy px-5 py-4 text-white shadow-[var(--shadow-lift)] sm:right-auto">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white p-1.5">
              <Image src={mark} alt="" width={36} height={36} className="h-auto w-full" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold">One platform, three sides</span>
              <span className="block text-xs text-white/70">Students · Colleges · Employers</span>
            </span>
          </div>
        </div>

        <div>
          <Eyebrow>About the platform</Eyebrow>
          <h2 id="about-title" className="mt-4 text-3xl font-medium text-ink md:text-5xl">{whatIs.title}</h2>
          <p className="mt-4 text-base text-muted md:text-lg">{whatIs.sub}</p>
          <ol className="mt-10 divide-y divide-hairline border-y border-hairline">
            {whatIs.pillars.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                <span className="font-display text-3xl font-semibold text-teal">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ================= Benefits — bento with mixed tiles ================= */
export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" id="benefits" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>Benefits</Eyebrow>
            <h2 id="benefits-title" className="mt-4 text-3xl font-medium text-ink md:text-5xl">Why choose Logixa?</h2>
          </div>
          <p className="max-w-sm text-base text-muted">The whole placement season, on one screen. Here&apos;s what that means day to day.</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {/* Large photo tile */}
          <article className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] md:col-span-2 lg:row-span-2">
            <Image src={studying} alt="Three students studying with a laptop and books on a campus lawn" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 95vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(1,32,111,0.92))]" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
              <span className="inline-flex rounded-full bg-teal px-3 py-1 text-xs font-semibold">₹0 to apply</span>
              <h3 className="mt-3 text-2xl font-semibold md:text-3xl">Free for students</h3>
              <p className="mt-2 max-w-md text-sm text-white/80">Profiles, applications and tracking are free. Students never pay to apply, and training is never a condition for a job.</p>
            </div>
          </article>

          {/* Navy tile: eligibility */}
          <article className="on-navy rounded-[1.75rem] bg-navy p-7 text-white">
            <h3 className="text-xl font-semibold">Eligibility built in</h3>
            <p className="mt-1.5 text-sm text-white/70">Rules are checked before anyone applies.</p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">B.E. / B.Tech <Check aria-label="Meets" className="size-4 text-teal" strokeWidth={3} /></li>
              <li className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">CGPA 7.0+ <Check aria-label="Meets" className="size-4 text-teal" strokeWidth={3} /></li>
              <li className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">No backlogs <X aria-label="Doesn't meet" className="size-4 text-white/60" strokeWidth={3} /></li>
            </ul>
          </article>

          {/* White tile: pipeline */}
          <article className="rounded-[1.75rem] border border-hairline bg-white p-7">
            <h3 className="text-xl font-semibold text-ink">One pipeline, end to end</h3>
            <p className="mt-1.5 text-sm text-muted">Every candidate moves through the same stages.</p>
            <ol className="mt-5 flex flex-wrap gap-1.5 text-xs font-semibold">
              {["Applied", "Review", "Shortlisted", "Interview", "Offered", "Joined"].map((s, i) => (
                <li key={s} className={`rounded-full px-2.5 py-1 ${i === 5 ? "bg-teal text-white" : "bg-accent text-primary"}`}>{s}</li>
              ))}
            </ol>
          </article>

          {/* Teal tile: interviews */}
          <article className="rounded-[1.75rem] bg-teal-50 p-7">
            <h3 className="text-xl font-semibold text-ink">Interviews without clashes</h3>
            <p className="mt-1.5 text-sm text-muted">Overlaps are flagged before invites go out.</p>
            <div className="mt-5 space-y-2 text-sm">
              <p className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-ink"><CalendarClock aria-hidden className="size-4 text-primary" /> Round 1 · 10:30</p>
              <p className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-teal-ink"><TriangleAlert aria-hidden className="size-4" /> Clash found · moved to 11:30</p>
            </div>
          </article>

          {/* Photo-free accent tile: verified */}
          <article className="rounded-[1.75rem] border border-hairline bg-white p-7">
            <h3 className="text-xl font-semibold text-ink">Verified on both sides</h3>
            <p className="mt-1.5 text-sm text-muted">Companies are reviewed before they publish jobs. Colleges are verified before they run drives.</p>
            <ul className="mt-5 space-y-2 text-sm text-ink">
              {["Business email", "Registration documents", "Admin review"].map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span aria-hidden className="grid size-5 place-items-center rounded-full bg-teal text-white"><Check className="size-3" strokeWidth={3} /></span>
                  {c}
                </li>
              ))}
            </ul>
          </article>

          {/* Wide analytics strip */}
          <article className="flex flex-col gap-6 rounded-[1.75rem] border border-hairline bg-white p-7 md:col-span-2 lg:col-span-4 lg:flex-row lg:items-center lg:gap-12">
            <div className="lg:w-80 lg:shrink-0">
              <h3 className="text-xl font-semibold text-ink">Live placement analytics</h3>
              <p className="mt-1.5 text-sm text-muted">Placement % by department, batch and employer. Export to CSV or Excel any time.</p>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-4 sm:grid-cols-6" aria-label="Example placement percentage by department">
              {[["CSE", 78], ["IT", 71], ["ECE", 64], ["EEE", 52], ["MECH", 41], ["CIVIL", 33]].map(([d, v]) => (
                <div key={d as string} className="flex flex-col items-center gap-2">
                  <div className="flex h-24 w-full items-end overflow-hidden rounded-xl bg-muted-bg">
                    <div className="w-full rounded-xl bg-primary" style={{ height: `${v}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-ink">{d}</span>
                </div>
              ))}
            </div>
            <span className="self-start rounded-full border border-hairline px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-muted lg:self-center">Example</span>
          </article>
        </div>
      </Container>
    </section>
  );
}

/* ================= Who it's for — alternating photo rows ================= */
const audienceImages: Record<Audience["id"], { src: StaticImageData; alt: string }> = {
  students: { src: classroom, alt: "Students in a classroom, one standing with books and a backpack" },
  employers: { src: handshake, alt: "A recruiter shaking hands with a candidate across a desk" },
  colleges: { src: lecture, alt: "Students talking together in a lecture hall" },
  trainers: { src: teamLaptop, alt: "A group of students working around a laptop" },
};

export function WhoFor() {
  return (
    <section aria-labelledby="who-title" id="who" className="bg-white py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Who it&apos;s for</Eyebrow>
          <h2 id="who-title" className="mt-4 text-3xl font-medium text-ink md:text-5xl">Built for every side of campus hiring.</h2>
          <p className="mt-4 text-base text-muted md:text-lg">Students, employers and placement cells work on the same record, so nobody chases spreadsheets or email threads.</p>
        </div>

        <div className="mt-16 space-y-20 md:space-y-28">
          {audiences.map((a, i) => {
            const img = audienceImages[a.id];
            const flip = i % 2 === 1;
            return (
              <article key={a.id} id={a.id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                    <Image src={img.src} alt={img.alt} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 95vw" className={`object-cover ${a.soon ? "grayscale-[35%]" : ""}`} />
                  </div>
                  <span
                    aria-hidden
                    className={`absolute -bottom-5 ${flip ? "-left-3 lg:-left-5" : "-right-3 lg:-right-5"} grid size-20 place-items-center rounded-3xl bg-white shadow-[var(--shadow-lift)]`}
                  >
                    <a.icon className="size-8 text-primary" strokeWidth={1.5} />
                  </span>
                  {a.soon && (
                    <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-teal-ink shadow-sm">
                      Coming soon
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-ink">For {a.title.toLowerCase()}</p>
                  <h3 className="mt-3 text-2xl font-medium text-ink md:text-4xl">{a.lead}</h3>
                  <ul className="mt-8 space-y-4">
                    {a.uses.map((u, n) => (
                      <li key={u} className="flex gap-4">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-semibold text-primary">
                          {n + 1}
                        </span>
                        <span className="pt-1 text-base text-ink">{u}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {a.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                    {a.soon && <SoonBadge />}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ================= How it works — navy band timeline ================= */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" id="how" className="on-navy bg-navy py-20 text-white md:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
              <span aria-hidden className="size-1.5 rounded-full bg-teal" /> How it works
            </span>
            <h2 id="how-title" className="mt-4 text-3xl font-medium md:text-5xl">Four steps to the offer.</h2>
          </div>
          <p className="text-base text-white/70 lg:max-w-md lg:justify-self-end">The same flow for every student, employer and college on Logixa, with every step recorded in one place.</p>
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-white/20 md:block" />
          <span aria-hidden className="absolute bottom-0 left-6 top-0 w-px bg-white/20 md:hidden" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-5 md:block">
              <span className={`relative z-10 grid size-12 place-items-center rounded-full font-display text-lg font-semibold ring-8 ring-navy ${i === steps.length - 1 ? "bg-teal text-white" : "bg-white text-navy"}`}>
                {i + 1}
              </span>
              <div className="md:mt-7">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.body}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  <Check aria-hidden className="size-3.5 text-teal" strokeWidth={3} /> {s.tag}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ================= Features — grouped columns ================= */
export function Features() {
  return (
    <section aria-labelledby="features-title" id="features" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.75fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Platform</Eyebrow>
          <h2 id="features-title" className="mt-4 text-3xl font-medium text-ink md:text-5xl">Everything on Logixa</h2>
          <p className="mt-4 text-base text-muted">Tools for each side of campus hiring, on one secure platform.</p>
          <ul className="mt-8 space-y-2">
            {platformBasics.map((f) => (
              <li key={f.label} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <f.icon aria-hidden className="size-4 text-teal" /> {f.label}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-hairline bg-hairline md:grid-cols-3">
            {featureGroups.map((g) => (
              <div key={g.title} className="bg-white p-7">
                <h3 className="text-lg font-semibold text-ink">{g.title}</h3>
                <ul className="mt-5 space-y-4">
                  {g.items.map((f) => (
                    <li key={f.label} className="flex gap-3 text-sm text-ink">
                      <f.icon aria-hidden className="mt-0.5 size-[1.125rem] shrink-0 text-primary" strokeWidth={1.75} />
                      {f.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[1.75rem] border border-dashed border-teal/50 bg-teal-50/60 px-6 py-5">
            <SoonBadge />
            {comingSoon.map((f) => (
              <span key={f.label} className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                <f.icon aria-hidden className="size-4 text-teal-ink" /> {f.label}
              </span>
            ))}
            <span className="text-sm text-muted">Always optional, never required to apply for a job.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================= About — photo with overlapping card ================= */
export function AboutLogixa() {
  return (
    <section aria-labelledby="team-title" className="bg-white py-20 md:py-28">
      <Container>
        <div className="relative">
          <div className="relative h-72 overflow-hidden rounded-[2rem] md:h-[28rem]">
            <Image src={teamCafe} alt="A small team working together on laptops at a café table" fill placeholder="blur" sizes="95vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-navy/20" />
          </div>
          <div className="relative -mt-24 mx-4 rounded-[1.75rem] bg-white p-7 shadow-[var(--shadow-lift)] md:absolute md:bottom-10 md:right-10 md:mx-0 md:mt-0 md:w-[30rem] md:p-9">
            <Eyebrow>About us</Eyebrow>
            <h2 id="team-title" className="mt-4 text-2xl font-medium text-ink md:text-3xl">About Logixa</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{about.intro}</p>
            <blockquote className="mt-5 flex gap-3 border-l-4 border-teal pl-4">
              <Quote aria-hidden className="size-5 shrink-0 text-teal" />
              <p className="font-display text-lg font-medium text-navy">{about.quote}</p>
            </blockquote>
          </div>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {about.points.map((p) => (
            <li key={p.title} className="border-t-2 border-navy pt-5">
              <p.icon aria-hidden className="size-6 text-teal" strokeWidth={1.75} />
              <h3 className="mt-4 text-base font-semibold text-ink">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ================= CTA — photo background ================= */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <Container>
        <div className="on-navy relative overflow-hidden rounded-[2rem] text-white">
          <Image src={graduation} alt="" fill placeholder="blur" sizes="95vw" className="object-cover object-[50%_35%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,32,111,0.96)_0%,rgba(1,32,111,0.85)_45%,rgba(1,32,111,0.35)_100%)]" />
          <div className="relative max-w-xl px-7 py-16 md:px-14 md:py-24">
            <h2 id="cta-title" className="text-3xl font-medium md:text-5xl">Ready to get started?</h2>
            <p className="mt-4 text-base text-white/80">Students join free in a few minutes. Employers and colleges are verified within a few working days.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#who" variant="white">Choose your role</Button>
              <a href="#contact" className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-medium text-white ring-1 ring-white/40 hover:bg-white/10">
                Talk to us <ArrowRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================= Contact — single strip ================= */
export function Contact() {
  return (
    <section aria-labelledby="contact-title" id="contact" className="pb-20 md:pb-28">
      <Container>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="on-navy rounded-[2rem] bg-navy p-7 text-white md:p-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
              <span aria-hidden className="size-1.5 rounded-full bg-teal" /> Contact
            </span>
            <h2 id="contact-title" className="mt-4 text-3xl font-medium">{contact.title}</h2>
            <p className="mt-3 text-sm text-white/70">{contact.sub}</p>
          </div>
          <address className="grid gap-px overflow-hidden rounded-[2rem] border border-hairline bg-hairline not-italic sm:grid-cols-2 lg:col-span-2">
            <div className="bg-white p-7 sm:col-span-2 md:p-8">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <MapPin aria-hidden className="size-4 text-teal" /> Office
              </p>
              <p className="mt-3 font-display text-xl font-semibold text-ink">{company.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {company.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </p>
            </div>
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="group bg-white p-7 transition-colors hover:bg-accent md:p-8">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  <Phone aria-hidden className="size-4 text-teal" /> Call us
                </p>
                <p className="mt-3 whitespace-nowrap font-display text-lg font-semibold text-ink group-hover:text-primary">{p.label}</p>
              </a>
            ))}
            <a
              href={company.website.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-wrap items-center justify-between gap-3 bg-white p-7 transition-colors hover:bg-accent sm:col-span-2 md:px-8 md:py-6"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <Globe aria-hidden className="size-4 text-teal" /> Website
              </span>
              <span className="inline-flex items-center gap-2 font-display text-lg font-semibold text-ink group-hover:text-primary">
                {company.website.label} <ArrowRight aria-hidden className="size-4 -rotate-45" />
              </span>
            </a>
          </address>
        </div>

        <div className="mt-4 grid gap-10 rounded-[2rem] border border-hairline bg-white p-7 md:p-10">
          <p className="sr-only">Who to contact about what</p>
          <ul className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-hairline">
            {contact.cards.map((c) => (
              <li key={c.title} className="md:px-7 md:first:pl-0 md:last:pr-0">
                <IconBadge icon={c.icon} tone="teal" />
                <h3 className="mt-4 text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
