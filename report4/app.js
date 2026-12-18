/* COFEE Events in Kerala — page logic.
   Every number below is copied from model/model.py outputs (report2/data/model.json,
   calculator.js). check.js re-derives them and fails if any drifts. */
(async function () {
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src = ids => `<button class="src" data-ids="${esc(ids)}">source</button>`;
const EST = '<span class="tag est">Estimate</span>';

let E = [], K = null;
try {
  [E, K] = await Promise.all([fetch('data/evidence.json').then(r => r.json()), fetch('data/kerala.json').then(r => r.json())]);
} catch (e) { document.body.insertAdjacentHTML('afterbegin', '<p style="padding:20px">Data failed to load.</p>'); return; }
const EV = new Map(E.map(r => [r.id, r]));

/* ---------------- data (from the model) ---------------- */
// district share of ticket spend; grouped estimates split evenly across their districts
const DIST = {
  Ernakulam: [0.50, 'Ernakulam (Kochi)', 'Half of Kerala. Most concerts, comedy, club nights and conferences.'],
  Thiruvananthapuram: [0.20, 'Thiruvananthapuram', 'Capital. Theatre, film festival, workshops, cricket at Greenfield.'],
  Kozhikode: [0.11, 'Kozhikode', 'Third city. Beach concerts, music nights, food festivals.'],
  Thrissur: [0.05, 'Thrissur', 'Smaller paid-event scene; big temple festivals are free.'],
  Kasaragod: [0.02, 'Kasaragod', 'Spiky: one-off beach festivals (Bekal).', 'Kasaragod & Palakkad 4% together'],
  Palakkad: [0.02, 'Palakkad', 'Few paid events.', 'Kasaragod & Palakkad 4% together'],
  Kottayam: [0.07 / 3, 'Kottayam', 'Small paid-event scene.', 'Kottayam, Kollam & Kannur 7% together'],
  Kollam: [0.07 / 3, 'Kollam', 'Small paid-event scene.', 'Kottayam, Kollam & Kannur 7% together'],
  Kannur: [0.07 / 3, 'Kannur', 'Small paid-event scene.', 'Kottayam, Kollam & Kannur 7% together'],
  Alappuzha: [0.01, 'Alappuzha', 'Boat races and tourism activities.', 'Alappuzha & Wayanad 2% together'],
  Wayanad: [0.01, 'Wayanad', 'Retreats and outdoor experiences.', 'Alappuzha & Wayanad 2% together'],
  Malappuram: [0.01 / 3, 'Malappuram', 'Almost no paid events found.', 'Malappuram, Idukki & Pathanamthitta 1% together'],
  Idukki: [0.01 / 3, 'Idukki', 'Almost no paid events found.', 'Malappuram, Idukki & Pathanamthitta 1% together'],
  Pathanamthitta: [0.01 / 3, 'Pathanamthitta', 'Almost no paid events found.', 'Malappuram, Idukki & Pathanamthitta 1% together'],
};
// event types: ₹ cr per year (base), share open to a newcomer (online × willing to switch), group
const T = [
  {n: 'Mid-size concerts', v: 6.4, o: 0.48, g: 'start', ex: 'Malayalam indie and film-music gigs. Job Kurian ₹599, Agam ₹549. Halls of 900–5,000.', who: 'BookMyShow, District, Ticketcookie, or Instagram + UPI', ids: 'DEM-01,OBS-snapshot'},
  {n: 'Conferences & meet-ups', v: 4.5, o: 0.49, g: 'start', ex: 'Tech and startup meet-ups, award nights. Merge Future ₹1,000.', who: 'Event tools such as KonfHub, or the organiser’s own site', ids: 'SEC-04,OBS-snapshot'},
  {n: 'Workshops & classes', v: 1.92, o: 0.595, g: 'start', ex: 'Paid workshops dominate Thiruvananthapuram listings. Wayanad retreats up to ₹10,000.', who: 'Instagram + UPI, listing sites', ids: 'OBS-snapshot'},
  {n: 'Stand-up comedy', v: 1.35, o: 0.51, g: 'start', ex: 'Kochi Comedy Fest about ₹700, Vir Das ₹799. Clubs hold 80–200.', who: 'BookMyShow, District', ids: 'SUP-38,ORG-05'},
  {n: 'Community runs', v: 0.9, o: 0.54, g: 'start', ex: 'Smaller runs and community sports, not the big marathons.', who: 'Running-club portals, District', ids: 'LRG-40'},
  {n: 'New Year specials', v: 6.0, o: 0.30, g: 'next', ex: 'From All In Kochi at ₹499 to ₹47,200 hotel packages. Sunburn Reload sold out.', who: 'BookMyShow, District, Ticketcookie, hotels direct', ids: 'SUP-56,TKC-08'},
  {n: 'Club & DJ nights', v: 5.57, o: 0.28, g: 'next', ex: '34+ DJ venues in Kochi. Most nights are paid at the door, not online.', who: 'Door sales, Instagram, District', ids: 'OBS-snapshot'},
  {n: 'Fairs & food festivals', v: 2.5, o: 0.12, g: 'next', ex: 'Bekal Beach Fest ₹100, Mavelicuz ₹100.', who: 'Mostly cash at the gate', ids: 'OBS-snapshot'},
  {n: 'Theatre & classical', v: 1.35, o: 0.35, g: 'next', ex: 'ITFoK sold about 17,000 tickets across 47 shows. Candlelight ₹599–2,599.', who: 'BookMyShow, festival websites', ids: 'OBS-snapshot'},
  {n: 'College fests', v: 1.2, o: 0.35, g: 'next', ex: 'Paid passes. Pro-shows face stricter campus rules since 2024.', who: 'Google Forms + UPI screenshots', ids: 'DEM-26,ORG-09'},
  {n: 'Big concerts & festivals', v: 15.0, o: 0.27, g: 'big', ex: 'CULTR (12,000+ people, from ₹2,000), Alan Walker, Vedan, Vineeth Sreenivasan.', who: 'BookMyShow, District, Ticketcookie', ids: 'SUP-15,SUP-16,DEM-01'},
  {n: 'Big marathons', v: 2.75, o: 1, g: 'big', ex: 'UST Trivandrum Marathon 14,000+ runners, Kochi Marathon 8,000+.', who: 'Several at once: District, Townscript, own portals', ids: 'LRG-38,LRG-39,LRG-40'},
  {n: 'League football & cricket', v: 10.5, o: 0, g: 'lock', ex: 'Super League Kerala, India matches at Greenfield and Kochi.', who: 'SkillBox (Super League Kerala, exclusive); TicketGenie (India matches)', ids: 'LRG-24,LRG-27,LRG-17'},
  {n: 'Institution-run festivals', v: 5.5, o: 0, g: 'lock', ex: 'IFFK (about 12,000 delegates), Kochi Biennale, Huddle Global, Nehru Trophy.', who: 'Their own portals', ids: 'LRG-42,LRG-54'},
  {n: 'Kerala Blasters home games', v: 4.5, o: 0, g: 'lock', ex: 'ISL football at Kochi. Prices from ₹275.', who: 'District (official partner)', ids: 'GTM-66,LRG-11'},
];
const GN = {start: 'Start here', next: 'Next, once we have traction', big: 'Big events, sold by marketplaces', lock: 'Signed to one platform'};
const GC = {start: 'var(--go)', next: 'var(--go2)', big: 'var(--big)', lock: 'var(--lock)'};
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
const cr = v => '₹' + v.toFixed(1).replace(/\.0$/, '') + ' cr';

/* ---------------- 1. map ---------------- */
(function map() {
  const max = 0.5, W = K.w, H = K.h;
  const col = s => `color-mix(in srgb, var(--go) ${Math.round(8 + 92 * Math.sqrt(s / max))}%, var(--go3))`;
  let h = `<svg viewBox="-10 -6 ${W + 150} ${H + 12}" aria-hidden="true">`;
  K.d.forEach(d => { const s = DIST[d.n]; h += `<path d="${d.d}" data-n="${esc(d.n)}" style="fill:${col(s[0])}" tabindex="0"><title>${esc(s[1])}</title></path>`; });
  const pins = [['Kochi', 'Kochi', 'Start here'], ['Thiruvananthapuram', 'Thiruvananthapuram', 'Step 2'], ['Kozhikode', 'Kozhikode', 'Step 2']];
  pins.forEach(([k, lab, s]) => { const [x, y] = K.city[k]; const lx = k === 'Thiruvananthapuram' ? x + 14 : x + 14;
    h += `<g class="pin"><circle cx="${x}" cy="${y}" r="4.5"/><line x1="${x}" y1="${y}" x2="${lx - 3}" y2="${y}" stroke="var(--ink)" stroke-width="1"/><text x="${lx}" y="${y - 2}">${lab}</text><text class="s" x="${lx}" y="${y + 13}">${s}</text></g>`; });
  $('map').innerHTML = h + '</svg>';
  const info = n => { const s = DIST[n]; $('mapinfo').innerHTML = `<b>${esc(s[1])} · ${s[0] >= 0.045 ? Math.round(s[0] * 100) + '%' : (s[3] ? esc(s[3]) : '')} of ticket spend</b><span>${esc(s[2])}</span>`;
    document.querySelectorAll('#map path').forEach(p => p.classList.toggle('sel', p.dataset.n === n)); };
  $('map').addEventListener('mouseover', e => { const p = e.target.closest('path'); if (p) info(p.dataset.n); });
  $('map').addEventListener('click', e => { const p = e.target.closest('path'); if (p) info(p.dataset.n); });
  $('map').addEventListener('focusin', e => { const p = e.target.closest('path'); if (p) info(p.dataset.n); });
  info('Ernakulam');
  const tri = [['Counting listings', 60.3], ['Venue capacity', 66.4], ['Event categories', 69.9], ['Share of India total', 66]];
  $('tri').innerHTML = tri.map(([n, v]) => `<div><span>${n}</span><i style="width:${v / 70 * 100}%"></i><span class="num">₹${Math.round(v)} cr</span></div>`).join('') +
    `<p class="cap" style="margin:4px 0 0">Middle case of each method. ${src('OBS-snapshot,DEM-17,MOD-21')}</p>`;
})();

/* ---------------- 2. treemap ---------------- */
function squarify(arr, x, y, w, h) {
  const tot = sum(arr, a => a.v), sc = w * h / tot, rest = arr.map(a => ({...a, a: a.v * sc})), out = [];
  const worst = (row, side) => { const s = sum(row, r => r.a), mx = Math.max(...row.map(r => r.a)), mn = Math.min(...row.map(r => r.a)); return Math.max(side * side * mx / (s * s), s * s / (side * side * mn)); };
  while (rest.length) {
    const side = Math.min(w, h), row = [rest.shift()];
    while (rest.length && worst(row.concat(rest[0]), side) <= worst(row, side)) row.push(rest.shift());
    const s = sum(row, r => r.a);
    if (w >= h) { const cw = s / h; let yy = y; row.forEach(r => { const hh = r.a / cw; out.push({...r, x, y: yy, w: cw, h: hh}); yy += hh; }); x += cw; w -= cw; }
    else { const rh = s / w; let xx = x; row.forEach(r => { const ww = r.a / rh; out.push({...r, x: xx, y, w: ww, h: rh}); xx += ww; }); y += rh; h -= rh; }
  }
  return out;
}
let selT = 0;
const tree = $('tree');
// lay out by group so each colour is one block, start-here first
const ORDER = ['start', 'next', 'big', 'lock'];
function drawTree() {
  const W = tree.clientWidth, H = tree.clientHeight; if (!W) return;
  const groups = ORDER.map(g => ({g, v: sum(T.filter(t => t.g === g), t => t.v)}));
  const blocks = squarify(groups, 0, 0, W, H);
  let h = '';
  blocks.forEach(b => {
    const items = T.map((t, i) => ({...t, i})).filter(t => t.g === b.g).sort((a, c) => c.v - a.v);
    squarify(items, b.x, b.y, b.w, b.h).forEach(t => {
      const cls = t.w < 60 || t.h < 38 ? 'xs' : (t.w < 120 || t.h < 64 ? 'sm' : '');
      h += `<div class="tile g-${t.g} ${cls}${t.i === selT ? ' sel' : ''}" role="listitem" tabindex="0" data-i="${t.i}" style="left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px" aria-label="${esc(t.n)}, ${cr(t.v)} a year"><b>${esc(t.n)}</b><span class="num">${cr(t.v)}</span></div>`;
    });
  });
  tree.innerHTML = h;
}
function side(i) {
  selT = i; const t = T[i];
  document.querySelectorAll('.tile').forEach(e => e.classList.toggle('sel', +e.dataset.i === i));
  const open = t.v * t.o;
  $('tmside').innerHTML = `<div class="k">Event type</div><h3>${esc(t.n)}</h3><div><span class="pill g-${t.g}">${GN[t.g]}</span></div>
   <div><div class="big num">${cr(t.v)}</div><div style="font-size:14px;color:var(--mute)">ticket spend a year ${EST}</div></div>
   <dl><div><dt>Examples</dt><dd>${esc(t.ex)}</dd></div><div><dt>Who sells the tickets today</dt><dd>${esc(t.who)}</dd></div>
   <div><dt>Realistically open to COFEE</dt><dd><b class="num">${t.o ? cr(open) : '₹0'}</b> ${t.o ? `(${Math.round(t.o * 100)}%: sold online, and organisers willing to switch)` : '(under contract; only at renewal)'}</dd></div></dl>
   <div style="margin-top:auto">${src(t.ids)}</div>`;
}
tree.addEventListener('click', e => { const t = e.target.closest('.tile'); if (t) side(+t.dataset.i); });
tree.addEventListener('keydown', e => { const t = e.target.closest('.tile'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); side(+t.dataset.i); } });
tree.addEventListener('mousemove', e => { const t = e.target.closest('.tile'); const tip = $('tip'); if (!t) { tip.style.display = 'none'; return; } const d = T[+t.dataset.i]; tip.innerHTML = `<b>${esc(d.n)}</b> · ${cr(d.v)}`; tip.style.display = 'block'; tip.style.left = Math.min(e.clientX + 14, innerWidth - 270) + 'px'; tip.style.top = e.clientY + 14 + 'px'; });
tree.addEventListener('mouseleave', () => $('tip').style.display = 'none');
new ResizeObserver(drawTree).observe(tree);
drawTree(); side(0);
const GT = ORDER.map(g => ({g, v: sum(T.filter(t => t.g === g), t => t.v), o: sum(T.filter(t => t.g === g), t => t.v * t.o)}));
const TOT = sum(GT, g => g.v);
$('sumbar').innerHTML = GT.map(g => `<div class="${g.g === 'next' ? 'nx' : ''}" style="flex:${g.v};background:${g.g === 'lock' ? 'var(--hatch),' : ''}${GC[g.g]}">${cr(g.v)}</div>`).join('');
$('sumrow').innerHTML = GT.map(g => `<div><b style="color:var(--ink)">${GN[g.g]}</b><br>${Math.round(g.v / TOT * 100)}% of spend</div>`).join('');

const PL = [
  ['BookMyShow', 'India’s largest ticket marketplace', 'Most of Kerala’s paid listings, concerts and comedy. Charges artists around 12% per ticket.', 'OBS-snapshot,ORG-05'],
  ['District', 'by Zomato', 'Kerala Blasters’ ticketing partner. Keeps about 9–12% of what it sells.', 'GTM-66,CMP-11'],
  ['Ticketcookie', 'owned by Malayala Manorama', 'Concerts, New Year parties and carnivals in Kochi and Thiruvananthapuram. Organiser fees not published.', 'TKC-01,TKC-08,TKC-03'],
  ['TicketGenie', 'used by the Kerala Cricket Association', 'India cricket and football matches at Greenfield and Kochi.', 'LRG-27,LRG-17'],
  ['SkillBox', 'exclusive partner, Super League Kerala', 'Took the league from Insider. Proof that big deals do change hands at renewal.', 'LRG-24,LRG-22'],
  ['Own portals', 'IFFK, Huddle Global, marathons', 'Big institutions run their own registration, often with clunky tools.', 'LRG-42,LRG-54,LRG-40'],
];
$('playersList').innerHTML = PL.map(p => `<div class="pl"><h4>${p[0]}</h4><div class="o">${p[1]}</div><p>${p[2]} ${src(p[3])}</p></div>`).join('');

/* ---------------- 3. problem ---------------- */
const TK = [
  {w: 'Marketplace', s: 'BookMyShow, District', fee: 118, keep: 882, cls: '', label: '~₹94–142', note: 'Fee plus GST, and buyers pay a convenience fee on top. In return: buyers who browse the app. Payout often comes after the event.', ids: 'ORG-05,CMP-11,CMP-54'},
  {w: 'UPI or payment link', s: 'Razorpay, Cashfree, a QR code', fee: 24, keep: 976, cls: 'n', label: '₹0–24', note: 'A personal UPI QR costs nothing. A Razorpay or Cashfree link costs about 2% + GST, even when the buyer pays by UPI. Either way: no ticket, no check-in, no refunds, and entry runs on screenshots that are easy to fake.', ids: 'PAY-01,PAY-20,PAY-21,ORG-08'},
  {w: 'COFEE Events', s: '2% + GST', fee: 23.6, keep: 976.4, cls: 'g', label: '₹23.60', note: 'Same cost as a payment link, with tickets, QR check-in and money in the bank the next day.', ids: 'COF-09,COF-04'},
];
$('ticket').innerHTML = TK.map(t => `<div class="trow"><div class="who"><b>${t.w}</b><span>${t.s}</span></div>
  <div class="tbar"><div class="keep" style="flex:${t.keep}">Organiser keeps ₹${Math.round(t.keep)}</div><div class="fee ${t.cls}" style="flex:0 0 max(76px, ${t.fee / 1000 * 100 * 3.2}%)">${t.label}</div></div>
  <div class="note">${t.note} ${src(t.ids)}</div></div>`).join('') + `<p class="cap" style="margin-top:0">Fee bars are drawn 3× wider than true scale so they are readable. The marketplace keep figure uses the middle of the range.</p>`;
// UPI at scale: COFEE's keep per ₹1,000 ticket under each payment-cost case (calculator.js, base preset)
const UF = [
  ['g', 'Free for buyers', 'Buyers never pay to use UPI. The rules also stop merchants from passing UPI charges on to them.', 'PAY-01,PAY-13'],
  ['a', 'A new charge for larger merchants', 'The government has approved a fee of up to 0.4% on UPI payments above ₹2,000 (capped at ₹300) for larger merchants. About 4% of merchant payments would be affected. No start date yet: reports say January, April, or after the 2027 elections.', 'PAY-06,PAY-07,PAY-09,PAY-11,PAY-75'],
  ['r', 'The real unknown: our payment partners', 'COFEE collects money through Cashfree and Omniware. Their published rate is about 2% on everything, UPI included. COFEE’s actual rate is not public. COFEE’s team says UPI costs it nothing today; get that in writing. This decides the price more than anything else.', 'RBI-03,PAY-21,PAY-20,OPS-08'],
];
$('ufacts').innerHTML = UF.map(u => `<div class="uf"><span class="k ${u[0]}">${({g: 'Fact', a: 'Coming, date unclear', r: 'Must confirm'})[u[0]]}</span><b>${u[1]}</b><p>${u[2]} ${src(u[3])}</p></div>`).join('');
const SCN = [
  ['Today, as modelled', 'UPI free, cards about 1.9%', 43.06, 13.79, 44, ''],
  ['If the new UPI charge starts', '0.4% on UPI orders above ₹2,000', 41.97, 12.74, 45, ''],
  ['If partners charge about 1%', 'on UPI, debit and net banking', 35.39, 6.40, 53, 'w'],
  ['If partners charge 1.95% on everything', 'Cashfree’s published rate', 27.22, -1.49, 69, 'w'],
];
$('scn').innerHTML = SCN.map(c => `<div class="sr ${c[5]}"><div class="t"><span><b>${c[0]}</b><br><span style="color:var(--mute);font-size:13px">${c[1]}</span></span><b class="num">₹${c[2].toFixed(2)}</b></div><div class="bar"><i style="width:${c[2] / 50 * 100}%"></i></div><div class="s">Break-even: <b class="num">${c[4]}</b> organisers · 2% only: ${c[3] < 0 ? `<span class="neg">loses ₹${Math.abs(c[3]).toFixed(2)} a ticket</span>` : `₹${c[3].toFixed(2)}`}</div></div>`).join('') +
  `<p class="cap" style="margin:0">If the payment cost goes above about 1.8%, the 2% fee alone loses money on every ticket. With the booking fee, the plan still works, but needs more organisers. ${EST} ${src('PAY-70,MOD-22')}</p>`;
const TAX = [
  ['GST on COFEE’s fee', '18% on top of the 2% fee (₹20 becomes ₹23.60). The organiser can claim it back if GST-registered.', 'Organiser pays', 'PAY-48,PAY-49'],
  ['GST on the ticket', 'None up to ₹500 a ticket, 18% above. Going even ₹1 over ₹500 makes the whole ticket taxable.', 'Organiser’s tax', 'PAY-44,PAY-46'],
  ['Kerala entertainment tax', 'Some municipalities still charge it on concerts. In one Maradu case it came to about 20% of the ticket price.', 'Organiser’s tax, varies by town', 'PAY-52,PAY-53,PAY-54'],
  ['TCS 0.5% and TDS 0.1%', 'If COFEE counts as an online marketplace, it must hold back these amounts from payouts and file returns. The organiser gets them back later.', 'Paperwork for COFEE, needs a CA’s view', 'PAY-50,PAY-51'],
];
$('tax').innerHTML = TAX.map(t => `<div><b>${t[0]}</b>${t[1]} ${src(t[3])}<span class="who">${t[2]}</span></div>`).join('');
const IC = {
  fee: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2.1 0 2.8 6 1.4 6 4.2 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.6-3.1-1.6M12 6v2m0 8v2"/></svg>',
  slow: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  fake: '<svg viewBox="0 0 24 24"><path d="M4 7h16v10H4z"/><path d="M8 7v10M4 12h2"/><path d="m13 10 4 4m0-4-4 4"/></svg>',
  door: '<svg viewBox="0 0 24 24"><path d="M5 21V4h10v17M15 4l4 2v15M3 21h18"/><circle cx="12" cy="13" r=".8"/></svg>',
};
const PAIN = [
  ['fee', 'High fees', '“BookMyShow charges artists around 12 per cent per ticket, which can be quite high, especially for smaller artists.”', 'A Delhi comedian', 'ORG-05'],
  ['slow', 'Slow money', 'KonfHub pays weekly. Insider paid organisers the Friday a week after the event. Small organisers pay artists and venues up front.', '', 'ORG-06,CMP-54'],
  ['fake', 'Fake tickets', 'Kerala Police warned about fake Instagram ticket pages that move buyers to WhatsApp and UPI. Buyers are told to use official platforms.', '', 'ORG-03,DEM-21,ORG-04'],
  ['door', 'Chaos at the door', 'Paid by UPI screenshot, checked by hand. At a Kozhikode beach concert, tickets were oversold and more than 30 people were hurt.', '', 'ORG-08,ORG-02'],
];
$('pains').innerHTML = PAIN.map(p => `<div class="pain">${IC[p[0]]}<h4>${p[1]}</h4><p>${p[2].startsWith('“') ? `<q>${esc(p[2].slice(1, -1))}</q>` : esc(p[2])}</p><p style="font-size:13px;color:var(--mute)">${p[3] ? esc(p[3]) + ' · ' : ''}${src(p[4])}</p></div>`).join('');

/* ---------------- 4. approach ---------------- */
const og = g => GT.find(x => x.g === g).o;
const ST = [
  {c: 's1', when: 'Step 1 · Months 0–6', h: 'Small organisers in Kochi', where: 'Ernakulam only', chips: ['Indie gigs', 'Stand-up comedy', 'Workshops', 'Meet-ups', 'Community runs'], v: og('start'), l: 'open across Kerala in these event types', gate: 'Move on when sales pass ₹15 lakh a month and half the organisers come back.'},
  {c: 's2', when: 'Step 2 · Once Kochi works', h: 'More cities, more event types', where: '+ Thiruvananthapuram and Kozhikode', chips: ['Theatre', 'Club nights', 'College fests', 'New Year events', 'Food festivals'], v: og('next'), l: 'more open in these event types', gate: 'Move on when organisers recommend us to each other.'},
  {c: 's3', when: 'Step 3 · With volume and a name', h: 'Bigger events', where: 'All of Kerala', chips: ['Big concerts', 'Marathons', 'Festivals at contract renewal'], v: og('big'), l: `more open, plus ${cr(GT.find(x => x.g === 'lock').v)} under contract today`, gate: 'Win anchors when their deals come up, like SkillBox did.'},
];
$('stair').innerHTML = ST.map(s => `<div class="st ${s.c}"><div class="when">${s.when}</div><h3>${s.h}</h3><div class="where">${s.where}</div><div class="chips">${s.chips.map(c => `<span>${c}</span>`).join('')}</div><div class="gate">${s.gate}</div><div class="val"><div class="v num">${cr(s.v)}</div><div class="l">${s.l} ${s.c === 's1' ? '' : ''}</div></div></div>`).join('');
const WHY = [['Keep 98%', 'Organiser pays 2%, against 9–15% on a marketplace'], ['Money tomorrow', 'Paid out the next working day, not after the event'], ['A link buyers trust', 'An official ticket page instead of a UPI QR on Instagram'], ['Smooth entry', 'QR ticket on WhatsApp, scanned at the door'], ['Your buyers', 'The organiser keeps the attendee list for the next event']];
$('why').innerHTML = WHY.map(w => `<div><b>${w[0]}</b><span>${w[1]}</span></div>`).join('');

/* ---------------- 5. solution ---------------- */
const FL = [
  ['Create the event', 'Ticket types (early bird, VIP, group), custom forms.', 1, 'COF-09'],
  ['Share one link', 'Buyers pay by UPI, card or net banking.', 1, 'COF-01,COF-09'],
  ['Ticket on WhatsApp', 'A QR ticket by WhatsApp and SMS.', 1, 'COF-09'],
  ['Scan at the door', 'Scan the QR ticket at entry.', 1, 'COF-09'],
  ['Money next day', 'Paid out the next working day (T+1).', 1, 'COF-04'],
  ['Refund if cancelled', 'Done by hand today. Needs to be automatic before launch.', 0, 'COF-10'],
];
$('flow').innerHTML = FL.map((f, i) => `<div class="fs"><div class="n">0${i + 1}</div><h4>${f[0]}</h4><p>${f[1]} ${src(f[3])}</p><span class="${f[2] ? 'ok' : 'todo'}">${f[2] ? 'Ready today' : 'To build'}</span></div>`).join('');
// per-ticket economics on a ₹1,000 ticket, from calculator.js base preset
const PT = {3: {fee: 50, proc: 3.80, pa: 0.56, refund: 1.00, cb: 0.09, sup: 1.50, keep: 43.06, buyer: 35.40}, 0: {fee: 20, proc: 3.67, pa: 0.56, refund: 0.40, cb: 0.09, sup: 1.50, keep: 13.79, buyer: 0}};
function split(bf) {
  const p = PT[bf];
  const rows = [
    ['Buyer pays', `₹${Math.round(1000 + p.buyer).toLocaleString('en-IN')}`, bf ? 'Ticket ₹1,000 + booking fee ₹30 + GST' : 'Ticket ₹1,000, nothing extra', 'tot'],
    ['Organiser receives', '₹976', '₹1,000 minus 2% fee and its GST', ''],
    ['COFEE earns', `₹${p.fee}`, bf ? '2% from organiser + 3% from buyer, before GST' : '2% from organiser, before GST', ''],
    ['Payment and running costs', `− ₹${(p.fee - p.keep).toFixed(2)}`, 'Card charges (UPI is free), gateway, refunds, support', ''],
    ['COFEE keeps', `₹${p.keep.toFixed(2)}`, 'per ticket, to pay for the team and growth', 'us'],
  ];
  $('split').innerHTML = rows.map(r => `<div class="row ${r[3]}"><span>${r[0]}<span class="d">${r[2]}</span></span><b class="num">${r[1]}</b></div>`).join('');
  $('splitcap').innerHTML = bf ? 'With the booking fee, COFEE keeps about 3× more per ticket. ' + src('MOD-22') : 'At 2% alone, more than a quarter of the fee goes on payment costs. ' + src('MOD-22');
  document.querySelectorAll('.seg button[data-bf]').forEach(b => b.classList.toggle('on', +b.dataset.bf === bf));
}
document.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) split(+b.dataset.bf); });
split(3);

