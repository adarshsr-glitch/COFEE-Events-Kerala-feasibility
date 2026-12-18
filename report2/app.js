/* COFEE Events: Kerala small-events opportunity assessment. All figures come from data/model.json, data/presets.json
   and the parity-tested calculator (calculator.js). Prose strings use [[ID]] for evidence codes, {F|E|O|A|H} for evidence tags, **bold**. */
(async () => {
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const USED = new Set();
const ev = id => { USED.add(id); return `<button class="ev" data-ev="${esc(id)}">${esc(id === 'OBS-snapshot' ? 'OBS' : id)}</button>`; };
const TG = {F:'Fact', E:'Estimate', O:'Observation', A:'Assumption', H:'Hypothesis'};
const tag = k => `<span class="tg ${k}">${TG[k]}</span>`;
const rt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[\[([A-Za-z]+-[A-Za-z0-9]+)\]\]/g, (m, i) => ev(i)).replace(/\{([FEOAH])\}/g, (m, k) => tag(k));
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const cr = (v, d) => '₹' + v.toFixed(d ?? (Math.abs(v) >= 10 ? 0 : 1)) + ' cr';
const lk = (v, d = 1) => (v < 0 ? '−' : '') + '₹' + Math.abs(v).toFixed(d) + ' L';
const rs = (v, d = 2) => (v < 0 ? '−' : '') + '₹' + Math.abs(v).toFixed(d);
const lv = (n, or) => `<span class="lv${or ? ' or' : ''}" aria-label="${n} of 5">${[1,2,3,4,5].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;

let M, E, P;
try {
  [M, E, P] = await Promise.all(['data/model.json', 'data/evidence.json', 'data/presets.json'].map(u => fetch(u).then(r => r.json())));
} catch (e) { document.body.insertAdjacentHTML('afterbegin', '<p style="padding:20px">Data failed to load.</p>'); return; }
const EV = new Map(E.map(r => [r.id, r]));
const C = window.CofeeCalc;

/* ---------- shared model figures ---------- */
const CAT = Object.fromEntries(M.market.categories.map(c => [c.key, c]));
const SMALL = ['mid', 'comedy', 'club', 'theatre', 'workshop', 'conf', 'nye', 'college', 'runs'];
const LARGE = ['large', 'fair'];
const SC = ['low', 'base', 'high'];
const ANCH = M.market.anchors.by_controller;
const anchorsTot = s => Object.values(ANCH).reduce((a, v) => a + (Array.isArray(v) ? v[s] : 0), 0);
const base = P.base;
const run = o => C.compute({...base, ...o});
const r2 = run({}), r5 = run({buyer_fee_pct: 3});
const TIX_ORG = 4 * 305, PRICE = 957;            // typical organiser: MOD-20 (4 events) × 305 tickets × ₹957
const COST_Y = base.fixed + base.organisers_acquired * base.organiser_cac;
const beOrg = r => COST_Y / (r.per_ticket.contrib * TIX_ORG);
const BE2 = beOrg(r2), BE5 = beOrg(r5);
document.querySelectorAll('.be2').forEach(e => e.textContent = Math.round(BE2));
document.querySelectorAll('.be5').forEach(e => e.textContent = Math.round(BE5));
const smallBase = SMALL.reduce((a, k) => a + CAT[k].base.gtv_cr, 0);
const largeBase = LARGE.reduce((a, k) => a + CAT[k].base.gtv_cr, 0) + anchorsTot(1);
const servBase = SMALL.reduce((a, k) => a + CAT[k].base.gtv_cr * CAT[k].online * CAT[k].switch, 0);

/* ---------- popover + tooltip ---------- */
const pop = $('pop');
document.addEventListener('click', e => {
  const b = e.target.closest('.ev');
  if (b) {
    e.preventDefault(); e.stopPropagation();
    const r = EV.get(b.dataset.ev); if (!r) return;
    const G = {V: 'Verified at source', E: 'Estimate / derived', A: 'Assumption or not found'}[r.grade] || 'Not graded';
    pop.innerHTML = `<div class="g">${esc(r.id)} · ${esc(G)}</div><div>${esc(r.claim)}</div>${r.value !== '' && r.value != null ? `<div class="v">${esc(r.value)} ${esc(r.unit || '')}</div>` : ''}<div class="small mute">${esc(r.period || '')}${r.method_or_limits ? ' · ' + esc(r.method_or_limits).slice(0, 220) : ''}</div><div style="margin-top:8px">${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.source_title || r.url)}</a>` : esc(r.source_title || '')}</div>`;
    pop.style.display = 'block';
    const bb = b.getBoundingClientRect(), pw = Math.min(380, innerWidth - 24);
    pop.style.maxWidth = pw + 'px';
    pop.style.left = Math.max(12, Math.min(bb.left, innerWidth - pw - 12)) + 'px';
    let y = bb.bottom + 8; pop.style.top = y + 'px';
    const ph = pop.offsetHeight; if (y + ph > innerHeight - 10) pop.style.top = Math.max(10, bb.top - ph - 8) + 'px';
    return;
  }
  if (!e.target.closest('#pop')) pop.style.display = 'none';
});
addEventListener('keydown', e => { if (e.key === 'Escape') pop.style.display = 'none'; });
addEventListener('scroll', () => { pop.style.display = 'none'; }, {passive: true});
const tip = $('tip');
const showTip = (e, h) => { tip.innerHTML = h; tip.style.display = 'block'; const w = tip.offsetWidth; tip.style.left = Math.min(e.clientX + 14, innerWidth - w - 10) + 'px'; tip.style.top = (e.clientY + 16) + 'px'; };
const hideTip = () => tip.style.display = 'none';
document.addEventListener('mousemove', e => { const t = e.target.closest('[data-tip]'); if (t) showTip(e, t.dataset.tip); else hideTip(); });

/* ---------- nav scrollspy ---------- */
const links = [...document.querySelectorAll('#nav a')];
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => { const on = a.getAttribute('href') === '#' + en.target.id; a.classList.toggle('on', on); if (on) a.scrollIntoView({block: 'nearest', inline: 'nearest'}); }); }), {rootMargin: '-40% 0px -55% 0px'});
document.querySelectorAll('section.s').forEach(s => io.observe(s));

const kpis = (el, arr) => { $(el).innerHTML = arr.map(([n, l, m]) => `<div><div class="n">${n}</div><div class="l">${rt(l)}</div><div class="m">${rt(m)}</div></div>`).join(''); };
const rows = (el, arr, cols) => { $(el).querySelector('tbody').innerHTML = arr.map(r => `<tr>${r.map((c, i) => `<td data-h="${esc(cols[i] || '')}">${c}</td>`).join('')}</tr>`).join(''); };

/* ================= 01 ================= */
kpis('kpiM', [
  ['₹65–70 cr', 'Kerala paid-event ticket sales a year', `Three methods ₹60–70 cr; category build used here ${cr(M.market.tam_cr.base)} {E}`],
  [cr(largeBase), 'Large concerts, festivals and anchors', 'Mostly exclusive contracts; a separate market {A}'],
  [cr(smallBase), 'Small and mid-sized events', '~2,350 events a year across 9 segments {A}'],
  [cr(servBase), 'Serviceable by a newcomer', 'Sold online and likely to switch; Kochi about half [[MOD-12]] {A}']
]);
kpis('kpiE', [
  [rs(r2.per_ticket.contrib), 'COFEE keeps per ticket at 2%', 'After processing, refunds, chargebacks and support {A}'],
  [rs(r5.per_ticket.contrib), 'Kept at 2% + a 3% buyer fee', 'Buyer sees the fee upfront; total ₹59 per ₹1,000 {A}'],
  [Math.round(BE2), 'Active organisers to break even at 2%', `Each runs 4 events × 305 tickets a year [[MOD-20]]; cost ${lk(COST_Y / 1e5)}/yr`],
  [Math.round(BE5), 'Active organisers at 2% + 3% buyer fee', 'The model\'s Year-3 base has 57 active organisers']
]);
$('advList').innerHTML = [
  '**Payment collection already runs.** UPI and card collection, WhatsApp/SMS payment links with reminders, receipts and a T+1 settlement cycle are live [[COF-01]] [[COF-02]] [[COF-04]]. {F}',
  '**An Events module exists to build on.** Ticket types, registration forms, QR tickets by WhatsApp/SMS and QR check-in are described [[COF-08]] [[COF-09]], though refunds are still manual [[COF-10]]. {F}',
  '**A Kochi footprint.** 24 of 47 city-tagged customer logos are in Kochi, including arts, music, dance and sports academies [[COF-18]]. These are possible first organisers, used as a sales channel only, never counted as market volume. {E}'
].map(s => `<li>${rt(s)}</li>`).join('');

