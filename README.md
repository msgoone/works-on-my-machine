# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/msgoone/works-on-my-machine/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/msgoone/works-on-my-machine/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

A program that writes exactly one plain-text line — the excuse after
"it works on my machine" — to `/output/entry.txt`.

## The line

> It works on my machine because 2 years ago I put PLEASE_WORK=1 in my local .env, never committed it, and production has been failing without my magic spell.

156 characters, one sentence, inside the 1-200 character gate.

## Why it works

- **One cursed config.** `PLEASE_WORK=1` is a concrete, named detail —
  the kind of desperate local env var every developer recognizes and
  nobody admits to in a standup.
- **A confession, not a shrug.** The speaker is the culprit: they set
  the variable 2 years ago and never committed it, so the failure is
  entirely their own undocumented magic.
- **A punchline with stakes.** Production has not just failed to
  reproduce the setup — it has been "failing without my magic spell,"
  which turns a config omission into a superstition the whole deploy
  secretly depended on.
- **Specific numbers.** 2 years, one variable, one value (`=1`) —
  nothing generic, nothing that could describe any other machine.

## Run

```sh
node main.ts            # writes /output/entry.txt
```

Set `OUTPUT_PATH` to override the destination for local testing.
Requires Node 22. No dependencies, no network, deterministic output:
every run writes the identical line. A built-in guard throws if the
line is ever edited outside the 1-200 character gate.

## License

MIT — see `LICENSE`.