// five ways to charge (team model, Fees sheet; 5-year profit from its re-runs)
const FO = [
  {n: '2% + payment fee, organiser pays', s: 'nothing extra for buyers', keep: 28.8, buyer: 0, org: 3.2, save: 6.8, p5: 131.9, be: 13},
  {n: '3% booking fee, buyer pays', s: 'like TicketCookie today', keep: 26.8, buyer: 30, org: 0, save: 10, p5: 115.8, be: 13},
  {n: '1% organiser + 2% buyer', s: 'split between both', keep: 30.8, buyer: 20, org: 1.4, save: 8.6, p5: 140.0, be: 13},
  {n: '2% + payment fee, plus 3% from the buyer', s: 'both pay', keep: 58.8, buyer: 30, org: 3.2, save: 6.8, p5: 295.5, be: 12, rec: 1},
  {n: '₹20 a ticket + 1% organiser', s: 'flat fee for buyers', keep: 41.0, buyer: 22, org: 2.2, save: 7.8, p5: 194.7, be: 12},
];
$('fxl').innerHTML = FO.map((f, i) => `<button class="fo" type="button" role="option" data-i="${i}"><span class="nm">${f.n}<small>${f.s}${f.rec ? ' · recommended' : ''}</small></span><span class="bar"><i style="width:${f.keep / 60 * 100}%"></i></span><span class="v num">₹${f.keep.toFixed(1)}</span></button>`).join('');
function fo(i) {
  const f = FO[i];
  document.querySelectorAll('.fo').forEach(b => { b.classList.toggle('on', +b.dataset.i === i); b.setAttribute('aria-selected', +b.dataset.i === i); });
  $('fxd').innerHTML = `<div class="k">On a ₹1,000 ticket</div><h4>${f.n}</h4><div class="g">
    <div><b class="num">₹${f.keep.toFixed(1)}</b><span>COFEE keeps</span></div>
    <div><b class="num">${f.buyer ? '+₹' + Math.round(f.buyer) : '₹0'}</b><span>extra the buyer pays</span></div>
    <div><b class="num">${f.org}%</b><span>the organiser pays</span></div>
    <div><b class="num">${f.save}%</b><span>the organiser saves against District</span></div></div>
    <p>Lean plan: <b>₹${f.p5.toFixed(0)} lakh</b> profit over 5 years, break-even in month ${f.be}.${f.rec ? ' The booking fee roughly doubles what the plan earns, and organisers still pay far less than on District.' : ''}</p>`;
}
$('fxl').addEventListener('click', e => { const b = e.target.closest('.fo'); if (b) fo(+b.dataset.i); });
fo(3);

