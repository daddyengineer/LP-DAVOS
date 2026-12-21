import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.brand} · Davos ${site.event.label}`,
  description:
    "TICAR executive chauffeur landing page scaffold. Prices are unpublished.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale} className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
