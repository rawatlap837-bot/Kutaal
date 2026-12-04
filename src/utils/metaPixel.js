import { PAYMENT } from "../data/index.js";

let initialized = false;

function hasValidPixelId() {
  return Boolean(PAYMENT.metaPixelId && /^\d{6,20}$/.test(String(PAYMENT.metaPixelId).trim()));
}

export function initMetaPixel() {
  if (typeof window === "undefined" || initialized || !hasValidPixelId()) return;

  const pixelId = String(PAYMENT.metaPixelId).trim();
  if (!window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  }

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
  initialized = true;
}

export function trackInitiateCheckout() {
  if (typeof window === "undefined" || !window.fbq || !hasValidPixelId()) return;
  // Only pass commercial value & currency; never send sensitive health/goal data.
  window.fbq("track", "InitiateCheckout", {
    value: PAYMENT.price,
    currency: "INR",
  });
}

export function trackVerifiedPurchase(paymentId) {
  if (typeof window === "undefined" || !window.fbq || !hasValidPixelId()) return;
  const dedupeKey = `kmfb_purchase_tracked_${paymentId || "verified"}`;
  if (sessionStorage.getItem(dedupeKey)) return;

  const payload = {
    value: PAYMENT.price,
    currency: "INR",
  };
  const options = paymentId ? { eventID: paymentId } : undefined;
  window.fbq("track", "Purchase", payload, options);
  sessionStorage.setItem(dedupeKey, "1");
}
