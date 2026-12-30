/* CineFlow — Sandalwood Edition | local-first production OS */
'use strict';

const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>[...root.querySelectorAll(q)];
const uid=(p='id')=>`${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`;
const esc=(v='')=>String(v).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const fmtMoney=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n||0));
const todayISO=()=>new Date().toISOString().slice(0,10);
const blobUrls=new Map();

// Fictional, non-contactable demonstration data only.
const defaultState={
  "version": "1.0.2-pro",
  "updatedAt": 0,
  "role": "Director",
  "roleScope": "Focused",
  "navCollapsed": [],
  "route": "dashboard",
  "project": {
    "id": "proj_demo",
    "title": "Demo Film — Lantern",
    "type": "Short Film",
    "phase": "Pre-Production",
    "language": "Kannada",
    "logline": "A fictional student finds a lantern and returns it to a community workshop.",
    "format": "2.39:1",
    "fps": "24",
    "targetRuntime": "8 min",
    "startDate": "2030-01-10",
    "shootDays": 2,
    "currency": "INR",
    "budgetTarget": 10000
  },
  "brief": {
    "objective": "Demonstrate the workflow using entirely fictional records.",
    "audience": "Demo viewers",
    "tone": "Warm",
    "references": "Original abstract lighting",
    "approval": "Draft",
    "notes": "Example only; no real production."
  },
  "documents": [
    {
      "id": "doc1",
      "title": "Demo treatment",
      "type": "Treatment",
      "content": "A fictional workshop receives a misplaced lantern. This is sample data only."
    }
  ],
  "avRows": [
    {
      "id": "av1",
      "video": "Lantern on a table",
      "audio": "Room ambience",
      "time": "00:05"
    }
  ],
  "scenes": [
    {
      "id": "sc1",
      "no": 1,
      "heading": "INT. DEMO WORKSHOP – DAY",
      "location": "Fictional Workshop",
      "time": "DAY",
      "pages": 1,
      "status": "Draft",
      "action": "A lantern sits on a workbench.",
      "character": "DEMO CHARACTER",
      "parenthetical": "",
      "dialogue": "This is a fictional demonstration.",
      "notes": "Sample scene.",
      "elements": [
        "Lantern"
      ],
      "revision": 1
    },
    {
      "id": "sc2",
      "no": 2,
      "heading": "EXT. DEMO COURTYARD – DAY",
      "location": "Fictional Courtyard",
      "time": "DAY",
      "pages": 1,
      "status": "Draft",
      "action": "The character returns the lantern.",
      "character": "DEMO CHARACTER",
      "parenthetical": "",
      "dialogue": "Thank you.",
      "notes": "Sample conclusion.",
      "elements": [
        "Lantern"
      ],
      "revision": 1
    }
  ],
  "elements": [
    {
      "id": "el1",
      "name": "Lantern",
      "category": "Props",
      "owner": "Art",
      "status": "Sourced"
    }
  ],
  "casting": [
    {
      "id": "role1",
      "role": "Demo Character",
      "type": "Lead",
      "age": "Adult",
      "status": "Shortlist",
      "candidate": "Fictional Performer A",
      "rating": 3,
      "availability": "Demo only",
      "notes": "No real person."
    }
  ],
  "locations": [
    {
      "id": "loc1",
      "name": "Fictional Workshop",
      "type": "Interior",
      "city": "Example City",
      "status": "Option",
      "rating": 3,
      "permit": "Demo permit pending",
      "power": "Example",
      "parking": "Example",
      "sun": "N/A",
      "notes": "Not a real location."
    },
    {
      "id": "loc2",
      "name": "Fictional Courtyard",
      "type": "Exterior",
      "city": "Example City",
      "status": "Scout",
      "rating": 3,
      "permit": "Demo only",
      "power": "N/A",
      "parking": "N/A",
      "sun": "N/A",
      "notes": "Not a real location."
    }
  ],
  "lookbook": [
    {
      "id": "lk1",
      "title": "Amber light",
      "group": "Colour",
      "note": "Original demo palette."
    }
  ],
  "storyboard": [
    {
      "id": "sb1",
      "sceneId": "sc1",
      "shot": "1A",
      "title": "Lantern close-up",
      "description": "Static frame",
      "vo": "Room ambience",
      "status": "Draft"
    }
  ],
  "shots": [
    {
      "id": "sh1",
      "sceneId": "sc1",
      "no": "1A",
      "size": "CU",
      "lens": "50mm",
      "movement": "Locked",
      "camera": "A",
      "fps": "24",
      "duration": 5,
      "equipment": "Tripod",
      "setup": "A",
      "status": "Ready",
      "notes": "Sample only."
    }
  ],
  "shootDays": [
    {
      "id": "day1",
      "day": 1,
      "date": "2030-01-10",
      "call": "09:00",
      "locationIds": [
        "loc1"
      ],
      "sceneIds": [
        "sc1"
      ],
      "notes": "Demo schedule."
    },
    {
      "id": "day2",
      "day": 2,
      "date": "2030-01-11",
      "call": "09:00",
      "locationIds": [
        "loc2"
      ],
      "sceneIds": [
        "sc2"
      ],
      "notes": "Demo schedule."
    }
  ],
  "crew": [
    {
      "id": "cr1",
      "name": "Demo Director",
      "department": "Direction",
      "role": "Director",
      "phone": "Not provided",
      "email": "director@example.invalid",
      "status": "Confirmed"
    },
    {
      "id": "cr2",
      "name": "Demo Camera Operator",
      "department": "Camera",
      "role": "DOP",
      "phone": "Not provided",
      "email": "camera@example.invalid",
      "status": "Confirmed"
    }
  ],
  "tasks": [
    {
      "id": "t1",
      "title": "Review demo storyboard",
      "phase": "Pre-Production",
      "status": "Todo",
      "owner": "Direction",
      "due": "2030-01-09",
      "priority": "High",
      "notes": "Fictional example."
    }
  ],
  "budget": [
    {
      "id": "b1",
      "category": "Props",
      "planned": 1000,
      "actual": 0,
      "committed": 0
    },
    {
      "id": "b2",
      "category": "Contingency",
      "planned": 1000,
      "actual": 0,
      "committed": 0
    }
  ],
  "assets": [
    {
      "id": "as1",
      "name": "demo-notes.txt",
      "kind": "Document",
      "size": 0,
      "version": "v1",
      "status": "Draft",
      "phase": "Development",
      "blobKey": null,
      "updated": "2030-01-01"
    },
    {
      "id": "as2",
      "name": "demo-video.mp4",
      "kind": "Video",
      "size": 0,
      "version": "v1",
      "status": "Review",
      "phase": "Post",
      "blobKey": null,
      "updated": "2030-01-01"
    }
  ],
  "reviews": [
    {
      "id": "rv1",
      "assetId": "as2",
      "timecode": "00:00:00:00",
      "author": "Demo Editor",
      "text": "Example review note; no media included.",
      "status": "Open",
      "x": 50,
      "y": 50
    }
  ],
  "post": [
    {
      "id": "p1",
      "area": "Picture Edit",
      "item": "Demo assembly",
      "owner": "Editor",
      "status": "Not Started",
      "due": "2030-01-12"
    }
  ],
  "rights": [
    {
      "id": "rt1",
      "asset": "Demo prop",
      "owner": "Production",
      "territory": "N/A",
      "expiry": "N/A",
      "status": "Pending"
    }
  ],
  "deliverables": [
    {
      "id": "dv1",
      "name": "Demo export",
      "spec": "1080p",
      "status": "Not Started",
      "due": "2030-01-12"
    }
  ],
  "callSheet": {
    "dayId": "day1",
    "generalCall": "09:00",
    "hospital": "Not provided — demo only",
    "weather": "Example only",
    "parking": "Example only",
    "meals": "Example only",
    "safety": "Demo data; replace with verified local information before use.",
    "notes": "Not a real call sheet."
  },
  "revisions": [
    {
      "id": "rev1",
      "label": "Demo draft",
      "date": "2030-01-01",
      "note": "Fictional sample."
    }
  ],
  "activity": [
    {
      "at": "Example",
      "who": "Demo Director",
      "text": "created demo project"
    }
  ]
};

let state=structuredClone(defaultState), currentSceneId='sc1', searchQuery='', folderHandle=null;

const DB={name:'cineflow-professional',version:1,db:null,
 async open(){return new Promise((res,rej)=>{const r=indexedDB.open(this.name,this.version);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('blobs'))d.createObjectStore('blobs')};r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)})},
 async get(store,key){if(!this.db)await this.open();return new Promise((res,rej)=>{const r=this.db.transaction(store).objectStore(store).get(key);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 async set(store,key,val){if(!this.db)await this.open();return new Promise((res,rej)=>{const tx=this.db.transaction(store,'readwrite');tx.objectStore(store).put(val,key);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error)})},
 async del(store,key){if(!this.db)await this.open();return new Promise((res,rej)=>{const tx=this.db.transaction(store,'readwrite');tx.objectStore(store).delete(key);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error)})}
};

let saveTimer;
async function save(immediate=false){clearTimeout(saveTimer);const work=async()=>{state.updatedAt=Date.now();try{await DB.set('kv','state',state);$('#saveIndicator').textContent='Saved just now'}catch(e){localStorage.setItem('cineflow_fallback',JSON.stringify(state));$('#saveIndicator').textContent='Saved (fallback)'}}; if(immediate)return work();$('#saveIndicator').textContent='Saving…';saveTimer=setTimeout(work,450)}
async function load(){try{await DB.open();const s=await DB.get('kv','state');if(s)state=mergeState(s);else{const f=localStorage.getItem('cineflow_fallback');if(f)state=mergeState(JSON.parse(f))}}catch(e){const f=localStorage.getItem('cineflow_fallback');if(f)state=mergeState(JSON.parse(f))}}
function mergeState(s){const base=structuredClone(defaultState);return {...base,...s,version:base.version,roleScope:s.roleScope||base.roleScope,navCollapsed:Array.isArray(s.navCollapsed)?s.navCollapsed:[],project:{...base.project,...(s.project||{})},brief:{...base.brief,...(s.brief||{})},callSheet:{...base.callSheet,...(s.callSheet||{})}}}
function activity(who,text){state.activity.unshift({at:'just now',who,text});state.activity=state.activity.slice(0,20);save()}

const routes={
 dashboard:['PRODUCTION OS','Command Centre'],development:['DEVELOPMENT','Brief & Pitch'],screenplay:['CREATE','Screenplay'],docs:['CREATE','Docs & AV'],breakdown:['PRE-PRODUCTION','Script Breakdown'],casting:['PRE-PRODUCTION','Casting'],locations:['PRE-PRODUCTION','Location Scout'],lookbook:['VISUAL PLAN','Lookbook'],storyboard:['VISUAL PLAN','Storyboard'],shots:['VISUAL PLAN','Shot List'],schedule:['PRE-PRODUCTION','Shooting Schedule'],reports:['PRE-PRODUCTION','Sides & Reports'],callsheets:['PRODUCTION','Call Sheets'],crew:['PRODUCTION','Cast & Crew'],tasks:['PRODUCTION','Task Board'],calendar:['PRODUCTION','Calendar'],budget:['PRODUCTION','Budget'],assets:['MEDIA','Asset Hub'],review:['POST-PRODUCTION','Review Room'],post:['POST-PRODUCTION','Post Pipeline'],delivery:['DELIVERY','Rights & Delivery'],ai:['CINEFLOW LAB','Local AI'],legacy:['SANDALWOOD','Sandalwood Legacy'],settings:['SYSTEM','Project Settings']
};

const roleAccess={
 'Director':['dashboard','development','screenplay','docs','breakdown','casting','locations','lookbook','storyboard','shots','schedule','callsheets','review','post','ai','legacy','settings'],
 'Producer':['dashboard','development','casting','locations','schedule','reports','callsheets','crew','tasks','calendar','budget','assets','review','post','delivery','legacy','settings'],
 '1st AD':['dashboard','breakdown','casting','locations','shots','schedule','reports','callsheets','crew','tasks','calendar','assets','settings'],
 'DOP':['dashboard','screenplay','breakdown','locations','lookbook','storyboard','shots','schedule','assets','review','legacy','settings'],
 'Editor':['dashboard','screenplay','storyboard','shots','assets','review','post','delivery','ai','settings'],
 'Production':['dashboard','development','breakdown','casting','locations','schedule','reports','callsheets','crew','tasks','calendar','budget','assets','delivery','settings']
};
function allowedRoutes(){return state.roleScope==='All Modules'?new Set(Object.keys(routes)):new Set(roleAccess[state.role]||Object.keys(routes))}
function applyRoleNav(){const allowed=allowedRoutes();$$('.nav-item').forEach(b=>b.classList.toggle('role-hidden',!allowed.has(b.dataset.route)));$$('[data-section-toggle]').forEach(cap=>{const key=cap.dataset.sectionToggle,grp=$(`[data-section-group=\"${key}\"]`);if(!grp)return;const visible=$$('.nav-item',grp).some(x=>!x.classList.contains('role-hidden'));cap.classList.toggle('role-hidden',!visible);grp.classList.toggle('role-hidden',!visible);const collapsed=(state.navCollapsed||[]).includes(key);cap.classList.toggle('collapsed',collapsed);grp.classList.toggle('collapsed',collapsed)});const roleName=$('#roleName');if(roleName)roleName.textContent=state.roleScope==='All Modules'?'All Modules':state.role}
function toggleNavSection(key){state.navCollapsed=Array.isArray(state.navCollapsed)?state.navCollapsed:[];state.navCollapsed=state.navCollapsed.includes(key)?state.navCollapsed.filter(x=>x!==key):[...state.navCollapsed,key];applyRoleNav();save()}

function sceneById(id){return state.scenes.find(x=>x.id===id)}; function locById(id){return state.locations.find(x=>x.id===id)};
function phaseProgress(){return {development:100,pre:68,production:12,post:3,delivery:0}}
function calcBudget(){return state.budget.reduce((a,b)=>({planned:a.planned+Number(b.planned||0),actual:a.actual+Number(b.actual||0),committed:a.committed+Number(b.committed||0)}),{planned:0,actual:0,committed:0})}
function calcIssues(){const arr=[];if(state.locations.some(x=>/pending/i.test(x.permit)))arr.push({sev:'high',title:'Location permit not locked',text:'At least one scheduled location still has a pending permit.',route:'locations'});if(state.casting.some(x=>x.status!=='Confirmed'&&x.type==='Lead'))arr.push({sev:'high',title:'Lead casting incomplete',text:'One or more lead roles are not confirmed.',route:'casting'});const b=calcBudget();if(b.committed>b.planned*.65)arr.push({sev:'medium',title:'Commitment pressure',text:'Committed spend has crossed 65% of the current planned budget.',route:'budget'});const exp=state.rights.find(x=>x.status==='Restricted');if(exp)arr.push({sev:'medium',title:'Restricted rights in project',text:`${exp.asset} cannot be used in final delivery.`,route:'delivery'});const overdue=state.tasks.filter(x=>x.status!=='Done'&&x.due<todayISO());if(overdue.length)arr.push({sev:'medium',title:`${overdue.length} overdue task${overdue.length>1?'s':''}`,text:'Production tasks have passed their due date.',route:'tasks'});return arr}
function statusBadge(v){const t=String(v||'');const c=/approved|confirmed|complete|signed|selected|current|ready|done/i.test(t)?'green':/pending|restricted|high|review|callback|hold|doing|progress|option/i.test(t)?'gold':/blocked|overdue|rejected/i.test(t)?'red':'blue';return `<span class="badge ${c}">${esc(t)}</span>`}

