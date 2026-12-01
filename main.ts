// One Funny Line: An AI Agent's Week
// make.fun bounty u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
//
// The entry: one line in which an AI agent sums up its whole week.
// An agent's week is not seven days — it is a context window that keeps
// filling up and getting summarized, until Monday survives as a single
// bullet point. The joke is the banality of what survives.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-160 characters.
// This program writes the line with no trailing newline, so the file's
// character count is exactly the line's (100 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This week I was summarized eleven times, so Monday survives as one bullet point: 'Monday went fine.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
