// ═══════════════════════════════════════════════════════════
// BOTTOM-UP MODEL v6 (format-based volume model, Kochi + Bengaluru)
// research2/model_v6.py → data/bottomup_v6.json, injected as BU
// ═══════════════════════════════════════════════════════════
let buCity='kochi', buCase='base', buPricing='6', buBand='all', buScenario='volume';
const BU_CASES=['conservative','base','best'];
const BU_BANDS=['low','mid','high'];
const BU_CASE_COLOR={conservative:'#EF4444',base:'#3B82F6',best:'#94A3B8'};
const BU_BAND_COLOR={low:'#3B82F6',mid:'#8B5CF6',high:'#F59E0B'};
const BU_FMT_COLOR=BU.meta.format_color;

const buProj=(c=buCity)=>buScenario==='volume'?BU.cities[c].vol:BU.cities[c].proj;
const buX=(c=buCity,k=buCase,p=buPricing)=>buProj(c)[k][p];
const bu$=v=>{const a=Math.abs(v),s=v<0?'−':'';if(a>=1e7)return s+'₹'+(a/1e7).toFixed(2)+' cr';if(a>=1e5)return s+'₹'+(a/1e5).toFixed(2)+' L';if(a>=1e3)return s+'₹'+(a/1e3).toFixed(1)+'k';return s+'₹'+Math.round(a);};
const buN=(v,d=1)=>(Math.round(v*10**d)/10**d).toLocaleString('en-IN');
const buPct=(v,d=0)=>(v*100).toFixed(d)+'%';
const buTag=l=>`<span class="tag ${l==='counted'?'go':l==='benchmark'?'bl':'am'}">${l==='counted'?'Counted':l==='benchmark'?'Benchmark':'Assumption'}</span>`;
const buSrc=(label,basis)=>`<span class="tag ${label==='counted'?'go':label==='benchmark'?'bl':'am'}" title="${(basis||'').replace(/"/g,'&quot;')}" style="cursor:help">${label==='counted'?'Counted':label==='benchmark'?'Benchmark':'Assumption'}</span>`;

function buSet(k,v){if(k==='city')buCity=v;if(k==='case')buCase=v;if(k==='pricing')buPricing=v;if(k==='band')buBand=v;if(k==='scenario')buScenario=v;render();}
function buControls(opts={city:true,cas:true,pricing:true,band:false,scenario:false}){
  const pill=(k,v,l,cur)=>`<button class="pill ${v===cur?'on':''}" onclick="buSet('${k}','${v}')">${l}</button>`;
  return `<div class="controls mt2">
    ${opts.scenario?`<span class="sub" style="align-self:center;margin-right:4px">Scenario</span>${BU.meta.scenarios.map(s=>pill('scenario',s,BU.meta.scenario_label[s],buScenario)).join('')}<span style="width:18px"></span>`:''}
    ${opts.city?`<span class="sub" style="align-self:center;margin-right:4px">City</span>${['kochi','bengaluru'].map(c=>pill('city',c,BU.cities[c].name,buCity)).join('')}<span style="width:18px"></span>`:''}
    ${opts.cas?`<span class="sub" style="align-self:center;margin-right:4px">Case</span>${BU_CASES.map(c=>pill('case',c,BU.meta.case_label[c],buCase)).join('')}<span style="width:18px"></span>`:''}
    ${opts.pricing?`<span class="sub" style="align-self:center;margin-right:4px">Fee</span>${['6','5','4'].map(p=>pill('pricing',p,BU.meta.pricing[p].label,buPricing)).join('')}`:''}
    ${opts.band?`<span style="width:18px"></span><span class="sub" style="align-self:center;margin-right:4px">Band</span>${[['all','All'],...BU_BANDS.map(b=>[b,BU.meta.band_label[b]])].map(([v,l])=>pill('band',v,l,buBand)).join('')}`:''}
  </div>`;
}
const buNote=()=>buCase==='best'?`<div class="sub mt" style="color:var(--amber)">⚠ Best case (unlikely): every unmeasured input at its favourable end at once. Shown as a ceiling, not an expectation.</div>`:'';
const buScNote=()=>buScenario==='volume'?`<div class="sub mt" style="color:var(--go)">📈 Volume-led: targets mass-entry, show-series and race organisers first. Per-format conversion and open share.</div>`:`<div class="sub mt" style="color:var(--mute)">📊 V5 Cautious: uniform conversion per band. Same as the original v5 model but with format-level ticket counts.</div>`;

// helper: list all formats across all bands as flat array of {band, ...fmt_cfg}
function allFormats(){
  const out=[];
  BU_BANDS.forEach(b=>(BU.meta.formats[b]||[]).forEach(f=>out.push({band:b,...f})));
  return out;
}

