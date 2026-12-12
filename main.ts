// Three-ingredient recipe entry: writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for specificity: name the exact browning cue and the crisp/gloss
// contrast that makes three cheap ingredients taste like fine dining.
const line =
  "250g gnocchi, 80g butter, 12 sage leaves: brown butter till amber and nutty, crisp gnocchi golden in it, fry sage crisp—pillowy, glossy trattoria luxury.";

if (line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, over the 160 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} characters to /output/entry.txt`);
