import type { Metadata } from "next";
import React from "react";
import { MenuBrowser } from "@/components/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the Basil & Brick interactive menu: wood-fired sourdough pizzas, smash burgers, small plates, main courses, desserts, and botanical drinks.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-2xl space-y-3 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8663D]">
          All-Day Kitchen &amp; Bar
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#252723] sm:text-5xl">
          The Menu
        </h1>
        <p className="text-base leading-relaxed text-[#252723]/75 sm:text-lg">
          Honest ingredients, charred crusts, and crowd-pleasing flavours made
          fresh to share. All prices in INR; demo menu items.
        </p>
      </header>

      <MenuBrowser />
    </div>
  );
}
