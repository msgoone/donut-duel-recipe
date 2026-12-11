// Donut Duel entry: writes one donut recipe (1-1000 characters) to the output file.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = [
  "Brown-Butter Brioche Donuts, Salted Honey Glaze (12)",
  "Dough: 500g bread flour, 60g sugar, 7g instant yeast, 8g salt, 240ml warm milk (40C), 1 egg + 1 yolk, 60g butter.",
  "Glaze: 200g icing sugar, 40g honey, 45ml milk, 1/2 tsp vanilla, flaky salt.",
  "1. Brown butter in a small pan, medium heat, 3-4 min, until amber and nutty; cool 5 min.",
  "2. Whisk milk, yeast, 1 tbsp of the sugar; rest 5 min until foamy (no foam = dead yeast).",
  "3. Mix flour, remaining sugar, salt, egg, yolk, yeast milk; knead 5 min, knead in brown butter 3 min until smooth, elastic.",
  "4. Cover, rise 1 hour to double. Roll 1.2cm thick, cut 8cm rings; re-roll scraps once.",
  "5. Proof on floured parchment squares 30-40 min until puffy; fingertip dent springs back slowly.",
  "6. Heat 1L neutral oil to 175C; fry on parchment 60-75 sec/side, deep golden with a pale ring. Drain on rack 2 min.",
  "7. Whisk glaze smooth; dip warm donuts, drip off excess, sprinkle flaky salt, set 10 min.",
  "Pillowy, nutty, crackly honey shell. Best within 4 hours.",
].join("\n");

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
if (RECIPE.length < 1 || RECIPE.length > 999) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-1000 gate`);
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, RECIPE + "\n", "utf8");
