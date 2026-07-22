import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  number,
  title,
  description,
  align = "left",
  className,
  as = "h2",
}: {
  eyebrow?: string;
  /** Optional numeral (e.g. "01") rendered as a small chip beside the eyebrow, echoing a
   * numbered-section motif used for list-style sections (process steps, service grids). */
  number?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** Use "h1" when this is a page's only/primary heading (e.g. Products, Contact - pages
   * with no separate hero-style <h1> above the fold). Defaults to "h2" everywhere else. */
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && number && (
        <div className={clsx("mb-3 flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="flex h-6 min-w-[2.25rem] items-center justify-center rounded-full bg-maroon-50 px-2 font-mono text-[11px] font-medium tabular-nums text-maroon-600 dark:bg-navy-800 dark:text-seafoam-300">
            {number}
          </span>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-maroon-500 dark:text-maroon-200">
            {eyebrow}
          </p>
        </div>
      )}
      {eyebrow && !number && (
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-maroon-500 dark:text-maroon-200">
          {eyebrow}
        </p>
      )}
      <Heading className="font-display text-3xl font-bold tracking-tight text-navy-800 dark:text-ice-100 sm:text-4xl lg:text-[2.75rem]">
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-navy-500 dark:text-ice-300 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
