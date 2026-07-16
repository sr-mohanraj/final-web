import { FileDown, ShieldCheck } from "lucide-react";
import { Reveal } from "../Reveal";
import certifications from "@/data/certifications.json";

export function CertificationsGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((cert, i) => (
        <Reveal key={cert.id} delay={i * 0.06}>
          <div className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-card dark:border-navy-700 dark:bg-navy-800">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
              <ShieldCheck className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-navy-800 dark:text-ice-100">
              {cert.name}
            </h3>
            <p className="text-xs text-navy-400 dark:text-ice-400">{cert.fullName}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500 dark:text-ice-300">
              {cert.description}
            </p>
            <dl className="mt-4 space-y-1 text-xs text-navy-400 dark:text-ice-400">
              <div className="flex justify-between gap-2">
                <dt>Issuer</dt>
                <dd className="text-right">{cert.issuer}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>Issued</dt>
                <dd>{cert.issued}</dd>
              </div>
            </dl>
            <a
              href={cert.pdfUrl}
              download
              className="focus-ring mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-navy-200 px-4 py-2 text-xs font-semibold text-navy-700 transition-colors hover:bg-navy-700 hover:text-white dark:border-navy-600 dark:text-ice-200 dark:hover:bg-navy-700"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden />
              Download certificate (PDF)
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
