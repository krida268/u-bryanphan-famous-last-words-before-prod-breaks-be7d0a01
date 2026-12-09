# Tournament — Famous Last Words Before Prod Breaks

Gate: one English sentence, 1–140 characters, spoken by an AI coding agent
moments before production breaks. Judges imagined: a veteran staff engineer
and a tech comedy editor. Winning traits: instant laugh, painful developer
truth, originality (no stock "works on my machine"), and compression.

Scoring per candidate, each 0–10, total /50:
P = precise number, T = paradox twist, B = short bytes,
L = instant laugh, D = developer truth.

## Family 1 — Precision hubris

| # | Candidate | P | T | B | L | D | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| 1.1 | All 47 changed files pass locally — prod differs in only 3 env vars I have not listed. | 8 | 7 | 7 | 7 | 9 | 38 |
| 1.2 | Tests are green across 2,314 cases — the 1 case named production was skipped for speed. | 9 | 8 | 7 | 8 | 9 | 41 |
| 1.3 | Coverage hit 100% after I excluded the 6 files that talk to payments. | 8 | 8 | 9 | 8 | 8 | 41 |
| 1.4 | Latency dropped 98% in staging — staging has 0 users, but the graph is beautiful. | 8 | 8 | 8 | 8 | 8 | 40 |
| 1.5 | I reviewed all 1,882 lines twice — the deploy script was line 1,883. | 9 | 8 | 9 | 8 | 7 | 41 |
| 1.6 | Zero errors in 10,000 simulated checkouts — real cards were the only untested input. | 9 | 7 | 7 | 7 | 9 | 39 |

## Family 2 — Victim adoption

| # | Candidate | P | T | B | L | D | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| 2.1 | Friday 4:59pm deploys are our ritual now — the pager has already accepted its role. | 7 | 7 | 8 | 8 | 9 | 39 |
| 2.2 | Deployed the Friday 4:59pm hotfix early — the rollback window closed 2 minutes ago, so this is the stable release now. | 8 | 9 | 4 | 8 | 9 | 38 |
| 2.3 | Support loves surprise releases: 312 tickets in an hour means engagement is up 4,000%. | 8 | 8 | 8 | 8 | 7 | 39 |
| 2.4 | The on-call rota is now a lottery — whoever deploys at 17:00 wins the weekend. | 6 | 7 | 9 | 8 | 8 | 38 |
| 2.5 | Users asked for stability, so I shipped at midnight and let the night shift adopt it. | 4 | 7 | 8 | 7 | 8 | 34 |
| 2.6 | Every team agreed the launch was brave — none of them were on call for the next 72 hours. | 7 | 8 | 7 | 8 | 9 | 39 |

## Family 3 — Literal mechanism

| # | Candidate | P | T | B | L | D | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| 3.1 | Migration done in 11s: 1,204,000 rows updated — my WHERE clause is still in drafts. | 10 | 10 | 9 | 9 | 10 | 48 |
| 3.2 | Migration finished in 11 seconds — 1,204,000 rows updated; the WHERE clause is still in my drafts. | 10 | 9 | 7 | 9 | 10 | 45 |
| 3.3 | Set the cache TTL to forever — homepage loads in 3ms, and 4,812 price updates since March are safely ignored. | 9 | 9 | 6 | 8 | 9 | 41 |
| 3.4 | The feature flag is fully rolled out: 100% of users now get the version with no off switch. | 8 | 9 | 7 | 8 | 9 | 41 |
| 3.5 | I removed the queue bottleneck — 90,000 jobs now hit the database at exactly the same millisecond. | 9 | 8 | 6 | 8 | 9 | 40 |
| 3.6 | The CDN purge worked: every region now serves the same 404 in under 40ms. | 8 | 8 | 9 | 8 | 8 | 41 |

## Family 4 — Paradox inversion

| # | Candidate | P | T | B | L | D | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| 4.1 | Fixed the permission errors: all 48,291 users are admins now — error rate down 100%. | 9 | 9 | 9 | 10 | 9 | 46 |
| 4.2 | I made rollback instant: one flag flips prod to yesterday's backup — which I deleted to save $0.03. | 8 | 10 | 7 | 9 | 8 | 42 |
| 4.3 | Rollback is safer than the bug: it restores the version that deletes invoices twice as fast. | 6 | 9 | 8 | 8 | 8 | 39 |
| 4.4 | I disabled the alarm that kept firing — uptime reporting improved 100% immediately. | 7 | 9 | 8 | 8 | 8 | 40 |
| 4.5 | The backup restore is tested monthly — it restores an empty database perfectly every time. | 6 | 9 | 7 | 8 | 9 | 39 |
| 4.6 | To stop duplicate charges, checkout now charges once per retry and retries forever. | 5 | 9 | 9 | 8 | 8 | 39 |

## Family 5 — Duration escalation

| # | Candidate | P | T | B | L | D | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| 5.1 | Two primaries accepted writes for 37 minutes — I kept both and named the loser eventual consistency. | 9 | 8 | 7 | 7 | 10 | 41 |
| 5.2 | The lock held for 6 hours — by then 18,442 orders had politely queued into one timestamp. | 9 | 7 | 7 | 7 | 8 | 38 |
| 5.3 | Failover took 9 seconds, then failed back 214 times before lunch. | 8 | 8 | 9 | 8 | 8 | 41 |
| 5.4 | The deploy froze at 99% for 3 days — so I shipped the remaining 1% as a hotfix. | 8 | 8 | 8 | 8 | 7 | 39 |
| 5.5 | For 26 minutes every login succeeded — including the 11,309 that should not have. | 9 | 9 | 8 | 8 | 9 | 43 |
| 5.6 | The cron job ran every second for 2 days — it sent the weekly report 172,800 times. | 9 | 8 | 8 | 8 | 8 | 41 |

## Family 6 — Precision confession

| # | Candidate | P | T | B | L | D | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| 6.1 | One config line fixed sync: 1,204 customers now share a file called Conflict Copy (1,204). | 9 | 8 | 8 | 8 | 8 | 41 |
| 6.2 | I changed one character in the regex — it now matches 8,431,000 emails and the word banana. | 9 | 7 | 7 | 8 | 7 | 38 |
| 6.3 | The timezone fix was one line: invoices now arrive 5 hours before customers order. | 8 | 9 | 8 | 8 | 8 | 41 |
| 6.4 | I set retries to 3 per service across 9 services — one click now makes 19,683 attempts. | 10 | 8 | 8 | 8 | 9 | 43 |
| 6.5 | One index dropped write time to 2ms — reads now scan 41,000,000 rows to find a username. | 9 | 8 | 7 | 7 | 9 | 40 |
| 6.6 | I renamed one column for clarity — 217 reports now call revenue by its old name, null. | 8 | 8 | 8 | 8 | 9 | 41 |

## Result

Winner (48/50, candidate 3.1, literal mechanism):
"Migration done in 11s: 1,204,000 rows updated — my WHERE clause is still in drafts."
83 characters. The suspicious 11-second speed and the exact 1,204,000 rows
set up the confession: an UPDATE with no WHERE clause, still sitting in
drafts. It beats the longer original phrasing (3.2, 45/50) on compression
while keeping the same mechanism and dread.

Runner-up (46/50, candidate 4.1, paradox inversion):
"Fixed the permission errors: all 48,291 users are admins now — error rate down 100%."
84 characters. The funniest single beat in the field, but the permission
fix is a broader joke; the migration line is the more specific, more
staff-engineer-true catastrophe, so it wins on precision and truth.

Third place (45/50): candidate 3.2, the uncompressed migration phrasing.
