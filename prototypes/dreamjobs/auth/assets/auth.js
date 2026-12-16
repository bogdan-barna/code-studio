/* Shared logic for the DreamJobs login + register prototypes.
   The page sets window.AUTH_PAGE ('login' | 'register'); assets/i18n.js holds UI, PAGES and LANGS. */
{
const PAGE = window.PAGES[window.AUTH_PAGE];
let lang = 'ro';
try{ const l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('dj-lang'); if(window.UI[l]) lang = l; }catch(e){}
const T = k => window.UI[lang][k] ?? window.UI.ro[k] ?? '';
let COPY = PAGE[lang];
const body = document.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const check = '<span class="ck"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="m5 12 5 5 9-10"/></svg></span>';

function paint(role){
  const c = COPY[role];
  document.querySelectorAll('[data-t]').forEach(el=>{ if(c[el.dataset.t]!=null) el.textContent = c[el.dataset.t]; });
  const perks = document.getElementById('perks');
  if(perks) perks.innerHTML = c.perks.map(p=>`<li>${check}<span class="sw">${p}</span></li>`).join('');
  document.querySelectorAll('[data-role-btn]').forEach(b=>{
    const on = b.dataset.roleBtn===role;
    b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1;
  });
  // fields that only one role fills in
  document.querySelectorAll('[data-only]').forEach(el=>{
    const on = el.dataset.only===role;
    el.classList.toggle('off', !on);
    el.querySelectorAll('input').forEach(i=>{ i.disabled = !on; });
  });
  // links to the sibling page keep the chosen role
  document.querySelectorAll('[data-keep-role]').forEach(a=>{ a.href = a.dataset.keepRole + '#' + role; });
}

function setRole(role){
  if(role===body.dataset.role) return;
  body.dataset.role = role;
  body.classList.add('swapping');
  setTimeout(()=>{ paint(role); body.classList.remove('swapping'); }, reduce?0:180);
  try{ localStorage.setItem('dj-role', role); }catch(e){}
  history.replaceState(null,'','#'+role);
}

const group = document.querySelector('.role');

// static texts: data-i (text), data-i-html (markup from our own dictionary), data-i-attr ("attr:key"), data-i-msg (validation text)
function paintStatic(){
  document.documentElement.lang = lang;
  document.title = T(window.AUTH_PAGE==='login' ? 'titleLogin' : 'titleReg');
  document.querySelectorAll('[data-i]').forEach(el=>{ el.textContent = T(el.dataset.i); });
  document.querySelectorAll('[data-i-html]').forEach(el=>{ el.innerHTML = T(el.dataset.iHtml); });
  document.querySelectorAll('[data-i-attr]').forEach(el=>{ const [a,k]=el.dataset.iAttr.split(':'); el.setAttribute(a, T(k)); });
  document.querySelectorAll('[data-i-msg]').forEach(el=>{ el.dataset.msg = T(el.dataset.iMsg); });
  document.querySelectorAll('.eye').forEach(eye=>{ eye.setAttribute('aria-label', T(eye.getAttribute('aria-pressed')==='true' ? 'hidePw' : 'showPw')); });
  // the white overlay copies the pill labels, so rebuild it
  const old = group.querySelector('.hi'); if(old) old.remove();
  const hi = document.createElement('div');
  hi.className = 'hi'; hi.setAttribute('aria-hidden','true');
  group.querySelectorAll('[data-role-btn]').forEach(b=>{ const s=document.createElement('span'); s.innerHTML=b.innerHTML; hi.appendChild(s); });
  group.appendChild(hi);
  // header links go to the live site, in the chosen language
  document.querySelectorAll('[data-dj-href]').forEach(a=>{ a.href = 'https://dreamjobs.ro/'+lang+(a.dataset.djHref ? '/'+a.dataset.djHref : ''); });
  document.querySelectorAll('[data-dj-tpl]').forEach(a=>{ a.href = a.dataset.djTpl.replace('{lang}', lang); });
  paintLangMenu();
}

// small-screen menu with the same site links
const burger = document.querySelector('.burger');
const siteMenu = document.getElementById('siteMenu');
function openMenu(open){ siteMenu.hidden = !open; burger.setAttribute('aria-expanded', open); }
if(burger && siteMenu){
  burger.addEventListener('click', ()=>openMenu(siteMenu.hidden));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !siteMenu.hidden){ openMenu(false); burger.focus(); } });
  document.addEventListener('click', e=>{ if(!siteMenu.hidden && !siteMenu.contains(e.target) && !burger.contains(e.target)) openMenu(false); });
  matchMedia('(min-width:1160px)').addEventListener('change', e=>{ if(e.matches) openMenu(false); });
}

