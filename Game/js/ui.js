// UI helpers: theme, class toggles, animations

export function qs(sel, root = document) {
  return root.querySelector(sel);
}
export function qsa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

export function setScreen(showId) {
  qsa('main.container').forEach(m => m.classList.add('hidden'));
  qs(`#${showId}`).classList.remove('hidden');
}

export function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('ws_theme', next);
  qs('#themeToggle').textContent = next === 'dark' ? '🌞' : '🌙';
}

export function initTheme() {
  const saved = localStorage.getItem('ws_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  qs('#themeToggle').textContent = saved === 'dark' ? '🌞' : '🌙';
}

export function flipIn(el) {
  el.classList.remove('flip-prepare');
  el.classList.remove('flip-in');
  // force reflow
  void el.offsetWidth;
  el.classList.add('flip-in');
}

export function showMessage(text, type) {
  const el = qs('#message');
  el.textContent = text;
  el.className = 'message';
  if (type === 'ok') el.classList.add('ok');
  if (type === 'bad') el.classList.add('bad');
}

export function shake(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}

export function glowOk(el) {
  el.classList.add('ok-glow');
  setTimeout(() => el.classList.remove('ok-glow'), 350);
}