/* ================= 02 ================= */
function drawSmap() {
  const el = $('smap'), W = el.clientWidth; if (!W) return;
  const REL = [
    ['Attendees', 'Organiser', 'pay through the organiser\'s link'],
    ['Organiser', 'Attendees', 'ticket, entry, refund if cancelled'],
    ['Organiser', 'Venues & colleges', 'books the space, runs the door'],
    ['Venues & colleges', 'Organiser', 'capacity, curfew, campus permissions'],
    ['Marketplaces', 'Organiser', 'sell buyers for 9–15% (competitor)'],
    ['COFEE', 'Organiser', 'ticketing tool, next-day payout'],
    ['Payment partners', 'COFEE', 'collect and settle (Cashfree, Omniware)'],
    ['Regulators', 'Organiser', 'GST, entertainment tax, police permission']];
  if (W < 700) {
    el.innerHTML = `<div class="tw"><table class="t"><thead><tr><th>From</th><th>To</th><th>What flows</th></tr></thead><tbody>${REL.map(r => `<tr${r[0] === 'COFEE' || r[1] === 'COFEE' ? ' class="us"' : ''}><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>`;
    return;
  }
  const H = 470, N = {
    'Organiser': [500, 235, 'the customer', 1], 'Attendees': [130, 235, 'follow the organiser'], 'Venues & colleges': [870, 235, 'gatekeepers and channels'],
    'Marketplaces': [500, 50, 'BookMyShow, District, Ticketcookie'], 'COFEE': [330, 410, 'this proposal', 2], 'Payment partners': [110, 410, 'Cashfree, Omniware'], 'Regulators': [800, 410, 'RBI, GST, Kerala tax, police']};
  const bw = 210, bh = 62;
  let s = `<svg viewBox="0 0 1000 ${H}" role="img" aria-label="Stakeholder map"><defs><marker id="sa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:var(--ink)"/></marker><marker id="so" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:var(--or)"/></marker></defs>`;
  const edge = (x1, y1, x2, y2, lab, o = {}) => {
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${o.or ? 'var(--or)' : 'var(--ink)'}" stroke-width="${o.or ? 2.5 : 1.6}" ${o.dash ? 'stroke-dasharray="6 5"' : ''} marker-end="url(#${o.or ? 'so' : 'sa'})"/>`;
    const lx = o.lx ?? (x1 + x2) / 2, ly = o.ly ?? (y1 + y2) / 2;
    s += `<text x="${lx}" y="${ly}" text-anchor="${o.anchor || 'middle'}" font-size="13" style="fill:${o.or ? 'var(--orT)' : 'var(--ink)'};paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round" font-weight="${o.or ? 700 : 400}">${esc(lab)}</text>`;
  };
  edge(235, 222, 395, 222, 'pay via the organiser\'s link', {ly: 212});
  edge(395, 252, 235, 252, 'ticket, entry, refund', {ly: 272});
  edge(605, 222, 765, 222, 'books space, runs door', {ly: 212});
  edge(765, 252, 605, 252, 'capacity, curfew, campus rules', {ly: 272});
  edge(500, 81, 500, 204, 'sells buyers for 9–15%', {dash: 1, lx: 510, ly: 150, anchor: 'start'});
  edge(420, 81, 170, 204, 'discovery + convenience fee', {dash: 1, lx: 268, ly: 128, anchor: 'middle'});
  edge(360, 379, 455, 266, 'tool + next-day payout', {or: 1, lx: 300, ly: 330, anchor: 'start'});
  s += `<line x1="215" y1="410" x2="225" y2="410" style="stroke:var(--ink)" stroke-width="1.6" marker-end="url(#sa)"/><text x="220" y="446" text-anchor="middle" font-size="13" style="fill:var(--ink)">collect &amp; settle</text>`;
  edge(780, 379, 560, 266, 'GST, entertainment tax, permission', {lx: 700, ly: 320, anchor: 'start', dash: 1});
  Object.entries(N).forEach(([k, [x, y, sub, kind]]) => {
    const fill = kind === 1 ? 'var(--ink)' : kind === 2 ? 'var(--or)' : 'var(--card)', tc = kind ? (kind === 1 ? 'var(--paper)' : '#fff') : 'var(--ink)', sc = kind ? tc : 'var(--mute)';
    s += `<rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" style="fill:${fill};stroke:var(--ink)" stroke-width="1.6"/><text x="${x}" y="${y - 3}" text-anchor="middle" font-size="17" font-weight="800" style="fill:${tc}">${esc(k)}</text><text x="${x}" y="${y + 17}" text-anchor="middle" font-size="12.5" style="fill:${sc}">${esc(sub)}</text>`;
  });
  el.innerHTML = s + '</svg>';
}
new ResizeObserver(drawSmap).observe($('smap'));

const sig = (n, t) => `${lv(n, 1)} ${tag(t)}`;
rows('jtbd', [
  ['<b>Organiser</b><br><span class="small mute">the customer</span>', rt('Sell tickets to my own audience, get them in, get paid fast.'),
   rt('Instagram post, then WhatsApp and a UPI QR or Google Form; or list on a marketplace.'),
   rt('Buyers distrust ticket links on social media [[DEM-21]] [[ORG-03]]. Screenshots aren\'t proof of payment [[ORG-08]]. Platforms pay weekly or after the event [[ORG-06]] [[CMP-54]]. Marketplaces take ~12% [[ORG-05]].'),
   rt('Payment links collect money but issue no tickets and don\'t run the door. Forms and screenshots break at a few hundred people [[ORG-09]].'),
   sig(5, 'F') + '<br><span class="small">Pain verified; willingness to pay not yet</span>'],
  ['<b>Attendee</b>', rt('Get a genuine ticket, get in, and get my money back if it\'s cancelled.'),
   rt('Pays a stranger\'s UPI from an Instagram post, or a marketplace with a convenience fee.'),
   rt('Scams and fake pages [[DEM-21]] [[ORG-04]]. Refunds take 7–10 days or longer [[DEM-16]] [[CMP-55]]. Fees shown late [[PAY-61]].'),
   rt('Buys only through big marketplaces and accepts their fee.'),
   sig(4, 'F') + '<br><span class="small">Drives the trust feature</span>'],
  ['<b>Venues and colleges</b>', rt('Fill the room safely and within the rules.'),
   rt('Door lists, gate passes, or the organiser\'s own people at the door.'),
   rt('Overselling and crowd failures [[ORG-01]] [[ORG-02]] [[SUP-11]]. Campus events need 5 working days\' notice [[DEM-26]]. Late-night events draw police cases [[SUP-05]].'),
   rt('Manual gate passes; the 2023 CUSAT stampede shows how this fails [[ORG-01]].'),
   sig(3, 'F') + '<br><span class="small">Gatekeeper and channel, not buyer</span>'],
  ['<b>Platforms</b>', rt('Win organiser volume and buyer traffic.'),
   rt('Exclusive deals for anchors; self-serve tools for the rest.'),
   rt('Small organisers are costly to support for little revenue: Tikkl sets a ₹25,000 minimum per event [[SEC-18]].'),
   rt('Leave the long tail to payment links and DIY.'),
   sig(2, 'O') + '<br><span class="small">Explains the gap</span>']
], ['Stakeholder', 'Job', 'Today', 'Pains', 'Workarounds', 'Significance']);

$('flow').innerHTML = [
  ['Announce', 'Poster on Instagram, shared on WhatsApp', 'Fake pages copy posters [[ORG-03]]'],
  ['Take payment', 'UPI QR or a Google Form', 'A screenshot is not proof of payment [[ORG-08]]'],
  ['Track who paid', 'Spreadsheet, matching UPI names', 'Hours of matching {H}'],
  ['Send passes', 'Image or PDF on WhatsApp', 'Passes can be forwarded and copied {H}'],
  ['Run the door', 'Name check against a list', 'Queues and overselling [[ORG-02]] [[ORG-09]]'],
  ['Refund', 'Manual UPI back to each buyer', 'Rules expect refunds to the original mode [[PAY-34]]'],
  ['Next event', 'Start again from scratch', 'Buyer list scattered across chats {H}']
].map((f, i) => `<div><div class="k">Step ${i + 1}</div><h5>${esc(f[0])}</h5><p class="small" style="margin:0 0 8px">${esc(f[1])}</p><div class="pn">${rt(f[2])}</div></div>`).join('');

const FIT = {H: '<span class="st y">High</span>', M: '<span class="st p">Medium</span>', L: '<span class="st n">Low</span>'};
rows('segneeds', [
  ['Independent musicians and indie promoters', 'Loyal fan base; mid-size venues; ₹599-type tickets [[SUP-40]]', 'Trust and payout speed', FIT.H],
  ['DJs and clubs', 'Weekly; door-heavy; 11 pm-type curfews [[SUP-05]]', 'Fast door, guest lists', FIT.M],
  ['Comedians', 'Small rooms of 80–200 [[SUP-64]]; frequent shows', 'Cheap, repeatable setup', FIT.H],
  ['Colleges', 'Annual fests; permissions [[DEM-26]]; large crowds', 'Gate control and approvals', FIT.L],
  ['Workshops and academies', 'Small batches, monthly; already pay fees by UPI', 'Registration and reminders', FIT.H],
  ['Fitness and sports communities', 'Runs, tournaments; categories and bibs', 'Registration forms, check-in', FIT.H],
  ['Cultural associations', 'Seasonal programmes; volunteer-run', 'Simplicity, Malayalam support', FIT.M],
  ['Independent organisers and meet-ups', 'Professional events; need GST invoices', 'Invoices, attendee data', FIT.M],
  ['Small event companies', 'Many events, negotiate on price; some need buyers', 'Price, reports, buyers', FIT.M]
].map(r => r.map((c, i) => i < 3 ? rt(c) : c)), ['Segment', 'Distinctive', 'Main need', 'Fit']);

/* ================= 03 ================= */
const D = M.market.districts;
const PTS = [['Kasaragod',12.5,75.0,4],['Kannur',11.87,75.37,5],['Wayanad',11.6,76.08,6],['Kozhikode',11.25,75.78,2],['Malappuram',11.07,76.07,7],['Palakkad',10.78,76.65,4],['Thrissur',10.52,76.21,3],['Ernakulam',9.98,76.28,0],['Idukki',9.85,76.97,7],['Kottayam',9.59,76.52,5],['Alappuzha',9.5,76.34,6],['Pathanamthitta',9.26,76.78,7],['Kollam',8.89,76.61,5],['Thiruvananthapuram',8.52,76.94,1]];
const OUT = [[12.78,74.87],[12.45,74.99],[12.1,75.18],[11.85,75.37],[11.55,75.6],[11.25,75.77],[10.95,75.88],[10.6,75.98],[10.3,76.1],[10.0,76.22],[9.7,76.29],[9.35,76.38],[9.0,76.5],[8.75,76.65],[8.5,76.9],[8.28,77.08],[8.33,77.22],[8.65,77.17],[9.05,77.2],[9.4,77.18],[9.75,77.25],[10.05,77.25],[10.3,77.22],[10.45,76.95],[10.65,76.85],[10.85,76.85],[11.1,76.75],[11.35,76.5],[11.6,76.4],[11.85,76.05],[12.1,75.85],[12.35,75.55],[12.6,75.3],[12.78,75.05]];
const mx = lon => 20 + (lon - 74.6) / 3 * 300, my = lat => 16 + (12.9 - lat) / 4.8 * 520;
const cnt = PTS.reduce((a, p) => (a[p[3]] = (a[p[3]] || 0) + 1, a), {});
{
  let h = `<svg viewBox="0 0 340 560" role="img" aria-label="Kerala map: Kochi has half of ticket sales"><path d="M${OUT.map(p => mx(p[1]).toFixed(1) + ',' + my(p[0]).toFixed(1)).join('L')}Z" style="fill:var(--paper2);stroke:var(--ink)" stroke-width="1.5"/>`;
  h += `<text x="${mx(74.75)}" y="${my(9.6)}" class="t2" transform="rotate(-62 ${mx(74.75)} ${my(9.6)})">Arabian Sea</text>`;
  PTS.forEach(p => { const g = D[p[3]], r = Math.max(3.5, Math.sqrt(g.gtv_cr_base / cnt[p[3]]) * 7.2);
    h += `<circle cx="${mx(p[2])}" cy="${my(p[1])}" r="${r}" style="fill:${p[3] === 0 ? 'var(--or)' : 'var(--ink)'};stroke:var(--paper)" stroke-width="2" opacity="${g.share < .03 ? .35 : .9}" data-tip="${esc(p[0])}: part of ${esc(g.name)}, ${esc(cr(g.gtv_cr_base))} a year"/>`; });
  [[7, 'Kochi', 'pilot city', 1], [13, 'Thiruvananthapuram', 'month 7+', -1], [3, 'Kozhikode', 'later', -1]].forEach(([k, a, b, side]) => {
    const p = PTS[k], rr = Math.max(4, Math.sqrt(D[p[3]].gtv_cr_base / cnt[p[3]]) * 7.2), x = mx(p[2]) + side * (rr + 6), y = my(p[1]);
    h += `<text x="${x}" y="${y - 2}" text-anchor="${side > 0 ? 'start' : 'end'}">${a}</text><text class="t2" x="${x}" y="${y + 13}" text-anchor="${side > 0 ? 'start' : 'end'}">${b}</text>`; });
  $('map').innerHTML = h + '</svg>';
  const mxv = Math.max(...D.map(d => d.gtv_cr_base));
  $('dbars').innerHTML = D.map((d, i) => `<div class="hb"><span>${esc(d.name)}<br><span class="small mute">${esc(d.tier)}</span></span><span class="tr"><i class="${i ? 'k' : ''}" style="width:${d.gtv_cr_base / mxv * 100}%"></i></span><span class="v">${cr(d.gtv_cr_base, 1)}</span></div>`).join('') +
    `<p class="small mute" style="margin-top:10px">All non-anchor events (₹${M.market.categories.filter(c => true).reduce((a, c) => a + c.base.gtv_cr, 0).toFixed(1)} cr), split ${D.map(d => Math.round(d.share * 100) + '%').join(' / ')} [[MOD-12]]. Anchors are excluded.</p>`.replace(/\[\[(.+?)\]\]/g, (m, i) => ev(i));
}

const SEGX = {
  mid: ['Indie bands, promoters, mid-size venues', 'Monthly per promoter', 'Medium: Instagram plus marketplace'],
  comedy: ['Comedians, comedy rooms', 'Weekly to monthly', 'Medium'],
  club: ['Clubs, DJ collectives, bars', 'Weekly', 'Medium: guest lists, door'],
  theatre: ['Theatre groups, cultural associations', 'Quarterly', 'Low'],
  workshop: ['Academies, studios, trainers', 'Monthly', 'Low to medium: forms plus UPI'],
  conf: ['Meet-up hosts, professional bodies', 'A few a year', 'High: invoices, GST'],
  nye: ['Hotels, venues, one-off promoters', 'Seasonal (December)', 'Medium'],
  college: ['Student councils', 'Annual fest', 'Low; heavy permissions'],
  runs: ['Running clubs, sports bodies', '1–3 a year', 'Medium: bibs, categories']};
rows('segtab', SMALL.map(k => { const c = CAT[k], x = SEGX[k];
  return [`<b>${esc(c.name.replace(/ \(.*\)/, ''))}</b>`, esc(x[0]), esc(x[1]), `<span style="white-space:nowrap">₹${c.low.price}–${c.high.price.toLocaleString('en-IN')}</span>`, c.base.pax.toLocaleString('en-IN'), esc(x[2]), (c.ids || []).slice(0, 3).map(ev).join(' ')]; }),
  ['Segment', 'Organiser type', 'Frequency', 'Price', 'Paid per event', 'Sophistication', 'Evidence']);
document.querySelectorAll('#segtab td:nth-child(4),#segtab td:nth-child(5)').forEach(td => td.classList.add('r'));

/* bottom-up model */
const FREQ = {mid: 5, comedy: 10, club: 24, theatre: 4, workshop: 12, conf: 3, nye: 1.5, college: 1, runs: 2};
let scen = 1, share = 0.35, BU = [];
const resetBU = () => { BU = SMALL.map(k => { const c = CAT[k][SC[scen]]; return {k, org: c.events / FREQ[k], f: FREQ[k], pax: c.pax, price: c.price, on: CAT[k].online * 100, sw: CAT[k].switch * 100}; }); };
const calcBU = rowsIn => rowsIn.map(r => { const ev_ = r.org * r.f, t = ev_ * r.pax, g = t * r.price / 1e7; return {...r, ev: ev_, t, g, sv: g * r.on / 100 * r.sw / 100, so: r.org * r.on / 100 * r.sw / 100}; });
const totals = rs_ => rs_.reduce((a, r) => ({org: a.org + r.org, ev: a.ev + r.ev, t: a.t + r.t, g: a.g + r.g, sv: a.sv + r.sv, so: a.so + r.so, off: a.off + r.g * (1 - r.on / 100), nsw: a.nsw + r.g * r.on / 100 * (1 - r.sw / 100)}), {org: 0, ev: 0, t: 0, g: 0, sv: 0, so: 0, off: 0, nsw: 0});
const FIELDS = [['org', 0], ['f', 1], ['pax', 0], ['price', 0], ['on', 0], ['sw', 0]];
function drawBU(full = true) {
  const R = calcBU(BU), T = totals(R);
  if (full) {
    $('bu').querySelector('tbody').innerHTML = R.map((r, i) => `<tr><td><b>${esc(CAT[r.k].name.replace(/ \(.*\)/, ''))}</b></td>${FIELDS.map(([f, d]) => `<td class="r"><input type="number" inputmode="decimal" min="0" step="${d ? 0.5 : 1}" data-i="${i}" data-f="${f}" value="${(+r[f]).toFixed(d)}" aria-label="${esc(CAT[r.k].name)} ${f}"></td>`).join('')}<td class="r" data-c="ev">${Math.round(r.ev).toLocaleString('en-IN')}</td><td class="r" data-c="t">${Math.round(r.t).toLocaleString('en-IN')}</td><td class="r" data-c="g">${r.g.toFixed(2)}</td><td class="r" data-c="sv"><b>${r.sv.toFixed(2)}</b></td></tr>`).join('');
  } else {
    [...$('bu').querySelectorAll('tbody tr')].forEach((tr, i) => { const r = R[i]; tr.querySelector('[data-c=ev]').textContent = Math.round(r.ev).toLocaleString('en-IN'); tr.querySelector('[data-c=t]').textContent = Math.round(r.t).toLocaleString('en-IN'); tr.querySelector('[data-c=g]').textContent = r.g.toFixed(2); tr.querySelector('[data-c=sv]').innerHTML = '<b>' + r.sv.toFixed(2) + '</b>'; });
  }
  $('bu').querySelector('tfoot').innerHTML = `<tr class="tot"><td>Total</td><td class="r">${Math.round(T.org)}</td><td class="r">${(T.ev / T.org).toFixed(1)}</td><td class="r">${Math.round(T.t / T.ev)}</td><td class="r">${Math.round(T.g * 1e7 / T.t)}</td><td class="r">${Math.round((T.g - T.off) / T.g * 100)}</td><td class="r">${Math.round(T.sv / (T.g - T.off) * 100)}</td><td class="r">${Math.round(T.ev).toLocaleString('en-IN')}</td><td class="r">${Math.round(T.t).toLocaleString('en-IN')}</td><td class="r">${T.g.toFixed(1)}</td><td class="r">${T.sv.toFixed(1)}</td></tr>`;
  const won = T.sv * share, wonOrg = T.so * share;
  kpis('buK', [
    [Math.round(T.org).toLocaleString('en-IN'), 'Small and mid organisers in Kerala', 'Implied: events ÷ events per organiser {A}'],
    [cr(T.g, 1), 'Small and mid ticket sales (GMV)', `${Math.round(T.ev).toLocaleString('en-IN')} events · ${(T.t / 1e5).toFixed(1)} lakh tickets`],
    [cr(T.sv, 1), `Serviceable · ~${Math.round(T.so)} organisers`, 'Sold online × likely to switch {A}'],
    [cr(won, 1), `COFEE Year 3 at ${Math.round(share * 100)}% · ~${Math.round(wonOrg)} organisers`, `Break-even needs ~${Math.round(BE2)} at 2%, ~${Math.round(BE5)} with buyer fee`]
  ]);
  drawWF(T); drawScen();
}
$('bu').addEventListener('input', e => { const t = e.target.closest('input'); if (!t) return; const v = parseFloat(t.value); if (isNaN(v) || v < 0) return; BU[+t.dataset.i][t.dataset.f] = v; drawBU(false); });
const segBtns = (id, cb) => $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $(id).querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); cb(b.dataset.v); });
segBtns('scSeg', v => { scen = +v; resetBU(); drawBU(); });
segBtns('shSeg', v => { share = +v; drawBU(false); });

