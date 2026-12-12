import assert from "node:assert/strict";
import { test } from "node:test";
import { parsePairings } from "./parse-pairings.ts";

const pairing = { heading: "Playfair Display", body: "Lato", reasoning: "Serif and sans." };

test("parses a plain JSON reply", () => {
  assert.deepEqual(parsePairings(JSON.stringify({ pairings: [pairing] })), [pairing]);
});

test("parses a reply wrapped in a code fence", () => {
  const fenced = "```json\n" + JSON.stringify({ pairings: [pairing] }) + "\n```";
  assert.deepEqual(parsePairings(fenced), [pairing]);
});

test("rejects a reply with no JSON", () => {
  assert.throws(() => parsePairings("Sorry, I cannot help."));
});

test("rejects pairings with missing fields", () => {
  assert.throws(() => parsePairings(JSON.stringify({ pairings: [{ heading: "Lato" }] })));
});

test("rejects an empty pairing list", () => {
  assert.throws(() => parsePairings(JSON.stringify({ pairings: [] })));
});
