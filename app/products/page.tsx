import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { FileDown } from "lucide-react";
import { CatalogClient } from "@/components/products/CatalogClient";
import products from "@/data/products.json";
import type { Product } from "@/lib/types";

const title = "Product Catalog";
const description =
  "Browse United Enterprises' full seafood export catalog - shrimp, prawns, fish, cephalopods, crab, and lobster, filterable by processing type.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: { title: `${title} | United Enterprises`, description, type: "website" },
  twitter: { card: "summary", title: `${title} | United Enterprises`, description },
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image
            quality={82}
            src="/images/hero/frozen-fish-retail.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-navy-900/50" />
        <div className="container-page relative z-10">
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-seafoam-300">Catalog</p>
          <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Our full product range
          </h1>
          <p className="mt-5 max-w-xl text-ice-200/90">
            Filter by species category, processing type, or search directly. Every listing links to a
            detailed spec sheet and quote request.
          </p>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <div className="flex justify-end">
          <a
            href="/documents/catalog.pdf"
            className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-900 dark:bg-teal-600 dark:hover:bg-teal-700"
          >
            <FileDown className="h-4 w-4" aria-hidden />
            Download Full Catalog (PDF)
          </a>
        </div>

        <div className="mt-8">
          {/* Visually-hidden: keeps heading levels sequential (h1 in the hero above, ProductCard's
              h3 inside the grid below) without duplicating the hero title on screen. */}
          <h2 className="sr-only">Catalog results</h2>
          <Suspense fallback={<div className="h-96" />}>
            <CatalogClient products={products as Product[]} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
