import Link from "next/link";
import { BadgeCheck, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";
import { Logo } from "./Logo";
import company from "@/data/company.json";
import certifications from "@/data/certifications.json";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-maroon-500 text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">{company.description}</p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={company.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-maroon-600"
              aria-label="United Enterprises on LinkedIn"
            >
              <Linkedin className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={company.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-maroon-600"
              aria-label="United Enterprises on Facebook"
            >
              <Facebook className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={company.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-maroon-600"
              aria-label="United Enterprises on Instagram"
            >
              <Instagram className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Quick Links</h2>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="focus-ring inline-flex min-h-[44px] items-center text-sm text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/documents/catalog.pdf"
                className="focus-ring inline-flex min-h-[44px] items-center text-sm text-white/80 hover:text-white"
              >
                Download Catalog (PDF)
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden />
              <span>
                {company.addresses[0].line1}, {company.addresses[0].line2}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-white" aria-hidden />
              <a
                href={`tel:${company.contact.phone.replace(/\s/g, "")}`}
                className="focus-ring relative inline-flex min-h-[44px] items-center hover:text-white"
              >
                {company.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-white" aria-hidden />
              <a
                href={`mailto:${company.contact.email}`}
                className="focus-ring relative inline-flex min-h-[44px] items-center hover:text-white"
              >
                {company.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Certifications</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {certifications.map((cert) => (
              <li
                key={cert.id}
                className="flex items-center gap-1.5 rounded-full border border-white/30 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90"
                title={cert.fullName}
              >
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-white/80" aria-hidden />
                {cert.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 py-6">
        <div className="container-page flex flex-col items-center justify-between gap-3 text-xs text-white/70 sm:flex-row">
          <p>
            &copy; {year} {company.legalName}. All rights reserved.
          </p>
          <p>Placeholder branding &amp; figures shown for demonstration - replace with verified company data.</p>
        </div>
      </div>
    </footer>
  );
}
