import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileText } from "lucide-react";
import productsData from "@/data/products.json";
import certificationsData from "@/data/certifications.json";
import type { Product } from "@/lib/types";
import { CATEGORY_LABELS, PROCESSING_LABELS } from "@/lib/taxonomy";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/Button";
import { SITE_URL } from "@/lib/site";

const products = productsData as Product[];

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const product = products.find((p) => p.id === params.id);
  if (!product) return {};
  const title = product.name;
  const description = `${product.name} (${product.scientificName}) - ${product.description}`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title,
      description,
      type: "website",
      images: product.image
        ? [{ url: product.image }]
        : [{ url: "/images/brand/logomark-square.png", width: 1024, height: 1024, alt: "United Enterprises logo" }],
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const certLookup = new Map(certificationsData.map((c) => [c.id, c]));

  // No `offers`/price here by design: this is a B2B, quote-based catalog with no
  // fixed retail price, and Google's structured-data guidelines treat a fabricated
  // price (e.g. "0") as invalid/misleading data rather than a harmless placeholder.
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: CATEGORY_LABELS[product.category],
    image: product.image ? `${SITE_URL}${product.image}` : undefined,
    brand: { "@type": "Brand", name: "United Enterprises" },
    url: `${SITE_URL}/products/${product.id}`,
  };

  return (
    <section className="container-page py-16 sm:py-24">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <Link
        href="/products"
        className="focus-ring inline-flex items-center gap-1.5 text-sm font-medium text-navy-500 hover:text-teal-600 dark:text-ice-300 dark:hover:text-seafoam-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to catalog
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-navy-50 shadow-card-hover dark:bg-navy-900">
          {product.image ? (
            <Image
              quality={82}
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-contain"
            />
          ) : (
            <PlaceholderPhoto category={product.category} className="h-full w-full" />
          )}
        </div>

        <div>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-navy-800 dark:text-seafoam-400">
            {CATEGORY_LABELS[product.category]}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-navy-800 dark:text-ice-100 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-1 text-base italic text-navy-500 dark:text-ice-300">{product.scientificName}</p>
          <p className="mt-5 leading-relaxed text-navy-600 dark:text-ice-300">{product.description}</p>

          <dl className="mt-8 grid gap-4 rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-ice-300">
                Sizing / Count
              </dt>
              <dd className="mt-1 text-sm text-navy-700 dark:text-ice-200">{product.sizes.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-ice-300">
                Packing
              </dt>
              <dd className="mt-1 text-sm text-navy-700 dark:text-ice-200">{product.packing}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-ice-300">
                Shelf Life
              </dt>
              <dd className="mt-1 text-sm text-navy-700 dark:text-ice-200">{product.shelfLife}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-ice-300">
                Processing Types
              </dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {product.processingTypes.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-600 dark:bg-navy-700 dark:text-ice-300"
                  >
                    {PROCESSING_LABELS[t]}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-500 dark:text-ice-300">
              Certifications
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              {product.certifications.map((certId) => {
                const cert = certLookup.get(certId);
                if (!cert) return null;
                return (
                  <span
                    key={certId}
                    className="inline-flex items-center gap-1.5 text-sm text-navy-600 dark:text-ice-300"
                  >
                    <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-seafoam-400" aria-hidden />
                    {cert.name}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/contact?intent=quote&product=${product.id}`}>Request Quote</Button>
            <Button href="/documents/catalog.pdf" variant="outline">
              <FileText className="h-4 w-4" aria-hidden />
              Full Catalog PDF
            </Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-2xl font-bold text-navy-800 dark:text-ice-100">
            More from {CATEGORY_LABELS[product.category]}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
