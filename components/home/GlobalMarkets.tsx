import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { MarketsMap } from "../MarketsMap";

export function GlobalMarkets() {
  return (
    <section className="bg-navy-50/60 py-24 dark:bg-navy-800/40 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            number="03"
            eyebrow="Global Reach"
            title="Where our seafood travels"
            description="From our Chennai processing base, we ship to buyers across six regions worldwide."
          />
          <Link
            href="/export"
            className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-700 hover:text-white dark:border-navy-600 dark:text-ice-200 dark:hover:bg-navy-700"
          >
            Export &amp; logistics details
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <Reveal className="mt-12">
          <MarketsMap compact />
        </Reveal>
      </div>
    </section>
  );
}
