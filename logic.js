/* Draft Duel — pure game logic (no DOM). Testable in Node.
 * Win probability model (documented in README + About tab):
 *   base 50
 *   + lane matchups: +6 if your champ counters the enemy same-role champ,
 *     -6 if the enemy counters yours, per role (5 lanes)
 *   + synergy: +2 per shared strategy tag pair inside your team, minus the
 *     same for the enemy team (capped at +10 either way)
 *   + power: (your team total power - enemy total) * 0.5
 *   + chaos: uniform random swing in [-5, +5] at simulation time only
 *   clamped to [5, 95].
 */
"use strict";

/* In Node (tests) pull the dataset in; in the browser data.js already
 * ran first and ROLES / CHAMPIONS / CHAMP_BY_ID are script-level globals.
 * NOTE: must NOT use `var ROLES = ...` here — a global `var` with the same
 * name as data.js's `const` is a SyntaxError in browsers and kills this
 * whole script. Assign onto globalThis instead (Node only). */
if (typeof module !== "undefined" && module.exports) {
  var _d = require("./data.js");
  globalThis.ROLES = _d.ROLES;
  globalThis.CHAMPIONS = _d.CHAMPIONS;
  globalThis.CHAMP_BY_ID = _d.CHAMP_BY_ID;
  globalThis.totalPower = _d.totalPower;
  globalThis.champsByRole = _d.champsByRole;
}

function synergyScore(team) {
  // Count shared tags: for each tag, pairs = n*(n-1)/2; score = 2 per pair.
  const counts = {};
  team.forEach(c => c.tags.forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
  let pairs = 0;
  Object.values(counts).forEach(n => { pairs += n * (n - 1) / 2; });
  return Math.min(pairs * 2, 10);
}

function laneDelta(playerTeam, aiTeam) {
  // Returns per-role breakdown: [{role, player, ai, delta, verdict}]
  const byRole = role => playerTeam.find(c => c.role === role);
  const byRoleAI = role => aiTeam.find(c => c.role === role);
  return ROLES.map(role => {
    const p = byRole(role), a = byRoleAI(role);
    if (!p || !a) return { role, player: p, ai: a, delta: 0, verdict: "open" };
    let delta = 0, verdict = "even";
    if (p.counters.includes(a.id)) { delta = 6; verdict = "player"; }
    else if (a.counters.includes(p.id)) { delta = -6; verdict = "ai"; }
    return { role, player: p, ai: a, delta, verdict };
  });
}

function computeWinProb(playerTeam, aiTeam) {
  const lanes = laneDelta(playerTeam, aiTeam);
  const laneSum = lanes.reduce((s, l) => s + l.delta, 0);
  const syn = synergyScore(playerTeam) - synergyScore(aiTeam);
  const powP = playerTeam.reduce((s, c) => s + totalPower(c), 0);
  const powA = aiTeam.reduce((s, c) => s + totalPower(c), 0);
  const powerDelta = (powP - powA) * 0.5;
  const raw = 50 + laneSum + syn + powerDelta;
  const prob = Math.max(5, Math.min(95, Math.round(raw)));
  return { prob, laneSum, syn, powerDelta, powP, powA, lanes,
           synP: synergyScore(playerTeam), synA: synergyScore(aiTeam) };
}

/* AI draft: the AI locks its team FIRST (before seeing the player's picks),
 * exactly like a real draft where you see the enemy team and counter-pick it.
 * It builds a solid team — power-weighted picks with a little synergy — but
 * it cannot counter-pick what it has not seen, so a thoughtful player who
 * hunts counter matchups can out-draft it. */
function aiDraft(playerTeam, rng) {
  const rand = rng || Math.random;
  void playerTeam; // deliberately unused: the AI drafts blind
  const used = new Set();
  const aiTeam = [];
  ROLES.forEach(role => {
    const candidates = CHAMPIONS.filter(c => c.role === role && !used.has(c.id));
    let best = null, bestScore = -Infinity;
    candidates.forEach(c => {
      let score = totalPower(c) * 0.3 + rand() * 4;
      aiTeam.forEach(mate => {
        score += c.tags.filter(t => mate.tags.includes(t)).length * 2;
      });
      if (score > bestScore) { bestScore = score; best = c; }
    });
    if (best) { aiTeam.push(best); used.add(best.id); }
  });
  return aiTeam;
}

function simulateMatch(playerTeam, aiTeam, rng) {
  const rand = rng || Math.random;
  const calc = computeWinProb(playerTeam, aiTeam);
  const chaos = (rand() * 10 - 5);
  const finalProb = Math.max(5, Math.min(95, calc.prob + chaos));
  const roll = rand() * 100;
  const playerWon = roll < finalProb;
  // Plausible kill scoreline: closer game when prob is near 50.
  const margin = Math.round(Math.abs(finalProb - 50) / 10) + Math.floor(rand() * 3);
  const winnerKills = 12 + margin + Math.floor(rand() * 4);
  const loserKills = Math.max(4, winnerKills - 2 - margin - Math.floor(rand() * 3));
  const kills = playerWon ? [winnerKills, loserKills] : [loserKills, winnerKills];
  const pool = (playerWon ? playerTeam : aiTeam);
  const mvp = pool.slice().sort((a, b) => totalPower(b) - totalPower(a))[0];
  return { ...calc, finalProb: Math.round(finalProb), chaos: Math.round(chaos * 10) / 10,
           roll: Math.round(roll * 10) / 10, playerWon, kills, mvp };
}

/* Quiz helpers */
function shuffle(arr, rng) {
  const rand = rng || Math.random;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function quizRound(rng) {
  const rand = rng || Math.random;
  const answer = CHAMPIONS[Math.floor(rand() * CHAMPIONS.length)];
  const distractors = shuffle(CHAMPIONS.filter(c => c.id !== answer.id), rand).slice(0, 3);
  const options = shuffle([answer, ...distractors], rand);
  const hints = [
    `Role: ${answer.role} · Class: ${answer.cls}`,
    `Riddle: “${answer.hint}”`,
    `Stats — Damage ${answer.power.dmg}/10 · Control ${answer.power.cc}/10 · Mobility ${answer.power.mob}/10 · Durability ${answer.power.dur}/10 · Tags: ${answer.tags.join(", ")}`,
  ];
  return { answer, options, hints };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { synergyScore, laneDelta, computeWinProb, aiDraft, simulateMatch, shuffle, quizRound };
}
