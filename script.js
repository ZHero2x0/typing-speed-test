const startBtn = document.getElementById('start-btn');
const nullState = document.getElementById('null-state');
const restart = document.getElementById('restart');
const testText = document.getElementById('test-text');
const restartBtn = document.getElementById('restart-btn');
const restartIcon = document.getElementById('restart-icon');
const r_restartBtn = document.getElementById('r-restart-btn');
const r_restartIcon = document.getElementById('r-restart-icon');

testText.classList.add('locked');

function startTest() {
  nullState.classList.add('open');
  testText.classList.remove('locked');
  restart.hidden = false;
}

startBtn.addEventListener('click', () => {
  startTest();
});

restartBtn.addEventListener('click', () => {
  restartIcon.classList.remove('spin');

  setTimeout(() => {
    restartIcon.classList.add('spin');
  }, 100);
});

r_restartBtn.addEventListener('click', () => {
  r_restartIcon.classList.remove('spin');

  setTimeout(() => {
    r_restartIcon.classList.add('spin');
  }, 100);
});
