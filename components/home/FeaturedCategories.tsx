import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { PlaceholderPhoto } from "../PlaceholderPhoto";
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS } from "@/lib/taxonomy";
import type { ProductCategory } from "@/lib/types";

const categories: {
  id: ProductCategory;
  image: string | null;
  imageAlt: string;
}[] = [
  {
    id: "shrimp-prawns",
    image: "/images/harvest/shrimp-harvest-02-crates.jpg",
    imageAlt: "Crates of freshly harvested shrimp ready for transport to the processing plant",
  },
  {
    id: "fish",
    image: "/images/products/red-snapper.webp",
    imageAlt: "Whole red snapper fish on a plain background",
  },
  {
    id: "cephalopods",
    image: "/images/products/cuttlefish.webp",
    imageAlt: "Illustration of a whole cuttlefish",
  },
  {
    id: "crab-lobster",
    image: "/images/products/mud-crab.jpg",
    imageAlt: "Whole cooked mud crab on a plain background, shown for species reference",
  },
];

export function FeaturedCategories() {
  return (
    <section className="bg-navy-50/60 py-20 dark:bg-navy-800/40 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Catalog"
          title="Product categories"
          description="Explore our full range by species group, or head straight to the catalog to filter by processing type and size."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.08}>
              <Link
                href={`/products?category=${cat.id}`}
                className="focus-ring hover-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-shadow dark:border-navy-700 dark:bg-navy-800"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {cat.image ? (
                    <Image
                      quality={82}
                      src={cat.image}
                      alt={cat.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <PlaceholderPhoto category={cat.id} className="h-full w-full" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-navy-800 dark:text-ice-100">
                    {CATEGORY_LABELS[cat.id]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-navy-500 dark:text-ice-300">
                    {CATEGORY_DESCRIPTIONS[cat.id]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-seafoam-400">
                    Browse catalog
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
