"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, ShieldCheck, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { ThemeToggle } from "./ThemeToggle";
import company from "@/data/company.json";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-navy-900/50 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-y-0 right-0 z-50 flex h-full w-[86%] max-w-sm flex-col bg-navy-900/95 shadow-2xl backdrop-blur-xl outline-none lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
              <Logo compact inverted />
              <div className="flex items-center gap-1">
                <ThemeToggle inverted />
                <button
                  type="button"
                  onClick={onClose}
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/15"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" aria-hidden />
                </button>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-2 py-4" aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`focus-ring flex min-h-[52px] items-center rounded-xl px-4 text-lg font-medium transition-colors ${
                          active ? "bg-maroon-500 text-white" : "text-white hover:bg-white/10"
                        }`}
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 flex items-center gap-1.5 px-4 text-xs font-medium uppercase tracking-wide text-white">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                HACCP &middot; BRCGS &middot; ISO 22000 Certified
              </p>
            </nav>

            <div className="border-t border-white/15 p-5">
              <Button href="/contact?intent=quote" className="w-full">
                Request a Quote
              </Button>
              <a
                href={`https://wa.me/${company.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-3 flex min-h-[44px] items-center justify-center gap-2 text-sm font-medium text-white"
              >
                WhatsApp: {company.contact.phone}
              </a>
              <div className="mt-4 flex items-center justify-center gap-2 border-t border-white/15 pt-4">
                <a
                  href={company.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                  aria-label="United Enterprises on LinkedIn"
                >
                  <Linkedin className="h-5 w-5" aria-hidden />
                </a>
                <a
                  href={company.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                  aria-label="United Enterprises on Facebook"
                >
                  <Facebook className="h-5 w-5" aria-hidden />
                </a>
                <a
                  href={company.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                  aria-label="United Enterprises on Instagram"
                >
                  <Instagram className="h-5 w-5" aria-hidden />
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
