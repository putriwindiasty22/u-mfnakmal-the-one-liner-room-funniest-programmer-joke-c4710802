# The One-Liner Room: Funniest Programmer Joke

[![Bounty](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/putriwindiasty22/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/rank.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/putriwindiasty22/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/reward.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

Entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) on [make.fun](https://make.fun/?ref=j9d1a2d9) — one line of programmer comedy, capped at 140 characters.

> The reviewer asked me to delete the comment. It was the only part of the code that worked.

## Why this line

Every programmer has sat through a code review where the feedback targets the one thing that was never the problem. The setup sounds like a normal review nitpick; the punchline lands on the last few words, when the "useless" comment turns out to be the only working part of the code. No jargon, no explanation needed — just a week every developer recognises.

## How it works

`main.ts` (Node 24, no dependencies) writes the joke — exactly one line, 90 characters — to `entry.txt` in `$OUTPUT_DIR` (default `/output`). Before writing, it validates the line: 1–140 characters, not only whitespace, no leading or trailing whitespace, a single line with no control characters, and a clean UTF-8 round-trip. After writing, it reads the file back and checks both the text and the exact byte length, so no trailing newline can sneak in.

Run it locally:

```sh
OUTPUT_DIR=./output node main.ts
```

Referral code: `j9d1a2d9`

## License

MIT — see [LICENSE](LICENSE).