// one concert (team model, Concert sheet)
const TIERS = [['Sofa', 3499], ['Armchair', 1949], ['Couple VIP', 3499], ['Couple fan pit', 2299], ['Fan pit', 1299], ['Gold', 749], ['Silver', 499]];
$('tiers').innerHTML = TIERS.map(t => `<span>${t[0]} <b>₹${t[1].toLocaleString('en-IN')}</b></span>`).join('') + ` ${src('OPS-13,DEM-01')}`;
$('gigs').innerHTML = `<div><b class="num">1,744</b><span>paid tickets</span></div>
  <div><b class="num">₹18.9 L</b><span>ticket sales</span></div>
  <div><b class="num">₹1.29 L</b><span>the organiser saves against District</span></div>
  <div class="us"><b class="num">₹54k</b><span>COFEE earns at 2% + payment fee</span></div>
  <div class="us"><b class="num">~₹1.08 L</b><span>with the 3% booking fee too</span></div>
  <div class="bad"><b class="num">−₹32k</b><span>if the show is cancelled</span></div>
  <p>After paying gate staff, one concert like this covers about a third of a month’s lean running cost (₹80k). With the booking fee too, it covers the whole month. ${EST}</p>`;

/* ---------------- 7. plan: break-even dots ---------------- */
const BE5 = 44, BE2 = 137, BES = 134, REACH = 150, Y3 = 57, PILOT = 30;
$('waffle').innerHTML = Array.from({length: REACH}, () => '<i></i>').join('');
function drawWaffle(need) {
  const fee = need === BE5;
  [...$('waffle').children].forEach((d, k) => { const n = k + 1;
    d.className = (n <= PILOT ? 'p' : n <= need ? (fee ? 'b' : 'b2') : '') + (n > PILOT && n <= Y3 ? ' y' : ''); });
  const tail = ['#D5D9DF', REACH, 'Within reach', 'small and mid organisers in Kerala'];
  const pil = ['var(--goT)', PILOT, 'Pilot target', 'organisers selling by month 6'];
  const V = {
    [BE5]: [`<p class="sum">We need <span>44 of 150</span>. The pilot alone gets us two-thirds of the way.</p>`,
      [pil, ['var(--go2)', BE5, 'Break-even', 'with the 3% booking fee, if shows average ~300 tickets'], ['ring', Y3, 'Expected by Year 3', 'comfortably past break-even'], tail]],
    [BES]: [`<p class="sum">If shows sell only ~100 tickets, we need <span class="w">134 of 150</span>, even with the booking fee.</p>`,
      [pil, ['var(--amber)', BES, 'Break-even', 'booking fee, 4 shows a year of ~100 tickets'], ['ring', Y3, 'Expected by Year 3', 'well short of break-even'], tail]],
    [BE2]: [`<p class="sum">We would need <span class="w">137 of 150</span>. Nobody wins almost every organiser in a crowded market.</p>`,
      [pil, ['var(--amber)', BE2, 'Break-even', 'at 2% only: almost everyone'], ['ring', Y3, 'Expected by Year 3', 'still well short of break-even'], tail]],
  }[need];
  $('bel').innerHTML = V[0] + V[1].map(r => `<div class="row"><span class="sw" style="${r[0] === 'ring' ? 'box-shadow:inset 0 0 0 3px var(--goT)' : 'background:' + r[0]}"></span><span class="v num">${r[1]}</span><span class="t"><b>${r[2]}</b>${r[3]}</span></div>`).join('') +
    (need === BES ? `<p class="pmnote">Kochi’s median show sells about 55 tickets; most listings are small workshops and comedy nights. So the pilot targets organisers whose shows sell 100+: gigs, concerts, auditorium shows and fests. ${src('OPS-03,OPS-02')}</p>` : '');
  document.querySelectorAll('#beseg button').forEach(b => b.classList.toggle('on', +b.dataset.v === need));
}
$('beseg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) drawWaffle(+b.dataset.v); });
drawWaffle(BE5);

/* ---------------- 6. how we win ---------------- */
const MV = [
  {g: 0, c: 1, o: 'A lower fee alone won’t make organisers switch', h: 'Sell what they get, not just the price',
   up: 'Townscript, the closest low-fee platform, has shut down. DICE dropped its “no booking fees” promise to win bigger shows. Cheap has never been enough on its own.', ids: 'SEC-01,GTM-58,GTM-60',
   do: ['Lead with what changes for them: money the next day, QR entry, an official link, and their own buyer list', 'Sign organisers face to face in Kochi, not through ads', 'Start with the dance, music and sports academies COFEE already serves'],
   sig: '45 organisers signed and 30 selling by month 6', at: ['approach', 'Why organisers switch']},
  {g: 0, c: 1, o: 'We bring no buyers of our own', h: 'Pick organisers who bring their own crowd',
   up: 'Marketplaces have millions of people browsing. Finding one buyer through ads would cost us around ₹500, and we earn ₹14–43 a ticket. But half of fans go to a show because they already follow the artist.', ids: 'OPS-17,GTM-02,DEM-19',
   do: ['Target comedians, indie bands, workshops and meet-ups that sell to their own followers', 'Add summits and conferences: they sell on their own sites or forms and need GST invoices, which COFEE already issues for schools', 'Family and kids’ events can reach COFEE’s own parents, if we can message them', 'Every ticket sells through the organiser’s own link and Instagram', 'If more than half of pilot organisers say they need buyers, we rethink'],
   sig: '8 in 10 tickets sold through the organiser’s own channels', at: ['problem', 'The problem']},
  {g: 0, c: 0, o: 'The big platforms can fight back', h: 'Be the organiser’s tool, not another marketplace',
   up: 'District has Zomato behind it. Ticketcookie has Malayala Manorama’s newspapers. Either could cut fees for small organisers or promote events we can’t. This is our judgement; we have not seen them do it yet.', ids: 'TKC-01,CMP-11,OPS-16',
   do: ['Don’t compete on finding buyers; compete on running the sale and the door', 'The organiser keeps their brand, their link and their buyer list', 'Small organisers are low value to big platforms. That is the gap we live in', 'Where a specialist already owns a niche, like ZillOut in Kochi’s pubs, be its payment gateway instead of fighting it'],
   sig: 'Organisers stay even when a marketplace offers them a deal', at: ['players', 'Who sells what']},
  {g: 1, c: 0, o: 'The big events are locked in', h: 'Win small now, bid for the big deals at renewal',
   up: 'Kerala Blasters sell through District. Super League Kerala went exclusive with SkillBox. India cricket at Greenfield sells through TicketGenie.', ids: 'GTM-66,LRG-24,LRG-27',
   do: ['Leave sport and big concerts out of the first year', 'Build a track record with small events first', 'Note when each big deal comes up for renewal; SkillBox shows they do change hands'],
   sig: 'A list of renewal dates for Kerala’s big events by month 6', at: ['players', 'Who sells what']},
  {g: 1, c: 1, o: 'The market is small, so we need a big slice', h: 'Earn more per ticket, then widen the map',
   up: 'About 150 small and mid-sized organisers are within reach. At 2% alone we would need 137 of them. That is almost everyone. (A statewide count that includes occasional organisers finds about 300.) A 3% buyer fee is already normal here: TicketCookie charges Kerala buyers exactly that.', ids: 'MOD-21,MOD-22,OPS-01,OPS-15,OPS-18',
   do: ['Add a 3% booking fee shown to buyers, so 44 organisers is enough', 'List every Kerala event (facts and a link only) and invite organisers to claim theirs and sell through us', 'Add Thiruvananthapuram and Kozhikode once Kochi works', 'Later, run ticketing for festivals that use their own websites'],
   sig: 'Ticket sales above ₹15 lakh a month by month 6', at: ['plan', 'Numbers & plan']},
  {g: 1, c: 0, o: 'Payment costs could eat the margin', h: 'Lock in our UPI rate before launch',
   up: 'COFEE collects money through Cashfree and Omniware. At their published ~2%, even on UPI, we would need 69 organisers instead of 44. COFEE’s team says UPI costs us nothing today; that is not yet in writing. If it holds, UPI becomes a margin, not a cost.', ids: 'RBI-03,PAY-21,OPS-08',
   do: ['Get a written UPI rate from Cashfree or Omniware', 'Model the price on that rate, not on “UPI is free”', 'Watch for the new government UPI charge; it barely changes our numbers'],
   sig: 'A signed rate before the first paid event', at: ['upi', 'Is UPI really free?']},
  {g: 2, c: 0, o: 'One bad night can ruin word of mouth', h: 'Make the first 90 events flawless',
   up: 'Refunds are done by hand today, and 2% of shows getting cancelled is a reasonable planning figure. Entry scanners can fail at a crowded gate. Kyazoonga’s site crashed during the 2011 World Cup ticket sale and never recovered its name.', ids: 'OPS-07,COF-10,GTM-59,DEM-26',
   do: ['Build automatic refunds before the first paid event', 'Start with small events and test check-in on a weak mobile signal', 'Send someone from COFEE to the gate at early events', 'Pay organisers after the event, so refunds come from money we hold'],
   sig: 'No failed entries, and no refund handled by hand', at: ['solution', 'The product']},
  {g: 2, c: 0, o: 'Organisers run few, often small, events', h: 'Pick bigger shows, and make the second event easier',
   up: 'Most organisers hold about 4 events a year, and no one publishes how many come back to a ticketing tool. Shows are small too: Kochi’s median listed show sells about 55 tickets, while our break-even assumes about 300.', ids: 'MOD-20,GTM-39,OPS-03',
   do: ['Target organisers whose shows sell 100+ tickets: gigs, concerts, auditorium shows, fests', 'Keep their buyer list ready to message for the next event', 'Track repeat organisers and tickets per show every month from month 1'],
   sig: 'Shows average 100+ tickets, and half of organisers run a second event by month 6', at: ['plan', 'Numbers & plan']},
  {g: 2, c: 0, o: 'A booking fee can look like a hidden charge', h: 'Show the full price upfront',
   up: 'Consumer rules ban surprise fees added at checkout. The government has already fined BookMyShow over a pre-ticked charge. UPI charges can’t be passed on to buyers. TicketCookie shows its 3% buyer fee in the basket, so done openly, it is accepted.', ids: 'OPS-01,PAY-61,PAY-63,PAY-13',
   do: ['Show the 3% in the very first price the buyer sees', 'Keep it the same for every payment method', 'Test with and without the fee in the pilot'],
   sig: 'Sales with the fee within 10% of sales without it', at: ['solution', 'The product']},
];
MV.forEach((m, i) => m.n = i + 1);
const SHORT = [
  ['Townscript shut down. DICE dropped its no-fee promise.', 'Next-day money, QR entry, an official link, their buyer list.'],
  ['Marketplaces have millions browsing. Ads cost ~₹500 a buyer.', 'Comedians, indie bands, workshops and meet-ups with followers.'],
  ['District has Zomato behind it. Ticketcookie has Malayala Manorama.', 'Run the sale and the door; be the gateway behind niche tools.'],
  ['Blasters on District, Super League on SkillBox, cricket on TicketGenie.', 'Build a track record, then bid when deals come up.'],
  ['About 150 organisers within reach. At 2% we would need 137.', 'A 3% booking fee, as TicketCookie charges, cuts that to 44.'],
  ['At our partners’ published ~2%, we would need 69 organisers.', 'A written UPI rate from Cashfree or Omniware.'],
  ['Refunds are done by hand today. Gates fail under crowds.', 'Automatic refunds, payouts after the event, our people at the gate.'],
  ['About 4 events a year. Kochi’s median show sells ~55 tickets.', 'Target 100+ ticket shows, and keep their buyer list ready.'],
  ['Surprise fees are banned. BookMyShow was fined over one.', 'Show the 3% in the first price, the same for every method.'],
];
const pad = n => String(n).padStart(2, '0');
const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
$('hl').innerHTML = MV.map((m, i) => `<li class="hr" id="mv-${m.n}"><button class="hrow" type="button" aria-expanded="false" aria-controls="hd-${m.n}">
  <span class="hn">${pad(m.n)}</span>
  <span class="hp"><b>${esc(m.o)}</b><small>${esc(SHORT[i][0])}</small></span>
  <span class="ha" aria-hidden="true">→</span>
  <span class="hw"><b>${esc(m.h)}</b><small>${esc(SHORT[i][1])}</small></span>
  <span class="hx">${m.c ? '<span class="pt">Pilot tests this</span>' : ''}<span class="chev">${CHEV}</span></span></button>
  <div class="hd" id="hd-${m.n}" hidden><div class="hd-g"><div><div class="k">What it looks like</div><p>${esc(m.up)} ${src(m.ids)}</p></div>
   <div><div class="k" style="color:var(--goT)">What we do</div><ul>${m.do.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <div class="hd-f"><span>How we’ll know it’s working: <b>${esc(m.sig)}</b></span><a href="#${m.at[0]}">See: ${esc(m.at[1])}</a></div></div></li>`).join('');
function setRow(li, open) { li.classList.toggle('open', open); li.querySelector('.hrow').setAttribute('aria-expanded', open); li.querySelector('.hd').hidden = !open; }
$('hl').addEventListener('click', e => { const b = e.target.closest('.hrow'); if (b) { const li = b.parentElement; setRow(li, !li.classList.contains('open')); syncAll(); } });
function syncAll() { const all = [...document.querySelectorAll('.hr')].every(li => li.classList.contains('open')); $('hlall').textContent = all ? 'Close all' : 'Open all'; }
$('hlall').addEventListener('click', () => { const open = $('hlall').textContent === 'Open all'; document.querySelectorAll('.hr').forEach(li => setRow(li, open)); syncAll(); });
function showMv(n) { const li = $('mv-' + n); setRow(li, true); syncAll(); li.scrollIntoView({behavior: 'smooth', block: 'start'}); }
// links to a hurdle from the rest of the page
const mvl = n => `<a class="mvlink" href="#mv-${n}" data-mv="${n}"><i>${pad(n)}</i>${esc(MV[n - 1].h)} →</a>`;
document.addEventListener('click', e => { const a = e.target.closest('[data-mv]'); if (!a) return; e.preventDefault(); showMv(+a.dataset.mv); });
const addAfter = (sel, html) => { const el = document.querySelector(sel); if (el) el.insertAdjacentHTML('beforeend', ' ' + html); };
addAfter('#players .h3 + p', mvl(4));
addAfter('#approach .h3 + p', mvl(1));
addAfter('#scn .cap', mvl(6));
addAfter('#flow .fs:last-child p', mvl(7));
$('fmoves').innerHTML = MV.map(m => `<a href="#mv-${m.n}" data-mv="${m.n}"><i>${pad(m.n)}</i>${esc(m.h)}</a>`).join('');
const mref = ns => ns.map(n => `<a href="#mv-${n}" data-mv="${n}" style="color:var(--goT);font-family:'Geist Mono';font-size:12px">${pad(n)}</a>`).join(', ').replace(/, (?=[^,]*$)/, ' and ');
setRow($('mv-1'), true);

/* ---------------- 7. plan: lean plan curves (team model) ---------------- */
const CUM = {"combined": [-0.5, -1.0, -1.5, -1.9, -2.3, -2.7, -3.0, -3.0, -2.6, -2.4, -1.9, -0.6, 0.5, 1.4, 2.1, 3.0, 4.1, 4.6, 5.2, 6.7, 8.7, 10.1, 11.8, 15.1, 17.8, 20.0, 21.6, 23.5, 25.8, 27.0, 28.3, 30.8, 34.0, 36.4, 39.1, 43.9, 47.8, 51.1, 53.4, 56.2, 59.4, 61.1, 63.0, 66.4, 70.6, 73.7, 77.3, 83.3, 88.2, 92.4, 95.4, 98.8, 102.8, 105.1, 107.4, 111.5, 116.6, 120.5, 124.8, 131.9], "organisers": [-0.4, -0.8, -1.2, -1.4, -1.6, -1.9, -2.1, -2.0, -1.6, -1.4, -1.0, 0.2, 1.1, 1.9, 2.3, 2.9, 3.8, 4.0, 4.3, 5.4, 6.8, 7.8, 9.1, 11.6, 13.6, 15.2, 16.2, 17.6, 19.1, 19.9, 20.6, 22.4, 24.7, 26.3, 28.3, 31.9, 34.7, 37.1, 38.7, 40.6, 42.8, 43.9, 45.0, 47.4, 50.5, 52.7, 55.2, 59.8, 63.4, 66.4, 68.5, 70.9, 73.7, 75.1, 76.6, 79.6, 83.3, 86.0, 89.1, 94.5], "venues": [-0.6, -1.2, -1.7, -2.1, -2.4, -2.7, -3.0, -3.1, -3.2, -3.2, -3.1, -2.8, -2.6, -2.3, -2.1, -1.7, -1.3, -1.0, -0.7, -0.1, 0.6, 1.3, 2.0, 3.1, 4.2, 5.1, 5.9, 6.9, 7.9, 8.7, 9.6, 10.8, 12.1, 13.3, 14.7, 16.5, 18.2, 19.7, 21.0, 22.5, 24.1, 25.3, 26.6, 28.3, 30.3, 31.9, 33.8, 36.3, 38.5, 40.5, 42.3, 44.2, 46.3, 48.0, 49.6, 51.8, 54.3, 56.4, 58.7, 61.8], "payments": [-0.7, -1.3, -1.9, -2.5, -3.0, -3.6, -4.1, -4.5, -4.8, -5.2, -5.6, -5.6, -5.7, -5.9, -6.2, -6.3, -6.5, -6.8, -7.1, -7.1, -7.0, -7.0, -6.9, -6.3, -5.9, -5.6, -5.6, -5.4, -5.1, -5.2, -5.3, -4.9, -4.2, -3.9, -3.4, -2.2, -1.3, -0.6, -0.2, 0.3, 1.0, 1.1, 1.3, 2.0, 3.1, 3.8, 4.7, 6.4, 7.8, 8.8, 9.4, 10.1, 11.0, 11.3, 11.6, 12.5, 13.8, 14.6, 15.6, 17.6]};
const PL4 = [['combined', 'Combined', 'var(--go)', 13, 3.05, 131.9], ['organisers', 'Organisers only', '#3B6FD8', 12, 2.12, 94.5], ['venues', 'Venues only', '#B26A00', 16, 3.21, 61.8], ['payments', 'Payments only', '#8E96A2', 26, 7.12, 17.7]];
$('leank').innerHTML = `<div><b class="num">₹80k</b><span>running cost a month</span></div><div><b class="num">Month 13</b><span>break-even (12-month profit above zero)</span></div>
  <div><b class="num">₹3 L</b><span>the most cash needed before then</span></div><div><b class="num">₹132 L</b><span>profit over 5 years, combined plan</span></div>`;
function drawCurve() {
  const el = $('curve'), W = el.clientWidth; if (!W) return;
  const nar = W < 600, H = nar ? 240 : 300, l = 44, r = nar ? 8 : 112, t = 10, b = 28;
  const lo = -10, hi = 140, X = m => l + (m - 1) / 59 * (W - l - r), Y = v => t + (hi - v) / (hi - lo) * (H - t - b);
  let g = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Cumulative profit over 60 months for four plans">`;
  [0, 50, 100].forEach(v => g += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v ? 'var(--line)' : 'var(--ink2)'}" stroke-width="${v ? 1 : 1.5}"/><text x="${l - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="var(--mute)">₹${v} L</text>`);
  [[1, 'Start'], [13, 'Year 2'], [25, 'Year 3'], [37, 'Year 4'], [49, 'Year 5'], [60, 'Month 60']].forEach(([m, n]) => g += `<text x="${X(m)}" y="${H - 8}" text-anchor="${m === 1 ? 'start' : m === 60 ? 'end' : 'middle'}" font-size="12" fill="var(--mute)">${n}</text>`);
  PL4.slice().reverse().forEach(([k, n, c]) => { const d = CUM[k].map((v, i) => `${i ? 'L' : 'M'}${X(i + 1).toFixed(1)},${Y(Math.max(lo, v)).toFixed(1)}`).join('');
    g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${k === 'combined' ? 3 : 2}" stroke-linejoin="round"/>`;
    if (!nar) g += `<text x="${X(60) + 8}" y="${Y(CUM[k][59]) + 4}" font-size="12.5" font-weight="600" fill="var(--ink2)">${n}</text>`; });
  const mi = CUM.combined.indexOf(Math.min(...CUM.combined));
  g += `<circle cx="${X(mi + 1)}" cy="${Y(CUM.combined[mi])}" r="5" fill="var(--go)" stroke="var(--bg)" stroke-width="2"/><text x="${X(mi + 1) + 8}" y="${Y(CUM.combined[mi]) + 18}" font-size="12" fill="var(--ink2)">Lowest point: −₹3 L</text>`;
  g += `<line id="cvx" x1="0" x2="0" y1="${t}" y2="${H - b}" stroke="var(--ink2)" stroke-dasharray="3 3" style="display:none"/></svg><div class="cv-tip" id="cvt"></div>`;
  el.innerHTML = g;
  const svg = el.querySelector('svg');
  svg.addEventListener('pointermove', e => { const rc = svg.getBoundingClientRect(), x = e.clientX - rc.left; const m = Math.min(60, Math.max(1, Math.round((x - l) / (W - l - r) * 59 + 1)));
    const ln = $('cvx'), tp = $('cvt'); ln.setAttribute('x1', X(m)); ln.setAttribute('x2', X(m)); ln.style.display = ''; tp.style.display = 'block'; tp.style.left = X(m) + 'px'; tp.style.top = t + 'px';
    tp.innerHTML = `<b>Month ${m}</b><br>` + PL4.map(([k, n]) => `${n}: ₹${CUM[k][m - 1].toFixed(1)} L`).join('<br>'); });
  svg.addEventListener('pointerleave', () => { $('cvx').style.display = 'none'; $('cvt').style.display = 'none'; });
}
new ResizeObserver(drawCurve).observe($('curve'));
$('cvl').innerHTML = PL4.map(([k, n, c, be, pk, p5]) => `<div style="border-color:${c}"><b>${n}</b>Break-even month ${be} · ₹${p5.toFixed(0)} L in 5 yrs · needs up to ₹${pk.toFixed(1)} L</div>`).join('');
// what moves the answer (team model re-runs, ₹ lakh over 5 years)
const TOR = [['2% + payment fee, plus a 3% booking fee', 295.5], ['₹20 a ticket + 1% organiser', 194.7], ['1% organiser + 2% buyer', 140.0], ['Card cost at Cashfree’s list 1.95%', 125.8], ['5% of shows cancelled (not 2%)', 125.6], ['3% fee paid by the buyer only', 115.8], ['A support hire at ₹30k', 113.9], ['Venues sign up slower and book less', 106.9], ['1 organiser signed a month per person (not 2)', 104.1], ['Marketing at ₹50k a month', 101.9], ['Listing claims at half the rate', 100.1], ['Engineering costs ₹60k a month', 95.9], ['No market growth', 86.9], ['Nobody claims their listing', 64.1], ['Shows sell 100 tickets (not 250)', 53.0]];
const TB = 131.9, TMAX = 300, tx = v => v / TMAX * 100;
$('tor').innerHTML = TOR.map(([n, v]) => { const up = v > TB, a = Math.min(v, TB), w = Math.abs(v - TB);
  return `<div class="tr ${up ? 'up' : ''}"><span>${n}</span><span class="tb" style="--b:${tx(TB)}%"><i style="left:${tx(a)}%;width:${tx(w)}%;background:${up ? 'var(--go)' : 'var(--amber)'}"></i></span><span class="v num">₹${v.toFixed(0)} L</span></div>`; }).join('');