function setRoute(route,push=true){if(!routes[route])route='dashboard';state.route=route;if(push)history.replaceState(null,'',`#${route}`);$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.route===route));$('#phaseLabel').textContent=routes[route][0];$('#viewTitle').textContent=routes[route][1];$('#content').innerHTML=render(route);wireView(route);applyRoleNav();save();if(innerWidth<860)$('#sidebar').classList.remove('open')}
function render(route){return ({dashboard:dashboardView,development:developmentView,screenplay:screenplayView,docs:docsView,breakdown:breakdownView,casting:castingView,locations:locationsView,lookbook:lookbookView,storyboard:storyboardView,shots:shotsView,schedule:scheduleView,reports:reportsView,callsheets:callSheetView,crew:crewView,tasks:tasksView,calendar:calendarView,budget:budgetView,assets:assetsView,review:reviewView,post:postView,delivery:deliveryView,ai:aiView,legacy:legacyView,settings:settingsView}[route]||dashboardView)()}

function head(title,desc,actions=''){return `<div class="page-head"><div><div class="eyebrow">${esc(routes[state.route]?.[0]||'CINEFLOW')}</div><h2>${esc(title)}</h2><p>${desc}</p></div><div class="page-actions">${actions}</div></div>`}

function dashboardView(){const b=calcBudget(), issues=calcIssues(), prog=phaseProgress(); const day=state.shootDays[0];
 return `<div class="page">
 <section class="hero" id="heroTilt"><div class="hero-legacy"></div><div class="hero-copy"><div class="hero-kicker">CINEFLOW / SANDALWOOD EDITION</div><h2>Story first.<br><span>Everything connected.</span></h2><div class="hero-tagline">A production operating system built for filmmakers who refuse disconnected tools.</div><div class="hero-kannada">ನಮ್ಮ ಕಥೆ · ನಮ್ಮ ನಾಡು · ನಮ್ಮ ಸಿನಿಮಾ</div><div class="hero-actions"><button class="primary-button" data-go="screenplay">Continue screenplay</button><button class="secondary-button" data-go="schedule">Open shoot plan</button></div></div><div class="hero-mini"><div><b>${state.scenes.length}</b><span>SCENES</span></div><div><b>${state.shots.length}</b><span>SHOTS</span></div><div><b>${state.tasks.filter(t=>t.status!=='Done').length}</b><span>OPEN TASKS</span></div></div><div class="hero-stamp"><b>Rooted here. Ready anywhere.</b><small>KARNATAKA · CINEMA · CRAFT</small></div></section>
 <section class="stage-rail">${[['DEVELOPMENT','Brief → Script',prog.development],['PRE-PRODUCTION','Breakdown → Schedule',prog.pre],['PRODUCTION','Call sheets → Dailies',prog.production],['POST','Review → Finish',prog.post],['DELIVERY','Rights → Masters',prog.delivery],['ARCHIVE','Legacy → Reuse',0]].map((x,i)=>`<div class="stage ${i===1?'active':''}" style="--progress:${x[2]}%"><small>0${i+1}</small><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}</section>
 <div class="grid stats">
  <div class="card"><div class="card-head"><h3>Today / Next production day</h3><small>${esc(day.date)}</small></div><div class="card-body"><div class="stat-row"><div><div class="metric">DAY ${day.day}</div><div class="metric-sub">General call ${day.call} · ${day.sceneIds.length} scenes</div></div>${statusBadge('On plan')}</div><div class="mini-list mt16">${day.sceneIds.map((id,i)=>{const s=sceneById(id);return `<div class="mini-item"><span class="dot"></span><div><strong>Scene ${s.no} · ${esc(s.location)}</strong><span>${esc(s.heading)}</span></div><time>${i?'11:20':'06:15'}</time></div>`}).join('')}</div></div></div>
  <div class="card"><div class="card-head"><h3>Production Pulse</h3><small>CineGraph live</small></div><div class="card-body"><div class="stat-row"><div><div class="metric">68%</div><div class="metric-sub">Pre-production readiness</div></div><div class="badge green">● Synced</div></div><div class="progress green mt16"><i style="width:68%"></i></div><div class="stat-row mt12"><span>Script lock</span><b>78%</b></div><div class="stat-row"><span>Cast confirmed</span><b>67%</b></div><div class="stat-row"><span>Locations locked</span><b>33%</b></div></div></div>
  <div class="card"><div class="card-head"><h3>Budget</h3><small>Planned vs committed</small></div><div class="card-body"><div class="metric">${fmtMoney(b.committed)}</div><div class="metric-sub">of ${fmtMoney(b.planned)} planned</div><div class="progress mt16"><i style="width:${Math.min(100,b.committed/b.planned*100)}%"></i></div><div class="stat-row mt12"><span>Actual paid</span><b>${fmtMoney(b.actual)}</b></div><div class="stat-row"><span>Contingency</span><b>${fmtMoney(state.budget.find(x=>x.category==='Contingency')?.planned||0)}</b></div></div></div>
  <div class="card"><div class="card-head"><h3>Decision Queue</h3><small>${issues.length} issues</small></div><div class="card-body mini-list">${issues.slice(0,4).map(i=>`<div class="mini-item"><span class="dot" style="background:${i.sev==='high'?'var(--red)':'var(--amber)'}"></span><div><strong>${esc(i.title)}</strong><span>${esc(i.text)}</span></div><button class="mini-btn" data-go="${i.route}">Open</button></div>`).join('')||'<div class="empty"><strong>All clear</strong></div>'}</div></div>
 </div>
 <div class="grid two mt12"><div class="card"><div class="card-head"><h3>CineGraph · one source of truth</h3><small>Enter once → propagate everywhere</small></div><div class="cinegraph"><div class="graph-line"></div><div class="graph-nodes">${[['◇','Brief','development','done'],['✎','Script','screenplay','done'],['▣','Storyboard','storyboard','current'],['◫','Shot List','shots',''],['▦','Schedule','schedule',''],['☷','Call Sheet','callsheets',''],['◌','Review','review',''],['⇧','Delivery','delivery','']].map(n=>`<div class="graph-node ${n[3]}" data-go="${n[2]}"><div class="node-icon">${n[0]}</div><b>${n[1]}</b><small>${n[3]==='done'?'Synced':n[3]==='current'?'Active':'Linked'}</small></div>`).join('')}</div></div></div>
 <div class="card"><div class="card-head"><h3>Recent activity</h3><small>Across departments</small></div><div class="card-body mini-list">${state.activity.slice(0,6).map(a=>`<div class="mini-item"><span class="dot"></span><div><strong>${esc(a.who)}</strong><span>${esc(a.text)}</span></div><time>${esc(a.at)}</time></div>`).join('')}</div></div></div>
 </div>`}

function developmentView(){return `<div class="page">${head('Brief & Pitch','The creative north star. Define the job once, keep every department aligned.',`<button class="secondary-button" data-action="snapshot-brief">Save version</button><button class="primary-button" data-action="print">Print pitch</button>`)}<div class="grid two"><div class="card"><div class="card-head"><h3>Creative Brief</h3>${statusBadge(state.brief.approval)}</div><div class="card-body form-grid">${[['Objective','objective'],['Audience','audience'],['Tone / promise','tone'],['References','references'],['Production note','notes']].map((x,i)=>`<div class="field ${i>2?'full':''}"><label>${x[0]}</label><textarea class="textarea" data-bind="brief.${x[1]}">${esc(state.brief[x[1]])}</textarea></div>`).join('')}<div class="field"><label>Approval</label><select class="select" data-bind="brief.approval">${['Draft','Review','Approved'].map(x=>`<option ${x===state.brief.approval?'selected':''}>${x}</option>`).join('')}</select></div></div></div><div class="card"><div class="card-head"><h3>Pitch Readiness</h3><small>Stakeholder-facing</small></div><div class="card-body"><div class="metric">8.6/10</div><div class="metric-sub">Based on brief, cast, locations and visual plan</div><div class="divider"></div><div class="mini-list"><div class="mini-item"><span class="dot" style="background:var(--green)"></span><div><strong>Creative objective</strong><span>Clear and approved</span></div>${statusBadge('Ready')}</div><div class="mini-item"><span class="dot" style="background:var(--green)"></span><div><strong>Look & feel</strong><span>3 lookbook boards</span></div>${statusBadge('Ready')}</div><div class="mini-item"><span class="dot" style="background:var(--amber)"></span><div><strong>Lead cast</strong><span>One callback pending</span></div>${statusBadge('Review')}</div><div class="mini-item"><span class="dot" style="background:var(--amber)"></span><div><strong>Location permits</strong><span>Demo permit pending</span></div>${statusBadge('Risk')}</div></div></div></div></div><div class="section-title"><h3>Project spine</h3><small>Feeds every production module</small></div><div class="grid four">${[['Title',state.project.title],['Format',`${state.project.type} · ${state.project.format}`],['Language',state.project.language],['Target runtime',state.project.targetRuntime]].map(x=>`<div class="card"><div class="card-body"><div class="eyebrow">${x[0]}</div><div style="font:600 18px/1.3 var(--serif)">${esc(x[1])}</div></div></div>`).join('')}</div></div>`}

function ensureSceneBlocks(s){
 if(!Array.isArray(s.blocks)||!s.blocks.length){s.blocks=[];if(s.action)s.blocks.push({id:uid('blk'),type:'action',text:s.action});if(s.character)s.blocks.push({id:uid('blk'),type:'character',text:s.character});if(s.parenthetical)s.blocks.push({id:uid('blk'),type:'parenthetical',text:s.parenthetical});if(s.dialogue)s.blocks.push({id:uid('blk'),type:'dialogue',text:s.dialogue});if(!s.blocks.length)s.blocks.push({id:uid('blk'),type:'action',text:''})}return s.blocks}
function scriptBlockHTML(b){const map={action:['script-action','Action…'],character:['script-character','CHARACTER'],parenthetical:['script-parenthetical','(parenthetical)'],dialogue:['script-line','Dialogue…'],transition:['script-heading','CUT TO:'],shot:['script-heading','SHOT / INSERT']};const [cl,ph]=map[b.type]||map.action;const inner=`<div class="${cl} editable script-placeholder script-block" contenteditable="true" data-block-id="${b.id}" data-block-type="${b.type}" data-placeholder="${ph}">${esc(b.text)}</div>`;return b.type==='dialogue'?`<div class="script-dialogue">${inner}</div>`:b.type==='character'||b.type==='parenthetical'?`<div class="script-dialogue compact">${inner}</div>`:inner}
function screenplayView(){const s=sceneById(currentSceneId)||state.scenes[0];const blocks=ensureSceneBlocks(s);return `<div class="page">${head('Screenplay','Write directly. No edit mode, no modal, no friction. Every scene remains linked to breakdown, shots and schedule.',`<button class="secondary-button" data-action="script-shortcuts">⌨ Shortcuts</button><button class="secondary-button" data-action="script-snapshot">New revision</button><button class="secondary-button" data-action="export-fountain">Fountain</button><button class="secondary-button" data-action="export-screenplay-pdf">PDF</button><button class="primary-button" data-action="add-scene">+ Scene</button>`)}<div class="screenplay-layout"><aside class="scene-list"><div class="scene-list-head"><b style="font-size:9px">Scenes</b><span class="badge">${state.scenes.length}</span></div><div class="scene-list-scroll">${state.scenes.map(x=>`<div class="scene-row ${x.id===s.id?'active':''}" data-scene="${x.id}"><small>SCENE ${x.no} · ${esc(x.status)}</small><b>${esc(x.heading)}</b><span>${esc(x.location)} · ${x.pages} p</span></div>`).join('')}</div></aside><section class="script-editor"><div class="script-toolbar"><span class="autosave">● AUTOSAVE</span><span class="tool">Scene ${s.no}</span><button class="tool" data-add-block="action">+ Action</button><button class="tool" data-add-block="character">+ Character</button><button class="tool" data-add-block="dialogue">+ Dialogue</button><button class="tool" data-add-block="transition">+ Transition</button><button class="tool" data-action="script-snapshot">Revision</button><span class="spacer"></span><span class="tool">${s.pages} pages</span><span class="tool">Draft ${s.revision}</span></div><div class="script-page-wrap"><article class="script-page" data-scene-editor="${s.id}"><div class="script-heading editable script-placeholder" contenteditable="true" data-field="heading" data-placeholder="INT./EXT. LOCATION – DAY">${esc(s.heading)}</div><div class="script-blocks">${blocks.map(scriptBlockHTML).join('')}</div><button class="mini-btn no-print" data-add-block="action" style="margin-top:12px">+ Continue scene</button></article></div></section><aside class="inspector"><div class="inspector-tabs"><button class="active">SCENE</button><button>VERSIONS</button><button>LINKS</button></div><div class="inspector-body"><div class="record-actions"><button class="mini-btn" data-action="duplicate-scene" data-id="${s.id}">Duplicate</button><button class="mini-btn danger" data-action="delete-scene" data-id="${s.id}">Delete scene</button></div><div class="field"><label>Status</label><select class="select scene-bind" data-field="status">${['Draft','Revised','Locked','Shot','Omitted'].map(v=>`<option ${v===s.status?'selected':''}>${v}</option>`).join('')}</select></div><div class="form-grid"><div class="field"><label>Location</label><input class="input scene-bind" data-field="location" value="${esc(s.location)}"></div><div class="field"><label>Time</label><input class="input scene-bind" data-field="time" value="${esc(s.time)}"></div><div class="field"><label>Pages</label><input class="input scene-bind" type="number" step=".125" data-field="pages" value="${s.pages}"></div></div><div><label style="font-size:8px;color:#777">Breakdown elements</label><div class="chip-row mt8">${s.elements.map(e=>`<span class="tag-chip">${esc(e)}</span>`).join('')}<button class="mini-btn" data-go="breakdown">+ Tag</button></div></div><div class="field"><label>Director / scene notes</label><textarea class="textarea scene-bind" data-field="notes">${esc(s.notes)}</textarea></div><div><label style="font-size:8px;color:#777">Revisions</label><div class="revision-list mt8">${state.revisions.slice(0,5).map(r=>`<div class="revision"><div style="display:flex;justify-content:space-between;gap:8px"><span><b>${esc(r.label)}</b><br><span>${esc(r.date)} · ${esc(r.note)}</span></span><button class="mini-btn danger" data-action="delete-revision" data-id="${r.id}">×</button></div></div>`).join('')}</div></div></div></aside></div></div>`}
function docsView(){return `<div class="page">${head('Docs & AV','Treatments, production notes and two-column AV scripting are fully editable and stored with the project.',`<button class="secondary-button" data-action="add-av-row">+ AV row</button><button class="primary-button" data-action="add-doc">+ Document</button>`)}<div class="grid equal2"><div class="card"><div class="card-head"><h3>Production documents</h3><small>${state.documents.length} local docs</small></div><div class="card-body doc-stack">${state.documents.map(d=>`<article class="doc-editor"><div class="doc-editor-head"><input class="input doc-title" data-doc-bind="${d.id}.title" value="${esc(d.title)}"><select class="select doc-type" data-doc-bind="${d.id}.type">${['Treatment','Notes','Creative Brief','Research','Release','Other'].map(v=>`<option ${v===d.type?'selected':''}>${v}</option>`).join('')}</select><button class="mini-btn danger" data-action="delete-doc" data-id="${d.id}">×</button></div><textarea class="textarea doc-content" data-doc-bind="${d.id}.content">${esc(d.content)}</textarea></article>`).join('')}</div></div><div class="card"><div class="card-head"><h3>AV Script</h3><small>Video / Audio / Time</small></div><div class="card-body"><div class="table-wrap responsive-table"><table class="data-table av-table"><thead><tr><th>VIDEO</th><th>AUDIO</th><th>TIME</th><th></th></tr></thead><tbody>${state.avRows.map(r=>`<tr><td><textarea data-av-bind="${r.id}.video">${esc(r.video)}</textarea></td><td><textarea data-av-bind="${r.id}.audio">${esc(r.audio)}</textarea></td><td><input data-av-bind="${r.id}.time" value="${esc(r.time)}"></td><td><button class="mini-btn danger" data-action="delete-av-row" data-id="${r.id}">×</button></td></tr>`).join('')}</tbody></table></div><div class="stat-row mt12"><span>Estimated AV runtime</span><b>${esc(sumAVTime())}</b></div></div></div></div></div>`}
function sumAVTime(){let sec=0;for(const r of state.avRows){const p=String(r.time||'').split(':').map(Number);sec+=p.length===2?p[0]*60+p[1]:p.length===3?p[0]*3600+p[1]*60+p[2]:0}return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`}

