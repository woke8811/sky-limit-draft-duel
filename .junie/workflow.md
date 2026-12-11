# Junie workflow — how this project was built with the JetBrains AI coding agent

This folder is supporting evidence for the hackathon submission (the rules encourage
committing `.junie/`). It records the agent tasks used to build Draft Duel. To
reproduce or extend the project, open this folder in WebStorm, enable Junie, and
give it the tasks below in order.

## Task 1 — Research (no code)

> Read the official rules at https://cloud9.devpost.com/ and the GRID data
> situation (Riot Games Open Access powered by GRID: free self-serve API key,
> non-commercial, 5-minute live delay). Report: which category fits a LoL draft
> mini-game, whether GRID data is required or optional, and any rule about using
> Riot game content.

**Outcome:** Category 3 (Event Mini Game); GRID optional; games inspired by a Riot
title must use original names/artwork/assets. That finding forced the roster to be
24 original champions instead of real LoL champions.

## Task 2 — Build the game

> Build a static web app (index.html + styles.css + data.js + logic.js + app.js,
> no build step, no dependencies, runs by opening index.html):
> - 24 original champions across 5 roles with stats, counters, synergy tags, riddles.
> - Draft mode: AI locks its team first; player drafts one champion per role;
>   show win probability before simulating; simulate from lane matchups, synergy,
>   power and a chaos swing; show scoreline, MVP and a lane breakdown.
> - Quiz mode: 10 rounds, 3 progressive hints, 100/70/40 points.
> - Codex mode: browse all champions, click to draft.
> - Persist W/L/streak/quiz-best in localStorage. No secrets, no network calls.

## Task 3 — Test and balance

> Syntax-check all JS with `node --check`. Write Node assertions for dataset
> integrity (24 champions, role counts 5/5/5/4/5, no self-counters, all counter
> references valid) and for the logic (AI drafts 5 unique champions, mirror match
> ≈ 50%, simulation win rate tracks displayed probability). Then run a balance
> simulation over 300 random drafts and report average win probability.

**Outcome:** the test caught a real design bug — the first AI drafted *after*
seeing the player's team and countered every lane, so average win probability was
15–31%. Fix: the AI locks its team first and the player counter-picks. Re-test:
random drafts 49.2% average / 50% simulated win rate; smart counter-picking 77.8%.

## Task 4 — Documentation

> Write README.md (JetBrains tools used, GRID situation, how to run, tests),
> AI_SHOWCASE.md (bonus-prize workflow story), DEMO_SCRIPT.md (≤3-min video shot
> list), SUBMISSION_CHECKLIST.md (exact user steps to submit on Devpost), and an
> MIT LICENSE. Do not submit anything on Devpost; do not create any accounts.

## Notes for the human

- A JetBrains account is required to run Junie/WebStorm yourself; registering for
  the hackathon emails you free trial codes within 5 business days.
- Never paste API keys or secrets into Junie prompts or the repo. This project
  needs none.
