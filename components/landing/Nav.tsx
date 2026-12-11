"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/data/content";
import { Logo } from "./Logo";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: close on Escape, keep focus inside while open.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const items = () =>
      [toggle, ...(panelRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? [])].filter(Boolean) as HTMLElement[];
    items()[1]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle?.focus();
      } else if (e.key === "Tab") {
        const list = items();
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        scrolled || open ? "border-hairline bg-white/90" : "border-transparent bg-page/80"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[75rem] items-center justify-between gap-6 px-4 md:px-8">
        <a href="#top" className="shrink-0 rounded-md">
          <Logo priority />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-white hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#who"
            className="hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            Get started
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink hover:bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={panelRef} hidden={!open} className="border-t border-hairline bg-white px-4 pb-6 lg:hidden">
        <nav aria-label="Mobile">
          <ul className="divide-y divide-hairline">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="block py-4 text-base font-medium text-ink" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#who"
          onClick={() => setOpen(false)}
          className="mt-4 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-medium text-white"
        >
          Get started
        </a>
      </div>
    </header>
  );
}
