// ═══════════════════════════════════════════════════════════
// BOTTOM-UP MODEL v5 (three price bands, Kochi + Bengaluru)
// research2/model_v5.py → data/bottomup_v5.json, injected as BU
// ═══════════════════════════════════════════════════════════
let buCity='kochi', buCase='base', buPricing='6', buBand='all';
const BU_CASES=['conservative','base','best'];
const BU_BANDS=['low','mid','high'];
const BU_CASE_COLOR={conservative:'#EF4444',base:'#3B82F6',best:'#94A3B8'};
const BU_BAND_COLOR={low:'#3B82F6',mid:'#8B5CF6',high:'#F59E0B'};

const buX=(c=buCity,k=buCase,p=buPricing)=>BU.cities[c].proj[k][p];
const bu$=v=>{const a=Math.abs(v),s=v<0?'−':'';if(a>=1e7)return s+'₹'+(a/1e7).toFixed(2)+' cr';if(a>=1e5)return s+'₹'+(a/1e5).toFixed(2)+' L';if(a>=1e3)return s+'₹'+(a/1e3).toFixed(1)+'k';return s+'₹'+Math.round(a);};
const buN=(v,d=1)=>(Math.round(v*10**d)/10**d).toLocaleString('en-IN');
const buPct=(v,d=0)=>(v*100).toFixed(d)+'%';
const buTag=l=>`<span class="tag ${l==='counted'?'go':l==='benchmark'?'bl':'am'}">${l==='counted'?'Counted':l==='benchmark'?'Benchmark':'Assumption'}</span>`;
const buSrc=(label,basis)=>`<span class="tag ${label==='counted'?'go':label==='benchmark'?'bl':'am'}" title="${(basis||'').replace(/"/g,'&quot;')}" style="cursor:help">${label==='counted'?'Counted':label==='benchmark'?'Benchmark':'Assumption'}</span>`;

function buSet(k,v){if(k==='city')buCity=v;if(k==='case')buCase=v;if(k==='pricing')buPricing=v;if(k==='band')buBand=v;render();}
function buControls(opts={city:true,cas:true,pricing:true,band:false}){
  const pill=(k,v,l,cur)=>`<button class="pill ${v===cur?'on':''}" onclick="buSet('${k}','${v}')">${l}</button>`;
  return `<div class="controls mt2">
    ${opts.city?`<span class="sub" style="align-self:center;margin-right:4px">City</span>${['kochi','bengaluru'].map(c=>pill('city',c,BU.cities[c].name,buCity)).join('')}<span style="width:18px"></span>`:''}
    ${opts.cas?`<span class="sub" style="align-self:center;margin-right:4px">Case</span>${BU_CASES.map(c=>pill('case',c,BU.meta.case_label[c],buCase)).join('')}<span style="width:18px"></span>`:''}
    ${opts.pricing?`<span class="sub" style="align-self:center;margin-right:4px">Fee</span>${['6','5','4'].map(p=>pill('pricing',p,BU.meta.pricing[p].label,buPricing)).join('')}`:''}
    ${opts.band?`<span style="width:18px"></span><span class="sub" style="align-self:center;margin-right:4px">Band</span>${[['all','All'],...BU_BANDS.map(b=>[b,BU.meta.band_label[b]])].map(([v,l])=>pill('band',v,l,buBand)).join('')}`:''}
  </div>`;
}
const buNote=()=>buCase==='best'?`<div class="sub mt" style="color:var(--amber)">⚠ Best case (unlikely): every unmeasured input at its favourable end at once. Shown as a ceiling, not an expectation.</div>`:'';

