"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/data/content";
import { routes } from "@/lib/links";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      [toggle, ...(panel?.querySelectorAll<HTMLElement>("a[href]") ?? [])].filter(Boolean) as HTMLElement[];
    focusables()[1]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur-sm transition-[border-color] ${
        compact || open ? "border-hairline" : "border-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[75rem] items-center justify-between gap-6 px-4 transition-[height] duration-200 md:px-8 ${
          compact ? "h-14" : "h-[4.5rem]"
        }`}
      >
        <a href={routes.home} className="shrink-0 rounded-md">
          <Logo priority />
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-navy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={routes.login}
            className="hidden rounded-md px-3 py-2 text-sm font-semibold text-navy hover:text-blue sm:inline-block"
          >
            Sign in
          </a>
          <ButtonLink href={routes.register} className="hidden sm:inline-flex">
            Get started
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-lg text-navy hover:bg-surface xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-hairline bg-white px-4 pb-8 pt-2 xl:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-hairline">
            {nav.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="block py-4 text-lg font-medium text-navy" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 grid gap-3">
          <ButtonLink href={routes.register}>Get started</ButtonLink>
          <ButtonLink href={routes.login} variant="secondary">
            Sign in
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