/* ---------------- 7. plan: timeline ---------------- */
const GR = [[1, 1.9], [2, 4.2], [3, 6.6]];
$('tl').innerHTML = [
  `<div class="ts now"><span class="w">First 2 weeks</span><h4>Get ready</h4><div class="box"><ul>
    <li><span>Written UPI and card rates, and the payment fee we can charge organisers · ${mref([6])}</span></li>
    <li><span>A legal and tax view: 18% GST on tickets above ₹500, crowd-safety rules for fests</span></li>
    <li><span>Automatic refunds built · ${mref([7])}</span></li>
    <li><span>Booking fee shown in the first price · ${mref([9])}</span></li>
    <li><span>Talk to 20 Kochi organisers about their pains, and how many tickets their shows sell</span></li>
    <li><span>Agree to pay organisers after the event · ${mref([7])}</span></li></ul></div></div>`,
  `<div class="ts"><span class="w">Months 1–6</span><h4>Kochi pilot</h4><div class="box"><div class="st">
    <div><b class="num">45</b><span>organisers signed</span></div><div><b class="num">30</b><span>selling tickets</span></div>
    <div><b class="num">90</b><span>events ticketed</span></div><div><b class="num">₹1 cr</b><span>in ticket sales</span></div></div>
    <p class="note"><b style="color:var(--ink2)">Month 3 check:</b> at least 8 organisers live, shows averaging 100+ tickets, and a booking fee tried on some events. From month 4, the events listing goes live and we count how many organisers claim theirs. ${src('OPS-14')}</p>
    <p class="note">Budget about ₹14 lakh. We also track how fast one person signs organisers, and whether the booking fee hurts sales. ${src('MOD-22,GTM-37')}</p></div></div>`,
  `<div class="ts"><span class="w">Month 6</span><h4>Checkpoint</h4><div class="box">
    <div class="gate"><i style="background:var(--go)"></i><span><b>Expand</b>Sales above ₹15 lakh in a normal month, and half the organisers run a second event.</span></div>
    <div class="gate"><i style="background:var(--amber)"></i><span><b>Fix and retry</b>Buyers drop off over the fee, or most organisers say they need buyers.</span></div>
    <div class="gate"><i style="background:var(--red)"></i><span><b>Stop</b>Sales below ₹7.5 lakh in a normal month, over ₹32,000 to win each organiser, fewer than 15 organisers active, or shows averaging under 60 tickets.</span></div>
    <p class="note">“Normal month” means season-adjusted: see below. Agreed now, so the decision is quick. Tests hurdles ${mref([1, 2, 5])}. ${src('MOD-22,GTM-38,OPS-03')}</p></div></div>`,
  `<div class="ts"><span class="w">Years 1–3</span><h4>Grow across Kerala</h4><div class="box">
    <p class="note" style="color:var(--ink2);font-size:14.5px">Add Thiruvananthapuram and Kozhikode, then venues with weekly paid nights and COFEE Connect as the payment gateway for other platforms. Ticket sales through COFEE:</p>
    <div class="gr">${GR.map(([y, v]) => `<div><b class="num">₹${v} cr</b><i style="height:${v / 6.6 * 80}px"></i><span>Year ${y}</span></div>`).join('')}</div>
    <p class="note">About 57 organisers by Year 3. Middle case. ${EST} ${src('MOD-21')}</p></div></div>`,
].join('');

