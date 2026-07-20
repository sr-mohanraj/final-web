import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Recycle, Route } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";

const points = [
  {
    icon: Route,
    title: "Farm-to-Freezer Traceability",
    description: "Every batch is logged from harvest source through to final cold-storage dispatch.",
  },
  {
    icon: Leaf,
    title: "Responsible Sourcing",
    description: "We partner with farms and boats that follow licensed, sustainable practices.",
  },
  {
    icon: Recycle,
    title: "Considered Packaging",
    description: "Packaging formats chosen to reduce waste while protecting product integrity in transit.",
  },
];

export function Sustainability() {
  return (
    <section className="container-page py-24 sm:py-32">
      <div className="grid gap-12 overflow-hidden rounded-3xl bg-navy-800 lg:grid-cols-2">
        <div className="relative min-h-[280px]">
          <Image
            quality={82}
            src="/images/harvest/shrimp-harvest-03-inspection.jpg"
            alt="A worker inspects freshly harvested shrimp for quality at the source"
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <SectionHeading
            number="04"
            eyebrow="Sustainability & Traceability"
            title="Responsible sourcing, tracked from source to shipment."
            description="We believe reliable exports start with responsible sourcing decisions made long before product reaches our plant."
            className="text-white [&>p]:text-ice-200/90 [&>h2]:text-white"
          />
          <div className="mt-8 space-y-5">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <div className="flex gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-seafoam-300">
                    <point.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ice-200/80">{point.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Link
            href="/process#sustainability"
            className="focus-ring mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-seafoam-300 hover:text-seafoam-200"
          >
            Read our sustainability practices
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
