"use client";

import { useState } from "react";
import { faq } from "@/content";
import styles from "@/app/landing.module.css";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.faqList}>
      {faq.items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `faq-panel-${index}`;
        return (
          <div
            key={item.question}
            className={`${styles.faqItem} ${open ? styles.faqItemOpen : ""}`}
          >
            <h3 className={styles.faqQuestion}>
              <button
                className={styles.faqButton}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{open ? "–" : "+"}</span>
              </button>
            </h3>
            <p
              id={panelId}
              className={`${styles.faqAnswer} ${open ? "" : styles.faqAnswerClosed}`}
            >
              {item.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}