/* ---------------- 7. plan: season strip ---------------- */
const SEA = [['Jan', 1.3], ['Feb', 1.1], ['Mar', 0.8], ['Apr', 0.9], ['May', 1], ['Jun', 0.6], ['Jul', 0.6], ['Aug', 1], ['Sep', 1.2], ['Oct', 0.9], ['Nov', 1], ['Dec', 1.6]];
$('season').innerHTML = `<div class="sea-h"><div><b>Kerala’s ticket season</b><span>How busy each month is; 1.0 is an average month. If the pilot starts in January, the month-6 decision lands in June, the slowest month.</span></div></div>
  <div class="sea">${SEA.map(([m, v], i) => `<div class="${i < 6 ? 'pi' : ''}${i === 5 ? ' dec' : ''}" title="${m}: ${v}"><b class="num">${v.toFixed(1)}</b><i style="height:${v / 1.6 * 72}px"></i><span>${m}</span></div>`).join('')}</div>
  <div class="sea-k"><span><i class="k1"></i>Pilot, months 1–6</span><span><i class="k2"></i>Decision month</span></div>
  <p class="cap" style="margin-top:10px">So we judge the checkpoint on season-adjusted sales. ₹15 lakh in a normal month shows up as about ₹9 lakh in June, close to the ₹7.5 lakh stop line. Sign organisers ahead of December and Onam (September), the two peaks. <span class="tag est">Assumption</span> ${src('OPS-04')}</p>`;

