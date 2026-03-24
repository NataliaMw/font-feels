"use client";

import { useState } from "react";
import { FontPairing } from "@/lib/types";
import FontPreview from "./FontPreview";

interface FontCardProps {
  pairing: FontPairing;
  index: number;
}

export default function FontCard({ pairing, index }: FontCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(pairing.cssImport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="animate-in fade-in slide-in-from-bottom-4"
      style={{ animationDelay: `${index * 150}ms`, animationFillMode: "both" }}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-sm font-medium text-neutral-400 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold text-neutral-900 tracking-tight">
                {pairing.heading}
                <span className="text-neutral-300 font-normal mx-2">/</span>
                {pairing.body}
              </h3>
            </div>
            <p className="text-neutral-500 text-sm ml-8">{pairing.reasoning}</p>
          </div>
          <button
            onClick={handleCopy}
            className="shrink-0 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-all hover:border-neutral-400 hover:bg-neutral-50 active:scale-95"
          >
            {copied ? "Copied!" : "Copy @import"}
          </button>
        </div>

        <FontPreview pairing={pairing} />
      </div>
    </div>
  );
}
