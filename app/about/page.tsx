import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Timeline } from "@/components/about/Timeline";
import { Leadership } from "@/components/about/Leadership";
import { CertificationsGrid } from "@/components/about/CertificationsGrid";
import { FacilityMap } from "@/components/FacilityMap";
import company from "@/data/company.json";

const title = "About Us";
const description =
  "Learn about United Enterprises' story, milestones, certifications, and cold storage facility in Chennai, India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `${title} | United Enterprises`, description, type: "website" },
  twitter: { card: "summary", title: `${title} | United Enterprises`, description },
};

const values = [
  {
    title: "Quality First",
    description: "Every batch is graded, inspected, and documented before it reaches cold storage.",
  },
  {
    title: "Cold Chain Discipline",
    description: "We own our storage infrastructure so temperature control is never outsourced.",
  },
  {
    title: "Long-Term Partnerships",
    description: "We work with the same farms, boats, and buyers season after season.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image
            quality={82}
            src="/images/facility/cold-storage-04-corridor.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-navy-900/50" />
        <div className="container-page relative z-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-seafoam-300">About Us</p>
          <h1 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">
            Built on cold chain discipline, growing into global export.
          </h1>
          <p className="mt-5 max-w-xl text-ice-200/90">{company.description}</p>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          <SectionHeading
            eyebrow="Our Story"
            title="From cold storage specialists to seafood exporters"
            description="PLACEHOLDER: United Enterprises began as a cold chain and warehousing partner for temperature-sensitive goods in Chennai. Backed by our own freezer rooms, chiller rooms, and ante-room facility, we expanded into processing and exporting seafood directly - giving buyers a single, accountable partner from harvest to shipment."
            className="lg:col-span-2"
          />
          <Reveal className="lg:col-span-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card lg:aspect-auto lg:h-full">
              <Image
                quality={82}
                src="/images/facility/fish-processing-table.jpg"
                alt="A team member processing fresh fish on a stainless steel table at the plant"
                fill
                sizes="(min-width: 1024px) 28vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.08}>
              <div className="rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
                <h3 className="font-display text-lg font-bold text-navy-800 dark:text-ice-100">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-ice-300">
                  {value.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy-50/60 py-20 dark:bg-navy-800/40 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Milestones" title="Company timeline" />
          <div className="mt-12">
            <Timeline />
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <SectionHeading eyebrow="Leadership" title="The team behind our cold chain" />
        <div className="mt-12">
          <Leadership />
        </div>
      </section>

      <section className="bg-navy-50/60 py-20 dark:bg-navy-800/40 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Certifications & Compliance"
            title="Verified quality, on paper"
            description="Download certificate PDFs for your supplier qualification records. All figures and documents shown are placeholders pending client-supplied originals."
          />
          <div className="mt-12">
            <CertificationsGrid />
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <SectionHeading
          eyebrow="Facilities"
          title="Our cold storage & processing facility"
          description="Two freezer rooms and two chiller rooms (50 MT each) plus a 60 MT ante-room, all temperature-monitored around the clock."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Freezer Rooms", value: "2 x 50 MT", range: "-18 to -20°C" },
            { label: "Chiller Rooms", value: "2 x 50 MT", range: "+2 to +5°C" },
            { label: "Ante Room", value: "60 MT", range: "+2 to +5°C" },
            { label: "Total Capacity", value: "200+ MT", range: "Multi-zone" },
          ].map((room) => (
            <div key={room.label} className="rounded-2xl border border-navy-100 bg-white p-5 text-center dark:border-navy-700 dark:bg-navy-800">
              <p className="font-display text-2xl font-bold text-teal-600 dark:text-seafoam-400">{room.value}</p>
              <p className="mt-1 text-sm font-medium text-navy-700 dark:text-ice-200">{room.label}</p>
              <p className="text-xs text-navy-500 dark:text-ice-300">{room.range}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              quality={82}
              src="/images/facility/cold-storage-01.jpg"
              alt="Freezer room interior with blue and orange racking at the United Enterprises cold storage facility"
              fill
              sizes="(min-width: 640px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              quality={82}
              src="/images/facility/cold-storage-02-exit.jpg"
              alt="Cold storage room exit door with temperature control panel at the processing facility"
              fill
              sizes="(min-width: 640px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-8">
          <FacilityMap />
        </div>
      </section>
    </>
  );
}
