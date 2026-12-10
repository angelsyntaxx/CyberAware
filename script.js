// Saved progress (stays in this browser)
let progress = { done: {}, best: {} };

try {
  progress = JSON.parse(localStorage.getItem('cyberaware')) || progress;
} catch (error) {
  // Storage is unavailable, so start fresh
}

function save() {
  try {
    localStorage.setItem('cyberaware', JSON.stringify(progress));
  } catch (error) {
    // The site still works without saving
  }
}

const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// Show completion and quiz scores
function updateProgress() {
  all('.done').forEach((label) => {
    label.hidden = !progress.done[label.dataset.module];
  });

  all('.best').forEach((label) => {
    const score = progress.best[label.dataset.module];
    label.textContent = score === undefined ? 'not attempted' : `${score}%`;
  });

  all('.complete').forEach((button) => {
    const done = progress.done[button.dataset.module];
    button.textContent = done ? 'Completed ✓' : 'Mark as completed';
  });

  const percent = Math.round((Object.keys(progress.done).length / 8) * 100);
  document.getElementById('percent').textContent = percent;
  document.getElementById('overall').value = percent;
}

all('.complete').forEach((button) => {
  button.addEventListener('click', () => {
    progress.done[button.dataset.module] = true;
    save();
    updateProgress();
  });
});

// Quizzes and challenges
function answer(question, choice) {
  const buttons = all('.opt', question);
  const correct = Number(question.dataset.answer);

  buttons.forEach((button) => (button.disabled = true));
  buttons[correct].classList.add('ok');

  if (choice !== correct) {
    buttons[choice].classList.add('no');
  }

  question.querySelector('.explanation').hidden = false;
  scoreQuiz(question.closest('.page'));
}

function scoreQuiz(page) {
  if (!page.id.startsWith('quiz-')) return;

  const questions = all('.question', page);
  const answered = questions.every((q) => q.querySelector('.opt').disabled);
  if (!answered) return;

  const score = questions.filter((q) => !q.querySelector('.no')).length;
  const percent = Math.round((score / questions.length) * 100);
  const module = page.id.split('-')[1];

  page.querySelector('.score strong').textContent =
    `${score} of ${questions.length} (${percent}%)`;
  page.querySelector('.score').hidden = false;

  progress.best[module] = Math.max(percent, progress.best[module] || 0);
  save();
  updateProgress();
}

function reset(page) {
  all('.opt', page).forEach((button) => {
    button.disabled = false;
    button.classList.remove('ok', 'no');
  });

  all('.explanation, .score', page).forEach((item) => (item.hidden = true));
}

all('.question').forEach((question) => {
  all('.opt', question).forEach((button, index) => {
    button.addEventListener('click', () => answer(question, index));
  });
});

all('.retake').forEach((button) => {
  button.addEventListener('click', () => {
    reset(button.closest('.page'));
    window.scrollTo(0, 0);
  });
});

// Topic search
document.getElementById('search').addEventListener('input', (event) => {
  const term = event.target.value.toLowerCase();
  const items = all('#results li');

  items.forEach((item) => {
    item.hidden = !item.textContent.toLowerCase().includes(term);
  });

  document.getElementById('no-results').hidden = items.some((item) => !item.hidden);
});

// Password strength test
const rules = {
  length: (value) => value.length >= 14,
  case: (value) => /[a-z]/.test(value) && /[A-Z]/.test(value),
  number: (value) => /\d/.test(value),
  symbol: (value) => /[^A-Za-z0-9]/.test(value),
};

document.getElementById('password').addEventListener('input', (event) => {
  all('[data-rule]').forEach((item) => {
    item.classList.toggle('met', rules[item.dataset.rule](event.target.value));
  });
});

// Page navigation
function showPage() {
  const id = location.hash.slice(1) || 'home';
  const target = all('.page').find((page) => page.id === id) || document.getElementById('home');

  all('.page').forEach((page) => (page.hidden = page !== target));
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', showPage);
updateProgress();
showPage();
