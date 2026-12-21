// One labelled text input with its error line; password fields get the show/hide eye button.
import { ref } from 'vue';
import { t } from '../state.js';

export default {
  name: 'AuthField',
  props: {
    form: { type: Object, required: true },
    id: { type: String, required: true },
    name: String,
    type: { type: String, default: 'text' },
    autocomplete: String,
    inputmode: String,
    label: String,            // text of the label (already translated)
    labelClass: String,
    describedby: String,
    rootId: String
  },
  setup(props) {
    const shown = ref(false);   // password visible
    return { t, shown, f: props.form.fields[props.id] };
  },
  template: `
<div class="f" :class="{ bad: !!f.err }" :id="rootId">
  <div class="in" :class="{ pw: type === 'password' }">
    <input placeholder=" " :id="id" :name="name" :type="type === 'password' && shown ? 'text' : type" :autocomplete="autocomplete" :inputmode="inputmode"
      :aria-describedby="describedby || 'e-' + id" :aria-invalid="f.validated ? String(!!f.err) : null" :disabled="!form.enabled(id)"
      :value="f.value" @input="form.onInput(id, $event.target.value)" @blur="form.onBlur(id)"><label class="fl-l" :class="labelClass" :for="id">{{ label }}</label>
    <button v-if="type === 'password'" class="eye" type="button" :aria-pressed="String(shown)" :aria-label="t(shown ? 'hidePw' : 'showPw')" @click="shown = !shown">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M4 4l16 16" :style="{ display: shown ? '' : 'none' }"/></svg>
    </button>
  </div>
  <p class="err" :id="'e-' + id" role="alert">{{ f.err ? t(f.err) : '' }}</p>
  <slot />
</div>
  `
};
