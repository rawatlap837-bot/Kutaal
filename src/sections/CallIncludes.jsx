import { useState } from "react";
import { CALL_INCLUDES, MEDIA } from "../data/index.js";
import Icon from "../components/Icon.jsx";

// SECTION: 7. WHAT YOU GET + MAIN VSL VIDEO (Middle of landing page).
const CallIncludes = () => {
  const [vslError, setVslError] = useState(false);

  return (
    <>
    <section className="bg-ink py-16 text-white">
      <div className="mx-auto max-w-6xl px-4">
        {MEDIA.vslVideo && (
          <div className="mx-auto mb-14 max-w-4xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-purple">
              Watch This First
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              कैसे काम करता है <span className="bg-brand bg-clip-text text-transparent">हमारा 1:1 कंसल्टेशन?</span>
            </h2>
            <div className="mt-6 overflow-hidden rounded-3xl border border-white/15 bg-black/40 shadow-2xl">
              {!vslError ? (
                <video
                  src={MEDIA.vslVideo}
                  controls
                  playsInline
                  preload="metadata"
                  onError={() => setVslError(true)}
                  className="aspect-video w-full object-contain"
                />
              ) : (
                <div className="grid aspect-video w-full place-items-center p-6 text-center text-sm text-white/65">
                  <div>
                    <p className="font-bold text-white">Main VSL Video</p>
                    <p className="mt-1 text-xs text-white/55">
                      Upload your VSL file to <code className="text-white/80">public{MEDIA.vslVideo}</code>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Book Your Exclusive <span className="bg-brand bg-clip-text text-transparent">1:1 Transformation Call</span></h2>
          <p className="mt-3 text-white/70">आपकी 30-मिनट Google Meet कॉल में आपको क्या मिलेगा?</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {CALL_INCLUDES.map((c) => (
            <div key={c.title} className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand"><Icon name={c.icon} /></div>
              <div><h3 className="font-extrabold">{c.title}</h3><p className="mt-1 text-sm text-white/70">{c.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default CallIncludes;
