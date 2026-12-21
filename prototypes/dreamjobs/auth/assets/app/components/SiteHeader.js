// Top bar: logo, site links, "For employers" dropdown, language menu, link to the other auth page,
// and the burger menu that replaces the links on small screens.
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { page, lang, copyRole, t, setLang, LANGS } from '../state.js';
import EmployerLinks from './EmployerLinks.js';

const SITE_LINKS = [
  { path: 'jobs', key: 'navJobs' },
  { path: 'companies', key: 'navCompanies' },
  { path: 'blog', key: 'navBlog' },
  { path: 'podcasts', key: 'navPodcast' }
];

export default {
  name: 'SiteHeader',
  components: { EmployerLinks },
  setup() {
    const empOpen = ref(false), subOpen = ref(false), menuOpen = ref(false), langOpen = ref(false);
    const empBox = ref(null), empBtn = ref(null), burger = ref(null), siteMenu = ref(null);
    const langBox = ref(null), langBtn = ref(null), langPop = ref(null);

    const siteUrl = path => `https://dreamjobs.ro/${lang.value}${path ? '/' + path : ''}`;
    const current = () => LANGS.find(l => l.id === lang.value);

    async function toggleLang() {
      langOpen.value = !langOpen.value;
      if (langOpen.value) { await nextTick(); langPop.value.querySelector('[aria-checked="true"]').focus(); }
    }
    function pickLang(id) { setLang(id); langOpen.value = false; langBtn.value.focus(); }
    function langKeys(e) {
      const items = [...langPop.value.querySelectorAll('button')], i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    }

    // outside click / Escape close whatever is open
    function onClick(e) {
      if (empOpen.value && !empBox.value.contains(e.target)) empOpen.value = false;
      if (menuOpen.value && !siteMenu.value.contains(e.target) && !burger.value.contains(e.target)) menuOpen.value = false;
      if (langOpen.value && !langBox.value.contains(e.target)) langOpen.value = false;
    }
    function onKey(e) {
      if (e.key !== 'Escape') return;
      if (menuOpen.value) { menuOpen.value = false; burger.value.focus(); }
      if (empOpen.value) { empOpen.value = false; empBtn.value.focus(); }
      if (langOpen.value) { langOpen.value = false; langBtn.value.focus(); }
    }
    const wide = matchMedia('(min-width:1160px)');
    const onWide = e => { if (e.matches) menuOpen.value = false; };
    onMounted(() => { document.addEventListener('click', onClick); document.addEventListener('keydown', onKey); wide.addEventListener('change', onWide); });
    onBeforeUnmount(() => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); });

    return {
      page, t, copyRole, LANGS, links: SITE_LINKS, siteUrl, current, lang,
      empOpen, subOpen, menuOpen, langOpen, empBox, empBtn, burger, siteMenu, langBox, langBtn, langPop,
      toggleLang, pickLang, langKeys,
      // Tab out of a menu closes it. Only when focus lands somewhere else on the page: Safari does not
      // focus buttons and links on click, so a null target must not close the menu before the click lands.
      empFocusOut: e => { if (e.relatedTarget && !empBox.value.contains(e.relatedTarget)) empOpen.value = false; },
      langFocusOut: e => { if (e.relatedTarget && !langBox.value.contains(e.relatedTarget)) langOpen.value = false; }
    };
  },
  template: `
<header class="top">
  <a class="logo-link" :href="siteUrl('')"><img class="logo" src="assets/logo.png" alt="DreamJobs.ro"></a>
  <div class="top-c">
  <nav class="site-nav" :aria-label="t('navLabel')">
    <a v-for="l in links" :key="l.path" :href="siteUrl(l.path)">{{ t(l.key) }}</a>
    <a class="nav-new" :href="siteUrl('cv-generator')"><span class="new-badge">{{ t('navNew') }}</span><span>{{ t('navCv') }}</span></a>
    <div class="emp-dd" ref="empBox" @focusout="empFocusOut"><button type="button" class="nav-emp emp-trigger" ref="empBtn" :aria-expanded="String(empOpen)" aria-controls="empPop" @click="empOpen = !empOpen"><span>{{ t('navEmployers') }}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="emp-pop" id="empPop" :hidden="!empOpen">
        <EmployerLinks />
      </div>
    </div>
  </nav>
  <div class="lang" ref="langBox" @focusout="langFocusOut"><button type="button" class="lang-btn" ref="langBtn" aria-haspopup="menu" :aria-expanded="String(langOpen)" :aria-label="t('langLabel')" @click="toggleLang"><img class="flag" :src="current().flag" alt=""><svg class="caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="lang-pop" role="menu" ref="langPop" :hidden="!langOpen" @keydown="langKeys"><button v-for="l in LANGS" :key="l.id" type="button" role="menuitemradio" :data-lang-id="l.id" :aria-checked="String(l.id === lang)" @click="pickLang(l.id)"><img :src="l.flag" alt=""><span>{{ l.name }}</span><i v-if="l.id === lang" class="dot"></i></button></div></div>
  </div>
  <div class="top-r" v-if="page === 'login'"><span>{{ t('noAcc') }}</span><a class="btn-ghost go" :href="'register.html#' + copyRole"><span>{{ t('createAcc') }}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
  <div class="top-r" v-else><span>{{ t('haveAcc') }}</span><a class="btn-ghost" :href="'index.html#' + copyRole">{{ t('loginBtn') }}</a></div>
  <button type="button" class="burger" ref="burger" :aria-expanded="String(menuOpen)" aria-controls="siteMenu" :aria-label="t('menu')" @click="menuOpen = !menuOpen"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div class="site-menu" id="siteMenu" ref="siteMenu" :hidden="!menuOpen">
    <a v-for="l in links" :key="l.path" :href="siteUrl(l.path)">{{ t(l.key) }}</a>
    <a :href="siteUrl('cv-generator')"><span>{{ t('navCv') }}</span><span class="new-badge">{{ t('navNew') }}</span></a>
    <button type="button" class="nav-emp emp-trigger-m" :aria-expanded="String(subOpen)" aria-controls="empSub" @click="subOpen = !subOpen"><span>{{ t('navEmployers') }}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
    <div class="emp-sub" id="empSub" :hidden="!subOpen">
      <EmployerLinks />
    </div>
  </div>
</header>
  `
};