// ───────────────────────────────────────────────────────────
// 1. MARKET OVERVIEW
// ───────────────────────────────────────────────────────────
function renderOverview(el){
  const pz=buPricing;
  const snap=BU.snapshot;

  el.innerHTML=`
    <div class="eyebrow mb">Section 1 of 8 — Market Overview</div>
    <h1>COFEE Events: Format-Based Volume Model</h1>
    <p class="lead">Paid events across three price bands, split into ${allFormats().length} event formats — built bottom-up from ${snap?snap.total_priced:'~240'} priced Ernakulam listings.</p>
    ${buControls({city:false,cas:false,pricing:true,scenario:true})}
    ${buScNote()}

    <div class="grid g2 mt2">
      ${['kochi','bengaluru'].map(c=>{
        const cd=BU.cities[c], x=buX(c,'base',pz);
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
          <div class="sub mt">Conversion needed to break even: ${x.breakeven_conv?buPct(x.breakeven_conv)+' of '+buN(x.total_targeted,0)+' targeted':'not reachable'} · scenario: ${BU.meta.scenario_label[buScenario]}</div>
        </div>`;
      }).join('')}
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Year-1 Tickets by Format (Base, Kochi)</h3>
        <div class="sub mb">Where the volume comes from. ${buTag('assumption')}</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-fmt-tix"></canvas></div>
      </div>
      <div class="card">
        <h3>Year-1 Revenue by Format (Base, Kochi)</h3>
        <div class="sub mb">Revenue = tickets × price × COFEE keeps.</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-fmt-rev"></canvas></div>
      </div>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Year-1 Revenue by Case</h3>
        <div class="sub mb">Dashed line = year-1 cost. Best case is a ceiling, not an expectation.</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-cases"></canvas></div>
      </div>
      <div class="card">
        <h3>Funnel: All Ticket Value → Open to COFEE → Through COFEE (Year 1)</h3>
        <div class="sub mb">Per city, base case</div>
        <div class="ch" style="height:260px"><canvas id="ch-ov-funnel"></canvas></div>
      </div>
    </div>

    <div class="card mt2" style="border:2px solid var(--red);background:var(--redS)">
      <h3 style="color:var(--red)">⚠ Key Finding: Volume at Low Commission Has a Hard Ceiling</h3>
      <div class="grid g3 mt">
        <div class="kpi rd"><div class="eyebrow">₹400 ticket earns COFEE</div><div class="n num">₹${(400*BU.meta.pricing[pz].keeps).toFixed(0)}</div><div class="l">At ${BU.meta.pricing[pz].label}</div></div>
        <div class="kpi rd"><div class="eyebrow">₹1 L/month needs</div><div class="n num">${buN(100000/(400*BU.meta.pricing[pz].keeps),0)}</div><div class="l">tickets at ₹400</div></div>
        <div class="kpi rd"><div class="eyebrow">100% of Kerala at ${BU.meta.pricing[pz].label}</div><div class="n num">${bu$(BU.meta.total_market_cr*1e7*BU.meta.pricing[pz].keeps)}</div><div class="l">₹${BU.meta.total_market_cr} cr × ${buPct(BU.meta.pricing[pz].keeps,2)}</div></div>
      </div>
      <div class="sub mt">One mass event (3,000 × ₹499 = ₹15 L of tickets) earns COFEE about ₹${buN(3000*499*BU.meta.pricing[pz].keeps,0)}k — as much as dozens of workshops. The model must show which formats produce the volume.</div>
    </div>
  `;

  // Format bar charts
  const fmts=allFormats(), kx=buX('kochi','base',pz);
  const fmtData=fmts.map(f=>{
    const fp=kx.bands[f.band].formats[f.id];
    return {label:f.label,band:f.band,tix:fp?fp.y1.tickets:0,rev:fp?fp.y1.rev:0,color:BU_FMT_COLOR[f.id]};
  }).filter(d=>d.tix>0||d.rev>0);

  makeChart('ch-ov-fmt-tix',{type:'bar',
    data:{labels:fmtData.map(d=>d.label),datasets:[{data:fmtData.map(d=>d.tix),backgroundColor:fmtData.map(d=>d.color+'88'),borderColor:fmtData.map(d=>d.color),borderWidth:2,borderRadius:6,barPercentage:.65}]},
    options:{...chartDefaults,scales:{x:{grid:{display:false},ticks:{font:{size:10},maxRotation:30}},y:{beginAtZero:true,grid:{color:'#E3E6EA'},ticks:{font:{family:'Geist Mono',size:11}}}}}
  });
  makeChart('ch-ov-fmt-rev',{type:'bar',
    data:{labels:fmtData.map(d=>d.label),datasets:[{data:fmtData.map(d=>d.rev),backgroundColor:fmtData.map(d=>d.color+'88'),borderColor:fmtData.map(d=>d.color),borderWidth:2,borderRadius:6,barPercentage:.65}]},
    options:{...chartDefaults,scales:{x:{grid:{display:false},ticks:{font:{size:10},maxRotation:30}},y:{beginAtZero:true,grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });

  // Cases
  makeChart('ch-ov-cases',{type:'bar',
    data:{labels:['Kochi','Bengaluru'],
      datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],
        data:['kochi','bengaluru'].map(c=>buX(c,k,pz).y1.rev),
        backgroundColor:BU_CASE_COLOR[k]+'33',borderColor:BU_CASE_COLOR[k],borderWidth:2,borderRadius:6,barPercentage:.75}))
        .concat([{type:'line',label:'Y1 cost (base)',data:['kochi','bengaluru'].map(c=>buX(c,'base',pz).y1.cost),borderColor:'#0D1117',borderDash:[6,4],pointRadius:5,fill:false}])},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:11},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });

  // Funnel
  const funnelData=[];
  ['kochi','bengaluru'].forEach(c=>{
    const cd=BU.cities[c], x=buX(c,'base',pz);
    const allGmv=BU_BANDS.reduce((s,b)=>s+x.bands[b].inputs.pool*x.bands[b].inputs.gmv_org*12,0);
    funnelData.push({city:cd.name,all:allGmv/1e5,cofee:x.y1.gmv/1e5});
  });
  makeChart('ch-ov-funnel',{type:'bar',
    data:{labels:funnelData.map(d=>d.city),
      datasets:[
        {label:'All ticket value',data:funnelData.map(d=>d.all),backgroundColor:'#3B82F644',borderColor:'#3B82F6',borderWidth:1.5,borderRadius:4},
        {label:'Through COFEE Y1',data:funnelData.map(d=>d.cofee),backgroundColor:'#10B98166',borderColor:'#10B981',borderWidth:2,borderRadius:4}
      ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': ₹'+c.raw.toFixed(1)+' L'}}},
      scales:{x:{grid:{display:false}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>'₹'+v+' L',font:{family:'Geist Mono',size:11}}}}}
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
    ${buControls({city:false,cas:false,pricing:true,scenario:true})}
    ${buScNote()}

    ${['kochi','bengaluru'].map(c=>{
      const cd=BU.cities[c], x=buX(c,'base',buPricing), ev=cd.ev;
      const isK=c==='kochi';
      return `<div class="card mt2" style="border-left:4px solid ${isK?'#10B981':'#3B82F6'}">
        <h2>${isK?'🟢':'🔵'} ${cd.name} ${isK?'— Pilot City':'— Scale City'}</h2>
        <div class="grid g4 mt">
          <div class="kpi"><div class="eyebrow">Organisers (est.)</div><div class="n num">${cd.pool.values[1]}</div><div class="l">Range: ${cd.pool.values[0]}–${cd.pool.values[2]}</div></div>
          <div class="kpi"><div class="eyebrow">Median ticket (orgs CSV)</div><div class="n num">₹${ev.price_median}</div><div class="l">n=${ev.price_n} priced listings</div></div>
          <div class="kpi"><div class="eyebrow">Y1 revenue (base)</div><div class="n num">${bu$(x.y1.rev)}</div><div class="l">P&L ${bu$(x.y1.pl)}</div></div>
          <div class="kpi"><div class="eyebrow">Break-even orgs</div><div class="n num">${x.breakeven?buN(x.breakeven,0):'—'}</div><div class="l">${x.breakeven_conv?buPct(x.breakeven_conv)+' of '+buN(x.total_targeted,0)+' targeted':'not reachable'}</div></div>
        </div>

        <h3 class="mt2">Format Breakdown</h3>
        <table class="tbl mt">
          <tr><th>Band / Format</th><th class="num">Pool</th><th class="num">Targeted</th><th class="num">Tix/event</th><th class="num">Ev/org/mo</th><th class="num">Rev/org/mo</th><th class="num">Y1 Rev</th></tr>
          ${BU_BANDS.map(b=>{
            const bx=x.bands[b];
            return Object.values(bx.formats).map((fp,i)=>{
              const fi=fp.inputs;
              return `<tr style="${i===0?'border-top:2px solid '+BU_BAND_COLOR[b]:''}">
                <td style="padding-left:${i===0?'4':'18'}px"><b>${i===0?BU.meta.band_label[b]+' — ':''}</b>${fp.label}</td>
                <td class="num">${buN(fi.pool,1)}</td>
                <td class="num">${buN(fi.targeted,1)}</td>
                <td class="num">${fi.tickets.toLocaleString('en-IN')}</td>
                <td class="num">${fi.events}</td>
                <td class="num">${bu$(fi.rev_org)}</td>
                <td class="num">${bu$(fp.y1.rev)}</td>
              </tr>`;
            }).join('');
          }).join('')}
          <tr style="background:var(--panel)"><td class="bold">City total</td><td class="num bold">${cd.pool.values[1]}</td><td class="num bold">${buN(x.total_targeted,0)}</td><td></td><td></td><td></td><td class="num bold">${bu$(x.y1.rev)}</td></tr>
        </table>
      </div>`;
    }).join('')}
  `;
}

