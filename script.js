const startBtn = document.getElementById('start-btn');
const nullState = document.getElementById('null-state');
const restart = document.getElementById('restart');
const testText = document.getElementById('test-text');
const hiddenInput = document.getElementById('hidden-input');
const restartBtn = document.getElementById('restart-btn');
const restartIcon = document.getElementById('restart-icon');
const r_restartBtn = document.getElementById('r-restart-btn');
const r_restartIcon = document.getElementById('r-restart-icon');

lockTest();

function lockTest() {
  testText.classList.add('locked');
  nullState.classList.remove('hidden');
  hiddenInput.blur();
  restart.hidden = true;
}

function unlockTest() {
  testText.classList.remove('locked');
  nullState.classList.add('hidden');
  hiddenInput.focus();
  restart.hidden = false;
}

function startTest() {
  unlockTest();
}

function spinRestartIcon(icon) {
  icon.classList.remove('spin');

  setTimeout(() => {
    icon.classList.add('spin');
  }, 100);
}

startBtn.addEventListener('click', () => {
  unlockTest();
  console.log(document.activeElement);
});

restartBtn.addEventListener('click', () => {
  spinRestartIcon(restartIcon);
});

r_restartBtn.addEventListener('click', () => {
  spinRestartIcon(r_restartIcon);
});

testText.addEventListener('click', () => {
  unlockTest();
});

hiddenInput.addEventListener('input', () => {
  console.log(hiddenInput.value);
});

document.addEventListener('keydown', (e) => {
  if (e.key.length === 1) {
    unlockTest();
  }
});

document.addEventListener('click', (e) => {
  const insidePassage = testText.contains(e.target);
  const insideStart = startBtn.contains(e.target);
  const insideRestart = restartBtn.contains(e.target);

  if (!insidePassage && !insideStart && !insideRestart) {
    lockTest();
  }
});
