const testState = document.getElementById('test-state');
const startBtn = document.getElementById('start-btn');
const nullState = document.getElementById('null-state');
const restart = document.getElementById('restart');
const testText = document.getElementById('test-text');

const hiddenInput = document.getElementById('hidden-input');
const restartBtn = document.getElementById('restart-btn');
const restartIcon = document.getElementById('restart-icon');
const r_restartBtn = document.getElementById('r-restart-btn');
const r_restartIcon = document.getElementById('r-restart-icon');
const easyDifficultyBtn = document.getElementById('easy');
const mediumDifficultyBtn = document.getElementById('medium');
const hardDifficultyBtn = document.getElementById('hard');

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

let currentPassage = '';

function startTest() {
  fetch('data.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      const passages = data[selectedDifficulty];

      const randomIndex = Math.floor(Math.random() * passages.length);

      const selectedPassage = passages[randomIndex];

      console.log(selectedPassage.id);
      currentPassage = selectedPassage.text;

      testText.replaceChildren();

      for (let i = 0; i < currentPassage.length; i++) {
        const charSpan = document.createElement('span');

        charSpan.textContent = currentPassage[i];

        testText.appendChild(charSpan);
        if (i === 0) {
          charSpan.classList.add('current');
        }
      }
    })
    .catch((error) => {
      console.log('Unable to load Passage', error);
    });
}

function spinRestartIcon(icon) {
  icon.classList.remove('spin');

  setTimeout(() => {
    icon.classList.add('spin');
  }, 100);
}

startBtn.addEventListener('click', () => {
  unlockTest();
  startTest();
});

restartBtn.addEventListener('click', () => {
  spinRestartIcon(restartIcon);
  startTest();
  hiddenInput.value = '';
  hiddenInput.focus();
});

r_restartBtn.addEventListener('click', () => {
  spinRestartIcon(r_restartIcon);
  hiddenInput.value = '';
});

testText.addEventListener('click', () => {
  unlockTest();
});

hiddenInput.addEventListener('input', () => {
  const typedText = hiddenInput.value;
  const characterSpan = document.querySelectorAll('#test-text span');

  characterSpan.forEach((span) => {
    span.classList.remove('correct', 'incorrect', 'current');
  });

  for (let i = 0; i < typedText.length && i < currentPassage.length; i++) {
    if (typedText[i] === currentPassage[i]) {
      characterSpan[i].classList.remove('incorrect');
      characterSpan[i].classList.add('correct');
      console.log(typedText[i], 'correct');
    } else {
      characterSpan[i].classList.remove('correct');
      characterSpan[i].classList.add('incorrect');
      console.log(typedText[i], 'incorrect');
    }
  }
  const cursorIndex = typedText.length;

  if (characterSpan[cursorIndex]) {
    characterSpan[cursorIndex].classList.add('current');
  }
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
  const insideEasyBtn = easyDifficultyBtn.contains(e.target);
  const insideMediumBtn = mediumDifficultyBtn.contains(e.target);
  const insideHardBtn = hardDifficultyBtn.contains(e.target);

  if (
    !insidePassage &&
    !insideStart &&
    !insideRestart &&
    !insideEasyBtn &&
    !insideMediumBtn &&
    !insideHardBtn
  ) {
    lockTest();
  }
});

let selectedDifficulty = 'easy';

easyDifficultyBtn.classList.add('is-clicked');
startTest();

easyDifficultyBtn.addEventListener('click', () => {
  selectedDifficulty = easyDifficultyBtn.id;

  easyDifficultyBtn.classList.add('is-clicked');
  mediumDifficultyBtn.classList.remove('is-clicked');
  hardDifficultyBtn.classList.remove('is-clicked');
  console.log(selectedDifficulty);
  hiddenInput.value = '';

  startTest();
});

mediumDifficultyBtn.addEventListener('click', () => {
  selectedDifficulty = mediumDifficultyBtn.id;

  mediumDifficultyBtn.classList.add('is-clicked');
  easyDifficultyBtn.classList.remove('is-clicked');
  hardDifficultyBtn.classList.remove('is-clicked');
  console.log(selectedDifficulty);
  hiddenInput.value = '';

  startTest();
});

hardDifficultyBtn.addEventListener('click', () => {
  selectedDifficulty = hardDifficultyBtn.id;

  hardDifficultyBtn.classList.add('is-clicked');
  easyDifficultyBtn.classList.remove('is-clicked');
  mediumDifficultyBtn.classList.remove('is-clicked');
  console.log(selectedDifficulty);
  hiddenInput.value = '';

  startTest();
});
