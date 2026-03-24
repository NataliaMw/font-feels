# font feels

A beautifully minimal font pairing finder powered by AI. Describe a vibe or pick a mood, and get three curated Google Font pairings with live previews and one-click CSS imports.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4)

## How It Works

1. **Pick a vibe** from the preset moods (Elegant, Playful, Bold, Minimal, Retro, Futuristic) or type your own custom description
2. **Claude analyzes your vibe** and suggests three Google Font pairings — each with a heading font and a body font
3. **Preview live** — fonts load dynamically from Google Fonts and render in a realistic editorial layout
4. **Copy the CSS @import** with one click and drop it into your project

## Getting Started

### Prerequisites

- Node.js 20+
- An [Anthropic API key](https://console.anthropic.com/)

### Setup

```bash
git clone https://github.com/NataliaMw/font-feels.git
cd font-feels
npm install
```

Create a `.env` file in the project root:

```
ANTHROPIC_API_KEY=your_key_here
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- **Next.js 16** — App Router with TypeScript
- **Tailwind CSS 4** — Utility-first styling
- **Anthropic Claude** — AI-powered font curation
- **Google Fonts** — Dynamic font loading

## Project Structure

```
src/
├── app/
│   ├── api/suggest/route.ts   # Claude API endpoint
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main page
├── components/
│   ├── FontCard.tsx            # Pairing card with preview + copy
│   ├── FontPreview.tsx         # Live font rendering
│   └── VibeSelector.tsx        # Mood grid + custom input
└── lib/
    └── types.ts                # TypeScript types
```

## License

MIT
