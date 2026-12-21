// Submit button with the busy spinner, and the status line under it.
import { copy, t } from '../state.js';

export default {
  name: 'PrimaryButton',
  props: { busy: Boolean },
  setup() { return { copy }; },
  template: `
<button class="primary" :class="{ busy }" type="submit" :disabled="busy">
  <span class="sw">{{ copy.submit }}</span>
  <span class="spin" aria-hidden="true"></span>
  <svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
</button>
  `
};
