import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { Product } from "@/lib/types";
import { CATEGORY_LABELS, PROCESSING_LABELS } from "@/lib/taxonomy";
import { PlaceholderPhoto } from "./PlaceholderPhoto";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <div className="hover-lift group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-shadow duration-300 dark:border-navy-700 dark:bg-navy-800">
      <Link href={`/products/${product.id}`} className="focus-ring flex flex-1 flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-50 dark:bg-navy-900">
          {product.image ? (
            <Image
              quality={82}
              src={product.image}
              alt={product.imageAlt}
              fill
              priority={priority}
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 90vw"
              className="object-contain transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <PlaceholderPhoto category={product.category} className="h-full w-full" />
          )}
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-navy-700 shadow-sm backdrop-blur-sm dark:bg-navy-900/80 dark:text-ice-200">
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 pb-0">
          <h3 className="font-display text-lg font-bold text-navy-800 dark:text-ice-100">
            {product.name}
          </h3>
          <p className="mt-0.5 text-sm italic text-navy-500 dark:text-ice-300">{product.scientificName}</p>
          <p className="mt-3 line-clamp-2 text-sm text-navy-500 dark:text-ice-300">{product.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.processingTypes.slice(0, 3).map((type) => (
              <span
                key={type}
                className="rounded-full bg-navy-50 px-2.5 py-1 text-[11px] font-medium text-navy-600 dark:bg-navy-700 dark:text-ice-300"
              >
                {PROCESSING_LABELS[type]}
              </span>
            ))}
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-seafoam-400">
            View details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </Link>
      <div className="px-5 pb-5 pt-4">
        <Link
          href={`/contact?intent=quote&product=${product.id}`}
          className="focus-ring flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-teal-600 text-sm font-semibold text-teal-600 transition-colors hover:bg-teal-600 hover:text-white dark:border-seafoam-400 dark:text-seafoam-400 dark:hover:bg-seafoam-400 dark:hover:text-navy-900"
        >
          <FileText className="h-4 w-4" aria-hidden />
          Request Quote
        </Link>
      </div>
    </div>
  );
}
