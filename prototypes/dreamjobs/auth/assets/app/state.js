// Shared state of the login / register pages: language, account type (role) and the texts for both.
// One page = one app, so plain module-level refs are enough (no store library needed).
import { ref, computed, watchEffect } from 'vue';
import { UI, PAGES, LANGS } from './i18n.js';

export { LANGS };
export const page = window.AUTH_PAGE || 'login';   // 'login' | 'register'
const PAGE = PAGES[page];

export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- language ---- */
let initialLang = 'ro';
try {
  const l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('dj-lang');
  if (UI[l]) initialLang = l;
} catch (e) {}
export const lang = ref(initialLang);
export const t = k => UI[lang.value][k] ?? UI.ro[k] ?? '';

export function setLang(l) {
  if (l === lang.value || !UI[l]) return;
  lang.value = l;
  try { localStorage.setItem('dj-lang', l); } catch (e) {}
  // a ?lang= in the address would win over the choice on the next reload, so keep it in step
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) { url.searchParams.set('lang', l); history.replaceState(null, '', url); }
}

/* ---- role: candidate | employer ----
   `role` flips at once (colours, figures, the sliding pill); `copyRole` follows 180 ms later,
   after the old texts have faded out, and drives every text that depends on the role. */
let start = location.hash.slice(1);
if (!PAGE.ro[start]) { try { start = localStorage.getItem('dj-role'); } catch (e) {} }
const first = PAGE.ro[start] ? start : 'candidate';
export const role = ref(first);
export const copyRole = ref(first);
export const swapping = ref(false);

let swapTimer;
export function setRole(next) {
  if (next === role.value) return;
  role.value = next;
  swapping.value = true;
  clearTimeout(swapTimer);
  swapTimer = setTimeout(() => { copyRole.value = next; swapping.value = false; }, reduceMotion ? 0 : 180);
  try { localStorage.setItem('dj-role', next); } catch (e) {}
  history.replaceState(null, '', '#' + next);
}

/* #candidate / #employer typed into the address bar (or a link to the same page) switch the role too */
addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (PAGE.ro[h]) setRole(h);
});

/* texts that change with the role (heading, lede, button, perks …) */
export const copy = computed(() => PAGE[lang.value][copyRole.value]);

/* the page chrome that lives outside the Vue tree: <html lang>, <title>, <body data-role> */
export function bindDocument() {
  watchEffect(() => {
    document.documentElement.lang = lang.value;
    document.title = t(page === 'login' ? 'titleLogin' : 'titleReg');
  });
  watchEffect(() => {
    document.body.dataset.role = role.value;
    document.body.classList.toggle('swapping', swapping.value);
  });
}
