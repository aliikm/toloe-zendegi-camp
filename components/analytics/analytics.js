import { sendGAEvent } from "@next/third-parties/google";

export const ANALYTICS_EVENTS = Object.freeze({
  PHONE: "phone_click",
  WHATSAPP: "whatsapp_click",
  TELEGRAM: "telegram_click",
  EMAIL: "email_click",
  INSTAGRAM: "instagram_click",
});

/**
 * Send an event to Google Analytics 4.
 */
export function trackEvent(eventName, parameters = {}) {
  if (typeof window === "undefined") {
    return false;
  }

  const eventParameters = {
    ...parameters,
    transport_type: "beacon",
  };

  // Normal GA4 event tracking via gtag
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, eventParameters);
    return true;
  }

  // Fallback via @next/third-parties/google or standard gtag arguments object
  try {
    sendGAEvent("event", eventName, eventParameters);
    return true;
  } catch {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag("event", eventName, eventParameters);
    return true;
  }
}
