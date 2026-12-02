import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandMark({ variant = "dark", className = "" }: BrandMarkProps) {
  const textColor = variant === "light" ? "text-[#F4F0E7]" : "text-[#252723]";
  const subColor = variant === "light" ? "text-[#A7AC91]" : "text-[#344536]";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Warm brick arch */}
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#344536" />
        <path
          d="M9 26V16C9 11.0294 13.0294 7 18 7C22.9706 7 27 11.0294 27 16V26H9Z"
          fill="#C8663D"
        />
        {/* Stylized basil leaf inside the brick arch */}
        <path
          d="M18 24C18 24 13 20.5 13 15.8C13 12.6 15.2 10.5 18 10.5C20.8 10.5 23 12.6 23 15.8C23 20.5 18 24 18 24Z"
          fill="#F4F0E7"
        />
        <path
          d="M18 12V23.5"
          stroke="#344536"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight sm:text-xl ${textColor}`}
        >
          Basil &amp; Brick
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${subColor}`}
        >
          Modern Casual Dining
        </span>
      </span>
    </span>
  );
}
