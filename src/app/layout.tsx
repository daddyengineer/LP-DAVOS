import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { seo, site } from "@/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    locale: "en",
    siteName: site.brand,
    images: [
      {
        url: seo.ogImage.src,
        width: seo.ogImage.width,
        height: seo.ogImage.height,
        alt: seo.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage.src],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale} className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
