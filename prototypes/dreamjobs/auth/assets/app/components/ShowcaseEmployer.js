// Employer showcase card: seven scenes (company profile, job ad, map, promotion, candidates, CV database, performance).
import { t } from '../state.js';
import { animated } from '../showcase.js';
import RoMap from './RoMap.js';

export default {
  name: 'ShowcaseEmployer',
  components: { RoMap },
  props: { cur: { type: Number, required: true } },
  setup() { return { t, animated }; },
  template: `
<div class="showcase emp">
  <div class="sx-back"></div>
  <div class="sx">
    <div class="sx-tabs">
      <i style="--d:0s" :class="{ on: cur === 0 }"><svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-4h4v4"/></svg></i>
      <i style="--d:4s" :class="{ on: cur === 1 }"><svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg></i>
      <i :class="{ on: cur === 2 }"><svg viewBox="0 0 24 24"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg></i>
      <i :class="{ on: cur === 3 }"><svg viewBox="0 0 24 24"><path d="M4 10v4h3l6 4V6L7 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg></i>
      <i style="--d:8s" :class="{ on: cur === 4 }"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c.8-3.4 3.2-5.5 6-5.5s5.2 2.1 6 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.6.8 2.7 2.6 3 5.2"/></svg></i>
      <i :class="{ on: cur === 5 }"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg></i>
      <i style="--d:12s" :class="{ on: cur === 6 }"><svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16"/><path d="m7 15 4-4 3 3 5-6"/></svg></i>
      <span class="sx-prog" :class="{ run: animated }" :key="cur"></span>
    </div>
    <div class="sx-body">
      <div class="scn" style="--d:0s" :class="{ on: cur === 0 }">
        <div class="sx-t"><b>{{ t('scProfile') }}</b><span class="ai"><svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/></svg>AI</span></div>
        <div class="url"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg><span class="rv" style="--s:0s">dreamjobs.ro</span></div>
        <div class="co rv" style="--s:.4s"><span class="lg dj big"><i class="djm"></i></span><span class="nm">DreamJobs<small>{{ t('scD1') }}</small></span></div>
        <p class="rv" style="--s:.8s">{{ t('scD2') }}</p>
        <div class="tags"><em style="--s:1.1s">{{ t('tag1') }}</em><em style="--s:1.25s">{{ t('tag2') }}</em><em style="--s:1.4s">{{ t('tag3') }}</em></div>
      </div>
      <div class="scn" style="--d:4s" :class="{ on: cur === 1 }">
        <div class="sx-t"><b>{{ t('scAd') }}</b><span class="ai"><svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/></svg><span>{{ t('scAi') }}</span></span></div>
        <dl class="kv">
          <div class="rv" style="--s:.2s"><dt>{{ t('kPost') }}</dt><dd>{{ t('vPost') }}</dd></div>
          <div class="rv" style="--s:.4s"><dt>{{ t('kLoc') }}</dt><dd>{{ t('vLoc') }}</dd></div>
          <div class="rv" style="--s:.6s"><dt>{{ t('kSal') }}</dt><dd>{{ t('vSal') }}</dd></div>
          <div class="rv" style="--s:.8s"><dt>{{ t('kProg') }}</dt><dd>{{ t('vProg') }}</dd></div>
        </dl>
        <span class="pub"><span class="p1">{{ t('publish') }}</span><span class="p2"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg><span>{{ t('published') }}</span></span></span>
      </div>
      <div class="scn" :class="{ on: cur === 2 }">
        <div class="sx-t"><b>{{ t('mapTitleE') }}</b><span class="badge">{{ t('mapBadge') }}</span></div>
        <RoMap />
        <div class="cities"><em class="pill" style="--s:1.2s">{{ t('cB') }}</em><em class="pill" style="--s:1.3s">{{ t('cC') }}</em><em class="pill" style="--s:1.4s">{{ t('cI') }}</em><em class="pill" style="--s:1.5s">{{ t('cT') }}</em></div>
      </div>
      <div class="scn" :class="{ on: cur === 3 }">
        <div class="sx-t"><b>{{ t('prTitle') }}</b><span class="badge ok">{{ t('prBadge') }}</span></div>
        <div class="fun">
          <div class="rv" style="--s:.1s"><span>{{ t('prViews') }}</span><i style="--w:100%"></i><b>{{ t('prN1') }}</b></div>
          <div class="rv" style="--s:.3s"><span>{{ t('prClicks') }}</span><i style="--w:58%"></i><b>{{ t('prN2') }}</b></div>
          <div class="rv" style="--s:.5s"><span>{{ t('prApps') }}</span><i style="--w:30%"></i><b>{{ t('prN3') }}</b></div>
        </div>
        <div class="chn"><em class="pill" style="--s:.9s;--cc:#1877F2">Facebook</em><em class="pill" style="--s:1s;--cc:#E1306C">Instagram</em><em class="pill" style="--s:1.1s;--cc:#34A853">Google</em><em class="pill" style="--s:1.2s;--cc:#111">TikTok</em></div>
        <div class="cpc rv" style="--s:1.3s"><span>{{ t('prCpc') }}</span><b>&minus;63%</b></div>
      </div>
      <div class="scn" style="--d:8s" :class="{ on: cur === 4 }">
        <div class="sx-t"><b>{{ t('scCands') }}</b><span class="badge">{{ t('newCnt') }}</span></div>
        <ul class="cl">
          <li style="--s:.1s"><span class="av">AM</span><span class="nm">Andrei M.<small>{{ t('vPost') }}</small></span><span class="ring" style="--p:92;--c:#10B981"><svg viewBox="0 0 36 36"><circle class="bg" cx="18" cy="18" r="15.5"/><circle class="fg" cx="18" cy="18" r="15.5" pathLength="100"/></svg><b>92%</b></span></li>
          <li style="--s:.3s"><span class="av">IR</span><span class="nm">Ioana R.<small>{{ t('vPost') }}</small></span><span class="ring" style="--p:78;--c:#2B64FF"><svg viewBox="0 0 36 36"><circle class="bg" cx="18" cy="18" r="15.5"/><circle class="fg" cx="18" cy="18" r="15.5" pathLength="100"/></svg><b>78%</b></span></li>
          <li style="--s:.5s"><span class="av">VC</span><span class="nm">Vlad C.<small>{{ t('vRec') }}</small></span><span class="ring" style="--p:61;--c:#F5B000"><svg viewBox="0 0 36 36"><circle class="bg" cx="18" cy="18" r="15.5"/><circle class="fg" cx="18" cy="18" r="15.5" pathLength="100"/></svg><b>61%</b></span></li>
        </ul>
      </div>
      <div class="scn" :class="{ on: cur === 5 }">
        <div class="sx-t"><b>{{ t('dbTitle') }}</b><span class="badge">{{ t('dbBadge') }}</span></div>
        <ul class="cl db">
          <li style="--s:.1s"><span class="av">AM</span><span class="nm"><span class="bl">Andrei Marin</span><small>{{ t('db1') }}</small></span><span class="lk"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span></li>
          <li style="--s:.3s"><span class="av">ED</span><span class="nm"><span class="bl">Elena Dobre</span><small>{{ t('db2') }}</small></span><span class="lk"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span></li>
          <li style="--s:.5s"><span class="av">MS</span><span class="nm"><span class="bl">Mihai Stan</span><small>{{ t('db3') }}</small></span><span class="lk"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span></li>
        </ul>
        <span class="pub"><span class="p1">{{ t('dbBuy') }}</span><span class="p2"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg><span>{{ t('dbDone') }}</span></span></span>
      </div>
      <div class="scn" style="--d:12s" :class="{ on: cur === 6 }">
        <div class="sx-t"><b>{{ t('scPerf') }}</b><span class="badge ok">{{ t('active') }}</span></div>
        <div class="st"><div><b>1.280</b><small>{{ t('views') }}</small><em>+18%</em></div><div><b>64</b><small>{{ t('applies') }}</small><em>+9</em></div></div>
        <div class="chart-w"><svg class="chart" viewBox="0 0 260 60" preserveAspectRatio="none"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10B981" stop-opacity=".30"/><stop offset="1" stop-color="#10B981" stop-opacity="0"/></linearGradient></defs><path class="grid" d="M0 15H260M0 30H260M0 45H260" stroke="#EEF0F4" stroke-dasharray="3 4" fill="none"/><path class="ar" d="M0 52 C30 48 45 40 70 42 S110 30 135 32 S175 18 200 20 S240 6 260 4 V60 H0Z" fill="url(#cg)"/><path class="ln" d="M0 52 C30 48 45 40 70 42 S110 30 135 32 S175 18 200 20 S240 6 260 4" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" pathLength="100" vector-effect="non-scaling-stroke"/></svg><i class="end"></i></div>
      </div>
    </div>
  </div>
</div>
  `
};
