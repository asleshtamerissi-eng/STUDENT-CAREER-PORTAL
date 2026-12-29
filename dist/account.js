// Login, registration, student profile and admin pages
(() => {
const { E, nav, foot } = UI, PG = document.body.dataset.page, $ = s => document.querySelector(s), App = $('#app');
firebase.initializeApp(firebaseConfig);
const fa = firebase.auth(), db = firebase.firestore();
const save = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const C = SCP.topics;

/* ---------- validation ---------- */
const STATES=['Andaman and Nicobar Islands','Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir','Jharkhand','Karnataka','Kerala','Ladakh','Lakshadweep','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'];
const crsYears=n=>SCP.years(n);
const crsOpts=()=>SCP.courseOptions(E);
const ORD=['','1st','2nd','3rd','4th','5th','6th'];
const nz=t=>t.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();
const colCache={};
const colleges=st=>colCache[st]=colCache[st]||fetch('colleges/'+st.toLowerCase().replace(/[^a-z]+/g,'-')+'.json').then(r=>{if(!r.ok)throw Error('list');return r.json()}).then(a=>a.map(([n,d])=>{const l=d&&!nz(n).includes(nz(d))?n+', '+d:n,k=nz(l);return{l,k,a:nz(n).split(' ').filter(w=>!/^(of|and|the|for|in)$/.test(w)).map(w=>w[0]).join('')}})).catch(x=>{delete colCache[st];throw x});
const findCol=(list,q)=>{const k=nz(q);if(k.length<2)return[];const ws=k.split(' '),j=k.replace(/ /g,'');return list.map(c=>[c,c.k.startsWith(k)?0:ws.every(w=>(' '+c.k).includes(' '+w))?1:j.length>2&&c.a.startsWith(j)?2:ws.every(w=>c.k.includes(w))?3:9]).filter(x=>x[1]<9).sort((a,b)=>a[1]-b[1]||a[0].l.length-b[0].l.length).slice(0,30).map(x=>x[0])};
const RV={
n:v=>/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(v)&&v.replace(/[^\p{L}]/gu,'').length>=3?'':'Enter your full name using letters only.',
e:v=>{if(!/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(v)||/\.\.|^\.|\.@/.test(v))return'Enter a valid email address.';const d=v.split('@')[1].toLowerCase(),t={'gmial.com':'gmail.com','gmai.com':'gmail.com','gmal.com':'gmail.com','gamil.com':'gmail.com','gmail.co':'gmail.com','gmail.con':'gmail.com','gmail.in':'gmail.com','yaho.com':'yahoo.com','yahoo.con':'yahoo.com','hotmial.com':'hotmail.com','outlok.com':'outlook.com'}[d];return t?'Did you mean @'+t+'?':''},
p:v=>/^[6-9]\d{9}$/.test(v)&&!/^(\d)\1{9}$/.test(v)?'':'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.',
s:v=>STATES.includes(v)?'':'Select the state your college is in.',
co:v=>crsYears(v)?'':'Select your course.',
yr:(v,f)=>+v>=1&&+v<=crsYears(f.elements.co.value)?'':'Select your current year.'};
const fieldErr=(f,k,m)=>{const i=f.elements[k],b=$('#er-'+k);if(!i||!b)return;b.textContent=m;b.hidden=!m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid')};
const checkCollege=async f=>{const st=f.elements.s.value,v=f.elements.c.value.trim();if(!STATES.includes(st))return['Select your state first, then choose your college.'];if(!v)return['Choose your college from the list.'];let L0;try{L0=await colleges(st)}catch(x){return['Could not load the college list. Check your internet and try again.']}const k=nz(v),h=L0.find(c=>c.k==k);return h?['',h.l]:['College not found in '+st+'. Type part of its name and choose it from the list.']};
const fx=s=>{s=s.trim();if(!/^https?:\/\//i.test(s))s='https://'+s;try{const u=new URL(s);return/^https?:$/.test(u.protocol)&&u.hostname.includes('.')?u.href:''}catch(e){return''}};
const pwCheck=pw=>({len:pw.length>=8,up:/[A-Z]/.test(pw),lo:/[a-z]/.test(pw),num:/[0-9]/.test(pw),sym:/[^A-Za-z0-9\s]/.test(pw)});
const pwStrong=pw=>{const c=pwCheck(pw);return c.len&&c.up&&c.lo&&c.num&&c.sym};
const pwHtml=pw=>{const c=pwCheck(pw||''),sc=c.len+c.up+c.lo+c.num+c.sym,st=sc<=2?['Weak','#B91C1C']:sc<5?['Needs to be stronger','#D97706']:['Strong','#047857'];return`<div class="pws-hd">Password strength: <b style="color:${st[1]}">${st[0]}</b></div><div class="pws-bar"><div class="pws-fill" style="width:${sc*20}%;background:${st[1]}"></div></div><ul class="pws-list"><li class="${c.len?'met':''}">${c.len?'✓':'•'} 8+ characters</li><li class="${c.up?'met':''}">${c.up?'✓':'•'} Uppercase (A-Z)</li><li class="${c.lo?'met':''}">${c.lo?'✓':'•'} Lowercase (a-z)</li><li class="${c.num?'met':''}">${c.num?'✓':'•'} Number (0-9)</li><li class="${c.sym?'met':''}">${c.sym?'✓':'•'} Special (!@#$)</li></ul>`};
const days=d=>Math.round((new Date(d+'T00:00:00')-new Date(new Date().toDateString()))/864e5);
const authMsg=x=>{const c=String(x&&x.code||'');console.error('Login error:',c,x&&x.message);return/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)?'Wrong email or password, or this email is not registered yet. Use Forgot password or the Register tab.':/invalid-email/.test(c)?'Enter a valid email address.':/too-many-requests/.test(c)?'Too many attempts. Wait a few minutes, or use Forgot password.':/network|unavailable/.test(c)?'No internet connection. Check your network and try again.':/user-disabled/.test(c)?'This account has been disabled.':/permission-denied/.test(c)?'The database blocked this action. The administrator must publish the Firestore rules.':'Could not log in ('+(c||'unknown error')+'). Please try again.'};

/* ---------- page pieces ---------- */
const setErr=m=>{const e=$('.er');if(e)e.textContent=m};
const showPop=(t,b,good)=>{let p=$('#pop');if(!p){p=document.createElement('div');p.id='pop';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-labelledby','pop-t');document.body.append(p)}
p.innerHTML=`<div class="${good?'good':''}"><h3 id="pop-t">${E(t)}</h3><p>${E(b)}</p><button type="button" class="btn" data-a="cpop">OK, got it</button></div>`;p.hidden=false;p.querySelector('.btn').focus()};
const closePop=()=>{const p=$('#pop');if(p&&!p.hidden){p.hidden=true;const w=$('#rg-pw');if(w)w.focus()}};
const pwField=(id,ac)=>`<span class="pw-w"><input name="pw" ${id?`id="${id}"`:''} type="password" autocomplete="${ac}"><button type="button" class="pw-t" data-a="tpw" aria-label="Show password">Show</button></span>`;
const logout='<button class="btn" data-a="out">Log out</button>';
const mailForm=(id,label,btn,extra)=>`<form id="${id}" novalidate><label>${label}<input name="id" type="email" maxlength="100" autocomplete="username" aria-describedby="er-id"><span class="field-error" id="er-id" role="alert" hidden></span></label><label>Password${pwField('','current-password')}<span class="field-error" id="er-pw" role="alert" hidden></span></label><button class="btn bt">${btn}</button>${extra}</form>`;

let tab=new URLSearchParams(location.search).get('tab');if(!['in','ad','rg'].includes(tab))tab='in';
const TABS={in:['Student login','Welcome back','Log in to see your profile.'],ad:['Admin login','Admin login','For the portal administrator only.'],rg:['Register','Create your account','Use your real details. Every field is checked.']};
const forms={
in:()=>mailForm('f-in','Email','Log in','<button type="button" class="link" data-a="forgot">Forgot password?</button>'),
ad:()=>mailForm('f-ad','Admin email','Log in as admin','<button type="button" class="link" data-a="forgot">Forgot password?</button>'),
rg:()=>`<form id="f-rg" novalidate><label>Full name<input name="n" maxlength="60" autocomplete="name" aria-describedby="er-n"><span class="field-error" id="er-n" role="alert" hidden></span></label><label>Email<input name="e" type="email" maxlength="100" autocomplete="email" aria-describedby="er-e"><span class="field-error" id="er-e" role="alert" hidden></span></label><label>Mobile number<span class="ph"><i>+91</i><input name="p" type="tel" inputmode="numeric" maxlength="10" autocomplete="tel-national" placeholder="10-digit number" aria-describedby="er-p"></span><span class="field-error" id="er-p" role="alert" hidden></span></label><label>State of your college<select name="s" aria-describedby="er-s"><option value="">Select state</option>${STATES.map(x=>`<option>${x}</option>`).join('')}</select><span class="field-error" id="er-s" role="alert" hidden></span></label><div class="cb"><label>College<input name="c" id="col" maxlength="250" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="cl" aria-autocomplete="list" placeholder="Select your state first" disabled aria-describedby="er-c"><span class="field-error" id="er-c" role="alert" hidden></span></label><ul id="cl" role="listbox" aria-label="Colleges" hidden></ul></div><div class="two"><label>Course<select name="co" aria-describedby="er-co"><option value="">Select course</option>${crsOpts()}</select><span class="field-error" id="er-co" role="alert" hidden></span></label><label>Year<select name="yr" disabled aria-describedby="er-yr"><option value="">Year</option></select><span class="field-error" id="er-yr" role="alert" hidden></span></label></div><label>Password (8+ characters, strong)${pwField('rg-pw','new-password')}</label><div class="pws" id="pws" aria-live="polite">${pwHtml('')}</div><fieldset><legend>Alerts I want</legend>${C.map(c=>`<label class="ck"><input type="checkbox" name="i" value="${c[0]}" checked>${c[1]}</label>`).join('')}</fieldset><button class="btn bt">Create account</button></form>`};
const shell=inner=>`${nav('')}<main class="auth"><div class="photo"><div><h1>One account for every deadline that matters to you</h1><p>Pick your course and topics once. Matching deadlines come to your email.</p></div></div><section class="panel"><div>${inner}<p class="er" role="alert"></p></div></section></main>${foot()}`;
const loginPage=()=>shell(`<div class="tabs" role="tablist">${Object.keys(TABS).map(k=>`<button role="tab" aria-selected="${tab==k}" data-a="tab" data-v="${k}">${TABS[k][0]}</button>`).join('')}</div><h2>${TABS[tab][1]}</h2><p class="sub">${TABS[tab][2]}</p>${forms[tab]()}`);

/* ---------- email code ---------- */
let viaLink=false,timer;
const codePage=u=>shell(viaLink?`<h2>Verify your email</h2><p class="sub">Codes are sent only from the live website. In this test copy we sent a link to <b>${E(u.email)}</b>. Open it, then come back here.</p><div class="acts"><button class="btn" data-a="checked">I have opened the link</button><button class="link" data-a="resend">Send it again</button><button class="link" data-a="other">Use another account</button></div>`
:`<h2>Verify your email</h2><p class="sub">Type the 6-digit code we sent to <b>${E(u.email)}</b>. It works for 10 minutes. Check your spam folder too.</p><form id="f-code" novalidate><label>Code<input name="code" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" aria-describedby="er-code"><span class="field-error" id="er-code" role="alert" hidden></span></label><button class="btn bt">Verify email</button><button type="button" class="link" data-a="resend">Send a new code</button><button type="button" class="link" data-a="other">Use another account</button></form>`);
const api=async(path,body)=>{const r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+await fa.currentUser.getIdToken()},body:JSON.stringify(body||{})});return{status:r.status,ok:r.ok,...await r.json().catch(()=>({}))}};
const countdown=n=>{clearInterval(timer);const t=()=>{const b=$('[data-a=resend]');if(!b)return clearInterval(timer);b.disabled=n>0;b.textContent=n>0?'Send again in '+n+' s':viaLink?'Send it again':'Send a new code';if(n--<=0)clearInterval(timer)};t();timer=setInterval(t,1000)};
const verified=async()=>{const u=fa.currentUser;await u.reload();if(!fa.currentUser.emailVerified)return false;await fa.currentUser.getIdToken(true);await enterStudent(fa.currentUser);return true};
const askCode=async send=>{const u=fa.currentUser;App.innerHTML=codePage(u);scrollTo(0,0);const i=$('.code');if(i)i.focus({preventScroll:true});if(!send)return;countdown(60);
  try{const r=await api('send-code');
    if([404,405,501].includes(r.status)){viaLink=true;await u.sendEmailVerification();App.innerHTML=codePage(u);countdown(60)}
    else if(r.verified)await verified();
    else if(!r.ok){setErr(r.error||'The code could not be sent. Please try again.');countdown(Math.min(r.wait||0,3600))}
  }catch(x){setErr(x.code?authMsg(x):'No internet connection. Check your network and try again.');countdown(0)}};

/* ---------- student profile: the student's own details only ---------- */
const profile=u=>{const m=String(u.y||'').match(/^(.*), (\S+ year)$/),course=m?m[1]:'',b=SCP_BRANCHES.of(u.y);
const branch=/^B\.Tech (?!\()/.test(course)?course.slice(7):SCP.streams[b]||'';
const row=(k,v)=>`<div><dt>${k}</dt><dd>${E(v||'Not provided')}</dd></div>`;
return `${nav(logout)}<main class="me"><section><header><i aria-hidden="true">${E((u.n||'S').trim()[0].toUpperCase())}</i><div><h1>${E(u.n)}</h1><p class="branch">Branch: <b>${E(branch||'Not provided')}</b></p></div></header><dl>${row('Student ID',u.id)}${row('Branch',branch)}${row('Course',course||u.y)}${row('Year',m&&m[2])}${row('College',u.c)}${row('State',u.s)}${row('Email',u.e)}${row('Mobile number',u.p&&'+91 '+u.p)}</dl></section></main>`};
const note=(t,b)=>`${nav(logout)}<main class="me"><section class="msg"><h1>${E(t)}</h1><p>${E(b)}</p></section></main>`;

/* ---------- admin ---------- */
let list=[],links=[],students=[],msgText='';
const opt=C.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join(''),bopt='<option value="">All branches</option><option value="engg">All engineering branches</option>'+Object.keys(SCP.streams).map(k=>`<option value="${k}">${E(SCP.streams[k])}</option>`).join('');
const iso=n=>new Date(Date.now()+n*864e5).toLocaleDateString('en-CA');
const fld=(k,label,input)=>`<label>${label}${input}<span class="field-error" id="er-${k}" role="alert" hidden></span></label>`;
const when=k=>k<0?'closed':k==0?'today':k==1?'tomorrow':'in '+k+' days';
const adminPage=()=>`${nav(logout)}<main class="wrap adm"><h1>Admin</h1><p class="sub">${students.length} registered student${students.length==1?'':'s'}, ${list.filter(n=>days(n.date)>=0).length} open deadlines, ${links.length} sources added by you.</p><p class="ms" role="status">${E(msgText)}</p>
<div class="two-col"><section class="box"><h2>Post a deadline</h2><form id="f-nw" novalidate>${fld('t','Title','<input name="t" maxlength="140" placeholder="SSC CGL 2027 applications close">')}<div class="two">${fld('c','Topic',`<select name="c">${opt}</select>`)}${fld('b','Branch',`<select name="b">${bopt}</select>`)}</div>${fld('d','Last date',`<input name="d" type="date" min="${iso(0)}" max="${iso(730)}">`)}${fld('u','Link','<input name="u" inputmode="url" placeholder="ssc.gov.in">')}<p class="hint">Students in this branch who chose this topic are emailed now, and again about 3 days before the last date.</p><button class="btn bt">Post and email students</button></form></section>
<section class="box"><h2>Add a source</h2><form id="f-lk" novalidate><div class="two">${fld('c2','Topic page',`<select name="c">${opt}</select>`)}${fld('b2','Branch',`<select name="b">${bopt.replace(/<option value="engg">.*?<\/option>/,'')}</select>`)}</div>${fld('n','Website name','<input name="n" maxlength="60">')}${fld('u2','Link','<input name="u" inputmode="url" placeholder="example.gov.in">')}<button class="btn bt">Add source</button></form></section></div>
<section class="box"><h2>Deadlines</h2>${list.map(n=>`<div class="line"><span><b>${E(n.title)}</b><small>${E((C.find(c=>c[0]==n.category)||[,''])[1])} · ${E(SCP_BRANCHES.label(n.branch))} · ${E(n.date)} (${when(days(n.date))})${n.notifiedAt?' · emailed to '+(n.notifiedCount||0):''}${n.remindedAt?' · reminder sent':''}</small></span><span>${!n.notifiedAt&&days(n.date)>=0?`<button class="mini" data-a="mail" data-v="${E(n.id)}">Email students</button>`:''}<button class="mini" data-a="del" data-c="deadlines" data-v="${E(n.id)}" aria-label="Delete ${E(n.title)}">Delete</button></span></div>`).join('')||'<p class="none">No deadlines yet. Post the first one above.</p>'}</section>
${links.length?`<section class="box"><h2>Your sources</h2>${links.map(l=>`<div class="line"><span><b>${E(l.n)}</b><small>${E((C.find(c=>c[0]==l.c)||[,''])[1])} · ${E(l.b?SCP.streams[l.b]||'':'All branches')} · ${E(l.u)}</small></span><button class="mini" data-a="del" data-c="links" data-v="${E(l.id)}" aria-label="Delete ${E(l.n)}">Delete</button></div>`).join('')}</section>`:''}
<section class="box"><h2>Students</h2>${students.length?`<div class="scroll"><table><thead><tr><th>Name</th><th>Course and year</th><th>College</th><th>State</th><th>Email</th><th>Mobile</th></tr></thead><tbody>${students.map(x=>`<tr><td>${E(x.n)}<br><small>${E(x.id)}</small></td><td>${E(x.y)}</td><td>${E(x.c)}</td><td>${E(x.s)}</td><td>${E(x.e)}</td><td>${E(x.p)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="none">No students have registered yet.</p>'}</section></main>`;
const loadAdmin=async()=>{const rows=async c=>(await db.collection(c).get()).docs.map(x=>({...x.data(),id:c=='students'?x.data().id:x.id}));
[list,links,students]=await Promise.all(['deadlines','links','students'].map(rows));list.sort((a,b)=>(days(a.date)<0)-(days(b.date)<0)||(a.date<b.date?-1:1));App.innerHTML=adminPage()};
const mailOut=async id=>{try{const r=await fetch('/api/notify',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+await fa.currentUser.getIdToken()},body:JSON.stringify({id})});
if([404,405,501].includes(r.status))return'Emails are sent only from the live website, not from this test copy.';
const j=await r.json().catch(()=>({}));return r.ok?(j.sent?'Emailed '+j.sent+' student'+(j.sent==1?'':'s')+'.':'No verified student matches this topic and branch yet, so no email was sent.'):'Emails were not sent: '+(j.error||'server error')+'.'}catch(x){return'Emails were not sent. Check your internet and use the Email students button.'}};
const tell=m=>{msgText=m;const e=$('.ms');if(e){e.textContent=m;e.scrollIntoView({block:'center'})}};

/* ---------- who is logged in ---------- */
let busy=false;
const isAdmin=async u=>{try{return(await db.collection('admins').doc(u.uid).get()).exists}catch(x){if(x.code=='permission-denied')return false;throw x}};
const remember=(u,p)=>{save('scp_u',[p]);save('scp_s',{r:'s',id:p.id})};
const student=async u=>(await db.collection('students').doc(u.uid).get()).data()||{id:'SCP-'+u.uid.slice(0,6).toUpperCase(),n:u.displayName||u.email.split('@')[0],e:u.email};
const forget=()=>{UI.end();save('scp_s',null);save('scp_u',null)};
const want=new URLSearchParams(location.search).get('next')||'',next=/^(scholarships|courses|aptitude|govt-jobs|internships|index)\.html(\?course=[^&#]*)?$/.test(want)?want:'';
const enterStudent=async u=>{try{sessionStorage.removeItem('scp_pop')}catch(e){}remember(u,await student(u));location.href=next||'dashboard.html'};
const enterAdmin=()=>{save('scp_u',null);save('scp_s',{r:'a'});location.href=next||'admin.html'};
const draw=()=>{App.innerHTML=loginPage()};
if(PG=='login')draw();else App.innerHTML=note('Loading…','');
fa.onAuthStateChanged(async u=>{
  if(busy)return;
  if(u&&!UI.live()){UI.end();return fa.signOut()}
  if(u)UI.touch();
  try{
    if(!u){forget();if(PG!='login')location.replace('login.html'+(PG=='admin'?'?tab=ad':''));return}
    const ad=await isAdmin(u);if(busy)return;
    if(PG=='login'){if(ad)enterAdmin();else if(u.emailVerified)await enterStudent(u);else askCode(false);return}
    if(PG=='admin'){if(!ad){location.replace('dashboard.html');return}save('scp_s',{r:'a'});await loadAdmin();return}
    if(ad){location.replace('admin.html');return}
    if(!u.emailVerified){location.replace('login.html');return}
    const p=await student(u);remember(u,p);App.innerHTML=profile(p);db.collection('deadlines').get().then(d=>UI.remind(d.docs.map(x=>({...x.data(),id:x.id})),p)).catch(()=>{});
  }catch(x){PG=='login'?setErr(authMsg(x)):App.innerHTML=note('Something went wrong',authMsg(x))}
});

/* ---------- college search and live checks ---------- */
const hideCols=()=>{const u=$('#cl');if(u&&!u.hidden){u.hidden=true;$('#col').setAttribute('aria-expanded','false');$('#col').removeAttribute('aria-activedescendant')}};
const showCols=async f=>{const i=f.elements.c,q=i.value,u=$('#cl');if(nz(q).length<2)return hideCols();let r;try{r=findCol(await colleges(f.elements.s.value),q)}catch(x){return fieldErr(f,'c','Could not load the college list. Check your internet and try again.')}
if(i.value!=q||!document.contains(i))return;
u.innerHTML=r.length?r.map((c,j)=>`<li role="option" id="cl${j}" aria-selected="false" data-c="${E(c.l)}">${E(c.l)}</li>`).join(''):'<li class="no">No college found. Check the spelling and the state.</li>';u.hidden=false;u.scrollTop=0;i.setAttribute('aria-expanded','true');i.removeAttribute('aria-activedescendant')};
const pickCol=li=>{const i=$('#col');i.value=li.dataset.c;fieldErr(i.form,'c','');hideCols()};
document.addEventListener('mousedown',e=>{const li=e.target.closest('#cl li');if(li){e.preventDefault();if(li.dataset.c)pickCol(li)}else if(e.target.id!='col'&&!e.target.closest('#cl'))hideCols()});
document.addEventListener('keydown',e=>{if(e.target.id!='col')return;const u=$('#cl');if(e.key=='Tab')return hideCols();if(u.hidden)return;const o=[...u.querySelectorAll('[data-c]')],n=o.findIndex(x=>x.getAttribute('aria-selected')=='true');
if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();if(!o.length)return;const m=e.key=='ArrowDown'?(n+1)%o.length:(n<1?o.length:n)-1;o.forEach((x,j)=>x.setAttribute('aria-selected',j==m));o[m].scrollIntoView({block:'nearest'});e.target.setAttribute('aria-activedescendant',o[m].id)}
else if(e.key=='Enter'){e.preventDefault();if(o.length)pickCol(o[Math.max(n,0)])}});
document.addEventListener('focusout',e=>{const t=e.target,f=t.form;if(!f||f.getAttribute('id')!='f-rg'||!t.value)return;if(t.name=='c')checkCollege(f).then(r=>{if(document.contains(t)&&t.value){fieldErr(f,'c',r[0]);if(r[1])t.value=r[1]}});else if(RV[t.name])fieldErr(f,t.name,RV[t.name](t.value.trim(),f))});
document.addEventListener('change',e=>{const t=e.target,f=t.form;if(!f||f.getAttribute('id')!='f-rg')return;
if(t.name=='s'){const c=f.elements.c;c.value='';c.disabled=!t.value;c.placeholder=t.value?'Type your college name':'Select your state first';fieldErr(f,'c','');hideCols();if(t.value)colleges(t.value).catch(()=>{})}
if(t.name=='co'){const y=f.elements.yr,n=crsYears(t.value);y.disabled=!n;y.innerHTML='<option value="">Year</option>'+Array.from({length:n},(_,j)=>`<option value="${j+1}">${ORD[j+1]} year</option>`).join('');fieldErr(f,'yr','')}
if(RV[t.name])fieldErr(f,t.name,RV[t.name](t.value,f))});

/* ---------- forms ---------- */
const onSubmit=async e=>{const f=e.target,fid=f.getAttribute('id'),d=new FormData(f),g=k=>String(d.get(k)||'').trim();setErr('');
if(fid=='f-in'||fid=='f-ad'){
  const em=g('id').toLowerCase(),pw=String(d.get('pw')||''),m=RV.e(em),w=pw?'':'Enter your password.';
  fieldErr(f,'id',m);fieldErr(f,'pw',w);if(m||w){f.elements[m?'id':'pw'].focus();return}
  busy=true;UI.touch();
  try{
    const {user}=await fa.signInWithEmailAndPassword(em,pw),ad=await isAdmin(user);
    if(fid=='f-ad'){if(!ad){await fa.signOut();return setErr('This account is not an administrator.')}return enterAdmin()}
    if(ad){await fa.signOut();return setErr('This is the administrator account. Please use the Admin login tab.')}
    if(!user.emailVerified)return await askCode(true);
    await enterStudent(user);
  }catch(x){setErr(authMsg(x))}finally{busy=false}
}else if(fid=='f-code'){
  const code=g('code');if(!/^\d{6}$/.test(code)){fieldErr(f,'code','Enter the 6-digit code from the email.');f.elements.code.focus();return}
  busy=true;
  try{const r=await api('verify-code',{code});if(!r.ok||!r.verified){fieldErr(f,'code',r.error||'Could not check the code. Please try again.');f.elements.code.select();return}if(!await verified())setErr('Please try again in a few seconds.')}
  catch(x){setErr(x.code?authMsg(x):'No internet connection. Check your network and try again.')}finally{busy=false}
}else if(fid=='f-rg'){
  busy=true;UI.touch();try{await register(f,d,g)}finally{busy=false}
}else{
  const nw=fid=='f-nw',u=fx(g('u')),t=g(nw?'t':'n').replace(/\s+/g,' ');let bad=null;
  const mark=(name,id,m)=>{const b=$('#er-'+id);b.textContent=m;b.hidden=!m;const i=f.elements[name];m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');if(m&&!bad)bad=i};
  if(nw){mark('t','t',t.replace(/[^\p{L}]/gu,'').length>=5?'':'Write a clear title, such as "SSC CGL 2027 applications close".');const k=/^\d{4}-\d\d-\d\d$/.test(g('d'))?days(g('d')):-1;mark('d','d',k>=0&&k<=731?'':'Choose today or a later date, within two years.')}
  else mark('n','n',t.replace(/[^\p{L}]/gu,'').length>=2?'':'Enter the website name.');
  mark('u',nw?'u':'u2',u?'':'Enter a valid link, such as ssc.gov.in.');
  if(bad){bad.focus();return}
  try{
    if(nw){const r=await db.collection('deadlines').add({title:t,category:g('c'),branch:g('b'),date:g('d'),link:u});msgText='Posted on the website. '+await mailOut(r.id)}
    else{await db.collection('links').add({c:g('c'),n:t,u,b:g('b')});msgText='Added to the '+C.find(c=>c[0]==g('c'))[1]+' page.'}
    await loadAdmin();tell(msgText);
  }catch(x){tell('Could not save. '+authMsg(x))}
}};
const register=async(f,d,g)=>{
  const nm=g('n').replace(/\s+/g,' '),em=g('e').toLowerCase(),pw=String(d.get('pw')||'');
  let bad=null;
  for(const k in RV){const m=RV[k](k=='n'?nm:g(k),f);fieldErr(f,k,m);if(m&&!bad)bad=f.elements[k]}
  const [cm,college]=await checkCollege(f);fieldErr(f,'c',cm);
  if(cm&&(!bad||bad.name=='co'||bad.name=='yr'))bad=f.elements.c.disabled?f.elements.s:f.elements.c;
  if(bad){setErr('Please correct the highlighted fields.');bad.focus();return}
  if(pw.length<8){setErr('Password must be at least 8 characters.');showPop('Password Must Be 8 Characters','Your password is too short ('+pw.length+' character'+(pw.length===1?'':'s')+'). Password must be at least 8 characters long and include uppercase, lowercase, a number, and a special character.');return}
  if(!pwStrong(pw)){setErr('Password needs to be strong. Include uppercase, lowercase, a number, and a special character.');const p=$('#rg-pw');if(p)p.focus();return}
  try{
    const r=await fetch('/api/check-email?email='+encodeURIComponent(em));
    if(!(await r.json()).valid){fieldErr(f,'e','This email domain cannot receive mail. Check the address.');f.elements.e.focus();return}
    const {user}=await fa.createUserWithEmailAndPassword(em,pw);
    try{await db.collection('students').doc(user.uid).set({id:'SCP'+String(Date.now()).slice(-7)+Math.floor(Math.random()*10),n:nm,e:em,p:g('p'),c:college,y:g('co')+', '+ORD[+g('yr')]+' year',s:g('s'),i:d.getAll('i')})}catch(x){await user.delete().catch(()=>{});throw x}
    await askCode(true);
  }catch(x){return setErr(x.code=='auth/email-already-in-use'?'This email is already registered. Use the Student login tab.':authMsg(x))}
};
document.addEventListener('submit',async e=>{e.preventDefault();const b=e.target.querySelector('.bt');if(b.disabled)return;const t=b.textContent;b.disabled=true;b.textContent='Please wait…';try{await onSubmit(e)}finally{b.disabled=false;b.textContent=t}});
document.addEventListener('input',e=>{const t=e.target,f=t.form;if(!f)return;setErr('');
if(t.name=='code')t.value=t.value.replace(/\D/g,'').slice(0,6);
if(t.id=='rg-pw')$('#pws').innerHTML=pwHtml(t.value);
if(f.getAttribute('id')!='f-rg'){const b=t.closest('label')&&t.closest('label').querySelector('.field-error');if(b){b.hidden=true;t.removeAttribute('aria-invalid')}return}
if(t.name=='p')t.value=t.value.replace(/\D/g,'').slice(0,10);
if(t.name=='c')showCols(f);
const b=$('#er-'+t.name);if(b&&!b.hidden)fieldErr(f,t.name,t.name=='c'?'':RV[t.name](t.value.trim(),f))});
document.addEventListener('click',async e=>{if(e.target.id=='pop')return closePop();const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,v=t.dataset.v;
if(a=='tab'){tab=v;draw();$(`[data-v=${v}]`).focus()}
else if(a=='cpop')closePop();
else if(a=='resend')askCode(true);
else if(a=='other'){clearInterval(timer);viaLink=false;busy=true;await fa.signOut();busy=false;forget();tab='in';draw()}
else if(a=='checked'){t.disabled=true;try{if(!await verified())setErr('Not verified yet. Open the link in the email first.')}catch(x){setErr(authMsg(x))}t.disabled=false}
else if(a=='tpw'){const i=t.previousElementSibling,s=i.type=='password';i.type=s?'text':'password';t.textContent=s?'Hide':'Show';t.setAttribute('aria-label',s?'Hide password':'Show password')}
else if(a=='out'){forget();await fa.signOut();location.href='index.html'}
else if(a=='forgot'){const f=t.closest('form'),m=f.elements.namedItem('id').value.trim().toLowerCase(),bad=RV.e(m);fieldErr(f,'id',bad?'Type your email here first, then click Forgot password.':'');if(bad){f.elements.namedItem('id').focus();return}
const ok=()=>showPop('Password reset','If '+m+' is registered, a reset link is on its way. Check your inbox and spam folder.',1);fa.sendPasswordResetEmail(m).then(ok).catch(x=>x.code=='auth/user-not-found'?ok():setErr(authMsg(x)))}
else if(a=='mail'){t.disabled=true;t.textContent='Sending…';const m=await mailOut(v);await loadAdmin().catch(()=>{});tell(m)}
else if(a=='del'){if(t.dataset.sure){try{await db.collection(t.dataset.c).doc(v).delete();await loadAdmin();tell('Deleted.')}catch(x){tell('Could not delete. '+authMsg(x))}}else{t.dataset.sure=1;t.textContent='Click again to delete';setTimeout(()=>{delete t.dataset.sure;t.textContent='Delete'},4000)}}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){closePop();hideCols()}});
})();
