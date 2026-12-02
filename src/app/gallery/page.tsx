import type { Metadata } from "next";
import React from "react";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the food, exposed-brick dining room, open kitchen pass, and lively social evenings at Basil & Brick.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-2xl space-y-3 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8663D]">
          Visual Journal
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#252723] sm:text-5xl">
          The Room &amp; The Table
        </h1>
        <p className="text-base leading-relaxed text-[#252723]/75 sm:text-lg">
          Plates fresh from the brick oven, sunlit corner tables, and evenings
          built around good company. Click any photograph to inspect up close.
        </p>
      </header>

      <GalleryGrid />
    </div>
  );
}
