import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Kitchen perfumery, beginner scale: 4.50 g of notes in 5.50 g carrier.
// Order matters — heavy base first, bright top last, alcohol to finish.
function buildEntry(): string {
  return `Sweet Belle — inspired-by La Vie Est Belle (original, not proprietary), 10.00 g
Top: blackcurrant bud 0.30 g, pear accord 0.40 g
Heart: iris butter 0.50 g, jasmine absolute 0.60 g, orange blossom 0.50 g
Base: praline accord 0.80 g, vanilla 0.70 g, patchouli 0.40 g, tonka bean 0.30 g
Carrier: perfumer's alcohol 5.50 g (total 10.00 g)
Mix: weigh base into a clean amber bottle, add heart, then top; pour in alcohol last, cap and swirl 1 minute until clear.
Macerate: rest cool and dark 14 days, shake gently daily for the first 7 days, then leave still 2 days before first spray.
Safety: patch-test a drop on inner elbow, wait 24 hours, and stop use if redness or itching appears.
`;
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, buildEntry(), "utf8");
