'use strict';
let B, M, EV;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const L = 1e5, CR = 1e7;
const r0 = x => Math.round(x).toLocaleString('en-IN');
const lakh = (x, d = 1) => (x < 0 ? '−' : '') + '₹' + (Math.abs(x) / L).toFixed(d) + '\u00a0L';
const crore = (x, d = 1) => '₹' + (x / CR).toFixed(d) + '\u00a0cr';
const rs = (x, d = 0) => (x < 0 ? '−' : '') + '₹' + Math.abs(x).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
const src = ids => `<button class="src" data-ids="${ids}">source</button>`;
const srcn = (txt, ids) => `<button class="src nm" data-ids="${ids}" title="Show sources">${txt}</button>`;
const SC = ['Conservative', 'Base', 'Aggressive'];
const SCOL = { Conservative: '#B26A00', Base: 'var(--go)', Aggressive: '#3B6FD8' };
const TABS = [['market', 'The opportunity'], ['summary', 'Our answer'], ['win', 'Who we sell to'], ['capture', 'Why they switch'], ['revenue', 'Financial model'], ['costs', 'Costs and cash'], ['scenarios', 'Scenarios'], ['evidence', 'Evidence']];

function seg(el, opts, cur, fn) {
  el.innerHTML = opts.map(o => `<button data-v="${o[0]}" class="${o[0] === cur ? 'on' : ''}">${o[1]}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); fn(b.dataset.v); };
  fn(cur);
}
const scOpts = SC.map(s => [s, s]);

function go(id) {
  document.querySelectorAll('.pane').forEach(p => p.classList.toggle('on', p.id === id));
  $('tabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.t === id));
  if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  window.scrollTo(0, 0);
  if (DRAW[id]) DRAW[id]();
}

async function init() {
  B = await fetch('data/bundle.json').then(r => r.json());
  M = B.model; EV = Object.fromEntries(B.ev.map(e => [e.id, e]));
  SCN = ENGINE.scenarios(); SCN.Base.capital = null;
  const fix = q => (q.capital == null ? { ...q, capital: ENGINE.run(q, M).ms.capital } : q);
  ['Conservative', 'Base', 'Aggressive'].forEach(n => SCN[n] = fix(SCN[n]));
  PB = { ...SCN.Base }; P = { ...PB }; RB = ENGINE.run(PB, M); R = RB; REC = { q: PB, r: RB };
  $('tabs').innerHTML = TABS.map((t, i) => `<button data-t="${t[0]}"><i>${i + 1}</i>${t[1]}</button>`).join('');
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.t); };
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });
  summary(); market(); win(); capture(); revenue(); costs(); scenarios(); evidence();
  const h = location.hash.slice(1); go(TABS.some(t => t[0] === h) ? h : 'market');
  window.addEventListener('resize', () => { const on = document.querySelector('.pane.on'); if (on && DRAW[on.id]) DRAW[on.id](); });
}

/* ---------- shared numbers (all from ENGINE) ---------- */
let PB, P, RB, R, SCN, REC, OPT;
const SCNAME = { Conservative: 'Conservative', Base: 'Base case', Aggressive: 'Aggressive' };
const ORD = ['Conservative', 'Base', 'Aggressive'];
const DRAW = {};
const rs2 = v => '₹' + (Math.round(v * 100) / 100).toLocaleString('en-IN', { minimumFractionDigits: v < 100 ? 2 : 0, maximumFractionDigits: 2 });
const money = (x, d = 1) => Math.abs(x) >= 1e7 ? (x < 0 ? '−' : '') + crore(Math.abs(x), d) : Math.abs(x) >= 1e5 ? lakh(x, d) : (x < 0 ? '−' : '') + '₹' + (Math.abs(x) >= 1e4 ? Math.round(Math.abs(x) / 1000) + 'k' : Math.round(Math.abs(x)).toLocaleString('en-IN'));
const pctf = x => +(x * 100).toFixed(1) + '%';
const pc1 = x => (x * 100).toFixed(x * 100 % 1 ? 1 : 0) + '%';
const MO = x => x && x <= 120 ? 'month ' + x : 'not within 10 years';
const PBK = r => r.ms.payback ? `month ${r.ms.payback}` : r.ms.paybackEst && r.ms.paybackEst <= 120 ? `about month ${r.ms.paybackEst}` : 'not within 10 years';
const sum3 = (r, f) => r.years.slice(0, 3).reduce((a, y) => a + y[f], 0);
const CATN = k => (M.cats.find(c => c.k === k) || {}).n || k;
// compatibility view for the market, organiser and evidence pages
function compat(r) {
  const y = r.years.map(o => ({ ...o, reps_end: o.reps, new: o.onb, fees: o.rev, fixed: o.opex }));
  const y3 = r.years[2], epo = y3.active_avg ? y3.events / y3.active_avg : 0;
  const yl = { events: epo, tickets: epo * y3.tpe, price: y3.price, contrib: y3.active_avg ? y3.contrib / y3.active_avg : 0, contrib_per_ticket: y3.tickets ? y3.contrib / y3.tickets : 0 };
  return { months: r.months, years: y, cap: y3.pool_end, yield_: yl, win: M.scenarios.Base.win };
}
const S = () => compat(REC.r);
const Y = (n, i) => S().years[i];
function K() {
  const r = REC.r, s = compat(r), p = r.P, cap3 = M.cats.reduce((a, c) => a + c.winnable, 0);
  const I = { ...p, reps: p.reps1, rep_cost: p.salary + p.statutory + p.travel, support_staff: p.support, mkt: p.mkt_org + p.mkt_con, conv_loss: r.lossB };
  return { s, y3: s.years[2], yl: s.yield_, I, cap: cap3, op: r.ms.opBE, pay: r.ms.paybackEst, drop: 13, tpe: s.years[2].tpe, price: s.years[2].price, cpt: s.yield_.contrib_per_ticket, r };
}
function somByCat() {
  return REC.r.years[2].cat.map(x => { const c = M.cats.find(m => m.k === x.k); return { c, w: c.win, gmv: x.gmv, tickets: x.tickets, events: x.events }; });
}
// fee combinations tested: organiser 1-4%, buyer 0-4%, combined 3-5%
const COMBOS = (() => { const a = []; for (let o = 1; o <= 4; o++) for (let b = 0; b <= 4; b++) if (o + b >= 3 && o + b <= 6) a.push([o / 100, b / 100]); return a; })();
// the multiplier on an input that recovers the capital within 36 months, other inputs unchanged
function needMult(p, key) {
  const ok = m => { const r = ENGINE.run({ ...p, [key]: p[key] * m, capital: null }, M); return r.ms.payback && r.ms.payback <= 36; };
  if (ok(1)) return 1; if (!ok(6)) return null;
  let lo = 1, hi = 6; for (let i = 0; i < 25; i++) { const mid = (lo + hi) / 2; ok(mid) ? hi = mid : lo = mid; }
  return hi;
}
const KEYS = () => CTRL.flatMap(g => g[1]).map(c => c[0]);
const same = (a, b) => KEYS().every(k => JSON.stringify(a[k]) === JSON.stringify(b[k])) && JSON.stringify(a.off || {}) === JSON.stringify(b.off || {});
const changed = () => KEYS().filter(k => JSON.stringify(P[k]) !== JSON.stringify(PB[k])).concat(JSON.stringify(P.off || {}) !== '{}' ? ['off'] : []);
const curName = () => { const n = ORD.find(n => same(P, SCN[n])); return n ? SCNAME[n] : 'your scenario'; };
const per_ticket_js = (price, p, big = false) => { const of = p.org_fee * (big ? 1 - p.big_disc : 1), bf = p.buyer_fee, ct = ENGINE.tcost(price, of, bf, M.inputs.Base); return { of: price * of, bf: price * bf, fee: price * (of + bf), gst: price * (of + bf) * 0.18, buyer: price + price * bf * 1.18, org: price - price * of, cost: ct, keep: price * (of + bf) - ct }; };
const tip = (t, d) => `<span class="tipx" tabindex="0">${t}<span class="tipb">${d}</span></span>`;
const DEF = {
  gmv: 'Ticket sales (GMV): the full value of tickets sold through COFEE, at the price the organiser sets. It belongs to organisers; COFEE does not keep it.',
  rev: 'Platform revenue: the organiser fee plus the buyer fee COFEE collects, before GST and before any costs.',
  contrib: 'Contribution: platform revenue minus the payment, refund, chargeback and support costs that come with each ticket.',
  opex: 'Operating costs: salespeople, incentives, support, administration, marketing and one-off setup. They do not change with each ticket.',
  op: 'Operating profit: contribution minus operating costs.',
  cash: 'Cash position: the capital put in at the start plus every month’s operating profit or loss so far.',
  be: 'Monthly operating break-even: the first month in which contribution covers operating costs, judged at average season.',
  pay: 'Capital recovered: the month cumulative operating profit climbs back to zero, so the capital put in has been earned back.',
};

/* ---------- controls ---------- */
const xf = v => '×' + (+v).toFixed(2);
const CTRL = [
  ['Main inputs', [
    ['pool_mult', 'Organisers COFEE can win', 0.5, 2, 0.05, xf, 'the researched number for each event type'],
    ['tpe_mult', 'Tickets per event', 0.5, 2.5, 0.05, xf, 'the researched size for each event type'],
    ['price_mult', 'Ticket prices', 0.6, 1.6, 0.05, xf, 'the observed price for each event type'],
    ['reps1', 'Salespeople', 1, 4, 1, v => v, 'all three years'],
    ['org_fee', 'Organiser fee', 0, 0.06, 0.005, pc1, 'taken from the ticket price'],
    ['buyer_fee', 'Buyer fee', 0, 0.05, 0.005, pc1, 'added to the ticket price'],
    ['mkt_org', 'Marketing to organisers', 0, 50000, 1000, v => rs(v), 'a month'],
    ['mkt_con', 'Promotion to ticket buyers', 0, 50000, 1000, v => rs(v), 'a month']]],
  ['Organisers', [
    ['growth', 'Market growth a year', 0, 0.3, 0.01, v => Math.round(v * 100) + '%', 'more organisers and events each year'],
    ['sign_rate', 'Organisers one salesperson signs a month', 1, 6, 0.5, v => v, 'year 1; +0.5 a year after'],
    ['activation', 'Signed organisers who run an event', 0.4, 1, 0.05, v => Math.round(v * 100) + '%', ''],
    ['churn', 'Organisers who stop each month', 0, 0.1, 0.005, v => (v * 100).toFixed(1) + '%', ''],
    ['epo_mult', 'Events per organiser', 0.5, 2, 0.05, xf, 'the researched frequency']]],
  ['Fees and costs', [
    ['big_disc', 'Fee discount to large organisers', 0, 0.5, 0.05, v => Math.round(v * 100) + '%', 'concerts, runs, fests'],
    ['salary', 'Salary per salesperson', 15000, 60000, 1000, v => rs(v), 'a month, all-in: no PF, ESI or travel added'],
    ['travel', 'Travel per salesperson', 0, 6000, 500, v => rs(v), 'a month, on top of salary'],
    ['support', 'Support staff', 0, 25000, 1000, v => rs(v), 'a month; the COFEE team answers questions'],
    ['admin', 'Accounting', 0, 10000, 500, v => rs(v), 'a month'],
    ['setup', 'One-off ticketing setup', 0, 500000, 25000, v => rs(v), 'month 1'],
    ['capital', 'Money set aside at the start', 200000, 6000000, 100000, v => lakh(v, 1), '']]]];
let MOREOPEN = false;
function controls() {
  const ch = changed(), n = ORD.find(n => same(P, SCN[n]));
  const sub = n === 'Base' ? `The research figures with ${NW(PB.reps1)} salespeople. Move any input to test it.` : `${ch.length} input${ch.length === 1 ? ' differs' : 's differ'} from the base case, marked in amber.`;
  const sl = c => `<label class="sl${JSON.stringify(P[c[0]]) !== JSON.stringify(PB[c[0]]) ? ' chg' : ''}"><span class="sll">${c[1]}<b data-o="${c[0]}">${c[5](P[c[0]])}</b></span>
      <input type="range" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${P[c[0]]}" data-k="${c[0]}"><small>${c[6] ? c[6] + ' · ' : ''}base ${c[5](PB[c[0]])}</small></label>`;
  return `<div class="ctl" id="ctl"><div class="ctlh"><div><b>${n ? SCNAME[n] : 'Your scenario'}</b><span>${sub}</span></div>
    <div class="ctlb">${ORD.map(x => `<button data-sc="${x}"${x === n ? ' class="on"' : ''}>${SCNAME[x]}</button>`).join('')}<button data-sc="reset" class="rst"${ch.length ? '' : ' disabled'}>Reset</button></div></div>
    <div class="ctlm">${CTRL[0][1].map(sl).join('')}</div>
    <details class="more"${MOREOPEN ? ' open' : ''}><summary>More settings</summary><div class="ctlg">${CTRL.slice(1).map(g => `<div class="ctlc"><h4>${g[0]}</h4>${g[1].map(sl).join('')}</div>`).join('')}
      <div class="ctlc"><h4>Event types COFEE sells</h4><div class="chips">${M.cats.map(c => `<button data-cat="${c.k}" class="${(P.off || {})[c.k] ? '' : 'on'}">${esc(c.n.replace(/ \(.*\)/, ''))}</button>`).join('')}</div></div></div></details></div>`;
}
function wireControls() {
  const el = $('ctl'); if (!el) return;
  const mo = el.querySelector('details.more'); if (mo) mo.ontoggle = () => { MOREOPEN = mo.open; };
  el.oninput = e => { const t = e.target; if (!t.dataset.k) return; const c = CTRL.flatMap(g => g[1]).find(x => x[0] === t.dataset.k), v = +t.value; P = { ...P, [c[0]]: v, ...(c[0] === 'reps1' ? { reps2: v, reps3: v } : {}) }; el.querySelector(`[data-o="${c[0]}"]`).textContent = c[5](v); t.closest('.sl').classList.toggle('chg', v !== PB[c[0]]); recalc(false); };
  el.onchange = e => { if (e.target.dataset.k) recalc(true); };
  el.onclick = e => {
    const cb = e.target.closest('[data-cat]'); if (cb) { const off = { ...(P.off || {}) }; off[cb.dataset.cat] ? delete off[cb.dataset.cat] : off[cb.dataset.cat] = 1; if (Object.keys(off).length >= M.cats.length) return; P = { ...P, off }; recalc(true); return; }
    const b = e.target.closest('[data-sc]'); if (!b) return; P = b.dataset.sc === 'reset' ? { ...PB } : { ...SCN[b.dataset.sc] }; recalc(true); };
}
function recalc(full) { if (P.capital == null) P = { ...P, capital: ENGINE.run(P, M).ms.capital }; R = ENGINE.run(P, M); modelOut(); costsOut(); if (full) scenOut(); if (full) { $('ctlwrap').innerHTML = controls(); wireControls(); } }
function loadCase(q) { P = { ...q, capital: q.capital ?? null }; recalc(true); go('revenue'); }
/* ---------- shared page bits ---------- */
const head = (q, a, l) => `<div class="pg"><div class="eyebrow">${q}</div><h1 class="pg-a">${a}</h1>${l ? `<p class="pg-l">${l}</p>` : ''}</div>`;
const blk = (title, right, body, id) => `<section class="blk"${id ? ` id="${id}"` : ''}><div class="hd"><h2>${title}</h2>${right ? `<span class="eyebrow">${right}</span>` : ''}</div>${body}</section>`;
const fold = (label, body) => `<details class="fold"><summary>${label}</summary><div class="fold-b">${body}</div></details>`;
const goto = (t, l) => `<button class="lnk" data-go="${t}">${l} →</button>`;

function lineChart(el, ser, opt = {}) {
  const W = el.clientWidth || 900, H = opt.H || 300, narrow = W < 600, pl = narrow ? 46 : 56, pr = opt.pr ?? 18, pt = 30, pb = 30, n = ser[0].v.length - 1;
  const fmt = opt.fmt || (v => v === 0 ? '₹0' : lakh(v, 0));
  const all = ser.flatMap(s => s.v).concat((opt.refs || []).map(r => r.v)); let lo = Math.min(...all, 0), hi = Math.max(...all, 0);
  const step = opt.step || ((hi - lo) > 40 * L ? 10 * L : 5 * L); lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step; if (hi === lo) hi = lo + step;
  const X = i => pl + (W - pl - pr) * i / n, Yp = v => pt + (H - pt - pb) * (hi - v) / (hi - lo);
  let g = '';
  for (let v = lo; v <= hi + 1e-6; v += step) g += `<line x1="${pl}" x2="${W - pr}" y1="${Yp(v)}" y2="${Yp(v)}" stroke="${v === 0 ? '#0D1117' : '#ECEEF1'}" stroke-width="${v === 0 ? 1.5 : 1}"/><text x="${pl - 8}" y="${Yp(v) + 4}" text-anchor="end" font-size="11.5" fill="#68707D">${fmt(v)}</text>`;
  const xt = n > 40 ? (narrow ? [0, 24, 48, 60] : [0, 12, 24, 36, 48, 60]) : (narrow ? [0, 12, 24, 36] : [0, 6, 12, 18, 24, 30, 36]);
  xt.filter(m => m <= n).forEach(m => g += `<text x="${X(m)}" y="${H - 8}" text-anchor="${m === n ? 'end' : m === 0 ? 'start' : 'middle'}" font-size="11.5" fill="#68707D">${m === 0 ? 'Start' : (narrow ? 'M' : 'Month ') + m}</text>`);
  (opt.refs || []).forEach(r => g += `<line x1="${pl}" x2="${W - pr}" y1="${Yp(r.v)}" y2="${Yp(r.v)}" stroke="${r.c}" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${r.right ? W - pr : pl + 6}" y="${Yp(r.v) + (r.below ? 15 : -6)}" text-anchor="${r.right ? 'end' : 'start'}" font-size="12" font-weight="650" fill="${r.c}">${r.t}</text>`);
  ser.forEach(s => g += `<path d="${s.v.map((y, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Yp(y).toFixed(1)).join(' ')}" fill="none" stroke="${s.c}" stroke-width="${s.w || 2.5}" stroke-linejoin="round"/>`);
  (opt.marks || []).forEach(m => {
    const x = X(m.i), y = Yp(m.v);
    g += `<line x1="${x}" x2="${x}" y1="${y}" y2="${m.up ? pt - 4 : H - pb}" stroke="#0D1117" stroke-opacity=".25" stroke-dasharray="2 3"/>`;
    g += `<circle cx="${x}" cy="${y}" r="11" fill="${m.c || '#0D1117'}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${m.n}</text>`;
    if (m.t && !narrow) g += `<text x="${x + (m.left ? -16 : 16)}" y="${y + (m.dy || 4)}" text-anchor="${m.left ? 'end' : 'start'}" font-size="12" font-weight="600" fill="#3A4250">${m.t}</text>`;
  });
  el.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="${esc(opt.label || '')}">${g}<line class="hx" y1="${pt}" y2="${H - pb}" stroke="#0D1117" stroke-dasharray="3 3" style="display:none"/></svg><div class="tip"></div>`;
  const svg = el.querySelector('svg'), tip = el.querySelector('.tip'), hx = el.querySelector('.hx');
  const tf = opt.tip || (i => ser.map(s => `${ser.length > 1 ? s.name + ': ' : ''}${fmt(s.v[i])}`).join('<br>'));
  svg.onmousemove = e => { const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(n, Math.round((e.clientX - r.left - pl) / (W - pl - pr) * n)));
    hx.setAttribute('x1', X(i)); hx.setAttribute('x2', X(i)); hx.style.display = ''; tip.style.display = 'block';
    tip.innerHTML = `<b>${i ? 'Month ' + i : 'Start'}</b><br>` + tf(i); tip.style.left = Math.min(X(i) + 12, W - 200) + 'px'; tip.style.top = '6px'; };
  svg.onmouseleave = () => { tip.style.display = 'none'; hx.style.display = 'none'; };
}
const cumOf = n => [-M.inputs[n].one_time].concat(S(n).months.map(m => m.cum));

/* ---------- 1. the answer ---------- */
function hiRatio(r) { // research high case for tickets per event, weighted by COFEE's year-3 events
  let b = 0, h = 0; r.years[2].cat.forEach(x => { const c = M.cats.find(m => m.k === x.k); b += x.events * c.base.tix; h += x.events * c.high.tix; }); return b ? h / b : 1;
}
// the multiplier on an input that brings monthly break-even to month `by` or earlier, other inputs unchanged
function needBE(p, key, by) {
  const ok = m => { const r = ENGINE.run({ ...p, [key]: p[key] * m, capital: null }, M); return r.ms.opBE && r.ms.opBE <= by; };
  if (ok(1)) return 1; if (!ok(4)) return null;
  let lo = 1, hi = 4; for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; ok(mid) ? hi = mid : lo = mid; }
  return hi;
}
const stageTxt = r => [`Kochi from month 1`, `Thiruvananthapuram and Kozhikode from month ${r.stages.three}`, `the other Kerala cities from month ${r.stages.cluster}`];
// why profit comes late: the arithmetic, from the year-3 numbers of run r
function gap(r) {
  const y = r.years[2], costM = y.opex / 12, keep = y.contrib / y.tickets, need = costM / keep, haveM = y.tickets / 12, per = haveM / y.active_avg;
  return { costM, keep, need, haveM, per, needOrgs: need / per, have: y.active_end, pool: y.pool_end, share: need * 12 / M.sam.base.tickets };
}
// a plain year-by-year table for one run
const CG = p => [['· Salespeople', `${p.reps1} × ${rs(p.salary)} salary`, ['salary', 'statutory', 'travel']], ['· Signing organisers', `${rs(p.incentive + p.launch + p.referral * p.ref_share)} per organiser who goes live: ${rs(p.incentive)} incentive, ${rs(p.launch)} launch help, ${rs(p.referral)} referral for 1 in ${Math.round(1 / p.ref_share)}`, ['inc', 'launch', 'ref']], ['· Accounting', `${rs(p.admin)} a month, GST and TCS filings`, ['sup', 'admin']], ['· Marketing', `${rs(p.mkt_org + p.mkt_con)} a month, ads aimed at organisers`, ['mkt_org', 'mkt_con']], ['· One-off setup', `${rs(p.setup)} in month 1, spread over year 1`, ['setup', 'eng']]];
function yearTable(r) {
  const y = r.years.slice(0, 5), ms = r.ms, st = r.stages;
  const where = i => { const a = 12 * i + 1, b = 12 * i + 12, t = ['Kochi']; if (st.cluster < a) return 'Kochi, Thiruvananthapuram, Kozhikode and other Kerala cities'; if (st.three <= b) t.push(st.three >= a ? `+ Thiruvananthapuram, Kozhikode (month ${st.three})` : '+ Thiruvananthapuram, Kozhikode'); if (st.cluster <= b) t.push(st.cluster >= a ? `+ other Kerala cities (month ${st.cluster})` : '+ other Kerala cities'); return t.join('<br>'); };
  const row = (l, s, f, cls = '') => `<tr class="${cls}"><td>${l}${s ? `<small>${s}</small>` : ''}</td>${y.map((o, i) => `<td class="r">${f(o, i)}</td>`).join('')}</tr>`;
  return `<div class="tw"><table class="calc yt"><thead><tr><th></th>${y.map((o, i) => `<th class="r">Year ${i + 1}</th>`).join('')}</tr></thead><tbody>
    ${row('Where COFEE sells', '', (o, i) => `<span class="wh">${where(i)}</span>`)}
    ${row('Salespeople', '', o => o.reps)}
    ${row('Organisers selling through COFEE', 'at year end', o => r0(o.active_end))}
    ${row('Events', '', o => r0(o.events))}
    ${row('Tickets sold', '', o => `${r0(o.tickets)}<small>${r0(o.tickets / 12)} a month</small>`)}
    ${row('Ticket sales', 'this money belongs to organisers', o => crore(o.gmv, 2))}
    ${row('COFEE keeps', 'its fees, after payment costs', o => `<b class="pos">${lakh(o.contrib, 1)}</b><small>${rs(Math.round(o.contrib / 12 / 100) * 100)} a month</small>`)}
    ${row('COFEE spends', 'everything below, added up', o => `<b class="neg">${lakh(o.opex, 1)}</b><small>${rs(Math.round(o.opex / 12 / 100) * 100)} a month</small>`)}
    ${CG(r.P).map(g => row(g[0], g[1], o => `${rs(Math.round(g[2].reduce((a, k) => a + o[k], 0) / 12 / 100) * 100)}<small>a month</small>`, 'cg')).join('')}
    ${row('Profit or loss in the year', '', o => `<b class="${o.op < 0 ? 'neg' : 'pos'}">${lakh(o.op, 1)}</b>`, 'tot')}
    ${row('Profit or loss so far', 'all years added up', o => `<span class="${o.cum_end < 0 ? 'neg' : 'pos'}">${lakh(o.cum_end, 1)}</span>`)}</tbody></table></div>
    <div class="ms3"><div><small>Most money needed</small><b class="num">${lakh(ms.need, 1)}</b><span>${ms.lowM >= 60 ? 'still rising at month 60' : 'reached in month ' + ms.lowM}</span></div>
      <div><small>A month’s fees cover a month’s costs</small><b class="num">${ms.opBE && ms.opBE <= 120 ? 'Month ' + ms.opBE : 'Not within 10 years'}</b><span>in an average month of the year</span></div>
      <div><small>Money put in is earned back</small><b class="num">${ms.payback ? 'Month ' + ms.payback : ms.paybackEst && ms.paybackEst <= 120 ? 'About month ' + ms.paybackEst : 'Not within 10 years'}</b><span>when profit so far climbs back to zero</span></div></div>`;
}

function monthTable(r) {
  const ms = r.months.slice(0, 12), st = r.stages; let sg = 0;
  const cum = ms.map(m => (sg += m.onb, sg));
  const row = (l, s, f, cls = '') => `<tr class="${cls}"><td>${l}${s ? `<small>${s}</small>` : ''}</td>${ms.map((m, i) => `<td class="r">${f(m, i)}</td>`).join('')}</tr>`;
  const city = m => m.m === 1 ? 'Kochi' : m.m === st.three ? '+ Tvm, Kozhikode' : m.m === st.cluster ? '+ rest of Kerala' : '';
  const y1 = r.years[0];
  return `<div class="tw"><table class="calc mt12"><thead><tr><th></th>${ms.map(m => `<th class="r">M${m.m}</th>`).join('')}</tr></thead><tbody>
    ${row('Cities', 'when salespeople start there', m => `<span class="cty">${city(m)}</span>`)}
    ${row('Organisers signed', 'this month, 3 salespeople', m => (m.onb).toFixed(0))}
    ${row('Signed so far', '', (m, i) => r0(cum[i]))}
    ${row('Selling through COFEE', 'at month end, after drop-outs', m => `<b>${r0(m.active)}</b>`, 'sub')}
    ${row('Tickets sold', '', m => r0(Math.round(m.tickets / 10) * 10))}
    ${row('COFEE keeps', '', m => `<span class="pos">${kfmt(m.contrib)}</span>`)}
    ${row('COFEE spends', '', m => `<span class="neg">${kfmt(m.opex)}</span>`)}
    ${row('Profit or loss', '', m => `<b class="${m.op < 0 ? 'neg' : 'pos'}">${m.op < 0 ? '−' : '+'}${kfmt(Math.abs(m.op))}</b>`, 'tot')}</tbody></table></div>
    <p class="say">Signed is not selling. About ${Math.round(r.P.activation * 100)}% of signed organisers run a first event, a month after signing; ${(r.P.churn * 100).toFixed(1)}% of selling organisers stop each month. So ${r0(y1.onb)} signed in year 1 leaves ${r0(y1.active_end)} selling at month 12. Signing is fastest in months 1–3 and 5–8, when a new city opens, and slows once the organisers COFEE can realistically win there are signed. New organisers start small: half their usual events for 3 months and three-quarters of their usual tickets for 6, which is why tickets lag organisers. December and January are the busy months.</p>`;
}
const kfmt = v => v >= 1e5 ? lakh(v, 2) : '₹' + (Math.round(v / 100) / 10).toFixed(1) + 'k';
function mustBeTrue(q, rr) {
  const T = [
    ['Each salesperson signs', `${q.sign_rate} organisers a month at first, ${q.sign_rate + q.sign_gain} in year 2`, 'Field-sales teams sign 6–9 shops a month; event organisers are fewer and harder to reach.', 'FEE-24 FEE-25', { sign_rate: q.sign_rate * 0.75, sign_gain: q.sign_gain * 0.75 }, 'a quarter slower'],
    ['Organisers COFEE can win', `about ${r0(Math.round(rr.years[2].pool_end / 5) * 5)} across Kerala, of ${r0(Math.round(M.sam.base.orgs))} selling online in the 3 cities`, 'From 60 named organisers and how well each fits. Most are small workshop, comedy and arts organisers.', 'ORL-01 ORL-31 SUP-60', { pool_mult: 0.75 }, 'a quarter fewer'],
    ['A selling organiser sells', `about ${r0(Math.round(rr.years[2].tickets / 12 / Math.max(1, rr.years[2].active_avg)))} tickets a month through COFEE`, 'Venue sizes, class sizes and race results. Few organisers publish sales; this is the least certain number.', 'CAT-00 CAT-23 CAT-26 KOC-07', { tpe_mult: 0.75 }, 'a quarter fewer tickets'],
    ['Organisers stay', `${(100 - q.churn * 100).toFixed(1)}% stay each month; ${Math.round(q.activation * 100)}% of those signed go live`, 'Our assumption; no public figure for event platforms in India.', '', { churn: q.churn * 1.5, activation: q.activation * 0.85 }, 'more drop out'],
    ['Costs stay lean', `${rs(Math.round(rr.years[1].opex / 12 / 1000) * 1000)} a month: ${q.reps1} × ${rs(q.salary)} salary, incentives, ${rs(q.admin)} accounting, ${rs(q.mkt_org + q.mkt_con)} marketing`, 'No PF, ESI, travel or support hire. The COFEE team answers questions and builds the ticketing fixes.', '', { statutory: 3000, travel: 3000, support: 12000 }, 'PF, ESI, travel and a support hire added']];
  return blk('What has to be true', 'Base case, and what happens if each is wrong', `<div class="tw"><table class="calc mbt"><thead><tr><th>The base case assumes</th><th>Why we think so</th><th class="r">If it is wrong</th></tr></thead><tbody>
    ${T.map(t => { const x = ENGINE.run({ ...q, ...t[4], capital: null }, M); return `<tr><td><b>${t[0]}</b><small>${t[1]}</small></td><td class="x">${t[2]} ${t[3] ? src(t[3]) : ''}</td><td class="r"><span class="${x.ms.opBE && x.ms.opBE <= 120 ? '' : 'neg'}">${x.ms.opBE && x.ms.opBE <= 120 ? 'Break-even month ' + x.ms.opBE : 'No break-even'}</span><small>${t[5]}; needs ${lakh(x.ms.need, 1)}</small></td></tr>`; }).join('')}</tbody></table></div>
    <p class="say">Today: break-even month ${rr.ms.opBE}, ${lakh(rr.ms.need, 1)} needed. Tickets per organiser moves the answer most, and no public source settles it. That is what the six-month Kochi test measures.</p>`);
}
function summary() {
  const rr = RB, q = PB, y = rr.years, ms = rr.ms, g = gap(rr), A = ENGINE.run(SCN.Aggressive, M), Cn = ENGINE.run(SCN.Conservative, M);
  const G = ENGINE.grid(q, M, COMBOS), inEv = G.filter(x => x.b <= 0.03 && x.o + x.b <= 0.06 + 1e-9).sort((a, b) => b.r.months[59].cum - a.r.months[59].cum), gb = inEv[0];
  const bud6 = Math.ceil(rr.months.slice(0, 6).reduce((a, m) => a + m.opex, 0) / 1e4) * 1e4;
  const t46 = x => x.months.slice(3, 6).reduce((a, m) => a + m.tickets, 0), act6 = rr.months[5].active;
  const go6 = Math.floor(t46(A) * 0.9 / 10) * 10, st6 = Math.floor(t46(rr) * 0.75 / 10) * 10;
  const by = 24, mT = needBE(q, 'tpe_mult', by), hi = hiRatio(rr);
  const lo = ENGINE.run({ ...q, mkt_org: 0, mkt_con: 0, capital: null }, M);
  const acc = gg => gg.r.C.reduce((a, c) => a + ENGINE.accept(c.k, gg.o) * c.pool3, 0) / gg.r.C.reduce((a, c) => a + c.pool3, 0);
  const pt = per_ticket_js(1000, q), fee = q.org_fee + q.buyer_fee, y1 = y[0];
  const back = r => r.ms.payback ? 'Month ' + r.ms.payback : r.ms.paybackEst && r.ms.paybackEst <= 120 ? 'About month ' + r.ms.paybackEst : 'Not within 10 years';
  const verdict = ms.payback && ms.payback <= 36 ? 'Invest.' : 'Start with a six-month test in Kochi.';
  $('summary').innerHTML = `
    <div class="hero2 hp">
      <div class="hv">
        <div class="eyebrow">Our answer: should COFEE invest in this?</div>
        <div class="vd n"><i></i>Recommendation</div>
        <h1>${verdict} Charge ${pc1(q.org_fee)} to organisers and ${pc1(q.buyer_fee)} to buyers.</h1>
        <p>At ${pc1(fee)} in all, COFEE charges half of what BookMyShow and District take, and keeps <b>₹${Math.round(pt.keep)} of every ₹1,000</b> of tickets after payment costs. With ${NW(q.reps1)} salespeople it reaches about <b>${r0(y[2].active_end)} organisers</b> and <b>${r0(Math.round(y[2].tickets / 1000) * 1000)} tickets a year</b> by year 3.</p>
        <p>${ms.opBE && ms.opBE <= 120 ? `A month’s fees cover a month’s costs from <b>month ${ms.opBE}</b>. Getting there takes up to <b>${lakh(ms.need, 1)}</b>, which comes back ${ms.payback ? 'in month ' + ms.payback : ms.paybackEst && ms.paybackEst <= 120 ? 'only around month ' + ms.paybackEst : 'not within ten years'} at the volumes the research supports. After that the profit is thin, about ${lakh(y[2].op, 1)} a year from year 3, because the base case counts only organisers that exist today and they are all signed by then.` : `At the volumes the research supports, <b>fees never cover monthly costs</b> within ten years: COFEE spends ${rs(Math.round(g.costM / 1000) * 1000)} a month, and COFEE would need about ${r0(Math.round(g.needOrgs / 5) * 5)} organisers selling, more than the ${r0(Math.round(g.pool / 5) * 5)} it can realistically win in Kerala. Losses add up to <b>${lakh(ms.need, 1)}</b> by month ${ms.needM || ''}.`.replace(' by month .', '.')} If Kochi organisers sell as many tickets as the aggressive case, ${A.ms.opBE ? 'fees cover costs from month ' + A.ms.opBE + ' and ' : ''}the money is back by ${back(A).toLowerCase()}.</p>
        <p class="sm">So the first step is a test: up to ${lakh(bud6, 1)} over six months in Kochi, which measures the one thing that decides the answer, how many tickets each organiser sells.</p>
      </div>
      <div class="dc kc">
        <h4 class="dch">The base case at a glance</h4>
        <div class="gbar">${(() => { const Y = y.slice(0, 5), mx = Math.max(...Y.map(o => Math.max(o.contrib, o.opex))); return Y.map((o, i) => `<div class="gy"><div class="gp ${o.op < 0 ? 'neg' : 'pos'}">${o.op < 0 ? '−' : '+'}${lakh(Math.abs(o.op), 1)}</div><div class="gb"><i class="k" style="height:${(o.contrib / mx * 100).toFixed(1)}%" title="COFEE keeps ${lakh(o.contrib, 1)}"></i><i class="s" style="height:${(o.opex / mx * 100).toFixed(1)}%" title="COFEE spends ${lakh(o.opex, 1)}"></i></div><div class="gl2"><b>Year ${i + 1}</b><span>${r0(o.active_end)} organisers</span><span>${r0(Math.round(o.tickets / 100) * 100)} tickets</span></div></div>`).join(''); })()}</div>
        <div class="glg"><span><i class="k"></i>COFEE keeps</span><span><i class="s"></i>COFEE spends</span><span>Profit or loss above each year</span></div>
        <div class="kc4 k3"><div><small>Monthly break-even</small><b class="num">${ms.opBE && ms.opBE <= 120 ? 'Month ' + ms.opBE : 'Not in 10 years'}</b></div><div><small>Most money needed</small><b class="num">${lakh(ms.need, 1)}</b></div><div><small>Money back</small><b class="num">${back(rr)}</b></div></div>
        <div class="kc3">${[['Conservative', Cn], ['Base case', rr], ['Aggressive', A]].map(([n, r]) => `<div class="${n === 'Base case' ? 'on' : ''}"><small>${n}</small><b>${r.ms.opBE && r.ms.opBE <= 120 ? 'Break-even month ' + r.ms.opBE : 'No break-even'}</b><span>${r.ms.payback ? 'money back month ' + r.ms.payback : r.ms.paybackEst && r.ms.paybackEst <= 120 ? 'money back about month ' + r.ms.paybackEst : 'money not back in 10 years'}</span></div>`).join('')}</div>
        <p class="dcn">${NWC(q.reps1)} salespeople at ${rs(q.salary)} in every year, ${pc1(q.org_fee)} + ${pc1(q.buyer_fee)}, research figures for events and tickets. ${goto('scenarios', 'Compare the cases')}</p>
      </div>
    </div>` +
    blk('The case in four steps', '', `<div class="cs4">
      <div><span class="no">1 · The problem</span><b>12%</b><p>BookMyShow and District take about 12% of a ticket. The alternative is Instagram DMs and UPI screenshots, which look unofficial. ${src('CMP-40 FEE-14')}</p>${goto('market', 'The opportunity')}</div>
      <div><span class="no">2 · The offer</span><b>${pc1(fee)}</b><p>${pc1(q.org_fee)} from the organiser, ${pc1(q.buyer_fee)} from the buyer. Half the incumbents’ price, with an event page, QR tickets and payouts that are already built.</p>${goto('capture', 'Why they switch')}</div>
      <div><span class="no">3 · The market</span><b>${crore(M.sam.base.gmv, 1)}</b><p>a year of tickets for about ${r0(Math.round(M.sam.base.events / 50) * 50)} open events in Kochi, Thiruvananthapuram and Kozhikode, from ${r0(M.sam.base.orgs)} organisers. About ${r0(Math.round(g.pool / 5) * 5)} across Kerala are realistically winnable.</p>${goto('win', 'Who we sell to')}</div>
      <div><span class="no">4 · The result</span><b>${ms.opBE && ms.opBE <= 120 ? 'Month ' + ms.opBE : 'Not in 10 yrs'}</b><p>when a month’s fees first cover a month’s costs. Most of the cost is ${NW(q.reps1)} salespeople; the model has no rent, no artist fees and no build cost.</p>${goto('costs', 'Costs and cash')}</div></div>`) +
    blk('Where the money from a ticket goes', 'Standardised on a ₹1,000 ticket', `<div class="tk">
      <div class="tkr"><div class="tkc"><small>Buyer pays</small><b>₹${r0(Math.round(1000 + pt.bf))}</b><span>₹1,000 + ₹${Math.round(pt.bf)} buyer fee, plus GST on the fee</span></div><i>→</i>
        <div class="tkc on"><small>COFEE collects</small><b>₹${Math.round(pt.fee)}</b><span>₹${Math.round(pt.of)} from the organiser + ₹${Math.round(pt.bf)} from the buyer</span></div><i>−</i>
        <div class="tkc"><small>Payment costs</small><b class="neg">₹${pt.cost.toFixed(1)}</b><span>gateway, refunds, chargebacks, support</span></div><i>=</i>
        <div class="tkc on"><small>COFEE keeps</small><b class="pos">₹${pt.keep.toFixed(1)}</b><span>${(pt.keep / 10).toFixed(1)}% of the ticket price</span></div><i>·</i>
        <div class="tkc"><small>Organiser gets</small><b>₹${r0(Math.round(pt.org))}</b><span>BookMyShow would leave about ₹880</span></div></div>
      <p class="say">Real tickets are not all ₹1,000. The research has comedy at about ₹550, workshops and concerts at about ₹850 and summit passes at about ₹2,000. Weighting each price by how many tickets of that type are sold gives an average of <b>₹${Math.round(y1.price)}</b>, so COFEE keeps about ₹${Math.round(y1.contrib / y1.tickets)} on a typical ticket. In year 1 that is ${crore(y1.gmv, 2)} of ticket sales → ${lakh(y1.contrib, 2)} kept, <b>${pctf(y1.contrib / y1.gmv)}</b>: the ${pc1(fee)} fee less payment costs${q.big_disc ? ' and the discount to large organisers' : ''}. ${src('FEE-01 FEE-02 FEE-12 CAT-01 CAT-07')}</p></div>`) +
    blk('The first year, month by month', 'Base case', `<div class="ysw">${['Conservative', 'Base', 'Aggressive'].map(n => `<button data-ys="${n}"${n === 'Base' ? ' class="on"' : ''}>${SCNAME[n]}</button>`).join('')}</div><div id="yst">${monthTable(rr)}</div>
      <p class="say">${goto('revenue', 'Years 1 to 5, with every cost line')}</p>`) +
    mustBeTrue(q, rr) +
    blk(`What the ${NW(q.reps1)} salespeople do`, 'Base case, by year', (() => {
      const TM = [[2, 20000], [3, 20000], [4, 20000]].map(([n, sal]) => ({ n, sal, r: ENGINE.run({ ...q, reps1: n, reps2: n, reps3: n, salary: sal, capital: null }, M) }));
      const mcost = t => t.n * (t.sal + q.statutory + q.travel + q.travel_x);
      return `<div class="tw"><table class="calc yt"><thead><tr><th></th><th class="r">Year 1</th><th class="r">Year 2</th><th class="r">Year 3</th></tr></thead><tbody>
        <tr><td>Organisers approached<small>about 1 in ${Math.round(1 / q.approach_conv)} agrees</small></td>${y.slice(0, 3).map(o => `<td class="r">${r0(o.approached)}<small>${Math.round(o.approached / (12 * q.reps1))} per salesperson a month</small></td>`).join('')}</tr>
        <tr><td>New organisers signed</td>${y.slice(0, 3).map(o => `<td class="r">${r0(o.onb)}<small>${(o.onb / (12 * q.reps1)).toFixed(1)} per salesperson a month</small></td>`).join('')}</tr>
        <tr><td>Ran their first event</td>${y.slice(0, 3).map(o => `<td class="r">${r0(o.activated)}</td>`).join('')}</tr>
        <tr><td>Stopped using COFEE</td>${y.slice(0, 3).map(o => `<td class="r neg">−${r0(o.churned)}</td>`).join('')}</tr>
        <tr class="sub"><td><b>Organisers selling at year end</b></td>${y.slice(0, 3).map(o => `<td class="r"><b>${r0(o.active_end)}</b></td>`).join('')}</tr>
        <tr><td>Events they run</td>${y.slice(0, 3).map(o => `<td class="r">${r0(o.events)}<small>about ${Math.round(o.events / o.active_avg)} per organiser</small></td>`).join('')}</tr></tbody></table></div>
        <p class="say"><b>Events are not organisers.</b> One organiser runs many events: Spotlight Socials alone runs about 100 comedy shows a year ${src('KOC-07')}, a workshop host runs one or two a month, a marathon runs once. So year 1’s ${r0(y[0].events)} events come from about ${r0(y[0].activated)} organisers, not ${r0(y[0].events)}. Each salesperson signs about ${(y[0].onb / (12 * q.reps1)).toFixed(1)} organisers a month in year 1, against the 6–9 field-sales teams manage with shops ${src('FEE-24 FEE-25')}.</p>
        <div class="tw" style="margin-top:14px"><table class="calc"><thead><tr><th>Team</th><th class="r">Team cost<small>a month, salaries</small></th><th class="r">Organisers<small>year 1 · year 3</small></th><th class="r">Time spent signing<small>year 2 · year 3</small></th><th class="r">Monthly break-even</th><th class="r">Most money needed</th></tr></thead><tbody>
        ${TM.map(t => `<tr class="${t.n === q.reps1 ? 'tot' : ''}"><td>${t.n} × ${rs(t.sal)}${t.n === q.reps1 ? ' <span class="mtag">Plan</span>' : ''}</td><td class="r">${rs(mcost(t))}</td><td class="r">${r0(t.r.years[0].active_end)} · ${r0(t.r.years[2].active_end)}</td><td class="r">${Math.round(t.r.years[1].used * 100)}% · ${Math.round(t.r.years[2].used * 100)}%</td><td class="r">${MO(t.r.ms.opBE)}</td><td class="r">${lakh(t.r.ms.need, 1)}</td></tr>`).join('')}</tbody></table></div>
        <p class="say">More salespeople sign organisers sooner, but Kerala has only about ${r0(Math.round(y[2].pool_end / 5) * 5)} organisers COFEE can realistically win, so by year 3 every team size reaches about the same number. What changes is the salary bill, and so the break-even month and the money needed. The Kochi test shows whether there are more organisers willing to switch than the research finds; if there are, a larger team earns its cost.</p>`; })()) +
    `<section class="blk"><div class="two2">
      <div><div class="hd"><h2>Why profit comes slowly</h2><span class="eyebrow">Year 3, base case</span></div>
        <ol class="ch5">
          <li><span>COFEE spends each month</span><b class="num">${rs(Math.round(g.costM / 1000) * 1000)}</b><small>${NW(q.reps1)} salespeople ${rs(Math.round((y[2].salary + y[2].statutory + y[2].travel) / 12 / 1000) * 1000)}; the rest incentives, accounting and marketing</small></li>
          <li><span>COFEE keeps from each ticket</span><b class="num">₹${Math.round(g.keep)}</b><small>${pc1(fee)} of a ₹${Math.round(y[2].price)} average ticket, after payment costs</small></li>
          <li><span>To break even it must sell</span><b class="num">${r0(Math.round(g.need / 50) * 50)} a month</b><small>${rs(Math.round(g.costM / 1000) * 1000)} ÷ ₹${Math.round(g.keep)}</small></li>
          <li><span>An organiser sells through COFEE</span><b class="num">${Math.round(g.per)} a month</b><small>mostly small workshops and comedy nights, some concerts</small></li>
          <li><span>So COFEE needs</span><b class="num">${r0(Math.round(g.needOrgs / 5) * 5)} organisers</b><small>${g.have >= g.needOrgs ? `it reaches that only late in year 3, with ${r0(g.have)} selling of about ${r0(Math.round(g.pool / 5) * 5)} it can realistically win in Kerala; until then every month loses money` : `it has ${r0(g.have)} selling by year 3, of about ${r0(Math.round(g.pool / 5) * 5)} it can realistically win in Kerala`}</small></li></ol></div>
      <div><div class="hd"><h2>What would make it pay sooner</h2><span class="eyebrow">Each on its own</span></div>
        <div class="lv1">
          <div><b>${mT ? '+' + Math.round(mT * 100 - 100) + '%' : 'More than 4×'}</b><span>tickets per event brings break-even to month ${by}</span><small>${mT && mT <= hi ? `Inside the research high case (+${Math.round(hi * 100 - 100)}%).` : `Beyond the research high case (+${Math.round(hi * 100 - 100)}%).`} The Kochi test measures this.</small></div>
          <div><b>${lo.ms.opBE && lo.ms.opBE <= 120 ? 'Month ' + lo.ms.opBE : '—'}</b><span>break-even with no marketing spend</span><small>The ${rs(q.mkt_org + q.mkt_con)} a month is provisional; the model does not count on it to win organisers.</small></div>
          <div><b>${A.ms.opBE ? 'Month ' + A.ms.opBE : '—'}</b><span>break-even in the aggressive case</span><small>A fifth more organisers, 20% market growth and 15% more tickets per event. Money back ${back(A).toLowerCase()}.</small></div></div></div></div></section>` +
    blk('Why this fee', 'On a ₹1,000 ticket', `<div class="tw"><table class="calc fee6"><thead><tr><th>Organiser + buyer</th><th class="r">COFEE keeps<small>per ₹1,000, after payment costs</small></th><th class="r">Organisers who sign<small>compared with 2%</small></th><th class="r">Monthly break-even</th><th class="r">Profit or loss<small>3 years</small></th></tr></thead><tbody>
      ${G.filter(x => [[2, 3], [3, 2], [2, 4], [3, 3], [4, 2], [2, 2], [3, 1], [4, 1]].some(([o, b]) => Math.abs(x.o * 100 - o) < 1e-6 && Math.abs(x.b * 100 - b) < 1e-6)).sort((a, b) => b.r.months[59].cum - a.r.months[59].cum).map(x => { const ct = ENGINE.tcost(1000, x.o, x.b, M.inputs.Base); return `<tr class="${x === gb ? 'tot' : ''}"><td>${pc1(x.o)} + ${pc1(x.b)} = ${pc1(x.o + x.b)}${x === gb ? ' <span class="mtag">Chosen</span>' : x.b > 0.03 ? '<small>buyer fee above the researched 3%</small>' : ''}</td><td class="r"><b>${rs2(1000 * (x.o + x.b) - ct)}</b></td><td class="r">${pctf(acc(x))}</td><td class="r">${MO(x.opBE)}</td><td class="r ${x.cum3 < 0 ? 'neg' : 'pos'}">${lakh(x.cum3, 1)}</td></tr>`; }).join('')}</tbody></table></div>
      <p class="say">${pc1(fee)} works because it is still half of what incumbents charge, so organisers who sell on BookMyShow or District barely notice the difference between 2% and 3%. What limits the organiser fee is the third of organisers who sell through their own payment links for 0–2%: above 3% too many of them stay away ${src('ORG-05 FEE-10 FEE-14')}. Buyers already pay a 3% booking fee on TicketCookie; research puts the lost orders at about 2% at that level, with no evidence above it ${src('FEE-08')}. A 4% buyer fee looks better on paper but is untested.</p>`) +
    blk('How we decide', 'One number at month 6', `<div class="path">
      <div class="pq"><div class="pqn">1</div><div class="pqb"><span class="no">Now</span><h3>Approve up to ${lakh(bud6, 1)} for months 1–6 in Kochi</h3><p>${NWC(q.reps1)} salespeople sign Kochi organisers at ${pc1(q.org_fee)} + ${pc1(q.buyer_fee)}. The amount is a ceiling on spending; fees collected are not subtracted from it.</p></div></div>
      <div class="pq"><div class="pqn">2</div><div class="pqb"><span class="no">Month 6</span><h3>Did COFEE sell ${r0(go6)} or more tickets in months 4–6?</h3><p class="pqm">About ${r0(Math.round(act6))} organisers should be live by then. The base case expects about ${r0(Math.round(t46(rr) / 10) * 10)} tickets in those three months; the aggressive case, which gets the money back by ${back(A).toLowerCase()}, about ${r0(Math.round(t46(A) / 10) * 10)}.</p>
        <div class="pqa"><div class="y"><b>Yes</b>On the aggressive path. Expand to Thiruvananthapuram and Kozhikode.</div><div class="a"><b>In between</b>Stay in Kochi, test event types and fees, check again at month 12.</div><div class="n"><b>No</b>Below ${r0(st6)}: stop, with at most ${lakh(bud6, 1)} spent.</div></div></div></div>
      <div class="pq g"><div class="pqn">3</div><div class="pqb"><span class="no">Month 12</span><h3>Repeat the check on organisers and tickets per event</h3><p>Expansion continues while both stay on the aggressive path. ${goto('scenarios', 'Scenarios')}</p></div></div></div>`);
  const sw = document.querySelector('#summary .ysw');
  sw.onclick = e => { const b = e.target.closest('[data-ys]'); if (!b) return; sw.querySelectorAll('button').forEach(z => z.classList.toggle('on', z === b)); const n = b.dataset.ys; $('yst').innerHTML = monthTable(n === 'Base' ? RB : ENGINE.run(SCN[n], M)); };
}
/* ---------- 2. market ---------- */
const NW = n => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n] || String(n);
const NWC = n => { const w = NW(n); return w[0].toUpperCase() + w.slice(1); };
const RANGE = 'The low case multiplies the lowest researched figure for every event type (fewest events, fewest tickets per event, lowest prices); the high case multiplies the highest. Because the three are multiplied, the ends are far apart. The middle figure uses the most likely value of each, and is what the model uses.';
function market() {
  const T = M.tam, Sa = M.sam, k = K(), win = k.y3.gmv;
  let lk = 0, ad = 0, rc = 0;
  M.cats.forEach(c => { const g = c.base.gmv; lk += g * c.locked; ad += g * (1 - c.locked) * (1 - c.adv); rc += g * (1 - c.locked) * c.adv * (1 - c.reach); });
  const W = x => (100 * x / T.base.gmv).toFixed(1);
  const st = (no, t, s, v, r, w, col) => `<div class="st"><div class="st-l"><span class="no">${no}</span><b>${t}</b><small>${s}</small></div><div class="st-b"><i style="width:${w}%;background:${col}"></i></div><div class="st-v"><b class="num">${v}</b><small>${r}</small></div></div>`;
  const mid = s => s.includes('not') ? 0 : s.includes('base') ? +s.match(/base ([\d.]+)/)[1] : s.split('-').map(Number).reduce((a, b) => a + b) / 2;
  const big = M.excluded.reduce((a, x) => a + mid(x[1]), 0);
  const cats = M.cats.slice().sort((a, b) => b.base.gmv - a.base.gmv);
  const y3 = RB.years[2], win3 = y3.gmv, pool = y3.pool_end, KO = [['2024', 120], ['2025', 200], ['2026', 350]];
  const evs = M.cats.map(c => ({ n: c.n, t: c.base.events, o: c.base.events * (1 - c.locked) })).sort((a, b) => b.t - a.t), emx = evs[0].t;
  $('market').innerHTML =
    head('The opportunity', `Kerala’s small events sell <em>${crore(Sa.base.gmv, 1)}</em> of tickets a year with no platform built for them.<span>COFEE Events already has the product. The question is whether selling it to these organisers is worth investing in.</span>`, '') +
    `<section class="blk"><div class="mk4">
      <div><small>Small and mid-sized paid events, all Kerala</small><b class="num">${crore(T.base.gmv, 1)}</b><span>of tickets a year, ${r0(Math.round(T.base.events / 10) * 10)} events</span></div>
      <div class="on"><small>Open to COFEE in Kochi, Thiruvananthapuram, Kozhikode</small><b class="num">${crore(Sa.base.gmv, 1)}</b><span>${r0(Math.round(Sa.base.events / 10) * 10)} events, ${r0(Math.round(Sa.base.tickets / 1000) * 1000)} tickets sold online</span></div>
      <div><small>Organisers selling those tickets</small><b class="num">${r0(Sa.base.orgs)}</b><span>in the 3 cities, with no platform deal</span></div>
      <div><small>Organisers COFEE can realistically win</small><b class="num">~${r0(Math.round(pool / 5) * 5)}</b><span>across Kerala by year 3, at ${pc1(PB.org_fee)} + ${pc1(PB.buyer_fee)}</span></div></div></section>` +
    `<section class="blk"><div class="pq3">
      <div><span class="no">The problem</span><h3>Two bad options for organisers</h3><p>BookMyShow and District take about <b>10–12%</b>. The alternative, Instagram DMs and UPI screenshots, looks unofficial while Kerala Police warn about fake ticket pages. Townscript, the cheap middle option, has shut down. ${src('CMP-40 CMP-33 CMP-01')}</p></div>
      <div><span class="no">What we want to do</span><h3>Sell COFEE Events at ${pc1(PB.org_fee + PB.buyer_fee)}</h3><p>${pc1(PB.org_fee)} from the organiser and a ${pc1(PB.buyer_fee)} booking fee, the same fee Kerala buyers already pay on TicketCookie. Event page, QR tickets on WhatsApp, entry scanning and payouts are already built. ${src('COF-08 COF-09 OPS-01')}</p></div>
      <div class="q"><span class="no">The question</span><h3>Is it worth investing in?</h3><p>That depends on how big the open market is, how much of it COFEE can win, and what it costs. This page sizes the market. ${goto('summary', 'Our answer')}</p></div>
    </div></section>` +
    blk('From the whole market to COFEE’s share', 'Ticket sales a year', `
      ${st('Total', 'Small and mid-sized paid events', 'All Kerala. Big concerts, sport, the Biennale and IFFK left out (about ₹' + Math.round(big) + ' cr, on their own ticketing deals)', crore(T.base.gmv, 1), tip(`low–high case: ${crore(T.low.gmv, 0)}–${crore(T.high.gmv, 0)}`, RANGE), 100, 'var(--panel2)')}
      <div class="st-gap">Minus <b>${crore(lk, 1)}</b> tied to a platform, <b>${crore(ad, 1)}</b> sold at the door, <b>${crore(rc, 1)}</b> outside the 3 launch cities.</div>
      ${st('Open', 'Open to COFEE', `${r0(Sa.base.orgs)} organisers selling online in the 3 cities with no platform deal`, crore(Sa.base.gmv, 1), tip(`low–high case: ${crore(Sa.low.gmv, 1)}–${crore(Sa.high.gmv, 0)}`, RANGE), W(Sa.base.gmv), 'var(--go2)')}
      ${st('COFEE', 'Through COFEE in year 3', `about ${r0(y3.active_end)} organisers across Kerala, base case`, crore(win3, 1), `${Math.round(100 * win3 / Sa.base.gmv)}% of the 3-city open market`, W(win3), 'var(--goT)')}`) +
    `<section class="blk"><div class="two2">
      <div><div class="hd"><h2>Events a year, by type</h2><span class="eyebrow">All Kerala</span></div>
        <div class="evb">${evs.map(e => `<div class="r"><span>${esc(e.n)}</span><div class="t"><i class="a" style="width:${100 * e.t / emx}%"></i><i class="o" style="width:${100 * e.o / emx}%"></i></div><b class="num">${r0(e.t)}</b></div>`).join('')}</div>
        <div class="lg"><span><i class="o"></i>open to COFEE</span><span><i class="a"></i>tied to a platform</span></div>
        <p class="say">Workshops are the most frequent, but sell 10–20 tickets each. Concerts, comedy and summits carry most of the ticket value. The Fort Kochi count is Cochin Cultural Centre’s daily tourist shows, mostly sold at the door.</p></div>
      <div><div class="hd"><h2>Kochi events visible online</h2><span class="eyebrow">At least, by year</span></div>
        <div class="kob">${KO.map(k => `<div><b class="num">${k[1]}+</b><i style="height:${100 * k[1] / 350}%"></i><small>${k[0]}</small></div>`).join('')}</div>
        <p class="say">Paid one-off events in Kochi we could see on BookMyShow archives, IndiaEve, Kochi2go and organisers’ own pages, outside workshops and tourist shows. These are floors: no source lists everything, and more of the market is online each year. ${src('KOC-01 KOC-02 KOC-04 KOC-07')}</p></div></div></section>` +
    `<section class="blk"><div class="hd"><h2>The detail</h2><span class="eyebrow">Open any part</span></div>` +
    fold('How we sized it: ticket sales by event type', `<p class="pre2">For each event type: work out total ticket sales, then take away, in rupees, the three parts COFEE cannot reach. What is left is open to COFEE.</p>
      <div class="tw"><table class="calc msz">
      <thead><tr><th rowspan="2">Event type</th><th class="r" rowspan="2">Events a year<br><small>× tickets × price</small></th><th class="r" rowspan="2">Total ticket sales</th><th class="c3" colspan="3">Take away</th><th class="r" rowspan="2">Open to COFEE</th></tr>
      <tr><th class="r">Locked to a platform<small>presented or contracted</small></th><th class="r">Sold at the door<small>no online sale to take a fee on</small></th><th class="r">Outside the 3 cities<small>Kochi, Thiruvananthapuram, Kozhikode</small></th></tr></thead>
      <tbody>${cats.map(c => { const g = c.base.gmv, l1 = g * c.locked, l2 = (g - l1) * (1 - c.adv), l3 = (g - l1 - l2) * (1 - c.reach);
        return `<tr><td>${esc(c.n)} ${src(c.ids)}</td><td class="r">${r0(c.base.events)}<br><small>× ${r0(c.base.tix)} × ${rs(c.base.price)}</small></td><td class="r">${crore(g, 2)}</td><td class="r neg">− ${crore(l1, 2)}</td><td class="r neg">− ${crore(l2, 2)}</td><td class="r neg">− ${crore(l3, 2)}</td><td class="r"><b>${crore(c.base.sam_gmv, 2)}</b></td></tr>`; }).join('')}
      <tr class="tot"><td>All event types</td><td class="r">${r0(T.base.events)}</td><td class="r">${crore(T.base.gmv, 1)}</td><td class="r">− ${crore(lk, 1)}</td><td class="r">− ${crore(ad, 1)}</td><td class="r">− ${crore(rc, 1)}</td><td class="r">${crore(Sa.base.gmv, 1)}</td></tr></tbody></table></div>
      <p class="say">Events here are for all Kerala: the 3-city count below, divided by the 3 cities’ share. Event counts come from listings on BookMyShow, District, TicketCookie, IndiaEve and organisers’ own pages, scaled to a year. “Locked to a platform” is the part a platform presents itself or holds by contract. Low and high cases for every number are in the ${goto('evidence', 'Evidence tab')}</p>`) +
    fold('How sure are we: every count and its sources', (() => {
      const N = M.need, CONF = { comedy: ['Counted', 'e'], runs: ['Counted', 'e'], tourist: ['Counted', 'e'], concert: ['Seen, then scaled', 'a'], conf: ['Seen, then scaled', 'a'], club: ['Seen, then scaled', 'a'], workshop: ['Seen, then scaled', 'a'], nye: ['Seen for one night', 'a'], arts: ['Estimate', 'r'], fair: ['Estimate', 'r'], college: ['Estimate', 'r'] };
      const rows = M.cats.slice().sort((a, b) => b.base.sam_gmv - a.base.sam_gmv);
      const tot3 = M.cats.reduce((a, c) => a + c.base_c3, 0);
      const kochi = Math.round(N.base_paid_year * 0.58 / 10) * 10;
      return `<p class="pre2" style="margin-top:0">Every count below starts from events actually listed: ticket platforms, their archived pages, and organisers’ own calendars. Each number opens its sources when clicked.</p>
      <div class="tw"><table class="calc"><thead><tr><th>Paid one-off events in Kochi we can see in public records</th><th class="r">2024</th><th class="r">2025</th><th class="r">2026</th></tr></thead><tbody>
        <tr><td>Kochi events shown at once on BookMyShow (archived pages) ${src('KOC-02')}</td><td class="r">about 10</td><td class="r">about 17</td><td class="r">about 29</td></tr>
        <tr><td>Kochi events on IndiaEve, a local platform ${src('KOC-04')}</td><td class="r">–</td><td class="r">51</td><td class="r">188</td></tr>
        <tr><td>Paid comedy shows by one Kochi room, Spotlight Socials ${src('KOC-07')}</td><td class="r">about 70</td><td class="r">80–100</td><td class="r">80–100</td></tr>
        <tr><td>Kochi events listed in one month, Kochi2go (November 2026) ${src('KOC-01')}</td><td class="r">–</td><td class="r">–</td><td class="r">216, of which 52 priced</td></tr>
        <tr class="tot"><td>At least this many paid events in Kochi, outside workshops and daily tourist shows</td><td class="r">about 120</td><td class="r">about 200</td><td class="r">about 350</td></tr></tbody></table></div>
      <p class="say">No source counts every event, so these are floors: each platform shows only part of the market, and the floor rises partly because more of it is now online. Our model uses about ${r0(N.base_paid_year)} such events across the 3 cities, about ${r0(kochi)} of them in Kochi, which matches the 2026 floor. ${src('KOC-02 KOC-03 KOC-04 KOC-05 KOC-06 KOC-07 KOC-08')}</p>
      <div class="tw"><table class="calc sure2"><thead><tr><th>Event type</th><th class="r">Paid events a year<small>in the 3 cities</small></th><th>How we got the count</th><th class="r">Paid tickets per event</th><th class="r">Ticket price</th><th class="r">Open to COFEE<small>ticket sales a year</small></th><th>How sure</th></tr></thead><tbody>
        ${rows.map(c => `<tr><td><b>${esc(c.n)}</b></td><td class="r">${srcn(r0(c.base_c3), c.ev_ids)}<br><small>${r0(c.low_c3)}–${r0(c.high_c3)}</small></td><td class="x">${esc(c.basis)}</td><td class="r">${srcn(r0(c.base.tix), c.tix_ids)}<br><small>${esc(c.tbasis)}</small></td><td class="r">${srcn(rs(c.base.price), c.pr_ids)}<br><small>${rs(c.low.price)}–${rs(c.high.price)}</small></td><td class="r"><b>${crore(c.base.sam_gmv, 2)}</b></td><td><span class="cf ${CONF[c.k][1]}">${CONF[c.k][0]}</span></td></tr>`).join('')}
        <tr class="tot"><td>All</td><td class="r">${r0(tot3)}</td><td class="x">${r0(N.base_paid_year)} outside workshops and daily tourist shows</td><td></td><td></td><td class="r">${crore(Sa.base.gmv, 1)}</td><td></td></tr></tbody></table></div>
      <p class="say">Open to COFEE = events × tickets × price, minus the share locked to a platform and the share sold at the door. Prices are observed on live listings; tickets per event come from venue sizes, class sizes and race results, because few organisers publish sales.</p>
      <div class="ck4s" style="margin-top:16px">
        <div class="ck4"><span class="no">Listings check</span><h3>Events listed at one moment</h3><b class="num">${srcn('159', 'SUP-01 SUP-02 SUP-03')}</b><p>Upcoming events listed in Kochi (92), Thiruvananthapuram (43) and Kozhikode (24) on one aggregator on 11 December, free ones included. December and January hold about 18–29% of a year’s events, so that is roughly 550–880 listed a year. Our count: ${r0(N.base_paid_year)} paid events outside workshops and daily shows. ${src('SUP-62')}</p></div>
        <div class="ck4"><span class="no">Top-down check</span><h3>India’s live events, scaled to Kerala</h3><b class="num">${srcn('₹43–130 cr', 'DEM-17 MOD-13 DEM-47')}</b><p>₹14,500 cr of organised live events in India × 20–30% from tickets × Kerala’s 1.5–3% share. Ours: ${crore(T.base.gmv, 0)} for small events in all Kerala + about ₹${Math.round(big)} cr of big events we left out = about ₹${Math.round(T.base.gmv / 1e7 + big)} cr, inside the range.</p></div>
        <div class="ck4"><span class="no">Organiser check</span><h3>Registered event promoters</h3><b class="num">${srcn('289', 'SUP-32')}</b><p>Kerala companies registered as promoters of performing arts and events, before counting informal organisers. We count ${r0(Sa.base.orgs)} organisers selling online in the 3 cities with no platform deal.</p></div></div>
      <div class="sure" style="margin-top:16px">
        <div class="rg"><small>Total market, all Kerala (TAM)</small><div class="rgb"><i style="left:${100 * Math.log(T.low.gmv / 1e7) / Math.log(200)}%;right:${100 - 100 * Math.log(T.high.gmv / 1e7) / Math.log(200)}%"></i><b style="left:${100 * Math.log(T.base.gmv / 1e7) / Math.log(200)}%"></b></div><p><b class="num">${crore(T.base.gmv, 1)}</b> on our count, within ${crore(T.low.gmv, 1)}–${crore(T.high.gmv, 0)}</p></div>
        <div class="rg"><small>Open to COFEE, 3 cities (SAM)</small><div class="rgb"><i style="left:${100 * Math.log(Sa.low.gmv / 1e7) / Math.log(200)}%;right:${100 - 100 * Math.log(Sa.high.gmv / 1e7) / Math.log(200)}%"></i><b style="left:${100 * Math.log(Sa.base.gmv / 1e7) / Math.log(200)}%"></b></div><p><b class="num">${crore(Sa.base.gmv, 1)}</b> on our count, within ${crore(Sa.low.gmv, 1)}–${crore(Sa.high.gmv, 0)}</p></div></div>
      <div class="edge"><b>What this means:</b> the open market is real but small. About ${r0(Sa.base.orgs)} organisers sell online with no platform deal, and COFEE can realistically win about ${r0(Math.round(pool / 5) * 5)} across Kerala. How many tickets each of them sells through COFEE is what decides whether the investment comes back. ${goto('revenue', 'Financial model')}</div>`; })()) +
    `</section><section class="blk"><div class="nx"><div><span class="no">So</span><p>There is about ${crore(Sa.base.gmv, 1)} a year of tickets no platform has locked up in Kochi, Thiruvananthapuram and Kozhikode, sold by ${r0(Sa.base.orgs)} organisers. COFEE can realistically win about ${r0(Math.round(pool / 5) * 5)} organisers across Kerala. The next page sets out what that is worth and what it takes.</p></div>${goto('summary', 'Our answer')}</div></section>`;
}

/* ---------- 3. where we win ---------- */
const WHY = {
  comedy: 'Sell out to their own Instagram followers, run shows every week, and many take payment by link today.',
  workshop: 'Run many sessions a month and sell through Instagram or BookMyShow. Quick to set up on COFEE.',
  runs: 'One or two races a year, but hundreds of runners each. Need a sign-up page; several used Townscript, which has shut.',
  club: 'Pre-sold nights every week, but some venues are already tied to an app.',
  arts: 'Regular shows with loyal audiences. Often sold by the venue, so we win them venue by venue.',
  tourist: 'Shows every day, but most tickets are sold by hotels and at the door.',
  conf: 'Higher ticket prices, but fewer events. Organisers want invoices and passes, so it takes a relationship.',
  concert: 'Bigger shows, but promoters often have platform deals or present with TicketCookie or District.',
  nye: 'Big tickets once a year. Venues and platforms compete hard for them.',
  fair: 'Low prices, and most tickets are bought at the gate.',
  college: 'Cheap passes, and the fest committee changes every year.' };
const TIERS = [['Easier', 'Start here', 'var(--go)'], ['Needs a relationship', 'Win with time', 'var(--amber)'], ['Hard or low value', 'Take if they come', 'var(--mute)']];
function win() {
  const k = K(), rows = somByCat(), O = B.orgs, rate = M.per_ticket_1000.Base.contrib / 1000;
  const by = t => rows.filter(r => r.c.tier === t[0]);
  const sum = (a, f) => a.reduce((s, r) => s + r[f], 0);
  const first = by(TIERS[0]);
  $('win').innerHTML =
    head('Which organisers do we sell to?', `<em>Start with comedy, workshops and runs.</em><span>They bring their own crowds.</span>`,
      `We looked at all eleven types of event, and at how likely each of the <b>60 organisers we researched</b> is to switch. That gives about <b>${Math.round(k.cap)} organisers</b> COFEE can realistically win. The <b>${Math.round(sum(first, 'w'))} in the easier group</b> already sell to their own followers, and most run events every week or month.`) +
    realEvents(k) +
    blk('Three groups, by how winnable they are', 'Organisers COFEE can win · COFEE ticket sales a year', `<div class="tier3">${TIERS.map(t => { const r = by(t); return `<div style="--c:${t[2]}"><div class="tt"><b>${t[0]}</b><span>${t[1]}</span></div>
        <div class="tn2"><div><b class="num">${Math.round(sum(r, 'w'))}</b><small>organisers</small></div><div><b class="num">${crore(sum(r, 'gmv'), 1)}</b><small>ticket sales a year</small></div></div>
        <ul>${r.sort((a, b) => b.w - a.w).map(x => `<li><span>${esc(x.c.n)}</span><b>${Math.round(x.w)}</b></li>`).join('')}</ul></div>`; }).join('')}</div>
      <p class="say"><b>The easier group gives the most organisers. The relationship group brings the most money</b>, because summits and concerts sell bigger, pricier tickets. So salespeople open with the easier group to build a base fast, and work on the relationship group in parallel.</p>`) +
    blk('Every type of event, and why it is or is not winnable', 'Ticket sales through COFEE in a full year', `<div class="tw"><table class="calc why">
      <thead><tr><th>Event type</th><th>Why</th><th class="r">Organisers in the open market</th><th class="r">× Chance we win one</th><th class="r">= Organisers we can win</th><th class="r">Ticket sales through COFEE</th></tr></thead>
      <tbody>${TIERS.map(t => `<tr class="grp"><td colspan="6"><i style="background:${t[2]}"></i>${t[0]}</td></tr>` + by(t).sort((a, b) => b.gmv - a.gmv).map(r => `<tr><td><b>${esc(r.c.n)}</b></td><td class="x">${WHY[r.c.k]}</td><td class="r">${r0(r.c.base.sam_orgs)}</td><td class="r">${Math.round(r.c.win * 100)}%<small>from ${r.c.named} named</small></td><td class="r"><b>${Math.round(r.w)}</b></td><td class="r">${money(r.gmv)}</td></tr>`).join('')).join('')}
      <tr class="tot"><td>All</td><td></td><td class="r">${r0(M.sam.base.orgs)}</td><td class="r">${Math.round(100 * k.cap / M.sam.base.orgs)}%</td><td class="r">${Math.round(k.cap)}</td><td class="r">${crore(k.y3.gmv, 1)}</td></tr></tbody></table></div>
      <p class="say">“Chance we win one” is the average of how well the organisers we researched in that category fit COFEE: a strong fit counts as 70%, a good fit 50%, medium 30%, weak 15%, poor 5%. Overall it comes to about one in three, in line with a separate estimate that about 40 of Kerala’s 120 regular organisers would switch. ${goto('evidence', 'Every organiser we researched is on the Evidence tab')}</p>`) +
    `<div class="edge"><b>Where we draw the line.</b> Vineeth Sreenivasan’s Kochi concert (₹499–3,499, 1,500–3,000 seats) is the kind of show we leave out. TicketCookie, the ticketing arm of the Manorama group, presents it itself. Big concerts like this are already outside the ${crore(M.tam.base.gmv, 1)} market we count. ${src('EXM-01 CAT-08 CAT-10')}</div>` +
    fold(`All ${O.length} organisers we researched, with sources`, `<div class="row"><div class="seg" id="ofit"></div><input class="q" id="oq" placeholder="Search name, city or segment"></div><div class="tw scroll" style="margin-top:10px"><table id="orgtab"></table></div><div class="note">“COFEE fit” is our judgement of how likely COFEE is to win the organiser at a fee well below the incumbents’, based on the evidence in the row.</div>`);
  const fitK = f => f.startsWith('High') ? 'H' : f.startsWith('Medium-High') ? 'MH' : f.startsWith('Medium') ? 'M' : f.startsWith('Low-Medium') ? 'LM' : 'L';
  let fit = 'top', q = '';
  const draw = () => {
    const ord = { H: 0, MH: 1, M: 2, LM: 3, L: 4 };
    const rs_ = O.filter(o => (fit === 'all' || (fit === 'top' ? ['H', 'MH'].includes(fitK(o.fit)) : fitK(o.fit) === fit)) && (!q || (o.name + o.city + o.seg + o.grp).toLowerCase().includes(q))).sort((a, c) => ord[fitK(a.fit)] - ord[fitK(c.fit)]);
    $('orgtab').innerHTML = `<thead><tr><th>Organiser</th><th>Segment</th><th>City</th><th>Events a year</th><th>Prices seen</th><th>Sells tickets through</th><th>COFEE fit</th></tr></thead><tbody>${rs_.map(o => `<tr>
      <td><b>${esc(o.name)}</b> ${src(o.id)}</td><td>${esc(o.grp)}</td><td>${esc(o.dist === 'Ernakulam' ? 'Kochi' : o.dist)}</td>
      <td>${esc(o.events.split('(')[0].replace(/method:.*/, '').trim())}</td><td class="x">${esc(o.prices.slice(0, 90))}</td><td class="x">${esc(o.method.slice(0, 110))}</td>
      <td><span class="fit ${fitK(o.fit)}">${esc(o.fit.split(':')[0])}</span><div class="x">${esc((o.fit.split(':')[1] || '').slice(0, 120))}</div></td></tr>`).join('')}</tbody>`;
  };
  const cnt = kk => O.filter(o => kk === 'all' || (kk === 'top' ? ['H', 'MH'].includes(fitK(o.fit)) : fitK(o.fit) === kk)).length;
  seg($('ofit'), [['top', `Best fit (${cnt('top')})`], ['M', `Medium (${cnt('M')})`], ['LM', `Low-medium (${cnt('LM')})`], ['all', `All ${O.length}`]], 'top', v => { fit = v; draw(); });
  $('oq').oninput = e => { q = e.target.value.toLowerCase(); draw(); };
}

/* ---------- real events (Who we sell to) ---------- */
function realEvents(k) {
  const rate = per_ticket_js(1000, PB).keep / 1000;
  const EV5 = [
    { n: 'OCHA Festival, Volume III', who: 'Saina Music Indie with Pacayafog', where: 'Kochi · two days', t: [10000, 10000], tl: 'about 10,000 fans', p: [700, 800], via: 'Insider in 2024. The next edition (23–24 Jan 2027) is listed, with no platform we could confirm.', why: 'A Kerala promoter with one big event a year and no platform deal.', fit: 'Medium', ids: 'ORL-11 DEM-28' },
    { n: 'Mentalist Aathi, “Insomnia”', who: 'Touring stage show', where: 'Thrissur, Thiruvananthapuram, Kozhikode · 24–36 shows a year', t: [7200, 18000], tl: '300–500 seats a show', p: [1200, 1400], via: 'IndiaEve. Thrissur’s Platinum, Gold and Silver seats sold out.', why: 'Already off BookMyShow and District, sells tiered seats, tours our three cities.', fit: 'High', ids: 'ORL-06' },
    { n: 'Kochi Spice Coast Marathon', who: 'Soles of Cochin running club', where: 'Kochi · one race a year', t: [3000, 8000], tl: '8,000+ across formats in 2024; 2,268 half and full finishers in 2026', p: [900, 1200], via: 'Its own sign-up portal, and IndiaEve.', why: 'Needs a sign-up page with T-shirt sizes and runner lists, which COFEE Events already does.', fit: 'Medium', ids: 'EXM-02 EXM-03 ORL-46 COF-11' },
    { n: 'Huddle Global 2025', who: 'Kerala Startup Mission', where: 'Thiruvananthapuram · December', t: [800, 1100], tl: '3,000+ startups attended; paid passes estimated from ticket value', p: [6000, 8000], g: [6.5e6, 6.5e6], via: 'KSUM’s own ticket site.', why: 'High-value passes that need GST invoices. Won through a relationship, not a cold call.', fit: 'Relationship', ids: 'LRG-53 LRG-54 LRG-61 OPS-17' },
    { n: 'Spotlight Socials comedy', who: 'Comedy room', where: 'Kochi · about 100 shows a year', t: [4000, 8000], tl: '40–80 tickets a show', p: [350, 450], via: 'BookMyShow, its own Razorpay link and a WhatsApp group for early birds.', why: 'Kochi’s busiest comedy organiser, already selling around BookMyShow.', fit: 'High', ids: 'ORL-01' }]
    .map(e => ({ ...e, g: e.g || [e.t[0] * e.p[0], e.t[1] * e.p[1]] })).sort((a, b) => ({ High: 0, Medium: 1, Relationship: 2 })[a.fit] - ({ High: 0, Medium: 1, Relationship: 2 })[b.fit]);
  const tot = i => EV5.reduce((a, e) => a + e.g[i], 0);
  const rng = (a, b, f) => a === b ? f(a) : `${f(a)}–${f(b)}`;
  return blk('Five real events, the kind we sell to', 'If all their tickets went through COFEE', `<div class="ev5">${EV5.map(e => `<article class="evc">
      <div class="evh"><span class="fit2 ${e.fit === 'High' ? 'h' : e.fit === 'Medium' ? 'm' : 'r'}">${e.fit === 'Relationship' ? 'Needs a relationship' : e.fit + ' fit'}</span>${src(e.ids)}</div>
      <h3>${e.n}</h3><div class="evw">${e.who} · ${e.where}</div>
      <div class="evn"><div><b class="num">${rng(e.t[0], e.t[1], r0)}</b><small>tickets a year</small></div><div><b class="num">${rng(e.g[0], e.g[1], money)}</b><small>ticket sales</small></div><div class="k"><b class="num">${rng(e.g[0] * rate, e.g[1] * rate, money)}</b><small>COFEE keeps</small></div></div>
      <p class="evt">${e.tl}. ${rs(e.p[0])}–${rs(e.p[1])} a ticket.</p>
      <dl><dt>Sells through today</dt><dd>${e.via}</dd><dt>Why we can win it</dt><dd>${e.why}</dd></dl></article>`).join('')}</div>
    <div class="evs"><div><small>All five, ticket sales a year</small><b class="num">${money(tot(0))}–${money(tot(1))}</b></div><div><small>COFEE would keep</small><b class="num">${money(tot(0) * rate)}–${money(tot(1) * rate)}</b></div><div><small>Organisers would save against BookMyShow</small><b class="num">${money(tot(0) * .1)}–${money(tot(1) * .1)}</b></div></div>
    <p class="say">COFEE keeps about ${(rate * 100).toFixed(1)}% of ticket sales after payment and refund costs. The plan does not count on landing these five: it assumes the average organiser sells ${Math.round(k.tpe)} tickets per event through COFEE. Landing two of them would put us ahead of plan. Ticket counts come from sell-outs, race results and venue sizes, so they are ranges.</p>`);
}

/* ---------- 4. why they switch ---------- */
function capture() {
  const k = K(), I = k.I, s = k.s, newPerM = I.reps * I.sign_rate;
  const cac = (I.reps * I.rep_cost + I.mkt + newPerM * (I.referral * I.ref_share + I.incentive + I.launch)) / newPerM, perOrg = k.yl.contrib;
  const yr = [0, 1, 2].map(i => Y('Base', i));
  const cb = (l, v, w, c, note) => `<div class="cbr"><span>${l}</span><div class="t"><i style="width:${w}%;background:${c}"></i></div><b class="num">${v}</b>${note ? `<small>${note}</small>` : ''}</div>`;
  const tk = v => v ? '<span class="yes">Yes</span>' : '<span class="no2">No</span>';
  $('capture').innerHTML =
    head('Why would an organiser switch to COFEE, and how do we reach them?', `<em>They keep more, and they look like a real event.</em><span>${NWC(I.reps)} salespeople sign about ${(s.years[0].onb / 12 / I.reps).toFixed(1)} organisers a month each in year 1: Kochi first, then Thiruvananthapuram and Kozhikode, then the other Kerala cities, each as soon as the last is signed.</span>`,
      `Organisers who sell through BookMyShow or District give up a large commission. Those who sell by Instagram DM, UPI screenshot or Google Form pay little but look unofficial, at a time when Kerala Police are warning buyers about fake ticket pages. COFEE sits between the two.`) +
    blk('Three reasons to switch', '', `<div class="sw3">
      <div class="swc"><span class="no">01</span><h3>They keep more of every ticket</h3><p>What an organiser gives up on a ₹1,000 ticket, before GST.</p>
        ${cb('BookMyShow', '~₹120', 100, '#C9CED6', 'as reported by performers')}${cb('District', '~₹104', 87, '#C9CED6', 'blended, from its filings')}${cb('COFEE', '₹' + Math.round(1000 * PB.org_fee), Math.round(100 * PB.org_fee / 0.12), 'var(--go)')}
        <div class="sws">${src('CMP-40 ORG-05 CMP-65')}</div></div>
      <div class="swc"><span class="no">02</span><h3>They look like a real event</h3><p>Against an Instagram DM and a UPI screenshot, COFEE Events gives them:</p>
        <ul class="ck2"><li>An event page with date, venue and prices</li><li>A QR ticket sent on WhatsApp and SMS</li><li>Entry scanning at the gate</li><li>An attendee list and payouts in one place</li></ul>
        <p class="swf">Kerala Police warned buyers about fake Instagram ticket pages in September 2026, and Kochi police caught a fake ISL ticket site. A proper page is what buyers trust. ${src('COF-08 COF-09 COF-11 ORG-03 ORG-04')}</p></div>
      <div class="swc"><span class="no">03</span><h3>Some have to move anyway</h3><p>Townscript has shut down. Kerala races and summits that used it, such as the Golden Peak Half Marathon and Kochi Duskathon, need a new tool for their next event.</p>
        <p class="swf">Buyers already pay a 3% booking fee on TicketCookie in Kerala, so ours is not new to them. ${src('CAT-29 ORL-43 ORL-47 ORL-48 OPS-01')}</p></div></div>`) +
    blk('Why organisers use BookMyShow today', 'And whether COFEE can match each reason', `<div class="tw"><table class="calc bms"><thead><tr><th>Reason</th><th>What the research shows</th><th>Can COFEE match it?</th></tr></thead><tbody>
      <tr><td><b>Buyers browse there</b><small>discovery, the main reason</small></td><td class="x">BookMyShow is in 700+ towns and spent about ₹96 cr on advertising in FY25; District passed 6.5 million downloads. Performers say reaching audiences through BookMyShow is the cost they pay. ${src('CMP-57 GTM-45 CMP-61 CMP-41')}</td><td><span class="fit2 r">No</span><small>COFEE cannot buy this reach. It should sell to organisers whose buyers already come from their own Instagram and WhatsApp, and expect others to keep BookMyShow for discovery and use COFEE alongside it, as Spotlight Socials already mixes BookMyShow, its own payment link and WhatsApp. ${src('ORL-01')}</small></td></tr>
      <tr><td><b>A name buyers trust</b><small>at checkout</small></td><td class="x">Kerala Police warned about fake Instagram ticket pages in 2026, and Kochi police caught a fake ISL ticket site. ${src('ORG-03 ORG-04 DEM-21')}</td><td><span class="fit2 m">Partly</span><small>A proper event page and QR ticket beat a DM and UPI screenshot, but COFEE is not a name buyers know. The organiser’s own name carries most of the trust.</small></td></tr>
      <tr><td><b>Big-event operations</b><small>gates, exclusive deals</small></td><td class="x">BookMyShow ran IPL gate management and holds ISL clubs; District has exclusive deals with NODWIN (Comic Con, NH7 Weekender) and IPL teams. ${src('GTM-65 CMP-19 CMP-20')}</td><td><span class="fit2 r">No, and not needed</span><small>Big concerts, sport and festivals are left out of COFEE’s market for this reason.</small></td></tr>
      <tr><td><b>Payouts and terms</b><small>when the money arrives</small></td><td class="x">District pays on an agreed settlement day and can claw back if an event is not held; Insider paid the week after the event. Neither BookMyShow nor District publishes its commission or payout terms. ${src('CMP-53 CMP-54 DEM-12')}</td><td><span class="fit2 h">Yes</span><small>If COFEE publishes its fee and pays out soon after each event. That is COFEE’s decision; it is not tested yet.</small></td></tr></tbody></table></div>
      <p class="say"><b>Distribution is the one thing COFEE cannot offer.</b> So the case rests on organisers who bring their own buyers, mostly small workshop, comedy, music and arts organisers, and on the fee and payout terms. It does not rest on COFEE bringing new buyers to events.</p>`) +
    blk('A ₹1,000 ticket: who pays what', 'Per ticket', `<div class="tw"><table class="calc cmp3"><thead><tr><th></th><th class="r hl">COFEE</th><th class="r">BookMyShow</th><th class="r">Payment link only</th></tr></thead><tbody>
      <tr><td>Buyer pays</td><td class="r hl"><b>₹${(1000 + 1000 * PB.buyer_fee * 1.18).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b><small>₹1,000 + ₹${Math.round(1000 * PB.buyer_fee)} fee + ₹${(1000 * PB.buyer_fee * 0.18).toFixed(2)} GST</small></td><td class="r">₹1,000 + a fee<small>BookMyShow sets it; not published</small></td><td class="r">₹1,000</td></tr>
      <tr><td>Organiser gives up</td><td class="r hl">₹${(1000 * PB.org_fee * 1.18).toFixed(2)}<small>₹${Math.round(1000 * PB.org_fee)} + ₹${(1000 * PB.org_fee * 0.18).toFixed(2)} GST</small></td><td class="r">~₹141.60<small>~₹120 + ₹21.60 GST</small></td><td class="r">₹23.60<small>Razorpay 2% + GST</small></td></tr>
      <tr><td>The platform earns<small>before GST</small></td><td class="r hl"><b>₹${Math.round(1000 * (PB.org_fee + PB.buyer_fee))}</b><small>₹${Math.round(1000 * PB.buyer_fee)} from the buyer + ₹${Math.round(1000 * PB.org_fee)} from the organiser</small></td><td class="r">~₹120 + the buyer fee</td><td class="r">₹20<small>the payment company</small></td></tr>
      <tr class="tot"><td>Organiser receives</td><td class="r hl">₹${(1000 - 1000 * PB.org_fee * 1.18).toFixed(2)}</td><td class="r">~₹858.40</td><td class="r">₹976.40</td></tr>
      <tr><td>Event page, QR tickets, entry scanning</td><td class="r hl">${tk(1)}</td><td class="r">${tk(1)}</td><td class="r">${tk(0)}</td></tr>
      <tr><td>Who brings the buyers</td><td class="r hl">The organiser</td><td class="r">The organiser, plus the app</td><td class="r">The organiser</td></tr></tbody></table></div>
      <div class="qa"><h3>Does ${pc1(PB.org_fee)} + ${pc1(PB.buyer_fee)} put ₹${Math.round(1000 * (PB.org_fee + PB.buyer_fee))} on a ₹1,000 ticket?</h3><p>Not on the buyer alone. The buyer sees <b>₹${Math.round(1000 * PB.buyer_fee)}</b> more (plus GST on the fee), the same as TicketCookie’s booking fee. The <b>₹${Math.round(1000 * PB.org_fee)}</b> comes out of the organiser’s side, a quarter of BookMyShow’s cut. An organiser who wants buyers to pay a flat ₹1,000 can take on the buyer fee too and still give up only ₹${Math.round(1000 * (PB.org_fee + PB.buyer_fee))}, half of BookMyShow.</p></div>
      <div class="qa tax"><h3>Taxes: the organiser’s, on any platform</h3><ul>
        <li><b>Ticket GST.</b> Tickets up to ₹500 are exempt. Above ₹500, 18% applies to the whole ticket. This is the organiser’s tax whichever platform they use. ${src('PAY-44 PAY-46')}</li>
        <li><b>Held back for tax: 0.6%.</b> COFEE keeps back TCS (0.5%) and TDS (0.1%), about ₹6 on ₹1,000, and pays it to the government. The organiser claims it back. ${src('FEE-06 FEE-07')}</li>
        <li><b>Kerala entertainment tax.</b> Local bodies can levy it on ticketed shows: Maradu municipality demanded ₹1.24 L on a 1,020-seat ₹600 concert, a case that went to the High Court. It is the organiser’s liability, but we need a legal view before launch. ${src('PAY-52 PAY-53')}</li>
        <li><b>GST on COFEE’s fees.</b> 18% on top of the 2% and 3%, passed to the government. It is not COFEE’s revenue. ${src('FEE-03')}</li></ul></div>`) +
    blk('Where the salespeople find them', '', `<ul class="li two">
      <li><b>Instagram and WhatsApp.</b> Comedy rooms, workshop cafés and dance socials that post every show and take bookings by payment link.</li>
      <li><b>Running clubs.</b> Race organisers who need a sign-up page, starting with those left by Townscript.</li>
      <li><b>Venues.</b> Cafés, auditoriums and cultural centres that host many organisers. One venue can lead to several.</li>
      <li><b>Colleges and communities.</b> Fest committees and meetup groups, approached before their season.</li>
      <li><b>Referrals and launch support.</b> ₹${r0(I.referral)} to an organiser who brings another organiser that sells, and ₹${r0(I.launch)} towards each new organiser’s first event.</li>
      <li><b>Small, targeted marketing.</b> ${rs(I.mkt)} a month of Instagram ads aimed at organisers, not ticket buyers.</li></ul>`) +
    blk('From salespeople to tickets', `Base case, ${NW(PB.reps1)} salespeople`, `<div class="chart2" id="capchart"></div>
      <div class="tw" style="margin-top:22px"><table class="calc"><thead><tr><th></th><th class="r">Year 1</th><th class="r">Year 2</th><th class="r">Year 3</th></tr></thead><tbody>
      <tr><td>Salespeople at year end</td>${yr.map(y => `<td class="r">${y.reps_end}</td>`).join('')}</tr>
      <tr><td>Organisers signed in the year</td>${yr.map(y => `<td class="r">${r0(y.new)}</td>`).join('')}</tr>
      <tr><td>Organisers selling with COFEE at year end</td>${yr.map(y => `<td class="r"><b>${r0(y.active_end)}</b></td>`).join('')}</tr>
      <tr><td>Events</td>${yr.map(y => `<td class="r">${r0(y.events)}</td>`).join('')}</tr>
      <tr><td>Tickets</td>${yr.map(y => `<td class="r">${r0(y.tickets)}</td>`).join('')}</tr>
      <tr><td>Ticket sales</td>${yr.map(y => `<td class="r">${crore(y.gmv, 2)}</td>`).join('')}</tr>
      <tr><td>Platform revenue</td>${yr.map(y => `<td class="r"><b>${lakh(y.fees, 1)}</b></td>`).join('')}</tr></tbody></table></div>
      <p class="say">Volume builds as organisers sign: ${r0(Math.round(yr[0].tickets / 100) * 100)} tickets in year 1, ${r0(Math.round(yr[1].tickets / 100) * 100)} in year 2. In year 3 an active organiser runs about <b>${k.yl.events.toFixed(0)} events a year</b> and sells about <b>${Math.round(k.tpe)} tickets per event</b> through COFEE, averaged across event types. About ${pctf(I.churn)} of organisers stop each month, so the salespeople keep replacing them.</p>`) +
    blk('What one organiser costs and earns', '', `<div class="bigs" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <div><div class="n num">${rs(Math.round(cac / 100) * 100)}</div><div class="l">to sign one organiser</div><div class="s">(${rs(I.reps * I.rep_cost)} salespeople + ${rs(I.mkt)} marketing + ${rs(newPerM * (I.incentive + I.launch + I.referral * I.ref_share))} incentives, launch support and referrals) ÷ ${newPerM} organisers a month</div></div>
      <div><div class="n num g">${rs(Math.round(perOrg / 100) * 100)}</div><div class="l">COFEE earns from it a year</div><div class="s">${Math.round(k.yl.events)} events × ${Math.round(k.tpe)} tickets × ₹${k.cpt.toFixed(1)} kept per ticket</div></div>
      <div><div class="n num">${(cac / (perOrg / 12)).toFixed(0)} months</div><div class="l">to earn back the cost of signing it</div><div class="s">It stays about ${Math.round(1 / I.churn)} months on average, so each organiser pays back about ${(perOrg / 12 / I.churn / cac).toFixed(1)} times</div></div></div>
      <p class="say"><b>Why three organisers a month per salesperson.</b> Field-sales teams that sign shops and restaurants in India manage 6 to 9 a month each. Event organisers are fewer and harder to catch, so we plan on half of that. ${src('FEE-24 FEE-25')}</p>`);
  DRAW.capture = () => lineChart($('capchart'), [{ name: 'Organisers', c: '#0A7D62', v: [0].concat(s.months.slice(0, 36).map(m => m.active)) }], {
    H: 280, step: 20, fmt: v => Math.round(v), label: 'Organisers selling with COFEE by month',
    marks: [{ i: k.r.stages.three, v: s.months[k.r.stages.three - 1].active, n: '1', t: 'Thiruvananthapuram and Kozhikode open', dy: 18 }, { i: k.r.stages.cluster, v: s.months[k.r.stages.cluster - 1].active, n: '2', t: 'Other Kerala cities open', dy: 18 }],
    tip: i => `${Math.round(i ? s.months[i - 1].active : 0)} organisers · ${i ? s.months[i - 1].reps : PB.reps1} salespeople` });
}

/* ---------- 5. financial model ---------- */
const EXAMPLE = { concert: ['IndieGaga Kochi sold out; mid-size halls seat 900–5,000', 'DEM-27 SUP-58'], conf: ['Huddle Global, KSUM meetups', 'LRG-53 CAT-43'], workshop: ['Pottery, art and dance classes, 8–20 a class', 'CAT-23 CAT-24'],
  nye: ['Holiday Inn Cochin, All In Kochi, HiLITE Kozhikode', 'SUP-34 SUP-35 SUP-36'], runs: ['Spice Coast Marathon; smaller runs 300–1,000 runners', 'EXM-02 MOD-11'], club: ['Sunburn Reload Kochi sold out; 34 bars licensed to 3 a.m.', 'SUP-56 SUP-06'],
  comedy: ['Spotlight Socials, 60–80 a show', 'KOC-07'], tourist: ['Kathakali and Kalari shows, mostly booked at the door', 'KOC-09'], arts: ['Tagore Theatre (905 seats), Job Kurian from ₹599', 'SUP-28 SUP-40'],
  fair: ['Mavelicuz and Bekal Beach Fest, ₹100 entry', 'SUP-42 SUP-47'], college: ['Paid fest passes, ₹100–400', 'CAT-18'] };
function revenue() {
  $('revenue').innerHTML =
    head('The financial model', `<em>Organisers × events × tickets × price, event type by event type, month by month.</em><span>Change any input: this page, Costs and cash, and Scenarios update.</span>`,
      `Salespeople onboard organisers of each event type from the pool COFEE can win. Each organiser runs a first event a month later, then sells at the researched size, price and frequency for its type until some stop. Revenue is COFEE’s fees; ticket sales belong to organisers.`) +
    `<section class="blk"><div id="ctlwrap">${controls()}</div></section><div id="mout"></div>`;
  wireControls(); modelOut();
}
const TILES = [['events', 'Events', r0, 'Events run through COFEE by active organisers: for each event type, active organisers × events a year ÷ 12 × the season, half as many in an organiser’s first 3 months.'],
  ['tickets', 'Tickets', r0, 'For each event type, events × tickets per event through COFEE (the researched size × the share sold online ahead), less orders lost to the buyer fee; new organisers sell 75% of that for their first 6 months.'],
  ['gmv', 'Ticket sales (GMV)', v => crore(v, 2), DEF.gmv + ' For each event type: tickets × that type’s ticket price.'],
  ['rev', 'Platform revenue', v => lakh(v, 1), DEF.rev + ' Organiser fee × ticket sales (less the discount to large organisers) + buyer fee × ticket sales.'],
  ['contrib', 'Contribution', v => lakh(v, 1), DEF.contrib],
  ['opex', 'Operating costs', v => lakh(v, 1), DEF.opex],
  ['op', 'Operating profit', v => lakh(v, 1), DEF.op]];
function modelOut() {
  const el = $('mout'); if (!el) return;
  const r = R, p = P, y = r.years.slice(0, 3), ms = r.ms;
  const tr = (l, f, cls = '', sub = '', tot) => `<tr class="${cls}"><td>${l}${sub ? `<small>${sub}</small>` : ''}</td>${y.map((o, i) => `<td class="r">${f(o, i)}</td>`).join('')}<td class="r">${tot ?? ''}</td></tr>`;
  const S3 = f => sum3(r, f);
  el.innerHTML =
    blk('The result', `Showing the ${curName()}`, yearTable(r)) +
    `<section class="blk"><div class="hd"><h2>How it is calculated</h2><span class="eyebrow">Open any part</span></div>` +
    fold('Three-year totals, with each year’s share', `<div class="kps k7">${TILES.map(t => `<button class="kp kb${t[0] === 'op' ? (S3('op') < 0 ? ' neg' : ' pos') : ''}" data-t="${t[0]}"><small>${t[1]}, 3 years</small><b class="num">${t[2](S3(t[0]))}</b><span>${y.map(o => t[2](o[t[0]])).join(' · ')}</span></button>`).join('')}</div>
      <div id="kpx" class="kpx"></div><p class="say">Click a total to see how the three years add up to it.</p>`) +
    fold('Step by step, year by year: from organisers to profit', `<div class="tw"><table class="calc rvb"><thead><tr><th></th><th class="r">Year 1</th><th class="r">Year 2</th><th class="r">Year 3</th><th class="r">3 years</th></tr></thead><tbody>
      <tr class="sp"><td colspan="5"><b>Organisers</b></td></tr>
      ${tr('Organisers COFEE can win, in the cities open', o => r0(o.pool_end), '', `researched pool by event type, at these fees; Kochi first, Thiruvananthapuram and Kozhikode from month ${r.stages.three}, other Kerala cities from month ${r.stages.cluster}`)}
      ${tr('Approached', o => r0(o.approached), '', `assumes 1 in ${Math.round(1 / p.approach_conv)} approached is onboarded; sets salespeople’s workload only`, r0(S3('approached')))}
      ${tr('New organisers onboarded', o => r0(o.onb), '', `salespeople × ${p.sign_rate} a month in year 1, rising by ${p.sign_gain} a year; capped by the organisers left to win`, r0(S3('onb')))}
      ${tr('Ran a first event', o => r0(o.activated), '', `${Math.round(p.activation * 100)}% of onboarded, a month later`, r0(S3('activated')))}
      ${tr('Active at the start of the year', o => r0(o.active_start))}
      ${tr('… of whom still active at year end', o => r0(o.retained), '', 'existing organisers retained')}
      ${tr('Became inactive during the year', o => r0(o.churned), '', `${(p.churn * 100).toFixed(1)}% of active organisers a month`, r0(S3('churned')))}
      ${tr('= Active at year end', o => `<b>${r0(o.active_end)}</b>`, 'sub', 'start + first events − inactive')}
      ${tr('Sales capacity used', o => Math.round(o.used * 100) + '%', 'muted', 'onboarded ÷ what the salespeople could onboard')}
      <tr class="sp"><td colspan="5"><b>Events and tickets</b></td></tr>
      ${tr('Events by organisers in their first 3 months', o => r0(o.evNew), '', '', r0(S3('evNew')))}
      ${tr('Events by established organisers', o => r0(o.evOld), '', '', r0(S3('evOld')))}
      ${tr('= Events', o => r0(o.events), 'sub', '', r0(S3('events')))}
      ${tr('× Tickets per event', o => r0(o.tpe), '', 'average of the event types COFEE sells that year; rises as larger events join', r0(S3('tickets') / S3('events')))}
      ${tr('= Tickets', o => r0(o.tickets), 'sub', '', r0(S3('tickets')))}
      ${tr('× Average ticket price', o => rs(o.price), '', 'weighted by tickets of each event type', rs(S3('gmv') / S3('tickets')))}
      ${tr(tip('= Ticket sales (GMV)', DEF.gmv), o => crore(o.gmv, 2), '', 'belongs to organisers', crore(S3('gmv'), 2))}
      <tr class="sp"><td colspan="5"><b>Revenue and profit</b></td></tr>
      ${tr('Organiser-side revenue', o => lakh(o.org_rev, 2), '', `${pc1(p.org_fee)} of the ticket price; ${Math.round(p.big_disc * 100)}% less for large organisers`, lakh(S3('org_rev'), 2))}
      ${tr('Buyer-side revenue', o => lakh(o.buy_rev, 2), '', `${pc1(p.buyer_fee)} added to the ticket price`, lakh(S3('buy_rev'), 2))}
      ${tr(tip('= Platform revenue', DEF.rev), o => `<b>${lakh(o.rev, 2)}</b>`, 'sub', 'before GST', lakh(S3('rev'), 2))}
      ${tr('GST on the fees', o => lakh(o.gst, 2), 'muted', '18%, collected and paid to the government; not revenue or cost', lakh(S3('gst'), 2))}
      ${tr('− Payment and per-ticket costs', o => `<span class="neg">− ${lakh(o.ptc, 2)}</span>`, '', 'gateway, refunds, chargebacks, support contacts', `<span class="neg">− ${lakh(S3('ptc'), 2)}</span>`)}
      ${tr(tip('= Contribution', DEF.contrib), o => `<b>${lakh(o.contrib, 2)}</b>`, 'sub', '', lakh(S3('contrib'), 2))}
      ${tr('− Operating costs', o => `<span class="neg">− ${lakh(o.opex, 2)}</span>`, '', `every line is on ${goto('costs', 'Costs and cash')}`, `<span class="neg">− ${lakh(S3('opex'), 2)}</span>`)}
      ${tr(tip('= Operating profit', DEF.op), o => `<b class="${o.op < 0 ? 'neg' : 'pos'}">${lakh(o.op, 2)}</b>`, 'tot', '', `<b class="${S3('op') < 0 ? 'neg' : 'pos'}">${lakh(S3('op'), 2)}</b>`)}
      ${tr(tip('Cash position at year end', DEF.cash), o => lakh(ms.capital + o.cum_end, 1), '', `${lakh(ms.capital, 1)} committed + operating profit so far`)}</tbody></table></div>`) +
    fold('From ticket sales to operating profit', (() => {
      const items = [['Ticket sales (GMV)', S3('gmv'), 'g', 'belongs to organisers'], ['Platform revenue', S3('rev'), 'b', pctf(S3('rev') / S3('gmv')) + ' of ticket sales'], ['− Payment and per-ticket costs', -S3('ptc'), 'n', ''], ['= Contribution', S3('contrib'), 'b', ''],
        ['− Salespeople (salary)', -(S3('salary') + S3('statutory') + S3('travel')), 'n', ''], ['− Incentives, launch support, referrals', -(S3('inc') + S3('launch') + S3('ref')), 'n', ''], ['− Support and administration', -(S3('sup') + S3('admin')), 'n', ''], ['− Marketing', -(S3('mkt_org') + S3('mkt_con')), 'n', ''], ['− Setup and engineering', -(S3('setup') + S3('eng')), 'n', ''], ['= Operating profit', S3('op'), S3('op') < 0 ? 'n' : 'p', '']];
      const mx = Math.max(...items.slice(1).map(i => Math.abs(i[1])));
      return `<div class="brg">${items.map((i, j) => `<div class="br${j === 0 ? ' g0' : ''}"><span>${i[0]}${i[3] ? `<small>${i[3]}</small>` : ''}</span><div class="bt">${j === 0 ? '<em>not to scale: shown for reference</em>' : `<i class="${i[2]}" style="width:${Math.max(0.5, 100 * Math.abs(i[1]) / mx)}%"></i>`}</div><b class="num ${i[1] < 0 ? 'neg' : ''}">${j === 0 ? crore(i[1], 2) : lakh(i[1], 1)}</b></div>`).join('')}</div>
        <p class="say">Bars after the first share one scale. COFEE’s revenue is a small slice of ticket sales, so the first bar is not drawn to scale.</p>`; })()) +
    fold('How much of the market COFEE reaches', (() => {
      const rows = r.C.map((c, i) => { const yc = y.map(o => o.cat[i]); const acq = c.epo * p.epo_mult * (c.pool3 + c.out * p.cluster_cover) * p.pool_mult * r.U[i].acc * Math.min(1 + 2 * p.win_gain, 1 / Math.max(c.win, 0.01)); return { c, yc, acq }; }).sort((a, b) => b.yc[2].gmv - a.yc[2].gmv);
      const T = f => rows.reduce((a, x) => a + f(x), 0);
      return `<div class="tw"><table class="calc"><thead><tr><th>Event type</th><th class="r">1. Bookable events a year<small>all Kerala</small></th><th class="r">2. Open to another platform<small>not exclusive or self-presented</small></th><th class="r">3. COFEE could win<small>events a year, all organisers won</small></th><th class="r">4. Through COFEE<small>year 1 · 2 · 3</small></th><th class="r">Share of 2 by year 3</th></tr></thead><tbody>
        ${rows.map(x => `<tr><td>${esc(x.c.n)} ${src(x.c.ids)}</td><td class="r">${r0(x.c.events_all)}</td><td class="r">${r0(x.c.events_acc)}</td><td class="r">${r0(x.acq)}</td><td class="r">${x.yc.map(v => r0(v.events)).join(' · ')}</td><td class="r">${pctf(x.yc[2].events / x.c.events_acc)}</td></tr>`).join('')}
        ${M.cats.filter(c => (p.off || {})[c.k]).map(c => `<tr class="muted"><td>${esc(c.n)}</td><td class="r">${r0(c.base.events)}</td><td class="r">${r0(c.base.events * (1 - c.locked))}</td><td class="r" colspan="3">switched off in the controls</td></tr>`).join('')}
        <tr class="tot"><td>All event types sold</td><td class="r">${r0(T(x => x.c.events_all))}</td><td class="r">${r0(T(x => x.c.events_acc))}</td><td class="r">${r0(T(x => x.acq))}</td><td class="r">${[0, 1, 2].map(i => r0(T(x => x.yc[i].events))).join(' · ')}</td><td class="r">${pctf(T(x => x.yc[2].events) / T(x => x.c.events_acc))}</td></tr></tbody></table></div>
        <p class="say">Column 2 removes events tied to a platform by contract or presented by the platform itself. Column 3 is what COFEE could run if it signed every organiser it can realistically win at these fees, across all three stages of expansion. Column 4 is what the model expects in each year. ${goto('market', 'How each count was reached')}</p>`; })()) +
    fold('Where the tickets and revenue come from', (() => {
      const rows = r.C.map((c, i) => ({ c, u: r.U[i], x: y[2].cat[i], m: M.cats.find(q => q.k === c.k) })).sort((a, b) => b.x.rev - a.x.rev);
      const T = f => rows.reduce((a, v) => a + f(v), 0);
      return `<div class="tw"><table class="calc evt2"><thead><tr><th>Event type<small>real example</small></th><th class="r">Active organisers</th><th class="r">Events</th><th class="r">Tickets per event<small>through COFEE; research range</small></th><th class="r">Ticket price<small>research range</small></th><th class="r">Tickets</th><th class="r">GMV</th><th class="r">Platform revenue</th></tr></thead><tbody>
        ${rows.map(v => { const ex = EXAMPLE[v.c.k] || ['', '']; return `<tr><td><b>${esc(v.c.n)}</b><small>${ex[0]} ${src(ex[1] + ' ' + v.m.tix_ids)}</small></td><td class="r">${v.x.active_end.toFixed(1)}</td><td class="r">${r0(v.x.events)}</td><td class="r">${r0(v.u.tpe)}<br><small>${r0(v.m.low.tix * v.m.adv)}–${r0(v.m.high.tix * v.m.adv)}</small></td><td class="r">${rs(v.u.pr)}<br><small>${rs(v.m.low.price)}–${rs(v.m.high.price)}</small></td><td class="r">${r0(v.x.tickets)}</td><td class="r">${crore(v.x.gmv, 2)}</td><td class="r">${lakh(v.x.rev, 2)}</td></tr>`; }).join('')}
        <tr class="tot"><td>All</td><td class="r">${r0(T(v => v.x.active_end))}</td><td class="r">${r0(T(v => v.x.events))}</td><td class="r">${r0(T(v => v.x.tickets) / T(v => v.x.events))}</td><td class="r">${rs(T(v => v.x.gmv) / T(v => v.x.tickets))}</td><td class="r">${r0(T(v => v.x.tickets))}</td><td class="r">${crore(T(v => v.x.gmv), 2)}</td><td class="r">${lakh(T(v => v.x.rev), 2)}</td></tr></tbody></table></div>
        <p class="say">Tickets per event through COFEE = the researched tickets per event × the share sold online ahead × (1 − orders lost to the buyer fee, ${pctf(r.lossB)}). The totals match year 3 above. Fractions of organisers appear because the model works in averages.</p>`; })()) +
    `${fold('How the average ticket price and tickets per event are worked out', (() => {
      const x = y[2], rows = x.cat.map((c, i) => ({ n: c.n, sh: c.tickets / x.tickets, esh: c.events / x.events, pr: r.U[i].pr, tpe: c.events ? c.tickets / c.events : 0 })).sort((a, b) => b.sh - a.sh);
      const arith = r.U.reduce((a, u) => a + u.pr, 0) / r.U.length;
      return `<p class="say" style="margin-top:0">Neither figure is set directly. Each event type keeps its own price and size; the averages are what results from the mix of events COFEE sells. The <b>average ticket price</b> is weighted by tickets (each type’s price × its share of tickets), so a ₹2,000 summit pass sold 130 times counts for less than a ₹550 comedy ticket sold thousands of times. A simple average of the ${r.U.length} type prices would be ${rs(arith)}, which overstates what a typical ticket sells for. <b>Tickets per event</b> is weighted by events in the same way. Both change by year as the mix shifts towards larger events.</p>
        <div class="tw"><table class="calc"><thead><tr><th>Event type, year 3</th><th class="r">Share of events</th><th class="r">Tickets per event</th><th class="r">Share of tickets</th><th class="r">Ticket price</th><th class="r">Adds to the average price</th></tr></thead><tbody>
        ${rows.map(v => `<tr><td>${esc(v.n)}</td><td class="r">${pctf(v.esh)}</td><td class="r">${r0(v.tpe)}</td><td class="r">${pctf(v.sh)}</td><td class="r">${rs(v.pr)}</td><td class="r">${rs2(v.sh * v.pr)}</td></tr>`).join('')}
        <tr class="tot"><td>Weighted average</td><td class="r">100%</td><td class="r">${r0(x.tpe)}</td><td class="r">100%</td><td class="r"></td><td class="r">${rs(x.price)}</td></tr></tbody></table></div>`; })())}` +
    fold('What COFEE keeps from one ticket', (() => {
      const xs = [['Stand-up comedy', 550], ['Workshop', 850], ['Concert', 850], ['Summit pass', 2000]], PT = xs.map((v, i) => per_ticket_js(v[1], p, i >= 2));
      return `<div class="fx">
        <div><span>Buyer pays</span><b>x + ${pc1(p.buyer_fee)}</b><small>plus 18% GST on the fee</small></div><i>→</i>
        <div class="c"><span>COFEE keeps</span><b>fees − costs</b><small>payment processing, refunds, support</small></div><i>→</i>
        <div><span>Organiser receives</span><b>x − ${pc1(p.org_fee)}</b><small>the organiser fee comes out of x</small></div></div>
      <div class="tw" style="margin-top:16px"><table class="calc"><thead><tr><th>Ticket price x</th>${xs.map((v, i) => `<th class="r">${rs(v[1])}<small>${v[0]}${i >= 2 ? ', large organiser' : ''}</small></th>`).join('')}</tr></thead><tbody>
        <tr><td>Nominal fees, ${pc1(p.org_fee)} + ${pc1(p.buyer_fee)}</td>${xs.map(v => `<td class="r">${rs2(v[1] * (p.org_fee + p.buyer_fee))}</td>`).join('')}</tr>
        <tr><td>− Discount to large organisers</td>${PT.map((t, i) => `<td class="r">${i >= 2 ? '− ' + rs2(xs[i][1] * p.org_fee * p.big_disc) : '–'}</td>`).join('')}</tr>
        <tr class="sp"><td>= Fees COFEE collects</td>${PT.map(t => `<td class="r">${rs2(t.fee)}</td>`).join('')}</tr>
        <tr class="muted"><td>GST on the fees, passed to the government</td>${PT.map(t => `<td class="r">${rs2(t.gst)}</td>`).join('')}</tr>
        <tr><td>− Payment and per-ticket costs</td>${PT.map(t => `<td class="r neg">− ${rs2(t.cost)}</td>`).join('')}</tr>
        <tr class="tot"><td><b>= COFEE keeps</b></td>${PT.map(t => `<td class="r pos"><b>${rs2(t.keep)}</b></td>`).join('')}</tr>
        <tr><td>Buyer pays</td>${PT.map(t => `<td class="r">${rs2(t.buyer)}</td>`).join('')}</tr>
        <tr><td>Organiser receives</td>${PT.map(t => `<td class="r">${rs2(t.org)}</td>`).join('')}</tr></tbody></table></div>
      <p class="say">Across all tickets, COFEE keeps ${rs2(sum3(r, 'contrib') / sum3(r, 'tickets'))} a ticket over three years: ${pctf(sum3(r, 'contrib') / sum3(r, 'gmv'))} of ticket sales against a nominal ${pc1(p.org_fee + p.buyer_fee)}. The gap is the large-organiser discount, orders lost to the buyer fee and payment costs. ${src('FEE-01 FEE-02 FEE-03 FEE-04 FEE-12 FEE-21')}</p>`; })()) +
    fold('Organisers by when they started', `<div class="tw"><table class="calc"><thead><tr><th>First event in</th><th class="r">Organisers</th><th class="r">Still active<small>end of year 1 · 2 · 3</small></th><th class="r">Tickets<small>year 1 · 2 · 3</small></th></tr></thead><tbody>
      ${r.cohorts.filter(c => c.act > 0.05).map(c => `<tr><td>Year ${Math.ceil(c.q / 4)}, quarter ${(c.q - 1) % 4 + 1}</td><td class="r">${c.act.toFixed(1)}</td><td class="r">${c.alive.map(v => v > 0.05 ? v.toFixed(1) : '–').join(' · ')}</td><td class="r">${c.tk.map(v => v > 0.5 ? r0(v) : '–').join(' · ')}</td></tr>`).join('')}
      </tbody></table></div><p class="say">Existing organisers carry most of each year’s tickets: in year 3, organisers who started in year 1 still sell ${r0(r.cohorts.slice(0, 4).reduce((a, c) => a + c.tk[2], 0))} of the ${r0(y[2].tickets)} tickets. Each organiser is counted once, from its first event.</p>`) + `</section>`;
  const kp = el.querySelectorAll('.kb'), kx = $('kpx');
  kp.forEach(b => b.onclick = () => { const t = TILES.find(x => x[0] === b.dataset.t), on = b.classList.contains('on'); kp.forEach(z => z.classList.remove('on')); if (on) { kx.innerHTML = ''; return; } b.classList.add('on');
    kx.innerHTML = `<div class="kpxb"><b>${t[1]}, 3 years = ${t[2](S3(t[0]))}</b><div class="kpxy">${y.map((o, i) => `<span>Year ${i + 1}<b>${t[2](o[t[0]])}</b><small>${S3(t[0]) ? pctf(o[t[0]] / S3(t[0])) : ''} of the total</small></span>`).join('<i>+</i>')}</div><p>${t[3]}</p></div>`; });
}

/* ---------- 6. costs and cash ---------- */
const COSTS = p => [
  ['salary', 'Sales salaries', 'Fixed', `${rs(p.salary)} per salesperson a month; ${p.reps1} salespeople`, 'The stated salary for each salesperson.', 'FEE-23'],
  ['statutory', 'PF and ESI', 'Fixed', `${rs(p.statutory)} per salesperson a month`, 'Not added: salespeople are paid an all-in salary.', 'FEE-23'],
  ['travel', 'Travel and phone', 'Fixed', `${rs(p.travel)} per salesperson a month, ${rs(p.travel + p.travel_x)} once 3 cities are open`, p.travel ? 'Local travel to organisers and venues; more once salespeople cover three cities.' : 'Not added: covered by the salary. Can be set under More settings on the Financial model page.', 'GTM-36'],
  ['inc', 'Sales incentive', 'Variable', `${rs(p.incentive)} per organiser who runs a first event`, 'Paid to the salesperson only when the organiser actually sells.', 'GTM-36'],
  ['launch', 'Launch support', 'Variable', `${rs(p.launch)} per new organiser`, 'Help with an organiser’s first event on COFEE: setup, a promoted post or printed QR materials.', ''],
  ['ref', 'Referral rewards', 'Variable', `${rs(p.referral)} per referral; 1 in ${Math.round(1 / p.ref_share)} new organisers`, 'Paid to an organiser who brings another organiser that sells.', 'FEE-26'],
  ['sup', 'Support', 'Fixed', `${rs(p.support)} a month`, p.support ? 'Part of a Kochi support person for buyer and organiser questions.' : 'No separate support hire: the existing COFEE team answers buyer and organiser questions. Per-order support time is already in the payment costs per ticket.', 'FEE-34 FEE-32'],
  ['admin', 'Accounting and tax filings', 'Fixed', `${rs(p.admin)} a month`, 'GST on fees, TCS under section 52 on tickets above ₹500, and TDS returns. Our estimate of an outsourced accountant.', 'FEE-06 FEE-07'],
  ['mkt_org', 'Marketing to organisers', 'Fixed, discretionary', `${rs(p.mkt_org)} a month, provisional`, 'Instagram and Meta lead ads aimed at organisers, about ₹400 per enquiry, so about a dozen enquiries a month for salespeople to follow up. The model does not count on it; salespeople do the signing.', 'FEE-29'],
  ['mkt_con', 'Promotion to ticket buyers', 'Fixed, discretionary', `${rs(p.mkt_con)} a month, provisional`, 'Boosted posts for launch events. Organisers promote their own events; COFEE does not pay artists or performers to promote the platform.', ''],
  ['eng', 'Engineering', 'Fixed', `${rs(p.eng)} a month`, 'COFEE Events already runs event pages, payments and payouts, so no ongoing engineering is assumed.', ''],
  ['setup', 'One-off ticketing setup', 'One-off, month 1', `${rs(p.setup)} once`, 'Small fixes the existing COFEE system may need before ticketing: QR check-in at the door, GST invoices on fees, TCS reports. Our estimate, assuming COFEE’s own team does the work.', '']];
function costs() {
  $('costs').innerHTML = head('Costs, cash and when the money comes back', `<em>What COFEE spends, how much capital it needs, and when it gets it back.</em><span>Uses the inputs set on the Financial model page.</span>`,
    'Every cost below feeds operating profit. Payment and per-ticket costs come off revenue first to give contribution; the rest are operating costs.') + `<div id="cout"></div>`;
  costsOut();
}
function costsOut() {
  const el = $('cout'); if (!el) return;
  const r = R, p = P, ms = r.ms, mm = r.months, y = r.years.slice(0, 3), CL = COSTS(p), S3 = f => sum3(r, f);
  const Q = [['Capital needed', lakh(ms.need, 1), ms.lowM >= 60 ? 'losses still growing at month 60' : `the deepest point of cumulative operating profit, month ${ms.lowM}`],
    ['How long the committed capital lasts', ms.runout ? `to month ${ms.runout}` : 'all five years modelled', ms.runout ? `${lakh(ms.capital, 1)} runs out; ${lakh(ms.need - ms.capital, 1)} more is needed` : `${lakh(ms.capital, 1)} committed never runs out`],
    ['Monthly operating break-even', MO(ms.opBE), 'contribution covers operating costs in an average-season month'],
    ['Consistently profitable', ms.consistent ? 'from month ' + ms.consistent : 'not within 5 years', 'every three-month stretch after this is profitable'],
    ['Capital recovered', PBK(r), ms.payback && ms.payback <= 36 ? 'within three years' : 'not within three years'],
    ['Cash position at end of years 1 · 2 · 3', ms.cash.slice(0, 3).map(v => lakh(v, 1)).join(' · '), `from ${lakh(ms.capital, 1)} committed`]];
  const tag = m => [m === ms.lowM ? 'Lowest cash' : '', m === ms.opBE ? 'Break-even' : '', m === ms.consistent ? 'Consistently profitable' : '', m === ms.payback ? 'Capital recovered' : '', m === r.stages.three ? '3 cities' : '', m === r.stages.cluster ? 'Other Kerala cities' : ''].filter(Boolean).map(t => `<span class="mtag">${t}</span>`).join('');
  const G4 = [['Salespeople', 'salary only', ['salary', 'statutory', 'travel']], ['Signing organisers', 'sales incentive, launch support, referral rewards', ['inc', 'launch', 'ref']],
    ['Accounting', 'an outsourced accountant for GST and TCS', ['sup', 'admin']], ['Marketing', 'to organisers and to ticket buyers', ['mkt_org', 'mkt_con']], ['One-off setup', 'ticketing features, month 1 only', ['setup', 'eng']]];
  const pm = (o, ks) => ks.reduce((a, k) => a + o[k], 0) / 12, mx = Math.max(...y.map(o => Math.max(o.opex, o.contrib) / 12));
  el.innerHTML = `<p class="say" style="margin-top:18px">Showing the <b>${curName()}</b>. ${goto('revenue', 'Change the inputs')}</p>` +
    blk('An average month', 'What COFEE spends and keeps', `<div class="tw"><table class="calc avm"><thead><tr><th></th><th class="r">Year 1</th><th class="r">Year 2</th><th class="r">Year 3</th></tr></thead><tbody>
      ${G4.map(g => `<tr><td>${g[0]}<small>${g[1]}</small></td>${y.map(o => `<td class="r">${rs(Math.round(pm(o, g[2]) / 100) * 100)}</td>`).join('')}</tr>`).join('')}
      <tr class="sub"><td><b>COFEE spends</b></td>${y.map(o => `<td class="r"><b class="neg">${rs(Math.round(o.opex / 12 / 100) * 100)}</b><i class="mb n" style="width:${100 * o.opex / 12 / mx}%"></i></td>`).join('')}</tr>
      <tr class="sub"><td><b>COFEE keeps</b><small>its fees after payment costs</small></td>${y.map(o => `<td class="r"><b class="pos">${rs(Math.round(o.contrib / 12 / 100) * 100)}</b><i class="mb p" style="width:${100 * o.contrib / 12 / mx}%"></i></td>`).join('')}</tr>
      <tr class="tot"><td>Profit or loss a month</td>${y.map(o => `<td class="r ${o.op < 0 ? 'neg' : 'pos'}">${rs(Math.round(o.op / 12 / 100) * 100).replace('₹-', '−₹')}</td>`).join('')}</tr></tbody></table></div>
      <p class="say">There is no rent and no artist fees. COFEE Events already runs event pages, payments and payouts, so engineering is a one-off setup only. Salespeople are most of the cost, and they stay at two in every year.</p>`) +
    blk('Cash, month by month', `${lakh(ms.capital, 1)} set aside at the start`, `<div class="ms3"><div><small>Most money needed</small><b class="num">${lakh(ms.need, 1)}</b><span>${ms.lowM >= 60 ? 'still rising at month 60' : 'month ' + ms.lowM}</span></div><div><small>A month’s fees cover a month’s costs</small><b class="num">${ms.opBE && ms.opBE <= 120 ? 'Month ' + ms.opBE : 'Not within 10 years'}</b><span>average month of the year</span></div><div><small>Money put in is earned back</small><b class="num">${ms.payback ? 'Month ' + ms.payback : ms.paybackEst && ms.paybackEst <= 120 ? 'About month ' + ms.paybackEst : 'Not within 10 years'}</b><span>${ms.runout ? `the ${lakh(ms.capital, 1)} set aside runs out in month ${ms.runout + 1}` : `the ${lakh(ms.capital, 1)} set aside is enough`}</span></div></div>
      <div class="chart2" id="cashchart"></div>
      <p class="say">The line starts at the money set aside and moves with each month’s profit or loss. It falls while costs are higher than what COFEE keeps, and turns up once a month’s fees cover a month’s costs.</p>`) +
    `<section class="blk"><div class="hd"><h2>The detail</h2><span class="eyebrow">Open any part</span></div>` +
    fold('Every cost, with how it is worked out', `<div class="tw"><table class="calc cst2"><thead><tr><th>Cost</th><th>Type</th><th class="r">Rate</th><th class="r">Year 1</th><th class="r">Year 2</th><th class="r">Year 3</th><th class="r">3 years</th><th class="r">Average a month</th></tr></thead><tbody>
      <tr class="sp"><td colspan="8"><b>Per-ticket costs, taken off revenue to give contribution</b></td></tr>
      <tr class="cx"><td><details><summary>Payment and per-ticket costs</summary><p>Payment processing of about 0.36% of what the buyer pays (UPI is free by law; cards cost more), refunds of COFEE’s fee on the 2% of events that are cancelled, chargebacks and the support time each order needs. ${src('FEE-12 FEE-13 FEE-18 FEE-20 FEE-21 FEE-32 PAY-01')}</p></details></td><td>Variable</td><td class="r">${rs2(S3('ptc') / S3('tickets'))} a ticket</td>${y.map(o => `<td class="r">${lakh(o.ptc, 2)}</td>`).join('')}<td class="r">${lakh(S3('ptc'), 2)}</td><td class="r">${rs(S3('ptc') / 36)}</td></tr>
      <tr class="sp"><td colspan="8"><b>Operating costs</b></td></tr>
      ${CL.map(c => `<tr class="cx"><td><details><summary>${c[1]}</summary><p>${c[4]} ${c[5] ? src(c[5]) : ''}</p></details></td><td>${c[2]}</td><td class="r">${c[3]}</td>${y.map(o => `<td class="r">${lakh(o[c[0]], 2)}</td>`).join('')}<td class="r">${lakh(S3(c[0]), 2)}</td><td class="r">${rs(S3(c[0]) / 36)}</td></tr>`).join('')}
      <tr class="tot"><td>Operating costs</td><td></td><td></td>${y.map(o => `<td class="r">${lakh(o.opex, 2)}</td>`).join('')}<td class="r">${lakh(S3('opex'), 2)}</td><td class="r">${rs(S3('opex') / 36)}</td></tr></tbody></table></div>
      <div class="tw" style="margin-top:14px"><table class="calc"><thead><tr><th>How operating profit is reached</th><th class="r">Year 1</th><th class="r">Year 2</th><th class="r">Year 3</th><th class="r">3 years</th></tr></thead><tbody>
        ${[['Platform revenue', 'rev', ''], ['− Payment and per-ticket costs', 'ptc', 'n'], ['= Contribution', 'contrib', 'b'], ['− Operating costs', 'opex', 'n']].map(a => `<tr class="${a[2] === 'b' ? 'sub' : ''}"><td>${a[0]}</td>${y.map(o => `<td class="r">${a[2] === 'n' ? '− ' : ''}${lakh(o[a[1]], 2)}</td>`).join('')}<td class="r">${a[2] === 'n' ? '− ' : ''}${lakh(S3(a[1]), 2)}</td></tr>`).join('')}
        <tr class="tot"><td>= Operating profit</td>${y.map(o => `<td class="r ${o.op < 0 ? 'neg' : 'pos'}">${lakh(o.op, 2)}</td>`).join('')}<td class="r ${S3('op') < 0 ? 'neg' : 'pos'}">${lakh(S3('op'), 2)}</td></tr></tbody></table></div>`) +
    fold('Break-even and recovery, every milestone', `<div class="q6">${Q.map(q => `<div><small>${q[0]}</small><b class="num">${q[1]}</b><span>${q[2]}</span></div>`).join('')}</div>`) +
    fold('Month by month, first 36 months', `<div class="tw mtw"><table class="calc mtab"><thead><tr><th>Month</th><th class="r">Sales-<br>people</th><th class="r">New<br>organisers</th><th class="r">First<br>events</th><th class="r">Active</th><th class="r">Events</th><th class="r">Tickets</th><th class="r">GMV</th><th class="r">Platform<br>revenue</th><th class="r">Payment<br>costs</th><th class="r">Operating<br>costs</th><th class="r">Operating<br>profit</th><th class="r">Cash<br>position</th></tr></thead><tbody>
      ${mm.slice(0, 36).map(m => `<tr class="${m.m % 12 === 0 ? 'ye' : ''}"><td>${m.m}${tag(m.m)}</td><td class="r">${m.reps}</td><td class="r">${m.onb.toFixed(1)}</td><td class="r">${m.activated.toFixed(1)}</td><td class="r">${m.active.toFixed(1)}</td><td class="r">${m.events.toFixed(0)}</td><td class="r">${r0(m.tickets)}</td><td class="r">${money(m.gmv)}</td><td class="r">${money(m.rev)}</td><td class="r">${money(m.ptc)}</td><td class="r">${money(m.opex)}</td><td class="r ${m.op < 0 ? 'neg' : 'pos'}">${money(m.op)}</td><td class="r">${lakh(ms.capital + m.cum, 2)}</td></tr>`).join('')}</tbody></table></div>
      <p class="say">Each year’s rows add up to the year columns above and on the Financial model page.</p>`) + `</section>`;
  DRAW.costs();
}
DRAW.costs = () => {
  const el = $('cashchart'); if (!el || !R) return; const ms = R.ms, mm = R.months.slice(0, 36);
  const v = [ms.capital].concat(mm.map(m => ms.capital + m.cum)), marks = [], same = ms.lowM === ms.opBE;
  if (ms.lowM && ms.lowM <= 36) marks.push({ i: ms.lowM, v: v[ms.lowM], n: '1', t: `Lowest: ${lakh(v[ms.lowM], 1)}${same ? ', break-even' : ''}`, dy: 18 });
  if (ms.opBE && ms.opBE <= 36 && !same) marks.push({ i: ms.opBE, v: v[ms.opBE], n: '2', t: 'Monthly break-even', left: true, dy: -16 });
  if (ms.payback && ms.payback <= 36) marks.push({ i: ms.payback, v: v[ms.payback], n: '3', t: 'Capital recovered', left: true, dy: -16 });
  if (ms.runout && ms.runout < 36) marks.push({ i: ms.runout + 1, v: v[ms.runout + 1], n: '!', t: `Capital runs out, month ${ms.runout + 1}`, dy: 18 });
  lineChart(el, [{ name: 'Cash position', c: '#0A7D62', v }], { H: 300, fmt: x => lakh(x, 0), label: 'Cash position, months 0–36', refs: [{ v: ms.capital, c: '#68707D', t: `Capital committed: ${lakh(ms.capital, 1)}`, right: true }], marks, tip: i => `Month ${i}: ${lakh(v[i], 2)}` });
};

/* ---------- 7. scenarios ---------- */
function scenarios() {
  $('scenarios').innerHTML = head('Pricing and scenarios', `<em>Which fees, and how sure the result is.</em><span>Everything here runs through the same model as the Financial model page.</span>`,
    'The fee tests use the inputs currently set in the model. All cases use ' + NW(PB.reps1) + ' salespeople at ' + rs(PB.salary) + ' a month (' + rs(SCN.Conservative.salary) + ' in the conservative case). The three scenarios differ in how many organisers COFEE wins and how fast, how many go live and stay, how often they run events, how many tickets they sell, prices, the fee realised and salary.') + `<div id="sout"></div>`;
  scenOut();
}
function scenOut() {
  const el = $('sout'); if (!el) return;
  const G = ENGINE.grid(P, M, COMBOS).sort((a, b) => b.r.months[59].cum - a.r.months[59].cum);
  const RS = ORD.map(n => [n, n === 'Base' ? RB : ENGINE.run(SCN[n], M)]);
  if (!ORD.some(n => same(P, SCN[n]))) RS.push(['Yours', R]);
  const nm = x => x === 'Yours' ? 'Your scenario' : SCNAME[x];
  const DESC = { Conservative: 'A fifth fewer organisers, slower signing, more organisers stop, smaller and cheaper events.', Base: 'The research figures for events, tickets and prices. Only organisers that exist today; no market growth.', Aggressive: 'A fifth more organisers, 20% market growth a year, faster signing and 15% more tickets per event.', Yours: 'The inputs currently set on the Financial model page.' };
  const back = r => r.ms.payback ? 'Month ' + r.ms.payback : r.ms.paybackEst && r.ms.paybackEst <= 120 ? 'About month ' + r.ms.paybackEst : 'Not in 10 years';
  const pr = (l, f) => `<tr><td>${l}</td>${RS.map(x => `<td class="r">${f(x[1].P)}</td>`).join('')}</tr>`;
  const orow = (l, f, cls = '') => `<tr class="${cls}"><td>${l}</td>${RS.map(x => `<td class="r">${f(x[1])}</td>`).join('')}</tr>`;
  const base = R, sens = [['Tickets per event +25%', { tpe_mult: P.tpe_mult * 1.25 }], ['Tickets per event −25%', { tpe_mult: P.tpe_mult * 0.75 }], ['Organisers COFEE can win +25%', { pool_mult: P.pool_mult * 1.25 }], ['Organisers COFEE can win −25%', { pool_mult: P.pool_mult * 0.75 }],
    ['Events per organiser +25%', { epo_mult: P.epo_mult * 1.25 }], ['Events per organiser −25%', { epo_mult: P.epo_mult * 0.75 }], ['Ticket prices +20%', { price_mult: P.price_mult * 1.2 }], ['Ticket prices −20%', { price_mult: P.price_mult * 0.8 }],
    ['Organisers who stop: 6% a month', { churn: 0.06 }], ['No marketing', { mkt_org: 0, mkt_con: 0 }], ['Fees 2% + 3%', { org_fee: 0.02, buyer_fee: 0.03 }]]
    .map(s => { const x = ENGINE.run({ ...P, ...s[1], capital: null }, M); return { l: s[0], d: x.months[35].cum - base.months[35].cum, x }; }).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  const mx = Math.max(...sens.map(s => Math.abs(s.d)), 1);
  const card = ([n, r]) => { const y = r.years; const pm = Math.max(...RS.flatMap(x => x[1].years.slice(0, 3).map(o => Math.abs(o.op))), 1);
    return `<div class="sc${n === 'Base' ? ' on' : ''}"><div class="sch"><b>${nm(n)}</b>${n !== 'Yours' ? `<button class="lnk" data-load="${n}">Load →</button>` : ''}</div><p>${DESC[n]}</p>
      <div class="scn"><div><small>Organisers, year 3</small><b class="num">${r0(y[2].active_end)}</b></div><div><small>Tickets, year 3</small><b class="num">${r0(Math.round(y[2].tickets / 100) * 100)}</b></div>
        <div><small>Monthly break-even</small><b class="num">${r.ms.opBE && r.ms.opBE <= 120 ? 'Month ' + r.ms.opBE : 'None'}</b></div><div><small>Money back</small><b class="num">${back(r)}</b></div></div>
      <div class="scy">${y.slice(0, 3).map((o, i) => `<div><small>Year ${i + 1}</small><div class="scb"><i class="${o.op < 0 ? 'n' : 'p'}" style="width:${Math.max(2, 100 * Math.abs(o.op) / pm)}%"></i></div><b class="num ${o.op < 0 ? 'neg' : 'pos'}">${lakh(o.op, 1)}</b></div>`).join('')}</div>
      <small class="scm">Most money needed ${lakh(r.ms.need, 1)}</small></div>`; };
  el.innerHTML =
    blk('Three cases at a glance', 'Profit or loss by year', `<div class="sc${RS.length}">${RS.map(card).join('')}</div>
      ${fold('Every input and result, side by side', `<div class="tw"><table class="calc"><thead><tr><th></th>${RS.map(x => `<th class="r">${nm(x[0])}</th>`).join('')}</tr></thead><tbody>
      ${pr('Market growth a year', p => Math.round(p.growth * 100) + '%')}${pr('Organisers COFEE can win', p => xf(p.pool_mult))}${pr('New organisers per salesperson a month', p => p.sign_rate + ' +' + p.sign_gain + '/yr')}${pr('Signed organisers who run an event', p => Math.round(p.activation * 100) + '%')}${pr('Organisers who stop a month', p => (p.churn * 100).toFixed(1) + '%')}
      ${pr('Events per organiser', p => xf(p.epo_mult))}${pr('Tickets per event', p => xf(p.tpe_mult))}${pr('Ticket prices', p => xf(p.price_mult))}${pr('Fees, organiser + buyer', p => pc1(p.org_fee) + ' + ' + pc1(p.buyer_fee))}${pr('Discount to large organisers', p => Math.round(p.big_disc * 100) + '%')}
      ${pr('Salespeople', p => p.reps1)}${pr('Salary', p => rs(p.salary))}${pr('Marketing a month', p => rs(p.mkt_org + p.mkt_con))}
      ${[0, 1, 2].map(i => `<tr class="sp"><td colspan="${RS.length + 1}"><b>Year ${i + 1}</b></td></tr>${orow('Organisers at year end', x => r0(x.years[i].active_end))}${orow('Events', x => r0(x.years[i].events))}${orow('Tickets', x => r0(x.years[i].tickets))}${orow('Ticket sales', x => crore(x.years[i].gmv, 2))}${orow('COFEE keeps', x => lakh(x.years[i].contrib, 1))}${orow('COFEE spends', x => lakh(x.years[i].opex, 1))}${orow('Profit or loss', x => `<span class="${x.years[i].op < 0 ? 'neg' : 'pos'}">${lakh(x.years[i].op, 1)}</span>`, 'tot')}`).join('')}
      <tr class="sp"><td colspan="${RS.length + 1}"><b>Money</b></td></tr>${orow('Most money needed', x => lakh(x.ms.need, 1))}${orow('Monthly break-even', x => MO(x.ms.opBE))}${orow('Money back', x => PBK(x), 'tot')}</tbody></table></div>`)}`) +
    blk('What moves the result most', `Change to 3-year profit or loss, against ${lakh(base.months[35].cum, 1)} in the ${curName()}`, `<div class="tn">${sens.map(s => `<div class="r"><span>${esc(s.l)}<small>${s.x.ms.opBE && s.x.ms.opBE <= 120 ? 'break-even month ' + s.x.ms.opBE : 'no break-even'} · money ${s.x.ms.payback ? 'back month ' + s.x.ms.payback : s.x.ms.paybackEst && s.x.ms.paybackEst <= 120 ? 'back about month ' + s.x.ms.paybackEst : 'not back in 10 years'}</small></span><div class="t"><i style="background:${s.d < 0 ? 'var(--red)' : 'var(--go)'};width:${50 * Math.abs(s.d) / mx}%;${s.d < 0 ? 'right:50%' : 'left:50%'}"></i></div><b class="num ${s.d < 0 ? 'neg' : 'pos'}">${s.d < 0 ? '−' : '+'}${lakh(Math.abs(s.d), 1).replace('−', '')}</b></div>`).join('')}</div>
      <p class="say">The biggest effects are ${sens.slice(0, 3).map(x => x.l.charAt(0).toLowerCase() + x.l.slice(1)).join('; ')}. Volume is what the evidence is least sure of, and what the first six months in Kochi measure.</p>`) +
    `<section class="blk">${fold(`Every fee combination tested (${G.length})`, `<div class="tw"><table class="calc"><thead><tr><th>Organiser + buyer</th><th class="r">COFEE keeps<small>per ₹1,000</small></th><th class="r">Organisers who sign<small>vs 2%</small></th><th class="r">Orders lost to the buyer fee</th><th class="r">Monthly break-even</th><th class="r">Profit or loss<small>3 years</small></th><th></th></tr></thead><tbody>
      ${G.map(g => { const acc = g.r.C.reduce((a, c) => a + ENGINE.accept(c.k, g.o) * c.pool3, 0) / g.r.C.reduce((a, c) => a + c.pool3, 0), cur = Math.abs(g.o - P.org_fee) < 1e-9 && Math.abs(g.b - P.buyer_fee) < 1e-9, ct = ENGINE.tcost(1000, g.o, g.b, M.inputs.Base);
        return `<tr class="${cur ? 'tot' : ''}"><td>${pc1(g.o)} + ${pc1(g.b)} = ${pc1(g.o + g.b)}${cur ? ' <span class="mtag">In the model now</span>' : ''}${g.b > 0.03 ? '<small>buyer fee above the researched 3%</small>' : ''}</td><td class="r">${rs2(1000 * (g.o + g.b) - ct)}</td><td class="r">${pctf(acc)}</td><td class="r">${pctf(ENGINE.loss(g.b))}</td><td class="r">${MO(g.opBE)}</td><td class="r ${g.cum3 < 0 ? 'neg' : 'pos'}">${lakh(g.cum3, 1)}</td><td><button class="lnk" data-fee="${g.o},${g.b}">Use →</button></td></tr>`; }).join('')}</tbody></table></div>
      <p class="say"><b>How organisers and buyers react.</b> Organisers who sell through their own payment links compare COFEE with a 0–2% link: each point of organiser fee above 2% loses a quarter of them. Organisers on commission platforms compare it with about 12%: little changes up to 4%, then each point loses 15%. Buyers: 2% of orders are lost at a 3% buyer fee, rising with the square of the fee. These reactions are our judgement from the research ranges, not measured in Kerala. ${src('FEE-08 FEE-10 FEE-11 ORG-05')}</p>`)}</section>`;
  el.querySelectorAll('[data-load]').forEach(b => b.onclick = () => loadCase(SCN[b.dataset.load]));
  el.querySelectorAll('[data-fee]').forEach(b => b.onclick = () => { const [o, f] = b.dataset.fee.split(',').map(Number); loadCase({ ...P, org_fee: o, buyer_fee: f }); });
}
/* ---------- 9. evidence ---------- */
function evidence() {
  const I = M.inputs, GR = { V: 'Observed', E: 'Estimate', A: 'Assumption' }, gr = g => GR[g] || g, cnt = g => B.ev.filter(e => gr(e.grade) === g).length;
  const LAD = [['#D6F0E7', 'Observed', 'Seen on a live page or in a filing', 'Firm', ['Ticket prices for every event type', 'TicketCookie’s 3% buyer fee', 'The 60 named organisers and how they sell', 'Townscript has shut down']],
    ['#E8F6F0', 'Reported', 'Published by someone else', 'Fairly firm', ['BookMyShow’s ~12% from performers', 'Marathon field sizes', 'Cashfree’s 0% offer to March 2027', 'Salaries for sales and support in Kochi']],
    ['#F5F6F8', 'Estimate', 'Worked out from evidence', 'Medium', ['Events a year in each category', 'Tickets sold per event', 'Payment processing cost', 'Orders lost to the 3% fee']],
    ['#FFF3E0', 'Assumption', 'Our judgement', 'The first six months test these', ['Organisers each salesperson onboards a month', 'Chance of winning each kind of organiser', 'Tickets sold per event through COFEE', 'Organisers who stop each month']]];
  const P = { ...I.Base, ...PB };
  const rows = [
    ['Events, tickets and prices by category', 'see the Market tab; low and high cases in the spreadsheet', 'Estimate', 'Low–Medium', 'CAT-00 CAT-01 CAT-07 CAT-23 CAT-26 CAT-43 CAT-49'],
    ['Share tied to a platform, by category', '0–50%', 'Estimate', 'Low', 'CAT-08 CAT-10 CAT-33 CAT-34'],
    ['Chance of winning an organiser, by fit', 'Strong 70%, good 50%, medium 30%, weak 15%, poor 5%', 'Assumption', 'Low', 'ORL-01 ORL-31'],
    ['Organisers COFEE can win', r0(M.cats.reduce((a, c) => a + c.winnable, 0)) + ' in the 3 cities (Kochi’s 58% first), plus 60% of those in other Kerala cities once the 3 cities are signed; up to 30% more by year 3 as references build; half of large-event organisers in year 1', 'Estimate', 'Low', 'SUP-60 ORL-01'],
    ['Onboarded who run a first event', pctf(PB.activation) + ', a month after onboarding', 'Assumption', 'Low', ''],
    ['New organisers', 'Half the usual number of events in their first 3 months, and 75% of the usual tickets in their first 6', 'Assumption', 'Low', ''],
    ['Events per organiser, tickets per event, ticket price', 'Researched for each event type; see the Market and Financial model pages', 'Estimate', 'Low–Medium', 'CAT-00 CAT-01 CAT-07 KOC-04 KOC-07'],
    ['Organisers who accept an organiser fee', 'Self-sellers: a quarter fewer for each point above 2%. Platform users: little change to 4%, then 15% fewer a point', 'Assumption', 'Low', 'FEE-10 ORG-05'],
    ['Orders lost to the buyer fee', '2% at a 3% fee, rising with the square of the fee', 'Estimate', 'Low–Medium', 'FEE-08'],
    ['Fee discount to large organisers', pctf(PB.big_disc) + ' off the organiser fee', 'Assumption', 'Low', 'CMP-39'],
    ['Organiser fee / buyer fee', `Base case ${pc1(PB.org_fee)} / ${pc1(PB.buyer_fee)}, GST extra; ${COMBOS.length} combinations tested`, 'Given + tested', 'High', 'FEE-01 FEE-02 FEE-03'],
    ['Payment processing', `${(P.proc * 100).toFixed(3)}% of what the buyer pays`, 'Estimate', 'Medium', 'FEE-12'],
    ['Events cancelled (fees refunded)', pctf(P.cancel), 'Reported', 'Low–Medium', 'FEE-21 FEE-22'],
    ['Salesperson cost', rs(PB.salary) + ' a month, all-in salary; no PF, ESI or travel added', 'Given', 'Medium', 'FEE-23 GTM-36'],
    ['Sales incentive', '₹' + r0(P.incentive) + ' per organiser signed who runs a first event', 'Our assumption', 'Low', 'GTM-36'],
    ['Organisers each salesperson signs', PB.sign_rate + ' a month in year 1, +' + PB.sign_gain + ' a year after; half in month 1, three-quarters in month 2 (research: 6–9 for shops and restaurants)', 'Assumption', 'Low', 'FEE-24 FEE-25'],
    ['Salespeople', NWC(PB.reps1) + ' in every year at ' + rs(PB.salary) + ' a month; the next cities open as soon as the salespeople have signed the organisers they can win in the current ones', 'Given', 'Medium', ''],
    ['Organisers who stop each month', pctf(P.churn), 'Assumption', 'Low', 'MOD-20'],
    ['Support', `${rs(PB.support)} a month (half a Kochi support executive), plus ${pctf(P.support_contacts)} of orders × ₹${P.support_cost}`, 'Reported', 'Low', 'FEE-32 FEE-33 FEE-34'],
    ['Marketing', rs(PB.mkt_org) + ' a month to organisers + ' + rs(PB.mkt_con) + ' to ticket buyers, provisional; no artist fees', 'Assumption', 'Low', 'FEE-29'],
    ['Accounting and tax filings', rs(PB.admin) + ' a month', 'Estimate', 'Low', 'FEE-06 FEE-07'],
    ['One-off ticketing setup', rs(PB.setup) + ' in month 1', 'Estimate', 'Low', ''],
    ['Referral reward', rs(P.referral) + ' per new organiser who sells', 'Assumption', 'Low', 'FEE-26'],
    ['Build and engineering', 'None. COFEE Events already runs event pages, payments and payouts', 'Given', 'High', ''],
    ['Season pattern, Jan to Dec', M.season.join(' · '), 'Assumption', 'Low', 'OPS-04'],
    ['Market growth', 'None in the base case: only organisers that exist today. The aggressive case adds 20% a year. FICCI-EY expects organised live events in India to grow about 11% a year to 2028; Kochi’s public listings more than doubled from 2024 to 2026', 'Reported', 'Medium', 'DEM-17 KOC-02 KOC-04']];
  $('evidence').innerHTML =
    head('How sure are we of these numbers?', `<em>Prices are firm.</em> Volumes are what the Kochi test measures.`,
      `Ticket prices, fees, event counts and the organiser list come from live and archived pages checked on 11–15 December 2026. How many tickets events sell through COFEE and how fast organisers sign up are our estimates. Those are what the first six months in Kochi measure.`) +
    blk('The numbers the answer rests on', 'How firm each one is, and where it comes from', (() => {
      const y3 = RB.years[2], KN = [
        ['Market open to COFEE', crore(M.sam.base.gmv, 1) + ' a year', 'Kochi, Thiruvananthapuram, Kozhikode; low–high case ' + crore(M.sam.low.gmv, 1) + '–' + crore(M.sam.high.gmv, 0), 'Estimate', 'Event counts from live and archived listings × observed prices', 'KOC-01 KOC-02 KOC-04 CAT-01 CAT-07'],
        ['Incumbent commission', 'about 12%', 'what BookMyShow and District take', 'Reported', 'Performer and organiser reports', 'CMP-40 FEE-14'],
        ['Buyer fee Kerala already pays', '3%', 'TicketCookie’s booking fee', 'Observed', 'Live checkout pages', 'FEE-01 FEE-02'],
        ['Average ticket price', '₹' + Math.round(y3.price), 'weighted by tickets sold of each type', 'Observed', 'Prices on live listings for each event type', 'CAT-01 CAT-07'],
        ['Tickets per event through COFEE', r0(y3.tpe) + ' on average, year 3', 'workshops about 11, comedy about 53, concerts about 425', 'Estimate', 'Venue sizes, class sizes, race results; few organisers publish sales', 'CAT-00 CAT-23 CAT-26 KOC-07'],
        ['Organisers COFEE can win', '~' + r0(Math.round(y3.pool_end / 5) * 5) + ' across Kerala', 'from 60 named organisers and how well each fits', 'Assumption', 'Our fit rating of each researched organiser', 'ORL-01 ORL-31 SUP-60'],
        ['Organisers a salesperson signs', PB.sign_rate + ' a month', 'half the 6–9 field-sales teams manage with shops', 'Assumption', 'Field-sales benchmarks', 'FEE-24 FEE-25'],
        ['Salesperson cost', rs(PB.salary + PB.statutory + PB.travel) + ' a month', 'all-in salary, set by COFEE', 'Observed', 'Kochi salary listings', 'FEE-23 GTM-36']];
      const C = { Observed: 'e', Reported: 'e', Estimate: 'a', Assumption: 'r' }, H = { Observed: 'Firm', Reported: 'Fairly firm', Estimate: 'Medium', Assumption: 'Test in Kochi' };
      return `<div class="kn">${KN.map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b><span>${k[2]}</span><div class="knf"><span class="cf ${C[k[3]]}">${H[k[3]]}</span><em>${k[4]} ${src(k[5])}</em></div></div>`).join('')}</div>
        <p class="say">Prices and fees are firm. The two volume numbers, tickets per event and organisers COFEE can win, are the weakest, and they decide the answer. That is why the recommendation starts with a six-month test that measures them.</p>`; })()) +
    `<section class="blk"><div class="hd"><h2>The detail</h2><span class="eyebrow">Open any part</span></div>` +
    fold(`All ${B.ev.length} facts, by how sure we are`, `<div class="lad">${LAD.map(l => `<div style="background:${l[0]}"><div class="n num">${cnt(l[1])}</div><h3>${l[2]}</h3><div class="d">${l[3]}</div><ul>${l[4].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`) +
    fold('How the model works', `<ul class="li">
      <li><b>Organisers.</b> ${NWC(PB.reps1)} salespeople sign organisers of each event type from the pool COFEE can win: Kochi first, then Thiruvananthapuram and Kozhikode, then the other Kerala cities, each as soon as the last is signed. Most run a first event a month later; a share stop each month.</li>
      <li><b>Events and tickets.</b> Each organiser runs events at the researched rate for its type, half that in the first three months, shaped by the season, and sells the researched tickets per event at that type’s price.</li>
      <li><b>Revenue and costs.</b> COFEE collects the ${pc1(PB.org_fee)} organiser fee and the ${pc1(PB.buyer_fee)} buyer fee. Payment, refund and support costs per ticket come off to give what COFEE keeps; salespeople, support, accounting and marketing come off that to give profit.</li>
      <li><b>Nothing to build.</b> COFEE Events already runs the event pages, payments and payouts; only a one-off ticketing setup is costed.</li></ul>`) +
    fold('Every input in the model, and where it comes from', `<div class="tw"><table id="inptab"></table></div>`) +
    fold(`The full evidence ledger: ${B.ev.length} facts with links`, `<div class="row" style="gap:8px"><div class="seg" id="ews"></div><input class="q" id="eq" placeholder="Search claims and sources"></div><div class="tw scroll" style="margin-top:10px"><table id="evtab"></table></div>`) + `</section>`;
  $('inptab').innerHTML = `<thead><tr><th>Input</th><th>Value</th><th>Type</th><th>Confidence</th><th>Sources</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td><span class="tag ${r[2] === 'Assumption' ? 'am' : r[2] === 'Given' || r[2] === 'Reported' ? 'go' : ''}">${r[2]}</span></td><td>${r[3]}</td><td>${r[4] ? src(r[4]) : ''}</td></tr>`).join('')}</tbody>`;
  let ws = 'new', q = '';
  const NEW = ['Kochi event counts', 'Category volumes and prices', 'Fees, payments and costs', 'Organiser database', 'Worked examples'];
  const draw = () => {
    const rs_ = B.ev.filter(e => (ws === 'all' || (ws === 'new' ? NEW.includes(e.workstream) : !NEW.includes(e.workstream))) && (!q || JSON.stringify(e).toLowerCase().includes(q))).slice(0, 400);
    $('evtab').innerHTML = `<thead><tr><th>ID</th><th>Claim</th><th>Value</th><th>Type</th><th>Source</th><th>Checked</th></tr></thead><tbody>${rs_.map(e => `<tr><td class="mono" style="font-size:11.5px;white-space:nowrap">${e.id}</td><td>${esc(String(e.claim).slice(0, 220))}</td><td>${esc(String(e.value ?? '').slice(0, 60))} ${esc(e.unit || '')}</td><td>${esc(gr(e.grade))}</td><td>${e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(String(e.source_title || 'link').slice(0, 70))}</a>` : esc(String(e.source_title).slice(0, 90))}</td><td style="white-space:nowrap">${esc(e.accessed)}</td></tr>`).join('')}</tbody>`;
  };
  seg($('ews'), [['new', 'This study'], ['old', 'Market background'], ['all', 'All ' + B.ev.length]], 'new', v => { ws = v; draw(); });
  $('eq').oninput = e => { q = e.target.value.toLowerCase(); draw(); };
}

/* ---------- source popover ---------- */
const pop = $('pop');
document.addEventListener('click', e => {
  const b = e.target.closest('.src[data-ids]');
  if (b) {
    e.stopPropagation();
    const ids = b.dataset.ids.split(/\s+/).filter(Boolean);
    pop.innerHTML = ids.map(id => { const x = EV[id]; return x ? `<div class="it"><b>${id} · ${esc(x.grade)} · ${esc(x.accessed)}</b><div>${esc(String(x.claim).slice(0, 260))}${x.value ? ' — <b style="font-family:inherit;color:var(--ink);font-size:13px">' + esc(String(x.value).slice(0, 80)) + '</b>' : ''}</div><div class="sub">${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(String(x.source_title || x.url).slice(0, 90))}</a>` : esc(String(x.source_title).slice(0, 140))}</div></div>` : `<div class="it"><b>${id}</b> not found</div>`; }).join('');
    const r = b.getBoundingClientRect();
    pop.style.display = 'block';
    pop.style.left = Math.max(8, Math.min(r.left + scrollX, innerWidth - pop.offsetWidth - 12)) + 'px';
    pop.style.top = (r.bottom + scrollY + 6) + 'px';
    return;
  }
  if (!e.target.closest('#pop')) pop.style.display = 'none';
});
init();