// ───────────────────────────────────────────────────────────
// 1. MARKET OVERVIEW
// ───────────────────────────────────────────────────────────
function renderOverview(el){
  const pz=buPricing;
  const kB=buX('kochi','base',pz), bB=buX('bengaluru','base',pz);
  const kk=BU.cities.kochi, bb=BU.cities.bengaluru;
  const snap=BU.snapshot;

  el.innerHTML=`
    <div class="eyebrow mb">Section 1 of 8 — Market Overview</div>
    <h1>COFEE Events: Kochi + Bengaluru, Three Price Bands</h1>
    <p class="lead">Paid events across three price bands — Low (under ₹500), Mid (₹500–₹1,499), High (₹1,500+) — built bottom-up from ${snap?snap.total_priced:'~240'} priced Ernakulam listings.</p>
    ${buControls({city:false,cas:false,pricing:true,band:false})}

    <div class="grid g2 mt2">
      ${['kochi','bengaluru'].map(c=>{
        const cd=BU.cities[c], x=cd.proj.base[pz];
        return `<div class="card">
          <h3>${cd.name} <span class="tag bl">Year 1, Base, ${BU.meta.pricing[pz].label}</span></h3>
          <div class="grid g3 mt">
            <div class="kpi"><div class="eyebrow">Organisers (est.)</div><div class="n num">${cd.pool.values[1]}</div><div class="l">${cd.pool.status}</div><div class="r">${buSrc(cd.pool.label, cd.pool.source)}</div></div>
            <div class="kpi"><div class="eyebrow">Events / month (city)</div><div class="n num">${buN(x.y1.city_events/12,0)}</div><div class="l">All events, avg month</div></div>
            <div class="kpi"><div class="eyebrow">Ticket value / year</div><div class="n num">${bu$(x.y1.gmv)}</div><div class="l">Through COFEE, Y1</div></div>
          </div>
          <div class="grid g3 mt">
            <div class="kpi ${x.y1.pl>=0?'go':'rd'}"><div class="eyebrow">Y1 COFEE revenue</div><div class="n num">${bu$(x.y1.rev)}</div></div>
            <div class="kpi"><div class="eyebrow">Y1 cost</div><div class="n num">${bu$(x.y1.cost)}</div><div class="l">Ops ₹${BU.meta.ops.toLocaleString('en-IN')}/mo + Mkt ₹${BU.meta.mkt.toLocaleString('en-IN')}/mo + acq</div></div>
            <div class="kpi ${x.y1.pl>=0?'go':'rd'}"><div class="eyebrow">Y1 P&L</div><div class="n num">${bu$(x.y1.pl)}</div></div>
          </div>
          <div class="sub mt">Conversion needed to break even: ${x.breakeven_conv?buPct(x.breakeven_conv)+' of '+buN(x.total_targeted,0)+' targeted':'not reachable'} · assumed: see case toggles</div>
        </div>`;
      }).join('')}
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Kochi: Ticket Value by Price Band</h3>
        <div class="sub mb">Year-1 GMV split by Low / Mid / High (base, ${BU.meta.pricing[pz].label})</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-donut-k"></canvas></div>
      </div>
      <div class="card">
        <h3>Bengaluru: Ticket Value by Price Band</h3>
        <div class="sub mb">Year-1 GMV split by Low / Mid / High (base, ${BU.meta.pricing[pz].label})</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-donut-b"></canvas></div>
      </div>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Funnel: All Ticket Value → Open to COFEE → Through COFEE (Year 1)</h3>
        <div class="sub mb">Per city, base case</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-funnel"></canvas></div>
      </div>
      <div class="card">
        <h3>Year-1 Revenue by Case</h3>
        <div class="sub mb">Dashed line = year-1 cost. Best case is a ceiling, not an expectation.</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-cases"></canvas></div>
      </div>
    </div>

    <div class="card mt2" style="border:2px solid var(--red);background:var(--redS)">
      <h3 style="color:var(--red)">⚠ Key Finding: Conversion Decides It</h3>
      <div class="grid g2 mt">
        ${['kochi','bengaluru'].map(c=>{
          const x=BU.cities[c].proj.base['6'];
          return `<div class="kpi rd">
            <div class="eyebrow">${BU.cities[c].name}</div>
            <div class="n" style="font-size:15px">Needs ${x.breakeven?buN(x.breakeven,0):'—'} orgs selling to break even</div>
            <div class="l">That is ${x.breakeven_conv?buPct(x.breakeven_conv):'—'} of ${buN(x.total_targeted,0)} targeted. Conversion is assumed, not measured. The pilot measures it.</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <div class="card mt2" style="border:1.5px dashed var(--line);background:#fafbfc">
      <h3>What Would Have to Be True</h3>
      <div class="grid g2 mt">
        ${['kochi','bengaluru'].map(c=>{
          const cd=BU.cities[c], x=cd.proj.base['6'];
          const whbt=x.what_has_to_be_true;
          return `<div>
            <h3>${cd.name}</h3>
            <table class="tbl mt">
              <tr><th>Band</th><th class="num">Needed selling</th><th class="num">Band pool</th><th class="num">% of pool</th></tr>
              ${BU_BANDS.map(b=>`<tr><td style="border-left:3px solid ${BU_BAND_COLOR[b]};padding-left:10px">${BU.meta.band_label[b]}</td><td class="num">${buN(whbt[b].needed_active,1)}</td><td class="num">${whbt[b].pool}</td><td class="num">${whbt[b].pct_of_pool!=null?whbt[b].pct_of_pool+'%':'—'}</td></tr>`).join('')}
            </table>
          </div>`;
        }).join('')}
      </div>
      <div class="sub mt">These are the minimum active organisers per band at which the base case covers monthly costs. If the other bands are at their base values, each band must reach this level alone only if the others fail.</div>
    </div>

    <div class="card mt2">
      <h3>Bottom Line</h3>
      <div class="sub mt">With three bands, a lower Kochi median price (₹${snap?snap.median_all:'899'}) and wider event-type scope, revenue <i>can</i> rise — but only through more organisers and more tickets per event. Those two inputs, and conversion, remain assumptions until R1, R2 and the pilot measure them. This dashboard makes that visible.</div>
    </div>
  `;

  // Donut charts per city
  ['kochi','bengaluru'].forEach((c,ci)=>{
    const x=BU.cities[c].proj.base[pz];
    makeChart('ch-ov-donut-'+(ci?'b':'k'),{type:'doughnut',
      data:{labels:BU_BANDS.map(b=>BU.meta.band_label[b]),
        datasets:[{data:BU_BANDS.map(b=>x.bands[b].y1.gmv),backgroundColor:BU_BANDS.map(b=>BU_BAND_COLOR[b]),borderWidth:2,borderColor:'#fff'}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:'55%',
        plugins:{legend:{display:true,position:'right',labels:{font:{family:'Geist',size:11},padding:8,usePointStyle:true,pointStyleWidth:8}},
          tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:ctx=>BU.meta.band_label[BU_BANDS[ctx.dataIndex]]+': '+bu$(ctx.raw)}}}}
    });
  });

  // Funnel
  const funnelData=[];
  ['kochi','bengaluru'].forEach(c=>{
    const cd=BU.cities[c], x=cd.proj.base[pz];
    const allGmv=BU_BANDS.reduce((s,b)=>s+x.bands[b].inputs.pool*x.bands[b].inputs.gmv_org*12,0);
    const openGmv=BU_BANDS.reduce((s,b)=>s+x.bands[b].inputs.targeted*x.bands[b].inputs.gmv_org*12/x.bands[b].inputs.open_share*x.bands[b].inputs.open_share,0);
    funnelData.push({city:cd.name,all:allGmv/1e5,open:openGmv/1e5,cofee:x.y1.gmv/1e5});
  });
  makeChart('ch-ov-funnel',{type:'bar',
    data:{labels:funnelData.map(d=>d.city),
      datasets:[
        {label:'All ticket value',data:funnelData.map(d=>d.all),backgroundColor:'#3B82F644',borderColor:'#3B82F6',borderWidth:1.5,borderRadius:4},
        {label:'Open to COFEE',data:funnelData.map(d=>d.open),backgroundColor:'#8B5CF644',borderColor:'#8B5CF6',borderWidth:1.5,borderRadius:4},
        {label:'Through COFEE Y1',data:funnelData.map(d=>d.cofee),backgroundColor:'#10B98166',borderColor:'#10B981',borderWidth:2,borderRadius:4}
      ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': ₹'+c.raw.toFixed(1)+' L'}}},
      scales:{x:{grid:{display:false}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>'₹'+v+' L',font:{family:'Geist Mono',size:11}}}}}
  });

  // Cases
  makeChart('ch-ov-cases',{type:'bar',
    data:{labels:['Kochi','Bengaluru'],
      datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],
        data:['kochi','bengaluru'].map(c=>BU.cities[c].proj[k][pz].y1.rev),
        backgroundColor:BU_CASE_COLOR[k]+'33',borderColor:BU_CASE_COLOR[k],borderWidth:2,borderRadius:6,barPercentage:.75}))
        .concat([{type:'line',label:'Y1 cost (base)',data:['kochi','bengaluru'].map(c=>BU.cities[c].proj.base[pz].y1.cost),borderColor:'#0D1117',borderDash:[6,4],pointRadius:5,fill:false}])},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:11},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 2. CITY ANALYSIS
// ───────────────────────────────────────────────────────────
function renderCities(el){
  const snap=BU.snapshot;
  el.innerHTML=`
    <div class="eyebrow mb">Section 2 of 8 — City Analysis</div>
    <h1>Kochi + Bengaluru Deep Dive</h1>
    <p class="lead">Two cities only. Kochi is the measurement pilot; Bengaluru is where revenue scales.</p>
    ${buControls({city:false,cas:false,pricing:true,band:false})}

    ${['kochi','bengaluru'].map(c=>{
      const cd=BU.cities[c], x=cd.proj.base[buPricing], ev=cd.ev;
      const isK=c==='kochi';
      return `<div class="card mt2" style="border-left:4px solid ${isK?'#10B981':'#3B82F6'}">
        <h2>${isK?'🟢':'🔵'} ${cd.name} ${isK?'— Pilot City':'— Scale City'}</h2>
        <div class="grid g4 mt">
          <div class="kpi"><div class="eyebrow">Organisers (est.)</div><div class="n num">${cd.pool.values[1]}</div><div class="l">Range: ${cd.pool.values[0]}–${cd.pool.values[2]}</div><div class="r">${buSrc(cd.pool.label, cd.pool.source)}</div></div>
          <div class="kpi"><div class="eyebrow">Median ticket (orgs CSV)</div><div class="n num">₹${ev.price_median}</div><div class="l">n=${ev.price_n} priced listings</div><div class="r">${buTag('counted')}</div></div>
          <div class="kpi"><div class="eyebrow">Y1 revenue (base)</div><div class="n num">${bu$(x.y1.rev)}</div><div class="l">P&L ${bu$(x.y1.pl)}</div></div>
          <div class="kpi"><div class="eyebrow">Break-even orgs</div><div class="n num">${x.breakeven?buN(x.breakeven,0):'—'}</div><div class="l">${x.breakeven_conv?buPct(x.breakeven_conv)+' of '+buN(x.total_targeted,0)+' targeted':'not reachable'}</div></div>
        </div>

        <h3 class="mt2">Band Breakdown</h3>
        <table class="tbl mt">
          <tr><th>Band</th><th class="num">Pool</th><th class="num">Median ₹</th><th class="num">Listings</th><th class="num">Open share</th><th class="num">Targeted</th><th class="num">Capacity</th><th class="num">Y1 GMV</th><th class="num">Y1 Rev</th></tr>
          ${BU_BANDS.map(b=>{
            const bx=x.bands[b], bi=bx.inputs;
            const sn=snap&&snap.bands[b];
            return `<tr><td style="border-left:3px solid ${BU_BAND_COLOR[b]};padding-left:10px"><b>${BU.meta.band_label[b]}</b></td>
              <td class="num">${bi.pool}</td>
              <td class="num">₹${bi.price}</td>
              <td class="num">${sn?sn.n:'—'}</td>
              <td class="num">${buPct(bi.open_share)}</td>
              <td class="num">${buN(bi.targeted,1)}</td>
              <td class="num">${bi.capacity}</td>
              <td class="num">${bu$(bx.y1.gmv)}</td>
              <td class="num">${bu$(bx.y1.rev)}</td></tr>`;
          }).join('')}
          <tr style="background:var(--panel)"><td class="bold">City total</td><td class="num bold">${cd.pool.values[1]}</td><td></td><td class="num">${snap?snap.total_priced:'—'}</td><td></td><td class="num bold">${buN(x.total_targeted,0)}</td><td></td><td class="num bold">${bu$(x.y1.gmv)}</td><td class="num bold">${bu$(x.y1.rev)}</td></tr>
        </table>
        <div class="sub mt">Band share: ${buSrc(cd.band_share_label, cd.band_share_source)}. ${c==='bengaluru'?'⚠ Bengaluru uses Kochi band shares — not yet measured (R5).':''}</div>
      </div>`;
    }).join('')}

    <div class="card mt2" style="background:var(--panel)">
      <h3>Kochi vs Bengaluru Head-to-Head</h3>
      <table class="tbl mt">
        <tr><th>Dimension</th><th>Kochi</th><th>Bengaluru</th><th>Implication</th></tr>
        ${(()=>{
          const K=BU.cities.kochi, B=BU.cities.bengaluru, kx=K.proj.base['6'], bx=B.proj.base['6'];
          return [
            ['Pool (all events)',K.pool.values[1]+' ('+K.pool.values[0]+'–'+K.pool.values[2]+')',B.pool.values[1]+' ('+B.pool.values[0]+'–'+B.pool.values[2]+')','Neither counted yet. R1 replaces.'],
            ['Targeted Y1',buN(kx.total_targeted,0),buN(bx.total_targeted,0),'Open organisers approached.'],
            ['Median ticket (orgs CSV)','₹'+K.ev.price_median+' (n='+K.ev.price_n+')','₹'+B.ev.price_median+' (n='+B.ev.price_n+')','From priced workshop listings.'],
            ['Y1 revenue (base 6%)','<b>'+bu$(kx.y1.rev)+'</b>','<b>'+bu$(bx.y1.rev)+'</b>','Revenue is 2× for 2× the pool.'],
            ['Break-even orgs',kx.breakeven?buN(kx.breakeven,0):'—',bx.breakeven?buN(bx.breakeven,0):'—','Same per-org economics; Bengaluru needs same absolute count.'],
            ['Data quality','<span class="tag rd">Low</span> — snapshot only','<span class="tag am">Medium</span> — workshop sample only','Kochi: snapshot covers all events. Bengaluru: workshops only, R5 pending.'],
          ].map(([d,k,b,i])=>`<tr><td class="bold">${d}</td><td class="num">${k}</td><td class="num">${b}</td><td class="sub">${i}</td></tr>`).join('');
        })()}
      </table>
    </div>

    <div class="card mt2" style="border:2px solid var(--go);background:var(--go3)">
      <h3 style="color:var(--goT)">Pilot Verdict</h3>
      <div class="sub mt"><b>Kochi measures, Bengaluru scales.</b> Kochi's pool is small enough to count by hand. Run 10–15 organisers on COFEE to measure conversion, tickets per event, and churn. Move to Bengaluru only if Kochi converts at least ${buPct(BU.cities.bengaluru.proj.base['6'].breakeven_conv||0)} of organisers approached (what Bengaluru needs to break even).</div>
    </div>
  `;
}

// ───────────────────────────────────────────────────────────
// 3. CATEGORY ANALYSIS
// ───────────────────────────────────────────────────────────
function renderCategories(el){
  const snap=BU.snapshot;
  const bandCats=snap?{
    low:{cats:snap.bands.low.top_categories, mostly:'Sports/fitness, standup comedy, small parties', cofee:'Needs research — many sell via Instagram/UPI', share_bms_dist:snap.bands.low.bms_dist_pct+'%'},
    mid:{cats:snap.bands.mid.top_categories, mostly:'Arts & crafts workshops, theatre, culture', cofee:'Open — many workshop organisers use own site or DM', share_bms_dist:snap.bands.mid.bms_dist_pct+'%'},
    high:{cats:snap.bands.high.top_categories, mostly:'NYE, parties, concerts', cofee:'Locked — BMS/District core offering', share_bms_dist:snap.bands.high.bms_dist_pct+'%'},
  }:{
    low:{cats:['Sports','Comedy','Fitness'], mostly:'Sports/fitness, standup, parties', cofee:'Needs research', share_bms_dist:'~98%'},
    mid:{cats:['Arts','Theatre','Culture'], mostly:'Arts & crafts, theatre, culture', cofee:'Open', share_bms_dist:'~99%'},
    high:{cats:['NYE','Concerts','Parties'], mostly:'NYE, concerts, parties', cofee:'Locked to platform', share_bms_dist:'~88%'},
  };

  el.innerHTML=`
    <div class="eyebrow mb">Section 3 of 8 — Category Analysis</div>
    <h1>Categories by Price Band</h1>
    <p class="lead">What types of events fall in each band, and whether COFEE can serve them.</p>

    <div class="card mt2">
      <h3>Kochi Listings by Band and Category</h3>
      <div class="sub mb">From events_snapshot.csv, ${snap?snap.total_priced:'~240'} priced Ernakulam listings (${snap?snap.captured_on.split('T')[0]:'11 Dec 2026'}). ${buTag('counted')}</div>
      <table class="tbl mt">
        <tr><th>Band</th><th class="num">Listings</th><th class="num">Median ₹</th><th class="num">BMS+District</th><th>Top categories</th><th>Open to COFEE?</th></tr>
        ${BU_BANDS.map(b=>{
          const sn=snap?snap.bands[b]:null;
          const bc=bandCats[b];
          return `<tr>
            <td style="border-left:3px solid ${BU_BAND_COLOR[b]};padding-left:10px"><b>${BU.meta.band_label[b]}</b><div class="sub">${BU.meta.band_range[b]}</div></td>
            <td class="num">${sn?sn.n:'—'}</td>
            <td class="num">₹${sn?sn.median:'—'}</td>
            <td class="num">${bc.share_bms_dist}</td>
            <td class="sub">${bc.mostly}</td>
            <td>${bc.cofee}</td>
          </tr>`;
        }).join('')}
      </table>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Listings by Band (Kochi)</h3>
        <div class="ch" style="height:260px"><canvas id="ch-cat-bar"></canvas></div>
      </div>
      <div class="card">
        <h3>Platform Share Within Each Band</h3>
        <div class="sub mb">BMS + District dominate every band. The ₹1,500+ band has the highest non-platform share (12%) but mostly NYE/concerts.</div>
        <div class="ch" style="height:260px"><canvas id="ch-cat-plat"></canvas></div>
      </div>
    </div>

    <div class="card mt2">
      <h3>Revenue per Event by Band (Base Case)</h3>
      <div class="sub mb">Why one ₹2,500 concert can outweigh ten ₹400 classes — but high-band events are hardest to win.</div>
      <div class="grid g3 mt">
        ${BU_BANDS.map(b=>{
          const bi=buX('kochi','base',buPricing).bands[b].inputs;
          const revPerEvent=bi.tickets*bi.price*bi.keeps;
          return `<div class="kpi" style="border-left:3px solid ${BU_BAND_COLOR[b]}">
            <div class="eyebrow">${BU.meta.band_label[b]}</div>
            <div class="n num">${bu$(revPerEvent)}</div>
            <div class="l">${buN(bi.tickets,0)} tickets × ₹${bi.price} × ${buPct(bi.keeps,2)}</div>
            <div class="r">COFEE revenue per event</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <div class="card mt2">
      <h3>Category-Level Detail</h3>
      <table class="tbl mt">
        <tr><th>Category</th><th>Band</th><th class="num">Kochi listings</th><th>Can COFEE serve it?</th><th>Why</th></tr>
        <tr><td class="bold">Standup comedy</td><td><span style="color:${BU_BAND_COLOR.low}">●</span> Low</td><td class="num">5</td><td><span class="tag am">Needs research</span></td><td class="sub">Comedians sell via Instagram. COFEE adds check-in and analytics but no audience.</td></tr>
        <tr><td class="bold">Sports/fitness</td><td><span style="color:${BU_BAND_COLOR.low}">●</span> Low</td><td class="num">13</td><td><span class="tag am">Needs research</span></td><td class="sub">5k runs, yoga — many free or donation-based. Paid ones use BMS/own site.</td></tr>
        <tr><td class="bold">Arts & crafts workshops</td><td><span style="color:${BU_BAND_COLOR.mid}">●</span> Mid</td><td class="num">71</td><td><span class="tag go">Open</span></td><td class="sub">Largest category. Many run via Instagram DM + UPI. COFEE's core target.</td></tr>
        <tr><td class="bold">Theatre & culture</td><td><span style="color:${BU_BAND_COLOR.mid}">●</span> Mid</td><td class="num">20</td><td><span class="tag">Locked to platform</span></td><td class="sub">Mostly on BMS Plays vertical. Venue-driven ticketing.</td></tr>
        <tr><td class="bold">Festivals & expos</td><td><span style="color:${BU_BAND_COLOR.mid}">●</span> Mid</td><td class="num">7</td><td><span class="tag">Locked to platform</span></td><td class="sub">Large-scale, need BMS/District reach for discovery.</td></tr>
        <tr><td class="bold">NYE parties</td><td><span style="color:${BU_BAND_COLOR.high}">●</span> High</td><td class="num">22</td><td><span class="tag rd">Locked to platform</span></td><td class="sub">December-heavy (snapshot bias). Hotels and resorts use BMS for guaranteed volume.</td></tr>
        <tr><td class="bold">Concerts</td><td><span style="color:${BU_BAND_COLOR.high}">●</span> High</td><td class="num">3</td><td><span class="tag rd">Locked to platform</span></td><td class="sub">Promoters need BMS distribution. COFEE has no audience to offer.</td></tr>
      </table>
      <div class="sub mt">⚠ Snapshot is December-heavy (NYE inflates the High band). R4 (weekly snapshots over 4+ weeks) corrects this.</div>
    </div>
  `;

  if(snap){
    makeChart('ch-cat-bar',{type:'bar',
      data:{labels:BU_BANDS.map(b=>BU.meta.band_label[b]),
        datasets:[{data:BU_BANDS.map(b=>snap.bands[b].n),backgroundColor:BU_BANDS.map(b=>BU_BAND_COLOR[b]+'88'),borderColor:BU_BANDS.map(b=>BU_BAND_COLOR[b]),borderWidth:2,borderRadius:6,barPercentage:.55}]},
      options:{...chartDefaults,scales:{x:{grid:{display:false}},y:{grid:{color:'#E3E6EA'},ticks:{font:{family:'Geist Mono',size:11}}}}}
    });
    makeChart('ch-cat-plat',{type:'bar',
      data:{labels:BU_BANDS.map(b=>BU.meta.band_label[b]),
        datasets:[
          {label:'BMS + District',data:BU_BANDS.map(b=>snap.bands[b].bms_dist_pct),backgroundColor:'#EF444466',borderColor:'#EF4444',borderWidth:1.5,borderRadius:4},
          {label:'Other / off-platform',data:BU_BANDS.map(b=>100-snap.bands[b].bms_dist_pct),backgroundColor:'#10B98166',borderColor:'#10B981',borderWidth:1.5,borderRadius:4}
        ]},
      options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}}},
        scales:{x:{grid:{display:false}},y:{max:100,grid:{color:'#E3E6EA'},ticks:{callback:v=>v+'%',font:{family:'Geist Mono',size:11}}}}}
    });
  }
}

