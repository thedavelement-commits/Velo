(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ico = id => `<svg><use href="#${id}"/></svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* menu */
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => menu.classList.toggle('open');
$$('#menu a').forEach(a => a.onclick = () => menu.classList.remove('open'));

/* brand marquee */
const brands = [['b1','Lumora'],['b2','Brightpath'],['b3','Kestrel'],['b4','Tidal'],['b5','Halcyon'],['b6','Fieldnote'],['b7','Oakline'],['b8','Mercer']];
$('#logoRow').innerHTML = [...brands, ...brands].map(([g, n]) => `<span class="blogo"><svg><use href="#${g}"/></svg>${n}</span>`).join('');

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el, i) => { const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('reveal')) : []; el.style.transitionDelay = Math.min(sib.indexOf(el), 5) * 80 + 'ms'; io.observe(el) });

/* count up */
const co = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; co.unobserve(e.target); const t = +e.target.dataset.count, s = performance.now(), d = 1600;
 const f = n => { const p = Math.min(1, (n - s) / d), v = Math.round(t * (1 - Math.pow(1 - p, 4))); e.target.textContent = v; if (p < 1) requestAnimationFrame(f) }; reduce ? e.target.textContent = t : requestAnimationFrame(f) }), { threshold: .6 });
$$('[data-count]').forEach(el => co.observe(el));

/* pinned scroll story */
const pin = $('#pin'), words = $$('#pin [data-w]'), fls = $$('#pin .fl');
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

/* bento: task status cycling */
const st = [['Done', 'tag'], ['In progress', 'tag y'], ['To do', 'tag b']];
let ti = 0;
setInterval(() => { const rows = $$('#tasks .trow'); const r = rows[ti % 3], tag = r.querySelector('span'); const cur = st.findIndex(s => s[0] === tag.textContent); const nx = st[(cur + 2) % 3]; tag.textContent = nx[0]; tag.className = nx[1]; r.classList.add('flash'); setTimeout(() => r.classList.remove('flash'), 700); ti++ }, 2200);

/* bento: steps build in */
const stepsEl = $('#steps');
new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('.step', stepsEl).forEach((s, i) => setTimeout(() => s.classList.add('on'), 250 + i * 420)) }), { threshold: .4 }).observe(stepsEl);

/* automation card highlight */
const acs = $$('#auto .acard'); let ai = 0;
setInterval(() => { acs.forEach((a, i) => a.classList.toggle('on', i === ai)); ai = (ai + 1) % acs.length }, 1600);

/* doc tags */
const dts = $$('#doc .tags span'); let di = 0;
setInterval(() => { dts.forEach((t, i) => t.classList.toggle('on', i === di)); di = (di + 1) % dts.length }, 1400);

/* testimonials */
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

/* workflow tabs */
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

/* impact marquee */
const imp = [['i1', 'b2', 'Brightpath', '61%', 'Less manual effort'], ['i2', 'b5', 'Halcyon', '3.4x', 'Return in year one'], ['i3', 'b3', 'Kestrel', '47%', 'Lower operational overhead'], ['i4', 'b1', 'Lumora', '11hrs', 'Saved per person each week'], ['i5', 'b8', 'Mercer', '94%', 'Team adoption rate'], ['i6', 'b4', 'Tidal', '38%', 'Faster delivery']];
const card = ([im, g, c, v, l]) => `<div class="ic"><img src="/img/${im}.jpg" alt="" loading="lazy"><span class="co"><svg><use href="#${g}"/></svg>${c}</span><div class="v"><b>${v}</b><span>${l}</span></div></div>`;
$('#irow').innerHTML = [...imp, ...imp].map(card).join('');

/* integrations: invented app glyphs */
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

/* blog */
const posts = [
 { img: '/img/b0.jpg', cat: 'Featured', d: 'Mar 4, 2026', t: '6 min read', h: 'Why busy teams still miss deadlines', b: ['From the outside, a busy team and a productive team look exactly the same. Calendars are full, channels are loud and everyone is working hard. The difference only shows up at the end of the quarter.', 'Busyness grows when the next step is unclear. People fill the gap with meetings, check ins and status updates, which feel like progress but rarely move the work forward.', 'The teams that ship on time make three things visible: who owns each piece of work, what is blocked right now, and what done actually looks like. When those three answers live in one place, the noise drops and momentum returns.', 'Start small. Pick one recurring project, give it a single home and agree on what a finished task means. Most teams feel the difference within two weeks.'] },
 { img: '/img/b1.jpg', cat: 'Leadership', d: 'Feb 18, 2026', t: '8 min read', h: 'Why good strategies fade and how leaders keep them alive', b: ['Most strategies do not fail because they are wrong. They fail because teams slowly lose their connection to them as daily work takes over.', 'A strategy that lives in a slide deck is forgotten by the second sprint. A strategy that shows up in how work is planned, tagged and reviewed stays alive by default.', 'Tie every project to one of a few clear goals, revisit those goals in your weekly rhythm, and celebrate work that moved them. Repetition is what turns direction into habit.'] },
 { img: '/img/b2.jpg', cat: 'Operations', d: 'Feb 2, 2026', t: '12 min read', h: 'How small delays quietly slow down growing teams', b: ['Operational drag rarely arrives all at once. It builds through unclear ownership, repeated work and updates that live in too many places.', 'Each delay feels small on its own. Together they can cost a growing team several days every month.', 'Spot it early by tracking how long work waits between steps, not just how long it takes to do. Then remove one handoff at a time, starting with the one that waits the longest.'] },
 { img: '/img/b3.jpg', cat: 'Productivity', d: 'Jan 20, 2026', t: '7 min read', h: 'The weekly review that keeps every project on track', b: ['A good weekly review takes thirty minutes and saves hours. It is the moment the team looks up from the work and checks that it still points in the right direction.', 'Keep it simple: what shipped, what is blocked, and what matters most next week. Write the answers where everyone can see them.', 'Over time the review becomes the heartbeat of the team, a steady rhythm that keeps small problems from becoming big ones.'] }
];
$('#bgrid').innerHTML = posts.slice(1).map((p, i) => `<button class="bpost reveal in" data-post="${i + 1}"><div class="im"><img src="${p.img}" alt="" loading="lazy"><span class="cat">${p.cat}</span></div><div class="meta"><span>${p.d}</span><span>${p.t}</span></div><h4>${p.h}</h4><p>${p.b[0]}</p><span class="more">Read more ${ico('chev')}</span></button>`).join('');

/* faq */
const faqs = [
 ['What kind of teams is Velo built for?', 'Velo is built for B2B teams that need more than a task list. Operations, product, strategy and cross functional teams who juggle several projects and people get the most from it.'],
 ['Can I use Velo alongside my existing tools?', 'Yes. Velo connects with the tools your team already uses for chat, files and calendars. Most teams start by moving one workflow into Velo and grow from there.'],
 ['Do I need technical skills to set it up?', 'Not at all. Workspaces, automations and views need no code. If you can sketch a process on a whiteboard, you can build it in Velo.'],
 ['How customisable are workspaces and views?', 'Very. Each workspace can follow your own process. You choose how tasks are grouped, what is visible and how progress is tracked.'],
 ['Is our data secure?', 'Yes. Velo uses strong encryption with role based access, so you decide who can see and edit what. It is built with the security needs of growing companies in mind.']
];
$('#qa').innerHTML = faqs.map(([q, a], i) => `<div class="qa ${i === 0 ? 'on' : ''}"><button aria-expanded="${i === 0}">${q}<i></i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('');
$$('.qa button').forEach(b => b.onclick = () => { const it = b.parentElement, was = it.classList.contains('on'); $$('.qa').forEach(x => { x.classList.remove('on'); x.querySelector('button').setAttribute('aria-expanded', 'false') }); if (!was) { it.classList.add('on'); b.setAttribute('aria-expanded', 'true') } });

/* modal */
const ov = $('#ov'), mod = $('#mod');
function open(html, wide) { mod.className = 'mod' + (wide ? ' wide' : ''); mod.innerHTML = `<button class="x" aria-label="Close">${ico('x')}</button>` + html; ov.classList.add('open'); mod.scrollTop = 0; $('.x', mod).onclick = close; document.body.style.overflow = 'hidden'; window.__lenis&&window.__lenis.stop(); }
function close() { ov.classList.remove('open'); document.body.style.overflow = ''; window.__lenis&&window.__lenis.start(); }
ov.onclick = e => { if (e.target === ov) close() }; addEventListener('keydown', e => e.key === 'Escape' && close());
function demo() {
 open(`<span class="pill">Contact us</span><h3>Talk to the Velo team.</h3><p>Tell us a little about your team and we will get back to you within one business day.</p>
 <form id="df" novalidate><label class="fld"><span>Full name</span><input name="n" autocomplete="name"></label><label class="fld"><span>Work email</span><input name="e" type="email" autocomplete="email"></label><label class="fld"><span>Team size</span><select name="s"><option>1 to 10</option><option selected>11 to 50</option><option>51 to 200</option><option>200+</option></select></label><label class="fld"><span>How can we help?</span><input name="m" placeholder="A demo, pricing, a question"></label><div class="err" id="de"></div><button class="btn btn-k" style="width:100%;justify-content:center;height:46px">Send message</button></form>`);
 $('#df').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), n = f.get('n').trim(), em = f.get('e').trim();
  if (!n) return $('#de').textContent = 'Please add your name.'; if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return $('#de').textContent = 'Please use a valid work email.';
  mod.innerHTML = `<button class="x" aria-label="Close">${ico('x')}</button><div class="done"><div class="ck">${ico('tick')}</div><h3>Thanks, ${n.split(' ')[0]}.</h3><p style="color:var(--mutD)">We will reply to ${em} within one business day.</p><button class="btn btn-k" id="dok" style="margin-top:8px">Done</button></div>`; $('.x', mod).onclick = close; $('#dok').onclick = close };
}
document.addEventListener('click', e => { const d = e.target.closest('[data-demo]'); if (d) { e.preventDefault(); menu.classList.remove('open'); demo() }
 const p = e.target.closest('[data-post]'); if (p) { const x = posts[+p.dataset.post]; open(`<div class="art"><span class="meta">${x.cat} · ${x.d} · ${x.t}</span><h3>${x.h}</h3><img src="${x.img}" alt="">${x.b.map(t => `<p>${t}</p>`).join('')}</div>`, true) }
 const l = e.target.closest('[data-legal]'); if (l) { const t = l.dataset.legal === 'terms'; open(`<h3>${t ? 'Terms of service' : 'Privacy policy'}</h3><p>${t ? 'By using Velo you agree to use your workspace lawfully and to keep your account details safe. Paid plans renew monthly until cancelled, and you can export your data at any time.' : 'We collect only what we need to run your workspace. Your data is encrypted, never sold, and you can ask for a copy or full deletion at any time by contacting our team.'}</p>`) } });

/* newsletter */
$('#newsF').onsubmit = e => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); const ok = $('#newsOk'); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { ok.style.display = 'block'; ok.style.color = '#c0392b'; ok.textContent = 'Please enter a valid email.'; return } ok.style.color = ''; ok.textContent = 'You are on the list. Thanks for subscribing.'; ok.style.display = 'block'; e.target.reset() };
})();
