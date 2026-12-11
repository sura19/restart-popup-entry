// Restart Required to Update: The Honest One-Line Popup — make.fun entry.
// A Node 22 program (stdlib only, no network) that writes one popup line to
// /output/entry.txt. The line is hardcoded: the competition judges the text,
// not the program, and the program ignores stdin and the environment.
//
// The sealed scorer only judges entries whose entry.txt is UTF-8 text of
// 1 to 199 characters and not only white space, so the program checks the
// same gate itself and refuses to write an invalid entry instead of
// silently producing one that can never be judged.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";

const LINE =
  "Restart required to install updates. You're on call, production's been down 14 minutes, and the fix was in the tab that just closed. [Restart now] [Page the next engineer]";

if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error("popup line fails the 1-199 character gate");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE + "\n", "utf8");
