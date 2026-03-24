export interface FontPairing {
  heading: string;
  body: string;
  reasoning: string;
  cssImport: string;
}

export interface Vibe {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export interface SuggestResponse {
  pairings: FontPairing[];
  vibe: string;
}

export const VIBES: Vibe[] = [
  {
    id: "elegant",
    label: "Elegant",
    emoji: "\u2728",
    description: "Refined, sophisticated, timeless",
  },
  {
    id: "playful",
    label: "Playful",
    emoji: "\uD83C\uDF88",
    description: "Fun, friendly, approachable",
  },
  {
    id: "bold",
    label: "Bold",
    emoji: "\u26A1",
    description: "Strong, impactful, commanding",
  },
  {
    id: "minimal",
    label: "Minimal",
    emoji: "\u25CB",
    description: "Clean, simple, understated",
  },
  {
    id: "retro",
    label: "Retro",
    emoji: "\uD83D\uDCFC",
    description: "Vintage, nostalgic, classic",
  },
  {
    id: "futuristic",
    label: "Futuristic",
    emoji: "\uD83D\uDE80",
    description: "Modern, techy, forward-thinking",
  },
];
