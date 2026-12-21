import Link from "next/link";
import { unpublishedLegal } from "@/content";
import styles from "../landing.module.css";

export default function TermsPage() {
  return (
    <main className={styles.legalPage}>
      <h1>{unpublishedLegal.terms}</h1>
      <p>{unpublishedLegal.message}</p>
      <p>
        <Link href="/">Back to the landing page</Link>
      </p>
    </main>
  );
}