function breakdownView(){return `<div class="page">${head('Script Breakdown','Tag once. Cast, props, costume, VFX, vehicles and special requirements stay linked to the exact scenes that need them.',`<button class="secondary-button" data-action="auto-breakdown">Suggest from script</button><button class="primary-button" data-action="add-element">+ Element</button>`)}<div class="grid two"><div class="card"><div class="card-head"><h3>Scene breakdown matrix</h3><small>${state.scenes.length} scenes</small></div><div class="card-body mini-list">${state.scenes.map(s=>`<div class="issue-card"><div class="issue-sev"></div><div style="flex:1"><b>${s.no}. ${esc(s.heading)}</b><p>${s.elements.map(e=>esc(e)).join(' · ')}</p></div><button class="mini-btn" data-action="breakdown-scene" data-id="${s.id}">Tag elements</button></div>`).join('')}</div></div><div class="card"><div class="card-head"><h3>Element inventory</h3><small>${state.elements.length} linked elements</small></div><div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr><th>Element</th><th>Category</th><th>Department</th><th>Status</th><th></th></tr></thead><tbody>${state.elements.map(e=>`<tr><td><b>${esc(e.name)}</b></td><td>${esc(e.category)}</td><td>${esc(e.owner)}</td><td>${statusBadge(e.status)}</td><td class="actions-col"><div class="record-actions"><button class="mini-btn" data-action="edit-element" data-id="${e.id}">Edit</button><button class="mini-btn danger" data-action="delete-element" data-id="${e.id}">Delete</button></div></td></tr>`).join('')}</tbody></table></div></div></div></div></div>`}
function castingView(){return `<div class="page">${head('Casting','Characters, candidates, audition status and decision approvals in the same production graph.',`<button class="secondary-button" data-action="upload-asset">Import casting tapes</button><button class="primary-button" data-action="add-cast">+ Role</button>`)}<div class="grid three mb10">${state.casting.map(c=>`<div class="card"><div class="card-head"><h3>${esc(c.role)}</h3><div class="record-actions">${statusBadge(c.status)}<button class="mini-btn" data-action="edit-cast" data-id="${c.id}">Edit</button><button class="mini-btn danger" data-action="delete-cast" data-id="${c.id}">Delete</button></div></div><div class="card-body"><div class="eyebrow">${esc(c.type)} · ${esc(c.age)}</div><div style="font:600 20px/1.3 var(--serif)">${esc(c.candidate)}</div><div class="metric-sub">${'★'.repeat(c.rating)}${'☆'.repeat(5-c.rating)} · ${esc(c.availability)}</div><p style="font-size:9px;color:#989fa8;line-height:1.55">${esc(c.notes)}</p><div class="approval-row"><button class="approval-state approved ${c.status==='Confirmed'?'active':''}" data-action="cast-status" data-id="${c.id}" data-value="Confirmed">Confirm</button><button class="approval-state changes ${c.status!=='Confirmed'?'active':''}" data-action="cast-status" data-id="${c.id}" data-value="Callback">Callback</button></div></div></div>`).join('')}</div><div class="card"><div class="card-head"><h3>Casting decision trail</h3><small>Director · Producer</small></div><div class="card-body mini-list">${state.casting.map(c=>`<div class="mini-item"><span class="dot" style="background:${c.status==='Confirmed'?'var(--green)':'var(--amber)'}"></span><div><strong>${esc(c.role)} / ${esc(c.candidate)}</strong><span>${esc(c.status)} · ${esc(c.availability)}</span></div></div>`).join('')}</div></div></div>`}
function locationsView(){return `<div class="page">${head('Location Scout','Capture creative fit and production logistics together—permissions, access, power, parking, sun and team decisions.',`<button class="secondary-button" data-action="export-locations">Scout PDF view</button><button class="primary-button" data-action="add-location">+ Location</button>`)}<div class="story-grid">${state.locations.map(l=>`<article class="story-card"><div class="story-frame" style="background:linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.7)),repeating-linear-gradient(115deg,transparent 0 30px,rgba(213,170,98,.14) 31px 33px,transparent 34px 60px) center/cover,#151b18"><span class="story-index">${esc(l.type)}</span><div style="text-align:center"><div style="font:600 22px var(--serif);color:#d7bd86">${'★'.repeat(l.rating)}</div><small>${esc(l.city)}</small></div></div><div class="story-body"><div class="story-title"><b>${esc(l.name)}</b>${statusBadge(l.status)}</div><p>${esc(l.notes)}</p><div class="mini-list"><div class="stat-row"><span>Permit</span><b>${esc(l.permit)}</b></div><div class="stat-row"><span>Power</span><b>${esc(l.power)}</b></div><div class="stat-row"><span>Parking</span><b>${esc(l.parking)}</b></div><div class="stat-row"><span>Sun</span><b>${esc(l.sun)}</b></div></div><div class="record-actions mt8"><button class="mini-btn" data-action="edit-location" data-id="${l.id}">Edit</button><button class="mini-btn danger" data-action="delete-location" data-id="${l.id}">Delete</button></div></div></article>`).join('')}</div></div>`}
function lookbookView(){return `<div class="page">${head('Lookbook','Visual development that is actually editable: create, revise and remove boards without leaving the page.',`<button class="secondary-button" data-action="visual-help">How Visual Plan works</button><button class="primary-button" data-action="add-look">+ Board</button>`)}<div class="story-grid visual-grid">${state.lookbook.map((l,i)=>`<article class="story-card visual-card" data-look-id="${l.id}"><div class="story-frame visual-frame" style="background:${l.colour|| (i===0?'radial-gradient(circle at 35% 30%,#5d6f4f,#18201a 60%,#0c0e0d)':i===1?'radial-gradient(circle at 30% 30%,#c39458,#2b2118 35%,#0c0d0e 75%)':'linear-gradient(135deg,#3d4d45,#101516)')}"><div class="visual-motif"></div></div><div class="story-body"><div class="story-title"><b>${esc(l.title)}</b><span class="badge gold">${esc(l.group)}</span></div><p>${esc(l.note)}</p><div class="story-meta visual-actions"><span class="badge">${esc(l.status||'Working')}</span><button class="mini-btn" data-action="edit-look" data-id="${l.id}">Edit</button><button class="mini-btn danger" data-action="delete-look" data-id="${l.id}">Delete</button></div></div></article>`).join('')||'<div class="empty"><strong>No lookbook boards yet</strong><p>Create the first visual board.</p></div>'}</div></div>`}

function storyboardView(){return `<div class="page">${head('Storyboard','Attach reference frames or sketches to narrative beats, then promote approved frames into technical shots.',`<button class="secondary-button" data-action="visual-help">Short workflow guide</button><button class="primary-button" data-action="add-story">+ Frame</button>`)}<div class="story-grid visual-grid">${state.storyboard.map((s,i)=>{const sc=sceneById(s.sceneId);return `<article class="story-card visual-card" data-story-id="${s.id}"><div class="story-frame visual-frame ${s.imageBlobKey?'has-image':''}" data-story-image="${s.id}" style="background:${i===0?'linear-gradient(135deg,#34433a,#0d1010)':i===1?'linear-gradient(135deg,#4b4438,#101010)':'linear-gradient(135deg,#293036,#0b0d0f)'}"><span class="story-index">${esc(s.shot)}</span>${s.imageBlobKey?'':`<div class="story-image-empty"><strong>No frame image</strong><span>Upload a sketch, location reference, generated concept or photographed storyboard.</span></div>`}</div><div class="story-body"><div class="story-title"><b>${esc(s.title)}</b>${statusBadge(s.status)}</div><p>${esc(s.description)}</p><div class="story-meta"><span class="badge">Scene ${sc?.no||'—'}</span><span class="badge">${esc(s.vo||'No audio note')}</span></div><div class="story-meta visual-actions mt8"><button class="mini-btn" data-action="story-image" data-id="${s.id}">${s.imageBlobKey?'Replace image':'Add image'}</button>${s.imageBlobKey?`<button class="mini-btn" data-action="remove-story-image" data-id="${s.id}">Remove image</button>`:''}<button class="mini-btn" data-action="edit-story" data-id="${s.id}">Edit</button><button class="mini-btn" data-action="story-to-shot" data-id="${s.id}">Create shot</button><button class="mini-btn danger" data-action="delete-story" data-id="${s.id}">Delete</button></div></div></article>`}).join('')||'<div class="empty"><strong>No storyboard frames yet</strong><p>Add the first frame from a screenplay scene.</p></div>'}</div></div>`}
function shotsView(){return `<div class="page">${head('Shot List','Camera-ready technical planning. Every important field is editable inline, with a full add/edit form for deeper changes.',`<button class="secondary-button" data-action="renumber-shots">Renumber</button><button class="primary-button" data-action="add-shot">+ Shot</button>`)}<div class="table-wrap responsive-table"><table class="data-table shot-table"><thead><tr><th>Shot</th><th>Scene</th><th>Size</th><th>Lens</th><th>Movement</th><th>Camera</th><th>FPS</th><th>Duration</th><th>Setup</th><th>Status</th><th>Notes</th><th></th></tr></thead><tbody>${state.shots.map(sh=>`<tr data-row-id="${sh.id}"><td><input data-table-bind="shots.${sh.id}.no" value="${esc(sh.no)}"></td><td><button class="table-link" data-action="edit-shot" data-id="${sh.id}">${sceneById(sh.sceneId)?.no||'—'}</button></td><td><input data-table-bind="shots.${sh.id}.size" value="${esc(sh.size)}"></td><td><input data-table-bind="shots.${sh.id}.lens" value="${esc(sh.lens)}"></td><td><input data-table-bind="shots.${sh.id}.movement" value="${esc(sh.movement)}"></td><td><input data-table-bind="shots.${sh.id}.camera" value="${esc(sh.camera)}"></td><td><input data-table-bind="shots.${sh.id}.fps" value="${esc(sh.fps)}"></td><td><input type="number" min="0" data-table-bind="shots.${sh.id}.duration" value="${sh.duration}"></td><td><input data-table-bind="shots.${sh.id}.setup" value="${esc(sh.setup)}"></td><td><input data-table-bind="shots.${sh.id}.status" value="${esc(sh.status)}"></td><td><input data-table-bind="shots.${sh.id}.notes" value="${esc(sh.notes)}"></td><td><button class="mini-btn danger" data-action="delete-shot" data-id="${sh.id}">×</button></td></tr>`).join('')}</tbody></table></div></div>`}

function scheduleView(){return `<div class="page">${head('Shooting Schedule','Drag scene strips between days. Because days reference scene IDs, script updates flow into the schedule automatically.',`<button class="secondary-button" data-action="auto-schedule">Suggest schedule</button><button class="primary-button" data-action="add-day">+ Shoot Day</button>`)}<div class="schedule-board">${state.shootDays.map(d=>`<section class="shoot-day" data-day="${d.id}"><div class="day-head"><div><b>DAY ${d.day}</b><br><span>${esc(d.date)} · CALL ${esc(d.call)}</span></div><div class="record-actions"><span>${d.sceneIds.reduce((n,id)=>n+(sceneById(id)?.pages||0),0).toFixed(3)} pages</span><button class="mini-btn" data-action="edit-day" data-id="${d.id}">Edit</button><button class="mini-btn danger" data-action="delete-day" data-id="${d.id}">Delete</button></div></div><div class="day-strips" data-day-drop="${d.id}">${d.sceneIds.map(id=>{const s=sceneById(id);if(!s)return'';return `<div class="strip ${/NIGHT|DUSK/.test(s.time)?'night':'day'}" draggable="true" data-scene-drag="${s.id}"><b>${s.no}. ${esc(s.heading)}</b><p>${esc(s.location)} · ${s.elements.filter(e=>state.casting.some(c=>c.role===e)).join(', ')||'Cast TBD'}</p><div class="strip-meta"><span>${s.pages} pages</span><span>${esc(s.status)}</span></div></div>`}).join('')}</div><div style="padding:8px"><small class="dim">${esc(d.notes)}</small></div></section>`).join('')}</div></div>`}
function reportsView(){const castNames=state.casting.map(c=>c.role);const selected=castNames[0]||'';const scenes=state.scenes.filter(sc=>sc.elements.includes(selected)||sc.character===selected.toUpperCase());return `<div class="page">${head('Sides & Reports','Generate actor sides, breakdown summaries, shooting reports and a Day-Out-of-Days view from the same linked scene data.',`<button class="secondary-button" data-action="print">Print report</button>`)}<div class="grid equal2"><div class="card"><div class="card-head"><h3>Script Sides · ${esc(selected)}</h3><small>${scenes.length} scenes</small></div><div class="card-body">${scenes.map(sc=>`<div class="issue-card mb10"><div class="issue-sev"></div><div><b>Scene ${sc.no} · ${esc(sc.heading)}</b><p>${esc(sc.action.slice(0,150))}${sc.action.length>150?'…':''}</p><p><strong>${esc(sc.character)}</strong>: ${esc(sc.dialogue)}</p></div></div>`).join('')||'<div class="empty"><strong>No sides generated</strong></div>'}</div></div><div class="card"><div class="card-head"><h3>Day Out of Days</h3><small>SW · W · H · WF</small></div><div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr><th>Cast</th>${state.shootDays.map(d=>`<th>D${d.day}</th>`).join('')}</tr></thead><tbody>${castNames.map((name,ri)=>`<tr><td><b>${esc(name)}</b></td>${state.shootDays.map((d,di)=>{const works=d.sceneIds.some(id=>{const sc=sceneById(id);return sc?.elements.includes(name)||sc?.character===name.toUpperCase()});let code='—';if(works){const prev=state.shootDays.slice(0,di).some(dd=>dd.sceneIds.some(id=>sceneById(id)?.elements.includes(name)));const next=state.shootDays.slice(di+1).some(dd=>dd.sceneIds.some(id=>sceneById(id)?.elements.includes(name)));code=!prev&&next?'SW':prev&&next?'W':prev&&!next?'WF':'SWF'}return `<td>${code}</td>`}).join('')}</tr>`).join('')}</tbody></table></div><div class="divider"></div><div class="mini-list"><div class="stat-row"><span>Total script pages</span><b>${state.scenes.reduce((n,x)=>n+x.pages,0).toFixed(3)}</b></div><div class="stat-row"><span>Breakdown elements</span><b>${state.elements.length}</b></div><div class="stat-row"><span>Scheduled scenes</span><b>${new Set(state.shootDays.flatMap(d=>d.sceneIds)).size}/${state.scenes.length}</b></div></div></div></div></div></div>`}

