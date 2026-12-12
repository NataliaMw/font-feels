export interface RawPairing {
  heading: string;
  body: string;
  reasoning: string;
}

function isRawPairing(value: unknown): value is RawPairing {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.heading === "string" &&
    typeof candidate.body === "string" &&
    typeof candidate.reasoning === "string" &&
    candidate.heading.trim() !== "" &&
    candidate.body.trim() !== ""
  );
}

export function parsePairings(text: string): RawPairing[] {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) {
    throw new Error("No JSON object in model reply");
  }
  const parsed: unknown = JSON.parse(text.slice(start, end + 1));
  const pairings = (parsed as { pairings?: unknown }).pairings;
  if (!Array.isArray(pairings) || !pairings.every(isRawPairing) || pairings.length === 0) {
    throw new Error("Model reply did not match the pairing shape");
  }
  return pairings;
}
