"use client";

import { useState } from "react";
import { VIBES } from "@/lib/types";

interface VibeSelectorProps {
  onSelect: (vibe: string) => void;
  isLoading: boolean;
}

export default function VibeSelector({ onSelect, isLoading }: VibeSelectorProps) {
  const [customVibe, setCustomVibe] = useState("");

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customVibe.trim()) {
      onSelect(customVibe.trim());
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {VIBES.map((vibe) => (
          <button
            key={vibe.id}
            onClick={() => onSelect(vibe.label.toLowerCase())}
            disabled={isLoading}
            className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 text-left transition-all duration-300 hover:border-neutral-400 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="block text-3xl mb-3 transition-transform duration-300 group-hover:scale-110">
              {vibe.emoji}
            </span>
            <span className="block text-lg font-semibold text-neutral-900 tracking-tight">
              {vibe.label}
            </span>
            <span className="block text-sm text-neutral-500 mt-1">
              {vibe.description}
            </span>
          </button>
        ))}
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-neutral-200" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-neutral-50 px-4 text-sm text-neutral-400 uppercase tracking-widest">
            or describe your own
          </span>
        </div>
      </div>

      <form onSubmit={handleCustomSubmit} className="flex gap-3">
        <input
          type="text"
          value={customVibe}
          onChange={(e) => setCustomVibe(e.target.value)}
          placeholder="e.g. warm and cozy like a coffee shop in autumn..."
          disabled={isLoading}
          className="flex-1 rounded-xl border border-neutral-200 bg-white px-5 py-4 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-all disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !customVibe.trim()}
          className="rounded-xl bg-neutral-900 px-8 py-4 text-white font-medium tracking-tight transition-all hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "Find Fonts"
          )}
        </button>
      </form>
    </div>
  );
}
