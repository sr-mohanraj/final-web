import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, ClipboardCheck, Leaf, Recycle, Route, Thermometer } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ProcessIcon } from "@/components/ProcessIcon";
import { ColdChainFlow } from "@/components/process/ColdChainFlow";
import processes from "@/data/processes.json";

const title = "Process & Quality";
const description =
  "How United Enterprises freezes, cold-chains, and quality-checks seafood - IQF, frozen-alive, spiral, and brine freezing, HACCP QA, and sustainable sourcing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/process" },
  openGraph: { title: `${title} | United Enterprises`, description, type: "website" },
  twitter: { card: "summary", title: `${title} | United Enterprises`, description },
};

const qaSteps = [
  "Incoming raw material inspection against species, size, and freshness criteria",
  "Temperature and time monitoring at every processing stage (CCPs logged)",
  "Metal detection and visual grading before final packing",
  "Batch-wise lab testing for microbiological and residue compliance",
  "Cold storage logging with continuous temperature alarms",
];

export default function ProcessPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
        <div className="absolute inset-0">
          <Image
            quality={82}
            src="/images/facility/cold-storage-05-packing-line.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-navy-900/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/70 via-navy-900/20 to-transparent" />
        <div className="container-page relative z-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-seafoam-300">
            Process &amp; Quality
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">
            Freezing methods, cold chain, and quality assurance
          </h1>
          <p className="mt-5 max-w-xl text-ice-200/90">
            Every species is matched to the freezing method that best preserves its structure, and every
            batch moves through a documented, temperature-monitored chain from harbour to export.
          </p>
        </div>
      </section>

      <section className="container-page py-24 sm:py-32">
        <SectionHeading
          eyebrow="Freezing Methods"
          title="Matched to species and cut"
          description="We select the freezing method based on species, size, and the buyer's intended use."
        />
        <div className="mt-12 space-y-6">
          {processes.map((process, i) => (
            <Reveal key={process.id} delay={i * 0.08}>
              <div
                id={process.id}
                className="scroll-mt-28 grid gap-6 rounded-3xl border border-navy-100 bg-white p-8 dark:border-navy-700 dark:bg-navy-800 sm:grid-cols-[auto,1fr] sm:items-start"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
                  <ProcessIcon name={process.icon} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-800 dark:text-ice-100">
                    {process.name}
                  </h3>
                  <p className="mt-2 leading-relaxed text-navy-500 dark:text-ice-300">{process.details}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy-50/60 py-24 dark:bg-navy-800/40 sm:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Cold Chain & Traceability"
            title="Harbour to export, without a break in the chain"
            description="Every shipment can be traced back to its harvest source and the exact cold-storage window it passed through."
          />
          <div className="mt-12">
            <ColdChainFlow />
          </div>
        </div>
      </section>

      <section className="container-page py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative col-span-2 aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-card-hover">
                <Image
                  quality={82}
                  src="/images/processing/shrimp-sorting-01.jpg"
                  alt="Workers in hygienic gloves sorting and grading freshly processed shrimp on a draining tray"
                  fill
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-card">
                <Image
                  quality={82}
                  src="/images/products/trout.jpg"
                  alt="Close-up of fresh fish scales and eyes checked for clarity during grading"
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-navy-800 p-6 text-center shadow-card">
                <p className="font-display text-sm font-bold leading-snug text-white">
                  Graded by eye, gill colour, and firmness before a single piece is frozen.
                </p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Quality Assurance"
              title="HACCP-led quality control"
              description="Critical Control Points are identified and monitored at every stage of processing, not just at final inspection."
            />
            <ul className="mt-8 space-y-4">
              {qaSteps.map((step) => (
                <li key={step} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600 dark:text-seafoam-400" aria-hidden />
                  <span className="text-sm leading-relaxed text-navy-600 dark:text-ice-300">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="sustainability" className="scroll-mt-24 bg-navy-50/60 py-24 dark:bg-navy-800/40 sm:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Sustainability"
            title="Responsible sourcing practices"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Route,
                title: "Farm-to-Freezer Traceability",
                description: "Every lot is logged with harvest source, boat/farm ID, and processing date.",
              },
              {
                icon: Leaf,
                title: "Responsible Sourcing",
                description: "We work with licensed farms and boats that follow sustainable harvest practices.",
              },
              {
                icon: Recycle,
                title: "Considered Packaging",
                description: "Packaging is chosen to balance product protection with material efficiency.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-navy-100 bg-white p-6 text-center dark:border-navy-700 dark:bg-navy-800">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
                    <item.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display font-bold text-navy-800 dark:text-ice-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-ice-300">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-24 sm:py-28">
        <div className="grid gap-6 rounded-3xl bg-navy-800 p-10 text-white sm:grid-cols-2 sm:p-14">
          <div className="flex items-center gap-4">
            <Thermometer className="h-8 w-8 text-seafoam-300" aria-hidden />
            <div>
              <p className="font-display text-2xl font-bold">-18°C or below</p>
              <p className="text-sm text-ice-200/80">Maintained throughout storage &amp; transit</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ClipboardCheck className="h-8 w-8 text-seafoam-300" aria-hidden />
            <div>
              <p className="font-display text-2xl font-bold">100% batch logging</p>
              <p className="text-sm text-ice-200/80">Every shipment traceable to source and date</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
