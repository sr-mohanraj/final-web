import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

export function Logo({
  className,
  compact = false,
  inverted = false,
}: {
  className?: string;
  compact?: boolean;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      className={clsx("group flex items-center gap-3 focus-ring rounded-lg", className)}
      // The full wordmark + tagline render as visible text below when not compact, so a custom
      // aria-label there would fail WCAG 2.5.3 (Label in Name) by not containing that text
      // verbatim. Only compact mode (icon + "United Enterprises" only, tagline hidden) needs one.
      aria-label={compact ? "United Enterprises - Global Seafood Exports, home" : undefined}
    >
      <span className="relative h-10 w-10 shrink-0 sm:h-20 sm:w-20">
        <Image
          quality={90}
          src="/images/brand/logomark-header.png"
          alt=""
          fill
          sizes="(min-width: 640px) 80px, 40px"
          className="object-contain"
          priority
        />
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={clsx(
              "font-display text-lg font-bold uppercase tracking-wider sm:text-xl",
              inverted ? "text-white" : "text-navy-800 dark:text-ice-100"
            )}
          >
            United Enterprises
          </span>
          <span
            className={clsx(
              "mt-1 hidden items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] sm:flex sm:text-[10px]",
              inverted ? "text-white" : "text-maroon-500 dark:text-seafoam-400"
            )}
          >
            Global Seafood Exports
            <span aria-hidden className="text-[8px]">
              &#9670;
            </span>
            Chennai, India
          </span>
        </span>
      )}
    </Link>
  );
}
