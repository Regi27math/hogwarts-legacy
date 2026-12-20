import { cn } from "@/lib/utils";

/** Four-pointed star used across dividers and markers. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("h-3 w-3 fill-current", className)}>
      <path d="M12 0c.9 6.6 4.5 10.9 12 12-7.5 1.1-11.1 5.4-12 12-.9-6.6-4.5-10.9-12-12C7.5 10.9 11.1 6.6 12 0Z" />
    </svg>
  );
}

/** Thin line – stars – thin line divider. */
export function Divider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-4 text-gold", className)}>
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold/60" />
      <Star className="h-1.5 w-1.5 opacity-60" />
      <Star className="h-3.5 w-3.5" />
      <Star className="h-1.5 w-1.5 opacity-60" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold/60" />
    </div>
  );
}

/** Section heading: small Latin numeral, Cormorant title. */
export function SectionHeading({
  numeral,
  title,
  id,
  className,
}: {
  numeral: string;
  title: string;
  id: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="flex items-center gap-3 font-display text-lg tracking-[0.3em] text-gold" aria-hidden="true">
        <Star className="h-2.5 w-2.5" />
        {numeral}
        <span className="h-px w-16 bg-gold/50" />
      </p>
      <h2
        id={id}
        className="mt-4 font-heading text-[2.6rem] leading-[1.05] font-medium text-parchment sm:text-6xl xl:text-[4.25rem]"
      >
        {title}
      </h2>
    </div>
  );
}

/** HL monogram set in a rhombus. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("h-12 w-12", className)}>
      <path d="M32 3 61 32 32 61 3 32Z" className="fill-night/70 stroke-gold" strokeWidth="1.5" />
      <path d="M32 10 54 32 32 54 10 32Z" className="fill-none stroke-gold/50" strokeWidth="0.75" />
      <text
        x="32"
        y="38.5"
        textAnchor="middle"
        className="fill-parchment font-display"
        fontSize="17"
        letterSpacing="1"
      >
        HL
      </text>
    </svg>
  );
}
