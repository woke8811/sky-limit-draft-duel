# Submission checklist — what the USER must do

The code is done and published. Nothing below can be done by the agent — each step
needs the user's own accounts, voice, or click on Devpost. **Deadline: January 12,
2027, 11:00 AM PT = January 13, 2027, 03:00 CST.** Submit early; do not leave it to
the last day.

## 1. Register for the hackathon (5 min)

- [ ] Go to https://cloud9.devpost.com/ and click **Join Hackathon** (free Devpost
      account, or log in). This also triggers the free JetBrains trial codes by email
      (All Products Pack + AI Ultimate, within 5 business days, while supplies last).
- [ ] Join the Cloud9 Discord linked on the Devpost page for office hours/help (optional).

## 2. JetBrains — confirm the tool story (15–30 min, recommended)

The README already documents Junie + WebStorm as the JetBrains tools used. To make
that evidence real rather than just claimed:

- [ ] Install WebStorm (or any JetBrains IDE) and sign in with a JetBrains account
      (free account; trial codes from step 1 unlock the paid tools).
- [ ] Open this repo folder in WebStorm, enable Junie, and run at least one task
      from `.junie/workflow.md` (e.g. "add a rematch counter") so a genuine
      `.junie/` session exists, then commit the resulting `.junie/` folder.
      (Committing `.idea` / `.junie` / `.air` folders is encouraged by the rules.)
- [ ] Optional: claim the free JetBrains trial codes from the registration email.

## 3. GRID data — optional, no action needed to submit

- [ ] Nothing required: GRID data is optional for Category 3 and the game runs on its
      built-in static dataset. **Do not** put any API key in the repo.
- [ ] Only if you want the future live-data version: sign up for the free Riot Games
      Open Access programme (GRID portal), generate an API key, and keep the key
      private — it must never be committed. Not needed for this submission.

## 4. Working demo link (10 min)

Judges need a link to a working demo for a website project. Easiest free options:

- [ ] **GitHub Pages (recommended):** repo Settings → Pages → deploy from `main`
      branch, root folder. The game is static, so it works immediately. Copy the
      `https://woke8811.github.io/sky-limit-draft-duel/` URL for the form.
- [ ] Alternative: Netlify Drop / Vercel — drag the folder in, no account payment.
- [ ] Verify the deployed link loads and the draft + quiz both work.

## 5. Demo video (30–60 min)

- [ ] Follow `DEMO_SCRIPT.md` (shot list, ~2:30). Record the game working, with
      voiceover. No copyrighted music, no Riot footage.
- [ ] Upload to YouTube as **Public**, ≤ 3 minutes. Copy the URL.

## 6. Submit on Devpost (15 min)

- [ ] On https://cloud9.devpost.com/, click **Enter a Submission** and fill in:
  - **Category:** Category 3 (Event Mini Game).
  - **Code repository:** https://github.com/woke8811/sky-limit-draft-duel
  - **Working demo:** your GitHub Pages URL from step 4.
  - **Demo video:** your public YouTube URL from step 5.
  - **Text description:** what it is + which JetBrains tools were used and what each
    did (copy from `README.md` — Junie drove the build; WebStorm was the IDE).
  - **Methodology write-up:** how the draft simulator scores lane matchups, synergy,
    power and chaos (see `README.md` / About tab).
  - **Bonus prize (optional):** link to `AI_SHOWCASE.md` in the repo
    (https://github.com/woke8811/sky-limit-draft-duel/blob/main/AI_SHOWCASE.md).
- [ ] Double-check the repo is **public** and has the MIT `LICENSE` at the root.
- [ ] Submit before **Jan 12, 2027, 11:00 AM PT**. Judging is Jan 27–Feb 3, 2027;
      winners announced on or around Feb 8, 2027.

## 7. After submitting

- [ ] Keep the demo link and repo public and unchanged until judging ends (Feb 3, 2027).
- [ ] If you win a category: prize includes a GDC ticket + trip — the sponsor arranges
      travel, so watch the email on your Devpost account.

## Facts to quote on the form (verified Dec 11, 2026)

- Free entry; no purchase necessary. Mainland China is **not** on the excluded list
  (excluded: Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea, other
  comprehensively US-sanctioned places).
- $25,000 cash pool: 3 × $6,000 category winners (+ GDC trip), 3 × $2,000 runners-up,
  $1,000 best AI workflow story.
- ~2,922 registrants at time of building (competitive — the demo video matters).
