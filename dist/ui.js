// Header, footer and helpers shared by every page
globalThis.UI = (() => {
const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = SCP.topics, PG = document.body.dataset.page;
let role = null;
try { role = JSON.parse(localStorage.getItem('scp_s')); } catch (e) {}
const admin = role && role.r == 'a', go = admin ? 'admin.html' : role ? 'dashboard.html' : 'login.html', label = admin ? 'Admin' : role ? 'My profile' : 'Log in or register';
const ico = (p, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const CAP = '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>', ARR = '<path d="M5 12h14M13 6l6 6-6 6"/>', OUT = '<path d="M7 17L17 7M8 7h9v9"/>';
const nav = button => `<header class="nav"><div class="wrap"><a class="brand" href="index.html"><i>${ico(CAP)}</i>Student Career Portal</a><button class="menu" aria-expanded="false" aria-controls="links">Menu</button><nav id="links" aria-label="Main">${T.map(t => `<a href="${t[2]}"${PG == t[0] ? ' aria-current="page"' : ''}>${E(t[1])}</a>`).join('')}${button ?? `<a class="btn" href="${go}">${label}</a>`}</nav></div></header>`;
const foot = () => `<footer class="foot"><div class="wrap"><div><b>Student Career Portal</b><p>We link to other websites and are not connected with them. Always confirm dates and eligibility on the official site before you apply, and never pay a fee outside it.</p></div><nav aria-label="Footer">${T.map(t => `<a href="${t[2]}">${E(t[1])}</a>`).join('')}<a href="login.html">Log in or register</a></nav></div><p class="wrap credit">Photos from Pexels.</p></footer>`;
document.addEventListener('click', e => { const b = e.target.closest('.menu'); if (b) b.setAttribute('aria-expanded', b.closest('.nav').classList.toggle('open')); });

// Popup after login: deadlines for this student that are new, or close within 3 days
const read = (box, k) => { try { return JSON.parse(box.getItem(k)) || []; } catch (e) { return []; } }, write = (box, k, v) => { try { box.setItem(k, JSON.stringify(v)); } catch (e) {} };
const left = d => Math.round((new Date(d + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5);
const remind = (all, me) => {
  const B = SCP_BRANCHES, mine = all.filter(d => d.title && /^\d{4}-\d\d-\d\d$/.test(d.date) && left(d.date) >= 0 && (!me.i || !me.i.length || me.i.includes(d.category)) && B.fits(d.branch, B.of(me.y)));
  const known = read(localStorage, 'scp_known'), shown = read(sessionStorage, 'scp_pop'), fresh = d => !known.includes(d.id);
  const list = mine.filter(d => fresh(d) || (left(d.date) <= 3 && !shown.includes(d.id))).sort((a, b) => a.date < b.date ? -1 : 1);
  if (!list.length || document.querySelector('#pop:not([hidden]), #due')) return;
  const box = document.createElement('div');
  box.id = 'due'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'due-t');
  box.innerHTML = `<div><h3 id="due-t">Deadlines for you</h3><p>Click one to open its page.</p><div class="due">${list.slice(0, 8).map(d => { const n = left(d.date), u = /^https?:\/\//i.test(d.link || '') ? d.link : 'https://www.google.com/search?q=' + encodeURIComponent(d.title); return `<a class="dl f-${E(d.category)}${n <= 3 ? ' near' : ''}" href="${E(u)}" target="_blank" rel="noopener"><span><b>${E(d.title)}</b><small>${fresh(d) ? 'New · ' : ''}Last date ${E(new Date(d.date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }))}</small></span><em>${n == 0 ? 'Today' : n == 1 ? 'Tomorrow' : n + ' days left'}</em></a>`; }).join('')}</div><button type="button" class="btn">Close</button></div>`;
  const close = () => { box.remove(); document.removeEventListener('keydown', esc); }, esc = e => { if (e.key == 'Escape') close(); };
  box.addEventListener('click', e => { if (e.target == box || e.target.closest('button')) close(); });
  document.addEventListener('keydown', esc);
  document.body.append(box); box.querySelector('button').focus({ preventScroll: true });
  write(localStorage, 'scp_known', [...new Set([...known, ...mine.map(d => d.id)])].slice(-300)); write(sessionStorage, 'scp_pop', mine.map(d => d.id));
};

// A login lasts until the browser is closed, or 1 hour without use
const HOUR = 36e5, touch = () => { document.cookie = 'scp_on=' + Date.now() + ';path=/;SameSite=Lax' + (location.protocol == 'https:' ? ';Secure' : ''); };
const live = () => { const m = document.cookie.match(/(?:^|; )scp_on=(\d+)/); return !!m && Date.now() - m[1] < HOUR; };
const end = () => { document.cookie = 'scp_on=;path=/;max-age=0'; };
document.addEventListener('click', () => { if (live()) touch(); });
// The Back button must not bring back a page from before logging out
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
return { touch, live, end, remind, E, ico, CAP, ARR, OUT, nav, foot };
})();
