'use strict';
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    navigation.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus();
  }
});
const questions = [
  {
    title: "Какая у вас общая сумма долгов?",
    label: "Сумма долгов",
    options: [
      { text: "Менее 250 000 ₽", score: 1 },
      { text: "250 000 – 500 000 ₽", score: 2 },
      { text: "Более 500 000 ₽", score: 2 }
    ]
  },
  {
    title: "Есть ли просрочки платежей более 3 месяцев?",
    label: "Просрочки",
    options: [
      { text: "Да", score: 2 },
      { text: "Нет", score: 0 }
    ]
  },
  {
    title: "Обращались ли банки или коллекторы в суд, есть ли аресты счетов?",
    label: "Взыскания и аресты",
    options: [
      { text: "Да, уже есть взыскания", score: 2 },
      { text: "Пока нет, но звонят коллекторы", score: 1 },
      { text: "Нет", score: 0 }
    ]
  },
  {
    title: "Хватает ли дохода на оплату всех долгов в ближайшие 1–2 года?",
    label: "Доход",
    options: [
      { text: "Нет, доход покрывает только базовые нужды", score: 2 },
      { text: "Да, в целом справляюсь", score: 0 }
    ]
  },
  {
    title: "Приставы уже закрывали исполнительное производство из-за отсутствия имущества?",
    label: "Окончание исполнительного производства",
    options: [
      { text: "Да", score: 1 },
      { text: "Нет / не знаю", score: 0 }
    ]
  }
];
const answers = []; let current = 0;
const panel = document.querySelector('#question-panel');
const title = document.querySelector('#question-title');
const options = document.querySelector('#quiz-options');
const back = document.querySelector('#quiz-back');
const result = document.querySelector('#quiz-result');
const progress = document.querySelector('.progress');
function setProgress(value) {
  progress.setAttribute('aria-valuenow', String(value));
  document.querySelector('#progress-fill').style.width = `${value / questions.length * 100}%`;
}
function renderQuestion(focus = false) {
  panel.hidden = false; result.hidden = true;
  document.querySelector('#question-counter').textContent = `ВОПРОС ${current + 1} ИЗ ${questions.length}`;
  setProgress(current); title.textContent = questions[current].title;
  options.replaceChildren();
  questions[current].options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = option.text;
    button.setAttribute('aria-pressed', String(answers[current] === index));
    button.addEventListener('click', () => {
      answers[current] = index;
      current += 1;
      if (current === questions.length) showResult(); else renderQuestion(true);
    }); options.append(button);
  });
  back.hidden = current === 0;
  if (focus) {
    document.querySelector('.quiz-card').scrollIntoView({ block: 'start' });
    title.focus({ preventScroll: true });
  }
}
function showResult() {
  panel.hidden = true; result.hidden = false; setProgress(questions.length);
  document.querySelector('#question-counter').textContent = 'ТЕСТ ЗАВЕРШЁН';
  const score = questions.reduce((total, question, index) => {
    return total + question.options[answers[index]].score;
  }, 0);
  const positive = score >= 3;
  const resultTitle = document.querySelector('#result-title');
  result.classList.toggle('positive-result', positive);
  result.classList.toggle('caution-result', !positive);
  result.querySelector('.result-icon').textContent = positive ? '✓' : 'i';
  resultTitle.textContent = positive
    ? 'Похоже, банкротство вам подходит'
    : 'Нужна более детальная консультация';
  document.querySelector('#result-text').textContent = positive
    ? 'По вашим ответам процедура списания долгов доступна. Точный ответ и стратегию даст юрист на бесплатной консультации.'
    : 'Однозначного ответа по формальным критериям недостаточно — это нормально, случаи бывают разные. Юрист бесплатно разберёт вашу ситуацию и скажет, какой вариант решения подходит именно вам.';
  const summary = document.querySelector('#result-summary');
  summary.replaceChildren();
  questions.forEach((question, index) => {
    const item = document.createElement('li');
    item.textContent = `${question.label}: ${question.options[answers[index]].text}`;
    summary.append(item);
  });
  document.querySelector('.quiz-card').scrollIntoView({ block: 'start' });
  resultTitle.focus({ preventScroll: true });
}
back.addEventListener('click', () => { if (current > 0) {current -= 1; renderQuestion(true);} });
document.querySelector('#quiz-restart').addEventListener('click', () => { answers.length = 0; current = 0; renderQuestion(true); });
renderQuestion();
const contactForm = document.querySelector('#contact-form');
const phoneInput = document.querySelector('#client-phone');
contactForm.querySelector('button[type="submit"]').disabled = false;

phoneInput.addEventListener('input', () => {
  const digits = phoneInput.value.replace(/\D/g, '');
  const validLength = digits.length >= 10 && digits.length <= 15;
  phoneInput.setCustomValidity(validLength ? '' : 'Укажите номер телефона из 10–15 цифр.');
});

contactForm.addEventListener('focusin', () => document.body.classList.add('form-focused'));
contactForm.addEventListener('focusout', event => {
  if (!contactForm.contains(event.relatedTarget)) {
    document.body.classList.remove('form-focused');
  }
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const message = document.querySelector('#form-status');
  message.hidden = false;
  message.textContent = 'Это демонстрация формы. Заявка не отправлена. Позвоните нам: +7 993 571-30-69.';
});
