import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppBubble } from "@/components/WhatsAppBubble";
import { getSiteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Basil & Brick — Modern Casual Dining",
    template: "%s | Basil & Brick",
  },
  description:
    "Good food. Great company. Wood-fired sourdough pizzas, vibrant small plates, craft burgers, and lively evenings at Basil & Brick.",
  keywords: [
    "Basil & Brick",
    "modern casual dining",
    "wood-fired pizza",
    "artisan burgers",
    "restaurant concept",
  ],
  openGraph: {
    title: "Basil & Brick — Good food. Great company.",
    description:
      "Modern casual dining with wood-fired plates, small bowls, and warm neighbourhood energy.",
    type: "website",
    images: [
      {
        url: "/images/hero-spread.jpg",
        width: 1376,
        height: 768,
        alt: "Basil & Brick dining spread with wood-fired pizza, herb skewers, burrata, and citrus spritzes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Basil & Brick — Modern Casual Dining",
    description:
      "Good food. Great company. Wood-fired plates, vibrant small bowls, and easy evenings.",
    images: ["/images/hero-spread.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F4F0E7] text-[#252723] selection:bg-[#C8663D] selection:text-[#F4F0E7]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppBubble />
      </body>
    </html>
  );
}
