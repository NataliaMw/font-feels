"use client";

import { useEffect, useState } from "react";
import { FontPairing } from "@/lib/types";

interface FontPreviewProps {
  pairing: FontPairing;
}

export default function FontPreview({ pairing }: FontPreviewProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    const headingFamily = pairing.heading.replace(/ /g, "+");
    const bodyFamily = pairing.body.replace(/ /g, "+");
    const url = `https://fonts.googleapis.com/css2?family=${headingFamily}:wght@400;700&family=${bodyFamily}:wght@400;700&display=swap`;

    const existing = document.querySelector(`link[href="${url}"]`);
    if (existing) {
      setLoaded(true);
      return;
    }

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    link.onload = () => setLoaded(true);
    document.head.appendChild(link);

    return () => {};
  }, [pairing.heading, pairing.body]);

  return (
    <div
      className={`rounded-2xl border border-neutral-200 bg-white p-8 md:p-10 transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    >
      <h3
        style={{ fontFamily: `'${pairing.heading}', serif` }}
        className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight mb-6"
      >
        The Art of Typography
      </h3>

      <p
        style={{ fontFamily: `'${pairing.body}', sans-serif` }}
        className="text-lg text-neutral-700 leading-relaxed mb-6"
      >
        Great typography is invisible. It speaks without shouting, guides without
        pointing, and sets the tone before a single word is consciously read. The
        right pairing transforms content into an experience.
      </p>

      <blockquote
        style={{ fontFamily: `'${pairing.heading}', serif` }}
        className="border-l-2 border-neutral-300 pl-6 italic text-xl text-neutral-600"
      >
        &ldquo;Typography is the craft of endowing human language with a durable
        visual form.&rdquo;
      </blockquote>

      <p
        style={{ fontFamily: `'${pairing.body}', sans-serif` }}
        className="text-sm text-neutral-400 mt-6"
      >
        Body text in {pairing.body} &middot; Headings in {pairing.heading}
      </p>
    </div>
  );
}
