import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, UtensilsCrossed } from "lucide-react";
import {
  SIGNATURE_DISHES,
  POPULAR_HIGHLIGHTS,
  formatInr,
} from "@/data/menu";
import { CHEF_PROFILE, RESTAURANT_INFO } from "@/data/restaurant";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#252723] text-[#F4F0E7]">
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A7AC91]/35 bg-[#344536]/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A7AC91]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#C8663D]"
                />
                {RESTAURANT_INFO.tagline}
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-[#F4F0E7] sm:text-5xl lg:text-6xl">
                {RESTAURANT_INFO.heroHeadline}
              </h1>

              <p className="max-w-md text-base leading-relaxed text-[#F4F0E7]/80 sm:text-lg">
                {RESTAURANT_INFO.heroSubheading}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8663D] px-6 py-3.5 text-sm font-semibold text-[#F4F0E7] shadow-sm transition-all hover:bg-[#B0542E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F0E7]"
                >
                  Explore Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/reserve"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E7]/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#F4F0E7] transition-all hover:border-[#F4F0E7] hover:bg-[#F4F0E7]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D]"
                >
                  Reserve a Table
                </Link>
              </div>
            </div>

            {/* Hero Photography */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#F4F0E7]/10 bg-[#344536] shadow-2xl">
                <Image
                  src="/images/hero-spread.jpg"
                  alt="Basil & Brick dining spread with blistered wood-fired pizza, herb skewers, burrata, and citrus spritzes"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252723]/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE DISHES */}
      <section className="bg-[#0D0E0D] text-[#F4F0E7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D67449]">
                  From the Brick Oven &amp; Grill
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F4F0E7] sm:text-4xl">
                  Signature Dishes
                </h2>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A6A8A1] transition-colors hover:text-[#D67449]"
              >
                See full menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SIGNATURE_DISHES.map((dish, idx) => (
              <Reveal key={dish.id} delayMs={idx * 80} className="h-full">
                <Link
                  href="/menu"
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F4F0E7]/10 bg-[#181A18] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8663D]/45 hover:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#222421]">
                    {dish.image && (
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181A18]/60 via-transparent to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D67449]">
                        {dish.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#F4F0E7]">
                        {dish.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A6A8A1]">
                        {dish.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#F4F0E7]/10 pt-3.5">
                      <span className="font-display text-lg font-extrabold text-[#F4F0E7]">
                        {formatInr(dish.priceInr)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D67449] transition-colors group-hover:text-[#F4F0E7]">
                        Order in-house
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. POPULAR MENU HIGHLIGHTS */}
      <section className="border-y border-[#F4F0E7]/10 bg-[#131513] text-[#F4F0E7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D67449]">
                  Table Favourites
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#F4F0E7] sm:text-4xl">
                  Popular Menu Highlights
                </h2>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8663D] px-5 py-2.5 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#B0542E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F0E7]"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Browse Full Menu
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {POPULAR_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 80} className="h-full">
                <Link
                  href="/menu"
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F4F0E7]/10 bg-[#1B1D1B] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8663D]/45 hover:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#242624]">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1D1B]/55 via-transparent to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D67449]">
                          {item.category}
                        </span>
                        <span className="font-display text-base font-extrabold text-[#F4F0E7]">
                          {formatInr(item.priceInr)}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F4F0E7]">
                        {item.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A6A8A1]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3B. CHEF PROFILE — AYUSH SAIL */}
      <section
        aria-labelledby="meet-our-chef-heading"
        className="border-b border-[#F4F0E7]/10 bg-[#0D0E0D] text-[#F4F0E7]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-10 rounded-3xl border border-[#F4F0E7]/10 bg-[#181A18] p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-[#F4F0E7]/10 bg-[#222421] shadow-xl lg:max-w-none">
                  <Image
                    src={CHEF_PROFILE.image}
                    alt={CHEF_PROFILE.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0E0D]/45 via-transparent to-transparent"
                  />
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <p
                  id="meet-our-chef-heading"
                  className="text-xs font-bold uppercase tracking-[0.18em] text-[#D67449]"
                >
                  {CHEF_PROFILE.sectionTitle}
                </p>

                <div className="space-y-2.5">
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F4F0E7] sm:text-4xl lg:text-5xl">
                    {CHEF_PROFILE.name}
                  </h2>
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[#C8663D]/35 bg-[#C8663D]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#D67449]">
                      {CHEF_PROFILE.role}
                    </span>
                  </div>
                </div>

                <p className="max-w-xl text-base leading-relaxed text-[#A6A8A1] sm:text-lg">
                  {CHEF_PROFILE.bio}
                </p>

                <div className="pt-2">
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E7]/25 px-6 py-3 text-sm font-semibold text-[#F4F0E7] transition-colors hover:border-[#C8663D] hover:bg-[#C8663D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D]"
                  >
                    Explore the Menu
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SHORT RESTAURANT INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#E8E1D3] shadow-lg">
              <Image
                src="/images/story-interior.jpg"
                alt="Basil & Brick dining room with exposed brick, olive leather seating, and warm lighting"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8663D]">
              The Neighbourhood Table
            </p>
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#252723] sm:text-4xl">
              Crafted with warmth, served without the fuss.
            </h2>
            <p className="text-base leading-relaxed text-[#252723]/80">
              At Basil &amp; Brick, every evening starts with blistered
              sourdough, bright garden herbs, and plates meant to be passed
              across the table. Pull up a chair for crisp small plates, bold
              burgers, and easy conversation.
            </p>
            <div className="pt-1">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 rounded-full border border-[#344536] px-6 py-3 text-sm font-semibold text-[#344536] transition-colors hover:bg-[#344536] hover:text-[#F4F0E7]"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ATMOSPHERE / GALLERY PREVIEW */}
      <section className="bg-[#344536] py-16 text-[#F4F0E7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7AC91]">
                Inside Basil &amp; Brick
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Warm brick, loud laughs, fresh pours.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F0E7] underline decoration-[#C8663D] decoration-2 underline-offset-4 transition-colors hover:text-[#A7AC91]"
            >
              Explore full gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-5 lg:aspect-auto lg:min-h-[340px]">
              <Image
                src="/images/gallery-friends.jpg"
                alt="Friends sharing pizza and clinking drinks at Basil & Brick"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-4 lg:aspect-auto lg:min-h-[340px]">
              <Image
                src="/images/gallery-kitchen.jpg"
                alt="Open kitchen pass and glowing brick oven"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-3 lg:grid-cols-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[162px]">
                <Image
                  src="/images/gallery-beverages.jpg"
                  alt="Craft botanical spritzes and basil coolers"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[162px]">
                <Image
                  src="/images/gallery-dessert.jpg"
                  alt="Warm skillet cookie dessert with vanilla gelato"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RESERVATION CTA + LOCATION & OPENING HOURS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Reservation CTA Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#C8663D] p-8 text-[#F4F0E7] sm:p-10 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4F0E7]/85">
                Join Us for Lunch or Dinner
              </p>
              <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                Save your spot around the table.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-[#F4F0E7]/90">
                Planning a casual catch-up, date night, or weekend dinner with
                friends? Send a table inquiry in under a minute.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/reserve"
                className="inline-flex items-center gap-2 rounded-full bg-[#252723] px-6 py-3.5 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#344536]"
              >
                Reserve a Table
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E7]/40 px-6 py-3.5 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#F4F0E7]/15"
              >
                Contact &amp; Directions
              </Link>
            </div>
          </div>

          {/* Location & Opening Hours Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#252723]/12 bg-[#FAF7F1] p-8 sm:p-10 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#344536]">
                  <MapPin className="h-4 w-4 text-[#C8663D]" />
                  Location (Demo)
                </div>
                <p className="mt-2 font-display text-xl font-bold text-[#252723]">
                  {RESTAURANT_INFO.address.line1}
                </p>
                <p className="text-sm text-[#252723]/75">
                  {RESTAURANT_INFO.address.line2}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#344536]">
                  <Clock className="h-4 w-4 text-[#C8663D]" />
                  Opening Hours
                </div>
                <ul className="mt-2.5 space-y-2 text-sm">
                  {RESTAURANT_INFO.hours.map((slot) => (
                    <li
                      key={slot.days}
                      className="flex items-center justify-between border-b border-[#252723]/10 pb-1.5 last:border-none last:pb-0"
                    >
                      <span className="font-medium text-[#252723]/75">
                        {slot.days}
                      </span>
                      <span className="font-semibold text-[#252723]">
                        {slot.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8663D] hover:text-[#B0542E]"
              >
                View full contact &amp; WhatsApp details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
