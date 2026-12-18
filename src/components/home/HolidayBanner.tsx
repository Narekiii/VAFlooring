"use client";

import { useEffect, useState } from "react";
import { holidayClosures, holidayNoticeEnds, holidayRange, holidayReopenLabel } from "@/content/site";
import styles from "./HolidayBanner.module.css";

const KEY = `va-holiday-banner-${holidayNoticeEnds}`;

/** Slim holiday-hours notice for the homepage. Hides itself once the business has reopened. */
export function HolidayBanner() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (dismissed || Date.now() >= Date.parse(holidayNoticeEnds)) setHidden(true);
  }, []);

  if (!holidayClosures.length || hidden) return null;

  const close = () => {
    setHidden(true);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <aside className={styles.banner} aria-label="Holiday hours">
      <div className={styles.inner}>
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <p className={styles.text}>
          <strong>Holiday hours:</strong>{" "}
          {holidayClosures.map((c, i) => (
            <span key={c.from}>
              {i > 0 && " and "}
              closed <span className={styles.nowrap}>{holidayRange(c, true)}</span> ({c.label})
            </span>
          ))}
          . We reopen <span className={styles.nowrap}>{holidayReopenLabel()}</span>. <span className={styles.wish}>Happy holidays!</span>
        </p>
        <button type="button" className={styles.close} onClick={close} aria-label="Dismiss holiday hours notice">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
