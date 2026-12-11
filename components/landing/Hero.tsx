import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import Image from "next/image";
import graduate from "@/public/images/graduate.jpg";
import students from "@/public/images/hero-kharagpur.jpg";
import { hero, stats } from "@/data/content";
import { Button, Container, Eyebrow } from "./ui";

const track = ["Applied", "Shortlisted", "Interview", "Offer"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden pb-20 pt-12 md:pb-28 md:pt-16">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* Copy */}
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="mt-6 text-[2.75rem] font-medium leading-[1.04] text-ink sm:text-6xl xl:text-[4.4rem]">
            From campus to <span className="text-teal">career</span>, on one platform.
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted md:text-lg">{hero.sub}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#students">I&apos;m a student</Button>
            <Button href="#employers" variant="white" className="ring-1 ring-hairline">
              I&apos;m hiring
            </Button>
            <a href="#colleges" className="inline-flex items-center gap-1.5 px-2 text-sm font-semibold text-primary hover:underline">
              I run placements <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-hairline pt-8">
            {stats.items.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold text-navy sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">Live on Logixa, {stats.asOf}</p>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
          <div aria-hidden className="absolute -right-6 -top-6 hidden h-2/3 w-2/3 rounded-[2.5rem] bg-teal/15 sm:block" />
          <div aria-hidden className="absolute -bottom-6 -left-6 hidden size-40 rounded-[2rem] bg-navy sm:block" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-[var(--shadow-lift)]">
            <Image
              src={students}
              alt="Three smiling college students standing together on a green university campus"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-[46%_50%]"
            />
          </div>

          {/* Floating: application status */}
          <div className="absolute -left-2 top-6 w-52 rounded-2xl bg-white p-4 shadow-[var(--shadow-lift)] sm:-left-10 sm:top-8 sm:w-60">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Application status</p>
            <ol className="mt-3 space-y-2">
              {track.map((t, i) => (
                <li key={t} className="flex items-center gap-2.5 text-sm">
                  <span
                    className={`grid size-5 place-items-center rounded-full ${
                      i < 3 ? "bg-teal text-white" : "border-2 border-hairline"
                    }`}
                  >
                    {i < 3 && <Check aria-hidden className="size-3" strokeWidth={3} />}
                  </span>
                  <span className={i < 3 ? "font-medium text-ink" : "text-muted"}>{t}</span>
                  {i === 2 && <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[0.6875rem] font-semibold text-primary">Today</span>}
                </li>
              ))}
            </ol>
          </div>

          {/* Floating: offer */}
          <div className="absolute -right-2 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-[var(--shadow-lift)] sm:-right-8">
            <span className="relative size-12 overflow-hidden rounded-xl">
              <Image src={graduate} alt="" fill sizes="48px" className="object-cover" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">Offer accepted</span>
              <span className="block text-xs text-muted">Joining confirmed by college</span>
            </span>
          </div>

          {/* Floating: verified */}
          <span className="absolute -bottom-3 right-1/3 inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-xs font-semibold text-white shadow-[var(--shadow-lift)]">
            <BadgeCheck aria-hidden className="size-4 text-teal" /> Verified employer
          </span>
        </div>
      </Container>
    </section>
  );
}
