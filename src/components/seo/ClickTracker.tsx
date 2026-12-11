"use client";

import { useEffect } from "react";
import { isShaw, track } from "@/lib/track";

/** One document-level listener for phone, email and "Ask about this floor" clicks (see lib/track.ts). */
export function ClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!href) return;
      if (href.startsWith("tel:")) return track("phone_click");
      if (href.startsWith("mailto:")) return track("email_click");
      if (href.includes("/request-an-estimate") && href.includes("product=")) {
        const product = new URL(href, window.location.origin).searchParams.get("product") ?? "";
        track("ask_about_floor", { product: product.slice(0, 120), shaw: isShaw(product) });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
