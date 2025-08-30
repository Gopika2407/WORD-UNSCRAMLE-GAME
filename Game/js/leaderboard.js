// leaderboard.js

const KEY = 'ws_leaderboard_v1'; // one storage key for everything

// Load DB from localStorage
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch { return {}; }
}

// Save DB to localStorage
function save(obj) {
  localStorage.setItem(KEY, JSON.stringify(obj));
}

// Submit a score for a player
export function submitScore({ name, level, category, score }) {
  const db = load();
  const key = `${level}::${category}`;

  db[key] = db[key] || [];
  db[key].push({ name, score, ts: Date.now() });

  // Sort by highest score, then earliest timestamp
  db[key].sort((a, b) => b.score - a.score || a.ts - b.ts);

  // Keep only top 10
  db[key] = db[key].slice(0, 10);

  save(db);
  return db[key];
}

// Get top leaderboard for a level+category
export function getTop({ level, category }) {
  const db = load();
  return db[`${level}::${category}`] || [];
}

// Render leaderboard to UI
export function renderLeaderboard(level, category) {
  const leaderboard = getTop({ level, category });
  const boardEl = document.getElementById("leaderboard");

  if (!boardEl) return;

  if (leaderboard.length === 0) {
    boardEl.innerHTML = `<li>No scores yet for ${level} - ${category}</li>`;
    return;
  }

  boardEl.innerHTML = leaderboard
    .map((entry, i) => `<li>${i + 1}. ${entry.name} - ${entry.score}</li>`)
    .join("");
}

// 🔥 New helper: submit score + render immediately
export function finalizeAndShowLeaderboard({ name, level, category, score }) {
  submitScore({ name, level, category, score });
  renderLeaderboard(level, category);

}


