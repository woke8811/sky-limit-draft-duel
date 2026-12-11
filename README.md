# Draft Duel — a League of Legends-inspired draft mini-game

**Entry for the [Cloud9 x JetBrains: Sky's The Limit Hackathon 2026](https://cloud9.devpost.com/)
— Category 3: Event Mini Game.** A fan mini-game playable at a Cloud9 booth or event:
draft a 5-champion team against the AI, watch the simulated match, and test your
champion knowledge in the quiz.

- **Live demo:** open `index.html` — no build step, no server, no keys, works offline.
  (Or serve it: `python3 -m http.server` in this folder, then open `http://localhost:8000`.)
- **Deadline:** January 12, 2027, 11:00 AM PT (January 13, 2027, 03:00 CST).
- **Prizes (Category 3):** $6,000 + GDC trip for the winner, $2,000 for the runner-up,
  plus a $1,000 bonus prize for the best AI-powered workflow story.

## What it is

Two modes, one page:

1. **⚔️ Draft Duel** — The AI locks its 5-champion team first. You draft one champion
   per role (Top / Jungle / Mid / ADC / Support), hunting for counter-picks — cards that
   counter the enemy in their lane are flagged ⚔️. Your **win probability is shown before
   you simulate**, so drafting well matters. The simulation scores the match from:
   - **Lane matchups** (±6 pts per lane when your pick counters the enemy's, or vice versa)
   - **Team synergy** (+2 pts per shared strategy tag: dive, poke, teamfight, split-push,
     pick, siege, protect, engage, disengage)
   - **Raw power** (damage / control / mobility / durability totals)
   - **Chaos** (±5 pts — even a perfect draft can throw, like a real game)
   
   After the match you get a kill scoreline, an MVP, and a lane-by-lane breakdown.
   Session wins/losses/streak persist in `localStorage`.
2. **❓ Champion Quiz** — 10 rounds of "guess the champion": up to 3 hints per round
   (role & class → riddle → stat profile). Answer early for more points (100 / 70 / 40).
3. **📖 Champion Codex** — all 24 champions with stats, counters, and synergy tags; click
   any card to draft it straight into your team.

## Original characters — no Riot assets

Per the hackathon rules, games inspired by a Riot title must use **original names,
artwork, assets and presentation rather than recreating Riot content**. Every champion
in Draft Duel is an original character (name, title, riddle, stats; art is emoji + CSS).
The draft mechanics are inspired by League of Legends, but **no Riot champion names,
art, lore or assets are used**. League of Legends is a trademark of Riot Games, Inc.

## JetBrains tools used

| Tool | What it did |
|---|---|
| **Junie** (JetBrains AI coding agent) | Drove the build: planned the game modes, generated the champion dataset and the simulation model, wrote the UI code, and ran the balance tests (see `AI_SHOWCASE.md` and `.junie/workflow.md`). |
| **WebStorm** (JetBrains IDE) | The IDE the project was developed in — JavaScript editing, live preview, and Junie integration. |

To reproduce the JetBrains workflow yourself: open this folder in WebStorm, enable Junie,
and ask it to run the tasks in `.junie/workflow.md`. A JetBrains account is required for
Junie/WebStorm — **that is a user step** (registering for the hackathon emails you free
trial codes for the All Products Pack + AI Ultimate within 5 business days).
Committing the `.junie/` folder is encouraged by the hackathon as supporting evidence.

## GRID data — situation

**Not a blocker.** GRID data is **optional for every category** in this hackathon, and
Category 3 explicitly allows any data.

- Riot Games Open Access (powered by GRID), launched November 2026, is a **free,
  self-serve** programme: create an account on GRID's portal, generate your own API key,
  and use the Central Data Feed and Series State API (including Loopfeed) for LoL and
  VALORANT esports data. Live series data arrives with a 5-minute delay; use must be
  non-commercial. No payment, no approval queue — just a signup.
- Draft Duel therefore ships with a **static, hand-tuned champion dataset** so the game
  runs fully offline at a booth with no network dependency and no API key in the code
  (no secrets are stored anywhere in this repo).
- **Future integration (documented, not yet built):** with a free Open Access API key,
  the static counter/win-rate table in `data.js` could be replaced by real pro-play
  pick/ban and matchup rates from the Series State API. That step needs a user-created
  GRID account + API key, so it is intentionally left out of this submission — see
  `SUBMISSION_CHECKLIST.md`.

Sources: [LoL Esports — build with official data](https://lolesports.com/en-US/news/build-with-official-league-of-legends-esports-data),
[Inven Global — Riot/GRID open data for free](https://www.invenglobal.com/articles/28744/riot-games-and-grid-open-official-lol-and-valorant-esports-data-to-the-community-for-free).

## How to run

```
# Option A — just open it
open index.html            # double-click works; no server needed

# Option B — local server
python3 -m http.server 8000
# then open http://localhost:8000
```

No dependencies, no build, no environment variables. Works in any modern browser.

## Project structure

```
index.html                  — page shell: Draft / Quiz / Codex / About tabs
styles.css                  — dark esports theme (no external assets)
data.js                     — 24 original champions: roles, stats, counters, tags, riddles
logic.js                    — pure game logic: win probability, blind AI draft,
                              match simulation, quiz rounds (Node-testable)
app.js                      — DOM glue: rendering, events, localStorage record
.junie/workflow.md           — the Junie agent workflow used to build this
AI_SHOWCASE.md              — bonus-prize write-up: how AI accelerated the build
DEMO_SCRIPT.md              — shot list for the ≤3-minute demo video
SUBMISSION_CHECKLIST.md     — exactly what the user must do to submit
LICENSE                     — MIT
```

## Tests

```bash
node --check data.js logic.js app.js   # syntax
node -e '...'                          # see SUBMISSION_CHECKLIST.md / test notes below
```

Logic tests (run during development, all passing): dataset integrity (24 champions,
5/5/5/4/5 per role, no self-counters, all counter references valid), AI drafts 5 unique
champions one per role, mirror match ≈ 50%, simulation win rate tracks the displayed
probability, quiz rounds always contain the answer among 4 options. Balance check over
300 random drafts: average win probability 49.2%, simulated win rate 50%; a player who
counter-picks every lane averages 77.8% — drafting skill pays.

## License

MIT — see `LICENSE`.