/* ---------------- sources ---------------- */
const pop = $('pop');
function showPop(btn) {
  const ids = btn.dataset.ids.split(',');
  pop.innerHTML = ids.map(id => { const e = EV.get(id); if (!e) return ''; let host = ''; try { host = e.url ? new URL(e.url).hostname.replace(/^www\./, '') : ''; } catch (_) {}
    return `<div style="margin-bottom:8px"><div class="t">${esc(e.claim).slice(0, 220)}</div><div>${esc(e.value || '')}</div>${e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.source_title || host)} ↗</a>` : `<span style="opacity:.7">${esc(e.source_title || 'Our model')}</span>`}${e.grade === 'E' || e.grade === 'A' ? ' <span style="opacity:.7">· estimate</span>' : ''}</div>`; }).join('');
  const r = btn.getBoundingClientRect(); pop.style.display = 'block';
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(r.left, innerWidth - pw - 8)) + 'px';
  pop.style.top = (r.bottom + ph + 12 > innerHeight ? r.top - ph - 8 : r.bottom + 8) + 'px';
}
document.addEventListener('click', e => { const b = e.target.closest('.src'); if (b) { e.stopPropagation(); showPop(b); return; } if (!e.target.closest('#pop')) pop.style.display = 'none'; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') pop.style.display = 'none'; });
addEventListener('scroll', () => { pop.style.display = 'none'; }, {passive: true});
const used = [...new Set([...document.querySelectorAll('.src')].flatMap(b => b.dataset.ids.split(',')))].sort();
$('srclist').innerHTML = used.map(id => { const e = EV.get(id); return e ? `<div><span class="id">${esc(id)}</span>${esc(e.claim).slice(0, 140)}${e.url ? ` <a href="${esc(e.url)}" target="_blank" rel="noopener">link ↗</a>` : ''}</div>` : ''; }).join('');
window.__missing = used.filter(id => !EV.has(id));

/* ---------------- nav ---------------- */
let lastCur = -2;
const secs = [...document.querySelectorAll('section.ch')], links = [...document.querySelectorAll('#steps a')];
function onScroll() {
  const y = scrollY + 120; let cur = -1; secs.forEach((s, i) => { if (s.offsetTop <= y) cur = i; });
  links.forEach((a, i) => a.classList.toggle('on', i === cur));
  if (cur >= 0 && cur !== lastCur) { const st = $('steps'), a = links[cur]; if (a.offsetLeft < st.scrollLeft || a.offsetLeft + a.offsetWidth > st.scrollLeft + st.clientWidth) st.scrollLeft = a.offsetLeft - 16; lastCur = cur; }
  $('prog').style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + '%';
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,[contenteditable]') || e.metaKey || e.ctrlKey) return;
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const y = scrollY + 130; let cur = -1; secs.forEach((s, i) => { if (s.offsetTop <= y) cur = i; });
  const n = Math.max(0, Math.min(secs.length - 1, cur + (e.key === 'ArrowRight' ? 1 : -1)));
  secs[n].scrollIntoView({behavior: 'smooth'}); e.preventDefault();
});
})();
