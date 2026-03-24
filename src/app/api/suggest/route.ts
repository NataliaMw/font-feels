import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { FontPairing } from "@/lib/types";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { vibe } = await request.json();

    if (!vibe || typeof vibe !== "string") {
      return NextResponse.json(
        { error: "A vibe description is required." },
        { status: 400 }
      );
    }

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are a typography expert and design consultant. Given a vibe or mood description, suggest exactly 3 Google Font pairings. Each pairing should have a heading font and a body font that work beautifully together.

Vibe: "${vibe}"

Respond ONLY with valid JSON in this exact format, no markdown, no code fences:
{
  "pairings": [
    {
      "heading": "Font Name",
      "body": "Font Name",
      "reasoning": "Brief explanation of why these fonts pair well for this vibe"
    }
  ]
}

Rules:
- Use only fonts available on Google Fonts
- Each pairing should feel distinct from the others while matching the vibe
- The heading font should be expressive and the body font highly readable
- Keep reasoning to 1-2 sentences
- Font names must exactly match Google Fonts naming (e.g. "Playfair Display" not "Playfair")`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return NextResponse.json(
        { error: "Unexpected response format." },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(content.text);
    const pairings: FontPairing[] = parsed.pairings.map(
      (p: { heading: string; body: string; reasoning: string }) => ({
        heading: p.heading,
        body: p.body,
        reasoning: p.reasoning,
        cssImport: `@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(p.heading).replace(/%20/g, "+")}:wght@400;700&family=${encodeURIComponent(p.body).replace(/%20/g, "+")}:wght@400;700&display=swap');`,
      })
    );

    return NextResponse.json({ pairings, vibe });
  } catch (error) {
    console.error("Suggest API error:", error);
    return NextResponse.json(
      { error: "Failed to generate font suggestions." },
      { status: 500 }
    );
  }
}
