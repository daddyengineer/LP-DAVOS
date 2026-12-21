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
    "Dedicated Mercedes V-Class and chauffeur for delegations in Davos, 18–22 January 2027. Min. 3 days, full-week packages, Zurich & Geneva airport transfers.",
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