// ───────────────────────────────────────────────────────────
// 3. CATEGORY ANALYSIS
// ───────────────────────────────────────────────────────────
function renderCategories(el){
  const snap=BU.snapshot;
  const fc=BU.meta.format_classification;
  el.innerHTML=`
    <div class="eyebrow mb">Section 3 of 8 — Category Analysis</div>
    <h1>Categories by Price Band and Format</h1>
    <p class="lead">What types of events fall in each band, classified into ${allFormats().length} formats from ${snap?snap.total_priced:'~240'} priced Ernakulam listings.</p>

    <div class="card mt2">
      <h3>Format Classification from Snapshot ${buTag('counted')}</h3>
      <div class="sub mb">~240 priced Ernakulam listings deduplicated by title, then classified by keywords into formats.</div>
      <table class="tbl mt">
        <tr><th>Band</th><th>Format</th><th class="num">Unique events</th><th class="num">Share</th><th>Example titles</th></tr>
        ${BU_BANDS.map(b=>{
          const fmts=BU.meta.formats[b]||[];
          const fcd=fc?fc[b]:{};
          return fmts.map((f,i)=>{
            const d=fcd[f.id]||{count:0,share:f.default_share,titles:[]};
            return `<tr style="${i===0?'border-top:2px solid '+BU_BAND_COLOR[b]:''}">
              <td style="border-left:3px solid ${BU_BAND_COLOR[b]};padding-left:10px">${i===0?'<b>'+BU.meta.band_label[b]+'</b>':''}</td>
              <td><b>${f.label}</b></td>
              <td class="num">${d.count}</td>
              <td class="num">${buPct(d.share)}</td>
              <td class="sub" style="max-width:300px;font-size:11px">${(d.titles||[]).slice(0,3).join('; ')||f.examples}</td>
            </tr>`;
          }).join('');
        }).join('')}
      </table>
    </div>

    <div class="card mt2">
      <h3>Tickets per Event by Format ${buTag('assumption')}</h3>
      <div class="sub mb">The core v6 addition: formats in the same band have vastly different volumes.</div>
      <table class="tbl mt">
        <tr><th>Band</th><th>Format</th><th class="num">Conservative</th><th class="num">Base</th><th class="num">Best</th><th>Source</th></tr>
        ${BU_BANDS.map(b=>(BU.meta.formats[b]||[]).map((f,i)=>`<tr style="${i===0?'border-top:2px solid '+BU_BAND_COLOR[b]:''}">
          <td style="border-left:3px solid ${BU_BAND_COLOR[b]};padding-left:10px">${i===0?'<b>'+BU.meta.band_label[b]+'</b>':''}</td>
          <td><b>${f.label}</b></td>
          <td class="num">${f.tickets[0].toLocaleString('en-IN')}</td>
          <td class="num">${f.tickets[1].toLocaleString('en-IN')}</td>
          <td class="num">${f.tickets[2].toLocaleString('en-IN')}</td>
          <td class="sub">${buTag('assumption')} until R2 (venue capacities)</td>
        </tr>`).join('')).join('')}
      </table>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Listings by Band (Kochi)</h3>
        <div class="ch" style="height:260px"><canvas id="ch-cat-bar"></canvas></div>
      </div>
      <div class="card">
        <h3>Platform Share Within Each Band</h3>
        <div class="sub mb">BMS + District dominate every band.</div>
        <div class="ch" style="height:260px"><canvas id="ch-cat-plat"></canvas></div>
      </div>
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
// 4. COMPETITIVE LANDSCAPE (unchanged from v5)
// ───────────────────────────────────────────────────────────
function renderCompete(el){
  const snap=BU.snapshot;
  el.innerHTML=`
    <div class="eyebrow mb">Section 4 of 8 — Competitive Landscape</div>
    <h1>Market Share First, Then Fees</h1>
    <p class="lead">BookMyShow and District carry most Kochi events. COFEE must compete on features, not just price.</p>

    <div class="card mt2">
      <h3>Fee Comparison (₹1,000 Ticket)</h3>
      <div class="ch" style="height:280px"><canvas id="ch-comp-fee"></canvas></div>
    </div>

    <div class="card mt2">
      <h3>Competitor Detail</h3>
      <table class="tbl mt">
        <tr><th>Platform</th><th>Tier</th><th>Organiser Fee</th><th>Buyer Fee</th><th>Positioning</th></tr>
        <tr style="background:var(--go3)"><td class="bold" style="color:var(--goT)">☕ COFEE Events</td><td>Tool</td><td>3% of ticket</td><td>3% added on top</td><td>Ticketing tool — no marketplace</td></tr>
        <tr><td class="bold">BookMyShow</td><td>Marketplace</td><td>Not published (est. ~10%+)</td><td>Convenience fee (varies)</td><td>Largest discovery platform</td></tr>
        <tr><td class="bold">District (Zomato)</td><td>Marketplace</td><td>Not published (per contract)</td><td>Convenience fee (varies)</td><td>Zomato cross-sell</td></tr>
        <tr><td class="bold">KonfHub Lite</td><td>Tool</td><td>2–2.5% + GST</td><td>Can pass to buyer</td><td>Tech events, UPI-only</td></tr>
        <tr><td class="bold">Razorpay Pages</td><td>Payment</td><td>2% + GST</td><td>None</td><td>Payment link, no ticketing</td></tr>
        <tr><td class="bold">DIY: UPI + Form</td><td>Free</td><td>0%</td><td>None</td><td>Most common method in Kerala</td></tr>
      </table>
    </div>

    <div class="card mt2" style="border:2px solid var(--amber);background:var(--amberS)">
      <h3 style="color:var(--amber)">⚠ The Real Competition Is Free</h3>
      <div class="sub mt">The biggest competitor isn't another ticketing platform — it's <b>WhatsApp + UPI (free)</b>. Most Kerala workshop organisers have never paid a ticketing fee. COFEE's 6% must be justified by features (QR check-in, analytics, repeat-buyer CRM).</div>
    </div>
  `;

  const compNames=['COFEE 6%','BMS (est.)','District (est.)','KonfHub Lite','Razorpay Pages','Cashfree (promo)','DIY UPI'];
  const compTakes=[60,120,100,30,23.6,0,0];
  const compColors=['#10B981','#8B5CF6','#8B5CF6','#3B82F6','#EF4444','#EF4444','#9CA3AF'];
  makeChart('ch-comp-fee',{type:'bar',
    data:{labels:compNames,datasets:[{data:compTakes,backgroundColor:compColors.map(c=>c+'55'),borderColor:compColors,borderWidth:2,borderRadius:6,barPercentage:.65}]},
    options:{...chartDefaults,scales:{x:{grid:{display:false},ticks:{font:{family:'Geist',size:10},maxRotation:45}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>'₹'+v,font:{family:'Geist Mono',size:11}}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 5. REVENUE MODEL (v6: format-level detail)
// ───────────────────────────────────────────────────────────
function renderRevenue(el){
  const cd=BU.cities[buCity], x=buX(), snap=BU.snapshot;
  const pr=BU.meta.pricing[buPricing];
  el.innerHTML=`
    <div class="eyebrow mb">Section 5 of 8 — Revenue Model</div>
    <h1>Revenue, Built by Format</h1>
    <p class="lead">Each band splits into formats with their own ticket volumes. The city total = Σ formats.</p>
    ${buControls({city:true,cas:true,pricing:true,scenario:true})}
    ${buScNote()}${buNote()}

    <div class="card mt2" style="border:2px solid var(--blue);background:var(--blueS)">
      <h3>Why the Numbers Look Like This</h3>
      <div class="grid g3 mt">
        ${BU_BANDS.map(b=>{
          const bp=_get_band_price_js(b);
          const rpt=bp*pr.keeps;
          return `<div class="kpi"><div class="eyebrow">${BU.meta.band_label[b]}</div>
            <div class="n num">₹${rpt.toFixed(0)}</div>
            <div class="l">COFEE earns per ticket (₹${bp} × ${buPct(pr.keeps,2)})</div>
            <div class="r">₹1 L/mo needs ${buN(100000/rpt,0)} tickets</div>
          </div>`;
        }).join('')}
      </div>
      <div class="sub mt">A ₹400 ticket earns ₹${(400*pr.keeps).toFixed(0)}. One mass event (3,000 × ₹499) earns ≈₹${buN(3000*499*pr.keeps/1000,0)}k. That equals dozens of 15-seat workshops.</div>
    </div>

    <div class="card mt2">
      <h3>Calculation Chain — Per Format <span class="tag bl">${cd.name} · ${BU.meta.case_label[buCase]}</span></h3>
      <div class="sub mb">Each format projects independently: pool × share → organisers → events → tickets → revenue.</div>
      <table class="tbl mt" style="font-size:12px">
        <tr><th>Band / Format</th><th class="num">Pool</th><th class="num">Open</th><th class="num">Targeted</th><th class="num">Conv</th><th class="num">Onboard Y1</th><th class="num">Ev/mo</th><th class="num">Tix/ev</th><th class="num">Rev/org/mo</th><th class="num">Y1 Rev</th></tr>
        ${BU_BANDS.map(b=>{
          const bx=x.bands[b];
          const fmts=Object.values(bx.formats);
          return fmts.map((fp,i)=>{
            const fi=fp.inputs;
            return `<tr style="${i===0?'border-top:2px solid '+BU_BAND_COLOR[b]:''}">
              <td style="border-left:3px solid ${BU_FMT_COLOR[fp.id]||BU_BAND_COLOR[b]};padding-left:10px"><b>${i===0?BU.meta.band_label[b]+' — ':''}</b>${fp.label}</td>
              <td class="num">${buN(fi.pool,1)}</td>
              <td class="num">${buPct(fi.open_share)}</td>
              <td class="num">${buN(fi.targeted,1)}</td>
              <td class="num">${buPct(fi.conversion)}</td>
              <td class="num">${buN(fi.onboarded_y1,1)}</td>
              <td class="num">${fi.events}</td>
              <td class="num">${fi.tickets.toLocaleString('en-IN')}</td>
              <td class="num">${bu$(fi.rev_org)}</td>
              <td class="num">${bu$(fp.y1.rev)}</td>
            </tr>`;
          }).join('');
        }).join('')}
        <tr style="background:var(--panel)"><td class="bold" colspan="5">City total</td><td class="num bold">${buN(x.total_onboarded_y1,1)}</td><td colspan="3"></td><td class="num bold">${bu$(x.y1.rev)}</td></tr>
      </table>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Y1 Tickets by Format</h3>
        <div class="ch" style="height:280px"><canvas id="ch-rev-fmt-tix"></canvas></div>
      </div>
      <div class="card">
        <h3>Y1 Revenue by Format</h3>
        <div class="ch" style="height:280px"><canvas id="ch-rev-fmt-rev"></canvas></div>
      </div>
    </div>

    <div class="card mt2">
      <h3>₹1,000 Ticket, Explained</h3>
      ${(()=>{const pay=1000*(1+pr.buyer); const pg=pay*BU.meta.pg; return `
      <div class="grid g4 mt">
        <div class="kpi"><div class="eyebrow">Buyer pays</div><div class="n num">₹${Math.round(pay)}</div><div class="l">₹1,000 + ${buPct(pr.buyer,1)} buyer fee</div></div>
        <div class="kpi"><div class="eyebrow">Organiser receives</div><div class="n num">₹${Math.round(1000*(1-pr.org))}</div><div class="l">₹1,000 − ${buPct(pr.org,1)} org fee</div></div>
        <div class="kpi"><div class="eyebrow">Payment cost (Cashfree)</div><div class="n num">₹${pg.toFixed(1)}</div><div class="l">1.95% of ₹${Math.round(pay)}</div></div>
        <div class="kpi go"><div class="eyebrow">COFEE keeps</div><div class="n num">₹${(1000*pr.keeps).toFixed(1)}</div><div class="l">${buPct(pr.keeps,2)} of the ticket</div></div>
      </div>
      <div class="sub mt">If 70% of payments are UPI (cost 0% to COFEE), effective keeps rises to ${buPct(pr.org+pr.buyer-BU.meta.pg*0.3*(1+pr.buyer),2)} — a ${buPct((pr.org+pr.buyer-BU.meta.pg*0.3*(1+pr.buyer))/pr.keeps-1)} increase. One email to CoFee finance settles this.</div>`;})()}
    </div>

    <div class="card mt2">
      <h3>Year-by-Year Detail</h3>
      <table class="tbl mt">
        <tr><th>Metric</th><th class="num">Y1</th><th class="num">Y2</th></tr>
        ${[['Onboarded','new',v=>buN(v,1)],['Events','events',v=>buN(v,0)],['Tickets','tickets',v=>buN(v,0)],['GMV','gmv',v=>bu$(v)],['Revenue','rev',v=>bu$(v)]
        ].map(([label,f,fmt])=>`<tr><td class="bold">${label}</td><td class="num">${fmt(x.y1[f])}</td><td class="num">${fmt(x.y2[f])}</td></tr>`).join('')}
        <tr><td>Ops + Marketing</td><td class="num" style="color:var(--red)">−${bu$((BU.meta.ops+BU.meta.mkt)*12)}</td><td class="num" style="color:var(--red)">−${bu$((BU.meta.ops+BU.meta.mkt)*12)}</td></tr>
        <tr><td>Acquisition</td><td class="num" style="color:var(--red)">−${bu$(x.y1.acq)}</td><td class="num" style="color:var(--red)">−${bu$(x.y2.acq)}</td></tr>
        <tr style="background:var(--panel)"><td class="bold">Operating P&L</td><td class="num bold" style="color:${x.y1.pl>=0?'var(--goT)':'var(--red)'}">${bu$(x.y1.pl)}</td><td class="num bold" style="color:${x.y2.pl>=0?'var(--goT)':'var(--red)'}">${bu$(x.y2.pl)}</td></tr>
      </table>
    </div>
  `;

  // Format charts
  const fmts=allFormats();
  const fmtData=fmts.map(f=>{
    const fp=x.bands[f.band].formats[f.id];
    return {label:f.label,tix:fp?fp.y1.tickets:0,rev:fp?fp.y1.rev:0,color:BU_FMT_COLOR[f.id]};
  }).filter(d=>d.tix>0||d.rev>0);

  makeChart('ch-rev-fmt-tix',{type:'bar',
    data:{labels:fmtData.map(d=>d.label),datasets:[{data:fmtData.map(d=>d.tix),backgroundColor:fmtData.map(d=>d.color+'88'),borderColor:fmtData.map(d=>d.color),borderWidth:2,borderRadius:6,barPercentage:.65}]},
    options:{...chartDefaults,scales:{x:{grid:{display:false},ticks:{font:{size:10},maxRotation:30}},y:{beginAtZero:true,grid:{color:'#E3E6EA'},ticks:{font:{family:'Geist Mono',size:11}}}}}
  });
  makeChart('ch-rev-fmt-rev',{type:'bar',
    data:{labels:fmtData.map(d=>d.label),datasets:[{data:fmtData.map(d=>d.rev),backgroundColor:fmtData.map(d=>d.color+'88'),borderColor:fmtData.map(d=>d.color),borderWidth:2,borderRadius:6,barPercentage:.65}]},
    options:{...chartDefaults,scales:{x:{grid:{display:false},ticks:{font:{size:10},maxRotation:30}},y:{beginAtZero:true,grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });
}

// helper for JS-side band price
function _get_band_price_js(b){
  const snap=BU.snapshot;
  return snap&&snap.bands[b]?snap.bands[b].median:({low:400,mid:899,high:2500}[b]);
}

// ───────────────────────────────────────────────────────────
// 6. MONTHLY PROJECTION (v6: format stacking + scenario toggle)
// ───────────────────────────────────────────────────────────
function renderMonthly(el){
  const cd=BU.cities[buCity], x=buX(), rows=x.rows;
  const s=cd.seas, avg=a=>a.reduce((p,q)=>p+q,0)/a.length;
  const winter=avg([s[10],s[11],s[0],s[1]]), summer=avg([s[2],s[3],s[4]]), monsoon=avg([s[5],s[6],s[7],s[8]]);
  const first=rows.find(r=>r.pl>=0);

  // Build format keys for stacked chart
  const fmtKeys=[];
  BU_BANDS.forEach(b=>(BU.meta.formats[b]||[]).forEach(f=>fmtKeys.push({key:`rev_${b}_${f.id}`,label:f.label,color:BU_FMT_COLOR[f.id],band:b})));

  // Tickets needed for break-even (from band with lowest price)
  const beInv=x.breakeven_inversion||{};
  const cheapest=BU_BANDS.reduce((best,b)=>{const bi=beInv[b];return bi&&bi.tickets_needed_monthly&&(!best||bi.tickets_needed_monthly<best.n)?{b,n:bi.tickets_needed_monthly}:best;},null);

  el.innerHTML=`
    <div class="eyebrow mb">Section 6 of 8 — Monthly Projection</div>
    <h1>${cd.name}: Month by Month</h1>
    <p class="lead">24-month projection by format. Revenue = Σ formats (organisers × events × tickets × price × COFEE keeps). Costs shown separately.</p>
    ${buControls({city:true,cas:true,pricing:true,scenario:true})}
    ${buScNote()}${buNote()}

    <div class="grid g5 mt">
      <div class="kpi"><div class="eyebrow">Targeted Y1</div><div class="n num">${buN(x.total_targeted,0)}</div><div class="l">Across all formats</div></div>
      <div class="kpi"><div class="eyebrow">Onboarded Y1</div><div class="n num">${buN(x.total_onboarded_y1,1)}</div><div class="l">${buN(x.active_m12,1)} selling at m12</div></div>
      <div class="kpi"><div class="eyebrow">Events Y1</div><div class="n num">${buN(x.y1.events,0)}</div><div class="l">of ${buN(x.y1.city_events,0)} in ${cd.name}</div></div>
      <div class="kpi"><div class="eyebrow">Tickets Y1</div><div class="n num">${buN(x.y1.tickets,0)}</div><div class="l">${bu$(x.y1.gmv)} GMV</div></div>
      <div class="kpi ${x.y1.pl>=0?'go':'rd'}"><div class="eyebrow">Revenue Y1</div><div class="n num">${bu$(x.y1.rev)}</div><div class="l">P&L ${bu$(x.y1.pl)}</div><div class="r">First profit: ${first?first.month+' Y'+first.year:'none in 24mo'}</div></div>
    </div>

    <div class="card mt2">
      <h3>Monthly Revenue by Format (Stacked)</h3>
      <div class="sub mb">Monthly cost as dashed line. Break-even tickets (${cheapest?buN(cheapest.n,0)+'/mo at ₹'+_get_band_price_js(cheapest.b):'—'}) as dotted line on tickets axis.</div>
      <div class="ch" style="height:300px"><canvas id="ch-mo-rev-fmt"></canvas></div>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Monthly Tickets vs Break-Even</h3>
        <div class="sub mb">Solid = actual tickets. Dashed = tickets needed to cover ₹${buN((BU.meta.ops+BU.meta.mkt)/1000,0)}k/mo fixed costs.</div>
        <div class="ch" style="height:260px"><canvas id="ch-mo-tix-be"></canvas></div>
      </div>
      <div class="card">
        <h3>Revenue Range: Conservative – Base – Best</h3>
        <div class="ch" style="height:260px"><canvas id="ch-mo-range"></canvas></div>
      </div>
    </div>

    <div class="card mt2">
      <h3>Cumulative P&L</h3>
      <div class="ch" style="height:260px"><canvas id="ch-mo-cum"></canvas></div>
    </div>

    <div class="card mt2">
      <h3>Full 24-Month Table</h3>
      <div class="sub">${cd.name} · ${BU.meta.case_label[buCase]} · ${BU.meta.pricing[buPricing].label} · ${BU.meta.scenario_label[buScenario]}</div>
      <div style="overflow-x:auto"><table class="tbl mt" style="font-size:12px">
        <tr><th>Month</th><th class="num">Factor</th><th class="num">Selling</th><th class="num">Events</th><th class="num">Tickets</th><th class="num">GMV</th><th class="num">Revenue</th><th class="num">Cost</th><th class="num">P&L</th><th class="num">Cum.</th><th>Why</th></tr>
        ${rows.map(r=>`<tr style="${r.pl>=0?'background:var(--go3)':''}">
          <td class="bold">${r.month} Y${r.year}</td>
          <td class="num">${r.season.toFixed(2)}</td>
          <td class="num bold">${r.active.toFixed(1)}</td>
          <td class="num">${r.events.toFixed(1)}</td>
          <td class="num">${buN(r.tickets,0)}</td>
          <td class="num">${bu$(r.gmv)}</td>
          <td class="num">${bu$(r.rev)}</td>
          <td class="num">${bu$(r.cost)}</td>
          <td class="num" style="color:${r.pl>=0?'var(--goT)':'var(--red)'}">${bu$(r.pl)}</td>
          <td class="num">${bu$(r.cum)}</td>
          <td class="sub" style="max-width:140px;font-size:11px">${BU.meta.season_why[r.month]||''}</td>
        </tr>`).join('')}
      </table></div>
    </div>
  `;

  const lab=rows.map(r=>r.month+' Y'+r.year);
  const legend={display:true,position:'top',labels:{font:{family:'Geist',size:10},usePointStyle:true,pointStyleWidth:8}};
  const money={grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}};

  // Stacked revenue by format
  const fmtDatasets=fmtKeys.filter(fk=>rows.some(r=>(r[fk.key]||0)>0)).map(fk=>({
    label:fk.label, data:rows.map(r=>r[fk.key]||0),
    backgroundColor:fk.color+'88', borderColor:fk.color, borderWidth:1, borderRadius:2, stack:'rev'
  }));
  fmtDatasets.push({type:'line',label:'Monthly cost',data:rows.map(r=>r.cost),borderColor:'#EF4444',borderDash:[5,3],tension:.3,pointRadius:0,stack:false});

  makeChart('ch-mo-rev-fmt',{type:'bar',
    data:{labels:lab,datasets:fmtDatasets},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend,tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9},maxRotation:45}},y:{beginAtZero:true,...money,stacked:true}}}
  });

  // Tickets vs break-even
  const midBe=beInv.mid?beInv.mid.tickets_needed_monthly:null;
  makeChart('ch-mo-tix-be',{type:'line',
    data:{labels:lab,datasets:[
      {label:'Tickets/month',data:rows.map(r=>r.tickets),borderColor:'#8B5CF6',backgroundColor:'#8B5CF622',fill:true,tension:.3,pointRadius:2},
      ...(midBe?[{label:'Break-even (mid band)',data:rows.map(()=>midBe),borderColor:'#EF4444',borderDash:[6,4],pointRadius:0}]:[])
    ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend},
      scales:{x:{grid:{display:false},ticks:{font:{size:9},maxRotation:45}},y:{beginAtZero:true,grid:{color:'#E3E6EA'}}}}
  });

  // Range chart
  const consRows=buProj().conservative[buPricing].rows;
  const bestRows=buProj().best[buPricing].rows;
  makeChart('ch-mo-range',{type:'line',
    data:{labels:lab,datasets:[
      {label:'Best (unlikely)',data:bestRows.map(r=>r.rev),borderColor:'#94A3B8',borderDash:[4,3],tension:.3,pointRadius:0,fill:false},
      {label:'Base',data:rows.map(r=>r.rev),borderColor:'#3B82F6',tension:.3,pointRadius:2,fill:false,borderWidth:2},
      {label:'Conservative',data:consRows.map(r=>r.rev),borderColor:'#EF4444',borderDash:[4,3],tension:.3,pointRadius:0,fill:false},
    ]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend,tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9},maxRotation:45}},y:{beginAtZero:true,...money}}}
  });

  // Cumulative P&L
  makeChart('ch-mo-cum',{type:'line',
    data:{labels:lab,datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],data:buProj()[k][buPricing].rows.map(r=>r.cum),borderColor:BU_CASE_COLOR[k],borderDash:k==='best'?[5,3]:[],tension:.3,pointRadius:0,borderWidth:2}))},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend,tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 7. BREAK-EVEN (v6: spend→tickets calculator + ceiling table)
// ───────────────────────────────────────────────────────────
function renderBreakEven(el){
  const cd=BU.cities[buCity], x=buX();
  const beInv=x.breakeven_inversion||{};
  const ceil=x.ceiling||[];
  const P=['6','5','4'];
  const beCell=x2=>{if(!x2.breakeven||x2.breakeven>x2.total_targeted*3)return'<span style="color:var(--red)">not reachable</span>';return buN(x2.breakeven,1)+'<div class="sub">'+buPct(x2.breakeven_conv)+' of '+buN(x2.total_targeted,0)+' targeted</div>';};

  el.innerHTML=`
    <div class="eyebrow mb">Section 7 of 8 — Break-Even Analysis</div>
    <h1>${cd.name}: Spend → Tickets Needed</h1>
    <p class="lead">How many tickets per month does COFEE need to cover ₹${buN((BU.meta.ops+BU.meta.mkt)/1000,0)}k/mo in fixed costs?</p>
    ${buControls({city:true,cas:true,pricing:true,scenario:true})}
    ${buScNote()}

    <div class="card mt2" style="border:2px solid var(--blue);background:var(--blueS)">
      <h3>Spend → Tickets Needed Calculator</h3>
      <div class="sub mb">Monthly spend ₹${buN(BU.meta.ops+BU.meta.mkt,0)} ÷ (median price × COFEE keeps ${buPct(BU.meta.pricing[buPricing].keeps,2)})</div>
      <table class="tbl mt">
        <tr><th>Band</th><th class="num">Median ₹</th><th class="num">COFEE per ticket</th><th class="num">Tickets/mo needed</th><th>Format mix to reach it</th></tr>
        ${BU_BANDS.map(b=>{
          const bi=beInv[b]||{};
          return `<tr style="border-left:3px solid ${BU_BAND_COLOR[b]}">
            <td style="padding-left:10px"><b>${BU.meta.band_label[b]}</b></td>
            <td class="num">₹${bi.price||'—'}</td>
            <td class="num">₹${bi.rev_per_ticket||'—'}</td>
            <td class="num bold">${bi.tickets_needed_monthly?buN(bi.tickets_needed_monthly,0):'—'}</td>
            <td class="sub">${(bi.format_mix||[]).map(m=>`${m.events_needed} ${m.label} event${m.events_needed>1?'s':''} (${m.tickets_per_event} tix each, ${m.orgs_needed} org${m.orgs_needed>1?'s':''})`).join(' + ')}</td>
          </tr>`;
        }).join('')}
      </table>
    </div>

    <div class="card mt2" style="border:2px solid ${ceil.some(c=>c.flagged)?'var(--red)':'var(--go)'};background:${ceil.some(c=>c.flagged)?'var(--redS)':'var(--go3)'}">
      <h3>${ceil.some(c=>c.flagged)?'⚠':'✓'} Category Ceiling Check</h3>
      <div class="sub mb">COFEE's Y1 ticket value as a share of each category's annual market. ${buTag('assumption')} Red if &gt; 25% — the model assumes more tickets than the category likely holds.</div>
      <table class="tbl mt">
        <tr><th>Category</th><th class="num">COFEE Y1 GMV</th><th class="num">Category Annual</th><th class="num">Share</th><th>Status</th></tr>
        ${ceil.map(c=>`<tr style="${c.flagged?'background:var(--redS)':''}${c.band==='all'?';border-top:2px solid var(--ink)':''}">
          <td class="bold">${c.label}</td>
          <td class="num">${bu$(c.cofee_y1_gmv)}</td>
          <td class="num">${bu$(c.category_annual_gmv)}</td>
          <td class="num bold" style="color:${c.flagged?'var(--red)':c.share_pct>10?'var(--amber)':'var(--goT)'}">${c.share_pct.toFixed(1)}%</td>
          <td>${c.flagged?'<span class="tag rd">⚠ Exceeds 25%</span>':c.share_pct>10?'<span class="tag am">Watch</span>':'<span class="tag go">OK</span>'}</td>
        </tr>`).join('')}
      </table>
      <div class="sub mt">Source: ${ceil[0]?ceil[0].source:'feasibility-verdict.md § 2'}. These are Kerala-wide category totals; COFEE's Y1 is for one city.</div>
    </div>

    <div class="card mt2">
      <h3>Break-Even by Case and Fee (Organisers Needed)</h3>
      <table class="tbl mt">
        <tr><th>Fee</th>${BU_CASES.map(k=>`<th class="num">${BU.meta.case_label[k]}</th>`).join('')}</tr>
        ${P.map(p=>`<tr><td class="bold">${BU.meta.pricing[p].label}<div class="sub">keeps ${buPct(BU.meta.pricing[p].keeps,2)}</div></td>${BU_CASES.map(k=>`<td class="num">${beCell(buX(buCity,k,p))}</td>`).join('')}</tr>`).join('')}
      </table>
    </div>

    <div class="grid g2 mt2">
      <div class="card">
        <h3>Outcome Grid: Pool × Case (3% + 3%, ${BU.meta.scenario_label[buScenario]})</h3>
        <div class="sub mb">${cd.pool.status}. Green = cumulative profit by month 24.</div>
        <table class="tbl mt">
          <tr><th>Pool</th>${BU_CASES.map(k=>`<th>${BU.meta.case_label[k]}</th>`).join('')}</tr>
          ${[0,1,2].map(pi=>{const g=cd.grid.filter(r=>r.pool_idx===pi&&r.scenario===buScenario);if(!g.length)return'';return`<tr><td class="bold">${g[0].pool}</td>${BU_CASES.map(k=>{const r=g.find(r2=>r2.case===k);if(!r)return'<td>—</td>';return`<td style="background:${r.cum24>=0?'var(--go3)':'var(--redS)'}">${bu$(r.cum24)}<div class="sub">Y1 rev ${bu$(r.y1_rev)} · ${r.first_profit?'profit from m'+r.first_profit:'no profit'}</div></td>`;}).join('')}</tr>`;}).join('')}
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
        ${(()=>{const b=x; return [
          ['Enough organisers convert',`Base needs ${b.breakeven?buN(b.breakeven,0):'—'} selling; ${b.breakeven_conv?buPct(b.breakeven_conv):'—'} of ${buN(b.total_targeted,0)} targeted. Test: pilot.`],
          ['Volume formats drive it',`Show/performance and mass-entry produce most tickets. Without them, workshops alone yield ₹${bu$(x.bands.mid.formats.workshop?x.bands.mid.formats.workshop.y1.rev:0)}/yr.`],
          ['The fee holds at 6%',`At 4% keeps ${buPct(BU.meta.pricing['4'].keeps,2)} and revenue drops proportionally.`],
          ['UPI margin is real','If CoFee Connect UPI cost is 0% and 70% of payments are UPI, COFEE keeps ~5.4% instead of ~4%. One email settles this.'],
        ].map(([h,t])=>`<div class="kpi"><div class="n" style="font-size:15px">${h}</div><div class="l">${t}</div></div>`).join('');})()}
      </div>
    </div>
  `;

  makeChart('ch-be-cum',{type:'line',
    data:{labels:buProj().base['6'].rows.map(r=>r.month+' Y'+r.year),
      datasets:BU_CASES.map(k=>({label:BU.meta.case_label[k],data:buProj()[k]['6'].rows.map(r=>r.cum),borderColor:BU_CASE_COLOR[k],borderDash:k==='best'?[5,3]:[],tension:.3,pointRadius:0,borderWidth:2}))},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'top',labels:{font:{family:'Geist',size:10.5},usePointStyle:true,pointStyleWidth:8}},tooltip:{...chartDefaults.plugins.tooltip,callbacks:{label:c=>c.dataset.label+': '+bu$(c.raw)}}},
      scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'#E3E6EA'},ticks:{callback:v=>bu$(v),font:{family:'Geist Mono',size:11}}}}}
  });
}

// ───────────────────────────────────────────────────────────
// 8. RISKS (updated for v6)
// ───────────────────────────────────────────────────────────
const RISKS=[
  {id:'R1',cat:'Conversion',risk:'Conversion is unmeasured. The model assumes 12–20% convert per format. If conversion is 6%, revenue halves.',likelihood:'High',impact:'Critical',question:'What conversion does the pilot measure?'},
  {id:'R2',cat:'Distribution',risk:'COFEE has no buyer traffic. Organisers must bring their own audience. This is permanent unless COFEE builds a consumer app.',likelihood:'Certain',impact:'High',question:'Do organisers sell the same volume on COFEE as via Instagram?'},
  {id:'R3',cat:'Volume assumptions',risk:'Tickets per event (40 for small rooms, 1,500 for mass entry) are unsourced assumptions. R2 (venue capacities) has not been done.',likelihood:'Certain',impact:'High',question:'What are actual tickets sold per event?'},
  {id:'R4',cat:'Undercut unquantified',risk:'Neither BMS nor District publishes organiser commission. The "2% vs 5–7%" claim cannot be verified.',likelihood:'High',impact:'High',question:'What do organisers actually pay today?'},
  {id:'R5',cat:'Format mix',risk:'The model splits organisers into 7 formats based on snapshot keyword matching. The actual format mix may differ, changing revenue heavily.',likelihood:'High',impact:'Medium',question:'Manual classification of 90 events would settle this.'},
  {id:'R6',cat:'High-band lock-in',risk:'BMS/District hold 88% of ₹1,500+ listings. Even in the volume scenario, high band contributes little.',likelihood:'Certain',impact:'Medium',question:'Can COFEE win any high-band organisers?'},
  {id:'R7',cat:'Ceiling',risk:'The best case exceeds 25% of some categories — it needs more tickets than the market likely generates.',likelihood:'Medium',impact:'Medium',question:'Which categories can sustain the volume?'},
  {id:'R8',cat:'PG margin unknown',risk:'CoFee Connect\'s real UPI cost decides how much COFEE keeps. Placeholder is 1.95%. If UPI is 0%, revenue rises ~35%.',likelihood:'Medium',impact:'Critical',question:'What is CoFee Connect\'s actual UPI cost?'},
  {id:'R9',cat:'Snapshot bias',risk:'Events snapshot is one December day. NYE inflates the High band. R4 (weekly snapshots) corrects this.',likelihood:'Certain',impact:'Medium',question:'How do bands look in Feb/Mar/Jun?'},
];

function renderRisks(el){
  const likColors={Certain:'rd',High:'rd',Medium:'am',Low:'go'};
  const impColors={Critical:'rd',High:'rd',Medium:'am',Low:'go'};
  el.innerHTML=`
    <div class="eyebrow mb">Section 8 of 8 — Risk Assessment</div>
    <h1>What Could Go Wrong</h1>
    <p class="lead">${RISKS.length} risks. Rewritten for the v6 format-based model.</p>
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
    <div class="card mt2">
      <h3>Risk Heat Map</h3>
      <div class="ch" style="height:280px"><canvas id="ch-risk-map"></canvas></div>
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
