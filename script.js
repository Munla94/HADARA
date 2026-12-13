// ---------- Language (English / Arabic) ----------
const LANG_KEY = 'hadara-lang';
let lang = 'en';
const t = (key) => (window.I18N[lang] && window.I18N[lang][key]) ?? window.I18N.en[key] ?? '';

function setLanguage(next) {
  lang = window.I18N[next] ? next : 'en';
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      el.setAttribute(attr, t(key));
    });
  });

  // The toggle shows the *other* language, in that language
  const toggleBtn = document.querySelector('[data-lang-toggle]');
  toggleBtn.textContent = t('lang.switch');
  toggleBtn.lang = lang === 'ar' ? 'en' : 'ar';

  try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
}

const urlLang = new URLSearchParams(location.search).get('lang');
let savedLang = null;
try { savedLang = localStorage.getItem(LANG_KEY); } catch (_) {}
setLanguage(urlLang || savedLang || (navigator.language || '').startsWith('ar') && 'ar' || 'en');

document.querySelector('[data-lang-toggle]').addEventListener('click', () =>
  setLanguage(lang === 'ar' ? 'en' : 'ar')
);

// ---------- Nav: blurred background once the page is scrolled ----------
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Mobile menu ----------
const toggle = document.querySelector('.nav__toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav__links a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// ---------- Reveal sections as they scroll into view ----------
const revealEls = document.querySelectorAll('.section .container > *, .card, .steps li');
revealEls.forEach((el) => el.classList.add('reveal'));
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }),
  { threshold: 0.15 }
);
revealEls.forEach((el) => io.observe(el));

// ---------- Contact form ----------
// Opens the visitor's email app with the message pre-filled
// (no backend yet — swap for a form service or API when one exists)
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const v = (n) => f.elements.namedItem(n).value.trim();
  const body = `${t('form.name')}: ${v('name')}\n${t('form.email')}: ${v('email')}\n${t('form.phone')}: ${v('phone')}\n\n${v('message')}`;
  window.location.href = `mailto:Hashemalshawaf@gmail.com?subject=${encodeURIComponent(t('form.subject') + v('name'))}&body=${encodeURIComponent(body)}`;
  f.querySelector('.form__note').textContent = t('form.opening');
});

// WhatsApp chat opens with a short greeting in the current language
document.querySelector('[data-whatsapp]').addEventListener('click', (e) => {
  e.currentTarget.href = `https://wa.me/963992264455?text=${encodeURIComponent(t('contact.whatsappText'))}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
