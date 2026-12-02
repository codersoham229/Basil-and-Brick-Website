import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Info,
  ArrowRight,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Find Basil & Brick demo address, opening hours, phone, email, and WhatsApp contact details.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-2xl space-y-3 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8663D]">
          Visit &amp; Reach Out
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#252723] sm:text-5xl">
          Contact &amp; Hours
        </h1>
        <p className="text-base leading-relaxed text-[#252723]/75 sm:text-lg">
          Drop by for lunch, evening spritzes, or late dinner. Everything below
          is fictional demo information for this portfolio concept.
        </p>
      </header>

      {/* Demo Banner */}
      <div className="mb-10 flex items-start gap-3 rounded-2xl border border-[#344536]/20 bg-[#344536]/8 px-5 py-4 text-sm text-[#344536]">
        <Info className="mt-0.5 h-5 w-5 shrink-0" />
        <p>{RESTAURANT_INFO.isDemoNotice}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Contact Details Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
          {/* Address */}
          <div className="rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8663D]/12 text-[#C8663D]">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-[#252723]">
              Restaurant Address
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#252723]/80">
              {RESTAURANT_INFO.address.line1}
              <br />
              {RESTAURANT_INFO.address.line2}
            </p>
            <p className="mt-2 text-xs font-medium text-[#344536]">
              {RESTAURANT_INFO.address.landmark}
            </p>
          </div>

          {/* Opening Hours */}
          <div className="rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#344536]/12 text-[#344536]">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-[#252723]">
              Opening Hours
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm text-[#252723]/80">
              {RESTAURANT_INFO.hours.map((slot) => (
                <li
                  key={slot.days}
                  className="flex items-center justify-between gap-2"
                >
                  <span>{slot.days}</span>
                  <span className="font-semibold text-[#252723]">
                    {slot.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Phone & Email */}
          <div className="rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#344536]/12 text-[#344536]">
              <Phone className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-[#252723]">
              Phone &amp; Email (Demo)
            </h2>
            <div className="mt-2 space-y-2 text-sm">
              <p>
                <a
                  href={RESTAURANT_INFO.contact.phoneHref}
                  className="font-semibold text-[#252723] hover:text-[#C8663D]"
                >
                  {RESTAURANT_INFO.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#C8663D]" />
                <a
                  href={RESTAURANT_INFO.contact.emailHref}
                  className="font-medium text-[#252723]/85 hover:text-[#C8663D]"
                >
                  {RESTAURANT_INFO.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* WhatsApp Contact */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#344536] p-6 text-[#F4F0E7]">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F0E7]/15 text-[#F4F0E7]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold">
                WhatsApp Concierge (Demo)
              </h2>
              <p className="mt-1.5 text-sm text-[#F4F0E7]/80">
                Quick table questions or group dining queries:{" "}
                <span className="font-semibold text-[#F4F0E7]">
                  {RESTAURANT_INFO.contact.whatsappDisplay}
                </span>
              </p>
            </div>
            <a
              href={RESTAURANT_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#C8663D] px-4 py-2.5 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#B0542E]"
            >
              Message on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Custom Illustrated Neighbourhood Map Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] lg:col-span-6">
          <div className="relative flex-1 bg-[#E8E1D3] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#344536] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F4F0E7]">
                Indiranagar • Demo Map
              </span>
              <span className="text-xs font-medium text-[#252723]/65">
                Valet parking available
              </span>
            </div>

            {/* Clean Architectural Neighbourhood Map Graphic */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#252723]/10 bg-[#F4F0E7]">
              <svg
                viewBox="0 0 600 340"
                className="h-auto w-full"
                role="img"
                aria-label="Illustrated neighbourhood map showing Basil & Brick on 12th Main Road, Indiranagar (Demo Location)"
              >
                <rect width="600" height="340" fill="#F4F0E7" />

                {/* Neighbourhood Parks / Blocks */}
                <rect
                  x="48"
                  y="36"
                  width="150"
                  height="96"
                  rx="14"
                  fill="#A7AC91"
                  fillOpacity="0.35"
                />
                <text
                  x="123"
                  y="88"
                  textAnchor="middle"
                  fill="#344536"
                  fontSize="13"
                  fontWeight="600"
                >
                  Courtyard Park
                </text>

                <rect
                  x="380"
                  y="210"
                  width="172"
                  height="94"
                  rx="14"
                  fill="#E8E1D3"
                />

                {/* Roads */}
                <path
                  d="M0 164 H600"
                  stroke="#D8D0C0"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M258 0 V340"
                  stroke="#D8D0C0"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                <path
                  d="M495 0 V340"
                  stroke="#E2DACB"
                  strokeWidth="16"
                />

                {/* Road Labels */}
                <text
                  x="130"
                  y="169"
                  fill="#252723"
                  fillOpacity="0.6"
                  fontSize="12"
                  fontWeight="600"
                >
                  6th Cross Road
                </text>
                <text
                  x="262"
                  y="296"
                  fill="#252723"
                  fillOpacity="0.65"
                  fontSize="12"
                  fontWeight="700"
                >
                  12th Main Road
                </text>
                <text
                  x="505"
                  y="54"
                  fill="#252723"
                  fillOpacity="0.55"
                  fontSize="11"
                  fontWeight="600"
                >
                  100 Feet Rd
                </text>

                {/* Location Pin */}
                <circle
                  cx="258"
                  cy="164"
                  r="34"
                  fill="#C8663D"
                  fillOpacity="0.18"
                />
                <circle cx="258" cy="164" r="14" fill="#C8663D" />
                <circle cx="258" cy="164" r="5" fill="#F4F0E7" />

                {/* Pin Callout Pill */}
                <rect
                  x="284"
                  y="112"
                  width="180"
                  height="48"
                  rx="12"
                  fill="#252723"
                />
                <text
                  x="300"
                  y="134"
                  fill="#F4F0E7"
                  fontSize="14"
                  fontWeight="700"
                >
                  Basil &amp; Brick
                </text>
                <text
                  x="300"
                  y="150"
                  fill="#A7AC91"
                  fontSize="11"
                  fontWeight="500"
                >
                  42, 12th Main (Demo)
                </text>
              </svg>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#252723]/10 bg-[#FAF7F1] px-6 py-5 sm:px-8">
            <p className="text-sm font-medium text-[#252723]/80">
              Ready to drop by? Send a table inquiry online.
            </p>
            <Link
              href="/reserve"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8663D] px-5 py-2.5 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#B0542E]"
            >
              Reserve a Table
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
