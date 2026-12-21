// Right-hand coloured stage: heading + perks, the illustrated figures and the two showcase cards.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { copy } from '../state.js';
import { step } from '../showcase.js';
import ShowcaseCandidate from './ShowcaseCandidate.js';
import ShowcaseEmployer from './ShowcaseEmployer.js';

/* ?colors=… preview: job-seeker figures wear DreamJobs blue on the red background (see the <head> script) */
const swapped = document.documentElement.classList.contains('swap');
const BLUE = {
  'candidate-man.svg': 'candidate-man-blue.svg', 'candidate-woman-red.svg': 'candidate-woman-blue.svg',
  'employer-woman-solo.svg': 'employer-woman-solo-light.svg', 'employer-man-solo.svg': 'employer-man-solo-light.svg',
  'employer-tower.svg': 'employer-tower-light.svg'
};
const fig = name => 'assets/' + (swapped && BLUE[name] || name);

/* Employer stage: size the showcase card so it fits between the two people (no hand over the card) */
function useCardFit(card, woman, man) {
  const NATURAL = 300, MIN = .62, ALLOW = 15;   // card width at zoom 1; px the card may tuck in front of each figure
  let raf;
  function fit() {
    const c = card.value && card.value.$el, w = woman.value, m = man.value;
    if (!c || !w || !m) return;
    c.style.zoom = '';
    const cssZoom = parseFloat(getComputedStyle(c).zoom) || 1;
    const wr = w.getBoundingClientRect(), mr = m.getBoundingClientRect(), cr = c.getBoundingClientRect();
    if (!wr.width || !mr.width || !cr.width) return;
    const centre = (cr.left + cr.right) / 2;
    const half = Math.min(centre - (wr.right - ALLOW), (mr.left + ALLOW) - centre);
    const z = Math.max(MIN, Math.min(cssZoom, 2 * half / NATURAL));
    if (z < cssZoom) c.style.zoom = z.toFixed(3);
  }
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
  onMounted(() => {
    addEventListener('resize', schedule);
    // the figures have a fixed height but their width comes from the image, so measure again once each one has loaded
    [woman.value.querySelector('img'), man.value].forEach(img => { if (!img.complete) img.addEventListener('load', schedule); });
    schedule();
  });
  onBeforeUnmount(() => removeEventListener('resize', schedule));
}

export default {
  name: 'StagePanel',
  components: { ShowcaseCandidate, ShowcaseEmployer },
  setup() {
    const card = ref(null), woman = ref(null), man = ref(null);
    useCardFit(card, woman, man);
    return {
      copy, fig, card, woman, man,
      cand: computed(() => step.value % 6),
      emp: computed(() => step.value % 7)
    };
  },
  template: `
<aside class="stage" aria-hidden="true">
  <div class="stage-copy" data-enter="2">
    <h2 class="sw">{{ copy.h2 }}</h2>
    <ul class="perks" id="perks"><li v-for="p in copy.perks" :key="p"><span class="ck"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="m5 12 5 5 9-10"/></svg></span><span class="sw">{{ p }}</span></li></ul>
  </div>
  <div class="disc"></div>
  <div class="sky emp">
    <img v-for="k in 5" :key="k" :class="'cloud k' + k" src="assets/cloud.svg?v=108" alt="">
  </div>
  <div class="fig f-tower emp"><img class="tw" :src="fig('employer-tower.svg')" alt=""><img class="tw-cloud" src="assets/cloud.svg?v=108" alt=""></div>
  <img class="fig rocket cand" src="assets/rocket.svg?v=108" alt="">
  <div class="fig f-cand cand"><img :src="fig('candidate-man.svg')" alt=""></div>
  <div class="fig f-cwoman cand"><img :src="fig('candidate-woman-red.svg')" alt=""></div>
  <div class="fig f-woman emp" ref="woman"><img :src="fig('employer-woman-solo.svg')" alt=""></div>
  <ShowcaseCandidate :cur="cand" />
  <ShowcaseEmployer ref="card" :cur="emp" />
  <img class="fig f-man emp" ref="man" :src="fig('employer-man-solo.svg')" alt="">
</aside>
  `
};
