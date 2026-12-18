// ═══════════════════════════════════════════════════════════
// BOTTOM-UP MODEL (research2/model_v4.py → data/bottomup.json, injected as BU by build_dashboard.py)
// ═══════════════════════════════════════════════════════════
let buCity = 'kochi', buCase = 'base', buPricing = '6';
const BU_CASES = ['conservative','base','best'];
const BU_CASE_COLOR = {conservative:'#EF4444', base:'#3B82F6', best:'#94A3B8'};
const buX = (c=buCity, k=buCase, p=buPricing) => BU.cities[c].proj[k][p];
const bu$ = v => { const a=Math.abs(v), s=v<0?'−':''; if(a>=1e7) return s+'₹'+(a/1e7).toFixed(2)+' cr'; if(a>=1e5) return s+'₹'+(a/1e5).toFixed(2)+' L'; if(a>=1e3) return s+'₹'+(a/1e3).toFixed(1)+'k'; return s+'₹'+Math.round(a); };
const buN = (v,d=1) => (Math.round(v*10**d)/10**d).toLocaleString('en-IN');
const buPct = (v,d=0) => (v*100).toFixed(d)+'%';
const buTag = l => `<span class="tag ${l==='counted'?'go':l==='benchmark'?'bl':'am'}">${l==='counted'?'Counted':l==='benchmark'?'Benchmark':'Assumption'}</span>`;
function buSet(k,v){ if(k==='city')buCity=v; if(k==='case')buCase=v; if(k==='pricing')buPricing=v; render(); }
function buControls(opts={city:true,cas:true,pricing:true}){
  const pill=(k,v,l,cur)=>`<button class="pill ${v===cur?'on':''}" onclick="buSet('${k}','${v}')">${l}</button>`;
  return `<div class="controls mt2">
    ${opts.city?`<span class="sub" style="align-self:center;margin-right:4px">City</span>${['kochi','bengaluru'].map(c=>pill('city',c,BU.cities[c].name,buCity)).join('')}<span style="width:18px"></span>`:''}
    ${opts.cas?`<span class="sub" style="align-self:center;margin-right:4px">Case</span>${BU_CASES.map(c=>pill('case',c,BU.meta.case_label[c],buCase)).join('')}<span style="width:18px"></span>`:''}
    ${opts.pricing?`<span class="sub" style="align-self:center;margin-right:4px">Fee</span>${['6','5','4'].map(p=>pill('pricing',p,BU.meta.pricing[p].label,buPricing)).join('')}`:''}
  </div>`;
}
const buNote = () => buCase==='best' ? `<div class="sub mt" style="color:var(--amber)">⚠ Best case: every unmeasured input at its favourable end at once. Shown as a ceiling, not an expectation.</div>` : '';

// The calculation chain, step by step, for one city / case / fee
function buChain(c=buCity,k=buCase,p=buPricing){
  const x=buX(c,k,p), i=x.inputs, cd=BU.cities[c], P=BU.meta.params, ev=cd.ev;
  const step=(eyebrow,val,lab,tag,src,cls='')=>`<div class="kpi ${cls}" title="${src.replace(/"/g,'&quot;')}"><div class="eyebrow">${eyebrow}</div><div class="n num">${val}</div><div class="l">${lab}</div><div class="r">${tag}</div></div>`;
  return `
    <div class="grid g4 mt">
      ${step('1 · Organisers in '+cd.name, buN(i.pool,0), cd.pool.status, buTag(cd.pool.label), cd.pool.source)}
      ${step('2 · × bring own buyers', buPct(i.open_share), 'not tied to a platform\'s buyers', buTag('assumption'), 'Until interviews ask where buyers came from.')}
      ${step('3 · = Targeted in year 1', buN(i.targeted,0), `≈ ${buN(i.targeted/12,1)} approached a month`, buTag('assumption'), 'Every open organiser approached once in year 1 (ads, Instagram, referrals).')}
      ${step('4 · × convert', buPct(i.conversion), `= ${buN(i.onboarded_y1,1)} organisers onboarded`, buTag(P.conversion.label), P.conversion.basis, 'go')}
    </div>
    <div class="grid g5 mt">
      ${step('5 · Events / organiser / month', buN(i.events,1), '× month\'s seasonal factor', buTag(P.events.label), P.events.basis)}
      ${step('6 · Tickets per event', buN(i.tickets,1), `${i.capacity} seats × ${buPct(i.fill)} sold`, buTag(P.fill.label), P.fill.basis)}
      ${step('7 · Median ticket price', '₹'+i.price.toLocaleString('en-IN'), `n=${ev.price_n} priced listings (₹${ev.price_p25}–${ev.price_p75})`, buTag('counted'), 'Median of the lowest listed price per organiser, orgs_'+c+'.csv.')}
      ${step('8 · = Ticket value / organiser / month', bu$(i.gmv_org), `${buN(i.events,1)} event × ${buN(i.tickets,1)} tickets × ₹${i.price}`, '', 'Before seasonality.')}
      ${step('9 · × COFEE keeps', buPct(i.keeps,2), `= ${bu$(i.rev_org)} per organiser / month`, buTag('benchmark'), BU.meta.pricing[p].label+' minus 1.95% payment cost on the buyer\'s total (Cashfree published rate).', 'go')}
    </div>
    <div class="sub mt">Hover any box for its source. Year 1 = Σ over 12 months of (organisers selling × events × seasonal factor × tickets × price × COFEE keeps), minus drop-out of ${buPct(i.churn)} a month.</div>`;
}

