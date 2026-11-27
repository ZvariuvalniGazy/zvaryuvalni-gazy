"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Google Analytics 4 + автоматичне відстеження кліків:
 *  - click_call      — посилання tel:
 *  - click_telegram  — посилання на t.me / telegram
 *  - click_email     — посилання mailto:
 *  - click_map       — посилання на Google Maps
 * Події позначаються як «ключові» в інтерфейсі GA4.
 */
export function Analytics({ gaId: id }: { gaId: string }) {
  // Адмінку не рахуємо, щоб не засмічувати статистику
  const isAdmin = usePathname()?.startsWith("/admin") ?? false;
  const gaId = isAdmin ? "" : id;

  useEffect(() => {
    if (!gaId) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      if (!link || !window.gtag) return;
      const href = link.getAttribute("href") ?? "";
      let event: string | null = null;
      if (href.startsWith("tel:")) event = "click_call";
      else if (/t\.me|telegram/i.test(href)) event = "click_telegram";
      else if (href.startsWith("mailto:")) event = "click_email";
      else if (/google\.[a-z.]+\/maps|maps\.google|goo\.gl\/maps|maps\.app\.goo\.gl/i.test(href)) event = "click_map";
      if (!event) return;
      window.gtag("event", event, {
        link_url: href,
        link_text: (link.textContent ?? "").trim().slice(0, 100),
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [gaId]);

  if (!gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
