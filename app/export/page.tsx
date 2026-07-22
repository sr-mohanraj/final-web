import type { Metadata } from "next";
import Image from "next/image";
import { Anchor, Clock, Container, FileCheck2, Plane } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { MarketsMap } from "@/components/MarketsMap";
import markets from "@/data/markets.json";

const title = "Export & Global Markets";
const description =
  "United Enterprises ships frozen seafood to buyers across the Middle East, Southeast Asia, East Asia, Europe, Africa, and South Asia, with full export documentation support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/export" },
  openGraph: { title: `${title} | United Enterprises`, description, type: "website" },
  twitter: { card: "summary", title: `${title} | United Enterprises`, description },
};

const portIcons = [Anchor, Anchor, Plane];

export default function ExportPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-28">
        <div className="absolute inset-0 opacity-25">
          <Image
            quality={82}
            src="/images/facility/cold-storage-02-exit.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/85 to-navy-900/60" />
        <div className="container-page relative z-10">
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-seafoam-300">
            Export &amp; Global Markets
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">
            Shipping premium seafood to buyers worldwide
          </h1>
          <p className="mt-5 max-w-xl text-ice-200/90">
            From our Chennai processing base, we serve importers across six regions with reliable
            documentation and cold-chain shipping.
          </p>
        </div>
      </section>

      <section className="container-page py-24 sm:py-32">
        <SectionHeading eyebrow="Where We Ship" title="Our export markets" />
        <div className="mt-12">
          <MarketsMap />
        </div>
      </section>

      <section className="bg-navy-50/60 py-24 dark:bg-navy-800/40 sm:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Logistics"
            title="Shipping &amp; port capabilities"
            description="Reliable access to major container and air freight terminals near our processing facility."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {markets.logistics.ports.map((port, i) => {
              const Icon = portIcons[i] ?? Anchor;
              return (
                <Reveal key={port.name} delay={i * 0.08}>
                  <div className="rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
                    <Icon className="h-6 w-6 text-teal-600 dark:text-seafoam-400" aria-hidden />
                    <h3 className="mt-3 font-display font-bold text-navy-800 dark:text-ice-100">
                      {port.name}
                    </h3>
                    <p className="mt-1 text-sm text-navy-500 dark:text-ice-300">{port.type}</p>
                    <p className="mt-2 text-xs text-navy-500 dark:text-ice-300">{port.distanceFromFacility}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
              <div className="flex items-center gap-3">
                <Container className="h-6 w-6 text-teal-600 dark:text-seafoam-400" aria-hidden />
                <h3 className="font-display font-bold text-navy-800 dark:text-ice-100">
                  Container Capacity
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-navy-500 dark:text-ice-300">
                {markets.logistics.containerCapacity}
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-teal-600 dark:text-seafoam-400" aria-hidden />
                <h3 className="font-display font-bold text-navy-800 dark:text-ice-100">
                  Typical Lead Times
                </h3>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-navy-500 dark:text-ice-300">
                {markets.logistics.leadTimes.map((lt) => (
                  <li key={lt.destination} className="flex justify-between gap-3">
                    <span>{lt.destination}</span>
                    <span className="font-medium text-navy-700 dark:text-ice-200">{lt.duration}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-24 sm:py-32">
        <SectionHeading
          eyebrow="Export Documentation"
          title="Compliance &amp; paperwork, handled"
          description="Standard export documents are prepared per shipment to match your import requirements."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {markets.logistics.documentation.map((doc, i) => (
            <Reveal key={doc.name} delay={i * 0.06}>
              <div className="flex gap-3.5 rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
                <FileCheck2 className="h-5 w-5 shrink-0 text-teal-600 dark:text-seafoam-400" aria-hidden />
                <div>
                  <h3 className="font-bold text-navy-800 dark:text-ice-100">{doc.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy-500 dark:text-ice-300">
                    {doc.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