// ───────────────────────────────────────────────────────────
// 6. REVENUE MODEL (bottom-up)
// ───────────────────────────────────────────────────────────
function renderRevenue(el) {
  const cd=BU.cities[buCity], x=buX(), i=x.inputs;
  el.innerHTML = `
    <div class="eyebrow mb">Section 6 of 9 — Revenue Model</div>
    <h1>Prospective Revenue, Built Bottom-Up</h1>
    <p class="lead">Organisers targeted → organisers onboarded → events they run each month → tickets per event → median ticket price → COFEE's fee. Every number below traces back to that chain.</p>
    ${buControls()}
    <div class="sc-strip">
      ${BU_CASES.map(k => { const y=buX(buCity,k,buPricing); return `<div class="sc-card ${k===buCase?'on':''}" onclick="buSet('case','${k}')" style="${k==='best'?'opacity:.75':''}">
        <div class="sc-name">${BU.meta.case_label[k]}</div>
        <div class="sc-val num">${bu$(y.y1.rev)}</div>
        <div class="sc-sub">Year-1 COFEE revenue · ${cd.name} · ${BU.meta.pricing[buPricing].label}</div>
        <div class="sc-sub" style="margin-top:4px">${buN(y.inputs.onboarded_y1,1)} organisers · ${buN(y.y1.tickets,0)} tickets · ${bu$(y.y1.gmv)} sold</div>
      </div>`; }).join('')}
    </div>
    ${buNote()}

    <div class="card mt2">
      <h3>How year-1 revenue is calculated <span class="tag bl">${cd.name} · ${BU.meta.case_label[buCase]}</span></h3>
      ${buChain()}
    </div>

    <div class="grid g2 mt2">
      <div class="card"><h3>Year 1 and Year 2 P&L (${cd.name}, ${BU.meta.case_label[buCase]})</h3><div class="ch" style="height:280px"><canvas id="ch-pnl"></canvas></div></div>
      <div class="card"><h3>Year-1 revenue by fee level</h3><div class="sub">Same organisers and tickets; only what COFEE keeps changes.</div><div class="ch" style="height:260px"><canvas id="ch-fee"></canvas></div></div>
    </div>

    <div class="card mt2">
      <h3>Year-by-Year Detail (${cd.name}, ${BU.meta.case_label[buCase]}, ${BU.meta.pricing[buPricing].label})</h3>
      <table class="tbl mt">
        <tr><th>Metric</th><th class="num">Year 1</th><th class="num">Year 2</th><th>How it is calculated</th></tr>
        <tr><td>Organisers onboarded</td><td class="num">${buN(x.y1.new,1)}</td><td class="num">${buN(x.y2.new,1)}</td><td class="sub">Y1: ${buN(i.targeted,0)} targeted × ${buPct(i.conversion)}. Y2: those who said no, re-approached at half the rate.</td></tr>
        <tr><td>Selling at year end</td><td class="num">${buN(x.active_m12,1)}</td><td class="num">${buN(x.active_m24,1)}</td><td class="sub">After ${buPct(i.churn)} a month stop for good.</td></tr>
        <tr><td>Events run on COFEE</td><td class="num">${buN(x.y1.events,0)}</td><td class="num">${buN(x.y2.events,0)}</td><td class="sub">Organisers selling × ${buN(i.events,1)} a month × seasonal factor.</td></tr>
        <tr><td>Tickets sold</td><td class="num">${buN(x.y1.tickets,0)}</td><td class="num">${buN(x.y2.tickets,0)}</td><td class="sub">Events × ${buN(i.tickets,1)} tickets.</td></tr>
        <tr><td class="bold">Ticket value (GMV)</td><td class="num bold">${bu$(x.y1.gmv)}</td><td class="num bold">${bu$(x.y2.gmv)}</td><td class="sub">Tickets × ₹${i.price} median price.</td></tr>
        <tr><td class="bold">COFEE revenue</td><td class="num bold">${bu$(x.y1.rev)}</td><td class="num bold">${bu$(x.y2.rev)}</td><td class="sub">GMV × ${buPct(i.keeps,2)}.</td></tr>
        <tr><td>Team cost (support + admin)</td><td class="num" style="color:var(--red)">−${bu$(i.ops*12)}</td><td class="num" style="color:var(--red)">−${bu$(i.ops*12)}</td><td class="sub">₹${i.ops.toLocaleString('en-IN')} a month ${buTag('assumption')}</td></tr>
        <tr><td>Acquisition cost</td><td class="num" style="color:var(--red)">−${bu$(x.y1.acq)}</td><td class="num" style="color:var(--red)">−${bu$(x.y2.acq)}</td><td class="sub">₹${i.cac.toLocaleString('en-IN')} per organiser onboarded ${buTag('benchmark')}</td></tr>
        <tr><td class="bold">Operating profit / loss</td><td class="num bold" style="color:${x.y1.pl>=0?'var(--goT)':'var(--red)'}">${bu$(x.y1.pl)}</td><td class="num bold" style="color:${x.y2.pl>=0?'var(--goT)':'var(--red)'}">${bu$(x.y2.pl)}</td><td class="sub">Cumulative after 24 months: <b>${bu$(x.cum24)}</b></td></tr>
      </table>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Unit Economics: ₹1,000 Ticket (${BU.meta.pricing[buPricing].label})</h3>
        ${(()=>{ const pr=BU.meta.pricing[buPricing]; const pay=1000*(1+pr.buyer); const pg=pay*BU.meta.pg; return `
        <div class="grid g2 mt">
          <div class="kpi"><div class="eyebrow">Buyer pays</div><div class="n num">₹${Math.round(pay)}</div><div class="l">₹1,000 + ${buPct(pr.buyer,1)} buyer fee</div></div>
          <div class="kpi"><div class="eyebrow">Organiser receives</div><div class="n num">₹${Math.round(1000*(1-pr.org))}</div><div class="l">₹1,000 − ${buPct(pr.org,1)} organiser fee</div></div>
          <div class="kpi"><div class="eyebrow">Payment cost</div><div class="n num">₹${pg.toFixed(1)}</div><div class="l">1.95% of what the buyer pays</div></div>
          <div class="kpi go"><div class="eyebrow">COFEE keeps</div><div class="n num">₹${(1000*pr.keeps).toFixed(1)}</div><div class="l">${buPct(pr.keeps,2)} of the ticket</div></div>
        </div>`; })()}
        <div class="ch mt2" style="height:200px"><canvas id="ch-waterfall"></canvas></div>
      </div>
      <div class="card">
        <h3>Organiser Economics (${cd.name}, ${BU.meta.case_label[buCase]})</h3>
        <table class="tbl mt">
          <tr><td>Tickets sold per organiser a month</td><td class="num">${bu$(i.gmv_org)}</td></tr>
          <tr><td>COFEE keeps per organiser a month</td><td class="num">${bu$(i.rev_org)}</td></tr>
          <tr><td>Cost to win one organiser</td><td class="num">${bu$(i.cac)}</td></tr>
          <tr><td>Months to earn that back</td><td class="num">${i.rev_org>0?buN(i.cac/i.rev_org,1):'never'}</td></tr>
          <tr><td>Expected life (1 ÷ drop-out)</td><td class="num">${buN(1/i.churn,0)} months</td></tr>
          <tr><td>Lifetime value ÷ cost to win</td><td class="num bold">${buN(i.rev_org/i.churn/i.cac,1)}×</td></tr>
          <tr><td class="bold">Organisers needed to break even</td><td class="num bold">${x.breakeven && x.breakeven<=i.pool?buN(x.breakeven,1):'more than exist'}</td></tr>
        </table>
        <div class="sub mt">Break-even = ₹${i.ops.toLocaleString('en-IN')} monthly cost ÷ (COFEE keeps per organiser − ${buPct(i.churn)} × cost to win one).</div>
      </div>
    </div>

    <div class="card mt2">
      <h3>Where Each Input Comes From</h3>
      <table class="tbl mt">
        <tr><th>Input</th><th class="num">Conservative</th><th class="num">Base</th><th class="num">Best (unlikely)</th><th>Label</th><th>Basis</th></tr>
        ${[['conversion','Targeted → selling on COFEE',v=>buPct(v)],['events','Events / organiser / month',v=>v],['fill','Seats sold (of 15)',v=>buPct(v)],['churn','Monthly drop-out',v=>buPct(v)],['cac','Cost to win one organiser',v=>'₹'+v.toLocaleString('en-IN')]].map(([k,l,f])=>{const q=BU.meta.params[k]; return `<tr><td class="bold">${l}</td>${BU_CASES.map(c=>`<td class="num ${c==='base'?'bold':''}">${f(q.values[c])}</td>`).join('')}<td>${buTag(q.label)}</td><td class="sub">${q.basis}</td></tr>`;}).join('')}
        <tr><td class="bold">Median ticket price</td><td class="num" colspan="3">Kochi ₹${BU.cities.kochi.ev.price_median} (n=${BU.cities.kochi.ev.price_n}) · Bengaluru ₹${BU.cities.bengaluru.ev.price_median} (n=${BU.cities.bengaluru.ev.price_n})</td><td>${buTag('counted')}</td><td class="sub">Same in every case — measured, so not varied.</td></tr>
        <tr><td class="bold">Organisers in the city</td><td class="num" colspan="3">Kochi ${BU.cities.kochi.pool.values[1]} · Bengaluru ${BU.cities.bengaluru.pool.values[1]} (ranges tested on the Break-Even tab)</td><td>${buTag(BU.cities.kochi.pool.label)}</td><td class="sub">Middle estimate in every case, so the conservative case is not every worst value stacked at once.</td></tr>
      </table>
    </div>`;

  makeChart('ch-pnl', {type:'bar', data:{labels:['Year 1','Year 2'], datasets:[
      {label:'COFEE revenue',data:[x.y1.rev,x.y2.rev],backgroundColor:'#3B82F666',borderColor:'#3B82F6',borderWidth:1.5,borderRadius:4},
      {label:'Team cost',data:[-i.ops*12,-i.ops*12],backgroundColor:'#EF444444',borderColor:'#EF4444',borderWidth:1.5,borderRadius:4},
      {label:'Acquisition',data:[-x.y1.acq,-x.y2.acq],backgroundColor:'#F59E0B44',borderColor:'#F59E0B',borderWidth:1.5,borderRadius:4},
      {label:'Profit / loss',data:[x.y1.pl,x.y2.pl],backgroundColor:'#10B98155',borderColor:'#10B981',borderWidth:1.5,borderRadius:4}]},
    options:{...chartDefaults, plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}});
  makeChart('ch-fee', {type:'bar', data:{labels:['6%','5%','4%'].map((l,j)=>BU.meta.pricing[['6','5','4'][j]].label), datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],
      data:['6','5','4'].map(p=>buX(buCity,k,p).y1.rev),backgroundColor:BU_CASE_COLOR[k]+'44',borderColor:BU_CASE_COLOR[k],borderWidth:1.5,borderRadius:4}))},
    options:{...chartDefaults, plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}});
  const pr=BU.meta.pricing[buPricing], pay=1000*(1+pr.buyer);
  makeChart('ch-waterfall', {type:'bar', data:{labels:['Organiser fee','Buyer fee','Payment cost','COFEE keeps'], datasets:[{data:[1000*pr.org,1000*pr.buyer,-pay*BU.meta.pg,1000*pr.keeps],
      backgroundColor:['#3B82F6','#3B82F6','#EF444488','#10B981'],borderRadius:4,barPercentage:.6}]},
    options:{...chartDefaults, scales:{x:{grid:{display:false},ticks:{font:{family:'Geist',size:10}}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>'₹'+v,font:{family:'Geist Mono',size:11}}}}}});
}

