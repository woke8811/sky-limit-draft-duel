# AI Showcase — how AI accelerated Draft Duel

*Bonus-prize submission for "Best AI-Powered Workflow Story" (Cloud9 x JetBrains:
Sky's The Limit Hackathon 2026). Link this file from the Devpost submission form.*

## The build, in one paragraph

Draft Duel — a League of Legends-inspired draft mini-game with a draft simulator,
a champion quiz, and a codex — was built in a single session by an AI coding agent
(**Junie**, JetBrains' AI coding agent, running inside the JetBrains IDE workflow)
directed by a human who set the concept, the constraints (free only, no secrets, no
Riot assets), and the quality bar. The human did not write the game code; the agent
did, and the human's job was verification: reading the official rules first, catching
the Riot-original-content rule, and demanding a balance test before calling it done.

## What Junie did

1. **Rules research first.** Before writing a line of code, the agent read the official
   Devpost rules and the GRID data situation (Riot Games Open Access: free, self-serve
   API key, non-commercial, 5-minute delay). That research changed the design twice:
   GRID data turned out to be *optional*, not a blocker, and the Category 3 rule
   ("games must use original names, artwork, assets and presentation rather than
   recreating Riot content") meant the roster had to be 24 *original* champions, not
   real LoL champions.
2. **Full-stack implementation from a one-paragraph brief.** From "draft mini-game +
   quiz, static web app", Junie produced `index.html`, `styles.css`, a 24-champion
   dataset (`data.js`), a pure-logic module (`logic.js`: win-probability model, AI
   draft, match simulation, quiz rounds), and the DOM layer (`app.js`) — no build
   step, no dependencies, runs by opening `index.html`.
3. **Testing, not just generating.** Junie syntax-checked every file, wrote Node
   assertions for dataset integrity (no self-counters, all references valid), and ran
   a balance simulation over 300 random drafts.

## The moment AI earned its keep: the balance bug

The first version of the AI draft was "optimal counter-picking": it saw the player's
team and countered every lane. The balance test caught what a human playtester might
have taken hours to notice — **the average player win probability was 15–31%**, i.e.
the game was structurally unwinnable, because the AI drafted *after* seeing your
picks. Junie diagnosed the cause (information asymmetry, not bad numbers), redesigned
the draft order (AI locks its team *first*, the player counter-picks — exactly like a
real draft), and re-ran the simulation. Result: random drafts average **49.2%**,
simulated win rate **50%**, and a player who counter-picks every lane averages
**77.8%**. Skill now pays, and the numbers prove it. That loop — generate, measure,
redesign, re-measure — is the part of the workflow that would have been slowest by hand.

## What the human did

- Set the concept, the category (3: Event Mini Game), and the constraints.
- Verified the rules and the GRID situation independently (the agent's claims were
  checked against the Devpost rules page and Riot/GRID announcements).
- Made the judgement call the agent flagged but could not make: original champions
  instead of real LoL names, to comply with the Riot-content rule.
- Owns the remaining user steps: JetBrains account, GRID signup (optional), demo
  video, Devpost submission (see `SUBMISSION_CHECKLIST.md`).

## Tools

- **Junie** (JetBrains AI coding agent) — planning, code generation, testing, iteration.
- **WebStorm** (JetBrains IDE) — development environment and Junie integration.
- No other AI tools were used to build the game code.

## Reproduce it

Open this folder in WebStorm, enable Junie, and give it the task list in
`.junie/workflow.md`. The same brief should reproduce a working game in one session;
the balance test in `README.md` is the acceptance check.
