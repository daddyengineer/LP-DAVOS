import type { Metadata } from "next";
import Link from "next/link";
import { TrackingRoot } from "@/components/TrackingRoot";
import { unpublishedLegal } from "@/content";
import styles from "../landing.module.css";

export const metadata: Metadata = {
  title: unpublishedLegal.privacy,
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main className={styles.legalPage}>
      <h1>{unpublishedLegal.privacy}</h1>
      <p>{unpublishedLegal.message}</p>
      <p>
        <Link href="/">Back to the landing page</Link>
      </p>
      <TrackingRoot />
    </main>
  );
}
