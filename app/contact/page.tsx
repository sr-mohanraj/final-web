import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { RfqForm } from "@/components/RfqForm";
import { FacilityMap } from "@/components/FacilityMap";
import { InstallCard } from "@/components/InstallPrompt";
import company from "@/data/company.json";

const title = "Contact & Request a Quote";
const description =
  "Get in touch with United Enterprises for seafood export quotes, cold storage enquiries, or general questions. WhatsApp, phone, and email available.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `${title} | United Enterprises`, description, type: "website" },
  twitter: { card: "summary", title: `${title} | United Enterprises`, description },
};

export default function ContactPage() {
  const whatsappMessage = encodeURIComponent(
    "Hello United Enterprises, I'd like to enquire about your seafood export products."
  );

  return (
    <section className="container-page py-16 sm:py-24">
      <SectionHeading
        as="h1"
        eyebrow="Contact Us"
        title="Request a quote or get in touch"
        description="Tell us what you're looking for and our export team will follow up with pricing, availability, and lead times."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr,1fr] lg:gap-16">
        <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card dark:border-navy-700 dark:bg-navy-800 sm:p-8">
          <Suspense fallback={<div className="h-96" />}>
            <RfqForm />
          </Suspense>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
            <h2 className="font-display text-lg font-bold text-navy-800 dark:text-ice-100">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-teal-600 dark:text-seafoam-400" aria-hidden />
                <a
                  href={`tel:${company.contact.phone.replace(/\s/g, "")}`}
                  className="focus-ring text-navy-600 hover:text-teal-600 dark:text-ice-300 dark:hover:text-seafoam-400"
                >
                  {company.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-teal-600 dark:text-seafoam-400" aria-hidden />
                <a
                  href={`mailto:${company.contact.email}`}
                  className="focus-ring text-navy-600 hover:text-teal-600 dark:text-ice-300 dark:hover:text-seafoam-400"
                >
                  {company.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${company.contact.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-1 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#075E54] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden fill="currentColor" strokeWidth={0} />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
            <p className="mt-4 border-t border-navy-100 pt-4 text-xs text-navy-500 dark:border-navy-700 dark:text-ice-300">
              Ask for {company.contact.contactPerson} - {company.contact.contactRole}.
            </p>
          </div>

          <InstallCard />
        </div>
      </div>

      <div className="mt-16">
        <SectionHeading eyebrow="Visit Us" title="Our facility" />
        <div className="mt-8">
          <FacilityMap />
        </div>
      </div>
    </section>
  );
}
