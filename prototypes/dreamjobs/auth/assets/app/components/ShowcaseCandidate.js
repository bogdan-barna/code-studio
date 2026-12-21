// Job-seeker showcase card: six scenes (CV builder, cover letter, jobs, map, company, salary calculator).
import { t } from '../state.js';
import { animated } from '../showcase.js';
import RoMap from './RoMap.js';

export default {
  name: 'ShowcaseCandidate',
  components: { RoMap },
  props: { cur: { type: Number, required: true } },
  setup() { return { t, animated }; },
  template: `
<div class="showcase cand">
  <div class="sx-back"></div>
  <div class="sx">
    <div class="sx-tabs">
      <i style="--d:0s" :class="{ on: cur === 0 }"><svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><circle cx="10" cy="12" r="2"/><path d="M7 18c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4"/></svg></i>
      <i style="--d:4s" :class="{ on: cur === 1 }"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></i>
      <i style="--d:8s" :class="{ on: cur === 2 }"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></i>
      <i :class="{ on: cur === 3 }"><svg viewBox="0 0 24 24"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg></i>
      <i style="--d:12s" :class="{ on: cur === 4 }"><svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-4h4v4"/></svg></i>
      <i style="--d:16s" :class="{ on: cur === 5 }"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h4"/></svg></i>
      <span class="sx-prog" :class="{ run: animated }" :key="cur"></span>
    </div>
    <div class="sx-body">
      <div class="scn" style="--d:0s" :class="{ on: cur === 0 }">
        <div class="sx-t"><b>{{ t('c1Title') }}</b><span class="ai"><svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/></svg>AI</span></div>
        <div class="cv-head rv" style="--s:.1s"><span class="av">MP</span><span class="nm">Maria Pop<small>{{ t('vSales') }}</small></span><span class="badge ok">{{ t('c1Ready') }}</span></div>
        <div class="cv-sec"><small>{{ t('c1Exp') }}</small><div class="bars"><i style="--w:94%"></i><i style="--w:72%"></i></div></div>
        <div class="cv-sec"><small>{{ t('c1Edu') }}</small><div class="bars"><i style="--w:84%"></i><i style="--w:58%"></i></div></div>
      </div>
      <div class="scn" style="--d:4s" :class="{ on: cur === 1 }">
        <div class="sx-t"><b>{{ t('c2Title') }}</b><span class="ai"><svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/></svg>AI</span></div>
        <p class="rv strong" style="--s:.2s">{{ t('c2Greet') }}</p>
        <p class="rv" style="--s:.6s">{{ t('c2Body') }}</p>
        <div class="bars"><i style="--w:96%"></i><i style="--w:88%"></i><i style="--w:64%"></i></div>
        <div class="sc-foot"><span class="tone"><span>{{ t('c2Tone') }}</span>: <b>{{ t('c2ToneV') }}</b></span><span class="badge ok">{{ t('c2Ready') }}</span></div>
      </div>
      <div class="scn" style="--d:8s" :class="{ on: cur === 2 }">
        <div class="sx-t"><b>{{ t('c3Title') }}</b><span class="badge">{{ t('c3Count') }}</span></div>
        <ul class="jobs">
          <li style="--s:.1s"><span class="lg l1">NL</span><span class="nm"><span>{{ t('vSales') }}</span><small>{{ t('c3a') }}</small></span><em>{{ t('s1') }}</em></li>
          <li style="--s:.3s"><span class="lg l2">BW</span><span class="nm"><span>{{ t('vPost') }}</span><small>{{ t('c3b') }}</small></span><em>{{ t('s2') }}</em></li>
          <li style="--s:.5s"><span class="lg l3">HA</span><span class="nm"><span>{{ t('vRec') }}</span><small>{{ t('c3c') }}</small></span><em>{{ t('s3') }}</em></li>
        </ul>
      </div>
      <div class="scn" :class="{ on: cur === 3 }">
        <div class="sx-t"><b>{{ t('mapTitleC') }}</b><span class="badge">{{ t('mapBadge') }}</span></div>
        <RoMap />
        <div class="cities"><em class="pill" style="--s:1.2s">{{ t('cB') }}</em><em class="pill" style="--s:1.3s">{{ t('cC') }}</em><em class="pill" style="--s:1.4s">{{ t('cI') }}</em><em class="pill" style="--s:1.5s">{{ t('cT') }}</em></div>
      </div>
      <div class="scn" style="--d:12s" :class="{ on: cur === 4 }">
        <div class="co rv" style="--s:.1s"><span class="lg dj big"><i class="djm"></i></span><span class="nm">DreamJobs<small>{{ t('c4Sub') }}</small></span></div>
        <div class="gr rv" style="--s:.35s"><b>{{ t('rating') }}</b><span class="stars" style="--v:92%"></span><small><span>{{ t('reviews') }}</span></small></div>
        <div class="st"><div><b>250+</b><small>{{ t('c4Emp') }}</small></div><div><b>18</b><small>{{ t('c4Jobs') }}</small></div></div>
        <div class="tags"><em style="--s:.7s">{{ t('tag1') }}</em><em style="--s:.85s">{{ t('tag2') }}</em><em style="--s:1s">{{ t('tag3') }}</em></div>
      </div>
      <div class="scn" style="--d:16s" :class="{ on: cur === 5 }">
        <div class="sx-t"><b>{{ t('c5Title') }}</b></div>
        <div class="calc">
          <div class="rv" style="--s:.1s"><span>{{ t('c5Gross') }}</span><b>{{ t('c5g') }}</b></div>
          <div class="split"><i class="net"></i><i class="tax"></i></div>
          <div class="rv" style="--s:.5s"><span class="k net">{{ t('c5Tax') }}</span><b>{{ t('c5t') }}</b></div>
          <div class="rv hl" style="--s:.8s"><span>{{ t('c5Net') }}</span><b>{{ t('c5n') }}</b></div>
        </div>
      </div>
    </div>
  </div>
</div>
  `
};
