'use strict';
const form = document.querySelector('#calculator');
const input = document.querySelector('#scores');
const result = document.querySelector('#result');
const languages = document.querySelector('.languages');
const buttons = languages.querySelectorAll('button');
let locale = 'en';
let outcome;

function showResult() {
  if (!outcome) return;
  const copy = locales[locale];
  const formatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  result.textContent = outcome.invalid
    ? copy.invalid
    : copy.summary(outcome.count, formatter.format(outcome.mean));
}

function applyLocale(code) {
  if (!Object.hasOwn(locales, code)) return;
  locale = code;
  const copy = locales[locale];
  document.documentElement.lang = code;
  document.title = copy.title;
  document.querySelector('meta[name=description]').content = copy.description;
  for (const element of document.querySelectorAll('[data-copy]')) {
    element.textContent = copy[element.dataset.copy];
  }
  for (const element of document.querySelectorAll('[data-label]')) {
    element.setAttribute('aria-label', copy[element.dataset.label]);
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === code));
  }
  showResult();
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    applyLocale(button.dataset.lang);
    try { localStorage.setItem('field-notes-language', locale); } catch { /* Preference is optional. */ }
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const parts = input.value.split(',').map(part => part.trim());
  const scores = parts.map(Number);
  const invalid = parts.some((part, index) => !/^\d+(?:\.\d+)?$/.test(part) || scores[index] > 100);
  outcome = invalid ? { invalid } : {
    count: scores.length,
    mean: scores.reduce((sum, score) => sum + score, 0) / scores.length
  };
  input.setAttribute('aria-invalid', String(invalid));
  showResult();
});

let savedLocale;
try { savedLocale = localStorage.getItem('field-notes-language'); } catch { /* Preference is optional. */ }
applyLocale(Object.hasOwn(locales, savedLocale) ? savedLocale : 'en');
languages.hidden = false;
form.hidden = false;
