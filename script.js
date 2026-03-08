let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;

  // Update button states
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-hi').classList.toggle('active', lang === 'hi');

  // Update all translatable elements
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.textContent = text;
  });

  // Update lang attribute for correct font rendering
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
}