// "For employers" dropdown (desktop) and its fold-out in the small-screen menu
const empBox = document.querySelector('[data-emp]');
const empBtn = empBox && empBox.querySelector('.emp-trigger');
const empPop = empBox && empBox.querySelector('.emp-pop');
function openEmp(open){ empPop.hidden = !open; empBtn.setAttribute('aria-expanded', open); }
if(empBox){
  empBtn.addEventListener('click', ()=>openEmp(empPop.hidden));
  document.addEventListener('click', e=>{ if(!empPop.hidden && !empBox.contains(e.target)) openEmp(false); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !empPop.hidden){ openEmp(false); empBtn.focus(); } });
  empBox.addEventListener('focusout', e=>{ if(!empBox.contains(e.relatedTarget)) openEmp(false); });
}
const empBtnM = document.querySelector('.emp-trigger-m');
const empSub = document.getElementById('empSub');
if(empBtnM && empSub) empBtnM.addEventListener('click', ()=>{ const open = empSub.hidden; empSub.hidden = !open; empBtnM.setAttribute('aria-expanded', open); });

// language menu in the header (flag button + list, like the main site)
const langBox = document.querySelector('[data-lang]');
const langBtn = langBox && langBox.querySelector('.lang-btn');
const langPop = langBox && langBox.querySelector('.lang-pop');
function paintLangMenu(){
  if(!langBox) return;
  const cur = window.LANGS.find(l=>l.id===lang);
  langBtn.querySelector('.flag').src = cur.flag;
  langPop.innerHTML = window.LANGS.map(l=>`<button type="button" role="menuitemradio" aria-checked="${l.id===lang}" data-lang-id="${l.id}"><img src="${l.flag}" alt=""><span>${l.name}</span>${l.id===lang?'<i class="dot"></i>':''}</button>`).join('');
}
function openLang(open){
  langPop.hidden = !open; langBtn.setAttribute('aria-expanded', open);
  if(open) langPop.querySelector('[aria-checked="true"]').focus();
}
if(langBox){
  langBtn.addEventListener('click', ()=>openLang(langPop.hidden));
  langPop.addEventListener('click', e=>{ const b=e.target.closest('[data-lang-id]'); if(!b) return; setLang(b.dataset.langId); openLang(false); langBtn.focus(); });
  langPop.addEventListener('keydown', e=>{
    const items=[...langPop.querySelectorAll('button')], i=items.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){ e.preventDefault(); items[(i+1)%items.length].focus(); }
    if(e.key==='ArrowUp'){ e.preventDefault(); items[(i-1+items.length)%items.length].focus(); }
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !langPop.hidden){ openLang(false); langBtn.focus(); } });
  document.addEventListener('click', e=>{ if(!langBox.contains(e.target)) openLang(false); });
}
function setLang(l){
  if(l===lang || !window.UI[l]) return;
  lang = l; COPY = PAGE[lang];
  try{ localStorage.setItem('dj-lang', l); }catch(e){}
  paintStatic(); paint(body.dataset.role);
  // errors already on screen switch language too
  document.querySelectorAll('.f.bad [data-rule]').forEach(validate);
  if(status && status.textContent) status.textContent = T('proto');
}

// white copy of the labels, clipped to the sliding colour: text is white exactly where the colour is
group.addEventListener('click', e=>{ const b=e.target.closest('[data-role-btn]'); if(b) setRole(b.dataset.roleBtn); });
group.addEventListener('keydown', e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
  e.preventDefault();
  const next = body.dataset.role==='candidate' ? 'employer' : 'candidate';
  setRole(next); group.querySelector(`[data-role-btn="${next}"]`).focus();
});

// show / hide password (every .eye button toggles the input next to it)
document.querySelectorAll('.eye').forEach(eye=>{
  const input = eye.parentElement.querySelector('input');
  eye.addEventListener('click', ()=>{
    const show = input.type==='password';
    input.type = show ? 'text' : 'password';
    eye.setAttribute('aria-pressed', show);
    eye.setAttribute('aria-label', T(show ? 'hidePw' : 'showPw'));
    eye.querySelector('.slash').style.display = show ? '' : 'none';
  });
});

// password strength checklist (register)
const PW = {len:v=>v.length>=8, up:v=>/\p{Lu}/u.test(v), low:v=>/\p{Ll}/u.test(v), num:v=>/\d/.test(v), sym:v=>/[^\p{L}\p{N}\s]/u.test(v)};
const pwList = document.querySelector('.pw-rules');
function pwState(v){ return Object.fromEntries(Object.entries(PW).map(([k,f])=>[k,f(v)])); }
// before typing: neutral circles; once typing (or on submit): green tick or red cross
function paintPw(force){
  if(!pwList) return;
  const v = document.getElementById(pwList.dataset.for).value, st = pwState(v), show = force || v.length>0;
  pwList.querySelectorAll('[data-r]').forEach(li=>{
    li.classList.toggle('met', show && st[li.dataset.r]);
    li.classList.toggle('miss', show && !st[li.dataset.r]);
  });
}
if(pwList) document.getElementById(pwList.dataset.for).addEventListener('input', ()=>paintPw(false));

