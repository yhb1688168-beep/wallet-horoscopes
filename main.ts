// Wallet Horoscopes for Next Week — written by a tiny program for the make.fun contest.
// The program writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "Mercury enters your portfolio: buy the top, sell the bottom, blame the moon. Your seed phrase stays your only friend.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
