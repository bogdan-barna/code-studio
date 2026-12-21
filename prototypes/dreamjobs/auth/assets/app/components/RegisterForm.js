import { t, copy, copyRole } from '../state.js';
import { useAuthForm, PW_RULES } from '../form.js';
import AuthField from './AuthField.js';
import PrimaryButton from './PrimaryButton.js';

const PW_KEYS = { len: 'rLen', up: 'rUp', low: 'rLow', num: 'rNum', sym: 'rSym' };

export default {
  name: 'RegisterForm',
  components: { AuthField, PrimaryButton },
  setup() {
    const isEmployer = () => copyRole.value === 'employer';   // the company field only exists for employers
    const form = useAuthForm([
      { id: 'company', rule: 'required', msg: 'companyMsg', enabled: isEmployer },
      { id: 'last', rule: 'required', msg: 'lastMsg' },
      { id: 'first', rule: 'required', msg: 'firstMsg' },
      { id: 'email', rule: 'email' },
      { id: 'pass', rule: 'strong', type: 'password' },
      { id: 'pass2', rule: 'match', type: 'password', match: 'pass' },
      { id: 'terms', rule: 'checked', msg: 'termsMsg' }
    ]);
    return {
      t, copy, form, copyRole, PW_RULES, PW_KEYS,
      terms: form.fields.terms,
      // the links inside the terms text are placeholders in this prototype
      noLinkJump: e => { if (e.target.closest('a')) e.preventDefault(); }
    };
  },
  template: `
<form id="register" novalidate @submit.prevent="form.submit()">
  <div class="collapse" :class="{ off: copyRole !== 'employer' }"><div>
    <AuthField :form="form" id="company" name="company" autocomplete="organization" :label="t('company')" />
  </div></div>

  <div class="two">
    <AuthField :form="form" id="last" name="last" autocomplete="family-name" :label="t('last')" />
    <AuthField :form="form" id="first" name="first" autocomplete="given-name" :label="t('first')" />
  </div>

  <AuthField :form="form" id="email" name="email" type="email" autocomplete="email" inputmode="email" label-class="sw" :label="copy.emailLabel" />

  <AuthField :form="form" id="pass" name="password" type="password" autocomplete="new-password" describedby="e-pass pw-rules" :label="t('pass')">
    <ul class="pw-rules" id="pw-rules" :aria-label="t('rulesAria')">
      <li v-for="k in PW_RULES" :key="k" :class="form.pwRule(k)">{{ t(PW_KEYS[k]) }}</li>
    </ul>
  </AuthField>

  <AuthField :form="form" id="pass2" name="password2" type="password" autocomplete="new-password" :label="t('pass2')" />

  <div class="f f-reg-terms" :class="{ bad: !!terms.err }">
    <label class="terms"><input type="checkbox" id="terms" aria-describedby="e-terms" :aria-invalid="terms.validated ? String(!!terms.err) : null" :checked="terms.checked" @change="form.onInput('terms', $event.target.checked)">
      <span v-html="t('termsHtml')" @click="noLinkJump"></span></label>
    <p class="err" id="e-terms" role="alert">{{ terms.err ? t(terms.err) : '' }}</p>
  </div>

  <PrimaryButton :busy="form.busy.value" />
  <p class="status" id="status" aria-live="polite">{{ form.statusShown.value ? t('proto') : '' }}</p>
</form>
  `
};
