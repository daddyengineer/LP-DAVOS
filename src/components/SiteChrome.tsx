"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { anchors, nav, site, urgency } from "@/content";
import styles from "@/app/landing.module.css";

function UrgencyMarquee({ className, text }: { className: string; text: string }) {
  return (
    <div className={`${styles.urgencyViewport} ${className}`}>
      <div className={styles.urgencyTrack}>
        <span className={styles.urgencyItem}>{text}</span>
        <span className={styles.urgencyItem} aria-hidden="true">
          {text}
        </span>
      </div>
    </div>
  );
}

export function SiteChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formActive, setFormActive] = useState(false);

  useEffect(() => {
    const quote = document.getElementById("quote");
    if (!quote) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFormActive(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(quote);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <div className={styles.header}>
        <div className={styles.urgency}>
          <UrgencyMarquee className={styles.urgencyMobile} text={urgency.mobile} />
          <UrgencyMarquee className={styles.urgencyDesktop} text={urgency.desktop} />
        </div>
        <nav className={styles.nav} aria-label="Primary">
          <Link className={styles.brand} href="/">
            <p className={styles.brandName}>{site.brand}</p>
            <p className={styles.brandBy}>{site.poweredByText}</p>
          </Link>
          <div className={styles.navLinks}>
            {nav.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <a className={`${styles.btn} ${styles.btnPrimary} ${styles.navQuote}`} href={anchors.quote}>
            {nav.quoteCta}
          </a>
          <button
            className={styles.menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={styles.menuIcon} aria-hidden="true">
              ☰
            </span>
            {nav.menuLabel}
          </button>
        </nav>
        <div
          id="mobile-menu"
          className={`${styles.menuPanel} ${menuOpen ? styles.menuPanelOpen : ""}`}
        >
          {nav.links
            .filter((link) => !("desktopOnly" in link && link.desktopOnly))
            .map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          <a
            className={`${styles.btn} ${styles.btnPrimary} ${styles.btnBlock}`}
            href={anchors.quote}
            onClick={() => setMenuOpen(false)}
          >
            {nav.quoteCta}
          </a>
        </div>
      </div>
      {!formActive ? (
        <div className={styles.stickyBar}>
          <a className={`${styles.btn} ${styles.btnPrimary} ${styles.btnBlock}`} href={anchors.quote}>
            {nav.quoteCta}
          </a>
        </div>
      ) : null}
    </>
  );
}
