import type { Metadata } from "next";
import Link from "next/link";
import { TrackingRoot } from "@/components/TrackingRoot";
import { footer } from "@/content";
import styles from "../landing.module.css";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className={styles.legalPage}>
      <h1>Contact</h1>
      <ul className={styles.contactList}>
        <li>
          Email: <a href={`mailto:${footer.contacts.email}`}>{footer.contacts.email}</a>
        </li>
        <li>US & CANADA {footer.contacts.phoneUsCanada}</li>
        <li>Whatsapp {footer.contacts.whatsapp}</li>
      </ul>
      <p>
        <Link href="/">Back to the landing page</Link>
      </p>
      <TrackingRoot />
    </main>
  );
}
