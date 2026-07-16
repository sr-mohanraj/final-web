import { Quote } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import testimonials from "@/data/testimonials.json";

export function Testimonials() {
  return (
    <section className="bg-navy-50/60 py-20 dark:bg-navy-800/40 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Buyer Feedback" title="What our importers say" align="center" className="mx-auto" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-card dark:border-navy-700 dark:bg-navy-800">
                <Quote className="h-7 w-7 text-maroon-400" aria-hidden />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-600 dark:text-ice-300">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-navy-100 pt-4 text-sm dark:border-navy-700">
                  <span className="block font-semibold text-navy-800 dark:text-ice-100">{t.author}</span>
                  <span className="text-navy-400 dark:text-ice-400">{t.company}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-navy-400 dark:text-ice-400">
          Testimonials shown are placeholders for demonstration - to be replaced with real buyer quotes.
        </p>
      </div>
    </section>
  );
}
