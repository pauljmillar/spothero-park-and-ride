import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const sh = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sh", weight: ["400", "500", "600", "700"] });
const ub = Inter({ subsets: ["latin"], variable: "--font-ub", weight: ["400", "500", "600", "700"] });

const title = "Park + Ride on Uber — a concept by Paul Millar";
const description = "Park at the edge. Ride the last mile. A one-day concept prototype for SpotHero by Uber: one booking for a cheaper garage and the Uber waiting when your plate is read.";

export const metadata: Metadata = {
  title, description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sh.variable} ${ub.variable}`}>
      <body>{children}<Analytics /></body>
    </html>
  );
}
