import Link from "next/link";
import clsx from "clsx";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 min-h-[44px] text-sm font-semibold tracking-wide transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover active:translate-y-0 active:scale-[0.98] active:shadow-none focus-ring disabled:opacity-50 disabled:pointer-events-none disabled:hover:translate-y-0 disabled:hover:shadow-none";

const variants = {
  primary: "bg-maroon-500 text-white shadow-card hover:bg-maroon-600 active:bg-maroon-700",
  secondary: "bg-navy-700 text-white hover:bg-navy-800 dark:bg-teal-500 dark:hover:bg-teal-600",
  outline:
    "border-2 border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white dark:border-ice-200 dark:text-ice-200 dark:hover:bg-ice-200 dark:hover:text-navy-900",
  ghost: "text-navy-700 hover:bg-navy-100 dark:text-ice-200 dark:hover:bg-navy-700",
} as const;

type Variant = keyof typeof variants;

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", className, children, ...rest } = props;
  const classes = clsx(base, variants[variant], className);

  if ("href" in props && props.href) {
    const href: string = props.href;
    const { href: _href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      /\.[a-z0-9]{2,5}$/i.test(href);
    if (isExternal) {
      return (
        <a href={href} className={classes} {...anchorRest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
