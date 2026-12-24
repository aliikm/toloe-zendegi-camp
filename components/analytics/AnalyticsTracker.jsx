"use client";

import { useEffect } from "react";

import { ANALYTICS_EVENTS, trackEvent } from "./analytics";

/**
 * Detect the type of contact link.
 */
function getContactType(link) {
  const href = link.getAttribute("href");

  if (!href) return null;

  const value = href.trim().toLowerCase();

  // Phone
  if (value.startsWith("tel:")) {
    return "phone";
  }

  // Email
  if (value.startsWith("mailto:")) {
    return "email";
  }

  let url;

  try {
    url = new URL(value, window.location.origin);
  } catch {
    return null;
  }

  const hostname = url.hostname.replace(/^www\./, "");

  // WhatsApp
  if (
    hostname === "wa.me" ||
    hostname === "whatsapp.com" ||
    hostname.endsWith(".whatsapp.com")
  ) {
    return "whatsapp";
  }

  // Telegram
  if (
    hostname === "t.me" ||
    hostname === "telegram.me" ||
    hostname.endsWith(".telegram.me")
  ) {
    return "telegram";
  }

  // Instagram
  if (hostname === "instagram.com" || hostname.endsWith(".instagram.com")) {
    return "instagram";
  }

  return null;
}

/**
 * Get the GA4 event name.
 */
function getEventName(contactType) {
  const events = {
    phone: ANALYTICS_EVENTS.PHONE,
    whatsapp: ANALYTICS_EVENTS.WHATSAPP,
    telegram: ANALYTICS_EVENTS.TELEGRAM,
    email: ANALYTICS_EVENTS.EMAIL,
    instagram: ANALYTICS_EVENTS.INSTAGRAM,
  };

  return events[contactType] || null;
}

/**
 * Detect where the link is located.
 */
function getLinkLocation(link) {
  const customLocation = link.closest("[data-analytics-location]");

  if (customLocation) {
    return customLocation.dataset.analyticsLocation;
  }

  if (link.closest("header")) return "header";

  if (link.closest("footer")) return "footer";

  if (link.closest("main")) return "main";

  return "other";
}

/**
 * Global contact click tracker.
 */
export default function AnalyticsTracker() {
  useEffect(() => {
    function handleClick(event) {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a[href]");

      if (!link) {
        return;
      }

      // Ignore links excluded from analytics.
      if (link.closest('[data-analytics-ignore="true"]')) {
        return;
      }

      const contactType = getContactType(link);

      if (!contactType) {
        return;
      }

      const eventName = getEventName(contactType);

      if (!eventName) {
        return;
      }

      trackEvent(eventName, {
        contact_type: contactType,
        link_location: getLinkLocation(link),
        link_url: link.getAttribute("href") || "",
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}
