"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/content";
import { routes } from "@/lib/links";
import { Container, SectionHeading } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-title" className="border-t border-hairline bg-surface py-20 md:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Questions, answered.</span>} />
          <p className="mt-4 text-sm text-muted">
            More in the{" "}
            <a href={routes.help} className="font-semibold text-blue hover:underline">Help center</a> and{" "}
            <a href={routes.faqs} className="font-semibold text-blue hover:underline">all FAQs</a>.
          </p>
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
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-sans text-base font-semibold tracking-normal text-navy hover:text-blue"
                  >
                    {f.q}
                    <Plus
                      aria-hidden
                      className={`size-5 shrink-0 text-blue transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  hidden={!isOpen}
                  className="pb-5 pr-10 text-sm text-muted"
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
