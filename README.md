# Guillotine Watch — Andrew's Acquaintances

A weekly tracker for the 2026 season of **Andrew's Acquaintances**, a 19-team
guillotine league on Sleeper. Each week the lowest scorer is eliminated;
this page charts every team's points and how close each one sat to that
cutoff.

Open `index.html` in a browser, or enable GitHub Pages for this repo
(Settings → Pages → deploy from the `main` branch, root folder) to host it
at `https://ajcachiaras.github.io/andrews-acquaintances-tracker/`.

## Updating it each week

This runs itself. A Windows scheduled task, **Guillotine Watch weekly update**,
runs `update.ps1`, which pulls the finished week from Sleeper, rewrites
`data.js`, commits and pushes. Logs land in `logs/update-YYYY-MM-DD.log` (last
20 kept).

It fires **Tuesday at 9:00 AM Pacific**, the morning after Monday Night
Football, and again **Wednesday at 9:00 AM** as a backstop. The second run is a
no-op whenever the first one worked. It exists because the script won't record a
week until Sleeper's own week counter has rolled past it; if that rollover ever
lands after 9 AM Tuesday, Tuesday's run aborts without touching the data and
Wednesday's picks it up, instead of the site sitting stale for a week.

To run it by hand:

```powershell
powershell -ExecutionPolicy Bypass -File .\update.ps1
```

Add `-DryRun` to see what a pull would change without touching anything, or
`-NoPush` to commit locally only.

### How the pull works

`update_tracker.py` reads Sleeper's public API — no auth, no packages, standard
library only — and is **append-only**. A week is recorded once, the first run
after it finishes, and then frozen. Later runs add new weeks and never rewrite
old ones.

That is deliberate, and it was learned the hard way. **A finished week is not
immutable upstream.** This league adds a starting slot every week or two as
teams are eliminated — 8 starters in weeks 1–2, 9 in weeks 3–5, 10 from week 6 —
and when the roster settings change, Sleeper reshapes *past* weeks'
`starters` arrays to the new layout and recomputes those weeks' points from
them. Real starters get pushed onto the bench and their points vanish from the
total.

It happened twice before it was caught. Week 3 quietly lost points for six teams
on 6 October. Week 5 lost points for all fifteen on 14 October — one team dropped
19.65 because its starting TE was reclassified as a bench player — and that
**changed which team the guillotine took**, from Jaxson Dart's ReachAround to
Naber's Brown Goat. The original rebuild-from-scratch design overwrote the
correct history with the corrupted version, on both occasions, automatically.

Each week it takes the lowest score among teams still alive and records that
team as cut — unless the week is listed in `CUTS_PER_WEEK` at the top of the
script, which says how many the guillotine takes. Week 8 is `2`. Add a week
there when the league doubles up, and add a matching line to `notes` in
`data.js` so the page explains itself.

In a multi-cut week the **cutoff is the highest score that still got cut**, not
the week's lowest — that is the line the survivors actually had to clear. In
week 8 that makes it 106.10 rather than 95.81, and Baker's Wife's Husband
survived by 0.36 rather than appearing to be 10.65 clear.

Every run also reconciles the recorded cuts against Sleeper's rosters endpoint,
where a cut team ends up with zero players. Unlike the matchup rows — which by
week 6 were still listing rosters for four already-eliminated teams — that has
held every time, and it is what identified week 8's second cut: nine empty
rosters against eight recorded eliminations. A mismatch either way is logged. It can't read elimination off Sleeper directly, and that signal has
only got worse: by week 6 Sleeper was reporting rosters for four teams that had
already been eliminated. The authoritative check is the rosters endpoint — a cut
team ends up with zero players — and that is what confirmed the week 5 repair.

Projections come from Sleeper's weekly projection endpoint and are scored with
**this league's** settings rather than taken as a generic half-PPR number —
0.5 PPR, 4-point passing TDs and the 0.25 TE reception bonus all change what a
player was "expected" to do here. That scoring function was checked by running
it over Sleeper's *actual* stats for a finished week: it reproduced all 156 of
that week's real player scores to the cent. Past weeks' projections never
change, so they're cached in `.cache/` permanently.