// ───────────────────────────────────────────────────────────
// 7. MONTHLY PROJECTION (bottom-up, both cities)
// ───────────────────────────────────────────────────────────
function renderKeralaMoM(el) {
  const cd=BU.cities[buCity], x=buX(), i=x.inputs, rows=x.rows, y1=rows.slice(0,12), y2=rows.slice(12);
  const s=cd.seas, avg=a=>a.reduce((p,q)=>p+q,0)/a.length;
  const winter=avg([s[10],s[11],s[0],s[1]]), summer=avg([s[2],s[3],s[4]]), monsoon=avg([s[5],s[6],s[7],s[8]]);
  const first=rows.find(r=>r.pl>=0);
  el.innerHTML = `
    <div class="eyebrow mb">Section 7 of 9 — Monthly Projection</div>
    <h1>${cd.name}: Month by Month, Driven by Events</h1>
    <p class="lead">Each month: organisers selling × events they run that month × ${buN(i.tickets,1)} tickets × ₹${i.price} × ${buPct(i.keeps,2)}. Events per month rise in winter and fall in the monsoon, so revenue does too.</p>
    ${buControls()}
    ${buNote()}

    <div class="grid g5 mt">
      <div class="kpi"><div class="eyebrow">Organisers targeted</div><div class="n num">${buN(i.targeted,0)}</div><div class="l">${buN(i.pool,0)} in ${cd.name} × ${buPct(i.open_share)}</div></div>
      <div class="kpi"><div class="eyebrow">Onboarded, year 1</div><div class="n num">${buN(x.y1.new,1)}</div><div class="l">× ${buPct(i.conversion)} conversion</div><div class="r">${buN(x.active_m12,1)} selling at month 12</div></div>
      <div class="kpi"><div class="eyebrow">Events on COFEE, year 1</div><div class="n num">${buN(x.y1.events,0)}</div><div class="l">of ${buN(x.y1.city_events,0)} run in ${cd.name}</div></div>
      <div class="kpi"><div class="eyebrow">Tickets, year 1</div><div class="n num">${buN(x.y1.tickets,0)}</div><div class="l">${bu$(x.y1.gmv)} at ₹${i.price}</div></div>
      <div class="kpi ${x.y1.pl>=0?'go':'rd'}"><div class="eyebrow">COFEE revenue, year 1</div><div class="n num">${bu$(x.y1.rev)}</div><div class="l">P&L ${bu$(x.y1.pl)}</div><div class="r">First profitable month: ${first?first.month+' Y'+first.year:'none in 24 months'}</div></div>
    </div>

    <div class="grid g2 mt2">
      ${[['Year 1',x.y1],['Year 2',x.y2]].map(([l,y])=>`<div class="card"><h3>${l} <span class="tag ${y.pl>=0?'go':'rd'}">${bu$(y.pl)} P&L</span></h3>
        <div class="grid g3 mt">
          <div class="kpi"><div class="eyebrow">Ticket value</div><div class="n num">${bu$(y.gmv)}</div></div>
          <div class="kpi"><div class="eyebrow">COFEE Revenue</div><div class="n num">${bu$(y.rev)}</div></div>
          <div class="kpi"><div class="eyebrow">Cost (Team+Acq.)</div><div class="n num">${bu$(y.cost)}</div></div>
        </div><div class="sub mt">${buN(y.events,0)} events · ${buN(y.tickets,0)} tickets on COFEE</div></div>`).join('')}
    </div>

    <div class="card mt2">
      <h3>Events Hosted Each Month <span class="tag am">Key Driver</span></h3>
      <div class="sub mb">Seasonal factor applied to events per organiser. Winter (Nov–Feb) ${winter.toFixed(2)} · summer (Mar–May) ${summer.toFixed(2)} · monsoon (Jun–Sep) ${monsoon.toFixed(2)}: winter months carry ${buPct(winter/monsoon-1)} more events than monsoon months. ${buTag('assumption')} built from calendar drivers (exams, monsoon, Onam, Diwali, holidays); confidence low, ±0.15–0.25 a month.</div>
      <div class="grid g2">
        <div><div class="sub">All workshop events in ${cd.name} (${buN(i.pool,0)} organisers × ${buN(i.events,1)} × factor)</div><div class="ch" style="height:220px"><canvas id="ch-k-season"></canvas></div></div>
        <div><div class="sub">Events run on COFEE (organisers selling × ${buN(i.events,1)} × factor)</div><div class="ch" style="height:220px"><canvas id="ch-k-events"></canvas></div></div>
      </div>
      ${buCity==='kochi'?`<details class="mt"><summary class="bold" style="cursor:pointer">What drives each month in Kochi</summary><table class="tbl mt"><tr><th>Month</th><th class="num">Factor</th><th>What drives it</th></tr>${MONTH_NAMES.map((m,j)=>`<tr><td class="bold">${m}</td><td class="num">${s[j].toFixed(2)}</td><td class="sub">${SEASON_WHY[m]}</td></tr>`).join('')}</table></details>`:''}
    </div>

    <div class="grid g2 mt2">
      <div class="card"><h3>Monthly Ticket Value Build-Up</h3><div class="sub mb">More organisers joining × the month's events.</div><div class="ch" style="height:260px"><canvas id="ch-k-gmv"></canvas></div></div>
      <div class="card"><h3>Monthly Revenue vs Cost</h3><div class="sub mb">Revenue follows events; costs are mostly fixed.</div><div class="ch" style="height:260px"><canvas id="ch-k-revcost"></canvas></div></div>
      <div class="card"><h3>New Organisers vs Drop-outs</h3><div class="sub mb">${buN(i.targeted/12,1)} approached a month × ${buPct(i.conversion)}; ${buPct(i.churn)} of those selling stop each month.</div><div class="ch" style="height:240px"><canvas id="ch-k-signchurn"></canvas></div></div>
      <div class="card"><h3>Organisers Selling on COFEE</h3><div class="sub mb">Break-even line: ${x.breakeven && x.breakeven<=i.pool?buN(x.breakeven,1)+' organisers':'not reachable at this case and fee'}.</div><div class="ch" style="height:240px"><canvas id="ch-k-active"></canvas></div></div>
    </div>

    <div class="card mt2">
      <h3>Full 24-Month Projection</h3>
      <div class="sub">${cd.name} · ${BU.meta.case_label[buCase]} · ${BU.meta.pricing[buPricing].label}. Green rows = profitable month.</div>
      <div style="overflow-x:auto"><table class="tbl mt" style="font-size:12.5px">
        <tr><th>Month</th><th class="num">Factor</th><th class="num">Approached</th><th class="num">New</th><th class="num">Stopped</th><th class="num">Selling</th><th class="num">Events (city)</th><th class="num">Events (COFEE)</th><th class="num">Tickets</th><th class="num">Ticket value</th><th class="num">Revenue</th><th class="num">Cost</th><th class="num">P&L</th><th class="num">Cum.</th></tr>
        ${rows.map(r=>`<tr style="${r.pl>=0?'background:var(--go3)':''}"><td class="bold">${r.month} Y${r.year}</td><td class="num">${r.season.toFixed(2)}</td><td class="num">${buN(r.targeted,1)}</td><td class="num">+${r.new.toFixed(2)}</td><td class="num">${r.lost?'−'+r.lost.toFixed(2):'—'}</td><td class="num bold">${r.active.toFixed(1)}</td><td class="num">${buN(r.city_events,0)}</td><td class="num">${r.events.toFixed(1)}</td><td class="num">${buN(r.tickets,0)}</td><td class="num">${bu$(r.gmv)}</td><td class="num">${bu$(r.rev)}</td><td class="num">${bu$(r.cost)}</td><td class="num" style="color:${r.pl>=0?'var(--goT)':'var(--red)'}">${bu$(r.pl)}</td><td class="num">${bu$(r.cum)}</td></tr>`).join('')}
        <tr style="background:var(--panel)"><td class="bold">Year 1</td><td></td><td></td><td class="num bold">${buN(x.y1.new,1)}</td><td></td><td></td><td class="num">${buN(x.y1.city_events,0)}</td><td class="num">${buN(x.y1.events,0)}</td><td class="num">${buN(x.y1.tickets,0)}</td><td class="num bold">${bu$(x.y1.gmv)}</td><td class="num bold">${bu$(x.y1.rev)}</td><td class="num">${bu$(x.y1.cost)}</td><td class="num bold">${bu$(x.y1.pl)}</td><td></td></tr>
        <tr style="background:var(--panel)"><td class="bold">Year 2</td><td></td><td></td><td class="num bold">${buN(x.y2.new,1)}</td><td></td><td></td><td class="num">${buN(x.y2.city_events,0)}</td><td class="num">${buN(x.y2.events,0)}</td><td class="num">${buN(x.y2.tickets,0)}</td><td class="num bold">${bu$(x.y2.gmv)}</td><td class="num bold">${bu$(x.y2.rev)}</td><td class="num">${bu$(x.y2.cost)}</td><td class="num bold">${bu$(x.y2.pl)}</td><td class="num">${bu$(x.cum24)}</td></tr>
      </table></div>
    </div>`;

  const lab=rows.map(r=>r.month+' Y'+r.year), lab12=MONTH_NAMES;
  const legend={display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}};
  const money={grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}};
  makeChart('ch-k-season',{type:'bar',data:{labels:lab12,datasets:[{data:y1.map(r=>r.city_events),backgroundColor:s.map(v=>v>=1.05?'#10B981':v<=0.92?'#EF444488':'#3B82F666'),borderRadius:4}]},options:{...chartDefaults}});
  makeChart('ch-k-events',{type:'bar',data:{labels:lab,datasets:[{data:rows.map(r=>r.events),backgroundColor:rows.map(r=>r.season>=1.05?'#10B981':r.season<=0.92?'#EF444488':'#3B82F666'),borderRadius:3}]},options:{...chartDefaults}});
  makeChart('ch-k-gmv',{type:'bar',data:{labels:lab,datasets:[{label:'Ticket value',data:rows.map(r=>r.gmv),backgroundColor:'#10B98166',borderColor:'#10B981',borderWidth:1,borderRadius:3}]},options:{...chartDefaults,scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:money}}});
  makeChart('ch-k-revcost',{type:'line',data:{labels:lab,datasets:[{label:'COFEE revenue',data:rows.map(r=>r.rev),borderColor:'#3B82F6',backgroundColor:'#3B82F622',fill:true,tension:.3,pointRadius:2},{label:'Cost',data:rows.map(r=>r.cost),borderColor:'#EF4444',borderDash:[5,3],tension:.3,pointRadius:0}]},options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend},scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:money}}});
  makeChart('ch-k-signchurn',{type:'bar',data:{labels:lab,datasets:[{label:'New',data:rows.map(r=>r.new),backgroundColor:'#10B98188',borderRadius:3},{label:'Stopped',data:rows.map(r=>-r.lost),backgroundColor:'#EF444488',borderRadius:3}]},options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend},scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'#E3E6EA'}}}}});
  makeChart('ch-k-active',{type:'line',data:{labels:lab,datasets:[{label:'Selling',data:rows.map(r=>r.active),borderColor:'#8B5CF6',backgroundColor:'#8B5CF622',fill:true,tension:.3,pointRadius:2},
      ...(x.breakeven && x.breakeven<=i.pool?[{label:'Break-even',data:rows.map(()=>x.breakeven),borderColor:'#EF4444',borderDash:[6,4],pointRadius:0}]:[])]},options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend},scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'#E3E6EA'},beginAtZero:true}}}});
}

