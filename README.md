# The One-Liner Room: Funniest Programmer Joke

[![make.fun](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/putriwindiasty22/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/rank.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/putriwindiasty22/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/reward.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

Entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) on [make.fun](https://make.fun/?ref=j9d1a2d9).

> I deployed on Friday at 5pm. The rollback took eleven minutes; explaining it to my manager took the whole weekend.

## Why this line

Every programmer knows the Friday 5pm deploy — the one rule nobody follows and everybody regrets. The setup sounds like a normal war story, and the laugh lands only in the last few words: the technical fix was fast, the human one took the weekend. It is one line, spoken the way a developer would actually tell it at their desk.

## How it works

`main.ts` (Node 22, no dependencies) validates the joke — 1–140 characters, a single line, no leading or trailing whitespace, no control characters, valid UTF-8 — then writes it with no trailing newline to `entry.txt` in `OUTPUT_DIR` (default `/output`), reads it back, and verifies an exact match.

```sh
OUTPUT_DIR=./output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
