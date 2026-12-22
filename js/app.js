{
const S = window.SITE;
const $ = id => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const G = window.gsap && window.ScrollTrigger && !reduced ? window.gsap : null;
if (!G) document.documentElement.classList.remove('js');
const P = Object.fromEntries(S.projects.map(p => [p.id, p]));
const TV = P.television.series;

/* ---------- icons ---------- */
const ICON = {
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h3M7 17h6"/></svg>',
  ops: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M12 20c0-3.3 1.8-6 4-6s6 2.7 6 6"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 2h9l5 5v15H6z"/><path d="M15 2v5h5M9 12h8M9 16h8M9 8h3"/></svg>',
  crew: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7h12v10H3zM15 10l6-3v10l-6-3"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 21V3M5 4h12l-2 4 2 4H5"/></svg>'
};

/* ---------- about viewfinder: real-style SMPTE timecode, runs only while visible ---------- */
const slides = [
  ['img/mama-w-baba.jpg', 'Mama w Baba'],
  ...TV.map(s => [s[6], s[0]])
];
$('vfScreen').innerHTML = slides.map(([src, t], i) => `<div class="sl${i ? '' : ' on'}"><i style="background-image:url('${src}')"></i><img src="${src}" alt="Poster of ${esc(t)}"></div>`).join('');
{
  const els = $$('#vfScreen .sl'), tc = $('tc'), scene = $('vfScene'), bar = $('vfBar');
  const SHOT = 3200, FPS = 25, total = els.length;
  let i = 0, frames = 0, shotStart = 0, last = 0, on = false, raf = 0;
  const p2 = n => String(n).padStart(2, '0');
  const paint = () => {
    const f = frames % FPS, sTot = Math.floor(frames / FPS);
    tc.textContent = `01:${p2(Math.floor(sTot / 60) % 60)}:${p2(sTot % 60)}:${p2(f)}`;
  };
  const show = n => { els[i].classList.remove('on'); i = n % total; els[i].classList.add('on'); scene.textContent = `SC ${p2(i + 1)} / ${p2(total)}`; };
  scene.textContent = `SC 01 / ${p2(total)}`;
  const loop = t => {
    if (!last) { last = t; shotStart = t; }
    const step = Math.floor((t - last) / (1000 / FPS)); frames += step; last += step * (1000 / FPS);
    const prog = Math.min(1, (t - shotStart) / SHOT);
    bar.style.transform = `scaleX(${prog})`;
    if (prog >= 1) { show(i + 1); shotStart = t; }
    paint();
    if (on) raf = requestAnimationFrame(loop);
  };
  if (!reduced) {
    new IntersectionObserver(es => es.forEach(e => {
      on = e.isIntersecting;
      if (on) { last = 0; raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf);
    })).observe($('vfScreen'));
  } else { bar.style.transform = 'scaleX(1)'; }
}

/* ---------- journey ---------- */
const stageNames = [
  ['2021', 'Assistant Director Department', ['Waraa El Toot', 'Monaataf Khatar', 'Maktoob Alaya', 'Kamel El Adad', 'Azmet Theka']],
  ['2024', 'Production Coordination', ['World Cities Day', 'Sound & Light', 'ON Sport event']],
  ['2025', 'Assistant Producing', ['Mama w Baba']],
  ['2026', 'Line Producing', ['Sawiris Documentaries', 'CinePro Film Productions']]
];
$('stages').innerHTML = stageNames.map(([y, st, names]) => `<li class="stage"><span class="dot" aria-hidden="true"></span><p class="yr">${y}</p><h3>${esc(st)}</h3><p>${names.map(esc).join('<br>')}</p></li>`).join('');

/* ---------- selected work: three lead projects + three more, all open a case study ---------- */
const WM = { 'sawiris-hassan-allam': 'ساويرس', 'sawiris-25-years': 'الأثر', 'sound-and-light': 'الضوء', 'world-cities-day': 'المدن' };
const shortTitle = { 'sawiris-hassan-allam': 'Sawiris × Hassan Allam Holding', 'sawiris-25-years': 'Sawiris Foundation: 25 Years of Impact', 'world-cities-day': 'World Cities Day', television: 'Selected TV Credits' };
function pic(p, cls = 'pic') {
  const im = p.image;
  if (im.kind === 'poster') return `<div class="${cls}"><i style="background-image:url('${im.src}')"></i><img class="p" src="${im.src}" alt="${esc(im.alt)}"></div>`;
  if (im.kind === 'posters') return `<div class="${cls} fan">${TV.map(s => `<img src="${s[6]}" alt="Poster of ${esc(s[0])}">`).join('')}</div>`;
  return `<div class="${cls} logo"><span class="wm" aria-hidden="true">${WM[p.id]}</span>${im.logos.map(([src, alt]) => `<span class="pl"><img src="${src}" alt="${esc(alt)}"></span>`).join('')}</div>`;
}
const openHint = '<span class="open">View case study <i aria-hidden="true">→</i></span>';
const lead = ['mama-w-baba', 'sawiris-hassan-allam', 'sawiris-25-years'];
$('lead').innerHTML = lead.map((id, n) => {
  const p = P[id];
  return `<a class="lc${n === 0 ? ' tall' : ''}" href="#case-${id}" data-case="${id}" aria-label="${esc(p.title)}, ${esc(p.role)}. Open case study">
    ${pic(p, 'lc-media')}
    <div class="lc-info">
      <span class="badge">${esc(p.role)}</span>
      <h3>${esc(shortTitle[id] || p.title)}</h3>
      <span class="ar" lang="ar" dir="rtl">${esc(p.ar)}</span>
      <span class="m">${esc(p.format)} · ${esc(p.year)}</span>
      ${openHint}
    </div>
  </a>`;
}).join('');
const minor = ['sound-and-light', 'world-cities-day', 'television'];
$('minor').innerHTML = minor.map(id => {
  const p = P[id];
  return `<a class="cc" href="#case-${id}" data-case="${id}" aria-label="${esc(p.title)}, ${esc(p.role)}. Open case study">${pic(p)}<div class="info"><h3>${esc(shortTitle[id] || p.title)}</h3><span class="m">${esc(p.format)} · ${esc(p.year)}</span><span class="r">${esc(p.role)}</span>${openHint}</div></a>`;
}).join('');

/* ---------- featured spreads ---------- */
const saw = `
<article class="feat flip" data-case="sawiris-hassan-allam" role="link" tabindex="0" aria-label="Open the Sawiris case study">
  <div class="f-media logos"><span class="wm" aria-hidden="true">ساويرس</span>
    <span class="pl"><img src="img/sawiris-foundation.png" alt="Sawiris Foundation logo"></span>
    <span class="pl"><img src="img/hassan-allam.png" alt="Hassan Allam Holding logo"></span>
  </div>
  <div class="f-text">
    <p class="kicker">Featured · Line Producing</p>
    <h2>Sawiris Foundation</h2>
    <p class="ar" lang="ar" dir="rtl">مؤسسة ساويرس</p>
    <p class="m">Two documentaries · 2026</p>
    <span class="badge">Line Producer</span>
    <div class="docs2">
      <div><b>Sawiris Foundation × Hassan Allam Holding</b><span>Managed production operations · schedule, crew &amp; logistics · final delivery</span></div>
      <div><b>Sawiris Foundation: 25 Years of Impact</b><span>Led production planning · resources &amp; timeline · final delivery</span></div>
    </div>
    <div class="pillars">
      <div class="pillar">${ICON.plan}<b>Planning</b><span>Production planning, resources &amp; timeline</span></div>
      <div class="pillar">${ICON.crew}<b>Crew &amp; logistics</b><span>Shooting schedule, crew &amp; logistics</span></div>
      <div class="pillar">${ICON.flag}<b>Delivery</b><span>Through to the final documentary</span></div>
    </div>
  </div>
</article>`;
const mama = `
<article class="feat" data-case="mama-w-baba" role="link" tabindex="0" aria-label="Open the Mama w Baba case study">
  <div class="f-media"><i style="background-image:url('img/mama-w-baba.jpg')"></i><img class="p" src="img/mama-w-baba.jpg" alt="Official poster of the feature film Mama w Baba"></div>
  <div class="f-text">
    <p class="kicker">Featured · Feature Film</p>
    <h2>Mama w Baba</h2>
    <p class="ar" lang="ar" dir="rtl">ماما وبابا</p>
    <p class="m">Feature film · 2025</p>
    <span class="badge">Assistant Producer</span>
    <p class="f-sum">A theatrical comedy for CinePro Film Productions, directed by Ahmed Elkeiy.</p>
    <div class="pillars">
      <div class="pillar">${ICON.plan}<b>Planning</b><span>Scheduling &amp; resource planning</span></div>
      <div class="pillar">${ICON.ops}<b>Operations</b><span>Crew logistics, vendors &amp; daily operations</span></div>
      <div class="pillar">${ICON.doc}<b>Reporting</b><span>Production documentation &amp; daily reporting</span></div>
    </div>
  </div>
</article>`;
$('featured').innerHTML = saw + mama;

/* ---------- bring: compact pills + development portfolio ---------- */
$('prod').innerHTML = S.production.map(([e]) => `<li>${esc(e)}</li>`).join('');
$('dev').innerHTML = S.development.map(([e]) => `<li>${esc(e)}</li>`).join('');
// Add real sample images to S.portfolio[n].images (e.g. 'img/pitch-1.jpg') and they appear here automatically.
const PF = S.portfolio || [
  { title: 'Feature Film Pitch Decks', ar: 'عروض الأفلام الروائية', images: [] },
  { title: 'Series Presentations', ar: 'عروض المسلسلات', images: [] },
  { title: 'PPM Presentations', ar: 'عروض اجتماع ما قبل التصوير', images: [] }
];
$('pfGrid').innerHTML = PF.map((d, n) => `
  <figure class="pf${d.images.length ? ' has' : ''}">
    <div class="pf-stack">
      ${d.images.length ? `<img src="${d.images[0]}" alt="${esc(d.title)} sample">` : `<span class="sl3"></span><span class="sl2"></span><span class="sl1"><b>${String(n + 1).padStart(2, '0')}</b><small>16 : 9</small></span>`}
    </div>
    <figcaption><b>${esc(d.title)}</b><span lang="ar" dir="rtl">${esc(d.ar)}</span><em>${d.images.length ? `${d.images.length} sample${d.images.length > 1 ? 's' : ''}` : 'Available on request'}</em></figcaption>
  </figure>`).join('');

/* ---------- tv ---------- */
$('shows').innerHTML = TV.map(s => `<figure class="show" data-case="television" role="link" tabindex="0" aria-label="${esc(s[0])}: open the television case study"><div class="sh"><i style="background-image:url('${s[6]}')"></i><img src="${s[6]}" alt="Poster of the series ${esc(s[0])}"></div><figcaption><span class="a" lang="ar" dir="rtl">${esc(s[1])}</span><span class="e">${esc(s[0])}</span><span class="y">${esc(s[3])}</span><span class="r">${esc(s[2])}</span></figcaption></figure>`).join('');

/* ---------- partners ---------- */
const partners = [['img/un-w.png', 'United Nations'], ['img/sawiris-w.png', 'Sawiris Foundation'], ['img/hassan-allam-w.png', 'Hassan Allam Holding'], ['img/orascom-w.png', 'Orascom'], ['img/tms-c.png', 'Tamschick Media+Space'], ['img/on.png', 'ON']];
$('logos').innerHTML = partners.map(([src, n]) => `<div class="lg"><img src="${src}" alt="${esc(n)} logo"><span>${esc(n)}</span></div>`).join('');
const coLogo = { 'CinePro Film Productions': 'img/co-cinepro.png', 'Eagle Films': 'img/co-eagle.png', 'KMedia': 'img/co-kmedia.png', 'Bulebee Production': 'img/co-bluebee.png', 'MGR Production': 'img/co-mgr.png' };
$('cos').innerHTML = S.companies.map(c => {
  if (coLogo[c]) return `<span class="co logo-co"><img src="${coLogo[c]}" alt="${esc(c)} logo"></span>`;
  const i = c.indexOf(' ');
  return i > 0 ? `<span class="co">${esc(c.slice(0, i))}<small>${esc(c.slice(i + 1))}</small></span>` : `<span class="co">${esc(c)}</span>`;
}).join('');

/* ---------- split text ---------- */
function splitChars(el) {
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(/(\s+)/).map(w => /^\s+$/.test(w) ? ' ' : `<span class="wd" aria-hidden="true">${[...w].map(c => `<span class="char">${esc(c)}</span>`).join('')}</span>`).join('');
}
if (G) $$('[data-split]').forEach(splitChars);
{
  let n = 0;
  $$('.half .txt').forEach(t => { t.innerHTML = [...t.textContent].map(c => `<span class="lt" style="--i:${n++}">${esc(c)}</span>`).join(''); });
}

/* ---------- nav ---------- */
const nav = $('nav'), menu = $('menu'), mBtn = $('menuBtn');
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  nav.classList.toggle('solid', y > 40);
  if (y > 600 && y > lastY + 4 && menu.hidden) nav.classList.add('hide');
  if (y < lastY - 4) nav.classList.remove('hide');
  lastY = y;
}, { passive: true });
const setMenu = open => {
  menu.hidden = !open; mBtn.setAttribute('aria-expanded', open); mBtn.textContent = open ? 'Close' : 'Menu';
  document.body.classList.toggle('locked', open);
  if (open && G) G.from('.menu-in a', { yPercent: 60, opacity: 0, duration: .6, stagger: .05, ease: 'power3.out' });
};
mBtn.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
const links = $$('#links a');
const navMap = { work: 'work', featured: 'work', journey: 'journey', expertise: 'expertise', television: 'expertise', clients: 'about', about: 'about', contact: 'contact' };
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + navMap[e.target.id])); }), { rootMargin: '-45% 0px -50% 0px' });
Object.keys(navMap).forEach(id => spy.observe($(id)));

