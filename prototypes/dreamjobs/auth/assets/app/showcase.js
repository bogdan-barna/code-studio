// Showcase cards: one scene every 4 s. Both cards share one tick counter, each shows `step % its scene count`.
// Switching role starts both cards over from the first scene.
import { ref, watch } from 'vue';
import { role, reduceMotion } from './state.js';

const STEP = 4000;
export const animated = !reduceMotion;
export const step = ref(0);

let timer;
function tick() { if (!document.hidden) step.value++; }
function restart() {
  clearInterval(timer);
  step.value = 0;
  if (animated) timer = setInterval(tick, STEP);
}

export function startShowcase() {
  restart();
  watch(role, restart, { flush: 'sync' });
}
