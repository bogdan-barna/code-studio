// Dotted map of Romania with the animated city pins (used in both showcase cards).
import { RO_PATH, RO_DOTS, RO_PINS } from '../map-data.js';

const dots = Object.entries(RO_DOTS).flatMap(([y, xs]) => xs.map(x => ({ x, y })));
const pins = RO_PINS.map(([x, y, s]) => `--x:${x};--y:${y};--s:${s}s`);

export default {
  name: 'RoMap',
  setup() { return { path: RO_PATH, dots, pins }; },
  template: `
<div class="map"><svg viewBox="0 0 186 132" aria-hidden="true"><path class="ro" :d="path"/><g class="dots"><circle v-for="(d, i) in dots" :key="i" :cx="d.x" :cy="d.y" r="1.55"/></g></svg><i v-for="(p, i) in pins" :key="i" :style="p"></i></div>
  `
};
