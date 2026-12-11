/* Draft Duel — UI glue (browser only). Pure logic lives in logic.js. */
"use strict";

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

/* ---------- state ---------- */
const state = {
  playerTeam: [],          // champion objects, one per role
  aiTeam: [],
  poolFilter: "All",
  codexFilter: "All",
  quiz: null,              // {round, score, order, current, hintsShown}
};

const store = {
  load() {
    try { return JSON.parse(localStorage.getItem("draft-duel") || "{}"); } catch (e) { return {}; }
  },
  save(d) {
    try { localStorage.setItem("draft-duel", JSON.stringify(d)); } catch (e) { /* file:// may block */ }
  },
};
const record = Object.assign({ wins: 0, losses: 0, streak: 0, bestStreak: 0, quizBest: 0 }, store.load());

function saveRecord() {
  store.save(record);
  $("#sb-wins").textContent = record.wins;
  $("#sb-losses").textContent = record.losses;
  $("#sb-streak").textContent = record.bestStreak;
  $("#sb-quiz").textContent = record.quizBest;
}

/* ---------- tabs ---------- */
$$(".tab").forEach(btn => btn.addEventListener("click", () => {
  $$(".tab").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  $$(".panel").forEach(p => p.classList.remove("active"));
  $("#tab-" + btn.dataset.tab).classList.add("active");
}));