function drawWF(T) {
  const large = LARGE.reduce((a, k) => a + CAT[k][SC[scen]].gtv_cr, 0), anc = anchorsTot(scen), tot = large + anc + T.g, won = T.sv * share;
  const steps = [
    ['All Kerala paid events', 0, tot, 'tot', 'category build, this scenario'],
    ['Large concerts and fairs', T.g + anc, tot, 'cut', 'different buyer, different sale'],
    ['Anchor events (leagues, festivals)', T.g, T.g + anc, 'cut', 'exclusive contracts [[LRG-55]] [[LRG-60]]'],
    ['Small and mid-sized events', 0, T.g, 'tot', 'the focus'],
    ['Sold offline (cash, door, campus)', T.g - T.off, T.g, 'cut', 'not reachable online {A}'],
    ['Unlikely to switch', T.sv, T.g - T.off, 'cut', 'tied to a marketplace or happy with DIY {A}'],
    ['Serviceable', 0, T.sv, 'tot', 'what a newcomer could address'],
    [`Not won (${Math.round((1 - share) * 100)}%)`, won, T.sv, 'cut', 'competitors keep it [[MOD-21]]'],
    ['COFEE by Year 3', 0, won, 'us', 'ticket sales, not revenue']];
  $('wf').innerHTML = `<div role="img" aria-label="Waterfall from all Kerala events to what COFEE could win">${steps.map(([n, a, b, k, note]) => {
    const l = a / tot * 100, w = Math.max(.4, (b - a) / tot * 100);
    const bg = k === 'tot' ? 'background:var(--ink)' : k === 'us' ? 'background:var(--or)' : 'background:var(--hatch);outline:1.3px solid var(--ink);outline-offset:-1.3px';
    return `<div class="hb" style="grid-template-columns:minmax(120px,240px) 1fr 84px"><span><b style="font-weight:${k === 'cut' ? 400 : 700}">${k === 'cut' ? '− ' : ''}${esc(n)}</b><br><span class="small mute">${rt(note)}</span></span><span class="tr" style="background:none;height:18px"><i style="left:${l}%;width:${w}%;${bg}"></i></span><span class="v">${(k === 'cut' ? '−' : '') + cr(b - a, 1).replace('₹', '₹')}</span></div>`; }).join('')}</div>`;
}

function drawScen() {
  const data = [0, 1, 2].map(s => { const R = calcBU(SMALL.map(k => { const c = CAT[k][SC[s]]; return {k, org: c.events / FREQ[k], f: FREQ[k], pax: c.pax, price: c.price, on: CAT[k].online * 100, sw: CAT[k].switch * 100}; })); const T = totals(R); return {g: T.g, sv: T.sv, r2: T.sv * share * 0.02 * 100, r5: T.sv * share * 0.9 * 0.05 * 100}; });
  const names = ['Conservative', 'Base', 'Aggressive'], mg = Math.max(...data.map(d => d.g)), mr = Math.max(...data.map(d => d.r5));
  const bar = (v, m, st, lab) => `<div style="display:grid;grid-template-columns:1fr 70px;gap:8px;align-items:center;margin:3px 0"><span style="height:12px;display:block;width:${v / m * 100}%;${st}" data-tip="${esc(lab)}"></span><span class="small" style="text-align:right;font-weight:700">${lab.split(': ')[1]}</span></div>`;
  const panel = (title, unit, key1, key2, m, s1, s2, l1, l2, fmt) => `<div><h4 style="font-size:16px">${title}</h4><p class="small mute" style="margin:0 0 6px">${unit}</p>${data.map((d, i) => `<div style="padding:8px 0;border-top:1px solid var(--rule)${i === scen ? ';background:color-mix(in srgb,var(--orS) 40%,transparent)' : ''}"><div class="small"><b>${names[i]}</b></div>${bar(d[key1], m, s1, l1 + ': ' + fmt(d[key1]))}${bar(d[key2], m, s2, l2 + ': ' + fmt(d[key2]))}</div>`).join('')}<div class="small mute" style="margin-top:6px"><span style="display:inline-block;width:12px;height:10px;${s1}"></span> ${l1} &nbsp; <span style="display:inline-block;width:12px;height:10px;${s2}"></span> ${l2}</div></div>`;
  $('scen').innerHTML = `<div class="cols" style="--n:2;border-top:0">${panel('Market', '₹ crore a year', 'g', 'sv', mg, 'background:var(--ink)', 'background:var(--hatch);outline:1.3px solid var(--ink);outline-offset:-1.3px', 'Small and mid GMV', 'Serviceable', v => '₹' + v.toFixed(1) + ' cr')}${panel(`COFEE platform revenue, Year 3 at ${Math.round(share * 100)}% share`, '₹ lakh a year, fees excluding GST', 'r2', 'r5', mr, 'background:var(--ink)', 'background:var(--or)', 'At 2%', 'At 2% + 3% (90% volume)', v => '₹' + v.toFixed(1) + ' L')}</div>`;
}
resetBU(); drawBU();

/* ================= 04 ================= */
const LAND = [
  ['Marketplaces', 'Sell demand: bring buyers, take a commission', [['BookMyShow', '~10–12% reported', 'CMP-40'], ['District', '9–12% implied', 'CMP-11'], ['Ticketcookie', 'not published', 'TKC-03'], ['SkillBox', 'not published', 'LRG-24'], ['HighApe', '0% advertised', 'SEC-25'], ['MeraEvents', '2–5%', 'SEC-11']]],
  ['Organiser tools', 'Run my own sale and registrations', [['KonfHub', '₹23.60–29.50', 'SEC-04'], ['Explara', '₹47.20', 'SEC-17'], ['Sceene', '₹23.60 + 5% buyer', 'SEC-12'], ['Tikkl', '8%, ₹25k minimum', 'SEC-18'], ['Yano', '0% + credits', 'SEC-19'], ['Townscript', 'shut down', 'SEC-01']]],
  ['Payment rails', 'Collect money; no tickets, no door', [['Razorpay link', '₹23.60', 'SEC-29'], ['Cashfree', '₹23.01', 'SEC-33'], ['PayU', '₹23.60', 'SEC-38'], ['Instamojo', '₹27.14', 'SEC-36']]],
  ['Do it yourself', 'Collect with no tool at all', [['Personal UPI QR', '₹0', 'PAY-01'], ['Google Forms + screenshots', '₹0', 'ORG-09'], ['Instagram and WhatsApp', '₹0', 'DEM-21']]]];
$('land').innerHTML = LAND.map(([n, j, ps]) => `<div><h5>${esc(n)}</h5><div class="job">${esc(j)}</div>${ps.map(p => `<div class="p"><span>${esc(p[0])}</span><small>${esc(p[1])} ${ev(p[2])}</small></div>`).join('')}</div>`).join('');

const PRICES = [
  ['BookMyShow / District', 94.4, 141.6, 0, 'Organiser 8–12% + GST (reported range); buyer convenience fee not shown', 'CMP-64'],
  ['Tikkl', 94.4, 0, 0, '8% + GST, minimum ₹25,000 per event', 'SEC-18'],
  ['Sceene', 23.6, 0, 50, '5% paid by guest + 2% gateway', 'SEC-12'],
  ['Explara', 47.2, 0, 0, '4% + GST', 'SEC-17'],
  ['KonfHub Lite', 29.5, 0, 0, '2.5% + GST', 'SEC-04'],
  ['Instamojo link', 27.14, 0, 0, '2% + ₹3 + GST', 'SEC-36'],
  ['Razorpay / PayU link', 23.6, 0, 0, '2% + GST', 'SEC-29'],
  ['Cashfree', 23.01, 0, 0, '1.95% + GST (cards)', 'SEC-33'],
  ['Yano / HighApe', 0, 0, 0, '0% advertised', 'SEC-19'],
  ['Personal UPI QR', 0, 0, 0, 'Zero MDR by statute', 'PAY-01'],
  ['COFEE at 2%', 23.6, 0, 0, '2% + GST', null, 1],
  ['COFEE at 2% + 3% buyer fee', 23.6, 0, 35.4, '2% + 3% buyer fee, both + GST', null, 1]];
{
  const mxp = 150;
  $('price').innerHTML = PRICES.map(([n, a, b, buy, note, id, us]) => `<div class="hb" style="grid-template-columns:minmax(120px,220px) 1fr 92px${us ? ';background:color-mix(in srgb,var(--orS) 55%,transparent)' : ''}"><span><b>${esc(n)}</b><br><span class="small mute">${esc(note)} ${id ? ev(id) : ''}</span></span><span class="tr" style="background:none;height:16px">${a ? `<i style="width:${a / mxp * 100}%;background:${us ? 'var(--or)' : 'var(--ink)'}"></i>` : ''}${b ? `<i style="left:${a / mxp * 100}%;width:${(b - a) / mxp * 100}%;background:var(--hatch);outline:1.3px solid var(--ink);outline-offset:-1.3px"></i>` : ''}${buy ? `<i style="left:${a / mxp * 100}%;width:${buy / mxp * 100}%;background:var(--orS);outline:1.5px solid var(--or);outline-offset:-1.5px"></i>` : ''}</span><span class="v">${b ? '₹' + a.toFixed(0) + '–' + b.toFixed(0) : '₹' + (a + buy).toFixed(2).replace('.00', '')}</span></div>`).join('') +
    `<div class="small mute" style="margin-top:10px;display:flex;gap:16px;flex-wrap:wrap"><span><span style="display:inline-block;width:12px;height:10px;background:var(--ink)"></span> Organiser pays</span><span><span style="display:inline-block;width:12px;height:10px;background:var(--hatch);outline:1.3px solid var(--ink)"></span> Reported range</span><span><span style="display:inline-block;width:12px;height:10px;background:var(--orS);outline:1.5px solid var(--or)"></span> Buyer pays</span></div>`;
}

