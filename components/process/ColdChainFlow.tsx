import { Anchor, Factory, Ship, Snowflake } from "lucide-react";
import { Reveal } from "../Reveal";

const steps = [
  {
    icon: Anchor,
    title: "Harbour / Farm",
    description: "Catch or harvest is iced immediately and logged with source and time.",
  },
  {
    icon: Factory,
    title: "Processing Plant",
    description: "Grading, cleaning, and freezing under HACCP-controlled conditions.",
  },
  {
    icon: Snowflake,
    title: "Cold Storage",
    description: "Held at -18°C or below in our 200 MT facility until dispatch.",
  },
  {
    icon: Ship,
    title: "Export",
    description: "Documented, containerised, and shipped with unbroken cold chain.",
  },
];

export function ColdChainFlow() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <Reveal key={step.title} delay={i * 0.1}>
          <div className="relative flex h-full flex-col items-center rounded-2xl border border-navy-100 bg-white p-6 text-center dark:border-navy-700 dark:bg-navy-800">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
              <step.icon className="h-7 w-7" aria-hidden />
            </span>
            <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-maroon-500">
              Step {i + 1}
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-navy-800 dark:text-ice-100">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-ice-300">{step.description}</p>
            {i < steps.length - 1 && (
              <span
                className="absolute right-[-18px] top-1/2 hidden h-px w-9 -translate-y-1/2 bg-navy-200 dark:bg-navy-600 sm:block lg:block"
                aria-hidden
              />
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