The two data scripts are loaded with a `?v=<date>` stamp that `update_tracker.py`
rewrites whenever the data changes. Without it a browser can pair a fresh
`index.html` with a cached `data.js` or `lineups.js` — which is not theoretical,
it happened during development, and the mismatched shapes silently dropped every
projection from the page.

`generated` in `data.js` is the date the data last **changed**, not the last
time it was checked — the logs are the record of runs. It's compared out before
deciding whether anything moved, because it holds today's date, so leaving it in
meant every run on a new day looked like a change and committed one.

Three guards keep a bad run from destroying good data:

- **Recorded weeks are never overwritten.** Every run still re-reads them and
  compares, but only to *report*: any divergence is written to `drift.log`,
  which is committed, so it turns up in a diff instead of in a log file nobody
  opens. That is how the first corruption went unnoticed for a fortnight.
- A week is only accepted once Sleeper has moved past it, so an in-progress
  Sunday is never recorded as final.
- Eliminations already on file are inputs, not outputs. Who was alive in week 6
  follows from the recorded cuts, so a mutated old score can't retroactively
  resurrect or eliminate anybody.

`--rebuild` discards every recorded week and re-reads them all. It exists for
deliberate corrections and is **destructive** — on this league it will currently
reintroduce the week 3 and week 5 corruption.

Team names in `data.js` are preserved verbatim; they're hand-curated and differ
from Sleeper's own strings.

`lineups.js` is written alongside it, holding every team's starters and bench
per week. It needs player *names*, which come from Sleeper's full player
dictionary — about 14 MB, and their docs ask callers to pull it at most once a
day. So it's cached in `.cache/` (gitignored, 24h) and only fetched when there's
actually a new week to write. If that fetch fails the run still keeps the
scores, which are the point; the page falls back to "lineup detail isn't
available" and everything else works.

To edit a week by hand anyway, change `data.js` — the page recomputes each
week's cutoff, every team's margin above it, and the chart and board from it.

## What's shown

- **Points by week** — a line for every team, with the dashed red line
  tracing the elimination cutoff week to week. Each point is colored by how
  far that score sat above the cutoff that week, from crimson (right at it)
  to gold (comfortably clear). Hover a line or point for detail.
- **The team picker** — a row of chips above the chart. Tap one and that team's
  line is emphasised while the rest recede (they fade rather than vanish, since
  the point is reading one line against the pack). Tap it again or hit **All
  teams** to clear. This is what hovering does on a desktop; the chips are how
  you do it with a thumb. Eliminated teams are struck through. Hovering still
  works and temporarily overrides the pick, falling back to it rather than
  clearing it.
- **The board** — teams ranked low to high for whichever week you select,
  with each team's margin above that week's cutoff.
- **Week notes** — a banner above the board, and inside the lineup sheet, for
  weeks that didn't follow the usual rule. Week 8 was a **double elimination**:
  the league cut the bottom two. Without the note that week reads as a bug —
  Tom Brady's Ladies went out on 106.10 while the week's low was 95.81.
- **Lineups** — click any team, on the board or on the chart, for that week's
  starting lineup with each player's points, the bench behind it, and how many
  points were left there. Close with the ×, Escape, or a click outside.
- **Over/under expectation** — each player's score is coloured against his
  projection for that week: green if he beat it, red if he missed it, through a
  neutral middle. A 10-point swing is full saturation, so one 40-point week
  doesn't flatten everything else. The projection and the signed difference are
  printed next to the score, so the colour is never the only thing carrying it.

Current through week 13.

| Week | Eliminated | Low score |
|---|---|---|
| 11 | John Elway's Caddy | 100.71 |
| 12 | Aqib Talib's Starboard | 137.58 |
| 13 | McNabb's Camp Crush | 151.53 |

<!-- This section and data.js are rewritten by update_tracker.py; edit that script, not these lines. -->
