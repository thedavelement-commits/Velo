import os, re
B = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(B)
src = open(os.path.join(B, 'home_src.html')).read()
lines = src.split('\n')
SVG = src[src.index('<svg width="0"'):src.index('</svg>\n\n<header') + 6]
CH = '<svg><use href="#chev"/></svg>'

POSTS = [
 dict(slug='why-busy-teams-still-miss-deadlines', cat='Operations', date='Mar 4, 2026', t='6 min read', img='b0', au=('Hannah Cole','Head of Operations','t2'),
  h='Why busy teams still miss deadlines', x='Activity and progress look the same from the outside, yet they lead to very different results. Here is how teams close the gap between motion and momentum.',
  secs=[('The gap nobody talks about','From the outside, a busy team and a productive team look exactly the same. Calendars are full, channels are loud and everyone is working hard. The difference only shows up at the end of the quarter, when one team has shipped and the other is still catching up.'),
        ('What busyness really costs','Busyness grows when the next step is unclear. People fill the gap with meetings, check ins and status updates, which feel like progress but rarely move the work forward. Over a quarter, those hours add up to whole projects that never started.'),
        ('Three things to make visible','The teams that ship on time make three things visible: who owns each piece of work, what is blocked right now, and what done actually looks like. When those three answers live in one place, the noise drops and momentum returns.'),
        ('Where to start','Start small. Pick one recurring project, give it a single home and agree on what a finished task means. Most teams feel the difference within two weeks.')],
  quote='When the next step is clear, people stop filling the gap with meetings.'),
 dict(slug='why-good-strategies-fade', cat='Leadership', date='Feb 18, 2026', t='8 min read', img='b1', au=('Daniel Okafor','Product Lead','t1'),
  h='Why good strategies fade and how leaders keep them alive', x='Most strategies do not fail because they are wrong. They fail because teams slowly lose their connection to them as daily work takes over.',
  secs=[('Strategy lives in the work','A strategy that lives in a slide deck is forgotten by the second sprint. A strategy that shows up in how work is planned, tagged and reviewed stays alive by default.'),
        ('Repeat the few things that matter','Tie every project to one of a few clear goals, revisit those goals in your weekly rhythm, and celebrate work that moved them. Repetition is what turns direction into habit.'),
        ('Make tradeoffs out loud','When priorities clash, say which one wins and why. Teams trust a strategy they can see being used to make real decisions.')],
  quote='A strategy nobody uses to make a decision is just a document.'),
 dict(slug='how-small-delays-slow-growing-teams', cat='Operations', date='Feb 2, 2026', t='12 min read', img='b2', au=('Marco Silva','Engineering Manager','t3'),
  h='How small delays quietly slow down growing teams', x='Operational drag rarely arrives all at once. It builds through unclear ownership, repeated work and updates that live in too many places.',
  secs=[('Drag builds slowly','Each delay feels small on its own. A handoff waits a day, a decision waits for a meeting, a file waits for someone to find it. Together they can cost a growing team several days every month.'),
        ('Measure the waiting','Spot drag early by tracking how long work waits between steps, not just how long it takes to do. Waiting time is usually where most of the delay hides.'),
        ('Remove one handoff at a time','Start with the handoff that waits the longest. Automate it, give it a clear owner or remove it completely, then move to the next one.')],
  quote='Most delay hides in the waiting, not the work.'),
 dict(slug='the-weekly-review-that-keeps-projects-on-track', cat='Planning', date='Jan 20, 2026', t='7 min read', img='b3', au=('Ruth Mensah','Delivery Lead','t2'),
  h='The weekly review that keeps every project on track', x='A good weekly review takes thirty minutes and saves hours. It is the moment the team looks up from the work and checks the direction.',
  secs=[('Keep it short','A good weekly review takes thirty minutes. Any longer and it becomes another meeting people dread.'),
        ('Three questions','What shipped, what is blocked, and what matters most next week. Write the answers where everyone can see them.'),
        ('Make it a rhythm','Over time the review becomes the heartbeat of the team, a steady rhythm that keeps small problems from becoming big ones.')],
  quote='Thirty minutes a week is cheaper than one missed deadline.'),
 dict(slug='the-real-reason-teams-lose-momentum', cat='Collaboration', date='Jan 8, 2026', t='6 min read', img='i1', au=('Leo Barros','Product Designer','t3'),
  h='The real reason teams lose momentum and how to rebuild it', x='Momentum rarely disappears overnight. It erodes slowly through unclear goals, shifting priorities and too many open threads.',
  secs=[('Momentum is fragile','Teams lose momentum when too many things are open at once. Every unfinished task pulls a little attention away from the work that matters.'),
        ('Close before you open','Finish or drop work before starting something new. A shorter list of active work is the fastest way to feel progress again.'),
        ('Celebrate finished work','Make shipping visible. A quick note when something is done reminds everyone that the work is moving.')],
  quote='Fewer open threads, more finished work.'),
 dict(slug='a-planning-rhythm-your-team-follows', cat='Planning', date='Dec 14, 2025', t='6 min read', img='i3', au=('Hannah Cole','Head of Operations','t2'),
  h='How to build a planning rhythm your team actually follows', x='A strong planning rhythm keeps teams aligned without adding meetings. Here is a simple structure that sticks.',
  secs=[('Plan in layers','Set direction each quarter, choose priorities each month and plan work each week. Each layer is short because the one above it already did the thinking.'),
        ('Use the same template','Teams follow a rhythm when it feels familiar. Keep the same headings and the same order every time.'),
        ('Review, then plan','Always look back before looking forward. Ten minutes of review makes the next plan far more realistic.')],
  quote='A rhythm sticks when it feels familiar.'),
 dict(slug='the-cost-of-slow-decisions', cat='Leadership', date='Dec 8, 2025', t='6 min read', img='i6', au=('Daniel Okafor','Product Lead','t1'),
  h='The real impact of slow decision making in growing teams', x='Slow decisions rarely look like a problem until a whole quarter has drifted. Here is how to speed them up without losing quality.',
  secs=[('Delay is a decision too','Every decision left open is a decision to wait. Work queues up behind it and people start guessing.'),
        ('Decide who decides','Most slow decisions are really unclear ownership. Name one owner for each decision and a date it will be made.'),
        ('Write it down','Record what was decided and why, in the same place as the work. It saves the same debate from happening twice.')],
  quote='Most slow decisions are really unclear ownership.'),
]
CATS = ['All', 'Operations', 'Leadership', 'Planning', 'Collaboration']
FAQ = [
 ('What kind of teams is Velo built for?', 'Velo is built for B2B teams that need more than a task list. Operations, product, strategy and cross functional teams who juggle several projects and people get the most from it.'),
 ('Can I use Velo alongside my existing tools?', 'Yes. Velo connects with the tools your team already uses for chat, files and calendars. Most teams start by moving one workflow into Velo and grow from there.'),
 ('Do I need technical skills to set it up?', 'Not at all. Workspaces, automations and views need no code. If you can sketch a process on a whiteboard, you can build it in Velo.'),
 ('How customisable are workspaces and views?', 'Very. Each workspace can follow your own process. You choose how tasks are grouped, what is visible and how progress is tracked.'),
 ('Is our data secure?', 'Yes. Velo uses strong encryption with role based access, so you decide who can see and edit what. It is built with the security needs of growing companies in mind.'),
]