// ───────────────────────────────────────────────────────────
// 8. BREAK-EVEN (bottom-up)
// ───────────────────────────────────────────────────────────
function renderBreakEven(el) {
  const cd=BU.cities[buCity], P=['6','5','4'];
  const beCell=x=>{ const b=x.breakeven, t=x.inputs.targeted; if(!b||b>x.inputs.pool) return '<span style="color:var(--red)">not reachable</span>'; return `${buN(b,1)}<div class="sub">${buPct(b/t)} of ${buN(t,0)} targeted</div>`; };
  el.innerHTML = `
    <div class="eyebrow mb">Section 8 of 9 — Break-Even Analysis</div>
    <h1>${cd.name}: Organisers Needed vs Organisers Won</h1>
    <p class="lead">Break-even organisers = ₹${BU.meta.ops.toLocaleString('en-IN')} monthly cost ÷ (COFEE keeps per organiser − the cost of replacing those who stop). Compare it with how many the projection actually wins.</p>
    ${buControls({city:true,cas:false,pricing:false})}

    <div class="card mt2">
      <h3>Break-Even Organisers by Case and Fee</h3>
      <table class="tbl mt">
        <tr><th>Fee</th>${BU_CASES.map(k=>`<th class="num">${BU.meta.case_label[k]}</th>`).join('')}</tr>
        ${P.map(p=>`<tr><td class="bold">${BU.meta.pricing[p].label}<div class="sub">COFEE keeps ${buPct(BU.meta.pricing[p].keeps,2)}</div></td>${BU_CASES.map(k=>`<td class="num">${beCell(cd.proj[k][p])}</td>`).join('')}</tr>`).join('')}
        <tr style="background:var(--panel)"><td class="bold">Selling at month 12 / 24</td>${BU_CASES.map(k=>{const x=cd.proj[k]['6'];return `<td class="num bold">${buN(x.active_m12,1)} / ${buN(x.active_m24,1)}</td>`;}).join('')}</tr>
      </table>
      <div class="sub mt">Lowering the fee does not win more organisers in this model (no data on that yet), so it only raises the number needed. The pilot can test whether a lower fee converts more.</div>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Outcome Grid: Organisers in ${cd.name} × Case</h3>
        <div class="sub mb">${cd.pool.status}. Green = cumulative profit by month 24 (fee 3% + 3%).</div>
        <table class="tbl mt">
          <tr><th>Organisers</th>${BU_CASES.map(k=>`<th>${BU.meta.case_label[k]}</th>`).join('')}</tr>
          ${[0,1,2].map(pi=>{const g=cd.grid.filter(r=>r.pool_idx===pi); return `<tr><td class="bold">${g[0].pool}</td>${g.map(r=>`<td style="background:${r.cum24>=0?'var(--go3)':'var(--redS)'}">${bu$(r.cum24)}<div class="sub">Y1 revenue ${bu$(r.y1_rev)} · ${r.first_profit?'profit from month '+r.first_profit:'no profit month'}</div></td>`).join('')}</tr>`;}).join('')}
        </table>
      </div>
      <div class="card">
        <h3>24-Month Cumulative P&L by Case (3% + 3%)</h3>
        <div class="ch" style="height:280px"><canvas id="ch-be-cum"></canvas></div>
      </div>
    </div>

    <div class="card mt2">
      <h3>What Has to Be True</h3>
      <div class="grid g2 mt">
        ${(()=>{const b=cd.proj.base['6']; return [
          ['Enough organisers convert', `Base case needs ${b.breakeven?buN(b.breakeven,0):'—'} selling; that is ${b.breakeven_conv?buPct(b.breakeven_conv):'—'} of the ${buN(b.inputs.targeted,0)} targeted, against ${buPct(b.inputs.conversion)} assumed. Test: the ₹50k ad test and pilot.`],
          ['Organisers run enough events', `Base assumes ${b.inputs.events} event a month with ${b.inputs.tickets} tickets sold; listings show about ${buN(cd.ev.events90_mean/3,1)} a month (a floor). Test: interviews and CoFee's own event data.`],
          ['The fee holds at 3% + 3%', `At 2% + 2% COFEE keeps ${buPct(BU.meta.pricing['4'].keeps,2)} and base break-even rises to ${cd.proj.base['4'].breakeven?buN(cd.proj.base['4'].breakeven,0):'—'} organisers. Test: price test in the pilot.`],
          ['Payment cost is no higher than 1.95%', 'Every 0.5 pt of payment cost removes about an eighth of what COFEE keeps at 6%. Test: CoFee Connect rate card (one email).']
        ].map(([h,t])=>`<div class="kpi"><div class="n" style="font-size:15px">${h}</div><div class="l">${t}</div></div>`).join('');})()}
      </div>
    </div>`;

  makeChart('ch-be-cum',{type:'line',data:{labels:cd.proj.base['6'].rows.map(r=>r.month+' Y'+r.year),datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],data:cd.proj[k]['6'].rows.map(r=>r.cum),borderColor:BU_CASE_COLOR[k],borderDash:k==='best'?[5,3]:[],tension:.3,pointRadius:0,borderWidth:2}))},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}});
}
