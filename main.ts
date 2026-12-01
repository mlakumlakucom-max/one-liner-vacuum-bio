import { mkdirSync, writeFileSync } from "node:fs";

// Robot vacuum dating bio — revised: leads with the vacuum's own life
// (dust bunnies, crumbs, dock), keeps the ghosting/battery joke, and lands
// the turn on the sock confession at the very end.
const entry =
  "I chase dust bunnies, eat your crumbs, and always come home to my dock. I never ghost — I just run out of battery. Also, I ate your sock.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
