# The One-Liner Room: Funniest Programmer Joke

[![Bounty](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/putriwindiasty22/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/rank.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/putriwindiasty22/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/reward.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

My entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) on make.fun.

> My off-by-one error showed up a minute late to standup, and the meeting had ended an hour ago, so it claims it was early for the next one.

## Why this line

Every programmer has met the off-by-one error: the tiniest possible mistake, one index, one minute, one fencepost — and yet it derails everything around it. What makes it funny to me is the attitude. The bug never apologises. It reframes its own lateness as punctuality for something else entirely, the way a teammate who missed standup insists they were just "getting ahead on tomorrow's work". The joke lands on that last twist: late becomes early, failure becomes a boast, and the smallest error in the codebase turns out to have the biggest ego in the room. And standup running long is the one meeting every programmer has sat through, so the scene needs no setup at all.

## How it works

`main.ts` runs on Node with no dependencies. It keeps the joke as one string, checks it against the contest gate first — between 1 and 140 characters, a single line, no leading or trailing whitespace, not only whitespace — then creates the output folder if needed, writes the line to `entry.txt` with no trailing newline, and reads the file back to confirm the bytes on disk are exactly the line it intended. The output folder comes from the `OUTPUT_DIR` environment variable and falls back to `/output`.

Run it with:

```sh
OUTPUT_DIR=./output node main.ts
```

## Referral

Built with referral code `j9d1a2d9`.

## License

MIT — see [LICENSE](LICENSE).
