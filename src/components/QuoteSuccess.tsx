"use client";

import { useEffect, useRef } from "react";
import { quoteForm } from "@/content";
import confetti from "@/assets/quote-confetti.json";
import styles from "@/app/landing.module.css";

export function QuoteSuccess({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  const confettiRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !confettiRef.current) return;

    let cancelled = false;
    let animation: { destroy: () => void } | undefined;

    void import("lottie-web").then((mod) => {
      if (cancelled || !confettiRef.current) return;
      animation = mod.default.loadAnimation({
        container: confettiRef.current,
        renderer: "svg",
        loop: false,
        autoplay: true,
        animationData: confetti,
      });
    });

    return () => {
      cancelled = true;
      animation?.destroy();
    };
  }, []);

  return (
    <>
      <div className={styles.confettiOverlay} aria-hidden="true">
        <div ref={confettiRef} className={styles.confettiStage} />
      </div>
      <div className={styles.successToast} role="status" aria-live="polite">
        <div>
          <p className={styles.successTitle}>{quoteForm.receivedTitle}</p>
          <p className={styles.successBody}>{message}</p>
        </div>
        <button className={styles.successDismiss} type="button" onClick={onDismiss}>
          {quoteForm.dismissSuccess}
        </button>
      </div>
    </>
  );
}
