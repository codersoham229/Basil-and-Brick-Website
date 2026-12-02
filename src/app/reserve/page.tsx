import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { ReservationForm } from "@/components/ReservationForm";
import { RESTAURANT_INFO } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Send a table reservation inquiry at Basil & Brick for lunch, dinner, or group gatherings.",
};

export default function ReservePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-2xl space-y-3 pb-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8663D]">
          Table Inquiries
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#252723] sm:text-5xl">
          Reserve a Table
        </h1>
        <p className="text-base leading-relaxed text-[#252723]/75 sm:text-lg">
          Pull up a seat for wood-fired plates and unhurried evenings. Walk-ins
          are always welcome at our bar counter.
        </p>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left Dining Details */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#E8E1D3]">
            <Image
              src="/images/gallery-table-detail.jpg"
              alt="Sunlit corner table with olive linens and fresh basil at Basil & Brick"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-6">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C8663D]" />
              <div className="w-full">
                <h2 className="font-display text-base font-bold text-[#252723]">
                  Dining Hours
                </h2>
                <ul className="mt-2 space-y-1.5 text-sm text-[#252723]/80">
                  {RESTAURANT_INFO.hours.map((slot) => (
                    <li
                      key={slot.days}
                      className="flex items-center justify-between"
                    >
                      <span>{slot.days}</span>
                      <span className="font-semibold text-[#252723]">
                        {slot.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#252723]/10 pt-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#344536]" />
              <div>
                <h2 className="font-display text-base font-bold text-[#252723]">
                  Demo Location
                </h2>
                <p className="mt-1 text-sm text-[#252723]/75">
                  {RESTAURANT_INFO.address.line1},{" "}
                  {RESTAURANT_INFO.address.line2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#252723]/10 pt-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#344536]" />
              <div>
                <h2 className="font-display text-base font-bold text-[#252723]">
                  Groups of 9 or more?
                </h2>
                <p className="mt-1 text-sm text-[#252723]/75">
                  Call our host desk (demo) at{" "}
                  <a
                    href={RESTAURANT_INFO.contact.phoneHref}
                    className="font-semibold text-[#C8663D] underline underline-offset-2"
                  >
                    {RESTAURANT_INFO.contact.phone}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Reservation Inquiry Form */}
        <div className="lg:col-span-7">
          <ReservationForm />
        </div>
      </div>
    </div>
  );
}
