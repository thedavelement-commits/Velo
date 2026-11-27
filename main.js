(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ico = id => `<svg><use href="#${id}"/></svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* menu */
const nav = $('#nav'), burger = $('#burger');
burger.onclick = () => { const o = nav.classList.toggle('open'); o ? window.__lenis && window.__lenis.stop() : window.__lenis && window.__lenis.start() };
$$('#menu a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); window.__lenis && window.__lenis.start() }));
const here = location.pathname.replace(/\/$/, '');
$$('.links a, #menu a').forEach(a => { const h = a.getAttribute('href'); if (h && h[1] !== '#' && h !== '/' && (here === h || here.startsWith(h + '/'))) a.classList.add('cur') });

/* brand marquee */
const brands = [['b1','Lumora'],['b2','Brightpath'],['b3','Kestrel'],['b4','Tidal'],['b5','Halcyon'],['b6','Fieldnote'],['b7','Oakline'],['b8','Mercer']];
$('#logoRow') && ($('#logoRow').innerHTML = [...brands, ...brands].map(([g, n]) => `<span class="blogo"><svg><use href="#${g}"/></svg>${n}</span>`).join(''));
if ($('#clogos')) $('#clogos').innerHTML = brands.slice(0, 6).map(([g, n]) => `<span class="blogo"><svg><use href="#${g}"/></svg>${n}</span>`).join('');

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el, i) => { const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('reveal')) : []; el.style.transitionDelay = Math.min(sib.indexOf(el), 5) * 80 + 'ms'; io.observe(el) });

/* count up */
const co = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; co.unobserve(e.target); const t = +e.target.dataset.count, s = performance.now(), d = 1600;
 const f = n => { const p = Math.min(1, (n - s) / d), v = Math.round(t * (1 - Math.pow(1 - p, 4))); e.target.textContent = v; if (p < 1) requestAnimationFrame(f) }; reduce ? e.target.textContent = t : requestAnimationFrame(f) }), { threshold: .6 });
$$('[data-count]').forEach(el => co.observe(el));

/* pinned scroll story */
const pin = $('#pin');
if (pin) {
const words = $$('#pin [data-w]'), fls = $$('#pin .fl');
let phase = -1;
function pinTick() {
 const r = pin.getBoundingClientRect(), total = pin.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -r.top / total));
 const ph = p < .08 ? 0 : p < .38 ? 1 : p < .68 ? 2 : 3;
 if (ph === phase) return; phase = ph;
 words.forEach(w => { w.className = +w.dataset.w === ph ? 'hl' + ph : '' });
 fls.forEach(f => f.classList.toggle('on', +f.dataset.p === ph));
 if (ph === 3) animateProg();
}
let progT;
function animateProg() { clearInterval(progT); let v = 18; const pb = $('#pbar'), pc = $('#pct'); progT = setInterval(() => { v = Math.min(100, v + 2); pb.style.width = v + '%'; pc.textContent = v + '%'; if (v >= 100) clearInterval(progT) }, 70) }
let pinQ = 0; addEventListener('scroll', () => { if (!pinQ) pinQ = requestAnimationFrame(() => { pinQ = 0; pinTick() }) }, { passive: true }); pinTick();
}

/* bento: task status cycling */
if ($('#tasks')) {
const st = [['Done', 'tag'], ['In progress', 'tag y'], ['To do', 'tag b']];
let ti = 0;
setInterval(() => { const rows = $$('#tasks .trow'); const r = rows[ti % 3], tag = r.querySelector('span'); const cur = st.findIndex(s => s[0] === tag.textContent); const nx = st[(cur + 2) % 3]; tag.textContent = nx[0]; tag.className = nx[1]; r.classList.add('flash'); setTimeout(() => r.classList.remove('flash'), 700); ti++ }, 2200);

}

/* bento: steps build in */
if ($('#steps')) {
const stepsEl = $('#steps');
new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('.step', stepsEl).forEach((s, i) => setTimeout(() => s.classList.add('on'), 250 + i * 420)) }), { threshold: .4 }).observe(stepsEl);

}

/* automation card highlight */
if ($('#auto')) {
const acs = $$('#auto .acard'); let ai = 0;
setInterval(() => { acs.forEach((a, i) => a.classList.toggle('on', i === ai)); ai = (ai + 1) % acs.length }, 1600);

}

/* doc tags */
if ($('#doc')) {
const dts = $$('#doc .tags span'); let di = 0;
setInterval(() => { dts.forEach((t, i) => t.classList.toggle('on', i === di)); di = (di + 1) % dts.length }, 1400);

}

/* testimonials */
if ($('#tcar')) {
const people = [
 { img: '/img/t1.jpg', co: ['b3', 'Kestrel'], q: 'Velo stood out from day one. Within a week our whole team felt more structured, more aligned and clear on what to ship next.', n: 'Daniel Okafor', r: 'Product Lead' },
 { img: '/img/t2.jpg', co: ['b7', 'Oakline'], q: 'We stopped chasing updates across five apps. Every project now has one home, and our Monday meetings got twenty minutes shorter.', n: 'Hannah Cole', r: 'Head of Operations' },
 { img: '/img/t3.jpg', co: ['b4', 'Tidal'], q: 'The automations paid for themselves in a month. Requests turn into tasks on their own and nobody asks who owns what anymore.', n: 'Marco Silva', r: 'Engineering Manager' }
];
const tcar = $('#tcar'), tdots = $('#tdots'); let tcur = 1, tT;
tcar.innerHTML = people.map((p, i) => `<div class="tc" data-i="${i}"><img src="${p.img}" alt="${p.n}" loading="lazy"><span class="co"><svg><use href="#${p.co[0]}"/></svg>${p.co[1]}</span><div class="qt"><p>“${p.q}”</p><div><b>${p.n}</b><small>${p.r}</small></div></div></div>`).join('');
tdots.innerHTML = people.map((_, i) => `<button aria-label="Testimonial ${i + 1}" data-i="${i}"></button>`).join('');
function showT(i) { tcur = i; $$('.tc', tcar).forEach((c, k) => c.classList.toggle('on', k === i)); $$('button', tdots).forEach((d, k) => d.classList.toggle('on', k === i)); clearTimeout(tT); tT = setTimeout(() => showT((tcur + 1) % people.length), 6500) }
$$('.tc', tcar).forEach(c => c.onclick = () => showT(+c.dataset.i)); $$('button', tdots).forEach(d => d.onclick = () => showT(+d.dataset.i)); showT(1);

}

/* workflow tabs */
if ($('#wtabs')) {
const notes = [
 { tab: 0, h: [['Monday', [['Finalise scope for v2.4 release', 1], ['Align with design on empty states', 1], ['Free up backend time', 0]]], ['Tuesday', [['Kickoff with the onboarding squad', 0]]]] },
 { tab: 1, h: [['Assigned to you', [['Review pricing page copy', 1], ['Approve launch checklist', 0], ['Reply to Ruth in #launch', 0]]], ['Due Friday', [['Ship changelog draft', 0]]]] },
 { tab: 0, h: [['This week', [['Cycle time down 18%', 1], ['Two blockers cleared early', 1], ['Review handoff template', 0]]], ['Next', [['Retro with the platform team', 0]]]] }
];
const wts = $$('#wtabs .wt'), wimgs = $$('.wimg img'); let wcur = 0, wT;
function showW(i) { wcur = i; wts.forEach((t, k) => { t.classList.remove('on'); void t.offsetWidth; t.classList.toggle('on', k === i) }); wimgs.forEach((m, k) => m.classList.toggle('on', k === i));
 const n = notes[i]; $$('#note .tb span').forEach((s, k) => s.classList.toggle('on', k === n.tab));
 $('#noteBody').innerHTML = n.h.map(([h, items]) => `<h5>${h}</h5>` + items.map(([t, d]) => `<div class="li ${d ? 'dn' : ''}"><i class="${d ? 'd' : ''}"></i><span>${t}</span></div>`).join('')).join('');
 $('#note').animate([{ opacity: 0, transform: 'translate(-50%,-46%)' }, { opacity: 1, transform: 'translate(-50%,-50%)' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
 clearTimeout(wT); wT = setTimeout(() => showW((wcur + 1) % 3), 6000) }
wts.forEach(t => t.onclick = () => showW(+t.dataset.i)); showW(0);

}

/* impact marquee */
if ($('#irow')) {
const imp = [['i1', 'b2', 'Brightpath', '61%', 'Less manual effort'], ['i2', 'b5', 'Halcyon', '3.4x', 'Return in year one'], ['i3', 'b3', 'Kestrel', '47%', 'Lower operational overhead'], ['i4', 'b1', 'Lumora', '11hrs', 'Saved per person each week'], ['i5', 'b8', 'Mercer', '94%', 'Team adoption rate'], ['i6', 'b4', 'Tidal', '38%', 'Faster delivery']];
const card = ([im, g, c, v, l]) => `<div class="ic"><img src="/img/${im}.jpg" alt="" loading="lazy"><span class="co"><svg><use href="#${g}"/></svg>${c}</span><div class="v"><b>${v}</b><span>${l}</span></div></div>`;
$('#irow').innerHTML = [...imp, ...imp].map(card).join('');

}

/* integrations: invented app glyphs */
if ($('#gr1')) {
const apps = [
 '<svg viewBox="0 0 28 28"><rect x="3" y="3" width="10" height="10" rx="3" fill="#00F6A9"/><rect x="15" y="15" width="10" height="10" rx="3" fill="#111113"/><rect x="15" y="3" width="10" height="10" rx="5" fill="#A2B6BD"/></svg>',
 '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="11" fill="#ff7a59"/><path d="M8 14h12M14 8v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
 '<svg viewBox="0 0 28 28"><path d="M4 20 14 4l10 16z" fill="#6c5ce7"/><circle cx="14" cy="16" r="3" fill="#fff"/></svg>',
 '<svg viewBox="0 0 28 28"><rect x="3" y="6" width="22" height="16" rx="3" fill="#2f80ed"/><path d="m4 8 10 7 10-7" fill="none" stroke="#fff" stroke-width="2"/></svg>',
 '<svg viewBox="0 0 28 28"><path d="M5 9c4-5 14-5 18 0M5 14c4-5 14-5 18 0M5 19c4-5 14-5 18 0" fill="none" stroke="#00b894" stroke-width="2.6" stroke-linecap="round"/></svg>',
 '<svg viewBox="0 0 28 28"><rect x="4" y="4" width="20" height="20" rx="6" fill="#ffd166"/><path d="M9 18V10l5 5 5-5v8" fill="none" stroke="#111113" stroke-width="2.4" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 28 28"><circle cx="10" cy="10" r="6" fill="#e84393"/><circle cx="18" cy="18" r="6" fill="#0984e3" opacity=".9"/></svg>',
 '<svg viewBox="0 0 28 28"><path d="M14 3 25 9v10l-11 6L3 19V9z" fill="#111113"/><path d="M14 9l5 3v5l-5 3-5-3v-5z" fill="#00F6A9"/></svg>',
 '<svg viewBox="0 0 28 28"><rect x="4" y="5" width="6" height="18" rx="3" fill="#fd9644"/><rect x="11" y="10" width="6" height="13" rx="3" fill="#fc5c65"/><rect x="18" y="14" width="6" height="9" rx="3" fill="#a55eea"/></svg>',
 '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="11" fill="none" stroke="#20bf6b" stroke-width="3"/><path d="m9 14 3.5 3.5L19 11" fill="none" stroke="#20bf6b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
];
const row = (off) => Array.from({ length: 28 }, (_, i) => (i + off) % 3 === 0 ? `<span class="app e"></span>` : `<span class="app">${apps[(i * 3 + off) % apps.length]}</span>`).join('');
$('#gr1').innerHTML = row(0); $('#gr2').innerHTML = row(1);

}

/* testimonials arrows on mobile */
const tcarEl = $('#tcar');
if (tcarEl) { const prev = document.createElement('div'); prev.className = 'tarr'; prev.innerHTML = '<button aria-label="Previous">‹</button><button aria-label="Next">›</button>'; tcarEl.after(prev); const bs = $$('button', prev); bs[0].onclick = () => $$('#tdots button')[(($$('#tdots button').findIndex(b => b.classList.contains('on'))) + 2) % 3].click(); bs[1].onclick = () => $$('#tdots button')[(($$('#tdots button').findIndex(b => b.classList.contains('on'))) + 1) % 3].click() }

/* mobile workflow: each step gets its own image */
if ($('#wtabs')) { $$('#wtabs .wt').forEach((t, i) => { const m = document.createElement('div'); m.className = 'wmob'; m.innerHTML = `<img src="${$$('.wimg img')[i].getAttribute('src')}" alt="" loading="lazy">`; t.appendChild(m) }) }

/* headings fill word by word as they scroll in */
const fxs = $$('.fx');
fxs.forEach(h => { h.innerHTML = h.innerHTML.split(/(<br>)/).map(p => p === '<br>' ? p : p.split(' ').filter(Boolean).map(w => `<span>${w}</span>`).join(' ')).join('') });
let fq = 0;
const fill = () => { fq = 0; fxs.forEach(h => { const r = h.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; const p = Math.min(1, Math.max(0, (innerHeight * .92 - r.top) / (innerHeight * .4))), ws = $$('span', h), n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)) }) };
if (fxs.length) { addEventListener('scroll', () => { if (!fq) fq = requestAnimationFrame(fill) }, { passive: true }); fill() }

/* faq */
$$('.qa button').forEach(b => b.onclick = () => { const it = b.parentElement, was = it.classList.contains('on'); $$('.qa').forEach(x => { x.classList.remove('on'); x.querySelector('button').setAttribute('aria-expanded', 'false') }); if (!was) { it.classList.add('on'); b.setAttribute('aria-expanded', 'true') } setTimeout(() => window.__lenis && window.__lenis.resize(), 450) });

/* pricing billing toggle */
$$('#bill button').forEach(b => b.onclick = () => { $$('#bill button').forEach(x => x.classList.toggle('on', x === b)); const y = b.dataset.b === 'y'; $$('.plan .m').forEach(m => { m.classList.add('swap'); setTimeout(() => { m.textContent = y ? m.dataset.y : m.dataset.m; m.classList.remove('swap') }, 180) }) });

/* blog filters and load more */
const bl = $('#bl');
if (bl) {
 let cat = '', shown = 3; const posts = $$('.bpost', bl), more = $('#more');
 const apply = () => { const list = posts.filter(p => !cat || p.dataset.cat === cat); posts.forEach(p => p.style.display = 'none'); list.forEach((p, i) => { if (i < shown) { p.style.display = ''; p.classList.add('in') } }); more.style.display = list.length > shown ? '' : 'none'; window.__lenis && window.__lenis.resize() };
 $$('#cats button').forEach(b => b.onclick = () => { $$('#cats button').forEach(x => x.classList.toggle('on', x === b)); cat = b.dataset.c; shown = 3; apply() });
 more.onclick = () => { shown += 3; apply() }; apply();
}

/* table of contents highlight */
const tocLinks = $$('.toc nav a');
if (tocLinks.length) { const heads = tocLinks.map(a => $(a.getAttribute('href'))); const tio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = heads.indexOf(e.target); tocLinks.forEach((a, k) => a.classList.toggle('on', k === i)) } }), { rootMargin: '-20% 0px -70% 0px' }); heads.forEach(h => h && tio.observe(h)) }

/* contact form */
const cf = $('#cform form');
if (cf) cf.onsubmit = e => { e.preventDefault(); const f = new FormData(cf), err = $('.err', cf), em = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
 if (!f.get('fn').trim() || !f.get('ln').trim()) return err.textContent = 'Please add your first and last name.';
 if (!em.test(f.get('e').trim())) return err.textContent = 'Please use a valid work email.';
 if (!f.get('c').trim()) return err.textContent = 'Please add your company name.';
 if (!f.get('r')) return err.textContent = 'Please choose your role.';
 err.textContent = ''; $('#cform').classList.add('sent') };

/* newsletter */
$$('.newsF').forEach(f => f.onsubmit = e => { e.preventDefault(); const v = f.querySelector('input').value.trim(), ok = f.parentElement.querySelector('.ok'); ok.style.display = 'block'; if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { ok.style.color = '#c0392b'; ok.textContent = 'Please enter a valid email.'; return } ok.style.color = ''; ok.textContent = 'You are on the list. Thanks for subscribing.'; f.reset() });
})();
