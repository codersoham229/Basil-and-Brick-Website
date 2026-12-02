import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandMark({ variant = "dark", className = "" }: BrandMarkProps) {
  const textColor = variant === "light" ? "text-[#F4F0E7]" : "text-[#252723]";
  const subColor = variant === "light" ? "text-[#A7AC91]" : "text-[#344536]";

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`font-display text-2xl font-extrabold tracking-tight sm:text-[27px] ${textColor}`}
      >
        Basil &amp; Brick
      </span>
      <span
        className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.23em] sm:text-xs ${subColor}`}
      >
        Modern Casual Dining
      </span>
    </span>
  );
}
