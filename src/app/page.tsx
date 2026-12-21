import { publication, site } from "@/content";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <p className={styles.kicker}>{site.brand}</p>
      <h1 className={styles.title}>Davos {site.event.label}</h1>
      <p className={styles.body}>
        Application scaffold with design tokens from the approved desktop and
        mobile frames, and a central content module. The landing page is not
        built in this step.
      </p>
      <p className={styles.note}>
        Prices stay unpublished
        {publication.prices ? "." : " until final CHF amounts are confirmed."}
      </p>
    </main>
  );
}
