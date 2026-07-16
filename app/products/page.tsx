import type { Metadata } from "next";
import { Suspense } from "react";
import { FileDown } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { CatalogClient } from "@/components/products/CatalogClient";
import products from "@/data/products.json";
import type { Product } from "@/lib/types";

export const metadata: Metadata = {
  title: "Product Catalog",
  description:
    "Browse United Enterprises' full seafood export catalog - shrimp, prawns, fish, cephalopods, crab, and lobster, filterable by processing type.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="container-page py-16 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Catalog"
          title="Our full product range"
          description="Filter by species category, processing type, or search directly. Every listing links to a detailed spec sheet and quote request."
        />
        <a
          href="/documents/catalog.pdf"
          className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-900 dark:bg-teal-600 dark:hover:bg-teal-700"
        >
          <FileDown className="h-4 w-4" aria-hidden />
          Download Full Catalog (PDF)
        </a>
      </div>

      <div className="mt-12">
        <Suspense fallback={<div className="h-96" />}>
          <CatalogClient products={products as Product[]} />
        </Suspense>
      </div>
    </section>
  );
}
