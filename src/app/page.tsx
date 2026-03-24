"use client";

import { useState } from "react";
import VibeSelector from "@/components/VibeSelector";
import FontCard from "@/components/FontCard";
import { FontPairing } from "@/lib/types";

export default function Home() {
  const [pairings, setPairings] = useState<FontPairing[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeVibe, setActiveVibe] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVibeSelect = async (vibe: string) => {
    setIsLoading(true);
    setError(null);
    setActiveVibe(vibe);
    setPairings([]);

    try {
      const response = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vibe }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch suggestions");
      }

      const data = await response.json();
      setPairings(data.pairings);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <header className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-8 w-1 bg-neutral-900 rounded-full" />
            <span className="text-sm font-medium text-neutral-500 uppercase tracking-widest">
              Font Pairing Tool
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight leading-none mb-4">
            font feels
          </h1>
          <p className="text-lg md:text-xl text-neutral-500 max-w-xl">
            Describe a vibe. Get beautiful Google Font pairings, curated by AI.
          </p>
        </header>

        <section className="mb-20">
          <VibeSelector onSelect={handleVibeSelect} isLoading={isLoading} />
        </section>

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-neutral-300 border-t-neutral-900 rounded-full animate-spin mb-4" />
            <p className="text-neutral-500 text-sm">
              Finding the perfect fonts for{" "}
              <span className="font-medium text-neutral-700">{activeVibe}</span>
              ...
            </p>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {pairings.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-10">
              <div className="h-6 w-1 bg-neutral-900 rounded-full" />
              <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-widest">
                Pairings for &ldquo;{activeVibe}&rdquo;
              </h2>
            </div>
            <div className="space-y-12">
              {pairings.map((pairing, index) => (
                <FontCard key={`${pairing.heading}-${pairing.body}`} pairing={pairing} index={index} />
              ))}
            </div>
          </section>
        )}

        <footer className="mt-24 pt-8 border-t border-neutral-200 text-center">
          <p className="text-sm text-neutral-400">
            Powered by Claude &middot; Fonts from Google Fonts
          </p>
        </footer>
      </div>
    </main>
  );
}
