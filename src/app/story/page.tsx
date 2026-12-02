import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover Basil & Brick — a modern casual dining room built around wood-fired flavour, fresh herbs, and great company.",
};

export default function StoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Concise Story Header & Hero Photo */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8663D]">
            Our Story
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#252723] sm:text-5xl">
            A glowing brick oven, garden basil, and tables full of friends.
          </h1>
          <p className="text-base leading-relaxed text-[#252723]/80 sm:text-lg">
            Basil &amp; Brick began with a simple goal: pair the craft of an
            open wood-fired kitchen with the relaxed energy of your favourite
            neighbourhood hangout. No white tablecloths, no rigid rules—just
            bold comfort food and great company.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8663D] px-6 py-3 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#B0542E]"
            >
              Explore the Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/reserve"
              className="inline-flex items-center gap-2 rounded-full border border-[#344536] px-6 py-3 text-sm font-semibold text-[#344536] transition-colors hover:bg-[#344536] hover:text-[#F4F0E7]"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#E8E1D3] shadow-lg">
            <Image
              src="/images/story-interior.jpg"
              alt="Basil & Brick interior featuring warm brick walls, olive banquettes, and ambient pendant lights"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Visual Snapshot Row */}
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-6">
          <span className="font-display text-sm font-extrabold uppercase tracking-wider text-[#C8663D]">
            01 / The Brick
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[#252723]">
            Live-fire heat
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#252723]/75">
            48-hour fermented sourdough crusts and smoky roasted mains baked
            fresh to order.
          </p>
        </div>

        <div className="rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-6">
          <span className="font-display text-sm font-extrabold uppercase tracking-wider text-[#344536]">
            02 / The Basil
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[#252723]">
            Bright &amp; herb-forward
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#252723]/75">
            Cold-pressed herb oils, crisp salads, and house-muddled botanical
            spritzes that keep every plate lively.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#E8E1D3] sm:col-span-2 lg:col-span-1 lg:aspect-auto">
          <Image
            src="/images/gallery-kitchen.jpg"
            alt="Chefs plating wood-fired pizzas at the open kitchen pass"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
