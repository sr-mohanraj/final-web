import { Award, Globe2, Snowflake, Factory } from "lucide-react";
import { CountUp } from "../CountUp";
import { Reveal } from "../Reveal";
import company from "@/data/company.json";

const stats = [
  {
    icon: Factory,
    value: company.stats.yearsInBusiness,
    suffix: "+",
    label: "Years in Business",
  },
  {
    icon: Snowflake,
    value: company.stats.processingCapacityMtPerDay,
    suffix: " MT/day",
    label: "Processing Capacity",
  },
  {
    icon: Award,
    value: company.stats.coldStorageCapacityMt,
    suffix: " MT",
    label: "Cold Storage Capacity",
  },
  {
    icon: Globe2,
    value: company.stats.exportMarkets,
    suffix: "+",
    label: "Export Markets",
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-navy-100 bg-white py-12 dark:border-navy-700 dark:bg-navy-800" aria-label="Company statistics">
      <div className="container-page grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
                <stat.icon className="h-5 w-5" aria-hidden />
              </span>
              <p className="font-display text-3xl font-bold text-navy-800 dark:text-ice-100 sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-navy-500 dark:text-ice-300">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="container-page mt-8 text-center text-xs text-navy-500 dark:text-ice-300">
        Figures shown are placeholders for demonstration - to be replaced with verified company data.
      </p>
    </section>
  );
}
