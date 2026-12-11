"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/content";
import { Container, SectionHeader } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-title" id="faq" className="pb-20 md:pb-24">
      <Container>
        <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions, answered." />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border bg-white transition-shadow ${
                  isOpen ? "border-hairline shadow-[var(--shadow-card)]" : "border-hairline"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-sans text-base font-semibold tracking-normal text-ink"
                  >
                    {f.q}
                    <span
                      aria-hidden
                      className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors ${
                        isOpen ? "bg-primary text-white" : "bg-accent text-primary"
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
                  className="px-6 pb-5 pr-16 text-sm leading-relaxed text-muted"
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
