"use client";

import { useState } from "react";

// Long reviews are clamped to ~6 lines on phones (where they sit in a swipe row),
// with a toggle to expand. On tablet/desktop the full text always shows.
const LONG_REVIEW_CHARS = 220;

export default function ReviewText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > LONG_REVIEW_CHARS;

  return (
    <>
      <blockquote className="text-gray-700 leading-relaxed">
        <p className={isLong && !expanded ? "line-clamp-6 sm:line-clamp-none" : undefined}>
          &ldquo;{text}&rdquo;
        </p>
      </blockquote>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-2 text-sm font-semibold text-brand hover:text-brand-dark sm:hidden"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </>
  );
}
