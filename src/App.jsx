import { useEffect, useState } from "react";
import BookingModal from "./components/BookingModal.jsx";
import Hero from "./sections/Hero.jsx";
import Challenges from "./sections/Challenges.jsx";
import Coach from "./sections/Coach.jsx";
import BeforeAfter from "./sections/BeforeAfter.jsx";
import ClientResults from "./sections/ClientResults.jsx";
import Services from "./sections/Services.jsx";
import CallIncludes from "./sections/CallIncludes.jsx";
import HowItWorks from "./sections/HowItWorks.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import LimitedSlots from "./sections/LimitedSlots.jsx";
import Offer from "./sections/Offer.jsx";
import Faq from "./sections/Faq.jsx";
import FinalCta from "./sections/FinalCta.jsx";
import Footer from "./sections/Footer.jsx";
import StickyCta from "./sections/StickyCta.jsx";
import Reveal from "./components/Reveal.jsx";
import BookingPrep from "./sections/BookingPrep.jsx";
import Navbar from "./sections/Navbar.jsx";
import { BRAND, PAYMENT } from "./data/index.js";
import { initMetaPixel, trackVerifiedPurchase } from "./utils/metaPixel.js";

// The page = these sections in this order. Reorder or delete a line to change the page.
export default function App() {
  const [open, setOpen] = useState(false);
  const [paidInfo, setPaidInfo] = useState(null);
  const openBooking = () => setOpen(true);

  useEffect(() => {
    initMetaPixel();

    const params = new URLSearchParams(window.location.search);
    const paymentId = params.get("razorpay_payment_id");
    const linkStatus = params.get("razorpay_payment_link_status");
    const statusParam = params.get("payment");
    const isVerifiedReturn =
      Boolean(paymentId) || linkStatus === "paid" || statusParam === "success";

    if (isVerifiedReturn) {
      trackVerifiedPurchase(paymentId || linkStatus || "success");
      let saved = {};
      try {
        saved = JSON.parse(sessionStorage.getItem("kmfb_booking") || "{}");
      } catch {
        saved = {};
      }
      setPaidInfo({
        paymentId: paymentId || "",
        name: saved.name || "",
      });
    }
  }, []);

  const waConfirmUrl = paidInfo
    ? `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
        `${PAYMENT.afterPaymentMessage}${paidInfo.name ? `\nName: ${paidInfo.name}` : ""}${
          paidInfo.paymentId ? `\nPayment ID: ${paidInfo.paymentId}` : ""
        }`
      )}`
    : "";

  return (
    <div id="top" className="pb-20 md:pb-0">
      <BookingModal open={open} onClose={() => setOpen(false)} />

      {paidInfo && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-purple">
              Payment Confirmed • ₹{PAYMENT.price}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink">
              Your 1:1 Consultation is Booked!
            </h2>
            <p className="mt-2 text-sm text-ink/70">
              {PAYMENT.duration} • {PAYMENT.platform}
              {paidInfo.paymentId ? ` • ID: ${paidInfo.paymentId}` : ""}
            </p>
            <p className="mt-3 text-sm text-ink/80">
              अपना टाइम स्लॉट और Google Meet लिंक कन्फर्म करने के लिए नीचे WhatsApp बटन पर क्लिक करें।
            </p>
            <a
              href={waConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 w-full"
            >
              Confirm Slot on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setPaidInfo(null)}
              className="mt-3 text-xs font-semibold text-ink/50 underline"
            >
              Back to website
            </button>
          </div>
        </div>
      )}

      <Navbar onBook={openBooking} />
      <Reveal><Hero onBook={openBooking} /></Reveal>
      <Reveal><Challenges /></Reveal>
      <Reveal><Coach onBook={openBooking} /></Reveal>
      <Reveal><BeforeAfter /></Reveal>
      <Reveal><ClientResults /></Reveal>
      <Reveal><Services /></Reveal>
      <Reveal><CallIncludes /></Reveal>
      <Reveal><BookingPrep onBook={openBooking} /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><LimitedSlots /></Reveal>
      <Reveal><Offer onBook={openBooking} /></Reveal>
      <Reveal><Faq /></Reveal>
      <Reveal><FinalCta onBook={openBooking} /></Reveal>
      <Footer />
      <StickyCta onBook={openBooking} />
    </div>
  );
}