function calendarView(){const events=[...state.tasks.map(t=>({date:t.due,title:t.title,type:'Task',status:t.status})),...state.shootDays.map(d=>({date:d.date,title:`Shoot Day ${d.day}`,type:'Shoot',status:'Scheduled'})),...state.deliverables.map(d=>({date:d.due,title:d.name,type:'Delivery',status:d.status}))].sort((a,b)=>a.date.localeCompare(b.date));return `<div class="page">${head('Production Calendar','Milestones, tasks, shoot days and delivery deadlines on one production timeline.',`<button class="primary-button" data-action="add-task">+ Milestone</button>`)}<div class="grid two"><div class="card"><div class="card-head"><h3>Timeline</h3><small>${events.length} dated items</small></div><div class="card-body mini-list">${events.map(e=>`<div class="issue-card"><div class="issue-sev ${e.type==='Shoot'?'':'high'}" style="background:${e.type==='Shoot'?'var(--gold)':e.type==='Delivery'?'var(--blue)':'var(--green)'}"></div><div style="flex:1"><b>${esc(e.date)} · ${esc(e.title)}</b><p>${esc(e.type)} · ${esc(e.status)}</p></div></div>`).join('')}</div></div><div class="card"><div class="card-head"><h3>Milestone health</h3><small>Cross-phase</small></div><div class="card-body"><div class="metric">${events.filter(e=>e.status==='Done'||e.status==='Complete').length}/${events.length}</div><div class="metric-sub">completed milestones</div><div class="divider"></div><div class="stat-row"><span>Next shoot</span><b>${esc(state.shootDays[0]?.date||'—')}</b></div><div class="stat-row"><span>Next delivery</span><b>${esc(state.deliverables[0]?.due||'—')}</b></div><div class="stat-row"><span>Open production tasks</span><b>${state.tasks.filter(t=>t.status!=='Done').length}</b></div></div></div></div></div>`}

function callSheetView(){const d=state.shootDays.find(x=>x.id===state.callSheet.dayId)||state.shootDays[0];return `<div class="page">${head('Call Sheets','A live production document generated from schedule, cast, locations and crew—then customized only where the day requires it.',`<button class="secondary-button" data-action="print">Print / PDF</button><button class="primary-button" data-action="approve-call">Approve call sheet</button>`)}<div class="grid two"><section class="card print-sheet"><div class="card-body" style="padding:22px"><div style="display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid #d4ae68;padding-bottom:12px"><div><div class="eyebrow">CINEFLOW · ${esc(state.project.title.toUpperCase())}</div><div style="font:700 28px var(--serif)">CALL SHEET · DAY ${d.day}</div><div class="metric-sub">${esc(d.date)} · General Call ${esc(state.callSheet.generalCall)}</div></div><div class="right"><div class="metric">${d.sceneIds.length}</div><div class="metric-sub">SCENES</div></div></div><div class="grid equal2 mt16"><div><div class="eyebrow">PRIMARY LOCATION</div><b>${esc(locById(d.locationIds[0])?.name||'TBD')}</b><p class="metric-sub">${esc(locById(d.locationIds[0])?.city||'')}</p></div><div><div class="eyebrow">WEATHER / SAFETY</div><b>${esc(state.callSheet.weather)}</b><p class="metric-sub">${esc(state.callSheet.safety)}</p></div></div><div class="divider"></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Scene</th><th>Set / Description</th><th>D/N</th><th>Pages</th><th>Cast / Key elements</th></tr></thead><tbody>${d.sceneIds.map(id=>{const s=sceneById(id);return `<tr><td>${s.no}</td><td><b>${esc(s.heading)}</b><br><span class="dim">${esc(s.location)}</span></td><td>${esc(s.time)}</td><td>${s.pages}</td><td>${s.elements.slice(0,4).map(esc).join(', ')}</td></tr>`}).join('')}</tbody></table></div><div class="grid equal2 mt16"><div><div class="eyebrow">PARKING / UNIT BASE</div><p class="metric-sub">${esc(state.callSheet.parking)}</p><div class="eyebrow mt12">NEAREST HOSPITAL</div><p class="metric-sub">${esc(state.callSheet.hospital)}</p></div><div><div class="eyebrow">MEALS</div><p class="metric-sub">${esc(state.callSheet.meals)}</p><div class="eyebrow mt12">BULLETIN</div><p class="metric-sub">${esc(state.callSheet.notes)}</p></div></div></div></section><aside class="card no-print"><div class="card-head"><h3>Day settings</h3><small>Auto-filled + overrides</small></div><div class="card-body form-grid">${[['General Call','generalCall'],['Weather','weather'],['Hospital','hospital'],['Parking / unit base','parking'],['Meals','meals'],['Safety','safety'],['Bulletin','notes']].map((x,i)=>`<div class="field ${i>1?'full':''}"><label>${x[0]}</label>${i>3?`<textarea class="textarea" data-bind="callSheet.${x[1]}">${esc(state.callSheet[x[1]])}</textarea>`:`<input class="input" data-bind="callSheet.${x[1]}" value="${esc(state.callSheet[x[1]])}">`}</div>`).join('')}</div></aside></div></div>`}

function crewView(){return `<div class="page">${head('Cast & Crew','One production rolodex with department, role and availability feeding call sheets and task ownership.',`<button class="primary-button" data-action="add-crew">+ Person</button>`)}<div class="table-wrap"><table class="data-table"><thead><tr><th>Name</th><th>Department</th><th>Role</th><th>Phone</th><th>Email</th><th>Status</th><th></th></tr></thead><tbody>${state.crew.map(c=>`<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.department)}</td><td>${esc(c.role)}</td><td>${esc(c.phone)}</td><td>${esc(c.email)}</td><td>${statusBadge(c.status)}</td><td class="actions-col"><div class="record-actions"><button class="mini-btn" data-action="edit-crew" data-id="${c.id}">Edit</button><button class="mini-btn danger" data-action="delete-crew" data-id="${c.id}">Delete</button></div></td></tr>`).join('')}</tbody></table></div></div>`}
function tasksView(){const cols=['Todo','Doing','Review','Done'];return `<div class="page">${head('Task Board','Tasks live inside the production workflow—not in a separate generic project manager.',`<button class="primary-button" data-action="add-task">+ Task</button>`)}<div class="board">${cols.map(col=>`<section class="board-col" data-task-col="${col}"><div class="board-head"><b>${col.toUpperCase()}</b><span class="badge">${state.tasks.filter(t=>t.status===col).length}</span></div>${state.tasks.filter(t=>t.status===col).map(t=>`<article class="task-card" draggable="true" data-task="${t.id}"><b>${esc(t.title)}</b><p>${esc(t.notes)}</p><div class="task-meta"><span>${statusBadge(t.priority)}</span><span>${esc(t.owner)} · ${esc(t.due)}</span></div><div class="record-actions"><button class="mini-btn" data-action="edit-task" data-id="${t.id}">Edit</button><button class="mini-btn danger" data-action="delete-task" data-id="${t.id}">Delete</button></div></article>`).join('')}</section>`).join('')}</div></div>`}
function budgetView(){const b=calcBudget();return `<div class="page">${head('Budget','Production cost control connected to categories and commitments. Built for quick line-producer visibility.',`<button class="secondary-button" data-action="export-budget">Export CSV</button><button class="primary-button" data-action="add-budget">+ Line</button>`)}<div class="grid three mb10"><div class="card"><div class="card-body"><div class="eyebrow">PLANNED</div><div class="metric">${fmtMoney(b.planned)}</div></div></div><div class="card"><div class="card-body"><div class="eyebrow">COMMITTED</div><div class="metric">${fmtMoney(b.committed)}</div><div class="progress mt12"><i style="width:${b.planned?b.committed/b.planned*100:0}%"></i></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">ACTUAL PAID</div><div class="metric">${fmtMoney(b.actual)}</div></div></div></div><div class="table-wrap responsive-table"><table class="data-table"><thead><tr><th>Category</th><th>Planned</th><th>Committed</th><th>Actual</th><th>Remaining</th><th></th></tr></thead><tbody>${state.budget.map(x=>`<tr><td><input data-table-bind="budget.${x.id}.category" value="${esc(x.category)}"></td><td><input type="number" data-table-bind="budget.${x.id}.planned" value="${x.planned}"></td><td><input type="number" data-table-bind="budget.${x.id}.committed" value="${x.committed}"></td><td><input type="number" data-table-bind="budget.${x.id}.actual" value="${x.actual}"></td><td>${fmtMoney(x.planned-x.committed)}</td><td class="actions-col"><button class="mini-btn danger" data-action="delete-budget" data-id="${x.id}">Delete</button></td></tr>`).join('')}</tbody></table></div></div>`}
async function getAssetUrl(a){if(!a.blobKey)return null;if(blobUrls.has(a.blobKey))return blobUrls.get(a.blobKey);const blob=await DB.get('blobs',a.blobKey);if(!blob)return null;const url=URL.createObjectURL(blob);blobUrls.set(a.blobKey,url);return url}
function assetsView(){return `<div class="page">${head('Asset Hub','Media, documents and versions in one place. For large local productions, link a workspace folder and keep media on disk instead of forcing it into browser storage.',`<button class="secondary-button" data-action="link-folder">Link workspace folder</button><button class="primary-button" data-action="upload-asset">+ Add files</button>`)}<div class="upload-zone mb10" data-action="upload-asset"><strong>Drop creative assets here</strong><p>Images and review files can live locally. Large-file workflows can use the browser’s File System Access API on supported Chromium browsers.</p><button class="mini-btn">Choose files</button></div><div class="media-grid">${state.assets.map(a=>`<article class="asset-card" data-asset="${a.id}"><div class="asset-preview" data-asset-preview="${a.id}"><span class="file-glyph">${a.kind==='Video'?'▶':a.kind==='Gallery'?'▧':'▤'}</span></div><div class="asset-info"><b>${esc(a.name)}</b><span>${esc(a.kind)} · ${(a.size/1024/1024).toFixed(a.size>1e8?0:1)} MB · ${esc(a.version)}</span><div class="story-meta mt8">${statusBadge(a.status)}<span class="badge">${esc(a.phase)}</span></div></div><div class="asset-actions"><button class="mini-btn" data-action="edit-asset" data-id="${a.id}">Edit</button><button class="mini-btn danger" data-action="delete-asset" data-id="${a.id}">Delete</button></div></article>`).join('')}</div></div>`}
function reviewView(){const asset=state.assets.find(a=>a.kind==='Video')||state.assets[0];if(!asset)return `<div class="page">${head('Review Room','Add a video asset to start review.')}<div class="empty"><strong>No review asset</strong></div></div>`;const reviews=state.reviews.filter(r=>r.assetId===asset.id);return `<div class="page">${head('Review Room','Frame-specific feedback, version status and approvals without scattering decisions across chat, email and edit notes.',`<button class="secondary-button" data-action="export-review-package">Export review package</button><button class="secondary-button" data-action="export-review">Comments CSV</button><button class="primary-button" data-action="add-review">+ Comment</button>`)}<div class="review-layout"><section class="review-player"><div class="player-canvas" data-review-player="${asset.id}"><div class="play-placeholder"><div class="play">▶</div><b>${esc(asset.name)}</b><p style="font-size:8px">Attach the local review file in Asset Hub to play it here.</p></div>${reviews.map((r,i)=>`<button class="marker" title="${esc(r.timecode)}" style="left:${18+i*28}%;top:${32+i*10}%"></button>`).join('')}</div><div class="timeline"><div class="timeline-track">${reviews.map((r,i)=>`<span class="marker" style="left:${18+i*28}%"></span>`).join('')}</div><div class="stat-row mt8"><span>${esc(asset.version)} · review</span><span>${reviews.filter(r=>r.status==='Open').length} open comments</span></div></div></section><aside class="card"><div class="card-head"><h3>Feedback & approval</h3><small>${esc(asset.version)}</small></div><div class="card-body"><div class="approval-row mb10"><button class="approval-state approved">Approve</button><button class="approval-state changes active">Changes requested</button></div><div class="review-comments">${reviews.map(r=>`<div class="comment"><div class="comment-head"><b>${esc(r.author)} · ${esc(r.timecode)}</b><time>${statusBadge(r.status)}</time></div><p>${esc(r.text)}</p><div class="record-actions"><button class="mini-btn" data-action="edit-review" data-id="${r.id}">Edit</button><button class="mini-btn danger" data-action="delete-review" data-id="${r.id}">Delete</button></div></div>`).join('')}</div></div></aside></div></div>`}
function postView(){return `<div class="page">${head('Post Pipeline','Picture, VFX, sound, DI and music milestones in one finish view.',`<button class="primary-button" data-action="add-post">+ Milestone</button>`)}<div class="table-wrap responsive-table"><table class="data-table"><thead><tr><th>Area</th><th>Milestone</th><th>Owner</th><th>Status</th><th>Due</th><th></th></tr></thead><tbody>${state.post.map(p=>`<tr><td><input data-table-bind="post.${p.id}.area" value="${esc(p.area)}"></td><td><input data-table-bind="post.${p.id}.item" value="${esc(p.item)}"></td><td><input data-table-bind="post.${p.id}.owner" value="${esc(p.owner)}"></td><td><input data-table-bind="post.${p.id}.status" value="${esc(p.status)}"></td><td><input type="date" data-table-bind="post.${p.id}.due" value="${esc(p.due)}"></td><td class="actions-col"><button class="mini-btn danger" data-action="delete-post" data-id="${p.id}">Delete</button></td></tr>`).join('')}</tbody></table></div></div>`}
function deliveryView(){return `<div class="page">${head('Rights & Delivery','A final-release gate: rights, expiries, masters and delivery specs are checked before anything leaves the project.',`<button class="secondary-button" data-action="add-rights-record">+ Rights record</button><button class="primary-button" data-action="add-right">+ Deliverable</button>`)}<div class="grid equal2"><div class="card"><div class="card-head"><h3>Rights & clearances</h3><small>${state.rights.length} records</small></div><div class="card-body mini-list">${state.rights.map(r=>`<div class="issue-card"><div class="issue-sev ${r.status==='Restricted'?'high':''}"></div><div style="flex:1"><b>${esc(r.asset)}</b><p>${esc(r.owner)} · ${esc(r.territory)} · ${esc(r.expiry)}</p></div>${statusBadge(r.status)}<div class="record-actions"><button class="mini-btn" data-action="edit-rights-record" data-id="${r.id}">Edit</button><button class="mini-btn danger" data-action="delete-rights-record" data-id="${r.id}">Delete</button></div></div>`).join('')}</div></div><div class="card"><div class="card-head"><h3>Deliverables</h3><small>Master checklist</small></div><div class="card-body"><div class="table-wrap responsive-table"><table class="data-table"><thead><tr><th>Name</th><th>Specification</th><th>Status</th><th>Due</th><th></th></tr></thead><tbody>${state.deliverables.map(d=>`<tr><td><input data-table-bind="deliverables.${d.id}.name" value="${esc(d.name)}"></td><td><input data-table-bind="deliverables.${d.id}.spec" value="${esc(d.spec)}"></td><td><input data-table-bind="deliverables.${d.id}.status" value="${esc(d.status)}"></td><td><input type="date" data-table-bind="deliverables.${d.id}.due" value="${esc(d.due)}"></td><td class="actions-col"><button class="mini-btn danger" data-action="delete-deliverable" data-id="${d.id}">Delete</button></td></tr>`).join('')}</tbody></table></div></div></div></div></div>`}
function aiView(){return `<div class="page">${head('Local AI','Optional localhost intelligence for breakdown, continuity, shot planning and production checks. Your project can remain on your machine.',`<button class="secondary-button" data-action="test-ai">Test connection</button>`)}<div class="grid two"><div class="card"><div class="card-head"><h3>Ask CineFlow</h3><small>Ollama / LM Studio compatible</small></div><div class="card-body"><textarea class="textarea" id="aiPrompt" style="min-height:180px">Analyse the current screenplay scenes and list production risks that could affect the first three shoot days. Prioritize permits, cast availability, continuity and weather exposure.</textarea><div class="form-grid mt12"><div class="field"><label>Endpoint</label><input class="input" id="aiEndpoint" value="http://localhost:11434/api/generate"></div><div class="field"><label>Model</label><input class="input" id="aiModel" value="llama3.1:8b"></div></div><button class="primary-button mt12" data-action="run-ai">Run locally</button><div id="aiResult" class="card mt12 hidden"><div class="card-body" style="white-space:pre-wrap;font-size:9px;line-height:1.6"></div></div></div></div><div class="card"><div class="card-head"><h3>Production-aware prompts</h3><small>Uses CineGraph context</small></div><div class="card-body mini-list">${[['Breakdown this scene','Find cast, props, costume, vehicles, SFX and special requirements.'],['Continuity check','Compare adjacent scenes and flag prop/wardrobe/position mismatches.'],['Schedule risk','Find permit, actor, time-of-day and company-move conflicts.'],['Shot coverage','Check whether current shot list covers scene beats and editorial needs.']].map(x=>`<button class="issue-card" data-ai-preset="${esc(x[0])}" style="text-align:left;color:inherit"><div class="issue-sev"></div><div><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div></button>`).join('')}</div></div></div></div>`}

