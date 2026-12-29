{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MODS = [...(window.S1 || []), ...(window.S2 || [])];
const KEY = 'isa95-train-v1';
let st = {done:{}, score:{}};
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) st = Object.assign(st, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const main = $('#main'), nav = $('#nav');
let cur = null;
let ro = null;
const SECS = [[1, 'Core concepts'], [2, 'Data models in practice']];

/* ---------- model map ---------- */
const MAP = [
  ['1', 'Hierarchy models', 'Functional hierarchy (Levels 0–4); role-based equipment hierarchy', [['Functional hierarchy','levels'],['Equipment hierarchy','equip']]],
  ['1', 'Functional model', 'Functional enterprise-control model: 12 functions, data flows, the enterprise/control boundary', [['Enterprise-control model','fem']]],
  ['1', 'Information model', 'Categories of information: Product Definition, Production Capability, Production Schedule, Production Performance, and the resource information behind them', [['Categories of information','info']]],
  ['2', 'Common resource models', 'Personnel; Role-based Equipment; Physical Asset (with Equipment Asset Mapping); Material', [['Object model map','objmap'],['Resource pattern','respat'],['Personnel','personnel'],['Equipment','equipment'],['Physical asset','asset'],['Material','material']]],
  ['2', 'Process model', 'Process Segment, segment specifications, parameters and dependencies', [['Process segment','segment']]],
  ['2', 'Operations models', 'Operations Definition (Operations Segment, Material Bill); Operations Capability (Process Segment Capability); Operations Schedule (Request, Segment Requirement); Operations Performance (Response, Segment Response)', [['Definition','opdef'],['Capability','opcap'],['Schedule','opsched'],['Performance','opperf'],['Four operations types','optypes']]],
  ['2', 'Supporting models', 'Hierarchy Scope; Spatial Definition; Operations Event and Event Definition; properties, test specifications and results', [['Supporting models','support']]],
  ['3', 'Activity models (MOM)', 'Generic activity model (8 activities); Production, Maintenance, Quality and Inventory operations; supporting activities', [['Generic activity model','activity'],['Four MOM categories','mom']]],
  ['4', 'MOM work models', 'Work Definition (Work Master, Work Directive, Workflow Specification); Work Schedule (Work Request, Job Order, Job List); Work Performance (Work Response, Job Response); Work Capability; Work Alert; Resource Relationship Network', [['Work definition','workdef'],['Work schedule','worksched'],['Work performance','workperf']]],
  ['5', 'Transaction model', 'Verbs and nouns; pull (GET/SHOW), push (PROCESS/ACKNOWLEDGE, CHANGE/RESPOND, CANCEL), publish (SYNC/CONFIRM)', [['Transactions and B2MML','b2mml']]],
  ['6–8', 'Infrastructure models', 'Part 6 Messaging Service Model, Part 7 Alias Service Model, Part 8 Information Exchange Profiles', [['Why ISA-95','why'],['Transactions and B2MML','b2mml']]],
  ['Related', 'Implementations', 'B2MML, OPC UA for ISA-95 (OPC 10030, 10031-4), Unified Namespace over MQTT, a medallion data platform with ISA-95 silver tables', [['End-to-end flow','e2e'],['Modern implementations','modern'],['Capstone','capstone'],['Data platform case study','platform']]]
];

/* ---------- sidebar ---------- */
function side() {
  let h = `<a class="nl" href="#home" data-id="home"><span class=dot style="opacity:0"></span>Start here</a><a class="nl" href="#map" data-id="map"><span class=dot style="opacity:0"></span>Model map</a>`;
  for (const [s, name] of SECS) {
    const ms = MODS.filter(m => m.sec === s);
    const d = ms.filter(m => st.done[m.id]).length;
    h += `<div class=sec><div class=sech><span>Section ${s}: ${name}</span><span>${d}/${ms.length}</span></div><div class=bar><i style="width:${ms.length ? d / ms.length * 100 : 0}%"></i></div>`;
    let g = '';
    for (const m of ms) {
      if (m.group !== g) { g = m.group; h += `<div class=grp>${g}</div>`; }
      h += `<a class="nl${st.done[m.id] ? ' done' : ''}" href="#${m.id}" data-id="${m.id}"><span class=dot></span><span>${m.title}</span></a>`;
    }
    h += '</div>';
  }
  nav.innerHTML = h;
  mark();
}
function mark() {
  const id = location.hash.slice(1) || 'home';
  nav.querySelectorAll('.nl').forEach(a => a.classList.toggle('on', a.dataset.id === id));
}

/* ---------- block renderers ---------- */
const codeHtml = (src, title) => `<div class=code><div class=codeh><span>${title || 'Example'}</span><button data-act=copy>Copy</button></div><pre><code>${esc(src)}</code></pre></div>`;
const stepHtml = (b, i) => { const s = b.items[i]; return `<h3>${s.h}</h3>${s.d || ''}${s.code ? codeHtml(s.code, s.ct) : ''}`; };
const node = n => `<li><span class=tn><span class=chip>${n.l}</span><span>${n.n}</span>${n.e ? `<em>${n.e}</em>` : ''}</span>${n.kids ? `<ul>${n.kids.map(node).join('')}</ul>` : ''}</li>`;

function pyramidSvg(items, sel) {
  const W = 600, h = 62, n = items.length, top = 150;
  let s = `<svg viewBox="0 0 ${W} ${n * h}" role="img" aria-label="Pyramid of levels">`;
  items.forEach((it, i) => {
    const w0 = top + (W - top) * i / n, w1 = top + (W - top) * (i + 1) / n;
    const y0 = i * h, y1 = y0 + h;
    const p = [[(W - w0) / 2, y0], [(W + w0) / 2, y0], [(W + w1) / 2, y1], [(W - w1) / 2, y1]].map(q => q.join(',')).join(' ');
    s += `<g class="${i === sel ? 'on' : ''}"><polygon class="${i === sel ? 'on' : ''}" points="${p}" data-act=py data-i=${i} tabindex=0 role=button aria-label="${esc(it.k)}"></polygon><text x="${W / 2}" y="${y0 + 27}" text-anchor="middle">${it.k}</text><text class=s x="${W / 2}" y="${y0 + 46}" text-anchor="middle">${it.sub || ''}</text></g>`;
  });
  return s + '</svg>';
}

function umlInner(b, bi) {
  return `<div class=uml data-u=${bi} style="grid-template-columns:repeat(${b.cols || 3},minmax(0,1fr))${b.w ? `;min-width:${b.w}px` : ''}"><svg class=ul aria-hidden=true></svg>${b.classes.map(c => `<button class="uc${c.k ? ' ' + c.k : ''}" data-act=uc data-id="${c.id}" style="grid-row:${c.r};grid-column:${c.c}${c.span ? ' / span ' + c.span : ''}"><b>${c.n}</b>${c.a ? `<span>${c.a.join('<br>')}</span>` : ''}</button>`).join('')}</div>`;
}

const R = {
  html: b => b.h,
  cards: b => `<div class=cards>${b.items.map(i => `<div class=card>${i.tag ? `<span class=tag>${i.tag}</span>` : ''}<h3>${i.h}</h3><p>${i.p}</p></div>`).join('')}</div>`,
  chain: b => `<div class=chain>${b.items.map((i, k) => `${k ? '<span class=arr aria-hidden=true>→</span>' : ''}<div class=lk><b>${i.h}</b>${i.p ? `<span>${i.p}</span>` : ''}</div>`).join('')}</div>`,
  explore: b => `<div class=ex><div class=exl>${b.items.map((i, k) => `<button class="exb${k ? '' : ' on'}" data-act=ex data-i=${k} aria-pressed="${!k}"><b>${i.k}</b>${i.sub ? `<span>${i.sub}</span>` : ''}</button>`).join('')}</div><div class=exd aria-live=polite>${b.items[0].d}</div></div>`,
  pyramid: b => `<div class=pyr><div>${pyramidSvg(b.items, 0)}</div><div class=exd aria-live=polite>${b.items[0].d}</div></div>`,
  tree: b => `<div class=tree><ul>${node(b.root)}</ul></div>`,
  table: b => `<div class=scroll><table class="${b.stack ? 'stack' : ''}"><thead><tr>${b.head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  grid: (b, bi) => `<div class=scroll><table class=grid><thead><tr><th></th>${b.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r, ri) => `<tr><th scope=row>${r.h}</th>${r.cells.map((c, ci) => `<td><button data-act=gc data-r=${ri} data-c=${ci}>${c[0]}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class=gd aria-live=polite>${b.hint || 'Select a cell to see an example.'}</div>`,
  uml: (b, bi) => `<div class=scroll>${umlInner(b, bi)}</div><div class=gd aria-live=polite>${b.hint || 'Select a class to see what it holds and how it is used.'}</div>`,
  fem: (b, bi) => `<div class=fem><div class=btns role=group aria-label="Boundary presets">${b.presets.map((p, k) => `<button data-act=fp data-i=${k} class="${k ? '' : 'on'}" aria-pressed="${!k}">${p.k}</button>`).join('')}</div><div class=scroll>${umlInner(b, bi)}</div><p class=note>Filled boxes: inside the manufacturing operations and control domain. Half-filled: the function is split across the boundary. White: business (Level 4) side.</p><div class=flows role=group aria-label="Data flows">${b.links.map((l, k) => `<button data-act=ff data-i=${k}>${l[2]}</button>`).join('')}</div><div class=gd aria-live=polite>${b.presets[0].d}</div></div>`,
  steps: (b, bi) => `<div class=steps data-i=0><div class=stepbar>${b.items.map((s, k) => `<button data-act=st data-i=${k} class="${k ? '' : 'on'}">${s.k}</button>`).join('')}</div><div class=stepbody aria-live=polite>${stepHtml(b, 0)}</div><div class=stepnav><button data-act=stp data-d=-1>Previous step</button><button class=pri data-act=stp data-d=1>Next step</button></div></div>`,
  code: b => codeHtml(b.src, b.ct),
  sort: (b, bi) => `<div class=sort>${b.items.map((it, k) => `<div class=srow><label for="s${bi}_${k}">${it[0]}</label><select id="s${bi}_${k}"><option value="">Choose…</option>${b.buckets.map((o, oi) => `<option value=${oi}>${o}</option>`).join('')}</select><span class=fb></span></div>`).join('')}<div class=sbtn><button class=pri data-act=chk>Check answers</button><button data-act=rst>Reset</button><span class=sres aria-live=polite></span></div></div>`
};

function blockHtml(b, bi) {
  return `<section class=blk data-b=${bi}>${b.title ? `<h2>${b.title}</h2>` : ''}${b.intro ? `<p>${b.intro}</p>` : ''}${R[b.t](b, bi)}${b.after ? `<div class=prose style="margin-top:14px">${b.after}</div>` : ''}${b.note ? `<p class=note style="margin-top:8px">${b.note}</p>` : ''}</section>`;
}

function quizHtml(m) {
  if (!m.quiz) return '';
  const best = st.score[m.id];
  return `<section class=quiz><h2>Check your understanding</h2>${m.quiz.map((q, qi) => `<fieldset class=q><legend>${q.q}</legend>${q.a.map((a, ai) => `<label class=opt><input type=radio name="q${qi}" value=${ai}><span>${a}</span></label>`).join('')}<p class=qx hidden></p></fieldset>`).join('')}<div class=sbtn><button class=pri data-act=quiz>Check answers</button><span class=qres aria-live=polite>${best != null ? `Best score so far: ${best}%` : 'Score 60% or more to complete this module.'}</span></div></section>`;
}

/* ---------- views ---------- */
function show(m) {
  cur = m;
  const i = MODS.indexOf(m), prev = MODS[i - 1], next = MODS[i + 1];
  const secName = SECS.find(s => s[0] === m.sec)[1];
  main.innerHTML = `<header class=mhead><div class="wrap wide"><p class=crumb>Section ${m.sec}: ${secName} · ${m.group} · ${m.part}</p><h1>${m.title}</h1><p class=lead>${m.lead}</p></div></header>
  <div class="wrap wide">${m.blocks.map(blockHtml).join('')}
  ${m.lens ? `<aside class=lens><h2>Architect's lens</h2><ul>${m.lens.map(l => `<li>${l}</li>`).join('')}</ul></aside>` : ''}
  ${quizHtml(m)}
  <nav class=pn aria-label="Module navigation">${prev ? `<a href="#${prev.id}">← ${prev.title}</a>` : '<a href="#home">← Start here</a>'}<button data-act=done>${st.done[m.id] ? 'Completed ✓ (undo)' : 'Mark as complete'}</button>${next ? `<a class=pri href="#${next.id}">${next.title} →</a>` : '<a class=pri href="#map">Model map →</a>'}</nav></div>`;
  m.blocks.forEach((b, bi) => { if (b.t === 'fem') femPreset(main.querySelector(`[data-b="${bi}"]`), b, 0); });
  drawAll();
}

function heroSvg() {
  const L = [['Level 4', 'Business planning & logistics', 'ERP · PLM · SCM · months to days'], ['Level 3', 'Manufacturing operations management', 'MES · LIMS · WMS · CMMS · days to seconds'], ['Level 2', 'Monitoring & supervisory control', 'SCADA · HMI · DCS · minutes to sub-seconds'], ['Level 1', 'Sensing & manipulating', 'PLC · I/O · drives · seconds to milliseconds'], ['Level 0', 'The physical process', 'Equipment, material, energy']];
  const W = 640, h = 74, top = 120, n = L.length;
  let s = `<svg class=hpy viewBox="0 0 ${W} ${n * h + 30}" role="img" aria-label="ISA-95 functional hierarchy, Levels 0 to 4, with the Level 3 and 4 integration boundary marked">`;
  L.forEach((l, i) => {
    const w0 = top + (W - top) * i / n, w1 = top + (W - top) * (i + 1) / n, y0 = i * h, y1 = y0 + h;
    const p = [[(W - w0) / 2, y0], [(W + w0) / 2, y0], [(W + w1) / 2, y1], [(W - w1) / 2, y1]].map(q => q.join(',')).join(' ');
    s += `<polygon class="${i === 1 ? 'l3' : ''}" points="${p}"></polygon><text x="${W / 2}" y="${y0 + 26}" text-anchor="middle">${l[0]}: ${l[1]}</text><text class=s x="${W / 2}" y="${y0 + 46}" text-anchor="middle"${i === 1 ? ' style="fill:#fff"' : ''}>${l[2]}</text>`;
  });
  s += `<line x1="0" y1="${h}" x2="${W}" y2="${h}"></line><text class=s x="${W}" y="${h - 6}" text-anchor="end">ISA-95 interface</text>`;
  s += `<text class=s x="${W / 2}" y="${n * h + 22}" text-anchor="middle">ISA-95 defines Levels 3 and 4 and the boundary between them</text>`;
  return s + '</svg>';
}

function home() {
  cur = null;
  const first = MODS.find(m => !st.done[m.id]) || MODS[0];
  const secCard = (s, name) => {
    const ms = MODS.filter(m => m.sec === s), d = ms.filter(m => st.done[m.id]).length;
    let g = '', list = '';
    for (const m of ms) {
      if (m.group !== g) { g = m.group; list += `<li style="border:0"><p class=g>${g}</p></li>`; }
      list += `<li><a href="#${m.id}" class="${st.done[m.id] ? 'done' : ''}"><span class=dot></span><span>${m.title}</span></a></li>`;
    }
    return `<div class=scard><h2>Section ${s}: ${name}</h2><p class=note style="font-size:14px">${s === 1 ? 'What each ISA-95 model is for and how they fit together: hierarchy, functional, information and activity models.' : 'The Part 2 and Part 4 object models attribute by attribute, then how they travel: B2MML, OPC UA and a Unified Namespace.'}</p><div class=pbar><i style="width:${d / ms.length * 100}%"></i></div><p class=note>${d} of ${ms.length} modules complete</p><ol>${list}</ol></div>`;
  };
  main.innerHTML = `<section class=hero><div class="wrap wide"><div><h1>ISA-95 for solution architects</h1><p>Learn the models behind every ERP-to-shop-floor integration: where the boundary sits, what information crosses it, how Level 3 work is organised, and the exact objects that carry it.</p><p style="font-size:16px">Each module has a working diagram, an architect's view of the decisions involved, and a short quiz. Your progress is kept in this browser.</p><div class=cta><a class=pri href="#${first.id}">${Object.keys(st.done).length ? 'Continue: ' + first.title : 'Start the course'}</a><a class=sec2 href="#map">See the model map</a></div></div><div>${heroSvg()}</div></div></section>
  <div class="wrap wide"><div class=secs>${secCard(1, 'Core concepts')}${secCard(2, 'Data models in practice')}</div>
  <section class=blk><h2>How the parts of the standard build on each other</h2>${R.chain({items: [{h: 'Part 1', p: 'What and where: functions, the boundary, information categories'}, {h: 'Part 3', p: 'How Level 3 work is organised: activities'}, {h: 'Parts 2 and 4', p: 'Exactly what data is exchanged: objects and attributes'}, {h: 'Part 5', p: 'How it is exchanged: transactions'}]})}</section>
  <p class=note>The running example throughout, Riverbend Beverages, is a fictional bottling company. Sample payloads are simplified illustrations, not the normative schemas.</p></div>`;
}

function mapView() {
  cur = null;
  main.innerHTML = `<header class=mhead><div class="wrap wide"><p class=crumb>Reference</p><h1>The ISA-95 model map</h1><p class=lead>Every model in the standard, which part defines it, and the module that teaches it. Part 1 says what and where, Part 3 says how Level 3 work is organised, Parts 2 and 4 say exactly what data is exchanged, and Part 5 says how.</p></div></header>
  <div class="wrap wide"><div class=scroll><table class="stack mapt"><thead><tr><th>Part</th><th>Model family</th><th>Models</th><th>Modules</th></tr></thead><tbody>${MAP.map(r => `<tr><td><b>${r[0]}</b></td><td><b>${r[1]}</b></td><td>${r[2]}</td><td>${r[3].map(x => `<a href="#${x[1]}">${x[0]}</a>`).join('<br>')}</td></tr>`).join('')}</tbody></table></div>
  <section class=blk style="margin-top:34px"><h2>The parts of IEC 62264 / ANSI/ISA-95</h2>${R.table({stack: true, head: ['Part', 'Title', 'What an architect uses it for'], rows: [
    ['1', 'Models and terminology', 'Scope the integration: levels, equipment hierarchy, functions, data flows, information categories'],
    ['2', 'Objects and attributes for enterprise-control system integration', 'Canonical data model for resources, process segments and the four operations models'],
    ['3', 'Activity models of manufacturing operations management', 'Capability map of Level 3: what MOM systems must do, across production, maintenance, quality and inventory'],
    ['4', 'Objects and attributes for manufacturing operations management integration', 'Data model inside Level 3: work masters, job orders, job responses, work alerts'],
    ['5', 'Business-to-manufacturing transactions', 'Message patterns: verbs, nouns, acknowledgements'],
    ['6', 'Messaging service model', 'A vendor-neutral messaging interface for exchanging those transactions'],
    ['7', 'Alias service model', 'Mapping the same object\'s identifiers across systems'],
    ['8', 'Information exchange profiles', 'Agreeing which subset of objects and attributes a given exchange uses']
  ]})}</section></div>`;
}

function route() {
  const id = location.hash.slice(1) || 'home';
  if (ro) { ro.disconnect(); ro = null; }
  if (id === 'home') home();
  else if (id === 'map') mapView();
  else { const m = MODS.find(x => x.id === id); m ? show(m) : home(); }
  mark();
  document.body.classList.remove('navopen');
  $('#menu').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
}

/* ---------- UML line drawing ---------- */
function drawUml(el) {
  const bi = +el.dataset.u, b = cur && cur.blocks[bi];
  if (!b) return;
  const svg = el.querySelector('svg.ul');
  const base = el.getBoundingClientRect();
  const box = id => { const n = el.querySelector(`.uc[data-id="${id}"]`); if (!n) return null; const r = n.getBoundingClientRect(); return {l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top}; };
  const sel = el.dataset.sel || '';
  const selLink = el.dataset.link;
  let s = `<defs><marker id="ah${bi}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mut)"></path></marker><marker id="ao${bi}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--acc)"></path></marker></defs>`;
  b.links.forEach((l, k) => {
    if (b.t === 'fem' && String(k) !== selLink) return;
    const A = box(l[0]), B = box(l[1]);
    if (!A || !B) return;
    let x1, y1, x2, y2;
    if (A.b <= B.t) { x1 = (A.l + A.r) / 2; y1 = A.b; x2 = (B.l + B.r) / 2; y2 = B.t; }
    else if (B.b <= A.t) { x1 = (A.l + A.r) / 2; y1 = A.t; x2 = (B.l + B.r) / 2; y2 = B.b; }
    else if (A.r <= B.l) { x1 = A.r; y1 = (A.t + Math.min(A.b, A.t + 60)) / 2; x2 = B.l; y2 = (B.t + Math.min(B.b, B.t + 60)) / 2; }
    else { x1 = A.l; y1 = (A.t + Math.min(A.b, A.t + 60)) / 2; x2 = B.r; y2 = (B.t + Math.min(B.b, B.t + 60)) / 2; }
    const on = b.t === 'fem' || (sel && (l[0] === sel || l[1] === sel));
    const lbl = b.t === 'fem' ? '' : (l[2] || '');
    s += `<line class="${on ? 'on' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${on ? 'ao' : 'ah'}${bi})"></line>`;
    if (lbl) s += `<text class="${on ? 'on' : ''}" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 4}" text-anchor="middle">${lbl}</text>`;
  });
  svg.innerHTML = s;
}
function drawAll() {
  const els = [...main.querySelectorAll('.uml')];
  if (!els.length) return;
  els.forEach(drawUml);
  if (window.ResizeObserver) { ro = new ResizeObserver(() => els.forEach(drawUml)); els.forEach(e => ro.observe(e)); }
}

