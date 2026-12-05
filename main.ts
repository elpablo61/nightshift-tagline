// Nightshift Tagline Contest — entrypoint.
// Writes the one-line tagline to /output/entry.txt deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts every x402 payment on-chain \u2014 and publishes its own corrections.";

const words = TAGLINE.trim().split(/\s+/).length;
if (TAGLINE.length < 1 || TAGLINE.length > 100 || words >= 15) {
  throw new Error(`tagline fails gate: ${TAGLINE.length} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TAGLINE, "utf8");
