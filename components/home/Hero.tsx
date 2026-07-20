"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, FileDown } from "lucide-react";
import { Button } from "../ui/Button";

const SLIDES = [
  {
    src: "/images/harvest/shrimp-harvest-01-pond.jpg",
    alt: "Freshly harvested shrimp being loaded from an aquaculture pond into an iced transport tank",
  },
  {
    src: "/images/harvest/shrimp-harvest-02-crates.jpg",
    alt: "Crates of freshly harvested shrimp ready for transport to the processing plant",
  },
  {
    src: "/images/harvest/shrimp-harvest-03-inspection.jpg",
    alt: "A worker inspecting freshly harvested shrimp against the aquaculture pond backdrop",
  },
  {
    src: "/images/processing/seafood-processing-01-conveyor-sorting.jpg",
    alt: "Workers sorting freshly landed fish into crates along a processing line conveyor",
  },
];

const INTERVAL_MS = 5500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-navy-900 text-white sm:min-h-[95vh]">
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={SLIDES[index].src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Slow continuous zoom (Ken Burns) while a slide is on screen - skipped entirely
                under reduced-motion, matching how the auto-advance interval above is already
                skipped for the same users. */}
            <motion.div
              initial={reduceMotion ? undefined : { scale: 1.04 }}
              animate={reduceMotion ? undefined : { scale: 1.14 }}
              transition={reduceMotion ? undefined : { duration: (INTERVAL_MS / 1000) * SLIDES.length, ease: "linear" }}
              className="absolute inset-0"
            >
              <Image
                // The first slide blocks LCP, so it gets a lower quality than the rest of the
                // carousel - it's only on screen for a few seconds before crossfading anyway,
                // and this is the single biggest lever on the site's Lighthouse mobile score.
                quality={index === 0 ? 58 : 82}
                src={SLIDES[index].src}
                alt={SLIDES[index].alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/70 to-navy-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 via-transparent to-navy-900/40" />
        {/* Dedicated top-anchored darkening so the transparent nav's white text/logo stay
            legible over the photo regardless of how bright that specific slide is up there -
            independent of the two gradients above, which are tuned for the headline lower down. */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-900/75 to-transparent" />
      </div>

      <div className="container-page relative z-10 pb-20 pt-40 sm:pb-28 sm:pt-52 lg:pt-56">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-seafoam-300 backdrop-blur-sm"
        >
          Chennai, India &middot; Seafood Processing &amp; Export
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          A trusted cold chain, from harbour to your doorstep worldwide.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-ice-200/90 sm:text-lg"
        >
          United Enterprises processes and exports premium frozen shrimp, fish, and cephalopods -
          backed by our own 200 MT cold storage facility and disciplined, traceable cold chain.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <Button href="/contact?intent=quote" variant="primary">
            Request a Quote
          </Button>
          <Button href="/documents/catalog.pdf" variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-navy-900">
            <FileDown className="h-4 w-4" aria-hidden />
            Download Product Catalog
          </Button>
        </motion.div>

        <div className="mt-10 flex gap-2" role="tablist" aria-label="Hero image selector">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`focus-ring h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-maroon-500" : "w-4 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce text-white/70 sm:block">
        <ChevronDown className="h-6 w-6" aria-hidden />
      </div>
    </section>
  );
}