// ───────────────────────────────────────────────────────────
// 4. COMPETITIVE LANDSCAPE
// ───────────────────────────────────────────────────────────
function renderCompete(el){
  const snap=BU.snapshot;
  el.innerHTML=`
    <div class="eyebrow mb">Section 4 of 8 — Competitive Landscape</div>
    <h1>Market Share First, Then Fees</h1>
    <p class="lead">BookMyShow and District carry most Kochi events. Low-fee tools serve a narrow niche. COFEE must compete on features, not just price.</p>

    <div class="card mt2">
      <h3>Share of Kochi Listings by Platform</h3>
      <div class="sub mb">${snap?snap.total_ern:'~316'} Ernakulam listings (${snap?snap.captured_on.split('T')[0]:'11 Dec 2026'}). ${buTag('counted')}</div>
      <div class="grid g2">
        <div class="ch" style="height:280px"><canvas id="ch-comp-share"></canvas></div>
        <div>
          <table class="tbl">
            <tr><th>Platform</th><th class="num">Listings</th><th class="num">Share</th></tr>
            <tr><td class="bold">BookMyShow</td><td class="num">156</td><td class="num">~49%</td></tr>
            <tr><td class="bold">District</td><td class="num">98</td><td class="num">~31%</td></tr>
            <tr><td class="bold">AllEvents (no ticket link)</td><td class="num">45</td><td class="num">~14%</td></tr>
            <tr><td class="bold">AllEvents (linked to BMS)</td><td class="num">27</td><td class="num">~9%</td></tr>
            <tr><td>Other</td><td class="num">~10</td><td class="num">~3%</td></tr>
          </table>
          <div class="sub mt">BMS + District: ~80% of all listings. AllEvents "no ticket link" rows (45) represent events sold via Instagram, WhatsApp or direct UPI — COFEE's potential market.</div>
        </div>
      </div>
    </div>

    <div class="card mt2">
      <h3>Platform Share Within Each Price Band</h3>
      <div class="ch" style="height:280px"><canvas id="ch-comp-band-plat"></canvas></div>
      <div class="sub mt">The High band (₹1,500+) has the most non-platform listings (12%), but those are mostly NYE events listed on AllEvents without a ticket link. The Mid band — COFEE's core target — is 99% BMS+District on paper, but this only counts platform-listed events. Instagram/DM organisers are invisible.</div>
    </div>

    <div class="card mt2">
      <h3>Fee Comparison (₹1,000 Ticket)</h3>
      <div class="ch" style="height:280px"><canvas id="ch-comp-fee"></canvas></div>
    </div>

    <div class="card mt2">
      <h3>Competitor Detail</h3>
      <table class="tbl mt">
        <tr><th>Platform</th><th>Tier</th><th>Organiser Fee</th><th>Buyer Fee</th><th class="num">Fee Label</th><th>Positioning</th></tr>
        <tr style="background:var(--go3)"><td class="bold" style="color:var(--goT)">☕ COFEE Events</td><td>Tool</td><td>3% of ticket</td><td>3% added on top</td><td>${buTag('assumption')}</td><td>Ticketing tool — no marketplace</td></tr>
        <tr><td class="bold">BookMyShow</td><td>Marketplace</td><td>Not published (est. ~10%+)</td><td>Convenience fee (varies)</td><td><span class="tag">unknown</span></td><td>Largest discovery platform</td></tr>
        <tr><td class="bold">District (Zomato)</td><td>Marketplace</td><td>Not published (per contract)</td><td>Convenience fee (varies)</td><td><span class="tag">unknown</span></td><td>Zomato cross-sell, workshops focus</td></tr>
        <tr><td class="bold">KonfHub Lite</td><td>Tool</td><td>2–2.5% + GST</td><td>Can pass to buyer</td><td><span class="tag go">published</span></td><td>Tech events, UPI-only</td></tr>
        <tr><td class="bold">Townscript</td><td>Tool (dead)</td><td>1.99% + ₹10 + 1.99% PG</td><td>~2%</td><td><span class="tag am">reported</span></td><td>Shut down — orphaned organisers</td></tr>
        <tr><td class="bold">Razorpay Pages</td><td>Payment</td><td>2% + GST</td><td>None</td><td><span class="tag go">published</span></td><td>Payment link, no ticketing</td></tr>
        <tr><td class="bold">Cashfree Pages</td><td>Payment</td><td>0% (promo until Mar 2027)</td><td>None</td><td><span class="tag go">published</span></td><td>Payment link, promo pricing</td></tr>
        <tr><td class="bold">DIY: UPI + Form</td><td>Free</td><td>0%</td><td>None</td><td><span class="tag go">published</span></td><td>Most common method in Kerala</td></tr>
      </table>
      <div class="sub mt">R6 (organiser fee collection) is outstanding. Without it, the undercut vs BMS/District cannot be quantified — write "not yet known".</div>
    </div>

    <div class="card mt2" style="border:2px solid var(--amber);background:var(--amberS)">
      <h3 style="color:var(--amber)">⚠ The Undercut Is Unquantified</h3>
      <div class="sub mt">COFEE's pitch is "2% vs competitors' 5–7%". But <b>neither BMS nor District publishes their organiser commission</b>. District's terms say the rate is set per contract. We cannot show how big the undercut is until R6 collects quoted or published fees. The dashboard marks this as "not yet known".</div>
    </div>

    <div class="card mt2" style="border:2px solid var(--amber);background:var(--amberS)">
      <h3 style="color:var(--amber)">⚠ The Real Competition Is Free</h3>
      <div class="sub mt">The biggest competitor isn't another ticketing platform — it's <b>WhatsApp + UPI (free)</b> and <b>Razorpay Pages (2%+GST)</b>. Most Kerala workshop organisers have never paid a ticketing fee. COFEE's 6% must be justified by features (auto-registration, QR check-in, analytics, repeat-buyer CRM) that save the organiser real time or money.</div>
    </div>
  `;

  // Platform share pie
  makeChart('ch-comp-share',{type:'doughnut',
    data:{labels:['BookMyShow','District','AllEvents (no link)','AllEvents (BMS link)','Other'],
      datasets:[{data:[156,98,45,27,10],backgroundColor:['#3B82F6','#8B5CF6','#F59E0B','#F59E0B44','#9CA3AF'],borderWidth:2,borderColor:'#fff'}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'50%',
      plugins:{legend:{display:true,position:'right',labels:{font:{family:'Geist',size:11},padding:8,usePointStyle:true,pointStyleWidth:8}},
        tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:ctx=>ctx.label+': '+ctx.raw+' listings'}}}}
  });

  // Band platform share
  if(snap){
    makeChart('ch-comp-band-plat',{type:'bar',
      data:{labels:BU_BANDS.map(b=>BU.meta.band_label[b]),
        datasets:[
          {label:'BMS+District',data:BU_BANDS.map(b=>snap.bands[b].bms_dist_pct),backgroundColor:'#EF444466',borderColor:'#EF4444',borderWidth:1.5,borderRadius:4},
          {label:'Other',data:BU_BANDS.map(b=>100-snap.bands[b].bms_dist_pct),backgroundColor:'#10B98166',borderColor:'#10B981',borderWidth:1.5,borderRadius:4}
        ]},
      options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}}},
        scales:{x:{grid:{display:false}},y:{max:100,grid:{color:'#E3E6EA'},ticks:{callback:v=>v+'%',font:{family:'Geist Mono',size:11}}}}}
    });
  }

  // Fee comparison
  const compNames=['COFEE 6%','BMS (est.)','District (est.)','KonfHub Lite','Townscript','Razorpay Pages','Cashfree (promo)','DIY UPI'];
  const compTakes=[60,120,100,30,50,23.6,0,0];
  const compColors=['#10B981','#8B5CF6','#8B5CF6','#3B82F6','#3B82F6','#EF4444','#EF4444','#9CA3AF'];
  makeChart('ch-comp-fee',{type:'bar',
    data:{labels:compNames,datasets:[{data:compTakes,backgroundColor:compColors.map(c=>c+'55'),borderColor:compColors,borderWidth:2,borderRadius:6,barPercentage:.65}]},
    options:{...chartDefaults,scales:{x:{grid:{display:false},ticks:{font:{family:'Geist',size:10},maxRotation:45}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>'₹'+v,font:{family:'Geist Mono',size:11}}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 5. REVENUE MODEL
// ───────────────────────────────────────────────────────────
function renderRevenue(el){
  const cd=BU.cities[buCity], x=buX(), snap=BU.snapshot;
  el.innerHTML=`
    <div class="eyebrow mb">Section 5 of 8 — Revenue Model</div>
    <h1>Revenue, Built Bottom-Up by Band</h1>
    <p class="lead">Three bands project independently. The city total = Low + Mid + High. Every number traces to the chain below.</p>
    ${buControls({city:true,cas:true,pricing:true,band:false})}

    <div class="sc-strip">
      ${BU_CASES.map(k=>{const y=BU.cities[buCity].proj[k][buPricing]; return `<div class="sc-card ${k===buCase?'on':''}" onclick="buSet('case','${k}')" style="${k==='best'?'opacity:.75':''}">
        <div class="sc-name">${BU.meta.case_label[k]}</div>
        <div class="sc-val num">${bu$(y.y1.rev)}</div>
        <div class="sc-sub">Year-1 COFEE revenue · ${cd.name} · ${BU.meta.pricing[buPricing].label}</div>
      </div>`;}).join('')}
    </div>
    ${buNote()}

    <div class="card mt2">
      <h3>Calculation Chain — Per Band <span class="tag bl">${cd.name} · ${BU.meta.case_label[buCase]}</span></h3>
      <div class="sub mb">Each band projects independently: organisers → events → tickets → price → COFEE keeps.</div>
      <table class="tbl mt" style="font-size:12.5px">
        <tr><th>Step</th><th class="num">Low</th><th class="num">Mid</th><th class="num">High</th><th>Label</th></tr>
        ${(()=>{
          const bs=BU_BANDS.map(b=>x.bands[b].inputs);
          return [
            ['1. Organisers in band', bs.map(i=>i.pool), buSrc(cd.pool.label)],
            ['2. × open share', bs.map(i=>buPct(i.open_share)), buSrc('assumption')],
            ['3. = Targeted Y1', bs.map(i=>buN(i.targeted,1)), ''],
            ['4. × conversion', bs.map(i=>buPct(i.conversion)), buSrc('assumption')],
            ['5. = Onboarded Y1', bs.map(i=>buN(i.onboarded_y1,1)), ''],
            ['6. Events / org / month', bs.map(i=>i.events), buSrc('assumption')],
            ['7. Capacity (seats)', bs.map(i=>i.capacity), buSrc('assumption')],
            ['8. × fill rate', bs.map(i=>buPct(i.fill)), buSrc('assumption')],
            ['9. = Tickets / event', bs.map(i=>buN(i.tickets,0)), ''],
            ['10. Median price', bs.map(i=>'₹'+i.price.toLocaleString('en-IN')), buTag('counted')],
            ['11. COFEE keeps', bs.map(i=>buPct(i.keeps,2)), buTag('benchmark')],
            ['<b>12. Rev / org / month</b>', bs.map(i=>'<b>'+bu$(i.rev_org)+'</b>'), ''],
          ].map(([step,vals,tag])=>`<tr><td>${step}</td>${vals.map((v,j)=>`<td class="num" style="border-left:2px solid ${BU_BAND_COLOR[BU_BANDS[j]]}">${v}</td>`).join('')}<td>${tag}</td></tr>`).join('');
        })()}
        <tr style="background:var(--panel)"><td class="bold">Y1 Revenue (Σ months)</td>${BU_BANDS.map(b=>`<td class="num bold" style="border-left:2px solid ${BU_BAND_COLOR[b]}">${bu$(x.bands[b].y1.rev)}</td>`).join('')}<td class="bold">${bu$(x.y1.rev)} total</td></tr>
      </table>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>₹1,000 Ticket, Explained</h3>
        ${(()=>{const pr=BU.meta.pricing[buPricing]; const pay=1000*(1+pr.buyer); const pg=pay*BU.meta.pg; return `
        <div style="margin:12px 0;background:var(--panel);border-radius:8px;padding:14px;position:relative;height:36px">
          <div style="position:absolute;left:0;top:0;height:100%;width:${(1000*(1-pr.org)/pay*100).toFixed(1)}%;background:#10B98144;border-radius:8px 0 0 8px"></div>
          <div style="position:absolute;left:${(1000*(1-pr.org)/pay*100).toFixed(1)}%;top:0;height:100%;width:${(1000*pr.org/pay*100).toFixed(1)}%;background:#3B82F666"></div>
          <div style="position:absolute;left:${((1000)/pay*100).toFixed(1)}%;top:0;height:100%;width:${(1000*pr.buyer/pay*100).toFixed(1)}%;background:#3B82F699"></div>
        </div>
        <div class="grid g4 mt">
          <div class="kpi"><div class="eyebrow">Buyer pays</div><div class="n num">₹${Math.round(pay)}</div><div class="l">₹1,000 + ${buPct(pr.buyer,1)} buyer fee</div></div>
          <div class="kpi"><div class="eyebrow">Organiser receives</div><div class="n num">₹${Math.round(1000*(1-pr.org))}</div><div class="l">₹1,000 − ${buPct(pr.org,1)} org fee</div></div>
          <div class="kpi"><div class="eyebrow">Payment cost</div><div class="n num">₹${pg.toFixed(1)}</div><div class="l">Cashfree 1.95% of ₹${Math.round(pay)}</div></div>
          <div class="kpi go"><div class="eyebrow">COFEE keeps</div><div class="n num">₹${(1000*pr.keeps).toFixed(1)}</div><div class="l">${buPct(pr.keeps,2)} of the ticket</div></div>
        </div>
        <div class="sub mt">For every ₹1,000 ticket, COFEE keeps ₹${(1000*pr.keeps).toFixed(1)}.</div>`;})()}
      </div>

      <div class="card">
        <h3>Per Event, Per Band (Base)</h3>
        <div class="sub mb">COFEE revenue from one event in each band. Shows why high-band events matter disproportionately.</div>
        <div class="grid g3 mt">
          ${BU_BANDS.map(b=>{
            const bi=x.bands[b].inputs;
            const rev=bi.tickets*bi.price*bi.keeps;
            return `<div class="kpi" style="border-top:3px solid ${BU_BAND_COLOR[b]}">
              <div class="eyebrow">${BU.meta.band_label[b]}</div>
              <div class="n num">${bu$(rev)}</div>
              <div class="l">${buN(bi.tickets,0)} tix × ₹${bi.price} × ${buPct(bi.keeps,2)}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Year 1 & 2: Revenue, Costs, P&L</h3>
        <div class="sub mb">Costs shown separately. Y-axis starts at 0.</div>
        <div class="ch" style="height:280px"><canvas id="ch-rev-pnl"></canvas></div>
      </div>
      <div class="card">
        <h3>Y1 Revenue by Fee Level</h3>
        <div class="sub mb">Same organisers and tickets; only what COFEE keeps changes.</div>
        <div class="ch" style="height:280px"><canvas id="ch-rev-fee"></canvas></div>
      </div>
    </div>

    <div class="card mt2">
      <h3>Year-by-Year Detail</h3>
      <div class="sub">${cd.name} · ${BU.meta.case_label[buCase]} · ${BU.meta.pricing[buPricing].label}</div>
      <table class="tbl mt">
        <tr><th>Metric</th>${BU_BANDS.map(b=>`<th class="num" style="border-left:2px solid ${BU_BAND_COLOR[b]}">Y1 ${b}</th>`).join('')}<th class="num">Y1 Total</th><th class="num">Y2 Total</th></tr>
        ${[
          ['Onboarded','new',v=>buN(v,1)],
          ['Events','events',v=>buN(v,0)],
          ['Tickets','tickets',v=>buN(v,0)],
          ['GMV','gmv',v=>bu$(v)],
          ['Revenue','rev',v=>bu$(v)],
        ].map(([label,f,fmt])=>`<tr><td class="bold">${label}</td>${BU_BANDS.map(b=>`<td class="num" style="border-left:2px solid ${BU_BAND_COLOR[b]}">${fmt(x.bands[b].y1[f])}</td>`).join('')}<td class="num bold">${fmt(x.y1[f])}</td><td class="num">${fmt(x.y2[f])}</td></tr>`).join('')}
        <tr><td>Ops cost</td><td colspan="${BU_BANDS.length}"></td><td class="num" style="color:var(--red)">−${bu$(BU.meta.ops*12)}</td><td class="num" style="color:var(--red)">−${bu$(BU.meta.ops*12)}</td></tr>
        <tr><td>Marketing cost</td><td colspan="${BU_BANDS.length}"></td><td class="num" style="color:var(--red)">−${bu$(BU.meta.mkt*12)}</td><td class="num" style="color:var(--red)">−${bu$(BU.meta.mkt*12)}</td></tr>
        <tr><td>Acquisition cost</td><td colspan="${BU_BANDS.length}"></td><td class="num" style="color:var(--red)">−${bu$(x.y1.acq)}</td><td class="num" style="color:var(--red)">−${bu$(x.y2.acq)}</td></tr>
        <tr style="background:var(--panel)"><td class="bold">Operating P&L</td><td colspan="${BU_BANDS.length}"></td><td class="num bold" style="color:${x.y1.pl>=0?'var(--goT)':'var(--red)'}">${bu$(x.y1.pl)}</td><td class="num bold" style="color:${x.y2.pl>=0?'var(--goT)':'var(--red)'}">${bu$(x.y2.pl)}</td></tr>
      </table>
    </div>

    <div class="card mt2">
      <h3>Where Each Input Comes From</h3>
      <table class="tbl mt" style="font-size:12px">
        <tr><th>Input</th><th>Band</th><th class="num">Conservative</th><th class="num">Base</th><th class="num">Best</th><th>Label</th><th>Basis</th></tr>
        ${['conversion','events','fill','churn','cac'].map(k=>{
          const bp=BU.meta.band_params[k];
          return BU_BANDS.map((b,bi)=>`<tr${bi===0?' style="border-top:2px solid var(--line)"':''}><td class="bold">${bi===0?{conversion:'Conversion',events:'Events/org/mo',fill:'Fill rate',churn:'Monthly churn',cac:'CAC'}[k]:''}</td>
            <td style="border-left:2px solid ${BU_BAND_COLOR[b]}">${BU.meta.band_label[b]}</td>
            ${BU_CASES.map(c=>`<td class="num">${k==='cac'?'₹'+bp[b].values[c].toLocaleString('en-IN'):typeof bp[b].values[c]==='number'&&bp[b].values[c]<1?buPct(bp[b].values[c]):bp[b].values[c]}</td>`).join('')}
            <td>${bi===0?buTag(bp.label):''}</td><td class="sub">${bi===0?bp.basis:''}</td></tr>`).join('');
        }).join('')}
      </table>
    </div>
  `;

  // P&L chart: grouped bars, all positive, net as marker
  const revY1=x.y1.rev, revY2=x.y2.rev;
  const opsY=BU.meta.ops*12, mktY=BU.meta.mkt*12;
  makeChart('ch-rev-pnl',{type:'bar',
    data:{labels:['Year 1','Year 2'],datasets:[
      {label:'Revenue',data:[revY1,revY2],backgroundColor:'#3B82F666',borderColor:'#3B82F6',borderWidth:1.5,borderRadius:4},
      {label:'Ops cost',data:[opsY,opsY],backgroundColor:'#EF444444',borderColor:'#EF4444',borderWidth:1.5,borderRadius:4},
      {label:'Marketing',data:[mktY,mktY],backgroundColor:'#F59E0B44',borderColor:'#F59E0B',borderWidth:1.5,borderRadius:4},
      {label:'Acquisition',data:[x.y1.acq,x.y2.acq],backgroundColor:'#8B5CF644',borderColor:'#8B5CF6',borderWidth:1.5,borderRadius:4},
    ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false}},y:{beginAtZero:true,grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });

  makeChart('ch-rev-fee',{type:'bar',
    data:{labels:['6%','5%','4%'].map((l,j)=>BU.meta.pricing[['6','5','4'][j]].label),
      datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],
        data:['6','5','4'].map(p=>BU.cities[buCity].proj[k][p].y1.rev),
        backgroundColor:BU_CASE_COLOR[k]+'44',borderColor:BU_CASE_COLOR[k],borderWidth:1.5,borderRadius:4}))},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false}},y:{beginAtZero:true,grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 6. MONTHLY PROJECTION
// ───────────────────────────────────────────────────────────
function renderMonthly(el){
  const cd=BU.cities[buCity], x=buX(), rows=x.rows;
  const s=cd.seas, avg=a=>a.reduce((p,q)=>p+q,0)/a.length;
  const winter=avg([s[10],s[11],s[0],s[1]]), summer=avg([s[2],s[3],s[4]]), monsoon=avg([s[5],s[6],s[7],s[8]]);
  const first=rows.find(r=>r.pl>=0);

  el.innerHTML=`
    <div class="eyebrow mb">Section 6 of 8 — Monthly Projection</div>
    <h1>${cd.name}: Month by Month</h1>
    <p class="lead">24-month projection by band. Revenue = Σ bands (organisers × events × tickets × price × COFEE keeps). Costs shown separately.</p>
    ${buControls({city:true,cas:true,pricing:true,band:true})}
    ${buNote()}

    <div class="grid g5 mt">
      <div class="kpi"><div class="eyebrow">Targeted Y1</div><div class="n num">${buN(x.total_targeted,0)}</div><div class="l">Across 3 bands</div></div>
      <div class="kpi"><div class="eyebrow">Onboarded Y1</div><div class="n num">${buN(x.total_onboarded_y1,1)}</div><div class="l">${buN(x.active_m12,1)} selling at m12</div></div>
      <div class="kpi"><div class="eyebrow">Events Y1</div><div class="n num">${buN(x.y1.events,0)}</div><div class="l">of ${buN(x.y1.city_events,0)} in ${cd.name}</div></div>
      <div class="kpi"><div class="eyebrow">Tickets Y1</div><div class="n num">${buN(x.y1.tickets,0)}</div><div class="l">${bu$(x.y1.gmv)} GMV</div></div>
      <div class="kpi ${x.y1.pl>=0?'go':'rd'}"><div class="eyebrow">Revenue Y1</div><div class="n num">${bu$(x.y1.rev)}</div><div class="l">P&L ${bu$(x.y1.pl)}</div><div class="r">First profit: ${first?first.month+' Y'+first.year:'none in 24mo'}</div></div>
    </div>

    <div class="card mt2">
      <h3>Monthly Revenue by Band (Stacked)</h3>
      <div class="sub mb">Monthly cost as dashed line. Revenue follows seasonal pattern.</div>
      <div class="ch" style="height:280px"><canvas id="ch-mo-rev-band"></canvas></div>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Revenue Range: Conservative – Base – Best</h3>
        <div class="sub mb">Shaded area shows uncertainty between conservative and best case.</div>
        <div class="ch" style="height:260px"><canvas id="ch-mo-range"></canvas></div>
      </div>
      <div class="card">
        <h3>Organisers Selling vs Break-Even</h3>
        <div class="sub mb">Break-even: ${x.breakeven?buN(x.breakeven,0)+' organisers':'not reachable'}.</div>
        <div class="ch" style="height:260px"><canvas id="ch-mo-active"></canvas></div>
      </div>
    </div>

    <div class="card mt2">
      <h3>Events: City vs COFEE</h3>
      <div class="sub mb">Seasonal factor: winter (Nov–Feb) ${winter.toFixed(2)} · summer (Mar–May) ${summer.toFixed(2)} · monsoon (Jun–Sep) ${monsoon.toFixed(2)}. ${buTag('assumption')}</div>
      <div class="ch" style="height:260px"><canvas id="ch-mo-events"></canvas></div>
    </div>

    <div class="card mt2">
      <h3>How Confident Is Each Input</h3>
      <div class="grid g5 mt">
        ${[
          ['Organisers','R1',cd.pool.label],
          ['Open share','R3','assumption'],
          ['Conversion','Pilot','assumption'],
          ['Tickets/event','R2','assumption'],
          ['Seasonality','R4','assumption'],
        ].map(([name,task,label])=>`<div class="kpi"><div class="eyebrow">${name}</div><div class="n" style="font-size:13px">${buTag(label)}</div><div class="l">Replaced by: ${task}</div></div>`).join('')}
      </div>
    </div>

    <div class="sub mt" style="background:var(--panel);padding:10px 14px;border-radius:8px">
      <b>Month 1 sanity:</b> In Jan Y1, COFEE runs ${buN(rows[0].events,1)} events out of ${buN(rows[0].city_events,0)} in ${cd.name} (${rows[0].city_events>0?(rows[0].events/rows[0].city_events*100).toFixed(1):'0'}%). The projection is a small slice of a real market.
    </div>

    <div class="card mt2">
      <h3>Full 24-Month Table</h3>
      <div class="sub">${cd.name} · ${BU.meta.case_label[buCase]} · ${BU.meta.pricing[buPricing].label}. Green = profitable month.</div>
      <div style="overflow-x:auto"><table class="tbl mt" style="font-size:12px">
        <tr><th>Month</th><th class="num">Factor</th><th class="num">Selling</th><th class="num">Events</th><th class="num">Tickets</th><th class="num">GMV</th>
        ${BU_BANDS.map(b=>`<th class="num" style="border-left:1px solid ${BU_BAND_COLOR[b]}">Rev ${b[0].toUpperCase()}</th>`).join('')}
        <th class="num">Revenue</th><th class="num">Cost</th><th class="num">P&L</th><th class="num">Cum.</th><th>Why this month</th></tr>
        ${rows.map(r=>{
          const reason=BU.meta.season_why[r.month]||'';
          return `<tr style="${r.pl>=0?'background:var(--go3)':''}">
            <td class="bold">${r.month} Y${r.year}</td>
            <td class="num">${r.season.toFixed(2)}</td>
            <td class="num bold">${r.active.toFixed(1)}</td>
            <td class="num">${r.events.toFixed(1)}</td>
            <td class="num">${buN(r.tickets,0)}</td>
            <td class="num">${bu$(r.gmv)}</td>
            ${BU_BANDS.map(b=>`<td class="num" style="border-left:1px solid ${BU_BAND_COLOR[b]}">${bu$(r['rev_'+b])}</td>`).join('')}
            <td class="num">${bu$(r.rev)}</td>
            <td class="num">${bu$(r.cost)}</td>
            <td class="num" style="color:${r.pl>=0?'var(--goT)':'var(--red)'}">${bu$(r.pl)}</td>
            <td class="num">${bu$(r.cum)}</td>
            <td class="sub" style="max-width:160px;font-size:11px">${reason}</td>
          </tr>`;
        }).join('')}
        <tr style="background:var(--panel)"><td class="bold">Year 1</td><td></td><td></td><td class="num">${buN(x.y1.events,0)}</td><td class="num">${buN(x.y1.tickets,0)}</td><td class="num bold">${bu$(x.y1.gmv)}</td>
        ${BU_BANDS.map(b=>`<td class="num" style="border-left:1px solid ${BU_BAND_COLOR[b]}">${bu$(x.bands[b].y1.rev)}</td>`).join('')}
        <td class="num bold">${bu$(x.y1.rev)}</td><td class="num">${bu$(x.y1.cost)}</td><td class="num bold">${bu$(x.y1.pl)}</td><td></td><td></td></tr>
        <tr style="background:var(--panel)"><td class="bold">Year 2</td><td></td><td></td><td class="num">${buN(x.y2.events,0)}</td><td class="num">${buN(x.y2.tickets,0)}</td><td class="num bold">${bu$(x.y2.gmv)}</td>
        ${BU_BANDS.map(b=>`<td class="num" style="border-left:1px solid ${BU_BAND_COLOR[b]}">${bu$(x.bands[b].y2.rev)}</td>`).join('')}
        <td class="num bold">${bu$(x.y2.rev)}</td><td class="num">${bu$(x.y2.cost)}</td><td class="num bold">${bu$(x.y2.pl)}</td><td class="num">${bu$(x.cum24)}</td><td></td></tr>
      </table></div>
    </div>
  `;

  const lab=rows.map(r=>r.month+' Y'+r.year);
  const legend={display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}};
  const money={grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}};

  // Stacked revenue by band + cost line
  makeChart('ch-mo-rev-band',{type:'bar',
    data:{labels:lab,datasets:[
      ...BU_BANDS.map(b=>({label:BU.meta.band_label[b],data:rows.map(r=>r['rev_'+b]),backgroundColor:BU_BAND_COLOR[b]+'88',borderColor:BU_BAND_COLOR[b],borderWidth:1,borderRadius:2,stack:'rev'})),
      {type:'line',label:'Monthly cost',data:rows.map(r=>r.cost),borderColor:'#EF4444',borderDash:[5,3],tension:.3,pointRadius:0,stack:false}
    ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend,tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9},maxRotation:45}},y:{beginAtZero:true,...money,stacked:true}}}
  });

  // Range chart
  const consRows=BU.cities[buCity].proj.conservative[buPricing].rows;
  const bestRows=BU.cities[buCity].proj.best[buPricing].rows;
  makeChart('ch-mo-range',{type:'line',
    data:{labels:lab,datasets:[
      {label:'Best (unlikely)',data:bestRows.map(r=>r.rev),borderColor:'#94A3B8',borderDash:[4,3],tension:.3,pointRadius:0,fill:false},
      {label:'Base',data:rows.map(r=>r.rev),borderColor:'#3B82F6',backgroundColor:'#3B82F622',tension:.3,pointRadius:2,fill:false,borderWidth:2},
      {label:'Conservative',data:consRows.map(r=>r.rev),borderColor:'#EF4444',borderDash:[4,3],tension:.3,pointRadius:0,fill:false},
    ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend,tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9},maxRotation:45}},y:{beginAtZero:true,...money}}}
  });

  // Active organisers vs break-even
  makeChart('ch-mo-active',{type:'line',
    data:{labels:lab,datasets:[
      {label:'Selling',data:rows.map(r=>r.active),borderColor:'#8B5CF6',backgroundColor:'#8B5CF622',fill:true,tension:.3,pointRadius:2},
      ...(x.breakeven&&x.breakeven<=x.total_targeted*2?[{label:'Break-even',data:rows.map(()=>x.breakeven),borderColor:'#EF4444',borderDash:[6,4],pointRadius:0}]:[])
    ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend},
      scales:{x:{grid:{display:false},ticks:{font:{size:9},maxRotation:45}},y:{beginAtZero:true,grid:{color:'#E3E6EA'}}}}
  });

  // Events: city vs COFEE
  makeChart('ch-mo-events',{type:'bar',
    data:{labels:lab,datasets:[
      {label:'City events',data:rows.map(r=>r.city_events),backgroundColor:'#9CA3AF33',borderColor:'#9CA3AF',borderWidth:1,borderRadius:2},
      {label:'COFEE events',data:rows.map(r=>r.events),backgroundColor:'#10B98166',borderColor:'#10B981',borderWidth:1.5,borderRadius:3}
    ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend},
      scales:{x:{grid:{display:false},ticks:{font:{size:9},maxRotation:45}},y:{beginAtZero:true,grid:{color:'#E3E6EA'}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 7. BREAK-EVEN
// ───────────────────────────────────────────────────────────
function renderBreakEven(el){
  const cd=BU.cities[buCity], P=['6','5','4'];
  const beCell=x=>{if(!x.breakeven||x.breakeven>x.total_targeted*3)return'<span style="color:var(--red)">not reachable</span>';return buN(x.breakeven,1)+'<div class="sub">'+buPct(x.breakeven_conv)+' of '+buN(x.total_targeted,0)+' targeted</div>';};

  el.innerHTML=`
    <div class="eyebrow mb">Section 7 of 8 — Break-Even Analysis</div>
    <h1>${cd.name}: Organisers Needed vs Won</h1>
    <p class="lead">Break-even = ₹${(BU.meta.ops+BU.meta.mkt).toLocaleString('en-IN')} monthly fixed cost ÷ (weighted COFEE keeps per organiser − churn replacement cost).</p>
    ${buControls({city:true,cas:false,pricing:false})}

    <div class="card mt2">
      <h3>Break-Even by Case and Fee</h3>
      <table class="tbl mt">
        <tr><th>Fee</th>${BU_CASES.map(k=>`<th class="num">${BU.meta.case_label[k]}</th>`).join('')}</tr>
        ${P.map(p=>`<tr><td class="bold">${BU.meta.pricing[p].label}<div class="sub">keeps ${buPct(BU.meta.pricing[p].keeps,2)}</div></td>${BU_CASES.map(k=>`<td class="num">${beCell(cd.proj[k][p])}</td>`).join('')}</tr>`).join('')}
        <tr style="background:var(--panel)"><td class="bold">Selling at m12 / m24</td>${BU_CASES.map(k=>{const x=cd.proj[k]['6'];return`<td class="num bold">${buN(x.active_m12,1)} / ${buN(x.active_m24,1)}</td>`;}).join('')}</tr>
      </table>
    </div>

    <div class="card mt2">
      <h3>Break-Even by Band</h3>
      <div class="sub mb">If only one band had to cover all costs alone (other bands at zero).</div>
      <table class="tbl mt">
        <tr><th>Band</th><th class="num">Rev / org / mo</th><th class="num">Orgs needed (base)</th><th class="num">Band pool</th><th>Feasible?</th></tr>
        ${BU_BANDS.map(b=>{
          const bi=cd.proj.base['6'].bands[b].inputs;
          const needed=(BU.meta.ops+BU.meta.mkt)/bi.rev_org;
          return `<tr><td style="border-left:3px solid ${BU_BAND_COLOR[b]};padding-left:10px"><b>${BU.meta.band_label[b]}</b></td>
            <td class="num">${bu$(bi.rev_org)}</td>
            <td class="num">${buN(needed,1)}</td>
            <td class="num">${bi.pool}</td>
            <td>${needed<=bi.pool?'<span class="tag go">Yes</span>':'<span class="tag rd">No — needs '+buN(needed,0)+' of '+bi.pool+'</span>'}</td>
          </tr>`;
        }).join('')}
      </table>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Outcome Grid: Pool × Case (3% + 3%)</h3>
        <div class="sub mb">${cd.pool.status}. Green = cumulative profit by month 24.</div>
        <table class="tbl mt">
          <tr><th>Pool</th>${BU_CASES.map(k=>`<th>${BU.meta.case_label[k]}</th>`).join('')}</tr>
          ${[0,1,2].map(pi=>{const g=cd.grid.filter(r=>r.pool_idx===pi);return`<tr><td class="bold">${g[0].pool}</td>${g.map(r=>`<td style="background:${r.cum24>=0?'var(--go3)':'var(--redS)'}">${bu$(r.cum24)}<div class="sub">Y1 rev ${bu$(r.y1_rev)} · ${r.first_profit?'profit from m'+r.first_profit:'no profit'}</div></td>`).join('')}</tr>`;}).join('')}
        </table>
      </div>
      <div class="card">
        <h3>24-Month Cumulative P&L</h3>
        <div class="ch" style="height:280px"><canvas id="ch-be-cum"></canvas></div>
      </div>
    </div>

    <div class="card mt2">
      <h3>What Has to Be True</h3>
      <div class="grid g2 mt">
        ${(()=>{const b=cd.proj.base['6']; return [
          ['Enough organisers convert',`Base needs ${b.breakeven?buN(b.breakeven,0):'—'} selling; ${b.breakeven_conv?buPct(b.breakeven_conv):'—'} of ${buN(b.total_targeted,0)} targeted. Test: pilot.`],
          ['The fee holds at 6%',`At 4% keeps ${buPct(BU.meta.pricing['4'].keeps,2)} and break-even rises to ${cd.proj.base['4'].breakeven?buN(cd.proj.base['4'].breakeven,0):'—'} orgs.`],
          ['Tickets per event are real',`High band assumes ${cd.proj.base['6'].bands.high.inputs.tickets} tickets/event. No attendance data exists (R2).`],
          ['Payment cost ≤ 1.95%','If CoFee Connect UPI cost is near zero, COFEE keeps ~6% instead of ~4%. One email settles this.'],
        ].map(([h,t])=>`<div class="kpi"><div class="n" style="font-size:15px">${h}</div><div class="l">${t}</div></div>`).join('');})()}
      </div>
    </div>
  `;

  makeChart('ch-be-cum',{type:'line',
    data:{labels:cd.proj.base['6'].rows.map(r=>r.month+' Y'+r.year),
      datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],data:cd.proj[k]['6'].rows.map(r=>r.cum),borderColor:BU_CASE_COLOR[k],borderDash:k==='best'?[5,3]:[],tension:.3,pointRadius:0,borderWidth:2}))},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 8. RISKS
// ───────────────────────────────────────────────────────────
const RISKS=[
  {id:'R1',cat:'Conversion',risk:'Conversion is unmeasured. Base case needs ~9 organisers selling (Kochi) to break even. The model assumes 12–15% convert; nobody has tested this.',likelihood:'High',impact:'Critical',question:'What conversion does the pilot measure?'},
  {id:'R2',cat:'Distribution',risk:'COFEE has no buyer traffic. Organisers must bring their own audience. This is permanent unless COFEE builds a consumer app.',likelihood:'Certain',impact:'High',question:'Do organisers sell the same volume on COFEE as via Instagram DM?'},
  {id:'R3',cat:'High-band lock-in',risk:'BMS/District hold 88% of ₹1,500+ listings. High-band events (NYE, concerts) are their core. COFEE cannot serve this segment without discovery.',likelihood:'Certain',impact:'High',question:'Can COFEE win any high-band organisers? At what conversion?'},
  {id:'R4',cat:'Undercut unquantified',risk:'Neither BMS nor District publishes organiser commission. The "2% vs 5–7%" claim cannot be verified. R6 is outstanding.',likelihood:'High',impact:'High',question:'What do organisers actually pay today?'},
  {id:'R5',cat:'Tickets-per-event thin',risk:'No Kochi venue capacity or attendance data exists. The model\'s capacity assumptions (50/20/200 by band) are unsourced. R2 is outstanding.',likelihood:'Certain',impact:'Medium',question:'What are actual venue capacities and fill rates?'},
  {id:'R6',cat:'Pricing',risk:'At 2% + 2% COFEE keeps ~2% and break-even rises sharply. Free alternatives (UPI, Razorpay Pages) make 6% hard to justify without buyer traffic.',likelihood:'High',impact:'High',question:'Can features alone justify 6% vs 0%?'},
  {id:'R7',cat:'Seasonality unverified',risk:'All seasonality indices are calendar-based, confidence low. No Google Trends or listing archives were obtained. ±0.15–0.25 error per month.',likelihood:'Certain',impact:'Low',question:'Can R4 (weekly snapshots) produce real seasonality?'},
  {id:'R8',cat:'PG margin unknown',risk:'Model uses Cashfree 1.95%. CoFee Connect\'s real UPI rate decides how much COFEE keeps. One internal email settles this.',likelihood:'Medium',impact:'Critical',question:'What is CoFee Connect\'s actual UPI cost?'},
  {id:'R9',cat:'Snapshot bias',risk:'Events snapshot is one December day. NYE inflates the High band (22 of 43 high-band listings are NYE). R4 corrects this.',likelihood:'Certain',impact:'Medium',question:'How do bands look in Feb/Mar/Jun?'},
];

function renderRisks(el){
  const likColors={Certain:'rd',High:'rd',Medium:'am',Low:'go'};
  const impColors={Critical:'rd',High:'rd',Medium:'am',Low:'go'};

  el.innerHTML=`
    <div class="eyebrow mb">Section 8 of 8 — Risk Assessment</div>
    <h1>What Could Go Wrong</h1>
    <p class="lead">${RISKS.length} risks. Rewritten for three-band model, Kochi + Bengaluru only.</p>

    <div class="grid g4 mt2">
      <div class="kpi rd"><div class="n num">${RISKS.filter(r=>r.impact==='Critical').length}</div><div class="l">Critical impact</div></div>
      <div class="kpi rd"><div class="n num">${RISKS.filter(r=>r.likelihood==='Certain').length}</div><div class="l">Certain likelihood</div></div>
      <div class="kpi am"><div class="n num">${RISKS.filter(r=>r.likelihood==='High').length}</div><div class="l">High likelihood</div></div>
      <div class="kpi"><div class="n num">${RISKS.filter(r=>r.likelihood==='Medium'||r.likelihood==='Low').length}</div><div class="l">Medium/Low</div></div>
    </div>

    <div class="card mt2">
      <div class="risk-row head"><div>ID</div><div>Risk</div><div>Likelihood</div><div>Impact</div><div>Key Question</div></div>
      ${RISKS.map(r=>`<div class="risk-row">
        <div class="mono" style="font-weight:600;font-size:12px">${r.id}</div>
        <div><b style="font-size:13.5px">${r.risk}</b><br><span class="sub">${r.cat}</span></div>
        <div><span class="tag ${likColors[r.likelihood]}">${r.likelihood}</span></div>
        <div><span class="tag ${impColors[r.impact]}">${r.impact}</span></div>
        <div class="sub">${r.question}</div>
      </div>`).join('')}
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Risk Heat Map</h3>
        <div class="ch" style="height:280px"><canvas id="ch-risk-map"></canvas></div>
      </div>
      <div class="card">
        <h3>Top 3 Risks to Address Before Launch</h3>
        <div style="margin-top:12px">
          <div style="padding:10px 0;border-bottom:1px solid var(--line)">
            <div style="font-weight:650;font-size:14px;color:var(--red)">1. Conversion is unmeasured (R1)</div>
            <div class="sub mt">Break-even needs ~9 active organisers in Kochi. With 74 targeted and 15% assumed conversion, the model onboards 10.3 — just above break-even. If conversion is 8% instead of 15%, revenue halves. <b>Test:</b> pilot with 15–20 Kochi organisers.</div>
          </div>
          <div style="padding:10px 0;border-bottom:1px solid var(--line)">
            <div style="font-weight:650;font-size:14px;color:var(--red)">2. No distribution (R2)</div>
            <div class="sub mt">COFEE provides zero buyer traffic. Organisers must bring their own audience. <b>Test:</b> run 10 organisers; if sales volume matches their Instagram baseline, COFEE adds no incremental value.</div>
          </div>
          <div style="padding:10px 0">
            <div style="font-weight:650;font-size:14px;color:var(--red)">3. High-band platform lock-in (R3)</div>
            <div class="sub mt">88% of ₹1,500+ listings are on BMS/District. The high band contributes disproportionately to revenue per event but is the hardest to win. <b>Test:</b> approach 5 NYE/concert organisers directly.</div>
          </div>
        </div>
      </div>
    </div>
  `;

  const likMap={Certain:4,High:3,Medium:2,Low:1};
  const impMap={Critical:4,High:3,Medium:2,Low:1};
  makeChart('ch-risk-map',{type:'scatter',
    data:{datasets:[{data:RISKS.map(r=>({x:likMap[r.likelihood]+(Math.random()*.3-.15),y:impMap[r.impact]+(Math.random()*.3-.15)})),
      backgroundColor:RISKS.map(r=>{const s=likMap[r.likelihood]+impMap[r.impact];return s>=6?'#EF4444':s>=4?'#F59E0B':'#3B82F6'}),pointRadius:10,pointHoverRadius:13}]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>RISKS[c.dataIndex].id+': '+RISKS[c.dataIndex].risk.substring(0,60)+'…'}}},
      scales:{x:{title:{display:true,text:'Likelihood →',font:{family:'Geist',size:12}},min:0.5,max:4.5,ticks:{callback:v=>({1:'Low',2:'Medium',3:'High',4:'Certain'}[Math.round(v)]||''),font:{family:'Geist',size:11}},grid:{color:'#E3E6EA'}},
        y:{title:{display:true,text:'Impact →',font:{family:'Geist',size:12}},min:0.5,max:4.5,ticks:{callback:v=>({1:'Low',2:'Medium',3:'High',4:'Critical'}[Math.round(v)]||''),font:{family:'Geist',size:11}},grid:{color:'#E3E6EA'}}}}
  });
}
