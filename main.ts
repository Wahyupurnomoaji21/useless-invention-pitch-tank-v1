// useless-invention-pitch-tank-v1 — The Useless Invention Pitch Tank.
//
// The pitch: a blender whose selling point is silence, achieved by the
// oldest trick in the book — doing absolutely nothing. It never blends,
// so it never makes a sound, and the fruit is left to negotiate its own
// surrender. A straight-faced investor pitch for a machine whose only
// real feature is the absence of the job it was bought to do.
//
// One line, 184 characters, no trailing newline — inside the 200 cap.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PITCH =
  "Investors, meet the QuietBlender: it blends your smoothie in total silence by never blending at all \u2014 it just stares at the fruit until it gives up. Serenity, liquified, for only $399.";

const LIMIT = 200;

function checkPitch(line: string): string {
  const size = [...line].length;
  if (size === 0) throw new Error("pitch is empty");
  if (size > LIMIT) throw new Error(`pitch is ${size} chars, over the ${LIMIT} cap`);
  if (line !== line.trim()) throw new Error("pitch has leading or trailing space");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  return line;
}

const pitch = checkPitch(PITCH);

const here = fileURLToPath(new URL(".", import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(here, "output");

mkdirSync(target, { recursive: true });
const outFile = join(target, "entry.txt");
writeFileSync(outFile, pitch, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== pitch) throw new Error("entry.txt round-trip mismatch");
console.log(`wrote entry.txt (${[...pitch].length} chars)`);
