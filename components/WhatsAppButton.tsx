"use client";

import { MessageCircle } from "lucide-react";
import company from "@/data/company.json";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello United Enterprises, I'd like to enquire about your seafood export products."
  );

  return (
    <div role="complementary" aria-label="WhatsApp contact shortcut">
      <a
        href={`https://wa.me/${company.contact.whatsapp}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring fixed bottom-5 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#075E54] text-white shadow-card-hover transition-transform hover:scale-105 active:scale-95 sm:bottom-7 sm:right-7"
        aria-label="Chat with United Enterprises on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" aria-hidden fill="currentColor" strokeWidth={0} />
      </a>
    </div>
  );
}
