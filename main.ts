// boost-x-daily-20261207-2000-bot
// Copies POSTS.json from the bot directory to the output directory.
// The posts themselves are made by hand on X; this program only hands
// the POSTS.json file to wherever the grader expects to read it.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

// POSTS.json is a placeholder ({"posts":[]}) until the account owner
// has quoted/replied to the four pool posts and liked each of them;
// then the real @skiwmp post URLs replace the empty list and this
// program hands that file to the grader unchanged.
try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`could not copy ${source} to ${destination}: ${reason}`);
  process.exit(1);
}
