// The alarm clock speaks for itself: its excuse for not waking you, one line.
import { mkdirSync } from "node:fs";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const clockSays =
  "I rang at 7:00 sharp, you slapped me into the wall, and honestly after 312 snoozes I decided your dreams needed me more than your job did.";

const where = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (clockSays.length < 1 || clockSays.length > 200 || !clockSays.trim()) {
  throw new Error(`alarm excuse must be 1-200 characters, got ${clockSays.length}`);
}
mkdirSync(where, { recursive: true });
// The clock's words, verbatim: no extra newline appended at the end.
writeFileSync(resolve(where, "entry.txt"), clockSays, "utf8");
