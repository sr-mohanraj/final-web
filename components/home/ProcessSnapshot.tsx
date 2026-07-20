import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { ProcessIcon } from "../ProcessIcon";
import processes from "@/data/processes.json";

export function ProcessSnapshot() {
  return (
    <section className="container-page py-24 sm:py-32">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          number="02"
          eyebrow="Process & Quality"
          title="Freezing methods matched to species"
          description="Each species and cut is frozen using the method that best preserves its texture and yield."
        />
        <Link
          href="/process"
          className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-700 hover:text-white dark:border-navy-600 dark:text-ice-200 dark:hover:bg-navy-700"
        >
          Full process &amp; quality page
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {processes.map((process, i) => (
          <Reveal key={process.id} delay={i * 0.08}>
            <Link
              href={`/process#${process.id}`}
              className="focus-ring hover-lift group relative flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-shadow dark:border-navy-700 dark:bg-navy-800"
            >
              <span className="absolute right-5 top-5 font-display text-sm font-semibold tabular-nums text-navy-100 dark:text-navy-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
                <ProcessIcon name={process.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-navy-800 dark:text-ice-100">
                {process.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500 dark:text-ice-300">
                {process.shortDescription}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-seafoam-400">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
