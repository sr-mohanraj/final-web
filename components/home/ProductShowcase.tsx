"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { PlaceholderPhoto } from "../PlaceholderPhoto";
import { Button } from "../ui/Button";
import productsData from "@/data/products.json";
import type { Product } from "@/lib/types";

const allProducts = productsData as Product[];

function ProductCard({ product, tabIndex }: { product: Product; tabIndex?: number }) {
  return (
    <Link
      href={`/products/${product.id}`}
      tabIndex={tabIndex}
      className="focus-ring hover-lift group flex w-[210px] shrink-0 flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card dark:border-navy-700 dark:bg-white sm:w-[230px]"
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
  );
}

export function ProductShowcase() {
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUserPaused(true);
    }
  }, []);

  const running = !userPaused && !isHovered && !isFocused;

  return (
    <section className="bg-white py-24 dark:bg-navy-900 sm:py-32">
      <div className="container-page">
        <SectionHeading align="center" eyebrow="Our Catalog" title="Our Products" className="mx-auto" />
      </div>

      <Reveal className="relative mt-12">
        <div
          role="region"
          aria-label="Product catalog, auto-scrolling"
          className="marquee-fade overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        >
          <div
            className="animate-marquee flex w-max gap-6 py-2"
            style={{ animationPlayState: running ? "running" : "paused" }}
          >
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {allProducts.map((product) => (
              <ProductCard key={`${product.id}-dup`} product={product} tabIndex={-1} />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? "Play auto-scrolling product catalog" : "Pause auto-scrolling product catalog"}
          aria-pressed={userPaused}
          className="focus-ring absolute -top-2 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-700 shadow-card-hover hover:bg-navy-50 dark:bg-navy-800 dark:text-ice-100 sm:right-8"
        >
          {userPaused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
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