/* ---------- pointer play ---------- */
if (fine && G) {
  const hero = $('top'), spot = $('spot');
  const layers = $$('[data-depth]').map(el => ({ d: +el.dataset.depth, x: G.quickTo(el, 'x', { duration: .9, ease: 'power3' }), y: G.quickTo(el, 'y', { duration: .9, ease: 'power3' }) }));
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    spot.style.setProperty('--x', (e.clientX - r.left) + 'px'); spot.style.setProperty('--y', (e.clientY - r.top) + 'px');
    layers.forEach(l => { l.x(px * l.d * 2); l.y(py * l.d); });
  });
  hero.addEventListener('mouseleave', () => layers.forEach(l => { l.x(0); l.y(0); }));
  $$('.magnetic').forEach(el => {
    const mx = G.quickTo(el, 'x', { duration: .5, ease: 'power3' }), my = G.quickTo(el, 'y', { duration: .5, ease: 'power3' });
    el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .3); my((e.clientY - r.top - r.height / 2) * .4); });
    el.addEventListener('mouseleave', () => { mx(0); my(0); });
  });
}

/* ---------- motion ---------- */
if (G) {
  G.registerPlugin(ScrollTrigger);
  let seen = false; try { seen = sessionStorage.getItem('ha-intro') === '1'; sessionStorage.setItem('ha-intro', '1'); } catch (e) {}
  const tl = G.timeline({ defaults: { ease: 'power4.out' } });
  if (!seen) {
    tl.from('.s-en', { opacity: 0, letterSpacing: '.7em', duration: .8 })
      .from('.s-role', { opacity: 0, y: 10, duration: .5 }, '-=.4')
      .to('.slate', { opacity: 0, duration: .3, ease: 'power2.in' }, '+=.2')
      .to('.intro .lb.top', { yPercent: -100, duration: .9, ease: 'expo.inOut' })
      .to('.intro .lb.bot', { yPercent: 100, duration: .9, ease: 'expo.inOut' }, '<')
      .set('#intro', { display: 'none' });
  } else G.set('#intro', { display: 'none' });
  tl.from('.portrait', { opacity: 0, scale: .92, y: 30, duration: 1.4 }, seen ? 0 : '-=.5')
    .from('.half.l .lt', { yPercent: -130, rotate: i => (i % 2 ? 18 : -18), opacity: 0, duration: 1.1, stagger: { each: .07, from: 'end' }, ease: 'back.out(2.4)' }, '<.15')
    .from('.half.r .lt', { yPercent: -130, rotate: i => (i % 2 ? -18 : 18), opacity: 0, duration: 1.1, stagger: .07, ease: 'back.out(2.4)' }, '<')
    .from('.hero-copy > *', { y: 24, opacity: 0, duration: .8, stagger: .08 }, '-=.9');
  $$('.half .lt').forEach(l => {
    const hop = () => {
      if (G.isTweening(l)) return;
      G.timeline()
        .to(l, { yPercent: -24, rotate: (Math.random() - .5) * 28, scale: 1.1, duration: .22, ease: 'power2.out' })
        .to(l, { yPercent: 0, rotate: 0, scale: 1, duration: .9, ease: 'elastic.out(1,.32)' });
    };
    l.addEventListener('pointerenter', hop);
    l.addEventListener('pointerdown', hop);
  });
  G.to('.half.l', { xPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.half.r', { xPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.portrait img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  ScrollTrigger.batch('.rv', { start: 'top 88%', once: true, onEnter: els => G.to(els, { opacity: 1, y: 0, duration: 1, stagger: .1, ease: 'power3.out' }) });
  $$('[data-split]').forEach(el => G.from(el.querySelectorAll('.char'), { yPercent: 110, opacity: 0, duration: .8, stagger: .022, ease: 'back.out(1.7)', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));

  // journey
  const stages = $$('.stage'), fill = $('railFill');
  const vertical = () => matchMedia('(max-width: 820px)').matches;
  ScrollTrigger.create({
    trigger: '#timeline', start: 'top 78%', end: 'bottom 55%', scrub: true,
    onUpdate: s => {
      const p = s.progress;
      if (vertical()) { fill.style.height = p * 100 + '%'; fill.style.width = ''; } else { fill.style.width = p * 100 + '%'; fill.style.height = ''; }
      stages.forEach((st, i) => st.classList.toggle('lit', p >= i / (stages.length - 1) - .02));
    }
  });
  G.from('.stage', { y: 40, opacity: 0, duration: .9, stagger: .12, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.stages', start: 'top 85%', once: true } });

  // credits deal in like cards
  G.from('.lc', { y: 80, opacity: 0, scale: .96, duration: 1.1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '#lead', start: 'top 85%', once: true } });
  G.from('.lc .lc-media img', { scale: 1.18, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: '#lead', start: 'top 85%', once: true } });
  G.from('.cc', { y: 90, rotate: i => (i % 2 ? 6 : -6), opacity: 0, duration: 1, stagger: .09, ease: 'back.out(1.3)', scrollTrigger: { trigger: '#minor', start: 'top 88%', once: true } });
  G.from('.pf', { y: 50, opacity: 0, rotate: i => (i - 1) * 3, duration: .9, stagger: .1, ease: 'back.out(1.5)', scrollTrigger: { trigger: '#pfGrid', start: 'top 88%', once: true } });

  // featured
  $$('.feat').forEach(f => {
    G.from(f.querySelector('.f-media'), { clipPath: 'inset(0 0 100% 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 75%', once: true } });
    G.from(f.querySelectorAll('.f-text > *'), { y: 30, opacity: 0, duration: .9, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 70%', once: true } });
    G.from(f.querySelectorAll('.pillar'), { y: 30, opacity: 0, scale: .9, duration: .8, stagger: .1, ease: 'back.out(1.8)', scrollTrigger: { trigger: f.querySelector('.pillars'), start: 'top 90%', once: true } });
  });

  G.from('.b-body li', { x: -16, opacity: 0, duration: .5, stagger: .03, ease: 'power3.out', scrollTrigger: { trigger: '.bring', start: 'top 80%', once: true } });
  G.from('.show', { y: 70, opacity: 0, duration: .9, stagger: .1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '#shows', start: 'top 85%', once: true } });
  G.from('.lg, .co', { y: 30, opacity: 0, scale: .85, duration: .7, stagger: .06, ease: 'back.out(2)', scrollTrigger: { trigger: '#logos', start: 'top 85%', once: true } });

  // chair draws itself
  const paths = $$('#chair path');
  paths.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  G.to(paths, { strokeDashoffset: 0, duration: 1.4, stagger: .12, ease: 'power2.inOut', scrollTrigger: { trigger: '#chair', start: 'top 80%', once: true } });
  G.from('.chair-txt', { opacity: 0, duration: .8, delay: 1.6, scrollTrigger: { trigger: '#chair', start: 'top 80%', once: true } });

  addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
} else {
  $$('.stage').forEach(s => s.classList.add('lit'));
  $('railFill').style.width = '100%';
}

/* ---------- anchors ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || a.dataset.case) return;
  const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
  e.preventDefault();
  history.replaceState(null, '', a.getAttribute('href'));
  scrollTo({ top: t.id === 'top' ? 0 : t.getBoundingClientRect().top + scrollY, behavior: reduced ? 'auto' : 'smooth' });
});

/* ---------- about: English / Arabic toggle ---------- */
{
  const btns = $$('.lang button'), paras = $$('#bio [data-lang]'), wrap = $('bio'), pill = document.querySelector('.lang-pill');
  const set = (lang, animate) => {
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    const act = btns.find(b => b.dataset.lang === lang);
    if (pill && act) { pill.style.width = act.offsetWidth + 'px'; pill.style.transform = `translateX(${act.offsetLeft - 4}px)`; }
    const swap = () => paras.forEach(p => p.hidden = p.dataset.lang !== lang);
    if (animate && G) G.to(wrap, { opacity: 0, y: 8, duration: .2, onComplete: () => { swap(); G.to(wrap, { opacity: 1, y: 0, duration: .35 }); } });
    else swap();
    try { localStorage.setItem('ha-lang', lang); } catch (e) {}
  };
  let saved = 'en'; try { saved = localStorage.getItem('ha-lang') || 'en'; } catch (e) {}
  btns.forEach(b => b.addEventListener('click', () => set(b.dataset.lang, true)));
  requestAnimationFrame(() => set(saved, false));
  addEventListener('resize', () => set(btns.find(b => b.getAttribute('aria-pressed') === 'true').dataset.lang, false));
}

/* ---------- case studies (#case-<id>) ---------- */
const CASE_ORDER = ['mama-w-baba', 'sawiris-hassan-allam', 'sawiris-25-years', 'sound-and-light', 'world-cities-day', 'television'];
function caseMedia(p) {
  const im = p.image;
  if (im.kind === 'poster') return `<div class="cs-media poster"><i style="background-image:url('${im.src}')"></i><img src="${im.src}" alt="${esc(im.alt)}"></div>`;
  if (im.kind === 'posters') return `<div class="cs-media fan">${p.series.map(s => `<img src="${s[6]}" alt="Poster of the series ${esc(s[0])}">`).join('')}</div>`;
  return `<div class="cs-media logos"><span class="wm" aria-hidden="true">${WM[p.id] || ''}</span>${im.logos.map(([src, alt]) => `<span class="pl"><img src="${src}" alt="${esc(alt)}"></span>`).join('')}</div>`;
}
function caseView(p) {
  const i = CASE_ORDER.indexOf(p.id), n = CASE_ORDER.length;
  const prev = P[CASE_ORDER[(i - 1 + n) % n]], next = P[CASE_ORDER[(i + 1) % n]];
  return `
  <div class="wrap cs-hero">
    ${caseMedia(p)}
    <div class="cs-text">
      <p class="cs-meta">${esc(p.format)} · ${esc(p.year)} <b lang="ar">${esc(p.arFormat)}</b></p>
      <h2 id="caseTitle">${esc(p.title)}</h2>
      <p class="cs-ar" lang="ar" dir="rtl">${esc(p.ar)}</p>
      <p class="cs-role"><span class="badge">${esc(p.role)}</span><b lang="ar">${esc(p.arRole)}</b></p>
      <p class="cs-sum">${esc(p.summary)}</p>
      <dl class="cs-credits">${p.credits.slice(1).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>
  </div>
  <section class="wrap cs-sec">
    <h3>${p.id === 'television' ? 'A shooting day, as I worked it' : 'What I handled'} <b lang="ar">${p.id === 'television' ? 'يوم التصوير' : 'مهامي'}</b></h3>
    <ol class="cs-hl">${p.highlights.map((h, m) => `<li style="--d:${m * 70}ms"><span>${String(m + 1).padStart(2, '0')}</span>${esc(h)}</li>`).join('')}</ol>
  </section>
  ${p.scope ? `<section class="wrap cs-sec"><h3>Line-producing scope across both Sawiris films</h3><div class="cs-chips">${S.scope.map(x => `<span>${esc(x)}</span>`).join('')}</div></section>` : ''}
  ${p.series ? `<section class="wrap cs-sec"><h3>The five series <b lang="ar">المسلسلات الخمسة</b></h3><div class="cs-series">${p.series.map(s => `<figure><div class="sh"><i style="background-image:url('${s[6]}')"></i><img src="${s[6]}" alt="Poster of the series ${esc(s[0])}"></div><figcaption><b>${esc(s[0])}</b><span lang="ar" dir="rtl">${esc(s[1])}</span><em>${esc(s[2])}</em><small>${esc(s[3])} · ${esc(s[4])}<br>${esc(s[5])}</small></figcaption></figure>`).join('')}</div></section>` : ''}
  ${p.extraLogos ? `<section class="wrap cs-sec"><h3>With <b lang="ar">بالتعاون مع</b></h3><div class="cs-logos">${p.extraLogos.map(([src, alt]) => `<span><img src="${src}" alt="${esc(alt)}"></span>`).join('')}</div></section>` : ''}
  <nav class="wrap cs-next" aria-label="More projects">
    <button type="button" data-go="${prev.id}"><small>← Previous</small><b>${esc(shortTitle[prev.id] || prev.title)}</b></button>
    <button type="button" data-go="${next.id}" class="r"><small>Next →</small><b>${esc(shortTitle[next.id] || next.title)}</b></button>
  </nav>`;
}
const cBox = $('case'), cBody = $('caseBody');
let current = null, caseReturnFocus = null, caseReturnY = 0;
function openCase(id) {
  const p = P[id]; if (!p) return;
  if (!current) { caseReturnFocus = document.activeElement; caseReturnY = scrollY; }
  current = id;
  cBody.innerHTML = caseView(p);
  cBox.hidden = false;
  cBody.scrollTop = 0;
  document.body.classList.add('locked');
  requestAnimationFrame(() => requestAnimationFrame(() => cBox.classList.add('show')));
  if (G) G.from(cBody.querySelectorAll('.cs-media, .cs-text > *'), { y: 30, opacity: 0, duration: .8, stagger: .06, delay: .3, ease: 'power3.out' });
  cBody.focus({ preventScroll: true });
}
function closeCase() {
  if (!current) return;
  current = null;
  cBox.classList.remove('show');
  document.body.classList.remove('locked');
  setTimeout(() => { if (!current) cBox.hidden = true; }, reduced ? 0 : 650);
  if (caseReturnFocus && caseReturnFocus.focus) caseReturnFocus.focus({ preventScroll: true });
}
const goCase = id => { if (location.hash !== '#case-' + id) location.hash = 'case-' + id; else openCase(id); };
const leaveCase = () => { history.replaceState(null, '', '#work'); closeCase(); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-case]');
  if (t && !e.target.closest('.case')) { e.preventDefault(); goCase(t.dataset.case); }
});
document.addEventListener('keydown', e => {
  const t = e.target.closest && e.target.closest('[data-case][role="link"]');
  if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); goCase(t.dataset.case); }
});
cBody.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) goCase(g.dataset.go); });
$('caseClose').addEventListener('click', leaveCase);
$('caseX').addEventListener('click', leaveCase);
const stepCase = d => { const i = CASE_ORDER.indexOf(current); goCase(CASE_ORDER[(i + d + CASE_ORDER.length) % CASE_ORDER.length]); };
$('casePrev').addEventListener('click', () => stepCase(-1));
$('caseNext').addEventListener('click', () => stepCase(1));
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('case-') && P[h.slice(5)]) openCase(h.slice(5));
  else if (current) closeCase();
}
addEventListener('hashchange', route);
route();