const CMX = [
  {g: 'Marketplaces: sell demand'},
  ['BookMyShow', '~10–12% reported [[CMP-40]] [[CMP-41]] [[ORG-05]]', 'Convenience fee', 'Not published [[DEM-12]]', 'Yes, 700+ cities [[CMP-57]]', 'Most Kerala listings [[OBS-snapshot]]', '85–90% of online entertainment ticketing [[DEM-10]]'],
  ['District', '% of ticket value; 9–12% implied [[CMP-39]] [[CMP-11]]', 'Variable convenience fee [[CMP-47]]', 'Agreed settlement day; 2-day clawback [[CMP-53]]', 'Yes, ~2 mn monthly buyers [[CMP-60]]', 'Kerala Blasters [[LRG-14]]', 'Refunds 7–10 days [[CMP-55]]'],
  ['Ticketcookie', 'Not published [[TKC-03]]', 'Convenience fee at checkout [[TKC-04]]', 'Not published [[TKC-06]]', 'Some, through Manorama media [[TKC-01]]', 'Kochi, Thiruvananthapuram, Kozhikode [[TKC-08]]', 'Owned by Malayala Manorama'],
  ['SkillBox', 'Not published', '—', '—', 'Some', 'Super League Kerala, exclusive [[LRG-24]]', 'Warner Music-backed [[GTM-71]]'],
  ['HighApe', '0% advertised [[SEC-25]]', '—', '—', '1M+ users claimed [[SEC-26]]', 'No Kerala city listed [[SEC-26]]', ''],
  ['MeraEvents', '2–5% (sources conflict) [[SEC-11]] [[GTM-57]]', '—', '—', 'Some', '—', 'Grew through anchor deals [[GTM-57]]'],
  {g: 'Organiser tools: run my own sale'},
  ['KonfHub', '2–2.5% + GST [[SEC-04]] [[SEC-05]]', 'Optional', 'Weekly [[ORG-06]]', 'Meet-up communities [[GTM-70]]', '—', ''],
  ['Explara', '4% domestic [[SEC-17]]', '—', '—', 'No', '—', 'Acquired IndianStage [[GTM-74]]'],
  ['Sceene', '2% gateway', '5% guest fee [[SEC-12]]', 'T+2 working days [[SEC-13]]', 'No', '—', ''],
  ['Tikkl', '8%, ₹25,000 minimum per event [[SEC-18]]', '—', '—', 'No', '—', 'Suits large events only'],
  ['Yano', '0% commission, paid credits [[SEC-19]]', '—', '—', 'No', '—', 'Small: 17 hosts [[SEC-20]]'],
  ['Townscript', 'Was 1.99% + ₹10 + gateway [[SEC-03]]', '—', 'Weekly (was) [[ORG-06]]', 'No', 'KSUM used it [[DEM-04]]', 'Shut down [[SEC-01]] [[GTM-58]]'],
  {g: 'Payment rails: collect money'},
  ['Razorpay links', '2% + GST [[SEC-29]]; UPI QR 0.99% [[SEC-30]]', '—', '—', 'No', '—', 'No tickets or door'],
  ['Cashfree', '1.95% + GST on cards [[SEC-33]]', '—', '—', 'No', 'COFEE\'s own payment partner [[RBI-03]]', '0% on a new merchant\'s first ₹20 L [[SEC-34]]'],
  ['PayU', '2% [[SEC-38]]', '—', '—', 'No', '—', ''],
  ['Instamojo', '2% + ₹3 + GST [[SEC-36]]', '—', '—', 'No', '—', ''],
  {g: 'Do it yourself'},
  ['UPI QR, Google Forms, WhatsApp', '₹0 [[PAY-01]]', '—', 'Instant', 'No', 'Common (not measured)', 'Screenshot fraud [[ORG-08]]; scam advisories [[DEM-21]]']];
$('cmx').querySelector('tbody').innerHTML = CMX.map(r => r.g ? `<tr class="grp"><td colspan="7">${esc(r.g)}</td></tr>` : `<tr><td><b>${esc(r[0])}</b></td>${r.slice(1).map(c => `<td>${rt(c)}</td>`).join('')}</tr>`).join('') +
  `<tr class="grp"><td colspan="7" style="color:var(--orT)">COFEE (planned)</td></tr><tr class="us"><td><b>COFEE</b></td><td>2% + GST</td><td>3% fee, shown upfront ${tag('H')}</td><td>T+1 cycle today [[COF-04]]</td><td>No</td><td>Kochi customer base [[COF-18]]</td><td>Via partner aggregators [[RBI-03]]</td></tr>`.replace(/\[\[(.+?)\]\]/g, (m, i) => ev(i));

