// Load words.json and provide helpers for levels/categories

let CACHE = null;
let USED = {}; // track used words per level/category

export async function loadWordBank() {
  if (CACHE) return CACHE;
  const res = await fetch('data/words.json');
  if (!res.ok) throw new Error('Failed to load words.json');
  CACHE = await res.json();
  return CACHE;
}

export function getLevels(bank) {
  return bank.levels;
}

export function getCategories(bank) {
  return bank.categories;
}

/**
 * Get a random unused word (no repeats).
 * Returns null when no words left.
 */
export function randomWord(bank, level, category) {
  if (!USED[level]) USED[level] = {};
  if (!USED[level][category]) USED[level][category] = [];

  const list = bank.words?.[level]?.[category] || [];
  if (!list.length) return null;

  // Available = words not used yet
  const available = list.filter(w => !USED[level][category].includes(w.word));

  if (available.length === 0) {
    return null; // all words used up
  }

  // Pick a random unused word
  const randomIndex = Math.floor(Math.random() * available.length);
  const word = available[randomIndex];

  // Mark as used
  USED[level][category].push(word.word);

  return word;
}

export function shuffle(str) {
  return str.split('').sort(() => Math.random() - 0.5).join('');
}

/**
 * Reset all used words (start fresh)
 */
export function resetUsedWords() {
  USED = {};
}