/* ---------- shared card renderer ---------- */
function champCard(c, opts) {
  opts = opts || {};
  const picked = state.playerTeam.some(p => p.id === c.id);
  const inAi = state.aiTeam.some(a => a.id === c.id);
  const aiSameRole = state.aiTeam.find(a => a.role === c.role);
  const countersEnemy = aiSameRole && c.counters.includes(aiSameRole.id) && !picked;
  const el = document.createElement("article");
  el.className = "card" + (picked ? " picked" : "") + (inAi ? " taken" : "");
  el.style.setProperty("--champ", c.color);
  el.innerHTML =
    `<div class="card-emoji" aria-hidden="true">${c.emoji}</div>
     <div class="card-name">${c.name}</div>
     <div class="card-title">${c.title}</div>
     <div class="card-meta"><span class="role-badge">${c.role}</span><span>${c.cls}</span></div>
     <div class="bars">${["dmg", "cc", "mob", "dur"].map(k =>
       `<div class="bar-row"><span>${{ dmg: "DMG", cc: "CTL", mob: "MOB", dur: "DUR" }[k]}</span>
        <div class="bar"><i style="width:${c.power[k] * 10}%"></i></div></div>`).join("")}</div>
     <div class="card-tags">${c.tags.map(t => `<span>#${t}</span>`).join(" ")}</div>
     ${picked ? `<div class="card-flag">✓ In your team</div>` : ""}
     ${inAi && !picked ? `<div class="card-flag ai">AI picked</div>` : ""}
     ${countersEnemy ? `<div class="card-flag">⚔️ Counters enemy ${aiSameRole.name}</div>` : ""}`;
  if (opts.onClick) el.addEventListener("click", () => opts.onClick(c));
  return el;
}

function statBars(c) {
  return ["dmg", "cc", "mob", "dur"].map(k =>
    `<div class="bar-row"><span>${{ dmg: "Damage", cc: "Control", mob: "Mobility", dur: "Durability" }[k]}</span>
     <div class="bar"><i style="width:${c.power[k] * 10}%"></i></div><b>${c.power[k]}</b></div>`).join("");
}

/* ---------- draft mode ---------- */
function renderSlots() {
  const mk = (team, who) => ROLES.map(role => {
    const pick = team.find(c => c.role === role);
    return pick
      ? `<div class="slot filled" style="--champ:${pick.color}">
           <span class="slot-emoji">${pick.emoji}</span>
           <span class="slot-name">${pick.name}</span>
           <span class="slot-role">${role} · ${pick.cls}</span>
           ${who === "player" ? `<button class="slot-x" data-id="${pick.id}" aria-label="Remove ${pick.name}">✕</button>` : ""}
         </div>`
      : `<div class="slot empty"><span>${role}</span><small>empty</small></div>`;
  }).join("");
  $("#player-slots").innerHTML = mk(state.playerTeam, "player");
  $("#ai-slots").innerHTML = mk(state.aiTeam, "ai");
  $$("#player-slots .slot-x").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    state.playerTeam = state.playerTeam.filter(c => c.id !== b.dataset.id);
    $("#result").hidden = true;
    renderDraft();
  }));
  const pp = state.playerTeam.reduce((s, c) => s + totalPower(c), 0);
  const pa = state.aiTeam.reduce((s, c) => s + totalPower(c), 0);
  $("#player-power").textContent = state.playerTeam.length ? `· Power ${pp}` : "";
  $("#ai-power").textContent = state.aiTeam.length ? `· Power ${pa}` : "";
  $("#player-synergy").textContent = state.playerTeam.length
    ? `Synergy +${synergyScore(state.playerTeam)} · tags: ${[...new Set(state.playerTeam.flatMap(c => c.tags))].join(", ")}` : "";
  $("#ai-synergy").textContent = state.aiTeam.length ? `Synergy +${synergyScore(state.aiTeam)}` : "";
}

function renderPool() {
  const pool = $("#pool");
  pool.innerHTML = "";
  champsByRole(state.poolFilter).forEach(c => pool.appendChild(champCard(c, {
    onClick: champ => {
      if (state.playerTeam.some(p => p.id === champ.id)) {
        state.playerTeam = state.playerTeam.filter(p => p.id !== champ.id);
      } else {
        // one champion per role: replace the existing pick in that role
        state.playerTeam = state.playerTeam.filter(p => p.role !== champ.role);
        state.playerTeam.push(champ);
      }
      $("#result").hidden = true;
      renderDraft();
    },
  })));
}

function renderDraft() {
  renderSlots();
  renderPool();
  const complete = state.playerTeam.length === 5;
  $("#btn-simulate").disabled = !complete;
  if (complete) {
    const calc = computeWinProb(state.playerTeam, state.aiTeam);
    $("#winprob").hidden = false;
    $("#prob-fill").style.width = calc.prob + "%";
    $("#prob-text").textContent = calc.prob + "%";
    $("#prob-note").textContent =
      `Lanes ${calc.laneSum >= 0 ? "+" : ""}${calc.laneSum} · synergy ${calc.syn >= 0 ? "+" : ""}${calc.syn} · ` +
      `power ${calc.powerDelta >= 0 ? "+" : ""}${calc.powerDelta.toFixed(1)} — ` +
      (calc.prob >= 60 ? "a strong draft. The AI should be worried." :
       calc.prob >= 50 ? "roughly even. It comes down to execution." :
       "an uphill draft. The AI out-picked you — adjust a lane or two.");
  } else {
    $("#winprob").hidden = true;
    renderSlots(); // refresh AI slots to empty
  }
}

$("#btn-random").addEventListener("click", () => {
  state.playerTeam = ROLES.map(role => {
    const list = CHAMPIONS.filter(c => c.role === role);
    return list[Math.floor(Math.random() * list.length)];
  });
  $("#result").hidden = true;
  renderDraft();
});
$("#btn-clear").addEventListener("click", () => {
  state.playerTeam = [];
  $("#result").hidden = true;
  renderDraft();
});
$("#btn-new-opponent").addEventListener("click", () => {
  state.aiTeam = aiDraft([]);
  state.playerTeam = [];
  $("#result").hidden = true;
  renderDraft();
});
$("#btn-simulate").addEventListener("click", () => {
  const res = simulateMatch(state.playerTeam, state.aiTeam);
  const box = $("#result");
  box.hidden = false;
  box.className = "result " + (res.playerWon ? "win" : "lose");
  const laneRows = res.lanes.map(l =>
    `<tr><td>${l.role}</td><td>${l.player ? l.player.name : "—"}</td><td>${l.ai ? l.ai.name : "—"}</td>
     <td>${l.verdict === "player" ? "✅ Your lane (+6)" : l.verdict === "ai" ? "❌ AI lane (−6)" : "➖ Even"}</td></tr>`).join("");
  box.innerHTML =
    `<h3>${res.playerWon ? "🏆 VICTORY!" : "💥 DEFEAT"}</h3>
     <p class="scoreline">${res.kills[0]} — ${res.kills[1]} <small>(win chance was ${res.finalProb}%, chaos ${res.chaos >= 0 ? "+" : ""}${res.chaos})</small></p>
     <p>MVP: <b>${res.mvp.emoji} ${res.mvp.name}</b> (${res.mvp.role})</p>
     <table class="breakdown"><thead><tr><th>Lane</th><th>You</th><th>AI</th><th>Matchup</th></tr></thead><tbody>${laneRows}</tbody></table>
     <p>Synergy: you +${res.synP} vs AI +${res.synA} · Team power: ${res.powP} vs ${res.powA}</p>
     <button class="btn primary" id="btn-rematch">↻ Rematch (same teams)</button>
     <button class="btn ghost" id="btn-newdraft">✎ New draft</button>`;
  if (res.playerWon) {
    record.wins++; record.streak++;
    record.bestStreak = Math.max(record.bestStreak, record.streak);
  } else { record.losses++; record.streak = 0; }
  saveRecord();
  $("#btn-rematch").addEventListener("click", () => $("#btn-simulate").click());
  $("#btn-newdraft").addEventListener("click", () => {
    state.playerTeam = []; box.hidden = true; renderDraft();
    document.getElementById("pool").scrollIntoView({ behavior: "smooth" });
  });
  box.scrollIntoView({ behavior: "smooth", block: "center" });
});

$$("#role-filters .chip").forEach(chip => chip.addEventListener("click", () => {
  $$("#role-filters .chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  state.poolFilter = chip.dataset.role;
  renderPool();
}));

/* ---------- quiz mode ---------- */
function startQuiz() {
  state.quiz = { round: 1, score: 0, current: null, hintsShown: 1 };
  $("#quiz-result").hidden = true;
  $("#quiz-box").hidden = false;
  nextQuizRound();
}

function nextQuizRound() {
  const q = state.quiz;
  if (q.round > 10) { endQuiz(); return; }
  q.current = quizRound();
  q.hintsShown = 1;
  $("#quiz-round").textContent = `Round ${q.round} / 10`;
  $("#quiz-score").textContent = `Score: ${q.score}`;
  $("#quiz-status").textContent = "";
  $("#quiz-feedback").textContent = "";
  $("#btn-quiz-next").hidden = true;
  $("#btn-quiz-hint").disabled = false;
  renderQuizHints();
  const box = $("#quiz-options");
  box.innerHTML = "";
  q.current.options.forEach(opt => {
    const b = document.createElement("button");
    b.className = "quiz-opt";
    b.textContent = `${opt.emoji} ${opt.name} — ${opt.title}`;
    b.addEventListener("click", () => answerQuiz(opt, b));
    box.appendChild(b);
  });
}

function renderQuizHints() {
  const q = state.quiz;
  $("#quiz-hints").innerHTML = q.current.hints.slice(0, q.hintsShown)
    .map((h, i) => `<p class="hint"><b>Hint ${i + 1}:</b> ${h}</p>`).join("");
  $("#btn-quiz-hint").disabled = q.hintsShown >= 3;
}

function answerQuiz(opt, btn) {
  const q = state.quiz;
  $$("#quiz-options .quiz-opt").forEach(b => { b.disabled = true; });
  const correct = opt.id === q.current.answer.id;
  const points = correct ? [100, 70, 40][q.hintsShown - 1] : 0;
  q.score += points;
  btn.classList.add(correct ? "correct" : "wrong");
  if (!correct) {
    const right = Array.from(document.querySelectorAll("#quiz-options .quiz-opt"))
      .find(b => b.textContent.includes(q.current.answer.name));
    if (right) right.classList.add("correct");
  }
  $("#quiz-feedback").textContent = correct
    ? `✅ Correct! +${points} pts — ${q.current.answer.name}, ${q.current.answer.title}.`
    : `❌ Not quite — that was ${q.current.answer.name}, ${q.current.answer.title}. (+0)`;
  $("#quiz-score").textContent = `Score: ${q.score}`;
  $("#btn-quiz-next").hidden = false;
  $("#btn-quiz-hint").disabled = true;
}

function endQuiz() {
  const q = state.quiz;
  $("#quiz-box").hidden = true;
  const box = $("#quiz-result");
  box.hidden = false;
  const grade = q.score >= 800 ? "🏆 Draft Master — Cloud9 would sign you" :
    q.score >= 600 ? "🥇 Sharp Scout — booth-ready" :
    q.score >= 400 ? "🥈 Rising Talent — keep studying the Codex" :
    "🌱 Rookie — the Codex is your friend";
  box.className = "result win";
  box.innerHTML = `<h3>Quiz complete!</h3><p class="scoreline">${q.score} / 1000</p><p>${grade}</p>
    <button class="btn primary" id="btn-quiz-again">↻ Play again</button>`;
  if (q.score > record.quizBest) { record.quizBest = q.score; saveRecord(); }
  $("#btn-quiz-again").addEventListener("click", startQuiz);
}

$("#btn-quiz-start").addEventListener("click", startQuiz);
$("#btn-quiz-hint").addEventListener("click", () => {
  const q = state.quiz;
  if (q && q.hintsShown < 3) { q.hintsShown++; renderQuizHints(); }
});
$("#btn-quiz-next").addEventListener("click", () => { state.quiz.round++; nextQuizRound(); });

/* ---------- codex ---------- */
function renderCodex() {
  const pool = $("#codex-pool");
  pool.innerHTML = "";
  champsByRole(state.codexFilter).forEach(c => pool.appendChild(champCard(c, {
    onClick: champ => showDetail(champ),
  })));
}

function showDetail(c) {
  const d = $("#champ-detail");
  d.hidden = false;
  d.innerHTML =
    `<h3>${c.emoji} ${c.name} — <span class="muted">${c.title}</span></h3>
     <p><span class="role-badge">${c.role}</span> ${c.cls} · Total power ${totalPower(c)}</p>
     <div class="bars">${statBars(c)}</div>
     <p><b>Strategy tags:</b> ${c.tags.map(t => "#" + t).join(" ")}</p>
     <p><b>Counters:</b> ${c.counters.map(id => CHAMP_BY_ID[id].name).join(", ")}</p>
     <p><b>Countered by:</b> ${c.counteredBy.map(id => CHAMP_BY_ID[id].name).join(", ")}</p>
     <p class="hint"><b>Riddle:</b> “${c.hint}”</p>
     <button class="btn ghost" id="btn-draft-this">⚔️ Draft this champion</button>`;
  d.scrollIntoView({ behavior: "smooth", block: "center" });
  $("#btn-draft-this").addEventListener("click", () => {
    state.playerTeam = state.playerTeam.filter(p => p.role !== c.role);
    state.playerTeam.push(c);
    $("#result").hidden = true;
    renderDraft();
    document.querySelector('[data-tab="draft"]').click();
  });
}

$$("#codex-filters .chip").forEach(chip => chip.addEventListener("click", () => {
  $$("#codex-filters .chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  state.codexFilter = chip.dataset.role;
  renderCodex();
}));

/* ---------- init ---------- */
saveRecord();
state.aiTeam = aiDraft([]); // opponent locks its team first; you counter-pick it
renderDraft();
renderCodex();