// validation: on blur and on submit; an error clears as soon as the value is fixed
const RULES = {
  required: (v,i)=> v ? '' : i.dataset.msg,
  email: v => !v ? T('emailEmpty') : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : T('emailBad')),
  strong: v => !v ? T('strongEmpty') : (Object.values(pwState(v)).every(Boolean) ? '' : T('strongBad')),
  match: (v,i)=> !v ? T('matchEmpty') : (v===document.getElementById(i.dataset.match).value ? '' : T('matchBad')),
  checked: (v,i)=> i.checked ? '' : i.dataset.msg
};
function validate(input){
  const f = input.closest('.f'); if(!f) return true;
  const msg = RULES[input.dataset.rule](input.type==='password'?input.value:input.value.trim(), input);
  f.classList.toggle('bad', !!msg);
  f.querySelector('.err').textContent = msg;
  input.setAttribute('aria-invalid', !!msg);
  return !msg;
}
const form = document.querySelector('form[data-auth]');
const inputs = () => [...form.querySelectorAll('[data-rule]')].filter(i=>!i.disabled);
form.querySelectorAll('[data-rule]').forEach(i=>{
  i.addEventListener('blur', ()=>{ if(i.value && i.type!=='checkbox') validate(i); });
  i.addEventListener(i.type==='checkbox'?'change':'input', ()=>{
    if(i.closest('.f').classList.contains('bad')) validate(i);
    // retyping the first password re-checks the confirmation
    const twin = form.querySelector(`[data-match="${i.id}"]`);
    if(twin && twin.closest('.f').classList.contains('bad')) validate(twin);
  });
});

const btn = form.querySelector('.primary'), status = document.getElementById('status');
form.addEventListener('submit', e=>{
  e.preventDefault();
  const ok = inputs().map(validate).every(Boolean);
  paintPw(true);
  if(!ok){ form.querySelector('.f.bad input').focus(); return; }
  btn.classList.add('busy'); btn.disabled = true; status.textContent = '';
  setTimeout(()=>{
    btn.classList.remove('busy'); btn.disabled = false;
    status.textContent = T('proto');
  }, 1200);
});

// first role: #employer / #candidate in the URL, else the last one used
let start = location.hash.slice(1);
if(!COPY[start]){ try{ start = localStorage.getItem('dj-role'); }catch(e){} }
body.dataset.role = COPY[start] ? start : 'candidate';
paintStatic();
paint(body.dataset.role);
}

/* Showcase cards: one scene every 4 s, driven here so cards can hold any number of scenes */
(function(){
  const STEP = 4000;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = [...document.querySelectorAll('.showcase')].map(sc=>({
    scenes:[...sc.querySelectorAll('.scn')], tabs:[...sc.querySelectorAll('.sx-tabs i')], prog:sc.querySelector('.sx-prog'), i:0
  }));
  function show(c, n){
    c.i = n;
    c.scenes.forEach((s,k)=>s.classList.toggle('on', k===n));
    c.tabs.forEach((t,k)=>t.classList.toggle('on', k===n));
    if(c.prog && !still){ c.prog.classList.remove('run'); void c.prog.offsetWidth; c.prog.classList.add('run'); }
  }
  cards.forEach(c=>show(c,0));
  if(still) return;
  let timer = setInterval(tick, STEP);
  function tick(){ if(document.hidden) return; cards.forEach(c=>show(c,(c.i+1)%c.scenes.length)); }
  new MutationObserver(()=>{ clearInterval(timer); cards.forEach(c=>show(c,0)); timer = setInterval(tick, STEP); })
    .observe(document.body, {attributes:true, attributeFilter:['data-role']});
})();

/* Colour-swap preview: job-seeker figures wear DreamJobs blue on the red background */
if(document.documentElement.classList.contains('swap')){
  const blue = {'candidate-man.svg':'candidate-man-blue.svg','candidate-woman-red.svg':'candidate-woman-blue.svg','candidate-register.svg':'candidate-register-blue.svg',
    'employer-woman-solo.svg':'employer-woman-solo-light.svg','employer-man-solo.svg':'employer-man-solo-light.svg','employer-tower.svg':'employer-tower-light.svg'};
  document.querySelectorAll('.stage img').forEach(img=>{
    const name = img.getAttribute('src').split('/').pop().split('?')[0];
    if(blue[name]) img.src = 'assets/' + blue[name];
  });
}

/* Employer stage: size the showcase card so it fits between the two people (no hand over the card) */
(function(){
  const card = document.querySelector('.showcase.emp');
  const woman = document.querySelector('.f-woman'), man = document.querySelector('.f-man');
  if(!card || !woman || !man) return;
  const NATURAL = 300, MIN = .62, ALLOW = 15; // card width at zoom 1; px the card may tuck in front of each figure
  function fit(){
    card.style.zoom = '';
    const cssZoom = parseFloat(getComputedStyle(card).zoom) || 1;
    const w = woman.getBoundingClientRect(), m = man.getBoundingClientRect(), c = card.getBoundingClientRect();
    if(!w.width || !m.width || !c.width) return;
    const centre = (c.left + c.right) / 2;
    const half = Math.min(centre - (w.right - ALLOW), (m.left + ALLOW) - centre);
    const z = Math.max(MIN, Math.min(cssZoom, 2 * half / NATURAL));
    if(z < cssZoom) card.style.zoom = z.toFixed(3);
  }
  let raf;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
  addEventListener('resize', schedule);
  [woman, man].forEach(img => img.complete ? 0 : img.addEventListener('load', schedule));
  schedule();
})();