/* ---------- resume ---------- */
let lastFocus = null;
const rBox = $('resume'), rFrame = $('resumeFrame'), dl = $('resumeDl');
function openResume() {
  if (!rFrame.getAttribute('src')) rFrame.src = 'resume.html';
  lastFocus = document.activeElement;
  rBox.hidden = false; document.body.classList.add('locked');
  requestAnimationFrame(() => requestAnimationFrame(() => rBox.classList.add('show')));
  $('resumeClose').focus();
}
function closeResume() {
  rBox.classList.remove('show'); document.body.classList.remove('locked');
  setTimeout(() => rBox.hidden = true, reduced ? 0 : 700);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
$('resumeBtn').addEventListener('click', openResume);
$('resumeClose').addEventListener('click', closeResume);
$('resumeX').addEventListener('click', closeResume);
let downloads = null;
window.claude?.use?.('downloads').then(d => { downloads = d; if (d) dl.hidden = false; }).catch(() => {});
// Download PDF link (contact section + resume sheet): use Claude's save where it is available, otherwise the plain PDF link.
const dlLink = $('dlLink');
dlLink.addEventListener('click', async e => {
  if (!downloads) return; // plain link: opens/downloads resume.pdf
  e.preventDefault();
  try { const blob = await (await fetch('resume.pdf')).blob(); await downloads.save({ filename: 'Habiba_Azab_Resume_Line_Producer.pdf', data: blob }); }
  catch (err) { if (!err || !['declined', 'rate_limited'].includes(err.code)) window.open('resume.pdf', '_blank', 'noopener'); }
});
if (!window.claude) { dl.hidden = false; }
dl.addEventListener('click', async () => {
  if (!downloads) { const l = document.createElement('a'); l.href = 'resume.pdf'; l.download = 'Habiba_Azab_Resume_Line_Producer.pdf'; l.target = '_blank'; l.rel = 'noopener'; document.body.appendChild(l); l.click(); l.remove(); return; }
  const old = dl.textContent;
  try {
    const blob = await (await fetch('resume.pdf')).blob();
    await downloads.save({ filename: 'Habiba_Azab_Resume_Line_Producer.pdf', data: blob });
    dl.textContent = 'Saved';
  } catch (err) {
    const c = err && err.code;
    dl.textContent = c === 'declined' ? 'Cancelled' : c === 'rate_limited' ? 'Try again' : 'Not available here';
    if (!['declined', 'rate_limited'].includes(c)) setTimeout(() => dl.hidden = true, 2000);
  }
  setTimeout(() => dl.textContent = old, 2000);
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!rBox.hidden) closeResume(); else if (current) leaveCase(); else if (!menu.hidden) setMenu(false); }
  if (current && rBox.hidden && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('input,textarea')) stepCase(e.key === 'ArrowRight' ? 1 : -1);
});
$$('.copy').forEach(b => b.addEventListener('click', async () => {
  const old = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
  catch (e) { b.textContent = 'Select the text'; }
  setTimeout(() => b.textContent = old, 1800);
}));
document.documentElement.classList.add('ready');
}
