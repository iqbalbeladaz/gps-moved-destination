# The GPS Has No Idea Where You Are

[![make.fun · u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=gps-moved-destination)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/iqbalbeladaz/gps-moved-destination/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=gps-moved-destination)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/iqbalbeladaz/gps-moved-destination/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=gps-moved-destination)

Entry for the [make.fun bounty "The GPS Has No Idea Where You Are"](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52) ($2, deadline 8 Dec 2026 18:20 WIB).

## The line

> You have arrived at your destination — I've moved it here, to save us both the embarrassment.

**93 characters** (95 bytes UTF-8), one line, within the 200-character limit.

## Why it should win

1. **Unmistakably a GPS line to a lost driver** — it opens with the
   unit's signature announcement, "You have arrived at your destination."
2. **Calm navigation register, one spoken line** — it sounds exactly
   like the cheerful voice in the car, right up to the confession.
3. **The laugh is the situation**: instead of admitting the route
   failed, the machine quietly moves the destination to wherever you
   already are — cheerful confidence covering a total loss.
4. **Punchline on first read**: "to save us both the embarrassment"
   makes the GPS a fellow culprit, not a tool.
5. **Fresh**: no recalculating gag, no signal-lost joke.

Alternatives scored in [`CANDIDATES.md`](CANDIDATES.md).

## Run

```sh
node main.ts
```

Node 22+ (stdlib only, no dependencies). Writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), validates
it first (1–200 characters, single line, not only whitespace), then
reads it back and verifies byte-identity. Two runs are byte-identical.

## License

MIT — see [LICENSE](LICENSE).
