const startBtn = document.getElementById('start-btn');
const nullState = document.getElementById('null-state');
const restart = document.getElementById('restart');
const testText = document.getElementById('test-text');
const restartBtn = document.getElementById('restart-btn');
const restartIcon = document.getElementById('restart-icon');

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