def head(title, desc):
    h = src[:src.index('<svg width="0"')]
    h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', h)
    h = re.sub(r'<meta name="description" content=".*?">', f'<meta name="description" content="{desc}">', h)
    h = h.replace('<link rel="stylesheet" href="/style.css">', '<link rel="stylesheet" href="/style.css">\n<link rel="stylesheet" href="/pages.css">')
    return h + SVG + '\n'

NAV = f'''<header class="nav" id="nav">
 <div class="wrap">
  <a href="/" class="logo" aria-label="Velo home"><svg><use href="#mark"/></svg>Velo</a>
  <nav class="links"><a href="/#features">Features</a><a href="/pricing">Pricing</a><a href="/blog">Blog</a><a href="/contact">Contact</a></nav>
  <div class="right"><a class="btn btn-w" href="/contact">Book a demo</a><button class="burger" id="burger" aria-label="Menu"><i></i><i></i><i></i></button></div>
 </div>
 <div class="menu" id="menu"><a href="/#features">Features</a><a href="/pricing">Pricing</a><a href="/blog">Blog</a><a href="/contact">Contact</a><a class="btn btn-g" href="/contact">Book a demo</a></div>
</header>
'''

def faq_sec(light=True):
    return f'''<section class="sec" id="faq">
 <div class="wrap faq">
  <div class="l"><span class="pill reveal"><svg><use href="#chat"/></svg>FAQ</span><h2 class="reveal fx">Common questions, straight answers</h2><p class="reveal">Have a question that is not covered here? Reach out and we will reply within one business day.</p><a class="btn btn-k reveal" href="/contact">Contact us</a></div>
  <div class="r reveal" id="qa">{''.join(f'<div class="qa{" on" if i==0 else ""}"><button aria-expanded="{"true" if i==0 else "false"}">{q}<i></i></button><div class="ans"><div><p>{a}</p></div></div></div>' for i,(q,a) in enumerate(FAQ))}</div>
 </div>
</section>
'''

