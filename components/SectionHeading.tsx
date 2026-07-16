import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as = "h2",
}: {
  eyebrow?: string;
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
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-maroon-500 dark:text-maroon-200">{eyebrow}</p>
      )}
      <Heading className="font-display text-3xl font-bold text-navy-800 dark:text-ice-100 sm:text-4xl">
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