/* ---------- interactions ---------- */
function femPreset(sec, b, k) {
  const p = b.presets[k];
  sec.querySelectorAll('.uc').forEach(n => { const id = n.dataset.id; n.classList.toggle('in', p.inside.includes(id)); n.classList.toggle('part', p.part.includes(id)); });
  sec.querySelectorAll('[data-act=fp]').forEach((x, i) => { x.classList.toggle('on', i === k); x.setAttribute('aria-pressed', i === k); });
  sec.querySelector('.gd').innerHTML = p.d;
}

main.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const a = t.dataset.act;
  const sec = t.closest('[data-b]');
  const b = sec && cur ? cur.blocks[+sec.dataset.b] : null;
  if (a === 'ex') {
    const i = +t.dataset.i;
    sec.querySelectorAll('.exb').forEach((x, k) => { x.classList.toggle('on', k === i); x.setAttribute('aria-pressed', k === i); });
    sec.querySelector('.exd').innerHTML = b.items[i].d;
  } else if (a === 'py') {
    const i = +t.dataset.i;
    sec.querySelector('.pyr>div').innerHTML = pyramidSvg(b.items, i);
    sec.querySelector('.exd').innerHTML = b.items[i].d;
  } else if (a === 'gc') {
    const r = +t.dataset.r, c = +t.dataset.c, cell = b.rows[r].cells[c];
    sec.querySelectorAll('.grid td button').forEach(x => x.classList.remove('on'));
    t.classList.add('on');
    sec.querySelector('.gd').innerHTML = `<h3>${b.rows[r].h} · ${b.cols[c]}</h3><p>${cell[1]}</p>`;
  } else if (a === 'uc') {
    const el = t.closest('.uml'), id = t.dataset.id;
    if (b.t === 'fem') {
      const f = b.classes.find(c => c.id === id);
      el.querySelectorAll('.uc').forEach(n => n.classList.toggle('on', n === t));
      sec.querySelector('.gd').innerHTML = `<h3>${f.n}</h3><p>${f.d}</p>`;
      return;
    }
    el.dataset.sel = el.dataset.sel === id ? '' : id;
    el.querySelectorAll('.uc').forEach(n => n.classList.toggle('on', n.dataset.id === el.dataset.sel));
    drawUml(el);
    const c = b.classes.find(x => x.id === id);
    sec.querySelector('.gd').innerHTML = el.dataset.sel ? `<h3>${c.n}</h3>${c.d}` : (b.hint || 'Select a class to see what it holds and how it is used.');
  } else if (a === 'fp') {
    femPreset(sec, b, +t.dataset.i);
  } else if (a === 'ff') {
    const k = +t.dataset.i, l = b.links[k], el = sec.querySelector('.uml');
    el.dataset.link = k;
    el.querySelectorAll('.uc').forEach(n => n.classList.toggle('on', n.dataset.id === l[0] || n.dataset.id === l[1]));
    sec.querySelectorAll('[data-act=ff]').forEach((x, i) => x.classList.toggle('on', i === k));
    drawUml(el);
    const nm = id => b.classes.find(c => c.id === id).n;
    sec.querySelector('.gd').innerHTML = `<h3>${l[2]}</h3><p class=note>${nm(l[0])} → ${nm(l[1])}</p><p>${l[3]}</p>`;
  } else if (a === 'st' || a === 'stp') {
    const box = t.closest('.steps');
    let i = +box.dataset.i;
    i = a === 'st' ? +t.dataset.i : Math.max(0, Math.min(b.items.length - 1, i + +t.dataset.d));
    box.dataset.i = i;
    box.querySelectorAll('.stepbar button').forEach((x, k) => { if (x.classList.contains('on')) x.classList.add('seen'); x.classList.toggle('on', k === i); });
    box.querySelector('.stepbody').innerHTML = stepHtml(b, i);
    const cb = box.querySelector('.stepbar .on'); if (cb) cb.scrollIntoView({block: 'nearest', inline: 'nearest'});
  } else if (a === 'copy') {
    const txt = t.closest('.code').querySelector('pre').textContent;
    const done = m => { t.textContent = m; setTimeout(() => { t.textContent = 'Copy'; }, 1600); };
    try { navigator.clipboard.writeText(txt).then(() => done('Copied'), () => done('Copy blocked')); } catch (err) { done('Copy blocked'); }
  } else if (a === 'chk') {
    let ok = 0;
    sec.querySelectorAll('.srow').forEach((row, k) => {
      const v = row.querySelector('select').value, it = b.items[k], fb = row.querySelector('.fb');
      const right = v !== '' && +v === it[1];
      if (right) ok++;
      row.classList.toggle('ok', right); row.classList.toggle('bad', !right);
      fb.className = 'fb ' + (right ? 'ok' : 'bad');
      fb.innerHTML = (right ? 'Correct. ' : `Answer: <b>${b.buckets[it[1]]}</b>. `) + (it[2] || '');
    });
    sec.querySelector('.sres').textContent = `${ok} of ${b.items.length} correct`;
  } else if (a === 'rst') {
    sec.querySelectorAll('.srow').forEach(row => { row.className = 'srow'; row.querySelector('select').value = ''; const fb = row.querySelector('.fb'); fb.className = 'fb'; fb.innerHTML = ''; });
    sec.querySelector('.sres').textContent = '';
  } else if (a === 'quiz') {
    const qs = [...main.querySelectorAll('.q')];
    let ok = 0;
    qs.forEach((f, qi) => {
      const q = cur.quiz[qi], v = f.querySelector('input:checked'), right = v && +v.value === q.c;
      if (right) ok++;
      f.classList.toggle('ok', !!right); f.classList.toggle('bad', !right);
      const x = f.querySelector('.qx'); x.hidden = false;
      x.innerHTML = `<b class="${right ? 'ok' : 'bad'}">${right ? 'Correct.' : 'Not quite. Answer: ' + q.a[q.c] + '.'}</b> ${q.x}`;
    });
    const pct = Math.round(ok / qs.length * 100);
    st.score[cur.id] = Math.max(st.score[cur.id] || 0, pct);
    if (pct >= 60) st.done[cur.id] = true;
    save(); side();
    t.closest('.sbtn').querySelector('.qres').textContent = `You scored ${pct}% (${ok} of ${qs.length}).${pct >= 60 ? ' Module complete.' : ' Review the explanations and try again.'}`;
    const db = main.querySelector('[data-act=done]'); if (db) db.textContent = st.done[cur.id] ? 'Completed ✓ (undo)' : 'Mark as complete';
  } else if (a === 'done') {
    if (st.done[cur.id]) delete st.done[cur.id]; else st.done[cur.id] = true;
    save(); side();
    t.textContent = st.done[cur.id] ? 'Completed ✓ (undo)' : 'Mark as complete';
  }
});
main.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('polygon[data-act]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', {bubbles: true})); }
});
$('#menu').addEventListener('click', () => {
  const o = document.body.classList.toggle('navopen');
  $('#menu').setAttribute('aria-expanded', o);
});
window.addEventListener('hashchange', route);
side();
route();
}
