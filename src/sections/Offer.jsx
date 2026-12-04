import { PAYMENT } from "../data/index.js";
import { Icons } from "../components/Icon.jsx";

// SECTION: 11. OFFER. Edit the headings and text below. Photos, prices and contacts come from src/data/.
const Offer = ({ onBook }) => {
  return (
    <>
    <section id="offer" className="bg-gradient-to-b from-white to-lavender/70 px-4 py-16">
      <div className="mx-auto grid max-w-4xl gap-8 rounded-[2rem] bg-ink p-6 text-white shadow-2xl shadow-purple/20 sm:p-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/60">SPECIAL OFFER • {PAYMENT.duration} • {PAYMENT.platform}</p>
          <h3 className="mt-2 text-xl font-extrabold">Mission Fit Bharat – 1:1 Consultation</h3>
          <div className="mt-4 flex items-baseline gap-3">
            <p className="text-6xl font-extrabold bg-brand bg-clip-text text-transparent">₹{PAYMENT.price}</p>
            <p className="text-lg font-bold text-white/50 line-through">₹{PAYMENT.regularPrice}</p>
          </div>
          <p className="mt-1 text-xs text-white/60">Regular Price: ₹{PAYMENT.regularPrice} (subject to coach confirmation) • कोई सब्सक्रिप्शन नहीं</p>
          <p className="mt-1 text-xs font-semibold text-white/75">Maximum {PAYMENT.dailyLimit} consultations per day, subject to availability.</p>
          <button type="button" onClick={onBook} className="btn mt-6 w-full bg-brand text-white shadow-lg shadow-purple/25 hover:-translate-y-0.5">{PAYMENT.ctaLabel}</button>
        </div>
        <ul className="space-y-3 text-sm">
          {[
            "30-Minute 1:1 Google Meet Consultation",
            "Fitness report & goal analysis",
            "Personalized fat-loss / muscle-gain plan",
            "Live doubt solving",
            "Practical lifestyle & diet guidance",
          ].map((t) => (
            <li key={t} className="flex gap-2"><Icons.CheckCircle2 className="h-5 w-5 shrink-0 text-purple" />{t}</li>
          ))}
        </ul>
      </div>
    </section>
    </>
  );
};

export default Offer;
