"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#252723]/10 bg-[#F4F0E7]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D]"
          aria-label="Basil & Brick Home"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors hover:text-[#C8663D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] rounded px-1 py-0.5 ${
                  isActive
                    ? "text-[#C8663D] font-semibold"
                    : "text-[#252723]/85"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1 right-1 h-0.5 rounded-full bg-[#C8663D]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/reserve"
            className="hidden rounded-full bg-[#C8663D] px-5 py-2.5 text-sm font-semibold text-[#F4F0E7] shadow-sm transition-all hover:bg-[#B0542E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344536] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F0E7] sm:inline-flex"
          >
            Reserve a Table
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg border border-[#252723]/15 p-2 text-[#252723] transition-colors hover:bg-[#E8E1D3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8663D] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#252723]/10 bg-[#FAF7F1] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#344536] text-[#F4F0E7]"
                      : "text-[#252723] hover:bg-[#E8E1D3]/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/reserve"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#C8663D] px-5 py-3 text-base font-semibold text-[#F4F0E7] transition-colors hover:bg-[#B0542E]"
            >
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
