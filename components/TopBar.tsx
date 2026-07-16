import { Facebook, Globe2, Instagram, Linkedin, Mail, Phone, ShieldCheck } from "lucide-react";
import company from "@/data/company.json";

export function TopBar() {
  return (
    <div className="hidden bg-maroon-600 text-white sm:block">
      <div className="container-page flex items-center justify-between gap-6 py-1.5 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-white/85">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            HACCP &middot; BRCGS &middot; ISO 22000 Certified
          </span>
          <span className="hidden items-center gap-1.5 text-white/85 lg:inline-flex">
            <Globe2 className="h-3.5 w-3.5" aria-hidden />
            Shipping to 18+ Countries
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`tel:${company.contact.phone.replace(/\s/g, "")}`}
            className="focus-ring relative inline-flex items-center gap-1.5 text-white/85 hover:text-white before:absolute before:-inset-x-2 before:-inset-y-2.5 before:content-['']"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden md:inline">{company.contact.phone}</span>
          </a>
          <a
            href={`mailto:${company.contact.email}`}
            className="focus-ring relative hidden items-center gap-1.5 text-white/85 hover:text-white before:absolute before:-inset-x-2 before:-inset-y-2.5 before:content-[''] md:inline-flex"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden />
            {company.contact.email}
          </a>
          <span className="flex items-center gap-3.5 border-l border-white/20 pl-4">
            <a
              href={company.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring relative text-white/85 hover:text-white before:absolute before:-inset-2.5 before:content-['']"
              aria-label="United Enterprises on LinkedIn"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a
              href={company.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring relative text-white/85 hover:text-white before:absolute before:-inset-2.5 before:content-['']"
              aria-label="United Enterprises on Facebook"
            >
              <Facebook className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a
              href={company.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring relative text-white/85 hover:text-white before:absolute before:-inset-2.5 before:content-['']"
              aria-label="United Enterprises on Instagram"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden />
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
