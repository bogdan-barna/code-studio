import { t } from '../state.js';
import { useAuthForm } from '../form.js';
import AuthField from './AuthField.js';
import PrimaryButton from './PrimaryButton.js';

export default {
  name: 'LoginForm',
  components: { AuthField, PrimaryButton },
  setup() {
    const form = useAuthForm([
      { id: 'email', rule: 'email' },
      { id: 'pass', rule: 'required', type: 'password', msg: 'passMsg' }
    ]);
    return { t, form };
  },
  template: `
<form id="login" novalidate @submit.prevent="form.submit()">
  <AuthField :form="form" id="email" name="email" type="email" autocomplete="email" inputmode="email" root-id="f-email" :label="t('email')" />
  <AuthField :form="form" id="pass" name="password" type="password" autocomplete="current-password" root-id="f-pass" :label="t('pass')" />
  <div class="row-aux"><label class="remember"><input type="checkbox" checked> <span>{{ t('remember') }}</span></label><a class="link" href="#" @click.prevent>{{ t('forgot') }}</a></div>
  <PrimaryButton :busy="form.busy.value" />
  <button class="code-btn" type="button">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
    <span>{{ t('code') }}</span>
  </button>
  <p class="status" id="status" aria-live="polite">{{ form.statusShown.value ? t('proto') : '' }}</p>
</form>
  `
};