cta_start = src.index('<section class="dark frame cta">'); cta_end = src.index('</main>')
CTA = src[cta_start:cta_end]
CTA = CTA.replace('<button class="btn btn-g" data-demo>Book your demo <svg><use href="#chev"/></svg></button>', f'<a class="btn btn-g" href="/contact">Start your free trial {CH}</a>')
CTA = CTA.replace('<span><svg><use href="#card"/></svg>No commitment</span><span><svg><use href="#clock"/></svg>30 minute walkthrough</span>', '<span><svg><use href="#card"/></svg>No credit card</span><span><svg><use href="#clock"/></svg>14 day free trial</span>')
CTA = CTA.replace('<a href="#top">Home</a><a href="#features">Features</a><a href="#blog">Blog</a><button data-demo>Contact</button>', '<a href="/">Home</a><a href="/pricing">Pricing</a><a href="/blog">Blog</a><a href="/contact">Contact</a>')
CTA = CTA.replace('<button data-legal="terms">Terms of service</button><button data-legal="privacy">Privacy policy</button>', '<a href="/legal/terms-of-service">Terms of service</a><a href="/legal/privacy-policy">Privacy policy</a>')
CTA = CTA.replace('<button class="btn btn-k" data-demo>Get started</button>', '<a class="btn btn-k" href="/contact">Start building</a>')
CTA = CTA.replace('id="newsF"', 'class="newsF"').replace('class="ok" id="newsOk"', 'class="ok"')
CTA = CTA.replace('<small>One useful email a month. Unsubscribe any time.</small>', '<small>By subscribing you agree to our <a href="/legal/terms-of-service">Terms</a> and <a href="/legal/privacy-policy">Privacy policy</a>.</small>')
for s, n in [('x', 'https://x.com'), ('in', 'https://linkedin.com'), ('ig', 'https://instagram.com')]:
    pass
CTA = CTA.replace('<span class="soc" aria-hidden="true"><span>', '<span class="soc"><a href="https://x.com" target="_blank" rel="noopener" aria-label="X">', 1)
CTA = re.sub(r'</svg></span><span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98', '</svg></a><a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98', CTA)
CTA = re.sub(r'</svg></span><span><svg viewBox="0 0 24 24" fill="none"', '</svg></a><a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none"', CTA)
CTA = CTA.replace('</svg></span></span></div>', '</svg></a></span></div>')
FOOT = '</main>\n<script src="/lenis.min.js"></script>\n<script src="/smooth.js"></script>\n<script src="/main.js"></script>\n</body>\n</html>\n'

def page(title, desc, body, faq=True):
    return head(title, desc) + NAV + '<main id="top">\n' + body + (faq_sec() if faq else '') + CTA + FOOT

