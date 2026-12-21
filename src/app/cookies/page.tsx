import type { Metadata } from "next";
import Link from "next/link";
import { TrackingRoot } from "@/components/TrackingRoot";
import { unpublishedLegal } from "@/content";
import styles from "../landing.module.css";

export const metadata: Metadata = {
  title: unpublishedLegal.cookies,
  robots: { index: false, follow: false },
};

export default function CookiesPage() {
  return (
    <main className={styles.legalPage}>
      <h1>{unpublishedLegal.cookies}</h1>
      <p>{unpublishedLegal.message}</p>
      <p>
        <Link href="/">Back to the landing page</Link>
      </p>
      <TrackingRoot />
    </main>
  );
}
