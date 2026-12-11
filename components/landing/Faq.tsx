"use client";

import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import graduate from "@/public/images/graduate.jpg";
import { faqs } from "@/data/content";
import { Container, Eyebrow } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-title" id="faq" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="mt-4 text-3xl font-medium text-ink md:text-5xl">Questions, answered.</h2>
          <p className="mt-4 text-base text-muted">Everything students, colleges and employers usually ask before they join.</p>

          <div className="on-navy mt-10 flex items-center gap-5 overflow-hidden rounded-[1.75rem] bg-navy p-4 pr-6 text-white">
            <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl">
              <Image src={graduate} alt="" fill sizes="96px" className="object-cover" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold">Still have a question?</span>
              <a href="#contact" className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-50 hover:underline">
                Get in touch <ArrowRight aria-hidden className="size-4" />
              </a>
            </span>
          </div>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-5 py-6 text-left font-sans text-base font-semibold tracking-normal text-ink md:text-lg"
                  >
                    <span className="font-display text-sm font-semibold text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1">{f.q}</span>
                    <span
                      aria-hidden
                      className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${
                        isOpen ? "bg-primary text-white" : "bg-white text-primary ring-1 ring-hairline"
                      }`}
                    >
                      <Plus className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  hidden={!isOpen}
                  className="pb-6 pl-10 pr-14 text-sm leading-relaxed text-muted md:text-base"
                >
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