def write(p, h):
    f = os.path.join(ROOT, p); os.makedirs(os.path.dirname(f), exist_ok=True); open(f, 'w').write(h)

def bcard(p):
    return f'''<a class="bpost reveal" href="/blog/{p['slug']}" data-cat="{p['cat']}"><div class="im"><img src="/img/{p['img']}.jpg" alt="" loading="lazy"><span class="cat">{p['cat']}</span></div><div class="meta"><span>{p['date']}</span><span>{p['t']}</span></div><h4>{p['h']}</h4><p>{p['x']}</p><span class="more">Read more {CH}</span></a>'''

def bfeat(p):
    return f'''<a class="bfeat reveal" href="/blog/{p['slug']}"><div class="im"><img src="/img/{p['img']}.jpg" alt="" loading="lazy"></div><div class="tx"><small>Featured post</small><h3>{p['h']}</h3><p>{p['x']}</p><span class="more">Read more {CH}</span></div></a>'''

# ---------- home
body = src[src.index('<section class="dark frame">'):src.index('<section class="sec" id="faq">')]
body = body.replace(f'<button class="btn btn-g" data-demo>Get started {CH}</button><a class="btn btn-d" href="#features">Explore features</a>', f'<a class="btn btn-g" href="/contact">Start building {CH}</a><a class="btn btn-d" href="/#features">Explore features</a>')
b0 = body.index('<div class="bfeat reveal"'); b1 = body.index('<div class="bgrid" id="bgrid"></div>') + len('<div class="bgrid" id="bgrid"></div>')
body = body[:b0] + bfeat(POSTS[0]) + f'<div class="bgrid">{"".join(bcard(p) for p in POSTS[1:4])}</div>' + body[b1:]
for h2 in ['Work is scattered.', 'Work moves faster when everything stays connected.', 'Velo is trusted by teams that rely on momentum', 'How teams plan, execute and improve with Velo', 'Real operational outcomes across growing teams', 'Velo works with the tools your team already uses', 'Insights on building faster workflows for modern teams']:
    body = body.replace(f'class="reveal">{h2}</h2>', f'class="reveal fx">{h2}</h2>')
assert 'data-demo' not in body and 'data-post' not in body, 'leftover'
write('index.html', page('Velo · The workspace for fast, connected workflows', 'Velo helps teams organise information, automate routine work and move together in one flexible workspace.', body))

# ---------- pricing
plans = [('Starter', 29, 23, 'For small teams getting organised', ['5 team members','3 workspaces','5 active workflows','5GB storage','Task and project management'], 5),
         ('Pro', 59, 47, 'For teams managing several projects', ['20 team members','10 workspaces','25 active workflows','25GB storage','Task and project management','Workflow automations','Custom views and dashboards','Guest access'], 8),
         ('Business', 99, 79, 'For organisations that need full control', ['Unlimited team members','Unlimited workspaces','Unlimited active workflows','100GB storage','Task and project management','Workflow automations','Custom views and dashboards','Guest access','Advanced permissions','Admin and audit logs'], 10)]
ALL = ['Task and project management','Workflow automations','Custom views and dashboards','Guest access','Advanced permissions','Admin and audit logs']
def plan(p):
    n, m, y, d, inc, k = p
    feats = inc[:4] + [(f, f in inc) for f in ALL]
    lis = ''.join(f'<li><svg><use href="#ck"/></svg>{f}</li>' for f in inc[:4]) + ''.join(f'<li class="{"" if ok else "off"}"><svg><use href="#ck"/></svg>{f}</li>' for f, ok in feats[4:])
    return f'''<div class="plan reveal{' pop' if n=='Pro' else ''}"><h3>{n}</h3><div class="amt"><span class="cur">$</span><span class="m" data-m="{m}" data-y="{y}">{m}</span><span class="per">/mo</span></div><p>{d}</p><a class="btn {'btn-g' if n=='Pro' else 'btn-d'}" href="/contact">Choose {n} {CH}</a><small>What is included</small><ul>{lis}</ul></div>'''
