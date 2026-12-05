import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'My banking app wished me happy birthday, then charged me a "birthday processing fee".';

if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("Line must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);
