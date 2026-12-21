// The six "For employers" links; shown in the desktop dropdown and in the small-screen menu.
import { lang, t } from '../state.js';

const ITEMS = [
  { cls: 'emp-link',            tpl: '/business',  key: 'empAccess' },
  { cls: 'emp-link emp-strong', site: 'business/prices', key: 'empPrices' },
  { cls: 'emp-link',            href: 'https://talent360.dreamjobs.ro/', key: 'empPremium' },
  { cls: 'emp-link',            href: 'https://lovableworkplaces.ro/',   key: 'empAward' },
  { cls: 'emp-btn emp-btn-o',   tpl: '',           key: 'empLogin' },
  { cls: 'emp-btn emp-btn-r',   tpl: '/register',  key: 'empRegister' }
];

export default {
  name: 'EmployerLinks',
  setup() {
    const href = it => it.href ?? (it.site != null ? `https://dreamjobs.ro/${lang.value}/${it.site}` : `https://dashboard.dreamjobs.ro/${lang.value}${it.tpl}`);
    // the pricing page opens in the same tab, everything else in a new one
    return { items: ITEMS, href, t, blank: it => it.site == null };
  },
  template: `
<a v-for="it in items" :key="it.key" :class="it.cls" :href="href(it)" :target="blank(it) ? '_blank' : null" :rel="blank(it) ? 'noopener' : null">{{ t(it.key) }}</a>
  `
};