rows = [('Workspaces', [('Team members','Up to 5','Up to 20','Unlimited'),('Workspaces','3','10','Unlimited'),('Storage','5 GB','25 GB','100 GB'),('Guest access',0,1,1),('Custom views and dashboards',0,1,1),('Docs and notes',1,1,1)]),
        ('Workflows and automations', [('Active workflows','5','25','Unlimited'),('Workflow automations',0,1,1),('Integrations','3','15','Unlimited'),('Chat and email notifications',0,1,1),('Drive and calendar sync',0,1,1),('API access',0,0,1),('Recurring tasks',0,1,1),('Reporting and analytics',0,1,1)]),
        ('Security and administration', [('Two factor authentication',1,1,1),('Advanced permissions',0,0,1),('Admin and audit logs',0,0,1),('Single sign on',0,0,1),('Priority support',0,0,1),('Custom onboarding',0,0,1)])]
def cell(v):
    if v == 1: return '<span class="y"><svg><use href="#ck"/></svg></span>'
    if v == 0: return '<span class="n"><svg><use href="#x"/></svg></span>'
    return v
cmp_html = ''.join(f'<div class="cgroup"><h4>{g}</h4>' + ''.join(f'<div class="crow"><span>{r[0]}</span>{"".join(f"<span>{cell(v)}</span>" for v in r[1:])}</div>' for r in rs) + '</div>' for g, rs in rows)
pricing = f'''<section class="dark frame phero"><div class="wrap">
 <span class="pill reveal"><svg><use href="#card"/></svg>Pricing</span>
 <h1 class="reveal">Flexible pricing plans</h1>
 <p class="reveal">Whether you are a small team finding its rhythm or a growing company running complex workflows, there is a plan that fits.</p>
 <div class="logos"><div class="row" id="logoRow"></div></div>
 <div class="bill reveal" id="bill"><button class="on" data-b="m">Monthly</button><button data-b="y">Yearly <em>Save 20%</em></button></div>
 <div class="plans">{''.join(plan(p) for p in plans)}</div>
</div></section>
<section class="sec cmp"><div class="wrap">
 <div class="chead"><span></span>{''.join(f'<div><b>{p[0]}</b><small>${p[2]} per user a month billed yearly</small><a class="btn {"btn-k" if p[0]=="Pro" else "btn-o2"}" href="/contact">Choose {p[0]}</a></div>' for p in plans)}</div>
 {cmp_html}
</div></section>
'''
tsec = src[src.index('<section class="tsec">'):src.index('<section class="sec" style="padding-top:20px">')].replace('class="reveal">Velo is trusted', 'class="reveal fx">Velo is trusted')
write('pricing.html', page('Pricing · Velo', 'Simple plans for teams of every size.', pricing + tsec))

# ---------- blog
blog = f'''<section class="dark frame phero left"><div class="wrap">
 <span class="pill reveal"><svg><use href="#news"/></svg>Blog</span>
 <h1 class="reveal">Insights on building faster workflows for modern teams</h1>
 <p class="reveal">Practical systems and coordination ideas that help teams stay focused and keep moving.</p>
 {bfeat(POSTS[0])}
</div></section>
<section class="sec bloglist"><div class="wrap">
 <div class="cats reveal" id="cats">{''.join(f'<button class="{"on" if c=="All" else ""}" data-c="{"" if c=="All" else c}">{c}</button>' for c in CATS)}</div>
 <div class="bgrid light" id="bl">{''.join(bcard(p) for p in POSTS[1:])}</div>
 <div class="lm"><button class="btn btn-k" id="more">Load more posts</button></div>
</div></section>
'''
write('blog.html', page('Blog · Velo', 'Insights on building faster workflows for modern teams.', blog))

