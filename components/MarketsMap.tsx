"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import markets from "@/data/markets.json";

// Approximate compass-style placement (not literal geographic coordinates) used to
// arrange region markers around a stylised globe graphic representing our export hub.
const MARKER_POSITIONS: Record<string, { top: string; left: string }> = {
  "middle-east": { top: "46%", left: "58%" },
  "southeast-asia": { top: "58%", left: "78%" },
  "east-asia": { top: "34%", left: "80%" },
  europe: { top: "22%", left: "46%" },
  africa: { top: "62%", left: "42%" },
  "south-asia": { top: "50%", left: "68%" },
};

export function MarketsMap({ compact = false }: { compact?: boolean }) {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr,1fr] lg:items-center lg:gap-16">
      <div className="relative mx-auto aspect-square w-full max-w-md">
        <svg viewBox="0 0 200 200" className="h-full w-full text-teal-600/30 dark:text-seafoam-400/20" aria-hidden>
          <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="100" cy="100" rx="98" ry="40" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="100" cy="100" rx="98" ry="70" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="2" y1="100" x2="198" y2="100" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="100" cy="100" rx="40" ry="98" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="100" cy="100" rx="70" ry="98" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="100" y1="2" x2="100" y2="198" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* Origin marker: Chennai */}
        <div className="absolute left-[50%] top-[50%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <span className="relative flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-maroon-500 opacity-60" />
            <span className="relative inline-flex h-4 w-4 rounded-full bg-maroon-500" />
          </span>
          <span className="mt-1.5 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-navy-800 shadow-sm dark:bg-navy-800 dark:text-ice-100">
            Chennai HQ
          </span>
        </div>

        {markets.regions.map((region, i) => {
          const pos = MARKER_POSITIONS[region.id] ?? { top: "50%", left: "50%" };
          const active = activeId === region.id;
          return (
            <motion.button
              key={region.id}
              type="button"
              onClick={() => setActiveId(active ? null : region.id)}
              aria-label={region.name}
              aria-pressed={active}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="focus-ring group absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ top: pos.top, left: pos.left }}
            >
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-50 group-hover:opacity-80" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-teal-600 ring-2 ring-white dark:ring-navy-900" />
              </span>
              <span
                className={clsx(
                  "pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-navy-900 px-2 py-1 text-[10px] font-medium text-white shadow-lg transition-opacity dark:bg-white dark:text-navy-900",
                  active ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                )}
              >
                {region.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className={clsx("grid gap-4", compact ? "sm:grid-cols-2" : "sm:grid-cols-2")}>
        {markets.regions.map((region) => (
          <div
            key={region.id}
            className="rounded-2xl border border-navy-100 bg-white p-5 dark:border-navy-700 dark:bg-navy-800"
          >
            <h3 className="font-display font-bold text-navy-800 dark:text-ice-100">{region.name}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {region.countries.map((country) => (
                <span
                  key={country}
                  className="rounded-full bg-navy-50 px-2.5 py-1 text-xs text-navy-600 dark:bg-navy-700 dark:text-ice-300"
                >
                  {country}
                </span>
              ))}
            </div>
            {!compact && (
              <p className="mt-3 text-xs text-navy-500 dark:text-ice-300">{region.notes}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
