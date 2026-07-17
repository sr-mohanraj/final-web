"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { PlaceholderPhoto } from "../PlaceholderPhoto";
import { Button } from "../ui/Button";
import productsData from "@/data/products.json";
import type { Product } from "@/lib/types";

const featured = (productsData as Product[]).filter((p) => p.featured);

export function ProductShowcase() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = (card?.offsetWidth ?? 240) + 24;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: amount * direction, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
      <div className="container-page">
        <SectionHeading align="center" eyebrow="Our Catalog" title="Our Products" className="mx-auto" />
      </div>

      <Reveal className="relative mt-12">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous products"
          className="focus-ring absolute left-2 top-[92px] z-10 hidden h-11 w-11 items-center justify-center rounded-full bg-white text-navy-700 shadow-card-hover hover:bg-navy-50 dark:bg-navy-800 dark:text-ice-100 sm:left-4 sm:flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>

        <div
          ref={scrollerRef}
          role="region"
          aria-label="Featured products"
          className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-2 sm:px-16"
        >
          {featured.map((product) => (
            <Link
              key={product.id}
              data-card
              href={`/products/${product.id}`}
              className="focus-ring hover-lift group flex w-[210px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card dark:border-navy-700 dark:bg-white sm:w-[230px]"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-white">
                {product.image ? (
                  <Image
                    quality={82}
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="230px"
                    className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <PlaceholderPhoto category={product.category} className="h-full w-full" />
                )}
              </div>
              <div className="px-4 py-4 text-center">
                <p className="text-sm font-bold uppercase tracking-wide text-navy-800">{product.name}</p>
                <p className="mt-1 text-xs italic text-navy-500">({product.scientificName})</p>
              </div>
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next products"
          className="focus-ring absolute right-2 top-[92px] z-10 hidden h-11 w-11 items-center justify-center rounded-full bg-white text-navy-700 shadow-card-hover hover:bg-navy-50 dark:bg-navy-800 dark:text-ice-100 sm:right-4 sm:flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </Reveal>

      <div className="mt-10 flex justify-center">
        <Button href="/products" variant="primary">
          View All
        </Button>
      </div>
    </section>
  );
}
