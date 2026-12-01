import { Star, ExternalLink, PenLine } from "lucide-react";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  GOOGLE_WRITE_REVIEW_URL,
  REVIEWS,
} from "@/constants";
import ReviewText from "@/components/ReviewText";

function Stars({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function GoogleG({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-900">
          What Our Customers Say
        </h2>

        {/* Rating summary */}
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mb-12 flex w-fit flex-col sm:flex-row items-center gap-3 sm:gap-5 rounded-2xl border border-gray-200 bg-gray-50 px-8 py-5 shadow-sm transition hover:shadow-md"
          aria-label={`Rated ${GOOGLE_RATING.toFixed(1)} out of 5 from ${GOOGLE_REVIEW_COUNT} Google reviews. Read them on Google.`}
        >
          <div className="flex items-center gap-3">
            <GoogleG size={32} />
            <span className="text-4xl font-extrabold text-gray-900">{GOOGLE_RATING.toFixed(1)}</span>
          </div>
          <div className="flex flex-col items-center sm:items-start">
            <Stars size={24} />
            <span className="mt-1 text-gray-600 font-medium">
              {GOOGLE_REVIEW_COUNT} five-star reviews on Google
            </span>
          </div>
        </a>

        {/* Review cards */}
        {REVIEWS.length > 0 && (
          <>
          {/* Mobile: swipeable row. Tablet/desktop: masonry grid. */}
          <ul
            aria-label="Customer reviews"
            className="-mx-6 mb-3 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto scroll-px-6 px-6 pb-4 sm:mx-0 sm:mb-12 sm:block sm:columns-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-3"
          >
            {REVIEWS.map((review) => (
              <li
                key={review.name + review.text.slice(0, 20)}
                className="w-[85%] shrink-0 snap-start rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm sm:mb-6 sm:w-auto sm:break-inside-avoid"
              >
                <figure>
                  <div className="mb-4 flex items-center justify-between">
                    <Stars size={18} />
                    <GoogleG size={18} />
                  </div>
                  <ReviewText text={review.text} />
                  <figcaption className="mt-5">
                    <span>
                      <span className="block font-semibold text-gray-900">{review.name}</span>
                      {review.date && (
                        <span className="block text-sm text-gray-500">{review.date}</span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mb-10 text-center text-sm text-gray-500 sm:hidden" aria-hidden="true">
            Swipe to see more reviews &rarr;
          </p>
          </>
        )}

        {/* Calls to action */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white shadow-md transition hover:bg-brand-dark"
          >
            Read all reviews on Google
            <ExternalLink size={18} />
          </a>
          {GOOGLE_WRITE_REVIEW_URL && (
            <a
              href={GOOGLE_WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-brand px-6 py-3 font-semibold text-brand transition hover:bg-brand/10"
            >
              <PenLine size={18} />
              Leave us a review
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
