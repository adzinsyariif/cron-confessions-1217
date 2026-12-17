import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "In my defense, '0 0 1 * *' and '* * * * *' look identical to a squinting language model — 43,200 monthly reports are in your inbox.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
