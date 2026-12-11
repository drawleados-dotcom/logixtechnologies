import Image from "next/image";
import mark from "@/public/brand/logixa-mark.png";

/** LX mark + LOGIXA wordmark (X in teal, as in the brand lockup). */
export function Logo({ onNavy = false, priority = false }: { onNavy?: boolean; priority?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={onNavy ? "grid size-10 place-items-center rounded-xl bg-white p-1" : "grid size-10 place-items-center"}>
        <Image src={mark} alt="" width={40} height={40} className="h-auto w-full" priority={priority} />
      </span>
      <span className="sr-only">Logixa</span>
      <span
        aria-hidden
        className={`font-display text-lg font-extrabold tracking-[0.12em] ${onNavy ? "text-white" : "text-navy"}`}
      >
        LOGI<span className="text-teal">X</span>A
      </span>
    </span>
  );
}
