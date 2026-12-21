"use client";

import { anchors, delegations } from "@/content";
import styles from "@/app/landing.module.css";

export function DelegationCta() {
  return (
    <a
      className={`${styles.btn} ${styles.btnPrimary}`}
      href={anchors.quote}
      onClick={() => window.dispatchEvent(new Event("ticar:delegation"))}
    >
      {delegations.cta}
    </a>
  );
}
