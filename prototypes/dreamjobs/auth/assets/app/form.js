// Form logic shared by the login and register forms.
// Validation runs on blur and on submit; an error clears as soon as the value is fixed.
// Errors are kept as dictionary keys, so they switch language together with the page.
import { reactive, ref, computed, nextTick } from 'vue';

const PW = {
  len: v => v.length >= 8,
  up:  v => /\p{Lu}/u.test(v),
  low: v => /\p{Ll}/u.test(v),
  num: v => /\d/.test(v),
  sym: v => /[^\p{L}\p{N}\s]/u.test(v)
};
export const PW_RULES = Object.keys(PW);   // len, up, low, num, sym — the order of the checklist

/* defs: [{ id, rule, type?, msg?, match?, enabled? }] in the order they appear on the page */
export function useAuthForm(defs) {
  const def = Object.fromEntries(defs.map(d => [d.id, d]));
  const fields = reactive(Object.fromEntries(defs.map(d => [d.id, { value: '', checked: false, err: '', validated: false }])));

  const pwMet = v => Object.fromEntries(PW_RULES.map(k => [k, PW[k](v)]));
  const RULES = {
    required: (v, d) => v ? '' : d.msg,
    email: v => !v ? 'emailEmpty' : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'emailBad'),
    strong: v => !v ? 'strongEmpty' : (Object.values(pwMet(v)).every(Boolean) ? '' : 'strongBad'),
    match: (v, d) => !v ? 'matchEmpty' : (v === fields[d.match].value ? '' : 'matchBad'),
    checked: (v, d, f) => f.checked ? '' : d.msg
  };

  function validate(id) {
    const d = def[id], f = fields[id];
    f.err = RULES[d.rule](d.type === 'password' ? f.value : f.value.trim(), d, f);
    f.validated = true;
    return !f.err;
  }
  const enabled = id => !def[id].enabled || def[id].enabled();

  /* password checklist: neutral circles before typing; once typing (or after a submit) a tick or a cross */
  const pwForce = ref(false);
  const pwShow = computed(() => pwForce.value || (fields.pass?.value.length ?? 0) > 0);
  const pwRule = k => !pwShow.value ? '' : (PW[k](fields.pass.value) ? 'met' : 'miss');

  function onInput(id, value) {
    const f = fields[id];
    if (typeof value === 'boolean') f.checked = value; else f.value = value;
    if (id === 'pass') pwForce.value = false;
    if (f.err) validate(id);
    // retyping the first password re-checks the confirmation
    for (const d of defs) if (d.match === id && fields[d.id].err) validate(d.id);
  }
  function onBlur(id) { if (fields[id].value) validate(id); }

  const busy = ref(false), statusShown = ref(false);
  async function submit() {
    const ok = defs.filter(d => enabled(d.id)).map(d => validate(d.id)).every(Boolean);
    pwForce.value = true;
    if (!ok) {
      const first = defs.find(d => fields[d.id].err).id;
      await nextTick();                       // let the error lines appear first, then focus the first field with one
      document.getElementById(first).focus();
      return;
    }
    busy.value = true; statusShown.value = false;
    setTimeout(() => { busy.value = false; statusShown.value = true; }, 1200);
  }

  return { fields, enabled, onInput, onBlur, submit, busy, statusShown, pwRule };
}
