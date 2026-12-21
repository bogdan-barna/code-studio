// Left column: heading, account type, social buttons and the form itself.
import { page, copy, copyRole, t } from '../state.js';
import RoleSwitch from './RoleSwitch.js';
import LoginForm from './LoginForm.js';
import RegisterForm from './RegisterForm.js';

export default {
  name: 'AuthColumn',
  components: { RoleSwitch, LoginForm, RegisterForm },
  setup() { return { page, copy, copyRole, t }; },
  template: `
<section class="form-col">
  <div class="form-wrap" data-enter>
    <h1>{{ t(page === 'login' ? 'welcome' : 'regTitle') }}</h1>
    <p class="lede sw">{{ copy.lede }}</p>

    <RoleSwitch />

    <div class="social">
      <button class="soc" type="button"><img src="assets/linkedin.svg" alt=""><span>{{ t(page === 'login' ? 'liIn' : 'liCont') }}</span></button>
      <button class="soc" type="button"><img src="assets/google.svg" alt=""><span>{{ t(page === 'login' ? 'gIn' : 'gCont') }}</span></button>
    </div>
    <p class="or">{{ t('or') }}</p>

    <LoginForm v-if="page === 'login'" />
    <RegisterForm v-else />

    <p class="signup" v-if="page === 'login'"><span class="sw">{{ copy.signupq }}</span> <a :href="'register.html#' + copyRole" class="sw">{{ copy.signup }}</a></p>
    <p class="signup" v-else><span>{{ t('haveAcc') }}</span> <a :href="'index.html#' + copyRole" class="sw">{{ copy.loginLink }}</a></p>
  </div>
</section>
  `
};
