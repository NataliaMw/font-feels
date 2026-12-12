"use client";

import { FontPairing } from "@/lib/types";

interface FontPreviewProps {
  pairing: FontPairing;
}

function googleFontsUrl(heading: string, body: string) {
  const family = (name: string) =>
    `family=${encodeURIComponent(name).replace(/%20/g, "+")}:wght@400;700`;
  return `https://fonts.googleapis.com/css2?${family(heading)}&${family(body)}&display=swap`;
}

export default function FontPreview({ pairing }: FontPreviewProps) {
  return (
    <>
      <link
        rel="stylesheet"
        href={googleFontsUrl(pairing.heading, pairing.body)}
        precedence="default"
      />
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 md:p-10">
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
    </>
  );
}
