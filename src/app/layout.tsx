import type { Metadata, Viewport } from "next";
import { Mountains_of_Christmas, Nunito } from "next/font/google";
import "./globals.css";

const display = Mountains_of_Christmas({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frosty Clay Toys — Handmade clay toys & New Year ornaments",
  description:
    "Hand-sculpted clay toys, Christmas and New Year ornaments, animals and winter village pieces. Gift-wrapped and shipped with love.",
};

export const viewport: Viewport = {
  themeColor: "#10263a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
