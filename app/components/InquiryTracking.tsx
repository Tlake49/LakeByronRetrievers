"use client";

import { useEffect } from "react";

type GoogleTag = (command: "event", name: string, parameters: { page_path: string }) => void;

export function InquiryTracking() {
  useEffect(() => {
    function trackInquiryClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");
      const href = link?.getAttribute("href")?.toLowerCase();
      if (!href) return;

      const name = href.startsWith("mailto:")
        ? "inquiry_email_click"
        : href.startsWith("tel:")
          ? "inquiry_phone_click"
          : null;
      if (!name) return;

      // Record intent only. Never send the address, number, or prefilled email text.
      const gtag = (window as Window & { gtag?: GoogleTag }).gtag;
      gtag?.("event", name, { page_path: window.location.pathname });
    }

    document.addEventListener("click", trackInquiryClick);
    return () => document.removeEventListener("click", trackInquiryClick);
  }, []);

  return null;
}