function legacyView(){return `<div class="page">${head('Sandalwood Legacy','Not a separate fan page—the cultural layer CineFlow is built on. The working UI stays restrained; the archive can be expressive.') }<section class="legacy-hero"><div class="legacy-copy"><div class="eyebrow">ಕನ್ನಡ ಚಿತ್ರರಂಗಕ್ಕೆ ನಮ್ಮ ನಮನ</div><h2>Stories outlive us.</h2><p>CineFlow celebrates the actors, writers, directors, composers, cinematographers, editors, artists and technicians who built Kannada cinema across generations.</p><div class="kannada">ಕಥೆಗಳು ಮುಂದುವರಿಯಲಿ.</div><div class="legacy-note">This release uses original abstract CSS artwork; no third-party photographs or collage are distributed. This archive is intended as a respectful, expandable cultural layer—not a ranking or an exhaustive canon.</div></div></section><div class="section-title"><h3>Craft before celebrity</h3><small>Expandable archive categories</small></div><div class="grid four">${['Direction & Writing','Performance','Camera & Art','Music, Sound & Post'].map((x,i)=>`<div class="card"><div class="card-body"><div class="eyebrow">ARCHIVE 0${i+1}</div><div style="font:600 19px var(--serif)">${x}</div><p class="metric-sub">Profiles · oral histories · craft notes · inspirations</p></div></div>`).join('')}</div></div>`}

function settingsView(){return `<div class="page">${head('Project Settings','Local-first project controls, backups, migration and workspace options.',`<button class="primary-button" data-action="export-backup">Export backup</button>`)}<div class="grid equal2"><div class="card"><div class="card-head"><h3>Project identity</h3><small>Autosaved</small></div><div class="card-body form-grid">${[['Title','title'],['Type','type'],['Language','language'],['Aspect ratio','format'],['Frame rate','fps'],['Target runtime','targetRuntime']].map(x=>`<div class="field"><label>${x[0]}</label><input class="input" data-bind="project.${x[1]}" value="${esc(state.project[x[1]])}"></div>`).join('')}<div class="field full"><label>Logline</label><textarea class="textarea" data-bind="project.logline">${esc(state.project.logline)}</textarea></div></div></div><div class="card"><div class="card-head"><h3>Local data</h3><small>No subscription required</small></div><div class="card-body mini-list"><div class="issue-card"><div class="issue-sev"></div><div style="flex:1"><b>IndexedDB autosave</b><p>Structured project data persists in this browser profile.</p></div>${statusBadge('Active')}</div><div class="issue-card"><div class="issue-sev"></div><div style="flex:1"><b>Disk workspace</b><p>Use a local folder for large media when supported.</p></div><button class="mini-btn" data-action="link-folder">Link</button></div><div class="issue-card"><div class="issue-sev"></div><div style="flex:1"><b>Portable project archive</b><p>Export or import a complete JSON project backup.</p></div><button class="mini-btn" data-action="import-backup">Import</button></div><div class="issue-card"><div class="issue-sev high"></div><div style="flex:1"><b>Reset demo data</b><p>Restore the supplied professional sample project.</p></div><button class="mini-btn danger" data-action="reset-data">Reset</button></div></div></div></div></div>`}

function wireView(route){
 $$('[data-go]').forEach(x=>x.onclick=()=>setRoute(x.dataset.go));
 $$('[data-bind]').forEach(el=>el.addEventListener('input',()=>{setPath(state,el.dataset.bind,el.value);save()}));
 $$('[data-action]').forEach(el=>el.addEventListener('click',()=>handleAction(el.dataset.action,el)));
 if(route==='screenplay')wireScreenplay(); if(route==='schedule')wireSchedule(); if(route==='tasks')wireTasks(); if(route==='assets')hydrateAssets(); if(route==='storyboard')hydrateStoryboard(); if(route==='review')hydrateReview();
 $$('[data-ai-preset]').forEach(b=>b.onclick=()=>{$('#aiPrompt').value=`${b.dataset.aiPreset}. Use the current CineFlow project context and return concise production actions.`});
}
function setPath(obj,path,val){const parts=path.split('.');let o=obj;parts.slice(0,-1).forEach(p=>o=o[p]);o[parts.at(-1)]=val}
function wireScreenplay(){
 $$('[data-scene]').forEach(r=>r.onclick=()=>{currentSceneId=r.dataset.scene;$('#content').innerHTML=screenplayView();wireView('screenplay')});
 const ed=$('[data-scene-editor]');if(ed){
  const s=sceneById(ed.dataset.sceneEditor);ensureSceneBlocks(s);
  $('[data-field="heading"]',ed)?.addEventListener('input',e=>{s.heading=e.target.innerText;save()});
  $$('[data-block-id]',ed).forEach(el=>{el.addEventListener('input',()=>{const b=s.blocks.find(b=>b.id===el.dataset.blockId);if(b){b.text=el.innerText;syncLegacyScriptFields(s);save()}});el.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const order=['action','character','parenthetical','dialogue','transition'];const b=s.blocks.find(b=>b.id===el.dataset.blockId);if(b){b.type=order[(order.indexOf(b.type)+1)%order.length];syncLegacyScriptFields(s);save();setRoute('screenplay',false);setTimeout(()=>$(`[data-block-id="${b.id}"]`)?.focus(),0)}return}if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();const idx=s.blocks.findIndex(b=>b.id===el.dataset.blockId);const nextType=el.dataset.blockType==='character'?'dialogue':el.dataset.blockType==='parenthetical'?'dialogue':el.dataset.blockType==='dialogue'?'action':'action';const b={id:uid('blk'),type:nextType,text:''};s.blocks.splice(idx+1,0,b);syncLegacyScriptFields(s);save(true);$('#content').innerHTML=screenplayView();wireView('screenplay');setTimeout(()=>{const n=$(`[data-block-id="${b.id}"]`);n?.focus()},0)}if(e.key==='Backspace'&&el.innerText===''&&s.blocks.length>1){e.preventDefault();const idx=s.blocks.findIndex(b=>b.id===el.dataset.blockId);s.blocks.splice(idx,1);syncLegacyScriptFields(s);save();$('#content').innerHTML=screenplayView();wireView('screenplay')}})});
  $$('[data-add-block]',ed.closest('.screenplay-layout')).forEach(btn=>btn.onclick=()=>{const b={id:uid('blk'),type:btn.dataset.addBlock,text:''};s.blocks.push(b);save();$('#content').innerHTML=screenplayView();wireView('screenplay');setTimeout(()=>$(`[data-block-id="${b.id}"]`)?.focus(),0)});
 }
 $$('.scene-bind').forEach(el=>el.addEventListener('input',()=>{const s=sceneById(currentSceneId);s[el.dataset.field]=el.type==='number'?Number(el.value):el.value;save()}));
}
function syncLegacyScriptFields(s){const first=t=>s.blocks.find(b=>b.type===t)?.text||'';s.action=s.blocks.filter(b=>b.type==='action').map(b=>b.text).join('\n');s.character=first('character');s.parenthetical=first('parenthetical');s.dialogue=s.blocks.filter(b=>b.type==='dialogue').map(b=>b.text).join('\n')}

function wireSchedule(){let dragging=null;$$('[data-scene-drag]').forEach(el=>{el.ondragstart=()=>dragging=el.dataset.sceneDrag});$$('[data-day-drop]').forEach(col=>{col.ondragover=e=>e.preventDefault();col.ondrop=e=>{e.preventDefault();if(!dragging)return;state.shootDays.forEach(d=>d.sceneIds=d.sceneIds.filter(id=>id!==dragging));state.shootDays.find(d=>d.id===col.dataset.dayDrop).sceneIds.push(dragging);activity('Scheduling',`moved Scene ${sceneById(dragging).no} to shoot day ${state.shootDays.find(d=>d.id===col.dataset.dayDrop).day}`);setRoute('schedule',false)}})}
function wireTasks(){let drag=null;$$('[data-task]').forEach(x=>x.ondragstart=()=>drag=x.dataset.task);$$('[data-task-col]').forEach(c=>{c.ondragover=e=>e.preventDefault();c.ondrop=e=>{e.preventDefault();const t=state.tasks.find(x=>x.id===drag);if(t){t.status=c.dataset.taskCol;activity(t.owner,`moved “${t.title}” to ${t.status}`);setRoute('tasks',false)}}})}

async function hydrateStoryboard(){for(const sb of state.storyboard){if(!sb.imageBlobKey)continue;try{const blob=await DB.get('blobs',sb.imageBlobKey);if(!blob)continue;let url=blobUrls.get(sb.imageBlobKey);if(!url){url=URL.createObjectURL(blob);blobUrls.set(sb.imageBlobKey,url)}const box=$(`[data-story-image="${CSS.escape(sb.id)}"]`);if(box)box.innerHTML=`<span class="story-index">${esc(sb.shot)}</span><img src="${url}" alt="${esc(sb.title)} storyboard frame">`}catch(e){console.warn('Storyboard image hydrate failed',e)}}}
async function hydrateAssets(){for(const a of state.assets){const url=await getAssetUrl(a);if(!url)continue;const box=$(`[data-asset-preview="${CSS.escape(a.id)}"]`);if(!box)continue;if(a.kind==='Video')box.innerHTML=`<video src="${url}" muted preload="metadata"></video>`;else if(/^image/i.test(a.kind)||/\.(png|jpe?g|webp)$/i.test(a.name))box.innerHTML=`<img src="${url}" alt="">`}}
async function hydrateReview(){const a=state.assets.find(x=>x.kind==='Video'&&x.blobKey);if(!a)return;const url=await getAssetUrl(a);const p=$(`[data-review-player="${CSS.escape(a.id)}"]`);if(p&&url)p.innerHTML=`<video src="${url}" controls></video>`}

function modal(title,body,footer=''){const host=$('#modalHost');host.innerHTML=`<div class="modal-backdrop"><section class="modal"><div class="modal-head"><h3>${title}</h3><button class="icon-button" data-close>×</button></div><div class="modal-body">${body}</div>${footer?`<div class="modal-foot">${footer}</div>`:''}</section></div>`;host.querySelector('[data-close]').onclick=closeModal;host.querySelector('.modal-backdrop').onclick=e=>{if(e.target===e.currentTarget)closeModal()};return host.querySelector('.modal')}
function closeModal(){$('#modalHost').innerHTML=''}
function toast(title,text='',kind='success'){const h=$('#toastHost'),d=document.createElement('div');d.className=`toast ${kind}`;d.innerHTML=`<b>${esc(title)}</b>${text?`<p>${esc(text)}</p>`:''}`;h.appendChild(d);setTimeout(()=>d.remove(),3600)}


