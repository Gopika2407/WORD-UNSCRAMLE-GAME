// Sound & music control (wiring only; add files later in /sounds)

let enabled = true;
let musicEnabled = true;
let bgAudio;

export function initAudio() {
  bgAudio = new Audio('sounds/bg-music.mp3'); // add your file
  bgAudio.loop = true;
  const savedM = localStorage.getItem('ws_music');
  const savedS = localStorage.getItem('ws_sfx');
  if (savedM !== null) musicEnabled = savedM === '1';
  if (savedS !== null) enabled = savedS === '1';
  updateMusicState();
}

export function playCorrect() {
  if (!enabled) return;
  new Audio('sounds/correct.mp3').play(); // add your file
}

export function playWrong() {
  if (!enabled) return;
  new Audio('sounds/wrong.mp3').play(); // add your file
}

export function playTick() {
  if (!enabled) return;
  new Audio('sounds/tick.mp3').play(); // add your file
}

export function toggleMusic() {
  musicEnabled = !musicEnabled;
  localStorage.setItem('ws_music', musicEnabled ? '1' : '0');
  updateMusicState();
}

export function toggleSfx() {
  enabled = !enabled;
  localStorage.setItem('ws_sfx', enabled ? '1' : '0');
}

function updateMusicState() {
  if (!bgAudio) return;
  if (musicEnabled) bgAudio.play().catch(() => {});
  else bgAudio.pause();
}

export function isMusicOn() { return musicEnabled; }
export function isSfxOn() { return enabled; }
