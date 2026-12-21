// "Candidate | Employer" pill. The coloured thumb slides under the labels; `.hi` is a white copy of the
// labels, clipped to the thumb, so the text turns white exactly where the colour is.
import { ref } from 'vue';
import { role, copyRole, t, setRole } from '../state.js';

const ROLES = [
  { id: 'candidate', label: 'cand', sub: 'candSub',
    icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>' },
  { id: 'employer', label: 'emp', sub: 'empSub',
    icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>' }
];

const RoleLabel = {
  props: { r: { type: Object, required: true } },
  setup() { return { t }; },
  template: `<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" v-html="r.icon"></svg></span><span><b>{{ t(r.label) }}</b><small>{{ t(r.sub) }}</small></span>`
};

export default {
  name: 'RoleSwitch',
  components: { RoleLabel },
  setup() {
    const group = ref(null);
    function onKey(e) {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const next = role.value === 'candidate' ? 'employer' : 'candidate';
      setRole(next);
      group.value.querySelector(`[data-role-btn="${next}"]`).focus();
    }
    return { t, ROLES, copyRole, setRole, group, onKey };
  },
  template: `
<div class="role" role="radiogroup" :aria-label="t('roleGroup')" ref="group" @keydown="onKey">
  <span class="thumb" aria-hidden="true"></span>
  <button v-for="r in ROLES" :key="r.id" type="button" role="radio" :data-role-btn="r.id" :aria-checked="String(copyRole === r.id)" :tabindex="copyRole === r.id ? 0 : -1" @click="setRole(r.id)">
    <RoleLabel :r="r" />
  </button>
  <div class="hi" aria-hidden="true"><span v-for="r in ROLES" :key="r.id"><RoleLabel :r="r" /></span></div>
</div>
  `
};