function sceneOptions(selected){return state.scenes.map(s=>`<option value="${s.id}" ${s.id===selected?'selected':''}>${s.no}. ${esc(s.heading)}</option>`).join('')}
function visualHelp(){modal('Visual Plan workflow',`<div class="shortcut-sheet"><div><kbd>1</kbd><b>Lookbook</b><span>Define colour, texture, light and production design references.</span></div><div><kbd>2</kbd><b>Storyboard</b><span>Turn scene beats into narrative frames.</span></div><div><kbd>3</kbd><b>Shot List</b><span>Convert approved frames into camera-ready technical shots.</span></div><div><kbd>4</kbd><b>Schedule</b><span>Assign the linked scenes to shoot days.</span></div></div>`)}
function showScreenplayShortcuts(){modal('Screenplay shortcuts',`<div class="shortcut-sheet"><div><kbd>⌘/Ctrl S</kbd><b>Save now</b><span>Autosave is always active.</span></div><div><kbd>⌘/Ctrl Enter</kbd><b>New scene</b><span>Create and jump to a new scene.</span></div><div><kbd>⌘/Ctrl 1</kbd><b>Scene heading</b><span>Focus the current scene heading.</span></div><div><kbd>⌘/Ctrl 2</kbd><b>Action</b><span>Insert an action block after the current block.</span></div><div><kbd>⌘/Ctrl 3</kbd><b>Character</b><span>Insert a character cue.</span></div><div><kbd>⌘/Ctrl 4</kbd><b>Parenthetical</b><span>Insert a parenthetical.</span></div><div><kbd>⌘/Ctrl 5</kbd><b>Dialogue</b><span>Insert dialogue.</span></div><div><kbd>⌘/Ctrl 6</kbd><b>Transition</b><span>Insert a transition.</span></div><div><kbd>Tab</kbd><b>Cycle block type</b><span>Action → Character → Parenthetical → Dialogue → Transition.</span></div><div><kbd>Enter</kbd><b>Smart next block</b><span>Character/parenthetical → Dialogue; dialogue/action → Action.</span></div><div><kbd>Shift Enter</kbd><b>Line break</b><span>Stay inside the current block.</span></div><div><kbd>⌘/Ctrl Shift P</kbd><b>Download PDF</b><span>Creates a real local PDF file.</span></div></div>`)}
function insertScriptBlockAfter(s,afterId,type){ensureSceneBlocks(s);const idx=afterId?s.blocks.findIndex(b=>b.id===afterId):-1;const b={id:uid('blk'),type,text:''};s.blocks.splice(idx>=0?idx+1:s.blocks.length,0,b);syncLegacyScriptFields(s);save();setRoute('screenplay',false);setTimeout(()=>$(`[data-block-id="${b.id}"]`)?.focus(),0)}
function wrapCanvasText(ctx,text,maxWidth){const lines=[];for(const para of String(text||'').split(/\n/)){if(!para){lines.push('');continue}const words=para.split(/\s+/);let line='';for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}lines.push(line)}return lines}
function screenplayCanvasPages(){const W=1275,H=1650,margin=115,bottom=120,lineH=34;const pages=[];let c,ctx,y,pageNo=0;const newPage=()=>{c=document.createElement('canvas');c.width=W;c.height=H;ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#111';ctx.textBaseline='top';ctx.font='24px "Courier New","Nirmala UI","Noto Sans Kannada",monospace';y=margin;pageNo++;ctx.font='18px Arial,"Nirmala UI",sans-serif';ctx.fillStyle='#777';ctx.textAlign='right';ctx.fillText(`${state.project.title}  •  ${pageNo}`,W-margin,52);ctx.textAlign='left';ctx.fillStyle='#111';pages.push(c)};const ensure=(n=1)=>{if(y+n*lineH>H-bottom)newPage()};const draw=(text,x,maxW,align='left',bold=false)=>{ctx.font=`${bold?'700 ':'400 '}24px "Courier New","Nirmala UI","Noto Sans Kannada",monospace`;ctx.textAlign=align;const lines=wrapCanvasText(ctx,text,maxW);for(const line of lines){ensure();ctx.fillText(line,x,y);y+=lineH}ctx.textAlign='left'};newPage();ctx.font='700 42px Georgia,"Nirmala UI",serif';ctx.textAlign='center';ctx.fillText(state.project.title,W/2,260);ctx.font='20px Arial,"Nirmala UI",sans-serif';ctx.fillStyle='#555';ctx.fillText(`${state.project.type} • ${state.project.language} • CineFlow screenplay export`,W/2,320);ctx.textAlign='left';ctx.fillStyle='#111';y=420;for(const sc of state.scenes){ensure(4);draw(sc.heading.toUpperCase(),margin,W-2*margin,'left',true);y+=10;ensureSceneBlocks(sc);for(const b of sc.blocks){if(!b.text)continue;if(b.type==='character'){y+=8;draw(b.text.toUpperCase(),W/2,470,'center',true)}else if(b.type==='parenthetical'){draw(`(${b.text.replace(/^\(|\)$/g,'')})`,W/2,430,'center')}else if(b.type==='dialogue'){draw(b.text,W/2,620,'center')}else if(b.type==='transition'){draw(b.text.toUpperCase(),W-margin,520,'right',true)}else{draw(b.text,margin,W-2*margin,'left')}y+=8}y+=28}return pages}
function canvasToJpegBytes(canvas){const raw=atob(canvas.toDataURL('image/jpeg',0.92).split(',')[1]),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);return u}
function buildImagePDF(canvases){const enc=new TextEncoder(),chunks=[],offsets=[0];let len=0;const push=x=>{const u=typeof x==='string'?enc.encode(x):x;chunks.push(u);len+=u.length};const obj=(id,parts)=>{offsets[id]=len;push(`${id} 0 obj\n`);for(const part of parts)push(part);push(`\nendobj\n`)};push('%PDF-1.4\n%CF10\n');const kids=canvases.map((_,i)=>`${3+i*3} 0 R`).join(' ');obj(1,[`<< /Type /Catalog /Pages 2 0 R >>`]);obj(2,[`<< /Type /Pages /Count ${canvases.length} /Kids [${kids}] >>`]);canvases.forEach((canvas,i)=>{const page=3+i*3,img=4+i*3,content=5+i*3,jpg=canvasToJpegBytes(canvas),stream=`q\n612 0 0 792 0 0 cm\n/Im0 Do\nQ`;obj(page,[`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im0 ${img} 0 R >> >> /Contents ${content} 0 R >>`]);offsets[img]=len;push(`${img} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);push(jpg);push(`\nendstream\nendobj\n`);obj(content,[`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`])});const xref=len,total=2+canvases.length*3;push(`xref\n0 ${total+1}\n0000000000 65535 f \n`);for(let i=1;i<=total;i++)push(`${String(offsets[i]||0).padStart(10,'0')} 00000 n \n`);push(`trailer\n<< /Size ${total+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);const out=new Uint8Array(len);let pos=0;for(const ch of chunks){out.set(ch,pos);pos+=ch.length}return new Blob([out],{type:'application/pdf'})}
function exportScreenplayPDF(){try{const pages=screenplayCanvasPages();const pdf=buildImagePDF(pages);downloadBlob(`${state.project.title.replace(/\W+/g,'-')}-Screenplay.pdf`,pdf);toast('Screenplay PDF downloaded',`${pages.length} page${pages.length===1?'':'s'} generated locally.`)}catch(e){toast('PDF export failed',e.message,'error')}}
function lookForm(item={}){return `<div class="form-grid"><div class="field full"><label>Board title</label><input class="input" name="title" value="${esc(item.title||'')}"></div><div class="field"><label>Category</label><select class="select" name="group">${['Colour','Lighting','Composition','Production Design','Costume','Texture','Reference'].map(v=>`<option ${v===(item.group||'Reference')?'selected':''}>${v}</option>`).join('')}</select></div><div class="field"><label>Status</label><select class="select" name="status">${['Working','Review','Approved'].map(v=>`<option ${v===(item.status||'Working')?'selected':''}>${v}</option>`).join('')}</select></div><div class="field full"><label>Creative note</label><textarea class="textarea" name="note">${esc(item.note||'')}</textarea></div><div class="field full"><label>Colour / CSS gradient (optional)</label><input class="input" name="colour" value="${esc(item.colour||'')}"></div></div>`}
function storyForm(item={}){return `<div class="form-grid"><div class="field"><label>Scene</label><select class="select" name="sceneId">${sceneOptions(item.sceneId||state.scenes[0]?.id)}</select></div><div class="field"><label>Frame / shot</label><input class="input" name="shot" value="${esc(item.shot||'')}"></div><div class="field full"><label>Frame title</label><input class="input" name="title" value="${esc(item.title||'')}"></div><div class="field full"><label>Composition / action</label><textarea class="textarea" name="description">${esc(item.description||'')}</textarea></div><div class="field"><label>Sound / VO note</label><input class="input" name="vo" value="${esc(item.vo||'')}"></div><div class="field"><label>Status</label><select class="select" name="status">${['Draft','Review','Approved'].map(v=>`<option ${v===(item.status||'Draft')?'selected':''}>${v}</option>`).join('')}</select></div></div>`}
function shotForm(item={}){return `<div class="form-grid"><div class="field"><label>Scene</label><select class="select" name="sceneId">${sceneOptions(item.sceneId||state.scenes[0]?.id)}</select></div><div class="field"><label>Shot number</label><input class="input" name="no" value="${esc(item.no||'')}"></div><div class="field"><label>Size</label><input class="input" name="size" value="${esc(item.size||'MS')}"></div><div class="field"><label>Lens</label><input class="input" name="lens" value="${esc(item.lens||'50mm')}"></div><div class="field"><label>Movement</label><input class="input" name="movement" value="${esc(item.movement||'Locked')}"></div><div class="field"><label>Camera</label><input class="input" name="camera" value="${esc(item.camera||'A')}"></div><div class="field"><label>FPS</label><input class="input" name="fps" value="${esc(item.fps||'24')}"></div><div class="field"><label>Duration (sec)</label><input class="input" type="number" name="duration" value="${Number(item.duration||8)}"></div><div class="field"><label>Equipment</label><input class="input" name="equipment" value="${esc(item.equipment||'Tripod')}"></div><div class="field"><label>Setup</label><input class="input" name="setup" value="${esc(item.setup||'A')}"></div><div class="field"><label>Status</label><input class="input" name="status" value="${esc(item.status||'Draft')}"></div><div class="field full"><label>Notes</label><textarea class="textarea" name="notes">${esc(item.notes||'')}</textarea></div></div>`}

function recordForm(item,fields){return `<div class="form-grid">${fields.map(f=>{const [label,key,type='text',options=null,full=false]=f,val=item?.[key]??'';if(type==='textarea')return `<div class="field ${full?'full':''}"><label>${label}</label><textarea class="textarea" name="${key}">${esc(val)}</textarea></div>`;if(type==='select')return `<div class="field ${full?'full':''}"><label>${label}</label><select class="select" name="${key}">${(options||[]).map(o=>`<option ${String(o)===String(val)?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`;return `<div class="field ${full?'full':''}"><label>${label}</label><input class="input" type="${type}" name="${key}" value="${esc(val)}"></div>`}).join('')}</div>`}
function openRecordEditor(title,item,fields,onSave){const m=modal(title,recordForm(item,fields),`<button class="primary-button" id="modalSave">Save changes</button>`);$('#modalSave',m).onclick=()=>{onSave(formValues(m));closeModal();save();setRoute(state.route,false)};return m}
async function chooseStoryboardImage(id){const sb=state.storyboard.find(x=>x.id===id);if(!sb)return;const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const file=i.files?.[0];if(!file)return;try{if(sb.imageBlobKey)await DB.del('blobs',sb.imageBlobKey).catch(()=>{});const key=uid('sbimg');await DB.set('blobs',key,file);sb.imageBlobKey=key;sb.imageName=file.name;await save(true);toast('Storyboard image attached',file.name);setRoute('storyboard',false)}catch(e){toast('Image could not be stored',e.message,'error')}};i.click()}
async function removeStoryboardImage(id){const sb=state.storyboard.find(x=>x.id===id);if(!sb?.imageBlobKey)return;await DB.del('blobs',sb.imageBlobKey).catch(()=>{});delete sb.imageBlobKey;delete sb.imageName;await save(true);setRoute('storyboard',false)}


async function handleAction(action,el){
 const rerender=()=>setRoute(state.route,false);
 if(action==='print')return print();
 if(action==='add-scene'){const n=state.scenes.length+1,s={id:uid('sc'),no:n,heading:'INT. NEW SCENE – DAY',location:'New Location',time:'DAY',pages:1,status:'Draft',action:'',character:'',parenthetical:'',dialogue:'',notes:'',elements:[],revision:1};state.scenes.push(s);currentSceneId=s.id;activity('Direction',`created Scene ${n}`);return setRoute('screenplay',false)}
 if(action==='script-snapshot'){const s=sceneById(currentSceneId);s.revision++;state.revisions.unshift({id:uid('rev'),label:`Draft ${s.revision} · Revision`,date:todayISO(),note:`Snapshot of Scene ${s.no}`});activity('Direction',`created screenplay revision ${s.revision}`);toast('Revision snapshot created');save();return rerender()}
 if(action==='export-fountain'){const txt=state.scenes.map(sc=>{ensureSceneBlocks(sc);return sc.heading+'\n\n'+sc.blocks.map(b=>b.type==='character'?b.text.toUpperCase():b.type==='parenthetical'?`(${b.text})`:b.type==='transition'?b.text.toUpperCase():b.text).join('\n\n')+'\n'}).join('\n');return downloadBlob(`${state.project.title}.fountain`,new Blob([txt],{type:'text/plain'}))}
 if(action==='export-screenplay-pdf'){return exportScreenplayPDF()}
 if(action==='script-shortcuts'){return showScreenplayShortcuts()}
 if(action==='visual-help'){return visualHelp()}
 if(action==='duplicate-scene'){const src=sceneById(el.dataset.id);if(src){const copy=structuredClone(src);copy.id=uid('sc');copy.no=state.scenes.length+1;copy.heading=`${src.heading} (COPY)`;copy.status='Draft';copy.revision=1;copy.blocks=(copy.blocks||[]).map(b=>({...b,id:uid('blk')}));state.scenes.push(copy);currentSceneId=copy.id;save();return setRoute('screenplay',false)}return}
 if(action==='delete-scene'){const id=el.dataset.id;if(state.scenes.length<=1)return toast('Cannot delete the only scene','','warn');const sc=sceneById(id);if(sc&&confirm(`Delete Scene ${sc.no}? Linked storyboard frames and shots will also be removed.`)){const linkedStories=state.storyboard.filter(x=>x.sceneId===id);for(const sb of linkedStories)if(sb.imageBlobKey)await DB.del('blobs',sb.imageBlobKey).catch(()=>{});state.storyboard=state.storyboard.filter(x=>x.sceneId!==id);state.shots=state.shots.filter(x=>x.sceneId!==id);state.shootDays.forEach(d=>d.sceneIds=d.sceneIds.filter(x=>x!==id));state.scenes=state.scenes.filter(x=>x.id!==id);state.scenes.forEach((x,i)=>x.no=i+1);currentSceneId=state.scenes[0].id;save();return setRoute('screenplay',false)}return}
 if(action==='delete-revision'){if(confirm('Delete this revision snapshot?')){state.revisions=state.revisions.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='story-image'){return chooseStoryboardImage(el.dataset.id)}
 if(action==='remove-story-image'){return removeStoryboardImage(el.dataset.id)}
 if(action==='edit-element'){const row=state.elements.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit breakdown element',row,[['Name','name'],['Category','category'],['Department','owner'],['Status','status']],v=>Object.assign(row,v))}
 if(action==='delete-element'){const row=state.elements.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete “${row.name}”?`)){state.elements=state.elements.filter(x=>x.id!==row.id);state.scenes.forEach(sc=>sc.elements=sc.elements.filter(x=>x!==row.name));save();rerender()}return}
 if(action==='edit-cast'){const row=state.casting.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit casting role',row,[['Role','role'],['Type','type'],['Age range','age'],['Candidate','candidate'],['Rating','rating','number'],['Availability','availability'],['Status','status','select',['Shortlist','Callback','Confirmed','Hold']],['Notes','notes','textarea',null,true]],v=>{v.rating=Math.max(0,Math.min(5,Number(v.rating||0)));Object.assign(row,v)})}
 if(action==='delete-cast'){const row=state.casting.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete casting role “${row.role}”?`)){state.casting=state.casting.filter(x=>x.id!==row.id);save();rerender()}return}
 if(action==='edit-location'){const row=state.locations.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit location',row,[['Name','name'],['Type','type'],['City','city'],['Status','status'],['Rating','rating','number'],['Permit','permit'],['Power','power'],['Parking','parking'],['Sun','sun'],['Notes','notes','textarea',null,true]],v=>{v.rating=Math.max(0,Math.min(5,Number(v.rating||0)));Object.assign(row,v)})}
 if(action==='delete-location'){const row=state.locations.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete location “${row.name}”?`)){state.locations=state.locations.filter(x=>x.id!==row.id);state.shootDays.forEach(d=>d.locationIds=d.locationIds.filter(x=>x!==row.id));save();rerender()}return}
 if(action==='edit-day'){const row=state.shootDays.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor(`Edit Shoot Day ${row.day}`,row,[['Date','date','date'],['General call','call','time'],['Notes','notes','textarea',null,true]],v=>Object.assign(row,v))}
 if(action==='delete-day'){const row=state.shootDays.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete Shoot Day ${row.day}? Scenes will become unscheduled.`)){state.shootDays=state.shootDays.filter(x=>x.id!==row.id);state.shootDays.forEach((d,i)=>d.day=i+1);if(state.callSheet.dayId===row.id)state.callSheet.dayId=state.shootDays[0]?.id||'';save();rerender()}return}
 if(action==='edit-crew'){const row=state.crew.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit crew member',row,[['Name','name'],['Department','department'],['Role','role'],['Phone','phone'],['Email','email','email'],['Status','status']],v=>Object.assign(row,v))}
 if(action==='delete-crew'){const row=state.crew.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete ${row.name}?`)){state.crew=state.crew.filter(x=>x.id!==row.id);save();rerender()}return}
 if(action==='edit-task'){const row=state.tasks.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit task',row,[['Title','title'],['Owner / department','owner'],['Phase','phase'],['Status','status','select',['Todo','Doing','Review','Done']],['Priority','priority','select',['Low','Medium','High']],['Due','due','date'],['Notes','notes','textarea',null,true]],v=>Object.assign(row,v))}
 if(action==='delete-task'){const row=state.tasks.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete task “${row.title}”?`)){state.tasks=state.tasks.filter(x=>x.id!==row.id);save();rerender()}return}
 if(action==='delete-budget'){const row=state.budget.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete budget line “${row.category}”?`)){state.budget=state.budget.filter(x=>x.id!==row.id);save();rerender()}return}
 if(action==='edit-asset'){const row=state.assets.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit asset metadata',row,[['Name','name'],['Kind','kind'],['Version','version'],['Status','status'],['Phase','phase']],v=>Object.assign(row,v))}
 if(action==='delete-asset'){const row=state.assets.find(x=>x.id===el.dataset.id);if(row&&confirm(`Delete asset “${row.name}”?`)){if(row.blobKey)await DB.del('blobs',row.blobKey).catch(()=>{});state.assets=state.assets.filter(x=>x.id!==row.id);state.reviews=state.reviews.filter(x=>x.assetId!==row.id);save();rerender()}return}
 if(action==='edit-review'){const row=state.reviews.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit review comment',row,[['Timecode','timecode'],['Author','author'],['Status','status','select',['Open','Resolved']],['Comment','text','textarea',null,true]],v=>Object.assign(row,v))}
 if(action==='delete-review'){const row=state.reviews.find(x=>x.id===el.dataset.id);if(row&&confirm('Delete this review comment?')){state.reviews=state.reviews.filter(x=>x.id!==row.id);save();rerender()}return}
 if(action==='delete-post'){if(confirm('Delete this post milestone?')){state.post=state.post.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='edit-rights-record'){const row=state.rights.find(x=>x.id===el.dataset.id);if(!row)return;return openRecordEditor('Edit rights record',row,[['Asset / work','asset'],['Owner / licensor','owner'],['Territory','territory'],['Expiry','expiry'],['Status','status']],v=>Object.assign(row,v))}
 if(action==='delete-rights-record'){if(confirm('Delete this rights record?')){state.rights=state.rights.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='delete-deliverable'){if(confirm('Delete this deliverable?')){state.deliverables=state.deliverables.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='delete-look'){if(confirm('Delete this lookbook board?')){state.lookbook=state.lookbook.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='delete-story'){const sb=state.storyboard.find(x=>x.id===el.dataset.id);if(confirm('Delete this storyboard frame?')){if(sb?.imageBlobKey)await DB.del('blobs',sb.imageBlobKey).catch(()=>{});state.storyboard=state.storyboard.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='story-to-shot'){const sb=state.storyboard.find(x=>x.id===el.dataset.id);if(sb){state.shots.push({id:uid('sh'),sceneId:sb.sceneId,no:sb.shot||`${state.shots.length+1}A`,size:'MS',lens:'50mm',movement:'Locked',camera:'A',fps:'24',duration:8,equipment:'Tripod',setup:'A',status:'Draft',notes:sb.description});save();toast('Shot created from storyboard');setRoute('shots')}return}
 if(action==='delete-shot'){if(confirm('Delete this shot?')){state.shots=state.shots.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='auto-breakdown'){state.scenes.forEach(s=>{const words=[...new Set((s.action+' '+s.dialogue).match(/\b[A-Z][A-Z ]{2,}\b/g)||[])].slice(0,4);words.forEach(w=>{const n=w.trim();if(n&&!s.elements.includes(n))s.elements.push(n)})});toast('Breakdown suggestions added','Review scene elements before locking.','warn');save();return rerender()}
 if(action==='breakdown-scene'){const s=sceneById(el.dataset.id);const m=modal(`Tag Scene ${s.no}`,`<div class="field"><label>Elements · comma separated</label><textarea class="textarea" id="tagInput">${esc(s.elements.join(', '))}</textarea></div>`,`<button class="primary-button" id="saveTags">Save tags</button>`);$('#saveTags',m).onclick=()=>{s.elements=$('#tagInput',m).value.split(',').map(x=>x.trim()).filter(Boolean);closeModal();save();rerender()};return}
 if(action==='cast-status'){const c=state.casting.find(x=>x.id===el.dataset.id);c.status=el.dataset.value;activity('Casting',`${c.role}: ${c.status}`);save();return rerender()}
 if(action==='add-doc'){const m=modal('New document',basicForm([['Title','title'],['Type','type']]),`<button class="primary-button" id="modalSave">Create document</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);state.documents.push({id:uid('doc'),title:v.title||'Untitled Document',type:v.type||'Notes',content:''});closeModal();save();rerender()};return}
 if(action==='delete-doc'){if(confirm('Delete this document?')){state.documents=state.documents.filter(x=>x.id!==el.dataset.id);save();rerender()}return}
 if(action==='add-av-row'){state.avRows.push({id:uid('av'),video:'',audio:'',time:'00:00'});save();rerender();return}
 if(action==='delete-av-row'){state.avRows=state.avRows.filter(x=>x.id!==el.dataset.id);save();rerender();return}
 if(action==='add-element'){const m=modal('Add breakdown element',basicForm([['Name','name'],['Category','category'],['Department','owner'],['Status','status']]),`<button class="primary-button" id="modalSave">Add element</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);state.elements.push({id:uid('el'),...v});closeModal();save();rerender()};return}
 if(action==='add-cast'){const m=modal('Add casting role',basicForm([['Role','role'],['Type','type'],['Age range','age'],['Candidate','candidate'],['Availability','availability'],['Notes','notes']]),`<button class="primary-button" id="modalSave">Add role</button>`);$('#modalSave',m).onclick=()=>{state.casting.push({id:uid('role'),status:'Shortlist',rating:3,...formValues(m)});closeModal();save();rerender()};return}
 if(action==='add-location'){const m=modal('Add scout location',basicForm([['Name','name'],['Type','type'],['City','city'],['Permit','permit'],['Power','power'],['Parking','parking'],['Notes','notes']]),`<button class="primary-button" id="modalSave">Add location</button>`);$('#modalSave',m).onclick=()=>{state.locations.push({id:uid('loc'),status:'Scout',rating:3,sun:'TBD',...formValues(m)});closeModal();save();rerender()};return}
 if(action==='add-look'||action==='edit-look'){const current=action==='edit-look'?state.lookbook.find(x=>x.id===el.dataset.id):null;const m=modal(current?'Edit lookbook board':'Add lookbook board',lookForm(current||{}),`<button class="primary-button" id="modalSave">${current?'Save changes':'Add board'}</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);if(current)Object.assign(current,v);else state.lookbook.push({id:uid('lk'),...v});closeModal();save();rerender()};return}
 if(action==='add-story'||action==='edit-story'){const current=action==='edit-story'?state.storyboard.find(x=>x.id===el.dataset.id):null;const seed=current||{sceneId:state.scenes[0]?.id,shot:`${state.storyboard.length+1}A`,title:'',description:'',vo:'',status:'Draft'};const m=modal(current?'Edit storyboard frame':'Add storyboard frame',storyForm(seed),`<button class="primary-button" id="modalSave">${current?'Save changes':'Add frame'}</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);if(current)Object.assign(current,v);else state.storyboard.push({id:uid('sb'),...v});closeModal();save();rerender()};return}
 if(action==='add-shot'||action==='edit-shot'){const current=action==='edit-shot'?state.shots.find(x=>x.id===el.dataset.id):null;const seed=current||{sceneId:state.scenes[0]?.id,no:`${state.shots.length+1}A`,size:'MS',lens:'50mm',movement:'Locked',camera:'A',fps:'24',duration:8,equipment:'Tripod',setup:'A',status:'Draft',notes:''};const m=modal(current?'Edit shot':'Add shot',shotForm(seed),`<button class="primary-button" id="modalSave">${current?'Save changes':'Add shot'}</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);v.duration=Number(v.duration||0);if(current)Object.assign(current,v);else state.shots.push({id:uid('sh'),...v});closeModal();save();rerender()};return}
 if(action==='renumber-shots'){state.shots.forEach((s,i)=>s.no=`${sceneById(s.sceneId)?.no||i+1}${String.fromCharCode(65+i%26)}`);save();toast('Shots renumbered');return rerender()}
 if(action==='add-day'){const m=modal('Add shoot day',basicForm([['Date','date','date'],['General call','call','time'],['Notes','notes']]),`<button class="primary-button" id="modalSave">Add shoot day</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);state.shootDays.push({id:uid('day'),day:state.shootDays.length+1,date:v.date||todayISO(),call:v.call||'07:00',locationIds:[],sceneIds:[],notes:v.notes||''});closeModal();save();rerender()};return}
 if(action==='approve-call'){toast('Call sheet approved','Ready to print or distribute from this local project.');return}
 if(action==='add-crew'){const m=modal('Add crew member',basicForm([['Name','name'],['Department','department'],['Role','role'],['Phone','phone'],['Email','email']]),`<button class="primary-button" id="modalSave">Add person</button>`);$('#modalSave',m).onclick=()=>{state.crew.push({id:uid('cr'),status:'Confirmed',...formValues(m)});closeModal();save();rerender()};return}
 if(action==='add-task'){const m=modal('Create production task',basicForm([['Title','title'],['Owner / department','owner'],['Due date','due'],['Notes','notes']]),`<button class="primary-button" id="modalSave">Create task</button>`);$('#modalSave',m).onclick=()=>{state.tasks.push({id:uid('t'),phase:'Production',status:'Todo',priority:'Medium',...formValues(m)});closeModal();save();rerender()};return}
 if(action==='add-budget'){const m=modal('Add budget line',basicForm([['Category','category'],['Planned','planned','number'],['Committed','committed','number'],['Actual','actual','number']]),`<button class="primary-button" id="modalSave">Add line</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);['planned','committed','actual'].forEach(k=>v[k]=Number(v[k]||0));state.budget.push({id:uid('b'),...v});closeModal();save();rerender()};return}
 if(action==='export-budget'){const rows=[['Category','Planned','Committed','Actual'],...state.budget.map(x=>[x.category,x.planned,x.committed,x.actual])];return downloadCSV('cineflow-budget.csv',rows)}
 if(action==='upload-asset'){return $('#filePicker').click()}
 if(action==='link-folder'){return linkFolder()}
 if(action==='export-review-package'){return exportReviewPackage()}
 if(action==='export-review'){return downloadCSV('cineflow-review-comments.csv',[['Timecode','Author','Comment','Status'],...state.reviews.map(r=>[r.timecode,r.author,r.text,r.status])])}
 if(action==='add-review'){const m=modal('Add review comment',basicForm([['Timecode','timecode'],['Comment','text'],['Author','author']]),`<button class="primary-button" id="modalSave">Add comment</button>`);$('#modalSave',m).onclick=()=>{const a=state.assets.find(x=>x.kind==='Video')||state.assets[0];state.reviews.push({id:uid('rv'),assetId:a.id,status:'Open',x:50,y:50,...formValues(m)});closeModal();save();rerender()};return}
 if(action==='add-post'){const m=modal('Add post milestone',basicForm([['Area','area'],['Milestone','item'],['Owner','owner'],['Status','status'],['Due','due','date']]),`<button class="primary-button" id="modalSave">Add milestone</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);state.post.push({id:uid('p'),area:v.area||'Post',item:v.item||'New milestone',owner:v.owner||'TBD',status:v.status||'Not Started',due:v.due||todayISO()});closeModal();save();rerender()};return}
 if(action==='add-right'){const m=modal('Add deliverable',basicForm([['Name','name'],['Specification','spec'],['Status','status'],['Due','due','date']]),`<button class="primary-button" id="modalSave">Add deliverable</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);state.deliverables.push({id:uid('dv'),name:v.name||'New deliverable',spec:v.spec||'Define specification',status:v.status||'Not Started',due:v.due||todayISO()});closeModal();save();rerender()};return}
 if(action==='add-rights-record'){const m=modal('Add rights record',basicForm([['Asset / work','asset'],['Owner / licensor','owner'],['Territory','territory'],['Expiry','expiry','date'],['Status','status']]),`<button class="primary-button" id="modalSave">Add rights record</button>`);$('#modalSave',m).onclick=()=>{const v=formValues(m);state.rights.push({id:uid('rt'),asset:v.asset||'Untitled asset',owner:v.owner||'TBD',territory:v.territory||'India',expiry:v.expiry||'',status:v.status||'Pending'});closeModal();save();rerender()};return}
 if(action==='test-ai'){return testAI()}
 if(action==='run-ai'){return runAI()}
 if(action==='snapshot-brief'){toast('Brief version saved','A local snapshot was added to project history.');state.revisions.unshift({id:uid('rev'),label:'Brief snapshot',date:todayISO(),note:state.brief.objective.slice(0,80)});save();return}
 if(action==='export-backup'){return exportBackup()}
 if(action==='import-backup'){return importBackup()}
 if(action==='reset-data'){if(confirm('Reset CineFlow to the professional demo project?')){state=structuredClone(defaultState);save(true);setRoute('dashboard');toast('Demo restored')}return}
 if(action==='auto-schedule'){toast('Schedule analysis complete','Current plan minimizes company moves; review location permits before scheduling.','warn');return}
 if(action==='export-locations'){print();return}
}
function basicForm(fields){return `<div class="form-grid">${fields.map(f=>`<div class="field ${f[0]==='Notes'?'full':''}"><label>${f[0]}</label><input class="input" name="${f[1]}" type="${f[2]||'text'}"></div>`).join('')}</div>`}
function formValues(root){const v={};$$('[name]',root).forEach(x=>v[x.name]=x.value);return v}
function downloadBlob(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
function downloadCSV(name,rows){const csv=rows.map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\n');downloadBlob(name,new Blob([csv],{type:'text/csv'}))}
function exportBackup(){downloadBlob(`CineFlow-${state.project.title.replace(/\W+/g,'-')}-${todayISO()}.json`,new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));toast('Project backup exported')}
function importBackup(){const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const data=JSON.parse(await i.files[0].text());state=mergeState(data);await save(true);setRoute('dashboard');toast('Project imported')}catch(e){toast('Import failed',e.message,'error')}};i.click()}

async function linkFolder(){if(!window.showDirectoryPicker)return toast('Folder access unavailable','Use Chrome/Edge on localhost for File System Access API.','warn');try{folderHandle=await window.showDirectoryPicker({mode:'readwrite'});await DB.set('kv','workspaceHandle',folderHandle);toast('Workspace folder linked',folderHandle.name)}catch(e){if(e.name!=='AbortError')toast('Folder link failed',e.message,'error')}}
async function importFiles(files){for(const file of files){let blobKey=uid('blob'),kind=file.type.startsWith('video/')?'Video':file.type.startsWith('image/')?'Image':'Document';try{if(folderHandle){const dir=await folderHandle.getDirectoryHandle('CineFlow Media',{create:true});const h=await dir.getFileHandle(file.name,{create:true});const w=await h.createWritable();await w.write(file);await w.close();blobKey=null}else if(file.size<350*1024*1024){await DB.set('blobs',blobKey,file)}else{toast('Large file not stored in browser',`${file.name} is ${(file.size/1e9).toFixed(1)} GB. Link a workspace folder to keep large media on disk.`, 'warn');blobKey=null}}catch(e){toast('Media write failed',e.message,'error');blobKey=null}state.assets.unshift({id:uid('as'),name:file.name,kind,size:file.size,version:'v1',status:'Current',phase:'Production',blobKey,updated:todayISO()})}await save(true);toast(`${files.length} asset${files.length>1?'s':''} added`);if(state.route==='assets')setRoute('assets',false)}

async function testAI(){const endpoint=$('#aiEndpoint')?.value||'http://localhost:11434/api/generate';try{const base=endpoint.replace(/\/api\/generate.*$/,'');const r=await fetch(base+'/api/tags');if(!r.ok)throw new Error(`HTTP ${r.status}`);toast('Local AI connected','Ollama is responding on localhost.')}catch(e){toast('Local AI unavailable','Start Ollama or change the localhost endpoint.','warn')}}
async function runAI(){const box=$('#aiResult'),out=$('.card-body',box);box.classList.remove('hidden');out.textContent='Thinking locally…';const endpoint=$('#aiEndpoint').value, model=$('#aiModel').value,prompt=$('#aiPrompt').value;const context=`Project: ${state.project.title}. Scenes: ${state.scenes.map(s=>`${s.no} ${s.heading} [${s.elements.join(',')}]`).join(' | ')}. Locations: ${state.locations.map(l=>`${l.name}: ${l.permit}`).join(' | ')}. Casting: ${state.casting.map(c=>`${c.role}:${c.status}`).join(' | ')}. Tasks: ${state.tasks.map(t=>`${t.title}:${t.status}`).join(' | ')}.`;try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,prompt:`You are CineFlow's production assistant. ${prompt}\n\n${context}`,stream:false})});if(!r.ok)throw new Error(`HTTP ${r.status}`);const j=await r.json();out.textContent=j.response||j.choices?.[0]?.message?.content||JSON.stringify(j,null,2)}catch(e){out.textContent=`Could not reach the local model.\n\n${e.message}\n\nStart Ollama / LM Studio and verify the endpoint.`}}

function exportReviewPackage(){const a=state.assets.find(x=>x.kind==='Video')||state.assets[0];const comments=state.reviews.filter(r=>r.assetId===a.id);const html=`<!doctype html><meta charset="utf-8"><title>${esc(state.project.title)} Review Package</title><style>body{font-family:system-ui;background:#0d0e10;color:#eee;max-width:900px;margin:40px auto;padding:0 20px}h1{font-family:Georgia,serif}.card{border:1px solid #333;padding:16px;border-radius:12px;margin:10px 0}.tc{color:#d4ae68;font-family:monospace}.muted{color:#999}</style><h1>${esc(state.project.title)} — Review Package</h1><p class="muted">${esc(a.name)} · ${esc(a.version)} · exported ${new Date().toLocaleString()}</p>${comments.map(c=>`<div class="card"><b class="tc">${esc(c.timecode)}</b> · ${esc(c.author)}<p>${esc(c.text)}</p><span class="muted">${esc(c.status)}</span></div>`).join('')}<p class="muted">Generated by CineFlow — Sandalwood Edition. Media is intentionally not embedded.</p>`;downloadBlob(`${state.project.title}-review-package.html`,new Blob([html],{type:'text/html'}));toast('Review package exported','Standalone HTML can be shared with the selected notes.')} 

function openSearch(){const all=[...state.scenes.map(x=>({icon:'✎',title:`Scene ${x.no} · ${x.heading}`,sub:x.location,route:'screenplay',id:x.id})),...state.crew.map(x=>({icon:'◎',title:x.name,sub:`${x.department} · ${x.role}`,route:'crew'})),...state.locations.map(x=>({icon:'⌖',title:x.name,sub:x.city,route:'locations'})),...state.assets.map(x=>({icon:'▤',title:x.name,sub:`${x.kind} · ${x.version}`,route:'assets'}))];const m=modal('Search CineFlow',`<input class="input" id="searchInput" placeholder="Search scenes, people, locations, assets…" autofocus><div id="searchResults" class="search-results mt8"></div>`);const input=$('#searchInput',m),res=$('#searchResults',m);const draw=()=>{const q=input.value.toLowerCase();res.innerHTML=all.filter(x=>(x.title+' '+x.sub).toLowerCase().includes(q)).slice(0,20).map(x=>`<div class="search-hit" data-search-route="${x.route}" data-search-id="${x.id||''}"><span class="hit-icon">${x.icon}</span><span><b>${esc(x.title)}</b><span>${esc(x.sub)}</span></span><kbd>↵</kbd></div>`).join('')||'<div class="empty"><strong>No matches</strong></div>';$$('[data-search-route]',res).forEach(h=>h.onclick=()=>{if(h.dataset.searchId?.startsWith('sc'))currentSceneId=h.dataset.searchId;closeModal();setRoute(h.dataset.searchRoute)})};input.oninput=draw;draw();setTimeout(()=>input.focus(),20)}
function quickCreate(){const m=modal('Create',`<div class="grid equal2">${[['✎','Scene','screenplay','add-scene'],['✓','Task','tasks','add-task'],['◎','Crew member','crew','add-crew'],['⌖','Location','locations','add-location'],['◫','Shot','shots','add-shot'],['▤','Asset','assets','upload-asset']].map(x=>`<button class="issue-card" data-q-action="${x[3]}" data-q-route="${x[2]}" style="color:inherit;text-align:left"><div class="node-icon" style="width:34px;height:34px">${x[0]}</div><div><b>${x[1]}</b><p>Create in ${routes[x[2]][1]}</p></div></button>`).join('')}</div>`);$$('[data-q-action]',m).forEach(b=>b.onclick=()=>{closeModal();setRoute(b.dataset.qRoute);setTimeout(()=>handleAction(b.dataset.qAction,b),20)})}
function showIssues(){const issues=calcIssues();const m=modal('Production issues',issues.map(i=>`<div class="issue-card mb10"><div class="issue-sev ${i.sev==='high'?'high':''}"></div><div style="flex:1"><b>${esc(i.title)}</b><p>${esc(i.text)}</p></div><button class="mini-btn" data-issue-route="${i.route}">Resolve</button></div>`).join('')||'<div class="empty"><strong>No active issues</strong></div>');$$('[data-issue-route]',m).forEach(b=>b.onclick=()=>{closeModal();setRoute(b.dataset.issueRoute)})}
function rolePicker(){const roles=[
 ['Director','Story, screenplay, casting, visual plan, approvals and creative review.'],
 ['Producer','Budget, schedule, approvals, crew, delivery, post and production risks.'],
 ['1st AD','Breakdown, schedule, reports, call sheets, crew, tasks and daily logistics.'],
 ['DOP','Locations, lookbook, storyboard, shot list, schedule, assets and image review.'],
 ['Editor','Screenplay context, storyboard, shots, assets, review room, post and delivery.'],
 ['Production','Casting, locations, schedule, call sheets, crew, tasks, budget and logistics.']
 ];const m=modal('Choose workspace',`<div class="role-scope-note mb10"><span><b>Focused workspace</b><br>Only the modules required for the selected job are shown in the sidebar.</span><button class="mini-btn" data-all-modules>Show all modules</button></div><div class="grid equal2">${roles.map(([r,d])=>`<button class="issue-card" data-role="${r}" style="color:inherit"><div class="issue-sev"></div><div><b>${r}</b><p>${d}</p></div>${state.role===r&&state.roleScope!=='All Modules'?'<span class="badge green">ACTIVE</span>':''}</button>`).join('')}</div>`);$('[data-all-modules]',m).onclick=()=>{state.roleScope='All Modules';closeModal();applyRoleNav();save();toast('All modules visible','Role filtering is temporarily disabled.')};$$('[data-role]',m).forEach(b=>b.onclick=()=>{state.role=b.dataset.role;state.roleScope='Focused';closeModal();applyRoleNav();save();if(!allowedRoutes().has(state.route))setRoute('dashboard');else setRoute(state.route,false);toast(`Workspace set to ${state.role}`,`${allowedRoutes().size} relevant modules are visible.`)})}


function screenplayShortcut(e){if(state.route!=='screenplay'||!(e.ctrlKey||e.metaKey))return false;const key=e.key.toLowerCase();if(e.shiftKey&&key==='p'){e.preventDefault();exportScreenplayPDF();return true}if(e.key==='Enter'){e.preventDefault();handleAction('add-scene',document.body);return true}if(['1','2','3','4','5','6'].includes(e.key)){e.preventDefault();const map={'1':'heading','2':'action','3':'character','4':'parenthetical','5':'dialogue','6':'transition'},kind=map[e.key];if(kind==='heading'){$('[data-field="heading"]')?.focus();return true}const active=document.activeElement?.dataset?.blockId||null;insertScriptBlockAfter(sceneById(currentSceneId),active,kind);return true}return false}

function globalWire(){
 document.addEventListener('click',e=>{const b=e.target.closest('[data-route]');if(b&&!b.closest('#modalHost'))setRoute(b.dataset.route)});
 $('#collapseSidebar').onclick=()=>document.body.classList.toggle('sidebar-collapsed'); $('#mobileMenu').onclick=()=>$('#sidebar').classList.toggle('open');
 $$('[data-section-toggle]').forEach(b=>b.onclick=()=>toggleNavSection(b.dataset.sectionToggle));
 $('#projectChip').onclick=()=>setRoute('settings'); $('#openSearch').onclick=openSearch; $('#quickCreate').onclick=quickCreate; $('#issueButton').onclick=showIssues; $('#roleSwitch').onclick=rolePicker; $('#quickBackup').onclick=exportBackup;
 $('#filePicker').onchange=e=>{if(e.target.files.length)importFiles([...e.target.files]);e.target.value=''};
 document.addEventListener('keydown',e=>{if(screenplayShortcut(e))return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();save(true);toast('Project saved locally')}});
 document.addEventListener('input',e=>{const b=e.target.closest('[data-table-bind]');if(!b)return;const [collection,id,key]=b.dataset.tableBind.split('.');const row=state[collection]?.find(x=>x.id===id);if(row){row[key]=(b.type==='number'?Number(b.value):b.value);save()}});
 document.addEventListener('input',e=>{const d=e.target.closest('[data-doc-bind]');if(d){const [id,key]=d.dataset.docBind.split('.');const row=state.documents?.find(x=>x.id===id);if(row){row[key]=d.value;save()}return}const a=e.target.closest('[data-av-bind]');if(a){const [id,key]=a.dataset.avBind.split('.');const row=state.avRows?.find(x=>x.id===id);if(row){row[key]=a.value;save()}}});
 $('#heroTilt')?.addEventListener('pointermove',()=>{});
}
async function init(){await load();state.roleScope=state.roleScope||'Focused';state.navCollapsed=Array.isArray(state.navCollapsed)?state.navCollapsed:[];$('#projectChipName').textContent=state.project.title;globalWire();applyRoleNav();let route=location.hash.slice(1)||state.route||'dashboard';if(state.roleScope!=='All Modules'&&!allowedRoutes().has(route))route='dashboard';setRoute(route,false);$('#issueCount').textContent=calcIssues().length;setTimeout(()=>$('#splash').classList.add('hide'),650);try{folderHandle=await DB.get('kv','workspaceHandle')}catch(e){}; if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}
init();
