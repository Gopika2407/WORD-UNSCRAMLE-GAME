import { qs, setScreen, initTheme, toggleTheme, flipIn, showMessage, shake, glowOk } from './ui.js';
import { loadWordBank, getLevels, getCategories, randomWord, shuffle } from './words.js';
import { initAudio, toggleMusic, isMusicOn, playCorrect, playWrong } from './sounds.js';
import { submitScore, renderLeaderboard } from './leaderboard.js';
// import { checkUnlocks } from './achievements.js'; // use later
import { finalizeAndShowLeaderboard } from "./leaderboard.js";

let BANK;
let PLAYER = '';
let LEVEL = 'Easy';
let CATEGORY = 'Animals';
let CURRENT = null;
let SCORE = 0;
let TIME = 30;
let timerId;

const els = {
  themeToggle: qs('#themeToggle'),
  musicToggle: qs('#musicToggle'),
  startBtn: qs('#startBtn'),
  playerName: qs('#playerName'),
  levelSelect: qs('#levelSelect'),
  categorySelect: qs('#categorySelect'),

  screenSetup: qs('#screen-setup'),
  screenGame: qs('#screen-game'),

  scrambled: qs('#scrambledWord'),
  guess: qs('#guessInput'),
  submit: qs('#submitBtn'),
  next: qs('#nextBtn'),
  restart: qs('#restartBtn'),
  timeLeft: qs('#timeLeft'),
  score: qs('#score'),
  message: qs('#message'),

  leaderboardSection: qs('#leaderboardSection'),
};

async function init() {
  initTheme();
  initAudio();

  els.themeToggle.addEventListener('click', toggleTheme);
  els.musicToggle.addEventListener('click', () => {
    toggleMusic();
    els.musicToggle.textContent = isMusicOn() ? '🔊' : '🔈';
  });

  BANK = await loadWordBank();
  populateSelectors();

  els.startBtn.addEventListener('click', startGame);
  els.levelSelect.addEventListener('change', e => LEVEL = e.target.value);
  els.categorySelect.addEventListener('change', e => CATEGORY = e.target.value);

  els.submit.addEventListener('click', checkGuess);
  els.next.addEventListener('click', nextWord);
  els.restart.addEventListener('click', restartGame);
  els.guess.addEventListener('keydown', e => {
    if (e.key === 'Enter') checkGuess();
  });
}

function populateSelectors() {
  getLevels(BANK).forEach(l => {
    const opt = document.createElement('option');
    opt.value = l; opt.textContent = l;
    els.levelSelect.appendChild(opt);
  });
  getCategories(BANK).forEach(c => {
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    els.categorySelect.appendChild(opt);
  });
}

function startGame() {
  const name = els.playerName.value.trim();
  if (!name) {
    els.playerName.focus();
    return;
  }
  PLAYER = name;
  SCORE = 0;
  els.score.textContent = SCORE.toString();

  setScreen('screen-game');
  TIME = timeForLevel(LEVEL);
  startTimer();
  nextWord();
}

function nextWord() {
  CURRENT = randomWord(BANK, LEVEL, CATEGORY);
  if (!CURRENT) {
    showMessage('No words in this set. Try another category.', 'bad');
    return;
  }
  const scram = shuffle(CURRENT.word);
  els.scrambled.textContent = scram;
  els.scrambled.classList.add('flip-prepare');
  flipIn(els.scrambled);
  els.message.textContent = '';
  els.guess.value = '';
  els.guess.focus();
}

function startTimer() {
  clearInterval(timerId);
  els.timeLeft.textContent = TIME.toString();

  timerId = setInterval(() => {
    TIME--;
    els.timeLeft.textContent = TIME.toString();

    if (TIME <= 0) {
      clearInterval(timerId);
      endGame();
    }
  }, 1000);
}

function endGame() {
  // Stop inputs
  els.guess.disabled = true;
  els.submit.disabled = true;
  els.next.disabled = true;

  showMessage(`⏰ Time’s up! Final Score: ${SCORE}`, 'bad');

  // Save to leaderboard + show it
  submitScore({ name: PLAYER, level: LEVEL, category: CATEGORY, score: SCORE });
  renderLeaderboard(LEVEL, CATEGORY);

  // Scroll leaderboard into view (if section exists)
  if (els.leaderboardSection) {
    els.leaderboardSection.scrollIntoView({ behavior: 'smooth' });
  }

  // Reset buttons
  els.restart.disabled = false;
}

function timeForLevel(level) {
  switch (level) {
    case 'Easy': return 30;
    case 'Medium': return 25;
    case 'Hard': return 20;
    case 'Expert': return 15;
    default: return 25;
  }
}



// Show leaderboard section


function checkGuess() {
  if (TIME <= 0) return; // block after time up

  const guess = els.guess.value.trim().toLowerCase();
  if (!guess) return;

  if (guess === CURRENT.word.toLowerCase()) {
    SCORE += scoreForLevel(LEVEL);
    els.score.textContent = SCORE.toString();
    glowOk(els.scrambled);
    showMessage('✅ Correct!', 'ok');
    playCorrect();
    nextWord();
  } else {
    showMessage('❌ Try again', 'bad');
    shake(els.guess);
    playWrong();
  }
}

function scoreForLevel(level) {
  if (level === 'Easy') return 10;
  if (level === 'Medium') return 15;
  if (level === 'Hard') return 20;
  return 25; // Expert
}

function restartGame() {
  SCORE = 0;
  els.score.textContent = '0';
  els.guess.disabled = false;
  els.submit.disabled = false;
  els.next.disabled = false;
  showMessage('🔄 Restarted', 'ok');

  TIME = timeForLevel(LEVEL);
  startTimer();
  nextWord();
}

window.addEventListener('DOMContentLoaded', init);
