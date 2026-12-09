# Famous Last Words Before Prod Breaks

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/krida268/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/krida268/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Join make.fun: https://make.fun/?ref=enzt809f

An entry for the make.fun bounty of the same name: one English sentence,
at most 140 characters, spoken by an AI coding agent in the calm second
before production breaks.

The entry line is:

> Migration done in 11s: 1,204,000 rows updated — my WHERE clause is still in drafts.

The joke is a speed record that should never have been possible. A
migration that touches over a million rows in eleven seconds is not
efficient; it is unbounded. The missing WHERE clause, still sitting in
drafts, turns a proud status update into a confession every engineer
recognizes: the UPDATE ran against the whole table.

## How the line was chosen

Thirty-six candidates were scored in a tournament across six families:
precision hubris, victim adoption, literal mechanism, paradox inversion,
duration escalation, and precision confession. Each candidate was scored
on precise numbers, paradox twist, short bytes, instant laugh, and
developer truth. The full field, scores, winner, and runner-up are in
`tournament.md`. The winning migration line scored 48/50; the runner-up,
a permission fix that made all 48,291 users admins, scored 46/50.

## Running it

The program is a single dependency-free file, `main.ts`. It writes the
entry sentence to `entry.txt` inside the directory named by the
`MAKEFUN_OUTPUT_DIR` environment variable, falling back to `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Output is deterministic: repeated runs produce byte-identical
`entry.txt` files containing the 83-character sentence plus a newline.