for i, p in enumerate(POSTS):
    toc = ''.join(f'<a href="#s{k}">{t}</a>' for k, (t, _) in enumerate(p['secs']))
    secs = ''.join(f'<h2 id="s{k}">{t}</h2><p>{b}</p>' + (f'<blockquote>“{p["quote"]}”</blockquote>' if k == 0 else '') for k, (t, b) in enumerate(p['secs']))
    related = [q for q in POSTS if q is not p][:3]
    body = f'''<section class="dark frame phead2"><div class="wrap narrow">
 <div class="ptop reveal"><span class="pill">{p['cat']}</span><a class="backl" href="/blog">Back to blog {CH}</a></div>
 <h1 class="reveal">{p['h']}</h1>
 <p class="reveal">{p['x']}</p>
 <div class="pmeta reveal"><div class="au"><img src="/img/{p['au'][2]}.jpg" alt=""><div><b>{p['au'][0]}</b><small>{p['au'][1]}</small></div></div><span>{p['date']} · {p['t']}</span></div>
 <div class="pimg reveal"><img src="/img/{p['img']}.jpg" alt=""></div>
</div></section>
<section class="sec art"><div class="wrap agrid">
 <aside class="toc"><div class="tcard"><span><svg><use href="#news"/></svg>Table of contents</span><nav>{toc}</nav></div></aside>
 <div class="abody">{secs}</div>
</div></section>
<section class="sec rel"><div class="wrap"><h2 class="reveal fx">More from the blog</h2><div class="bgrid light">{''.join(bcard(q) for q in related)}</div></div></section>
'''
    write(f'blog/{p["slug"]}.html', page(f'{p["h"]} · Velo', p['x'], body, faq=False))

# ---------- contact
contact = f'''<section class="dark frame chero"><div class="wrap cgrid">
 <div>
  <span class="pill reveal"><svg><use href="#clock"/></svg>Reply within 24 hours</span>
  <h1 class="reveal">Book a demo</h1>
  <p class="reveal">See how Velo works for your team in a 30 minute walkthrough. No pitch and no pressure, just a clear look at whether it is the right fit.</p>
  <div class="notes reveal"><span><svg><use href="#card"/></svg>No credit card</span><span><svg><use href="#clock"/></svg>14 day free trial</span></div>
  <div class="clogos reveal" id="clogos"></div>
 </div>
 <div class="cform reveal" id="cform">
  <form novalidate>
   <div class="two"><label class="fld"><span>First name*</span><input name="fn" placeholder="John" autocomplete="given-name"></label><label class="fld"><span>Last name*</span><input name="ln" placeholder="Meyer" autocomplete="family-name"></label></div>
   <label class="fld"><span>Work email*</span><input name="e" type="email" placeholder="john@company.com" autocomplete="email"></label>
   <label class="fld"><span>Company name*</span><input name="c" placeholder="Company"></label>
   <label class="fld"><span>Team size</span><select name="s"><option value="">Select…</option><option>Just me</option><option>2 to 10 people</option><option>11 to 50 people</option><option>51 to 200 people</option><option>200+ people</option></select></label>
   <label class="fld"><span>What best describes your role?*</span><select name="r"><option value="">Select…</option><option>Operations and workflow</option><option>Product and engineering</option><option>Strategy and leadership</option><option>Marketing and growth</option><option>Finance and admin</option><option>Other</option></select></label>
   <label class="chk"><input type="checkbox" name="u"><span>Yes, I would like product updates and insights from Velo. Unsubscribe any time.</span></label>
   <div class="err"></div>
   <button class="btn btn-g">Send an enquiry</button>
   <small class="terms">By submitting, you agree to our <a href="/legal/terms-of-service">Terms of service</a> and <a href="/legal/privacy-policy">Privacy policy</a>.</small>
  </form>
  <div class="done"><div class="ck"><svg><use href="#tick"/></svg></div><h3>Thanks, we have your request.</h3><p>Someone from the Velo team will reply within one business day to find a time that suits you.</p></div>
 </div>
</div></section>
<section class="sec ways"><div class="wrap">
 <h2 class="reveal fx">Prefer a different way to connect?</h2>
 <div class="w3">
  <div class="reveal"><b>Email us directly</b><p>For questions, partnerships or anything else</p><a href="mailto:hello@velo.app">hello@velo.app</a></div>
  <div class="reveal"><b>Live chat</b><p>Talk to the team in real time during business hours</p><a href="https://wa.me/" target="_blank" rel="noopener">Chat with us</a></div>
  <div class="reveal"><b>Follow along</b><p>Product updates, tips and behind the scenes</p><span class="soc2"><a href="https://x.com" target="_blank" rel="noopener" aria-label="X">X</a><a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">in</a><a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">ig</a></span></div>
 </div>
</div></section>
'''
write('contact.html', page('Book a demo · Velo', 'See how Velo works for your team in a 30 minute walkthrough.', contact))

