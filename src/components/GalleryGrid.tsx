"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import {
  GALLERY_PHOTOS,
  GalleryCategory,
  GalleryPhoto,
} from "@/data/gallery";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Food",
  "Interiors",
  "Dining Tables",
  "Kitchen",
  "People",
];

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const visiblePhotos =
    selectedCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxPhoto(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] ${
                active
                  ? "bg-[#344536] text-[#F4F0E7] shadow-sm"
                  : "bg-[#FAF7F1] text-[#252723]/80 ring-1 ring-[#252723]/12 hover:bg-[#E8E1D3]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Asymmetric Grid */}
      <div className="grid grid-flow-dense auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-3">
        {visiblePhotos.map((photo) => {
          const spanClass =
            photo.aspect === "wide"
              ? "sm:col-span-2"
              : photo.aspect === "tall"
                ? "sm:row-span-2"
                : "";

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              aria-label={`View larger photo: ${photo.caption}`}
              className={`group relative overflow-hidden rounded-2xl bg-[#E8E1D3] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] ${spanClass}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252723]/80 via-[#252723]/10 to-transparent opacity-85 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#F4F0E7] transition-transform duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100">
                <span className="inline-block rounded-full bg-[#C8663D] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
                  {photo.category}
                </span>
                <p className="mt-1.5 text-sm font-medium leading-snug">
                  {photo.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.caption}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252723]/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#FAF7F1] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#252723]/80 text-[#F4F0E7] transition-colors hover:bg-[#C8663D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F0E7]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-[#252723]">
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
              <p className="text-sm font-medium text-[#252723] sm:text-base">
                {lightboxPhoto.caption}
              </p>
              <span className="rounded-full bg-[#344536]/10 px-3 py-1 text-xs font-semibold text-[#344536]">
                {lightboxPhoto.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
