import React from "react";
import Image from "next/image";
import { RESTAURANT_INFO } from "@/data/restaurant";

export function WhatsAppBubble() {
  return (
    <a
      href={RESTAURANT_INFO.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (Demo)"
      title="Chat on WhatsApp (Demo)"
      className="fixed bottom-5 right-5 z-40 h-14 w-14 overflow-hidden rounded-full shadow-[0_10px_28px_rgba(0,0,0,0.32)] ring-2 ring-[#F4F0E7]/30 transition-transform duration-300 ease-out hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none sm:bottom-6 sm:right-6 sm:h-[60px] sm:w-[60px]"
    >
      <Image
        src="/images/whatsapp-icon.png"
        alt="WhatsApp"
        fill
        sizes="60px"
        className="object-cover"
      />
    </a>
  );
}
