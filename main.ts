// The One-Line Laugh-Off entry.
// Writes a single original one-liner to /output/entry.txt.
//
// The joke: a smart speaker, the one device we whisper secrets to,
// treats a secret exactly like any other piece of data — it files it
// away somewhere public. The betrayal lands in the final clause.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My smart speaker swore it would keep my secret, then added it to my shopping list.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
