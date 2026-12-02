"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Flame } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  DietaryTag,
  formatInr,
} from "@/data/menu";

type FilterCategory = "All" | MenuCategory;
type DietaryFilter = "All" | DietaryTag;

function DietaryBadge({ tag }: { tag: DietaryTag }) {
  const styles =
    tag === "Non-Veg"
      ? {
          border: "border-[#C8663D]",
          dot: "bg-[#C8663D]",
          label: "Non-Veg",
        }
      : {
          border: "border-[#344536]",
          dot: "bg-[#344536]",
          label: tag,
        };

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#252723]/75">
      <span
        aria-hidden="true"
        className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${styles.border}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
      </span>
      {styles.label}
    </span>
  );
}

export function MenuBrowser() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("All");

  const categories: FilterCategory[] = ["All", ...MENU_CATEGORIES];
  const dietaryOptions: DietaryFilter[] = ["All", "Veg", "Non-Veg", "Vegan"];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchesDiet =
        dietaryFilter === "All" ||
        (dietaryFilter === "Veg"
          ? item.dietary === "Veg" || item.dietary === "Vegan"
          : item.dietary === dietaryFilter);
      return matchesCat && matchesDiet;
    });
  }, [activeCategory, dietaryFilter]);

  const groupedCategories = useMemo(() => {
    if (activeCategory !== "All") {
      return [activeCategory];
    }
    return MENU_CATEGORIES.filter((cat) =>
      filteredItems.some((item) => item.category === cat)
    );
  }, [activeCategory, filteredItems]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="sticky top-[68px] z-30 -mx-4 border-y border-[#252723]/10 bg-[#F4F0E7]/95 px-4 py-4 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0"
          >
            {categories.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] ${
                    selected
                      ? "bg-[#344536] text-[#F4F0E7] shadow-sm"
                      : "bg-[#FAF7F1] text-[#252723]/80 ring-1 ring-[#252723]/12 hover:bg-[#E8E1D3] hover:text-[#252723]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Dietary Quick Filter */}
          <div
            role="group"
            aria-label="Dietary preference"
            className="flex items-center gap-1.5 self-start lg:self-auto"
          >
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#252723]/55">
              Diet:
            </span>
            {dietaryOptions.map((diet) => {
              const selected = dietaryFilter === diet;
              return (
                <button
                  key={diet}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setDietaryFilter(diet)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] ${
                    selected
                      ? "bg-[#C8663D] text-[#F4F0E7]"
                      : "bg-[#FAF7F1] text-[#252723]/75 ring-1 ring-[#252723]/10 hover:bg-[#E8E1D3]"
                  }`}
                >
                  {diet}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#252723]/70">
        <p>
          Showing{" "}
          <span className="font-semibold text-[#252723]">
            {filteredItems.length}
          </span>{" "}
          {filteredItems.length === 1 ? "dish" : "dishes"}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
          {dietaryFilter !== "All" ? ` • ${dietaryFilter}` : ""}
        </p>
        {(activeCategory !== "All" || dietaryFilter !== "All") && (
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setDietaryFilter("All");
            }}
            className="font-semibold text-[#C8663D] underline underline-offset-4 hover:text-[#B0542E]"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-10 text-center">
          <p className="font-display text-xl font-bold text-[#252723]">
            No dishes match that combination
          </p>
          <p className="mt-2 text-sm text-[#252723]/70">
            Try switching back to all dietary options or another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setDietaryFilter("All");
            }}
            className="mt-5 rounded-full bg-[#344536] px-5 py-2.5 text-sm font-semibold text-[#F4F0E7] hover:bg-[#253327]"
          >
            View full menu
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {groupedCategories.map((category) => {
            const categoryItems = filteredItems.filter(
              (item) => item.category === category
            );
            return (
              <section
                key={category}
                aria-labelledby={`cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="space-y-6"
              >
                <div className="flex items-baseline justify-between border-b border-[#252723]/12 pb-3">
                  <h2
                    id={`cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="font-display text-2xl font-extrabold tracking-tight text-[#252723] sm:text-3xl"
                  >
                    {category}
                  </h2>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#344536]">
                    {categoryItems.length}{" "}
                    {categoryItems.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
                  {categoryItems.map((item) => (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#252723]/10 bg-[#FAF7F1] transition-all hover:border-[#344536]/30 hover:shadow-md sm:flex-row"
                    >
                      {item.image && (
                        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#E8E1D3] sm:aspect-auto sm:w-44 md:w-48">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(max-width: 640px) 100vw, 192px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      )}

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-lg font-bold leading-snug text-[#252723]">
                              {item.name}
                            </h3>
                            <span className="shrink-0 font-display text-lg font-extrabold text-[#344536]">
                              {formatInr(item.priceInr)}
                            </span>
                          </div>

                          <p className="mt-2 text-sm leading-relaxed text-[#252723]/75">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
                          <DietaryBadge tag={item.dietary} />

                          {item.isSignature && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#C8663D]/12 px-2.5 py-0.5 text-xs font-semibold text-[#C8663D]">
                              <Sparkles className="h-3 w-3" />
                              Signature
                            </span>
                          )}

                          {item.spiceLevel && item.spiceLevel !== "Mild" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E8E1D3] px-2.5 py-0.5 text-xs font-medium text-[#252723]/80">
                              <Flame className="h-3 w-3 text-[#C8663D]" />
                              {item.spiceLevel}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Subtle Bottom CTA */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#344536] p-6 text-[#F4F0E7] sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="font-display text-xl font-bold sm:text-2xl">
            Craving a table tonight?
          </p>
          <p className="mt-1 text-sm text-[#F4F0E7]/80">
            Send a quick reservation inquiry for lunch, dinner, or group seating.
          </p>
        </div>
        <Link
          href="/reserve"
          className="shrink-0 rounded-full bg-[#C8663D] px-6 py-3 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#B0542E]"
        >
          Reserve a Table
        </Link>
      </div>
    </div>
  );
}
