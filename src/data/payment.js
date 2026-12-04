// EDIT ME: Price, Razorpay link, WhatsApp confirm message and optional lead webhook.

export const PAYMENT = {
  regularPrice: 999,
  price: 299,
  duration: "30 Minutes",
  platform: "Google Meet",
  dailyLimit: 10,
  ctaLabel: "Book Your 1:1 Consultation — ₹299",
  razorpayUrl: "https://rzp.io/rzp/HPutsJzz",
  // Meta Pixel ID (set VITE_META_PIXEL_ID in .env or paste your numeric Pixel ID here):
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || "",
  // Optional: URL of your backend / Google Apps Script / Make.com webhook that stores each lead.
  leadWebhook: "",
  // Message the customer sends you on WhatsApp after paying:
  afterPaymentMessage: "Hi, मैंने ₹299 पेमेंट कर दिया है। कृपया मेरी 30-मिनट 1:1 Google Meet कंसल्टेशन का स्लॉट कन्फर्म करें।",
};

// Photos: add real files to /public/images and list them here. Nothing is shown until you do.
