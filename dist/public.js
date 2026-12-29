// Home page and the five topic pages. No login needed.
(() => {
const { E, ico, ARR, OUT, nav, foot } = UI;
const $ = s => document.querySelector(s), S = SCP, PG = document.body.dataset.page, app = $('#app');
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const T = S.topics, topic = k => T.find(t => t[0] == k), img = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const link = u => { let s = String(u || '').trim(); if (!s) return ''; if (!/^https?:\/\//i.test(s)) s = 'https://' + s; try { const x = new URL(s); return x.hostname.includes('.') ? x.href : ''; } catch (e) { return ''; } };
const days = d => Math.round((new Date(d + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5);
const left = n => n == 0 ? 'Today' : n == 1 ? 'Tomorrow' : n + ' days left';
const day = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
let session = get('scp_s', null), me = session && (get('scp_u', []) || []).find(u => u.id == session.id);
const firstOf = b => { for (const g of SCP_BRANCHES.courses) for (const c in g[2]) if (g[2][c] == b) return c; return ''; };
const exact = me ? String(me.y || '').replace(/, \S+ year$/, '') : '', myCourse = S.streamOf(exact) ? exact : me ? firstOf(SCP_BRANCHES.of(me.y)) : '';
const asked = new URLSearchParams(location.search).get('course');
let course = [asked, get('scp_course', ''), myCourse].find(c => c && S.streamOf(c)) || '';
if (asked === '') course = '';
let inn = false, ready = false, deadlines = null, blocked = false, extra = [], type = '', q = '';
const stream = () => S.streamOf(course);
const all = c => [...S.src[c], ...extra.filter(x => x.c == c)];
const mine = c => all(c).filter(s => s.b && s.b.includes(stream())), common = c => all(c).filter(s => !s.b);
const page = (t) => { const p = t[2] + (course ? '?course=' + encodeURIComponent(course) : ''); return open() ? p : 'login.html?next=' + encodeURIComponent(p); };
const open = () => inn || (!ready && !!session);
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const total = new Set(Object.values(S.src).flat().map(s => s.u)).size;

const picker = (id, empty) => `<select id="${id}" class="course"><option value="">${empty}</option>${S.courseOptions(E, course)}</select>`;
const shown = c => (deadlines || []).filter(d => (!c || d.c == c) && SCP_BRANCHES.fits(d.b, stream()));
const dl = d => `<a class="dl f-${d.c}${d.k <= 3 ? ' near' : ''}" href="${E(d.u)}" target="_blank" rel="noopener"><span><b>${E(d.t)}</b><small>Closes ${E(day(d.d))}${d.b ? ' · ' + E(SCP_BRANCHES.label(d.b)) : ''}</small></span><em>${left(d.k)}</em></a>`;
const none = c => `<p class="none">${deadlines === null ? 'Loading deadlines…' : blocked ? 'Deadlines could not be loaded. Refresh the page to try again.' : 'No open deadlines posted right now.'}</p>`;

const ticker = () => { const a = shown(); if (!a.length) return ''; const it = a.map(d => `<a href="${E(d.u)}" target="_blank" rel="noopener"><i class="dot f-${d.c}"></i><b>${E(topic(d.c)[1])}</b> ${E(d.t)} <em>${left(d.k)}</em></a>`).join(''); return `<div class="tick"><strong>Deadlines</strong><div><div class="run" style="animation-duration:${Math.max(25, a.length * 9)}s"><span>${it}</span><span aria-hidden="true" inert>${it}</span></div></div></div>`; };
const board = () => ready && !inn ? `<div class="lock"><div><h3>Log in to see live deadlines</h3><p>Deadlines and source links are for registered students. It is free.</p></div><span><a class="btn" href="login.html">Log in</a><a class="btn alt" href="login.html?tab=rg">Register</a></span></div>` : T.map(t => { const a = shown(t[0]); return `<section class="lane f-${t[0]}"><h3><i class="dot f-${t[0]}"></i>${E(t[1])}</h3>${a.length ? a.slice(0, 3).map(dl).join('') : none()}<a class="more" href="${page(t)}">${a.length > 3 ? 'All ' + a.length + ' deadlines' : 'Open ' + E(t[1])} ${ico(ARR, 16)}</a></section>`; }).join('');
const result = () => course ? `<div class="res"><h2>For ${E(course)}</h2><p>${T.reduce((n, t) => n + mine(t[0]).length, 0)} sources chosen for ${E(S.streams[stream()])}, plus the ones every student can use.</p><div class="rg">${T.map(t => `<a href="${page(t)}" style="--c:${t[4].split(',')[0]}"><b>${E(t[1])}</b><span>${inn ? mine(t[0]).slice(0, 3).map(s => E(s.n)).join('<br>') : 'Log in to open these'}</span><em>${mine(t[0]).length} for your branch ${ico(ARR, 16)}</em></a>`).join('')}</div></div>` : '';
const GROUPS = [['Engineering and technology', 'cse ece eee mech civil chem bio aero agri eng dip'], ['Science, commerce, arts and management', 'sci com arts mgmt hotel phd'], ['Health sciences', 'med nur pharm vet'], ['Law, teaching and design', 'law edu arch']];
const firstCourse = b => { for (const g of SCP_BRANCHES.courses) for (const c in g[2]) if (g[2][c] == b) return c; return ''; };

const topics = () => T.map(t => `<a href="${page(t)}" style="--c:${t[4].split(',')[0]}"><img src="${img(t[5], 700)}" alt="" loading="lazy"><span><b>${E(t[1])}</b><small>${E(t[3])}</small><em>${open() ? S.src[t[0]].length + ' sources' : 'Log in to open'} ${ico(ARR, 16)}</em></span></a>`).join('');
const home = () => `${nav()}<main>
<section class="hero" style="--p:url('${img('7972647', 1800)}')"><div class="wrap"><h1>Find scholarships, exams and jobs for your branch</h1><p>${total} hand-picked sources for ${Object.keys(S.streams).length} branches, from Mechanical to Nursing to Law, with deadlines sent to your email.</p>
<form id="find"><label for="pick">What are you studying?</label><div>${picker('pick', 'Choose your course')}<button class="btn">Show my sources</button></div></form></div></section>
<div id="tick">${ticker()}</div>
<div class="wrap" id="res" aria-live="polite">${result()}</div>
<section class="wrap sec"><h2>Closing soon</h2><p class="sub">Each topic has its own colour. Click a deadline to open its page.</p><div class="board" id="board">${board()}</div></section>
<section class="wrap sec"><h2>Explore by topic</h2><div class="topics" id="topics">${topics()}</div></section>
<section class="band"><div class="wrap"><h2>Every branch is covered</h2><p class="sub">Pick yours to see what is useful to you.</p>${GROUPS.map(g => `<h3>${g[0]}</h3><div class="chips">${g[1].split(' ').map(b => `<button data-b="${E(firstCourse(b))}" aria-pressed="${stream() == b}">${E(S.streams[b])}</button>`).join('')}</div>`).join('')}</div></section>
<section class="join" style="--p:url('${img('7973203', 1600)}')"><div class="wrap"><h2>Never miss a last date</h2><p>Register with your course and interests. When a matching deadline is posted, it comes to your email.</p><a class="btn" href="${me ? 'dashboard.html' : 'login.html?tab=rg'}">${me ? 'Open my profile' : 'Create a free account'}</a></div></section>
</main>${foot()}`;

const card = (s, t) => `<li><a class="src" href="${E(s.u)}" target="_blank" rel="noopener"><i style="background:${t[4].split(',')[0]}">${E(s.n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase())}</i><span><b>${E(s.n)}</b><small>${E(host(s.u))}</small><em>${E(s.g)}</em></span>${ico(OUT, 18)}</a></li>`;
const list = () => { const t = topic(PG), hit = s => (!type || s.g == type) && (!q || (s.n + ' ' + host(s.u) + ' ' + s.g).toLowerCase().includes(q));
  const m = (course ? mine(PG) : all(PG).filter(s => s.b)).filter(hit), c = common(PG).filter(hit), sec = (h, a) => a.length ? `<h2>${h} <small>${a.length}</small></h2><ul class="grid">${a.map(s => card(s, t)).join('')}</ul>` : '';
  const forMe = sec(course ? 'For ' + E(course) : 'Branch-specific sources', m), every = sec('For every branch', c);
  return (course ? forMe + every : every + forMe) || '<p class="none big">Nothing matches. Clear the search or choose another type.</p>'; };
const types = () => { const a = [...new Set((course ? [...mine(PG), ...common(PG)] : all(PG)).map(s => s.g))].sort(); if (!a.includes(type)) type = ''; return `<option value="">All types</option>` + a.map(x => `<option${x == type ? ' selected' : ''}>${E(x)}</option>`).join(''); };
const dlist = () => { const a = shown(PG); return a.length ? a.map(dl).join('') : none(); };
const topicPage = () => { const t = topic(PG); return `${nav()}<main><section class="hero small" style="--p:url('${img(t[5], 1600)}');--c:${t[4].split(',')[1]}"><div class="wrap"><h1>${E(t[1])}</h1><p>${E(t[3])}</p></div></section>
<div class="wrap"><section class="dbox f-${PG}"><h2><i class="dot f-${PG}"></i>Deadlines</h2><div id="dlist">${dlist()}</div></section>
<div class="bar"><label>Your course${picker('pick', 'All branches')}</label><label>Type<select id="type">${types()}</select></label><label>Search<input id="q" type="search" placeholder="Name or website" autocomplete="off"></label></div>
<div id="list" aria-live="polite">${list()}</div></div></main>${foot()}`; };

const setCourse = c => { course = c; put('scp_course', c); if (PG == 'home') { $('#res').innerHTML = result(); $('#board').innerHTML = board(); $('#tick').innerHTML = ticker(); $('#topics').innerHTML = topics(); document.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', S.streamOf(b.dataset.b) == stream() && !!stream())); } else { $('#type').innerHTML = types(); $('#list').innerHTML = list(); $('#dlist').innerHTML = dlist(); } };
const start = () => {
app.innerHTML = PG == 'home' ? home() : topicPage();
$('#pick').onchange = e => setCourse(e.target.value);
if (PG == 'home') {
  const jump = () => $('#res').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  $('#find').onsubmit = e => { e.preventDefault(); if (!$('#pick').value) return $('#pick').focus(); setCourse($('#pick').value); jump(); };
  document.querySelectorAll('.chips button').forEach(b => b.onclick = () => { $('#pick').value = b.dataset.b; setCourse(b.dataset.b); jump(); });
} else { $('#type').onchange = e => { type = e.target.value; $('#list').innerHTML = list(); }; $('#q').oninput = e => { q = e.target.value.trim().toLowerCase(); $('#list').innerHTML = list(); }; }

};

// Live data: deadlines and links the admin has added
const redraw = () => { if (PG == 'home') { $('#board').innerHTML = board(); $('#tick').innerHTML = ticker(); $('#res').innerHTML = result(); $('#topics').innerHTML = topics(); } else { $('#dlist').innerHTML = dlist(); $('#list').innerHTML = list(); } };
const load = async () => {
  try {
    const db = firebase.firestore();
    const [d, l] = await Promise.all([db.collection('deadlines').get(), db.collection('links').get().catch(() => ({ docs: [] }))]);
    if (me) UI.remind(d.docs.map(x => ({ ...x.data(), id: x.id })), me);
    deadlines = d.docs.map(x => x.data()).filter(v => v.title && /^\d{4}-\d\d-\d\d$/.test(v.date) && topic(v.category)).map(v => ({ t: v.title, c: v.category, d: v.date, b: v.branch || '', k: days(v.date), u: link(v.link) || 'https://www.google.com/search?q=' + encodeURIComponent(v.title + ' official website') })).filter(v => v.k >= 0).sort((a, b) => a.k - b.k);
    extra = l.docs.map(x => x.data()).filter(v => link(v.u)).map(v => ({ c: v.c, n: v.n, u: link(v.u), g: 'Added by admin', b: v.b ? [v.b] : null }));
  } catch (e) { deadlines = []; blocked = true; }
  redraw();
};

// Only students with a verified email, and the admin, can open the topic pages and see deadlines
firebase.initializeApp(firebaseConfig);
if (PG == 'home') start(); else app.innerHTML = nav() + '<p class="wrap none big">Checking your login…</p>';
let started = PG == 'home';
firebase.auth().onAuthStateChanged(async u => {
  if (u && !UI.live()) { UI.end(); return firebase.auth().signOut(); }
  if (u) UI.touch();
  let ok = !!u && u.emailVerified;
  if (u && !ok) ok = await firebase.firestore().collection('admins').doc(u.uid).get().then(d => d.exists, () => false);
  inn = ok; ready = true;
  if (!ok) {
    if (session) { session = null; try { localStorage.removeItem('scp_s'); localStorage.removeItem('scp_u'); } catch (e) {} if (PG == 'home') return location.reload(); }
    if (PG != 'home') return location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + (course ? '?course=' + encodeURIComponent(course) : '')));
    return redraw();
  }
  if (!started) { started = true; start(); }
  load();
});
})();
