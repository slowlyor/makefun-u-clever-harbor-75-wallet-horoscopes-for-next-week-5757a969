// Wallet Horoscopes for Next Week — make.fun entry
// Writes one horoscope line (<=20 words, 1-140 chars) for a crypto wallet
// to /output/entry.txt. Deterministic, Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// One line, exactly 20 words: astrology meets gas fees, a dead-chain
// airdrop that only buys lunch, and a seed phrase that has had enough.
const HOROSCOPE =
  "Next week, Mercury retrogrades your gas fees, a dead chain airdrops " +
  "lunch money, and your seed phrase files for divorce.";

function main(): void {
  const words = HOROSCOPE.trim().split(/\s+/).length;
  if (words > 20) throw new Error(`horoscope has ${words} words, over the 20-word cap`);
  if (HOROSCOPE.length < 1 || HOROSCOPE.length > 140) {
    throw new Error(`horoscope is ${HOROSCOPE.length} chars, outside the 1-140 gate`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", HOROSCOPE + "\n", "utf8");
}

main();
