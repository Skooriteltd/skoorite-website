import { cn } from "@/lib/cn";

const btn =
  "inline-flex min-h-11 shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full px-5 font-medium transition-[transform,background-color,color,border-color] duration-150 ease-out active:not-disabled:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:pointer-events-none";

export const btnSolid = cn(btn, "bg-forest text-paper hover:bg-forest-deep");
export const btnGhost = cn(btn, "border border-line bg-card text-ink hover:border-forest");
export const btnLine = cn(btn, "border border-paper/30 bg-transparent text-paper hover:border-paper");
export const btnLight = cn(btn, "bg-paper text-forest hover:bg-card");
