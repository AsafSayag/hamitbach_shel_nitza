"use client";

import type { MouseEvent, ReactNode } from "react";

/**
 * הלוגו בסרגל העליון: מחזיר לראש הדף.
 * הקישור עצמו הוא "/", כך שהכתובת נשארת נקייה (בלי "#" בסוף) והוא עובד גם בלי JavaScript.
 * בלחיצה רגילה רק גוללים למעלה, בלי לטעון את הדף מחדש.
 */
export default function BrandLink({ label, children }: { label: string; children: ReactNode }) {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    // לחיצה עם Ctrl/Cmd/Shift או בכפתור האמצעי: נותנים לדפדפן לפתוח לשונית חדשה כרגיל
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0 });
  }

  return (
    <a className="brand" href="/" aria-label={label} onClick={onClick}>
      {children}
    </a>
  );
}
