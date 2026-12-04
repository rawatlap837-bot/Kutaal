import { useState } from "react";
import { MEDIA } from "../data/index.js";
import Heading from "../components/Heading.jsx";

// SECTION: 9. VIDEO TESTIMONIALS (4 customer video testimonials in a simple responsive grid).
function VideoCard({ item, index }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-mist/70 bg-white p-3 shadow-[0_8px_24px_rgba(37,38,50,0.06)]">
      {!failed ? (
        <video
          src={item.video}
          controls
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className="aspect-[9/16] w-full rounded-xl bg-ink/5 object-cover"
        />
      ) : (
        <div className="grid aspect-[9/16] w-full place-items-center rounded-xl bg-lavender p-4 text-center text-xs text-ink/60">
          <div>
            <p className="font-bold text-ink">{item.name || `Customer Video ${index + 1}`}</p>
            <p className="mt-1">Upload video to <code>public{item.video}</code></p>
          </div>
        </div>
      )}
      {item.name && <p className="mt-3 text-center text-sm font-extrabold text-ink">{item.name}</p>}
    </div>
  );
}

const Testimonials = () => {
  const videos = (MEDIA.videoTestimonials || []).slice(0, 4);

  return (
    <>
      {videos.length > 0 && (
        <section className="bg-gradient-to-br from-lavender via-white to-lavender py-16">
          <div className="mx-auto max-w-6xl px-4">
            <Heading tag="Customer Video Reviews">
              What Clients <span className="grad-text">Say</span>
            </Heading>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {videos.map((item, i) => (
                <VideoCard key={item.video || i} item={item} index={i} />
              ))}
            </div>
            <p className="mt-6 text-center text-xs font-medium text-ink/60">
              Individual results may vary.
            </p>
          </div>
        </section>
      )}
    </>
  );
};

export default Testimonials;
