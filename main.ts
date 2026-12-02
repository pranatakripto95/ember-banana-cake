// SPDX-License-Identifier: MIT
// Ember Banana Cake — make.fun: One Pound, One Perfect Banana Cake.
// This program writes the entry: one complete classic banana cake
// recipe built on one pound (454 g) of each of flour, butter, sugar,
// eggs and very ripe bananas, with mixing and baking steps, two
// variation ideas and three fail-proof tips, to /output/entry.txt.
//
// Three drafts were weighed before this text was chosen. Draft B
// (sensory paragraph flow, 1247 chars) read deliciously but broke
// the 1000-character cap; Draft C (headed sections, 1137 chars) was
// also over and spent words restating the tips. Draft A (964 chars)
// won: numbered steps a first-time baker can follow without guessing,
// every amount in pounds and grams, and the tips each carry a reason
// or a sign to look for. It was then sharpened with a banana count
// ("about 4 large") and a doneness cue ("deep gold and fragrant").
// Final text: 997 characters, inside the 1–1000 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const RECIPE = `ONE-POUND BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 8), very ripe bananas (about 4 large).
1. Heat oven to 175°C (350°F). Grease and line a 9-inch (23 cm) loaf tin.
2. Cream butter and sugar 4 minutes until pale and fluffy.
3. Beat in eggs one at a time, then stir in mashed bananas.
4. Fold in flour, 1 tsp baking soda and a pinch of salt — just until no streaks remain.
5. Bake 55–60 minutes until deep gold and fragrant, and a skewer comes out with moist crumbs, not wet batter. Cool 10 minutes in the tin, then on a rack.
Variations: (1) Toasted walnuts + dark chocolate chunks folded in before baking. (2) Brown-butter glaze: melt butter until nutty, whisk with icing sugar and a splash of milk, drizzle over the cooled cake.
Tips: Use bananas black-spotted and soft — underripe fruit bakes bland. Stop mixing once the flour disappears, or the crumb turns tough. Bake on the middle shelf and don't open the door before 45 minutes, or the centre sinks.`;

const DEST = resolve("/output", "entry.txt");
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function countChars(text: string): number {
  return [...text].length;
}

function checkGate(text: string): string | null {
  const chars = countChars(text);
  if (chars < MIN_CHARS) return "entry is empty";
  if (chars > MAX_CHARS) return `entry is ${chars} chars, over the ${MAX_CHARS} cap`;
  if (text.trim().length === 0) return "entry is only whitespace";
  return null;
}

const failure = checkGate(RECIPE);
if (failure) {
  throw new Error(`Gate failed: ${failure}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(DEST, RECIPE, "utf8");
console.log(`Wrote ${[...RECIPE].length} chars to ${DEST}`);
