"use client";

import { MapPin, Search } from "lucide-react";
import { useState } from "react";
import { JOB_PARAMS, routes } from "@/lib/links";

const kinds = [
  { id: "jobs", label: "Jobs", action: routes.jobs },
  { id: "internships", label: "Internships", action: routes.internships },
] as const;

/** Plain GET form: works without JavaScript; the toggle only switches the target page. */
export function SearchBar() {
  const [kind, setKind] = useState<(typeof kinds)[number]["id"]>("jobs");
  const action = kinds.find((k) => k.id === kind)!.action;

  return (
    <form role="search" aria-label="Search opportunities" action={action} method="get" className="w-full">
      <fieldset className="mb-3 inline-flex rounded-lg border border-hairline bg-surface p-1">
        <legend className="sr-only">What are you looking for?</legend>
        {kinds.map((k) => (
          <label
            key={k.id}
            className={`cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-bright ${
              kind === k.id ? "bg-white text-navy shadow-[0_1px_2px_rgb(11_18_32/0.08)]" : "text-muted hover:text-navy"
            }`}
          >
            <input
              type="radio"
              name="kind"
              value={k.id}
              checked={kind === k.id}
              onChange={() => setKind(k.id)}
              className="sr-only"
              form="__none"
            />
            {k.label}
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col gap-2 rounded-xl border border-hairline bg-white p-2 md:flex-row md:items-center md:gap-0">
        <label className="flex flex-1 items-center gap-2.5 px-3">
          <Search aria-hidden className="size-4 shrink-0 text-muted" />
          <span className="sr-only">Keyword</span>
          <input
            name={JOB_PARAMS.keyword}
            placeholder="Role, skill or company"
            autoComplete="off"
            className="h-11 w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
          />
        </label>
        <span aria-hidden className="hidden h-6 w-px bg-hairline md:block" />
        <label className="flex flex-1 items-center gap-2.5 border-t border-hairline px-3 md:border-t-0">
          <MapPin aria-hidden className="size-4 shrink-0 text-muted" />
          <span className="sr-only">Location</span>
          <input
            name={JOB_PARAMS.location}
            placeholder="City or remote"
            autoComplete="address-level2"
            className="h-11 w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
          />
        </label>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-bright"
        >
          Search {kind === "jobs" ? "jobs" : "internships"}
        </button>
      </div>
    </form>
  );
}
