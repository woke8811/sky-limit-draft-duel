/* Draft Duel — champion dataset (all original characters).
 * No Riot Games names, art, lore or assets are used. Stats are hand-tuned
 * for game balance; power values are 1-10 per attribute.
 * counters: ids this champion has an edge over (same-role lane matchup).
 * tags: team strategy tags used for synergy scoring.
 */
"use strict";

const ROLES = ["Top", "Jungle", "Mid", "ADC", "Support"];

const CHAMPIONS = [
  // ---- Top (5) ----
  { id: "bram", name: "Bram Ironhold", title: "The Unbreakable Wall", role: "Top", cls: "Tank",
    emoji: "🛡️", color: "#7d8aa5",
    power: { dmg: 4, cc: 8, mob: 3, dur: 10 },
    tags: ["engage", "teamfight", "protect"],
    counters: ["kess", "rook"], counteredBy: ["ilsa", "tamsin"],
    hint: "I never retreat. My shield has outlived three sieges and one very angry dragon." },
  { id: "kess", name: "Kess Thornblade", title: "Duchess of the Duel", role: "Top", cls: "Fighter",
    emoji: "⚔️", color: "#c0392b",
    power: { dmg: 8, cc: 5, mob: 6, dur: 7 },
    tags: ["split-push", "dive"],
    counters: ["tamsin", "ilsa"], counteredBy: ["bram", "rook"],
    hint: "One blade, one challenger, one rule: the duel ends when only one of us is standing." },
  { id: "rook", name: "Rook Nightblade", title: "The Quiet Ledger", role: "Top", cls: "Assassin",
    emoji: "🗡️", color: "#5b4a8a",
    power: { dmg: 9, cc: 3, mob: 9, dur: 4 },
    tags: ["pick", "split-push"],
    counters: ["kess", "ilsa"], counteredBy: ["bram", "tamsin"],
    hint: "You will never see me coming. My clients prefer it that way, and so do I." },
  { id: "tamsin", name: "Tamsin Boulderfist", title: "The Mountain That Walks", role: "Top", cls: "Fighter",
    emoji: "🪨", color: "#8d6e63",
    power: { dmg: 7, cc: 7, mob: 4, dur: 9 },
    tags: ["engage", "teamfight", "split-push"],
    counters: ["rook", "bram"], counteredBy: ["kess", "ilsa"],
    hint: "The mountain did not move for a thousand years. Then it got bored and learned to punch." },
  { id: "ilsa", name: "Ilsa Frostbite", title: "The Winter Scholar", role: "Top", cls: "Mage",
    emoji: "❄️", color: "#4fc3f7",
    power: { dmg: 8, cc: 7, mob: 4, dur: 5 },
    tags: ["poke", "teamfight"],
    counters: ["bram", "tamsin"], counteredBy: ["rook", "kess"],
    hint: "I catalogued every snowflake in the north. Then I taught them to fight." },

  // ---- Jungle (5) ----
  { id: "fen", name: "Fen Quickpaw", title: "The Forest's Rumour", role: "Jungle", cls: "Assassin",
    emoji: "🦊", color: "#e67e22",
    power: { dmg: 9, cc: 4, mob: 10, dur: 4 },
    tags: ["pick", "dive"],
    counters: ["pip", "zara"], counteredBy: ["molo", "dain"],
    hint: "Four paws, nine tails of gossip, and a habit of appearing exactly where you are weakest." },
  { id: "molo", name: "Molo Rootwarden", title: "The Old Grove", role: "Jungle", cls: "Tank",
    emoji: "🌳", color: "#558b2f",
    power: { dmg: 5, cc: 9, mob: 4, dur: 10 },
    tags: ["engage", "teamfight", "protect"],
    counters: ["fen", "dain"], counteredBy: ["zara", "pip"],
    hint: "I was a tree before I was a warden. I am in no hurry. The forest is patient, and so am I." },
  { id: "zara", name: "Zara Venomfang", title: "The Patient Venom", role: "Jungle", cls: "Fighter",
    emoji: "🐍", color: "#7cb342",
    power: { dmg: 8, cc: 6, mob: 7, dur: 6 },
    tags: ["dive", "pick"],
    counters: ["molo", "pip"], counteredBy: ["fen", "dain"],
    hint: "The bite is not the weapon. The waiting is." },
  { id: "pip", name: "Pip Trickster", title: "The Unfinished Joke", role: "Jungle", cls: "Mage",
    emoji: "🎭", color: "#ab47bc",
    power: { dmg: 8, cc: 8, mob: 7, dur: 3 },
    tags: ["pick", "poke"],
    counters: ["dain", "molo"], counteredBy: ["fen", "zara"],
    hint: "Every prank has a punchline. Mine just happens to explode." },
  { id: "dain", name: "Dain Stormhoof", title: "The Thunder Herd", role: "Jungle", cls: "Fighter",
    emoji: "🐂", color: "#78909c",
    power: { dmg: 7, cc: 8, mob: 6, dur: 8 },
    tags: ["engage", "teamfight", "dive"],
    counters: ["zara", "fen"], counteredBy: ["pip", "molo"],
    hint: "When the herd runs, the ground agrees with us." },

  // ---- Mid (5) ----
  { id: "lyra", name: "Lyra Starwhisper", title: "The Cartographer of Night", role: "Mid", cls: "Mage",
    emoji: "🌟", color: "#ffd54f",
    power: { dmg: 9, cc: 6, mob: 5, dur: 4 },
    tags: ["poke", "teamfight", "siege"],
    counters: ["cato", "silas"], counteredBy: ["ember", "mina"],
    hint: "I mapped the stars so I would never be lost. Then I learned to throw them." },
  { id: "cato", name: "Cato Mindbender", title: "The Argument Ender", role: "Mid", cls: "Mage",
    emoji: "🧠", color: "#26a69a",
    power: { dmg: 8, cc: 9, mob: 4, dur: 5 },
    tags: ["pick", "teamfight"],
    counters: ["ember", "mina"], counteredBy: ["lyra", "silas"],
    hint: "I do not win debates. I simply remove the other side's ability to have one." },
  { id: "ember", name: "Ember Flaresong", title: "The Festival Fire", role: "Mid", cls: "Mage",
    emoji: "🔥", color: "#ff7043",
    power: { dmg: 10, cc: 4, mob: 6, dur: 4 },
    tags: ["poke", "siege", "teamfight"],
    counters: ["lyra", "mina"], counteredBy: ["cato", "silas"],
    hint: "Every town I visit throws a festival. Every festival ends with fireworks. Coincidence?" },
  { id: "silas", name: "Silas Hexweaver", title: "The Loose Thread", role: "Mid", cls: "Assassin",
    emoji: "🕸️", color: "#8e24aa",
    power: { dmg: 9, cc: 5, mob: 9, dur: 3 },
    tags: ["pick", "dive"],
    counters: ["cato", "ember"], counteredBy: ["lyra", "mina"],
    hint: "Reality is a tapestry. I am the loose thread, and I pull." },
  { id: "mina", name: "Mina Moonpetal", title: "The Garden in Bloom", role: "Mid", cls: "Enchanter",
    emoji: "🌙", color: "#ba68c8",
    power: { dmg: 6, cc: 8, mob: 5, dur: 6 },
    tags: ["protect", "teamfight", "poke"],
    counters: ["silas", "lyra"], counteredBy: ["ember", "cato"],
    hint: "My garden blooms at midnight, and every petal knows a different secret." },

  // ---- ADC (4) ----
  { id: "rin", name: "Rin Swiftshot", title: "The Wind's Apprentice", role: "ADC", cls: "Marksman",
    emoji: "🏹", color: "#66bb6a",
    power: { dmg: 9, cc: 3, mob: 8, dur: 3 },
    tags: ["siege", "poke"],
    counters: ["tessa", "wren"], counteredBy: ["kofi"],
    hint: "I nocked my first arrow before I could walk. The wind has been my teacher ever since." },
  { id: "tessa", name: "Tessa Twinbow", title: "The Double Verdict", role: "ADC", cls: "Marksman",
    emoji: "🎯", color: "#ef5350",
    power: { dmg: 10, cc: 2, mob: 6, dur: 3 },
    tags: ["siege", "teamfight"],
    counters: ["kofi", "rin"], counteredBy: ["wren"],
    hint: "Two bows, two arrows, one verdict. I never miss the same target twice — I hit it twice." },
  { id: "kofi", name: "Kofi Starshot", title: "The Comet's Echo", role: "ADC", cls: "Marksman",
    emoji: "☄️", color: "#42a5f5",
    power: { dmg: 9, cc: 5, mob: 7, dur: 4 },
    tags: ["poke", "teamfight"],
    counters: ["rin", "wren"], counteredBy: ["tessa"],
    hint: "I was born the night a comet fell. It left a crater, and it left me." },
  { id: "wren", name: "Wren Longshot", title: "The Horizon Watcher", role: "ADC", cls: "Marksman",
    emoji: "🦅", color: "#ffa726",
    power: { dmg: 8, cc: 4, mob: 9, dur: 3 },
    tags: ["siege", "pick"],
    counters: ["tessa", "kofi"], counteredBy: ["rin"],
    hint: "From my perch I can see tomorrow's weather and yesterday's regrets. I shoot at neither." },

  // ---- Support (5) ----
  { id: "liora", name: "Liora Lightkeeper", title: "The First Dawn", role: "Support", cls: "Enchanter",
    emoji: "✨", color: "#fff176",
    power: { dmg: 5, cc: 7, mob: 5, dur: 6 },
    tags: ["protect", "teamfight"],
    counters: ["faye", "nia"], counteredBy: ["gorm", "odo"],
    hint: "I keep the lighthouse lit so no ship has to find the rocks the hard way." },
  { id: "gorm", name: "Gorm Stoneward", title: "The Door That Says No", role: "Support", cls: "Tank",
    emoji: "🗿", color: "#90a4ae",
    power: { dmg: 4, cc: 9, mob: 3, dur: 10 },
    tags: ["engage", "protect", "teamfight"],
    counters: ["liora", "odo"], counteredBy: ["nia", "faye"],
    hint: "I have never lost a door. I have never lost a friend behind one, either." },
  { id: "faye", name: "Faye Dreamweaver", title: "The Nap Merchant", role: "Support", cls: "Enchanter",
    emoji: "💤", color: "#7e57c2",
    power: { dmg: 6, cc: 10, mob: 4, dur: 4 },
    tags: ["pick", "teamfight"],
    counters: ["gorm", "nia"], counteredBy: ["liora", "odo"],
    hint: "Sleep is the best negotiation tactic. Nobody argues while dreaming." },
  { id: "nia", name: "Nia Tidecaller", title: "The Seventh Wave", role: "Support", cls: "Mage",
    emoji: "🌊", color: "#29b6f6",
    power: { dmg: 8, cc: 7, mob: 5, dur: 4 },
    tags: ["poke", "disengage", "teamfight"],
    counters: ["gorm", "liora"], counteredBy: ["faye", "odo"],
    hint: "The sea owes me seven favours. I collect them one wave at a time." },
  { id: "odo", name: "Odo Lanternkeep", title: "The Last Light Home", role: "Support", cls: "Tank",
    emoji: "🏮", color: "#ffca28",
    power: { dmg: 5, cc: 8, mob: 6, dur: 8 },
    tags: ["engage", "protect", "pick"],
    counters: ["nia", "faye"], counteredBy: ["gorm", "liora"],
    hint: "Follow my lantern. It has guided sailors, soldiers and one very lost goose safely home." },
];

const CHAMP_BY_ID = Object.fromEntries(CHAMPIONS.map(c => [c.id, c]));

function totalPower(champ) {
  const p = champ.power;
  return p.dmg + p.cc + p.mob + p.dur;
}

function champsByRole(role) {
  return CHAMPIONS.filter(c => role === "All" || c.role === role);
}

/* Shared by browser (plain script) and Node tests. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { ROLES, CHAMPIONS, CHAMP_BY_ID, totalPower, champsByRole };
}
