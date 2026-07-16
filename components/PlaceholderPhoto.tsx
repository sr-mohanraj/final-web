import { useId } from "react";
import { Camera, Fish, Shell } from "lucide-react";
import clsx from "clsx";
import type { ProductCategory } from "@/lib/types";

const ICONS: Record<ProductCategory, typeof Fish> = {
  "shrimp-prawns": Shell,
  fish: Fish,
  cephalopods: Shell,
  "crab-lobster": Shell,
  shellfish: Shell,
};

const GRADIENTS: Record<ProductCategory, string> = {
  "shrimp-prawns": "from-maroon-400 via-maroon-500 to-navy-700",
  fish: "from-teal-500 via-teal-600 to-navy-800",
  cephalopods: "from-navy-500 via-navy-600 to-navy-900",
  "crab-lobster": "from-maroon-500 via-navy-600 to-navy-800",
  shellfish: "from-seafoam-400 via-teal-600 to-navy-800",
};

export function PlaceholderPhoto({
  category,
  className,
}: {
  category: ProductCategory;
  className?: string;
}) {
  const Icon = ICONS[category];
  const id = `wave-pattern-${useId()}`;

  return (
    <div
      className={clsx(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        GRADIENTS[category],
        className
      )}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden preserveAspectRatio="xMidYMid slice">
        <pattern id={id} width="64" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M0 16 Q16 0 32 16 T64 16"
            fill="none"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M0 28 Q16 12 32 28 T64 28"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>

      <div className="relative flex flex-col items-center gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25 backdrop-blur-sm">
          <Icon className="h-7 w-7 text-white" aria-hidden strokeWidth={1.5} />
        </span>
      </div>

      <span className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy-900/35 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wide text-white ring-1 ring-inset ring-white/15 backdrop-blur-sm">
        <Camera className="h-3 w-3" aria-hidden />
        Photography coming soon
      </span>
    </div>
  );
}
