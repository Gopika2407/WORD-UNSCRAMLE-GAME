// Minimal scaffold for future badges/unlocks

const KEY = 'ws_achievements_v1';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch { return {}; }
}
function save(obj) { localStorage.setItem(KEY, JSON.stringify(obj)); }

export function grant(id) {
  const db = load();
  if (db[id]) return false;
  db[id] = { ts: Date.now() };
  save(db);
  return true;
}

export function list() { return load(); }

// Example rules (wire in game later)
export function checkUnlocks({ score }) {
  const unlocked = [];
  if (score >= 50 && grant('streak_50')) unlocked.push('Scored 50+');
  if (score >= 100 && grant('streak_100')) unlocked.push('Scored 100+');
  return unlocked;
}
