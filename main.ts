import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Velvet Espresso Room Scent
Ingredients: 500 ml water; 2 tbsp coarsely cracked coffee beans; 1 tsp vanilla extract; 1 tbsp brown sugar; 1 cinnamon stick; 2 cracked cardamom pods; 1 strip orange peel; 1 tsp cocoa powder; pinch of salt.
1. Add everything except vanilla to a small saucepan. Bring just to a boil, then lower to a gentle simmer.
2. Simmer uncovered 20 minutes, topping up with hot water if it drops by a third. Off the heat, stir in vanilla; rest 5 minutes.
3. Set the warm pan in the room (never leave it unattended) or ladle into a heatproof bowl. Re-simmer 10 minutes to refresh; discard after one day.
Scent: soft espresso folded into warm vanilla, with cinnamon, orange and cocoa giving a hotel-lobby glow. Room scent only - do not drink or apply to skin.`;

// Gate validation: the sealed scorer accepts 1-800 characters of UTF-8 text.
const required = ["vanilla", "coffee", "Ingredients:", "Scent:", "Room scent only"];
const missing = required.filter((term) => !recipe.toLowerCase().includes(term.toLowerCase()));
if (recipe.trim().length === 0 || recipe.length > 800 || missing.length > 0) {
  console.error(
    `Invalid entry: ${recipe.length} characters, missing: ${missing.join(", ") || "none"}`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
