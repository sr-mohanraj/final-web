"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import clsx from "clsx";
import type { Product, ProductCategory, ProcessingType } from "@/lib/types";
import { CATEGORY_LABELS, CATEGORY_ORDER, PROCESSING_LABELS } from "@/lib/taxonomy";
import { ProductCard } from "../ProductCard";

const ALL_PROCESSING_TYPES = Object.keys(PROCESSING_LABELS) as ProcessingType[];

export function CatalogClient({ products }: { products: Product[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = (searchParams.get("category") as ProductCategory | null) ?? "all";
  const [category, setCategory] = useState<ProductCategory | "all">(initialCategory);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [processingTypes, setProcessingTypes] = useState<ProcessingType[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (query) params.set("q", query);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, query]);

  const availableProcessingTypes = useMemo(() => {
    const set = new Set<ProcessingType>();
    products
      .filter((p) => category === "all" || p.category === category)
      .forEach((p) => p.processingTypes.forEach((t) => set.add(t)));
    return ALL_PROCESSING_TYPES.filter((t) => set.has(t));
  }, [products, category]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (processingTypes.length > 0 && !processingTypes.some((t) => p.processingTypes.includes(t))) {
        return false;
      }
      if (q && !`${p.name} ${p.scientificName}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, category, processingTypes, query]);

  const toggleProcessingType = (type: ProcessingType) => {
    setProcessingTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]));
  };

  const clearFilters = () => {
    setCategory("all");
    setProcessingTypes([]);
    setQuery("");
  };

  const activeFilterCount = (category !== "all" ? 1 : 0) + processingTypes.length + (query ? 1 : 0);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400"
            aria-hidden
          />
          <label htmlFor="catalog-search" className="sr-only">
            Search products by name or species
          </label>
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or scientific name..."
            className="focus-ring min-h-[48px] w-full rounded-full border border-navy-200 bg-white py-3 pl-12 pr-4 text-sm text-navy-800 placeholder:text-navy-400 dark:border-navy-700 dark:bg-navy-800 dark:text-ice-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={clsx(
              "focus-ring min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition-colors",
              category === "all"
                ? "bg-navy-800 text-white dark:bg-teal-600"
                : "bg-navy-50 text-navy-600 hover:bg-navy-100 dark:bg-navy-800 dark:text-ice-300"
            )}
          >
            All Categories
          </button>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={clsx(
                "focus-ring min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition-colors",
                category === cat
                  ? "bg-navy-800 text-white dark:bg-teal-600"
                  : "bg-navy-50 text-navy-600 hover:bg-navy-100 dark:bg-navy-800 dark:text-ice-300"
              )}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            aria-controls="processing-filters"
            className="focus-ring ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-navy-200 px-4 py-2 text-sm font-medium text-navy-700 dark:border-navy-700 dark:text-ice-200"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Processing Type
            {processingTypes.length > 0 && (
              <span className="ml-1 rounded-full bg-maroon-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {processingTypes.length}
              </span>
            )}
          </button>
        </div>

        {filtersOpen && (
          <div
            id="processing-filters"
            className="flex flex-wrap gap-2 rounded-2xl border border-navy-100 bg-navy-50/60 p-4 dark:border-navy-700 dark:bg-navy-800/60"
          >
            {availableProcessingTypes.map((type) => {
              const activeType = processingTypes.includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={activeType}
                  onClick={() => toggleProcessingType(type)}
                  className={clsx(
                    "focus-ring min-h-[36px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    activeType
                      ? "border-teal-600 bg-teal-600 text-white"
                      : "border-navy-200 bg-white text-navy-600 hover:border-teal-400 dark:border-navy-600 dark:bg-navy-800 dark:text-ice-300"
                  )}
                >
                  {PROCESSING_LABELS[type]}
                </button>
              );
            })}
          </div>
        )}

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="focus-ring inline-flex w-fit items-center gap-1 text-xs font-medium text-navy-400 hover:text-maroon-500 dark:text-ice-400"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
            Clear all filters
          </button>
        )}
      </div>

      <p className="mt-6 text-sm text-navy-400 dark:text-ice-400" aria-live="polite">
        Showing {filtered.length} of {products.length} products
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-navy-200 py-16 text-center dark:border-navy-700">
          <p className="text-lg font-semibold text-navy-700 dark:text-ice-200">No products match your filters</p>
          <p className="mt-1 text-sm text-navy-400 dark:text-ice-400">Try clearing filters or searching a different term.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="focus-ring mt-5 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white dark:bg-teal-600"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