# ---------- legal
TERMS = [('Introduction','These terms govern your use of the Velo platform and website. By creating a workspace or using the site, you agree to them.'),
 ('Definitions','Customer means the organisation that signs up for Velo. User means a person the Customer invites. Platform means the Velo web and mobile apps. Subscription means the paid plan the Customer selects.'),
 ('Use of the platform','Velo grants Customers and their Users access to the Platform for the length of their subscription. You agree to use it lawfully and to keep your login details safe.'),
 ('Services','We operate and maintain the Platform with reasonable care and aim for high availability. Planned maintenance is announced in advance wherever possible.'),
 ('Customer responsibilities','The Customer is responsible for the content its Users add and for making sure all Users follow these terms.'),
 ('Subscription and payment','Paid plans renew monthly or yearly until cancelled. Prices exclude tax. We give thirty days notice before any price change.'),
 ('Your data','You keep full ownership of everything you add to Velo. We process it only to provide the service, and you can export it at any time.'),
 ('Confidentiality','Both parties keep any private information shared during the relationship confidential.'),
 ('Limitation of liability','Our liability is limited to the fees paid in the three months before a claim. We are not liable for indirect losses.'),
 ('Ending your subscription','You can cancel at any time from your workspace settings. Your data stays available to export for thirty days after cancellation.')]
PRIV = [('Who we are','Velo provides the Velo workspace platform. For any privacy question, write to privacy@velo.app.'),
 ('What we collect','Account details such as your name and email, the content you add to your workspace, and basic usage data that helps us improve the product.'),
 ('How we use it','To run and secure your workspace, provide support, send the updates you ask for and improve Velo. We never sell your data.'),
 ('Who we share it with','Trusted providers that help us host, secure and support the platform, each bound by strict data agreements.'),
 ('How long we keep it','For as long as your account is active, then for thirty days after cancellation so you can export your work.'),
 ('Your rights','You can access, correct, export or delete your data at any time, or ask us to stop using it for marketing.'),
 ('Security','Data is encrypted in transit and at rest, with role based access inside your workspace.'),
 ('Changes','If this policy changes in a meaningful way, we will tell you by email before it takes effect.')]
def legal(slug, title, items):
    toc = ''.join(f'<a href="#s{k}">{k+1}. {t}</a>' for k, (t, _) in enumerate(items))
    sec = ''.join(f'<h2 id="s{k}">{k+1}. {t}</h2><p>{b}</p>' for k, (t, b) in enumerate(items))
    body = f'''<section class="dark frame phead2 short"><div class="wrap narrow"><span class="pill reveal"><svg><use href="#news"/></svg>Legal</span><h1 class="reveal">{title}</h1></div></section>
<section class="sec art"><div class="wrap agrid">
 <aside class="toc"><div class="tcard upd"><span><svg><use href="#clock"/></svg>Last updated</span><b>Mar 20, 2026</b></div><div class="tcard"><span><svg><use href="#news"/></svg>Table of contents</span><nav>{toc}</nav></div></aside>
 <div class="abody"><p class="intro">These {title.lower()} explain how Velo works with you. Please read them carefully before using the platform.</p>{sec}</div>
</div></section>'''
    write(f'legal/{slug}.html', page(f'{title} · Velo', title, body, faq=False))
legal('terms-of-service', 'Terms of Service', TERMS)
legal('privacy-policy', 'Privacy Policy', PRIV)
print('built')
