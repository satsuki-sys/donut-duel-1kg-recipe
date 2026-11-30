// Donut Duel: The 1 kg High-Protein Recipe — entry for make.fun.
// main.ts writes one complete, bakeable donut recipe to /output/entry.txt.
// Deterministic: fixed text, no network, no randomness. The recipe is tuned
// for strong flour: a rest before kneading, a full proof, and a hot fry.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `1 kg High-Protein Donuts — 24 rings

Mix 1000 g high-protein flour, 11 g instant yeast, 120 g sugar and 18 g salt. Add 4 eggs (~200 g) and 420 ml warm milk (35°C). Stir to a dough, rest 20 minutes, then knead 8 minutes. Work in 100 g soft butter; knead 8 more minutes until it passes the windowpane test.

Cover and proof 60–90 minutes at 28°C until doubled. Roll 1.5 cm thick, cut 24 rings, proof 30–40 minutes. Fry at 175°C, 60–90 seconds a side, until golden. Drain on a rack.

Toppings: (1) Vanilla glaze — whisk 200 g icing sugar with 3 tbsp milk and 1 tsp vanilla; dip while warm. (2) Cinnamon sugar — toss warm donuts in 100 g sugar with 2 tsp cinnamon.

Tips: 1) Rest before kneading: strong flour must absorb water first or the crumb turns tough. 2) Hold oil at 175°C, fry 3–4 at a time; cool or crowded oil makes greasy donuts. 3) Proof until truly doubled and fry at once; under-proofed donuts stay dense, over-proofed ones collapse.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${[...RECIPE].length} characters)`);
