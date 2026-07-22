import Image from "next/image";
import { BadgeCheck, Leaf, ShieldCheck, Truck } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";

const points = [
  {
    icon: ShieldCheck,
    title: "Quality Certifications",
    description: "HACCP and BRCGS-aligned processes govern every batch, from intake to dispatch.",
  },
  {
    icon: Truck,
    title: "Cold-Chain Integrity",
    description: "Our own 200 MT cold storage means product never leaves controlled temperatures.",
  },
  {
    icon: Leaf,
    title: "Sustainable Sourcing",
    description: "Long-term partnerships with responsible farms and licensed harvest boats.",
  },
  {
    icon: BadgeCheck,
    title: "Reliable Export Logistics",
    description: "Documentation and dispatch planned around your buyer's port and lead time.",
  },
];

export function WhyUs() {
  return (
    <section className="container-page py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-card-hover sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              quality={82}
              src="/images/facility/cold-storage-worker-stock.jpg"
              alt="A worker moving through a temperature-controlled cold storage facility with racked shelving"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            number="01"
            eyebrow="Why United Enterprises"
            title="Cold chain discipline, built in-house."
            description="We control the parts of the process that determine whether seafood arrives the way it left: temperature, timing, and traceability."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <div className="flex gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-navy-800 dark:text-seafoam-400">
                    <point.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy-800 dark:text-ice-100">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-500 dark:text-ice-300">
                      {point.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
