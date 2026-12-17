import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Perfect Iced Matcha Latte
4g ceremonial matcha, 50g water, 150g cold milk, 10g honey, 90g ice.
1. Sift matcha into a bowl. Whisk with 15g water to a paste, add the rest, and whisk in a W motion for 20 seconds until frothy, no clumps.
2. Stir honey into the warm matcha until dissolved.
3. Fill a glass with ice, add milk, then pour matcha slowly over the back of a spoon for a green layer. Stir before drinking.
Tip: use 75°C water; boiling scorches ceremonial matcha and makes it bitter.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
