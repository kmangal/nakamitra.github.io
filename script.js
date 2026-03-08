let currentLang = 'en';

document.addEventListener('DOMContentLoaded', () => {
  // Cache the English text content so data-en doesn't need to be in the HTML
  document.querySelectorAll('[data-hi]').forEach(el => {
    el.dataset.en = el.textContent.trim();
  });
});

function setLang(lang) {
  currentLang = lang;

  // Update button states
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-hi').classList.toggle('active', lang === 'hi');

  // Update all translatable elements
  document.querySelectorAll('[data-hi]').forEach(el => {
    el.textContent = el.dataset[lang];
  });

  // Update lang attribute for correct font rendering
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
}
