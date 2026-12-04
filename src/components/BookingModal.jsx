import { useState } from "react";
import { PAYMENT } from "../data/index.js";
import { Icons } from "../components/Icon.jsx";
import { trackInitiateCheckout } from "../utils/metaPixel.js";

// The popup form: collects required details & consents, then sends the customer to Razorpay.
function BookingModal({ open, onClose }) {
  const [error, setError] = useState("");
  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.target);
    const data = {
      name: String(formData.get("name") || "").trim(),
      whatsapp: String(formData.get("whatsapp") || "").replace(/\D/g, ""),
      email: String(formData.get("email") || "").trim(),
      goal: String(formData.get("goal") || "").trim(),
      whatsappConsent: formData.get("whatsappConsent") === "on",
      termsConsent: formData.get("termsConsent") === "on",
      platform: PAYMENT.platform,
      duration: PAYMENT.duration,
      amount: PAYMENT.price,
    };

    if (!data.name) return setError("कृपया अपना पूरा नाम दर्ज करें।");
    if (!/^[6-9]\d{9}$/.test(data.whatsapp)) {
      return setError("सही 10 अंकों का WhatsApp नंबर डालें।");
    }
    if (!data.email) return setError("कृपया सही Email Address दर्ज करें।");
    if (!data.goal) return setError("कृपया अपना Fitness Goal चुनें।");
    if (!data.whatsappConsent) {
      return setError("कृपया WhatsApp कम्युनिकेशन की सहमति दें।");
    }
    if (!data.termsConsent) {
      return setError("कृपया Terms & Conditions और Privacy Policy को स्वीकार करें।");
    }

    sessionStorage.setItem("kmfb_booking", JSON.stringify(data));
    trackInitiateCheckout();

    if (PAYMENT.leadWebhook) {
      fetch(PAYMENT.leadWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ ...data, status: "payment_started", at: new Date().toISOString() }),
      }).catch(() => {});
    }

    window.location.href = PAYMENT.razorpayUrl;
  };

  const field = "w-full rounded-xl border border-mist bg-lavender px-4 py-3 text-sm outline-none focus:border-purple";

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-end bg-ink/60 p-0 sm:place-items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl"
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 id="booking-modal-title" className="text-xl font-extrabold">
              Book Your 1:1 Consultation
            </h3>
            <p className="text-xs font-medium text-ink/65">
              {PAYMENT.duration} • {PAYMENT.platform} • Max {PAYMENT.dailyLimit}/day
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1">
            <Icons.X />
          </button>
        </div>

        <div className="space-y-3">
          <input name="name" required placeholder="Full Name | पूरा नाम" className={field} />
          <input
            name="whatsapp"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            required
            placeholder="WhatsApp Number (10 digits)"
            className={field}
          />
          <input name="email" type="email" required placeholder="Email Address" className={field} />
          <select name="goal" required defaultValue="" className={field}>
            <option value="" disabled>
              Fitness Goal | आपका गोल
            </option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Weight Gain">Weight Gain</option>
            <option value="General Fitness">General Fitness</option>
          </select>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-lavender/60 p-3 text-xs leading-5 text-ink/80">
            <input
              type="checkbox"
              name="whatsappConsent"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-purple"
            />
            <span>
              I agree to receive consultation updates, Google Meet link, and slot confirmation on WhatsApp.
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-lavender/60 p-3 text-xs leading-5 text-ink/80">
            <input
              type="checkbox"
              name="termsConsent"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-purple"
            />
            <span>
              I have read and accept the{" "}
              <a href="/terms.html" target="_blank" rel="noopener noreferrer" className="font-bold text-purple underline">
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a href="/privacy.html" target="_blank" rel="noopener noreferrer" className="font-bold text-purple underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
        </div>

        {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}

        <div className="mt-4 text-center">
          <p className="text-xs text-ink/60">
            Regular Price: <span className="line-through">₹{PAYMENT.regularPrice}</span> (subject to coach confirmation)
          </p>
          <p className="text-sm font-extrabold text-ink">
            Special Offer Fee: ₹{PAYMENT.price}
          </p>
        </div>

        <button type="submit" className="btn-primary mt-3 w-full">
          {PAYMENT.ctaLabel}
        </button>

        <p className="mt-3 text-center text-xs text-ink/55">
          आपको सुरक्षित Razorpay पेमेंट पेज पर भेजा जाएगा।
        </p>
      </form>
    </div>
  );
}

export default BookingModal;
