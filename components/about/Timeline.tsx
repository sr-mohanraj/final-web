"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import timeline from "@/data/timeline.json";

export function Timeline() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 lg:grid-cols-[240px,1fr] lg:gap-12">
      <div
        className="scrollbar-none flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
        role="tablist"
        aria-label="Company milestones by year"
      >
        {timeline.map((entry, i) => (
          <button
            key={entry.year}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={clsx(
              "focus-ring relative shrink-0 rounded-full px-4 py-2.5 text-left text-sm font-semibold transition-colors lg:w-full lg:rounded-xl lg:px-4 lg:py-3",
              active === i
                ? "bg-teal-600 text-white"
                : "bg-navy-50 text-navy-600 hover:bg-navy-100 dark:bg-navy-800 dark:text-ice-300 dark:hover:bg-navy-700"
            )}
          >
            {entry.year}
          </button>
        ))}
      </div>

      <div className="relative min-h-[220px] rounded-2xl border border-navy-100 bg-white p-8 dark:border-navy-700 dark:bg-navy-800">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-display text-4xl font-bold text-maroon-500 dark:text-maroon-200">{timeline[active].year}</p>
          <h3 className="mt-3 text-xl font-bold text-navy-800 dark:text-ice-100">
            {timeline[active].title}
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-navy-500 dark:text-ice-300">
            {timeline[active].description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
