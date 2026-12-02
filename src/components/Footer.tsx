import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { RESTAURANT_INFO } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="border-t border-[#F4F0E7]/10 bg-[#252723] text-[#F4F0E7]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Tagline */}
          <div className="space-y-3">
            <BrandMark variant="light" />
            <p className="text-sm font-medium text-[#A7AC91]">
              {RESTAURANT_INFO.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={RESTAURANT_INFO.socials[0].href}
                aria-label="Basil & Brick Instagram (Demo)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E7]/15 text-[#F4F0E7]/80 transition-colors hover:border-[#C8663D] hover:bg-[#C8663D] hover:text-[#F4F0E7]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={RESTAURANT_INFO.socials[1].href}
                aria-label="Basil & Brick Facebook (Demo)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E7]/15 text-[#F4F0E7]/80 transition-colors hover:border-[#C8663D] hover:bg-[#C8663D] hover:text-[#F4F0E7]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#A7AC91]">
              Explore
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#F4F0E7]/85 transition-colors hover:text-[#C8663D]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-[#F4F0E7]/85 transition-colors hover:text-[#C8663D]"
                >
                  Digital Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/story"
                  className="text-[#F4F0E7]/85 transition-colors hover:text-[#C8663D]"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-[#F4F0E7]/85 transition-colors hover:text-[#C8663D]"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/reserve"
                  className="text-[#F4F0E7]/85 transition-colors hover:text-[#C8663D]"
                >
                  Reserve a Table
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#A7AC91]">
              Hours
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#F4F0E7]/85">
              {RESTAURANT_INFO.hours.map((slot) => (
                <li
                  key={slot.days}
                  className="flex items-center justify-between gap-4 border-b border-[#F4F0E7]/10 pb-1.5 last:border-none last:pb-0"
                >
                  <span className="text-[#A7AC91]">{slot.days}</span>
                  <span className="font-medium">{slot.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#A7AC91]">
              Visit &amp; Contact (Demo)
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#F4F0E7]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8663D]" />
                <span>
                  {RESTAURANT_INFO.address.line1}, {RESTAURANT_INFO.address.line2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C8663D]" />
                <a
                  href={RESTAURANT_INFO.contact.phoneHref}
                  className="transition-colors hover:text-[#C8663D]"
                >
                  {RESTAURANT_INFO.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C8663D]" />
                <a
                  href={RESTAURANT_INFO.contact.emailHref}
                  className="transition-colors hover:text-[#C8663D]"
                >
                  {RESTAURANT_INFO.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#F4F0E7]/10 pt-6 text-xs text-[#A7AC91] sm:flex-row sm:items-center">
          <p>&copy; 2026 Basil &amp; Brick. Fictional demo brand.</p>
          <p className="font-medium text-[#F4F0E7]/80">
            Modern casual dining concept demo
          </p>
        </div>
      </div>
    </footer>
  );
}
