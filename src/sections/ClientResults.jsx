import { MEDIA } from "../data/index.js";
import Heading from "../components/Heading.jsx";

// SECTION: 5. CLIENT RESULTS (10 authorized before-and-after customer photo reviews in a simple responsive grid).
const ClientResults = () => {
  const results = MEDIA.clientResults.slice(0, 10);

  return (
    <>
      {results.length > 0 && (
        <section className="bg-lavender py-16">
          <div className="mx-auto max-w-7xl px-4">
            <Heading tag="Authorized Customer Reviews">
              Real People. <span className="grad-text">Real Journeys.</span>
            </Heading>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {results.map((result, index) => (
                <figure
                  key={`${result.img}-${index}`}
                  className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_8px_24px_rgba(37,38,50,0.08)] ring-1 ring-ink/5"
                >
                  <img
                    src={result.img}
                    alt={result.caption || `Authorized before and after customer review ${index + 1}`}
                    className="aspect-[3/4] w-full rounded-xl object-cover"
                    loading={index < 5 ? "eager" : "lazy"}
                  />
                </figure>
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

export default ClientResults;