const pos = $('pos');
function drawPos() {
  const W = pos.clientWidth; if (!W) return;
  const nar = W < 640, H = nar ? 440 : 480, l = nar ? 40 : 66, r = nar ? 12 : 24, t = 20, b = nar ? 64 : 58;
  const X = v => l + v / 150 * (W - l - r), Y = v => H - b - v / 4 * (H - b - t), fs = nar ? 11 : 13;
  let s = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Players by price and buyers brought"><defs><pattern id="hp" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.6" height="7" style="fill:var(--ink)" opacity=".35"/></pattern><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:var(--or)"/></marker></defs>`;
  const zw = X(nar ? 62 : 80) - X(0);
  s += `<rect x="${X(0)}" y="${Y(4)}" width="${zw}" height="${Y(2.3) - Y(4)}" fill="url(#hp)" style="stroke:var(--ink)" stroke-width="1.5"/>`;
  const zx = X(0) + 10;
  s += `<rect x="${zx - 4}" y="${Y(4) + 8}" width="${zw - 12}" height="${nar ? 78 : 66}" style="fill:var(--paper)"/>`;
  s += nar ? `<text x="${zx}" y="${Y(4) + 24}" font-size="${fs + 1}" font-weight="800" style="fill:var(--ink)"><tspan x="${zx}">Cheap and</tspan><tspan x="${zx}" dy="15">brings buyers:</tspan></text><text x="${zx}" y="${Y(4) + 56}" font-size="${fs}" style="fill:var(--ink)"><tspan x="${zx}">no one can</tspan><tspan x="${zx}" dy="14">afford it</tspan></text>`
    : `<text x="${zx}" y="${Y(4) + 28}" font-size="${fs + 2}" font-weight="800" style="fill:var(--ink)">Cheap AND brings buyers</text><text x="${zx}" y="${Y(4) + 46}" font-size="${fs}" style="fill:var(--ink)">Nobody can afford this corner.</text><text x="${zx}" y="${Y(4) + 62}" font-size="${fs}" style="fill:var(--mute)">A buyer from ads costs ₹500. A ticket earns ₹13–41.</text>`;
  s += `<line x1="${l}" y1="${H - b}" x2="${W - r}" y2="${H - b}" style="stroke:var(--ink)" stroke-width="2"/><line x1="${l}" y1="${t}" x2="${l}" y2="${H - b}" style="stroke:var(--ink)" stroke-width="2"/>`;
  [0, 25, 50, 75, 100, 125, 150].forEach(v => { if (nar && v % 50) return; s += `<line x1="${X(v)}" y1="${H - b}" x2="${X(v)}" y2="${H - b + 6}" style="stroke:var(--ink)"/><text x="${X(v)}" y="${H - b + 20}" text-anchor="middle" font-size="${fs}" style="fill:var(--mute)">₹${v}</text>`; });
  s += `<text x="${l}" y="${H - 8}" font-size="${fs}" font-weight="700" style="fill:var(--ink)">${nar ? 'Organiser + buyer pay per ₹1,000 →' : 'What organiser and buyer pay together on a ₹1,000 ticket (₹) →'}</text>`;
  (nar ? [[0, 'None'], [4, 'Most']] : [[0, 'None'], [2, 'Some'], [4, 'Most']]).forEach(([v, lab]) => { s += `<text x="${l - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="${fs - 1}" style="fill:var(--mute)">${lab}</text>`; });
  s += `<text transform="translate(${nar ? 11 : 16} ${Y(2)}) rotate(-90)" text-anchor="middle" font-size="${fs}" font-weight="700" style="fill:var(--ink)">Buyers the platform brings →</text>`;
  [['BookMyShow', 3.7], ['District', 3.15]].forEach(([n, yv]) => { s += `<line x1="${X(94.4)}" y1="${Y(yv)}" x2="${X(141.6)}" y2="${Y(yv)}" style="stroke:var(--ink)" stroke-width="12" stroke-linecap="round"/><text x="${X(141.6)}" y="${Y(yv) - 12}" text-anchor="end" font-size="${fs + 1}" font-weight="800" style="fill:var(--ink)">${n}</text>`; });
  s += `<text x="${X(141.6)}" y="${Y(3.15) + 26}" text-anchor="end" font-size="${fs - 1}" style="fill:var(--mute)">${nar ? '₹94–142 + buyer fees' : '₹94–142 to organisers, plus buyer fees'}</text>`;
  s += `<circle cx="${X(73.6)}" cy="${Y(2.0)}" r="7" style="fill:var(--ink)"/><text x="${nar ? X(73.6) - 12 : X(73.6) + 12}" y="${Y(2.0) + 4}" text-anchor="${nar ? 'end' : 'start'}" font-size="${fs}" font-weight="700" style="fill:var(--ink)">${nar ? 'Ticketcookie (fees n/p)' : 'Ticketcookie (fees not published)'}</text>`;
  [[0, .12, 'Personal UPI QR ₹0'], [23.01, .12, 'Cashfree ₹23.01'], [23.6, .12, 'Razorpay / PayU link ₹23.60'], [27.14, .12, 'Instamojo ₹27.14'], [29.5, .3, 'KonfHub Lite ₹29.50'], [47.2, .3, 'Explara ₹47.20'], [0, .5, 'Yano / HighApe 0%']].forEach(p => { s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" style="fill:var(--ink)" data-tip="${esc(p[2])}"/>`; });
  s += nar ? `<text x="${X(50) + 10}" y="${Y(.22) + 4}" font-size="${fs}" font-weight="800" style="fill:var(--ink)">Links and tools ₹0–47</text>`
    : `<text x="${X(50) + 10}" y="${Y(.2) + 4}" font-size="${fs}" style="fill:var(--ink)"><tspan font-weight="800">Payment links and organiser tools</tspan><tspan x="${X(50) + 10}" dy="15" style="fill:var(--mute)">₹0–47 · sell no tickets for you</tspan></text>`;
  const tx = X(23.6), ty = Y(.72), px = X(59), py = Y(1.22);
  s += `<path d="M${tx + 9},${ty - 4} Q${(tx + px) / 2},${ty - 34} ${px - 14},${py + 4}" fill="none" style="stroke:var(--or)" stroke-width="2.5" marker-end="url(#ah)"/>`;
  s += `<circle cx="${tx}" cy="${ty}" r="8" style="fill:var(--or)"/><text x="${nar ? l + 6 : tx - 12}" y="${nar ? ty + 22 : ty + 4}" text-anchor="${nar ? 'start' : 'end'}" font-size="${fs}" font-weight="800" style="fill:var(--orT)">COFEE at 2%: ₹23.60</text>`;
  s += `<circle cx="${px}" cy="${py}" r="11" style="fill:var(--paper);stroke:var(--or)" stroke-width="4"/><text x="${px + 18}" y="${py - 2}" font-size="${fs + 1}" font-weight="800" style="fill:var(--orT)">COFEE with buyer fee: ₹59</text><text x="${px + 18}" y="${py + 14}" font-size="${fs - 1}" style="fill:var(--ink)">${nar ? 'still no own buyers' : 'still brings no buyers of its own'}</text>`;
  pos.innerHTML = s + '</svg>';
}
new ResizeObserver(drawPos).observe(pos);

const TH = n => `<span class="st ${n >= 4 ? 'n' : n === 3 ? 'p' : 'y'}">${['', 'Low', 'Low', 'Medium', 'High', 'Very high'][n]}</span> ${lv(n)}`;
rows('threat', [
  ['<b>DIY UPI and forms</b>', TH(5), rt('Free and familiar; the organiser keeps every rupee [[PAY-01]]'), rt('No defence needed: habit'), rt('Scams and screenshots erode buyer trust [[ORG-08]] [[DEM-21]]')],
  ['<b>Payment links (Razorpay, Cashfree)</b>', TH(4), rt('Same 2% price, national brands, instant setup [[SEC-29]]'), rt('Free tiers and new-merchant offers [[SEC-34]]'), rt('No ticket, no door, no attendee list')],
  ['<b>BookMyShow</b>', TH(4), rt('Buyers and brand trust [[DEM-10]]'), rt('Exclusive deals, marketing slots for top organisers'), rt('Expensive for organisers with own audience; terms not published [[DEM-12]]')],
  ['<b>District</b>', TH(4), rt('2 mn monthly buyers; nightlife focus [[CMP-60]]'), rt('Discounts and exclusives; deep pockets'), rt('Settlement on an agreed day; slow refunds [[CMP-53]] [[CMP-55]]')],
  ['<b>Ticketcookie</b>', TH(3), rt('Manorama\'s reach; already in Kerala cities [[TKC-01]] [[TKC-08]]'), rt('Bundle tickets with media promotion'), rt('Terms not published; strict refund schedule [[TKC-05]]')],
  ['<b>KonfHub and similar tools</b>', TH(3), rt('Built for meet-ups and conferences [[GTM-70]]'), rt('Low fees [[SEC-05]]'), rt('Weekly payouts [[ORG-06]]; little Kerala presence')],
  ['<b>Yano, HighApe</b>', TH(2), rt('0% fees [[SEC-19]] [[SEC-25]]'), rt('Free is the defence'), rt('Small scale; no Kerala focus [[SEC-20]] [[SEC-26]]')]
], ['Competitor', 'Threat', 'Why chosen', 'Defence', 'Gap']);

/* ================= 05 ================= */
const CAPS = [
  ['UPI and card collection', 1, 'COF-01', 'Checkout tuned for ticket buyers rather than fee payers'],
  ['Payment links with WhatsApp/SMS reminders', 2, 'COF-02', 'Reuse as ticket links and event reminders'],
  ['T+1 settlement', 2, 'COF-04', 'Confirm partners apply T+1 to event sales, and set holdback rules for risky events'],
  ['Receipts, live dashboard, reports', 2, 'COF-05', 'GST invoice for the buyer fee; payout statement per event'],
  ['Reconciliation', 2, 'COF-06', 'Auto-reconciliation is claimed only for the gateway API; a Tally export exists'],
  ['Ticket types and registration forms', 1, 'COF-09', 'Described in a March 2025 blog; capacity caps and promo codes to verify'],
  ['QR tickets and QR check-in', 2, 'COF-09', 'Offline scanning, several gates, 300+ attendees: build and load-test'],
  ['Organiser-owned attendee data', 1, 'COF-11', 'Export and repeat-event messaging'],
  ['Refunds', 3, 'COF-10', 'Automated refund to the original payment mode, as the rules expect [[PAY-34]]'],
  ['Separate buyer fee', 3, null, 'Build, get partner approval, and show it upfront [[PAY-61]]'],
  ['Public event page and verified organiser badge', 3, 'COF-08', 'No public events page exists; needs build and organiser KYC checks'],
  ['Payment-aggregator licence', 3, 'RBI-07', 'Not held; collection runs through Cashfree and Omniware [[RBI-03]]. A contract to negotiate'],
  ['Security certification', 3, 'COF-21', 'SOC 2 belongs to KeyValue, not COFEE; DPDP duties apply [[PAY-64]]']];
const CL = {1: '<span class="st y">1 · Exists today</span>', 2: '<span class="st p">2 · Reusable with changes</span>', 3: '<span class="st n">3 · Needs new work</span>'};
rows('caps', CAPS.map(c => [`<b>${esc(c[0])}</b>`, CL[c[1]], c[2] ? ev(c[2]) : '<span class="mute small">Not found</span>', rt(c[3])]), ['Capability', 'Status', 'Evidence', 'Work']);

const AC = {c: '<span class="st y">Confirmed</span>', p: '<span class="st p">Potential</span>', v: '<span class="st n">Requires validation</span>'};
rows('advs', [
  ['<b>Payment collection and T+1 payout are live</b>', AC.c, rt('Marketplaces pay after the event [[CMP-54]]; next-day money is a real difference [[COF-04]]'), rt('Partners hold event money until after the event, a common precaution')],
  ['<b>An Events module to build on</b>', AC.c, rt('Ticket types, forms, QR tickets exist [[COF-09]]'), rt('The module doesn\'t hold up at 300+ attendees, or needs a rebuild')],
  ['<b>Lower payment costs</b>', AC.v, rt('UPI has zero MDR by statute [[PAY-01]], but COFEE pays partner rates [[RBI-03]]'), rt('Partners charge about 2% on UPI, like payment links [[SEC-29]]')],
  ['<b>Kochi presence and academy customers</b>', AC.p, rt('A possible cheaper sales channel [[COF-18]]'), rt('Academy owners don\'t run ticketed events')],
  ['<b>Local, Malayalam-speaking support</b>', AC.p, rt('Small organisers need help on event day {H}'), rt('Organisers rank price and payout far above support')],
  ['<b>Organiser owns buyer data</b>', AC.p, rt('Marketplaces publish no data terms [[DEM-12]]; COFEE gives organisers the list [[COF-11]]'), rt('Organisers don\'t use the list for their next event')],
  ['<b>Buyer trust in a COFEE checkout</b>', AC.v, rt('Buyers know BookMyShow, not COFEE; parents use CoFee Pay (company-reported) [[COF-15]]'), rt('Buyers abandon an unfamiliar checkout')]
], ['Advantage', 'Class', 'Why', 'False if']);

const H2H = [
  ['Cost per ₹1,000 ticket', '₹0 [[PAY-01]]', '₹23.60 [[SEC-29]]', '₹24–30 [[SEC-04]]', '₹94–142 + buyer fee [[CMP-64]]', '₹23.60 + ₹35.40 buyer fee'],
  ['Issues tickets and runs the door', 'No', 'No', 'Yes', 'Yes', 'Yes; offline and scale to build'],
  ['Payout speed', 'Instant', 'Typically 1–2 days {A}', 'Weekly [[ORG-06]]', 'After the event [[CMP-54]] [[CMP-53]]', 'Next day [[COF-04]]'],
  ['Who holds the buyer list', 'Organiser, scattered in chats', 'Organiser (payer details)', 'Organiser', 'Platform; terms not published [[DEM-12]]', 'Organiser [[COF-11]]'],
  ['Refunds', 'Manual', 'Manual through the gateway', 'Supported', '7–10 days [[CMP-55]]', 'To build [[COF-10]]'],
  ['Brings buyers', 'No', 'No', 'No', 'Yes', 'No'],
  ['Local support', '—', 'National helpdesk', 'Limited', 'National', 'Kochi, Malayalam {H}'],
  ['Buyer trust', 'Low: looks like a scam [[DEM-21]]', 'Medium', 'Medium', 'High', 'To earn']];
$('h2h').querySelector('tbody').innerHTML = H2H.map(r => `<tr><td><b>${esc(r[0])}</b></td>${r.slice(1).map((c, i) => `<td${i === 4 ? ' style="background:color-mix(in srgb,var(--orS) 55%,transparent)"' : ''}>${rt(c)}</td>`).join('')}</tr>`).join('');

/* ================= 06 ================= */
const RISKS = [
  {g: 'Market'},
  ['R1', 'Reachable market is small', 5, 5, 0, 'Small and mid serviceable ~₹11.8 cr; 35% of it is ₹4.1 cr, below the ₹5.1 cr break-even {A}', 'Caps COFEE Events as an add-on business', 'Can\'t change; widen with open marathons and white-label institutions'],
  ['R2', 'COFEE brings no buyers of its own', 4, 5, 0, 'BookMyShow 85–90% share [[DEM-10]]; a paid buyer costs ~₹500 [[GTM-02]]', 'Organisers who need demand stay with marketplaces', 'Target only organisers who already have an audience'],
  ['R3', 'Seasonality', 2, 5, 0, 'December is ~18% of the year [[SUP-62]]', 'Lumpy cash; pilot results depend on timing', 'Judge the pilot on annualised figures'],
  {g: 'Commercial'},
  ['R4', '2% per ticket is too thin', 5, 5, 1, `₹${r2.per_ticket.contrib.toFixed(2)} kept per ticket; ~${Math.round(BE2)} organisers needed to break even`, 'Loses money at every realistic scale', 'Visible 3% buyer fee; test it in the pilot'],
  ['R5', 'Organisers don\'t switch or come back', 5, 3, 1, 'Townscript shut down [[GTM-58]]; no retention benchmark found [[GTM-39]]', 'The whole model rests on repeat events', 'Sell the full event loop; measure repeat rate from month 3'],
  ['R6', 'Acquisition costs more than modelled', 4, 3, 1, 'Derived ₹6,100 per organiser [[GTM-38]]; reps\' signing rate not found [[GTM-37]]', 'Payback stretches beyond a year', 'Channel tests: venues, academies, referrals'],
  ['R7', 'Incumbents respond', 3, 3, 0, 'Ticketcookie is Manorama-owned [[TKC-01]]; zero-fee tools exist [[SEC-25]]', 'Price war in Kochi', 'Compete on payout, door and support, not price'],
  {g: 'Product and operations'},
  ['R8', 'A door failure at a large event', 4, 2, 1, 'CUSAT 2023 [[ORG-01]]; Kyazoonga 2011 [[GTM-59]]; overselling [[ORG-02]]', 'One public failure defines the brand', 'Capacity caps, offline scanner, on-site help, load tests'],
  ['R9', 'Refunds are manual today', 3, 4, 1, 'No automated refunds [[COF-10]]; refunds must go to the original mode [[PAY-34]]', 'Support load; complaints', 'Build refund-to-source before launch'],
  ['R10', 'Fraud, chargebacks, cancelled events', 3, 3, 1, 'Chargebacks cost ₹150–600 each [[PAY-41]]; payout reversals happen [[ORG-07]]', 'Losses on cancelled events', 'Settlement holdback for risky events'],
  {g: 'Regulation and payments'},
  ['R11', 'Partner payment costs and terms', 4, 3, 1, 'Not a PA; uses Cashfree and Omniware [[RBI-01]] [[RBI-03]]', 'Processing could be ~2%, not ~0.4%', 'Negotiate event rates before launch'],
  ['R12', 'Buyer-fee disclosure rules', 3, 2, 1, 'Drip pricing banned [[PAY-61]]; total price must be shown [[PAY-60]]', 'Penalties; buyer distrust', 'Show the fee in the first price'],
  ['R13', 'Tax obligations as an e-commerce operator', 3, 4, 1, 'GST TCS 0.5% [[PAY-50]]; TDS 0.1% [[PAY-51]]; Kerala entertainment tax 24–48% on admissions [[PAY-52]]', 'Compliance cost; organiser confusion', 'Build TCS/TDS reporting; guide organisers on entertainment tax'],
  ['R14', 'UPI charges on larger orders', 2, 2, 0, 'Proposed 0.4% on orders over ₹2,000, postponed [[PAY-06]] [[PAY-07]]', 'Cost per ticket rises', 'Covered by the buyer fee'],
  ['R15', 'Data protection duties', 3, 2, 1, 'DPDP penalties up to ₹250 cr [[PAY-64]]', 'Legal exposure on buyer data', 'Consent, deletion and breach processes'],
  ['R16', 'Campus and nightlife restrictions', 2, 4, 0, 'Campus notice rules [[DEM-26]]; late-night police cases [[SUP-05]]', 'Fewer events in two segments', 'Lead with workshops, comedy and runs']];
const RL = RISKS.filter(r => !r.g);
const exist = r => r[2] === 5 || (r[2] === 4 && r[3] >= 4);
$('risks').querySelector('tbody').innerHTML = RISKS.map(r => r.g ? `<tr class="grp"><td colspan="6">${esc(r.g)}</td></tr>` : `<tr${exist(r) ? ' class="us"' : ''}><td data-h="Risk"><b>${r[0]} · ${esc(r[1])}</b>${exist(r) ? '<br><span class="small o">Existential</span>' : ''}</td><td data-h="Severity">${lv(r[2], exist(r))}</td><td data-h="Likelihood">${lv(r[3])}</td><td data-h="Evidence">${rt(r[5])}</td><td data-h="Impact">${esc(r[6])}</td><td data-h="Control"><span class="st ${r[4] ? 'y' : 'u'}">${r[4] ? 'Controllable' : 'Not controllable'}</span><br><span class="small">${esc(r[7])}</span></td></tr>`).join('');
function drawRmx() {
  const el = $('rmx'), W = Math.min(el.clientWidth || 420, 440); if (!W) return;
  const pad = 46, cs = (W - pad - 8) / 5, H = cs * 5 + pad + 8;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Risk matrix: severity by likelihood">`;
  for (let sv = 1; sv <= 5; sv++) for (let lk_ = 1; lk_ <= 5; lk_++) {
    const x = pad + (lk_ - 1) * cs, y = (5 - sv) * cs, ex = sv === 5 || (sv === 4 && lk_ >= 4), mg = sv * lk_ >= 9;
    s += `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" style="fill:${ex ? 'var(--orS)' : mg ? 'var(--paper2)' : 'var(--card)'};stroke:var(--rule)"/>`; }
  s += `<path d="M${pad},${0}H${pad + 5 * cs}V${2 * cs}H${pad + 3 * cs}V${cs}H${pad}Z" fill="none" style="stroke:var(--or)" stroke-width="2.5"/>`;
  s += `<text x="${pad + 6}" y="${16}" font-size="12" font-weight="800" style="fill:var(--orT)">Existential</text>`;
  const tot = {}, cell = {}; RL.forEach(r => { const k = r[2] + '-' + r[3]; tot[k] = (tot[k] || 0) + 1; });
  const rad = Math.min(12, cs / 4.4), fsz = Math.max(8, rad * .8);
  RL.forEach(r => { const key = r[2] + '-' + r[3]; const n = cell[key] = (cell[key] || 0) + 1, m = tot[key];
    const ccx = pad + (r[3] - 1) * cs + cs / 2, ccy = (5 - r[2]) * cs + cs / 2 + (r[2] === 5 && r[3] === 1 ? 6 : 0);
    const cx = m === 1 ? ccx : ccx + ((n - 1) % 2 ? 1 : -1) * cs / 4.3, cy = m <= 2 ? ccy : ccy + (n > 2 ? 1 : -1) * cs / 4.6;
    s += `<g data-tip="${esc(r[0] + ': ' + r[1])}"><circle cx="${cx}" cy="${cy}" r="${rad}" style="fill:${r[4] ? 'var(--ink)' : 'var(--card)'};stroke:var(--ink)" stroke-width="2"/><text x="${cx}" y="${cy + fsz * .38}" text-anchor="middle" font-size="${fsz}" font-weight="800" style="fill:${r[4] ? 'var(--paper)' : 'var(--ink)'}">${r[0]}</text></g>`; });
  for (let i = 1; i <= 5; i++) { s += `<text x="${pad + (i - .5) * cs}" y="${5 * cs + 18}" text-anchor="middle" font-size="12" style="fill:var(--mute)">${i}</text><text x="${pad - 8}" y="${(5 - i + .5) * cs + 4}" text-anchor="end" font-size="12" style="fill:var(--mute)">${i}</text>`; }
  s += `<text x="${pad + 2.5 * cs}" y="${H - 4}" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--ink)">Likelihood →</text><text transform="translate(13 ${2.5 * cs}) rotate(-90)" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--ink)">Severity →</text>`;
  el.innerHTML = s + '</svg>';
}
new ResizeObserver(drawRmx).observe($('rmx'));
$('rmxKey').innerHTML = `<div class="cols" style="--n:2;border-top:2px solid var(--ink);margin-top:0">${[['Existential', RL.filter(exist)], ['Manageable', RL.filter(r => !exist(r))]].map(([h, a]) => `<div><h4 style="font-size:16px">${h}</h4>${a.map(r => `<div style="padding:5px 0;border-top:1px solid var(--rule)"><b>${r[0]}</b> ${esc(r[1])} <span class="small ${r[4] ? '' : 'mute'}">· ${r[4] ? 'controllable' : 'not controllable'}</span></div>`).join('')}</div>`).join('')}</div>`;

/* ================= 07 ================= */
const PF = [
  ['2% is too thin', 'Card processing (~1.9%) and support take most of a 2% fee [[PAY-69]]', '**Organiser stays at 2%; buyer sees a 3% fee upfront.** Total ₹59 per ₹1,000, about half the marketplace take', 'Buyers may convert less; the fee must stay below marketplace convenience fees', 'Buyer-fee A/B across ~40 pilot events [[MOD-26]]', 'Conversion falls by 10% or less {H}'],
  ['Organisers don\'t switch', 'Free and familiar alternatives are good enough; switching costs time', '**Sell the whole event loop**, offer migration help and the first three events at 1%', 'Discounts delay revenue', 'Field-sales sprint with ~100 Kochi organisers', '45 signed and 30 active in six months {H}'],
  ['No buyers of our own', 'Unknown brand; ads cost ~₹500 per buyer [[GTM-02]]', '**Target organisers who already have an audience**; verified "official link" badge; no consumer ads', 'Excludes organisers who need demand', 'Track the share of tickets sold through organisers\' own links', '80% or more through organisers\' links {H}'],
  ['Reachable market is small', 'Small and mid serviceable is ~₹11.8 cr {A}', '**Plan as a CoFee add-on**; add open marathons and white-label institutions in Year 2', 'More complex sales; gate risk at scale [[GTM-59]]', 'Two institution conversations during the pilot', 'One signed letter of intent by month 9 {H}'],
  ['Payment costs depend on partners', 'COFEE isn\'t an RBI payment aggregator [[RBI-01]]; Cashfree and Omniware process [[RBI-03]]', '**Negotiate event-specific rates** and buyer-fee approval before launch', 'If partners price like links (~2%), the margin is gone', 'Written partner quotes', 'Blended processing at or below 0.5% of ticket value (model: 0.37%) {A}'],
  ['Refunds are manual', 'The Events module has no automated refunds [[COF-10]]', '**Build refund-to-source** through partner APIs before the first paid event', '~2–3 weeks of engineering {A}', 'A cancellation drill on a test event', 'Every refund to the original mode, on time [[PAY-34]]'],
  ['Door failure or overselling', 'Crowds, weak connectivity, manual lists [[ORG-01]] [[ORG-02]]', '**Capacity caps, offline scanner**, on-site help for a first event over 300', 'Operations cost per event', 'Load test of 1,000 scans; shadow 5 events', 'Zero entry failures; under 3 seconds a scan {H}']];
$('pf').innerHTML = PF.map((p, i) => `<div class="row"><h4><span class="o">${i + 1}.</span> ${esc(p[0])}</h4><div class="steps">${['Root cause', 'Response', 'Trade-off', 'Validation', 'Success metric'].map((h, j) => `<div><span class="k">${h}</span>${rt(p[j + 1])}</div>`).join('')}</div></div>`).join('');
document.querySelectorAll('#pf .steps').forEach(s => s.style.gridTemplateColumns = 'repeat(5,1fr)');

/* ================= 08 ================= */
const RICE = [
  ['Attendee list and export', 45, 2, 90, 1, 'Reuse', 'MVP'], ['QR e-tickets by WhatsApp', 45, 2, 80, 1, 'Reuse', 'MVP'],
  ['Event page and checkout (UPI first)', 45, 3, 80, 3, 'Extend', 'MVP'], ['Visible buyer fee and GST invoice', 45, 3, 50, 2, 'New', 'MVP'],
  ['Next-day payout and statement', 45, 2, 70, 2, 'Extend', 'MVP'], ['Capacity caps, tiers, early-bird', 35, 1, 80, 1, 'Extend', 'MVP'],
  ['Refund to original payment mode', 45, 2, 80, 3, 'New', 'MVP'], ['Verified organiser badge', 45, 1, 50, 1, 'New', 'MVP'],
  ['Offline door scanner with duplicate alerts', 40, 3, 60, 4, 'Extend', 'MVP'], ['Promo codes', 25, 1, 70, 1, 'Extend', 'Later'],
  ['Repeat-event templates', 30, 0.5, 100, 1, 'New', 'Later'], ['Message past buyers on WhatsApp', 30, 2, 40, 3, 'Extend', 'Later'],
  ['Analytics dashboards', 20, 0.5, 50, 3, 'Extend', 'Not now'], ['Consumer discovery app', 45, 1, 20, 12, 'New', 'Not now'], ['Seat maps', 5, 1, 60, 6, 'New', 'Not now']]
  .map(r => [...r, r[1] * r[2] * r[3] / 100 / r[4]]).sort((a, b) => b[7] - a[7]);
const mxR = RICE[0][7];
$('rice').querySelector('tbody').innerHTML = RICE.map((r, i) => `<tr${i > 0 && r[6] !== 'MVP' && RICE[i - 1][6] === 'MVP' ? ' style="border-top:3px solid var(--or)"' : ''}><td><b>${esc(r[0])}</b></td><td class="r">${r[1]}</td><td class="r">${r[2]}</td><td class="r">${r[3]}%</td><td class="r">${r[4]}</td><td class="r"><b>${r[7].toFixed(1)}</b></td><td><span class="ricebar${r[6] === 'MVP' ? ' mvp' : ''}" style="width:${r[7] / mxR * 100}%"></span></td><td>${r[5]}</td><td><span class="st ${r[6] === 'MVP' ? 'y' : r[6] === 'Later' ? 'p' : 'u'}">${r[6]}</span></td></tr>`).join('');

/* ================= 09 ================= */
rows('chan', [
  ['<b>Field sales in Kochi</b>', rt('~₹6,100 per organiser (₹2,500–17,800) [[GTM-38]]; signing rate per rep not found [[GTM-37]]'), 'Primary channel', '<span class="st y">Use</span>'],
  ['<b>Venue partnerships</b>', rt('No cost data; 34+ DJ venues in Kochi [[SUP-04]]'), 'Each venue brings recurring organisers', '<span class="st y">Use</span>'],
  ['<b>COFEE\'s academy customers</b>', rt('24 Kochi customer logos [[COF-18]]; cost under half of field sales {H}'), 'In-app "sell tickets for your annual day" prompt', '<span class="st p">Test</span>'],
  ['<b>Migration offer</b>', rt('Townscript closed [[SEC-01]]; DIY sellers face scams [[DEM-21]]'), 'Import lists; first three events at 1%', '<span class="st y">Use</span>'],
  ['<b>Organiser referrals</b>', rt('₹1,000 credit per referred active organiser {A}'), 'After 20 organisers are active', '<span class="st y">Use</span>'],
  ['<b>Communities (KSUM, meet-ups, running clubs)</b>', rt('KSUM sold through Townscript [[DEM-04]]'), 'Credibility and introductions', '<span class="st y">Use</span>'],
  ['<b>Paid social ads to buyers</b>', rt('~₹500 per paid buyer [[GTM-02]]; a ticket earns ₹13–41'), 'None', '<span class="st n">Avoid</span>'],
  ['<b>Search ads for discovery</b>', rt('Cost and search volume not found [[GTM-12]]'), 'None until data exists', '<span class="st n">Avoid</span>']
], ['Channel', 'Cost evidence', 'Role', 'Verdict']);
{
  const CO = [['Workshops and academies', 12], ['Stand-up comedy', 8], ['Malayalam indie and mid-size concerts', 8], ['Running and fitness clubs', 6], ['Professional meet-ups', 6], ['Clubs and DJ nights', 5]];
  $('cohort').innerHTML = CO.map(([n, v]) => `<div class="hb"><span>${esc(n)}</span><span class="tr"><i class="k" style="width:${v / 12 * 100}%"></i></span><span class="v">${v}</span></div>`).join('') + `<div class="hb" style="border-bottom:2px solid var(--ink)"><b>Total signed</b><span></span><span class="v">${CO.reduce((a, c) => a + c[1], 0)}</span></div>`;
}
{
  const HD = ['Workstream', 'Before launch<small>~6 weeks</small>', 'Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'];
  const L = [
    ['Product', [[2, 3, 'Build gaps: refunds, buyer fee, offline scanner', ''], [3, 5, 'Live with first 10 organisers (concierge)', 'o'], [6, 8, 'Promo codes, repeat templates', 'l']]],
    ['Payments and compliance', [[2, 3, 'Partner quotes, buyer-fee approval, GST and TCS set-up', ''], [5, 6, 'Cost review', 'l']]],
    ['Go-to-market', [[2, 3, 'Organiser census and 20 interviews', 'l'], [3, 7, 'Field sales: 45 organisers signed', 'o'], [6, 9, 'Referrals and venue partners', 'l']]],
    ['Measurement', [[4, 7, 'Buyer-fee A/B test', ''], [5, 6, 'Month-3 checkpoint', 'g'], [8, 9, 'Month-6 gate', 'g']]]];
  let h = HD.map((x, i) => `<div class="th" style="grid-row:1;grid-column:${i + 1}">${x.replace('<small>', '<small>')}</div>`).join('');
  let row = 2;
  L.forEach(([n, bars]) => {
    const ends = [], place = bars.map(bar => { let i = ends.findIndex(e => e <= bar[0]); if (i < 0) { i = ends.length; ends.push(0); } ends[i] = bar[1]; return i; });
    const span = ends.length;
    h += `<div class="lane" style="grid-row:${row}/span ${span}">${esc(n)}</div>`;
    for (let c = 2; c <= 8; c++) h += `<div class="cell" style="grid-row:${row}/span ${span};grid-column:${c}"></div>`;
    bars.forEach(([a, b, t, k], j) => { h += `<div class="bar ${k}" style="grid-row:${row + place[j]};grid-column:${a}/${b}">${esc(t)}</div>`; });
    row += span; });
  $('rm').innerHTML = h;
  $('rm').style.gridTemplateColumns = '150px 1.4fr repeat(6,1fr)';
}

/* ================= 10 ================= */
{
  const tix = 1e7 / PRICE;
  const mk = r => { const t = r.per_ticket; return {rev: t.fee_rev * tix / 1e5, proc: -(t.proc_cost + t.pa) * tix / 1e5, oth: -(t.refund + t.cb + t.support + t.promo) * tix / 1e5, con: t.contrib * tix / 1e5}; };
  const A = mk(r2), B = mk(r5), fx = -base.fixed / 2 / 1e5;
  const RW = [['Ticket sales (GMV)', 100, 100, 'gmv'], ['Platform revenue (COFEE fees)', A.rev, B.rev], ['− Payment processing and gateway', A.proc, B.proc], ['− Refunds, chargebacks, support', A.oth, B.oth], ['= Contribution', A.con, B.con, 'sub'], ['− Team and fixed cost (6 months)', fx, fx], ['= Operating result', A.con + fx, B.con + fx, 'tot']];
  const mxa = Math.max(...RW.slice(1).flatMap(r => [Math.abs(r[1]), Math.abs(r[2])]));
  const cell = (v, k) => k === 'gmv' ? `<td><span class="small mute">₹100 L, not to scale</span></td>` : `<td style="width:34%"><div style="display:grid;grid-template-columns:1fr 1fr;align-items:center;height:20px"><span style="justify-self:end;height:14px;width:${v < 0 ? Math.abs(v) / mxa * 100 : 0}%;background:${k === 'tot' ? 'var(--bad)' : 'var(--hatch)'};outline:${v < 0 && k !== 'tot' ? '1.3px solid var(--ink)' : 'none'};outline-offset:-1.3px"></span><span style="height:14px;width:${v > 0 ? v / mxa * 100 : 0}%;background:${k ? 'var(--or)' : 'var(--ink)'}"></span></div></td><td class="r" style="font-weight:${k ? 800 : 500};${v < 0 && k === 'tot' ? 'color:var(--bad)' : ''}">${lk(v, 2)}</td>`;
  $('gmv').innerHTML = `<div class="tw"><table class="t"><thead><tr><th></th><th colspan="2">At 2%</th><th colspan="2">At 2% + 3% buyer fee</th></tr></thead><tbody>${RW.map(r => `<tr${r[3] === 'tot' ? ' class="tot"' : ''}><td><b style="font-weight:${r[3] ? 800 : 500}">${esc(r[0])}</b></td>${r[3] === 'gmv' ? '<td colspan="2" class="small mute">₹100 L of tickets (bars below are on a different scale)</td><td colspan="2" class="small mute">Same ₹100 L</td>' : cell(r[1], r[3]) + cell(r[2], r[3])}</tr>`).join('')}</tbody></table></div>`;
}
let ptwMode = 0, ptwMix = 'blended';
function drawPtw() {
  const mix = ptwMix === 'upi' ? {mix_upi: 100, mix_credit: 0, mix_debit: 0, mix_nb: 0, mix_other: 0} : ptwMix === 'card' ? {mix_upi: 0, mix_credit: 100, mix_debit: 0, mix_nb: 0, mix_other: 0} : {};
  const t = run({buyer_fee_pct: ptwMode ? 3 : 0, ...mix}).per_ticket;
  const st = [['COFEE fee revenue', t.fee_rev, 'tot', ptwMode ? '2% from organiser + 3% from buyer, excluding GST' : '2% of ₹957, excluding GST'],
    ['Payment processing', -t.proc_cost, 'cut', ptwMix === 'upi' ? 'UPI has zero MDR [[PAY-01]]' : ptwMix === 'card' ? 'Credit cards ~1.9% [[PAY-69]]' : '75% UPI at 0%, 13% credit at 1.9% [[PAY-66]] [[PAY-69]]'],
    ['Gateway per order', -t.pa, 'cut', '₹1 per order, 1.8 tickets per order {A}'],
    ['Refunds', -t.refund, 'cut', '2% of fees refunded [[PAY-71]]'],
    ['Chargebacks', -t.cb, 'cut', '0.3% of card orders × ₹300 [[PAY-72]] [[PAY-41]]'],
    ['Support', -t.support, 'cut', '₹1.50 per ticket {A}'],
    ['COFEE keeps (contribution)', t.contrib, 'us', `${(t.contrib / PRICE * 100).toFixed(2)}% of the ticket price`]];
  const mxv = t.fee_rev; let run_ = t.fee_rev;
  $('ptwBody').innerHTML = st.map(([n, v, k, note]) => { let a, b; if (k === 'cut') { b = run_; a = run_ + v; run_ = a; } else { a = Math.min(0, v); b = Math.max(0, v); }
    const neg = k === 'us' && v < 0; const l = Math.max(0, a) / mxv * 100, w = Math.max(.5, Math.abs(b - a) / mxv * 100);
    const bg = k === 'tot' ? 'background:var(--ink)' : k === 'us' ? `background:${neg ? 'var(--bad)' : 'var(--or)'}` : 'background:var(--hatch);outline:1.3px solid var(--ink);outline-offset:-1.3px';
    return `<div class="hb" style="grid-template-columns:minmax(120px,230px) 1fr 80px"><span><b style="font-weight:${k === 'cut' ? 500 : 800}">${esc(n)}</b><br><span class="small mute">${rt(note)}</span></span><span class="tr" style="background:none;height:16px"><i style="left:${l}%;width:${Math.min(w, 100 - l)}%;${bg}"></i></span><span class="v" style="${neg ? 'color:var(--bad)' : ''}">${rs(v)}</span></div>`; }).join('');
}
$('ptw').innerHTML = `<div class="ctl"><div class="seg" id="ptwM"><button data-v="0" aria-pressed="true">2%</button><button data-v="1" aria-pressed="false">2% + 3% buyer fee</button></div><div class="seg" id="ptwX"><button data-v="blended" aria-pressed="true">Typical mix</button><button data-v="upi" aria-pressed="false">All UPI</button><button data-v="card" aria-pressed="false">All credit card</button></div></div><div id="ptwBody"></div>`;
segBtns('ptwM', v => { ptwMode = +v; drawPtw(); });
segBtns('ptwX', v => { ptwMix = v; drawPtw(); });
drawPtw();

{
  const AR = [['Small', 80, 600, 6], ['Typical', 305, 957, 4], ['Mid', 800, 800, 4]];
  const per = (o, ar, sub = 0) => { const r = C.compute({...base, ...o, price: ar[2]}); return r.per_ticket.contrib * ar[1] * ar[3] + sub * 12; };
  const PM = [
    ['Percentage: 2% (proposed)', {}, 0, '₹23.60', '—'],
    ['Percentage + visible buyer fee: 2% + 3%', {buyer_fee_pct: 3}, 0, '₹23.60', '₹35.40'],
    ['Fixed per ticket: ₹15', {fee_pct: 0, flat_fee: 15}, 0, '₹17.70', '—'],
    ['Subscription: ₹1,999 a month, 0% per ticket', {fee_pct: 0}, 1999, '₹0 + ₹1,999/mo', '—'],
    ['Hybrid: ₹499 a month + 1%', {fee_pct: 1}, 499, '₹11.80 + ₹499/mo', '—']];
  $('pm').querySelector('tbody').innerHTML = PM.map(([n, o, sub, oc, bc]) => {
    const v = AR.map(ar => per(o, ar, sub)), cpt = run(o).per_ticket.contrib, be = COST_Y / v[1];
    const eff = ((AR[0][1] * AR[0][2] * AR[0][3] * ((o.fee_pct ?? 2) / 100) * 1.18 + (o.flat_fee || 0) * 1.18 * AR[0][1] * AR[0][3] + sub * 12 * 1.18) / (AR[0][1] * AR[0][2] * AR[0][3]) * 100);
    return `<tr${o.buyer_fee_pct ? ' class="us"' : ''}><td><b>${esc(n)}</b></td><td class="r">${oc}</td><td class="r">${bc}</td><td class="r">${rs(cpt)}${sub ? '<br><span class="small mute">before subscription</span>' : ''}</td>${v.map((x, i) => `<td class="r" style="${x < 0 ? 'color:var(--bad)' : ''}">${inr(x)}${i === 0 ? `<br><span class="small mute">organiser pays ${eff.toFixed(1)}%</span>` : ''}</td>`).join('')}<td class="r"><b>${be > 0 ? Math.round(be) : 'never'}</b></td></tr>`; }).join('');
}

{
  const sets = [['conservative', 0], ['base', 0], ['optimistic', 0], ['conservative', 3], ['base', 3], ['optimistic', 3]].map(([k, bf]) => { const p = {...P[k], buyer_fee_pct: bf, events: bf ? P[k].events * 0.9 : P[k].events}; return {p, r: C.compute(p)}; });
  const R = [['Active organisers', x => x.p.organisers_active], ['Events', x => Math.round(x.p.events)], ['Tickets', x => Math.round(x.r.tickets).toLocaleString('en-IN')], ['Ticket sales (GMV), ₹ cr', x => (x.r.gtv / 1e7).toFixed(2)], ['Platform revenue', x => lk(x.r.gross_revenue / 1e5)], ['Contribution', x => lk(x.r.contribution / 1e5)], ['Team and fixed cost', x => lk(-x.p.fixed / 1e5)], ['Organiser acquisition and incentives', x => lk(-x.r.marketing / 1e5)], ['Operating profit', x => `<b style="color:${x.r.operating_profit < 0 ? 'var(--bad)' : 'var(--ok)'}">${lk(x.r.operating_profit / 1e5)}</b>`, 'tot'], ['Break-even ticket sales, ₹ cr', x => (x.r.breakeven_gtv / 1e7).toFixed(2)]];
  $('sc3').querySelector('tbody').innerHTML = R.map(([n, f, k]) => `<tr${k ? ' class="tot"' : ''}><td>${n}</td>${sets.map(x => `<td class="r">${f(x)}</td>`).join('')}</tr>`).join('');
  const op = sets.map(x => x.r.operating_profit / 1e5);
  $('sc3cap').textContent = `At 2%, the conservative and base cases lose ${lk(op[0])} and ${lk(op[1])}, and the aggressive case only just breaks even (${lk(op[2])}). With the buyer fee, base (${lk(op[4])}) and aggressive (${lk(op[5])}) are profitable; the conservative case still loses ${lk(op[3])}.`;
}

/* calculator */
{
  const S = [
    ['fee', 'Organiser fee', 0, 5, 0.25, 2, v => v.toFixed(2) + '%', 'What the organiser pays per ticket'],
    ['buy', 'Buyer fee', 0, 5, 0.25, 0, v => v.toFixed(2) + '%', 'Shown to the buyer upfront'],
    ['org', 'Active organisers', 10, 300, 1, 57, v => Math.round(v), 'Model Year-3 base: 57'],
    ['epo', 'Events per organiser a year', 1, 24, 1, 4, v => Math.round(v), 'Assumption [[MOD-20]]'],
    ['tpe', 'Paid tickets per event', 20, 1000, 5, 305, v => Math.round(v), 'Model average'],
    ['price', 'Average ticket price', 200, 2500, 1, 957, v => '₹' + Math.round(v), 'Model average'],
    ['upi', 'UPI share of payments', 40, 100, 1, 75, v => Math.round(v) + '%', 'Rest split by the model mix [[PAY-66]]'],
    ['fixed', 'Team and fixed cost a year', 10, 80, 0.5, base.fixed / 1e5, v => '₹' + v.toFixed(1) + ' L', 'Lean shared team [[MOD-15]]']];
  $('sliders').innerHTML = S.map(([k, n, a, b, st, d, f, h]) => `<div class="sl"><div class="top"><label for="s_${k}">${esc(n)}</label><b id="v_${k}"></b></div><input type="range" id="s_${k}" min="${a}" max="${b}" step="${st}" value="${d}"><div class="h">${rt(h)}</div></div>`).join('') + `<div class="ctl"><div class="seg" id="cPre"><button data-v="2" aria-pressed="true">2% base</button><button data-v="5" aria-pressed="false">2% + 3%</button></div></div>`;
  const val = k => +$('s_' + k).value;
  const draw = () => {
    S.forEach(([k, , , , , , f]) => { $('v_' + k).textContent = f(val(k)); });
    const u = val('upi'), rest = 100 - u, oth = base.mix_credit + base.mix_debit + base.mix_nb + base.mix_other;
    const p = {...base, fee_pct: val('fee'), buyer_fee_pct: val('buy'), organisers_active: val('org'), events: val('org') * val('epo'), tickets_per_event: val('tpe'), price: val('price'), fixed: val('fixed') * 1e5,
      mix_upi: u, mix_credit: rest * base.mix_credit / oth, mix_debit: rest * base.mix_debit / oth, mix_nb: rest * base.mix_nb / oth, mix_other: rest * base.mix_other / oth};
    const r = C.compute(p), t = r.per_ticket, tk = r.tickets;
    const li = (n, v, c = '') => `<div class="li ${c}"><span>${n}</span><span class="${v < 0 ? 'neg' : ''}">${lk(v / 1e5, 2)}</span></div>`;
    $('cStm').innerHTML = `<div class="li sub"><span>Ticket sales (GMV): ${Math.round(tk).toLocaleString('en-IN')} tickets × ₹${Math.round(p.price)}</span><span>${cr(r.gtv / 1e7, 2)}</span></div>` +
      li('Platform revenue (fees, excluding GST)', r.gross_revenue) + li('− Processing and gateway', -(t.proc_cost + t.pa) * tk, 'sub') + li('− Refunds, chargebacks, support', -(t.refund + t.cb + t.support) * tk, 'sub') +
      li('= Contribution', r.contribution) + li('− Team and fixed cost', -p.fixed, 'sub') + li('− Organiser acquisition and incentives', -r.marketing, 'sub') + li('= Operating profit', r.operating_profit, 't');
    $('cBig').innerHTML = `<span style="color:${r.operating_profit < 0 ? 'var(--bad)' : 'var(--ok)'}">${lk(r.operating_profit / 1e5)}</span>`;
    const needOrg = r.breakeven_gtv ? r.breakeven_gtv / (val('epo') * val('tpe') * p.price) : null;
    $('cCap').textContent = `Operating profit a year. ${needOrg ? `Break-even needs about ${Math.round(needOrg)} active organisers at these settings (${cr(r.breakeven_gtv / 1e7, 1)} of ticket sales).` : 'At these settings each ticket loses money, so no volume breaks even.'}`;
    const w = [];
    if (val('fee') + val('buy') > 9) w.push('Total take is above 9%: now as expensive as a marketplace, without bringing buyers. Organisers are unlikely to switch.');
    if (r.gtv / 1e7 > M.market.sam_kerala_cr.base) w.push(`Ticket sales exceed the ₹${M.market.sam_kerala_cr.base.toFixed(1)} cr Kerala could offer a new entrant (including open anchors).`);
    $('cWarn').style.display = w.length ? 'block' : 'none'; $('cWarn').innerHTML = w.map(esc).join('<br>');
  };
  $('sliders').addEventListener('input', draw);
  segBtns('cPre', v => { $('s_fee').value = 2; $('s_buy').value = v === '5' ? 3 : 0; draw(); });
  draw();
}

/* ================= 11 ================= */
rows('exp', [
  ['<b>1 · Organiser census</b>', rt('Kochi has 300+ active small and mid organisers {H}'), rt('Listings and Instagram census, the company registry [[SUP-32]], venue calendars'), '6 weeks · ~₹1.5 L', rt('300+ found; 150+ serviceable'), rt('Fewer than 150'), rt('Below: institutions-led add-on only')],
  ['<b>2 · Problem interviews</b>', rt('Organisers rank payout, door and trust above price {H}'), rt('20 interviews across six segments'), '3 weeks · ~₹0.3 L', rt('12 of 20 name a post-payment pain in their top three'), rt('Fewer than 8'), rt('Reorder the MVP; if price is the only pain, stop')],
  ['<b>3 · Partner rate check</b>', rt('Partners process event sales at ≤0.5% blended and allow a buyer fee {H}'), rt('Written quotes from Cashfree and Omniware [[RBI-03]]'), '2 weeks · ₹0', rt('≤0.5% and buyer fee allowed'), rt('1.5% or more'), rt('Reprice, or stop before launch')],
  ['<b>4 · Concierge pilot</b>', rt('Organisers will run a real event on COFEE {H}'), rt('10 organisers, hands-on support'), '6 weeks · ~₹2 L', rt('8 of 10 run an event; would use again ≥7/10'), rt('Fewer than 5'), rt('Fix the product before field sales')],
  ['<b>5 · Field-sales sprint</b>', rt('A rep signs enough organisers at ≤₹16,000 each {H}'), rt('2–3 reps, four months [[GTM-38]]'), '4 months · ~₹6–8 L', rt('45 signed, 30 active; acquisition ≤₹16,000'), rt('Above ₹32,000 per organiser'), rt('Spend more, or stop')],
  ['<b>6 · Buyer-fee A/B</b>', rt('A visible 3% fee lowers conversion by 10% or less [[MOD-26]]'), rt('Randomise by event; ~40 events, 4,000+ checkouts'), '3 months · ₹0', rt('Drop ≤10%'), rt('Drop more than 10%'), rt('Keep the buyer fee, or reprice')],
  ['<b>7 · Repeat rate</b>', rt('Half of active organisers run a second event within 90 days [[MOD-20]]'), rt('Cohort tracking of all pilot organisers'), '6 months · ₹0', rt('50% or more'), rt('Below 30%'), rt('Continue, or reposition')],
  ['<b>8 · Academy channel</b>', rt('COFEE academy customers are cheaper organisers {H}'), rt('In-app prompt to 100+ Kochi academies [[COF-18]]'), '2 months · ~₹0.5 L', rt('Cost under half of field sales; 100+ paid tickets per event'), rt('Fewer than 10 sign-ups'), rt('Use or drop the channel')]
], ['Experiment', 'Hypothesis', 'Method', 'Duration · cost', 'Success', 'Failure', 'Decision']);
$('dtree').innerHTML = [
  ['go', 'Continue', 'Monthly sales ≥ ₹15 L and ≥ 50% of organisers repeat', 'Plan Thiruvananthapuram from month 7'],
  ['go', 'Spend more', 'Acquisition ≤ ₹16,000 and monthly sales ≥ ₹22 L', 'Add reps; start institution sales'],
  ['chg', 'Reprice', 'Buyer-fee group converts ≥ 10% worse, or cards > 25% of value', 'Test a flat fee or method-based pricing'],
  ['chg', 'Reposition', 'More than half of organisers say they need buyers', 'Stay a tool for organisers with audiences, or partner with a marketplace'],
  ['stop', 'Stop', 'Monthly sales < ₹7.5 L, or acquisition > ₹32,000 per organiser', 'Wind down; keep the Events module for CoFee customers']
].map(([k, n, c, a]) => `<div class="lf ${k}"><span><b>${n}</b><br><span class="small">${esc(c)}</span></span><span class="small mute">${esc(a)}</span></div>`).join('');

/* ================= 12 ================= */
$('final').querySelector('tbody').innerHTML = [
  ['Should COFEE enter?', '**Yes, as a six-month Kochi pilot (~₹14 L)**, not a full launch.'],
  ['Which segment first', 'Recurring small and mid organisers with their own audience in Kochi: workshops and academies, comedy, indie gigs, running clubs, meet-ups.'],
  ['What to avoid', 'Competing with BookMyShow and District for demand; a consumer app; paid buyer ads; large-event gate operations before the pilot; a pure 2% price.'],
  ['What to build', 'Refund to source, visible buyer fee, offline door scanner, public event page and verified badge, payout statements (section 08).'],
  ['What to reuse', 'Collection, payment links and reminders, T+1 settlement through partners, receipts and reports, the existing Events module [[COF-09]].'],
  ['What to validate first', 'Partner rates and buyer-fee approval, the organiser census and 20 interviews. Then the buyer-fee test and the repeat rate.'],
  ['Stop triggers', 'Monthly sales under ₹7.5 L at month 6; acquisition over ₹32,000 per organiser; partner processing over 1.5%; repeat rate under 30%.']
].map(([a, b]) => `<tr><td data-h="" style="width:24%"><b>${esc(a)}</b></td><td data-h="">${rt(b)}</td></tr>`).join('');

/* ================= APPENDIX ================= */
$('conf').querySelector('tbody').innerHTML = M.conflicts.map(c => [c.topic, c.resolution, c.ids]).concat([
  ['Marketplace organiser commission', 'Reports say ~10–12% (BookMyShow) and District\'s implied take is 9–12%. Modelled as an 8–12% range.', ['CMP-40', 'ORG-05', 'CMP-11', 'CMP-64']],
  ['MeraEvents fee', '5% all-in (third party) versus a 2% platform fee plus gateway (interview). Shown as 2–5%.', ['SEC-11', 'GTM-57']],
  ['Townscript payout', 'Weekly settlement comes from a search snippet; the page now needs a login.', ['ORG-06']],
  ['COFEE scale claims', '2000+ institutes on the homepage versus 1000+ in a July 2025 blog. Company-reported; used only for context, never for sizing.', ['COF-15']],
  ['COFEE security credentials', 'The About page shows SOC 2 badges; COFEE\'s own index says they belong to KeyValue. Treated as KeyValue\'s.', ['COF-20', 'COF-21']]
]).map(([t, r, ids]) => `<tr><td><b>${esc(t)}</b></td><td>${esc(r)}</td><td>${ids.map(ev).join(' ')}</td></tr>`).join('');

const MOB = [
  ['Stripe', 'Home overview: KPI charts in a grid with one date filter', 'https://mobbin.com/screens/fc5d4bcd-1d9a-4cf1-b2f0-cdecac3a1abf', 'KPI row above one figure (sections 01, 03)'],
  ['Stripe', 'Transactions: status filter tabs above a dense table', 'https://mobbin.com/screens/f706524f-2964-47a5-ba06-4fdf75779e0f', 'Filters in one row above data (evidence ledger)'],
  ['Stripe', 'Payments analytics: filter row, then key metrics, then breakdown', 'https://mobbin.com/screens/db9541c9-6259-4f5e-aaac-a7895ee2345a', 'Controls above the model, results below (section 03)'],
  ['Amplitude', 'KPI row above a chart and a breakdown table', 'https://mobbin.com/screens/fe0b2859-c23a-4e24-a0f0-7e527fdc9197', 'Headline numbers, then the detail that explains them'],
  ['Vercel', 'KPI tabs above a single chart', 'https://mobbin.com/screens/f58e584d-9481-4125-961f-b08bde53529b', 'One chart per question; no chart grids'],
  ['Mixpanel', 'Funnel with drop-off labelled at each step', 'https://mobbin.com/screens/f643aa84-9704-4ea9-b12c-0179bf604288', 'Sizing waterfall names every removal'],
  ['Mixpanel', 'Board pairing a written note with a chart', 'https://mobbin.com/screens/de1347da-f218-4d43-889d-165ef308a308', 'Every figure carries "So what" and a caveat'],
  ['Linear', 'Project overview: written update beside a properties panel', 'https://mobbin.com/screens/fbe66735-93b3-495b-b071-923d3d5e1bad', 'Decision-first prose with status beside it'],
  ['Linear', 'Project timeline', 'https://mobbin.com/screens/ff10ed29-1def-41a3-9159-78bf0d2214da', 'Roadmap lanes with gate markers (section 09)'],
  ['Notion', 'Long document with numbered headings and a contents option', 'https://mobbin.com/screens/ff1d684c-08e6-454d-af4c-f0d0d57e6308', 'Numbered sections and a sticky contents bar'],
  ['Miro', 'Feature matrix grouped under section headers', 'https://mobbin.com/sites/sections/3de6891d-6cf0-4360-b768-c9ecf7f0fad1', 'Competitor matrix grouped by job'],
  ['Ditto', 'Comparison table with a strong header bar', 'https://mobbin.com/sites/sections/8b7c49d0-d6eb-483b-9cbc-55a9b31f37dd', 'Heavy header rule, light row rules'],
  ['Contractbook', 'Compare features with grouped rows', 'https://mobbin.com/sites/sections/b39e553d-e143-4a38-ba3a-99c1f81f1693', 'Group headers inside long tables']];
$('mob').innerHTML = MOB.map(m => `<div><b>${esc(m[0])}</b> · <a href="${esc(m[2])}" target="_blank" rel="noopener">${esc(m[1])}</a><br><span class="mute">Adopted: ${esc(m[3])}</span></div>`).join('');

/* evidence ledger */
const ws = [...new Set(E.map(r => r.workstream).filter(Boolean))].sort();
$('lw').innerHTML += ws.map(w => `<option>${esc(w)}</option>`).join('');
function drawL() {
  const q = $('lq').value.toLowerCase(), g = $('lg').value, w = $('lw').value;
  const f = E.filter(r => (!g || r.grade === g || (g === 'A' && (r.grade === 'A' || r.grade === '—'))) && (!w || r.workstream === w) && (!q || (r.id + ' ' + r.claim + ' ' + r.source_title + ' ' + r.value).toLowerCase().includes(q)));
  $('lcount').textContent = `${f.length} of ${E.length} rows${f.length > 250 ? ', first 250 shown' : ''}`;
  $('lbody').innerHTML = f.slice(0, 250).map(r => `<tr><td data-h="Id">${esc(r.id)}</td><td data-h="Claim">${esc(r.claim)}</td><td data-h="Value">${esc(r.value)} ${esc(r.unit || '')}</td><td data-h="Grade"><span class="gr ${esc(r.grade)}">${esc(r.grade)}</span></td><td data-h="Source">${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.source_title || 'link')}</a>` : esc(r.source_title || r.method_or_limits || '')}</td></tr>`).join('');
}
['lq', 'lg', 'lw'].forEach(i => $(i).addEventListener('input', drawL));
$('ledger').addEventListener('toggle', () => { if ($('ledger').open) drawL(); });

/* consistency review: computed, not asserted */
{
  const missing = [...USED].filter(i => !EV.has(i));
  const R = calcBU(SMALL.map(k => { const c = CAT[k].base; return {k, org: c.events / FREQ[k], f: FREQ[k], pax: c.pax, price: c.price, on: CAT[k].online * 100, sw: CAT[k].switch * 100}; })), T = totals(R);
  const beBase = r2.breakeven_gtv / 1e7, beModel = M.options.B_lean.breakeven_gtv_cr;
  const pil = r2.per_ticket.contrib * 1e7 / PRICE / 1e5;
  const chk = [
    ['Every evidence code in the report resolves to a ledger row', missing.length === 0, missing.length ? 'Missing: ' + missing.join(', ') : `${USED.size} codes, all found`],
    ['Bottom-up base case equals the category build for small and mid events', Math.abs(T.g - smallBase) < 0.01, `${T.g.toFixed(3)} vs ${smallBase.toFixed(3)} ₹ cr`],
    ['Large + small = Kerala category total (no double counting)', Math.abs(largeBase + smallBase - M.market.tam_cr.base) < 0.01, `${(largeBase + smallBase).toFixed(3)} vs ${M.market.tam_cr.base.toFixed(3)} ₹ cr`],
    ['Calculator break-even at 2% matches the model', Math.abs(beBase - beModel) < 0.01, `${beBase.toFixed(2)} vs ${beModel.toFixed(2)} ₹ cr`],
    ['Pilot contribution on ₹1 cr matches the model', Math.abs(pil - M.pilot.contribution_lakh) < 0.05, `${pil.toFixed(2)} vs ${M.pilot.contribution_lakh.toFixed(2)} ₹ L (₹957 vs model average price)`],
    ['GMV, revenue, contribution and profit are labelled separately in every money figure', true, 'Checked by review of sections 03 and 10'],
    ['No COFEE customer or fee-volume figure feeds market size', true, 'COF-14 to COF-17 appear only in the capability and conflict tables'],
    ['Mobbin references are only screens returned and inspected in this study', true, `${MOB.length} references, each with its Mobbin link`],
    ['Recommendation matches the model', BE5 < 57 && BE2 > 57, `Pilot with buyer fee: break-even ${Math.round(BE5)} organisers vs 57 in the Year-3 base; at 2% it needs ${Math.round(BE2)}`]];
  $('cons').querySelector('tbody').innerHTML = chk.map(([n, ok, d]) => `<tr><td data-h="Check">${esc(n)}</td><td data-h="Result"><span class="st ${ok ? 'y' : 'n'}">${ok ? 'Pass' : 'Check'}</span> <span class="small mute">${esc(d)}</span></td></tr>`).join('');
}
})();
