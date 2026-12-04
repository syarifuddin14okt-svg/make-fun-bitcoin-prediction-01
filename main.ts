// Bitcoin Prediction Price Tomorrow — entry program.
//
// Writes one short forecast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR):
// a definite Bitcoin price in USD for the close of Sunday, Dec 6 2026
// (the day after entries close), with concrete reasoning and an
// invalidation level. Node 22, standard library only; deterministic,
// no network, no model call, no randomness.
//
// Forecast, grounded in the market as of Fri Dec 4 2026 (WITA):
// BTC crashed ~13% on Dec 3 to $50,730 — its lowest since Aug 2024 —
// on the NSA/Cloudflare post-quantum warnings, then bounced to about
// $51,900. RSI printed 18 (deeply oversold) and buyers defended the
// ~$52,860 on-chain realized price. The bounce retraces about half of
// the $60,177 -> $50,730 flush, but ETF outflows and the quantum scare
// cap it just under the $55,500 breakdown level (the Nov 21 floor).
// Call: $55,100. Wrong if Dec 5 closes below $50,730.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes Dec 6 at $55,100. The Dec 3 flush to $50,730 printed RSI 18 and buyers held the $52,860 realized price, so the oversold bounce retraces half the drop — but ETF outflows and quantum fears cap it under the $55,500 breakdown level. Wrong if it breaks $50,730.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1–280
// characters, not only white space. Fail loudly instead of shipping
// an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || !ENTRY.trim()) {
  throw new Error(
    `entry is ${chars} characters; gate requires 1–280 non-blank characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
