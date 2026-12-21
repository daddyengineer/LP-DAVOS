import Link from "next/link";
import { unpublishedLegal } from "@/content";
import styles from "../landing.module.css";

export default function CookiesPage() {
  return (
    <main className={styles.legalPage}>
      <h1>{unpublishedLegal.cookies}</h1>
      <p>{unpublishedLegal.message}</p>
      <p>
        <Link href="/">Back to the landing page</Link>
      </p>
    </main>
  );
}
