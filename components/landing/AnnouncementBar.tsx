import { ArrowRight } from "lucide-react";
import { announcement } from "@/data/content";

export function AnnouncementBar() {
  return (
    <div className="on-navy bg-navy text-white">
      <p className="mx-auto flex max-w-[75rem] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-sm md:px-8">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-teal" />
          {announcement.text}
        </span>
        <a href={announcement.href} className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline">
          {announcement.cta}
          <ArrowRight aria-hidden className="size-3.5" />
        </a>
      </p>
    </div>
  );
}
