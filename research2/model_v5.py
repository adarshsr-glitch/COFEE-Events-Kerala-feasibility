"""
COFEE Events: bottom-up revenue model v5 — three price bands, Kochi + Bengaluru only.

Each city is modelled as three independent bands (Low / Mid / High), each with its own
organisers, open share, capacity, price and conversion.  The city total = sum of three bands.

Revenue in a month (per band) =
    active organisers × events per org × seasonal factor × capacity × fill × median price × COFEE keeps

Run:  python3 research2/model_v5.py   (writes cofee-skill-events/data/bottomup_v5.json)
"""
import csv, json, math, os, re, statistics as st
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT  = os.path.join(HERE, '..', 'cofee-skill-events', 'data', 'bottomup_v5.json')
SNAP = os.path.join(HERE, '..', 'research_notes', 'COFEE Events Kerala viability', 'events_snapshot.csv')

MONTHS   = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
PG       = 0.0195          # Cashfree published payment cost
OPS      = 10000           # monthly support + admin (assumption)
MKT      = 5000            # monthly paid marketing / ads (assumption)
PRICING  = {'6':(0.03,0.03), '5':(0.025,0.025), '4':(0.02,0.02)}
PRICING_LABEL = {'6':'3% + 3% = 6%', '5':'2.5% + 2.5% = 5%', '4':'2% + 2% = 4%'}
CASES    = ['conservative','base','best']
CASE_LABEL = {'conservative':'Conservative', 'base':'Base', 'best':'Best case (unlikely)'}
BANDS    = ['low','mid','high']
BAND_LABEL = {'low':'Low (under ₹500)', 'mid':'Mid (₹500–₹1,499)', 'high':'High (₹1,500+)'}
BAND_RANGE = {'low':'under ₹500', 'mid':'₹500–₹1,499', 'high':'₹1,500 and over'}
BAND_COLOR = {'low':'#3B82F6', 'mid':'#8B5CF6', 'high':'#F59E0B'}

def keeps(p):
    fo, fb = PRICING[p]
    return fo + fb - PG * (1 + fb)

# ── Read Kochi events snapshot and compute band statistics ──
def read_snapshot():
    if not os.path.exists(SNAP):
        return None
    rows = list(csv.DictReader(open(SNAP)))
    ern = [r for r in rows if r.get('district','') in ('Ernakulam','Ernakulam (by AllEvents city page)')]
    priced = []
    for r in ern:
        pm = (r.get('price_min','') or '').strip().replace(',','')
        if pm and float(pm) > 0:
            r['_price'] = float(pm)
            priced.append(r)
    def band_of(p):
        if p < 500: return 'low'
        if p < 1500: return 'mid'
        return 'high'
    for r in priced:
        r['_band'] = band_of(r['_price'])
    stats = {}
    all_prices = [r['_price'] for r in priced]
    stats['total_ern'] = len(ern)
    stats['total_priced'] = len(priced)
    stats['median_all'] = round(st.median(all_prices))
    stats['p25_all'] = round(st.quantiles(all_prices, n=4)[0])
    stats['p75_all'] = round(st.quantiles(all_prices, n=4)[2])
    stats['bands'] = {}
    for b in BANDS:
        bp = [r for r in priced if r['_band'] == b]
        prices = [r['_price'] for r in bp]
        plat = Counter()
        cats = Counter()
        for r in bp:
            p_name = r.get('platform','').split(' (')[0] if '(' in r.get('platform','') else r.get('platform','')
            plat[p_name] += 1
            cats[r.get('category','')] += 1
        bms_dist = plat.get('BookMyShow',0) + plat.get('District',0)
        total = len(bp)
        stats['bands'][b] = dict(
            n=total,
            median=round(st.median(prices)) if prices else 0,
            p25=round(st.quantiles(prices, n=4)[0]) if len(prices) >= 4 else (round(min(prices)) if prices else 0),
            p75=round(st.quantiles(prices, n=4)[2]) if len(prices) >= 4 else (round(max(prices)) if prices else 0),
            bms_dist_pct=round(bms_dist/total*100) if total else 0,
            platform_counts=dict(plat.most_common(5)),
            top_categories=[c for c,_ in cats.most_common(5)],
        )
    named = set(r.get('organiser','').strip() for r in ern if r.get('organiser','').strip())
    stats['distinct_organisers'] = len(named)
    stats['captured_on'] = ern[0].get('captured_on','') if ern else ''
    return stats

# ── Seasonality: average across all segments for Kochi & Bengaluru ──
def seasonality(city):
    acc = {m: [] for m in range(1,13)}
    for r in csv.DictReader(open(os.path.join(HERE, 'seasonality.csv'))):
        if r['city'] == city:
            acc[int(r['month'])].append(float(r['index']))
    return [round(sum(v)/len(v), 2) for _, v in sorted(acc.items())]

# ── Organiser evidence from orgs_*.csv ──
def evidence(city):
    path = os.path.join(HERE, f'orgs_{city}.csv')
    rows = list(csv.DictReader(open(path)))
    prices, ev = [], []
    for r in rows:
        nums = [int(x.replace(',','')) for x in re.findall(r'\d[\d,]*', r.get('ticket_price_inr') or '')]
        nums = [n for n in nums if 200 <= n <= 10000]
        if nums: prices.append(min(nums))
        e = (r.get('events_last_90d') or '').strip()
        if e.isdigit() and int(e) > 0: ev.append(int(e))
    return dict(rows=len(rows), price_n=len(prices),
                price_median=round(st.median(prices)),
                price_p25=round(st.quantiles(prices, n=4)[0]) if len(prices) >= 4 else min(prices),
                price_p75=round(st.quantiles(prices, n=4)[2]) if len(prices) >= 4 else max(prices),
                events_n=len(ev), events90_median=st.median(ev),
                events90_mean=round(sum(ev)/len(ev), 2))

# ── City + band configuration ──
# Kochi snapshot band splits: low 18.3%, mid 63.8%, high 17.9%
# Bengaluru: no all-events snapshot yet; use Kochi splits flagged "not yet measured"
BAND_SHARE_KOCHI = {'low': 0.183, 'mid': 0.638, 'high': 0.179}
BAND_SHARE_BLR   = {'low': 0.183, 'mid': 0.638, 'high': 0.179}  # copied from Kochi until R5

# Open share per band: fraction of band's organisers open to COFEE (not locked to BMS/District)
# From snapshot: low 2% not on BMS/District, mid 1%, high 12% — but these only count LISTED events.
# Off-platform organisers (Instagram, WhatsApp, UPI) are invisible. The open share accounts for them.
OPEN_SHARE = {
    'low':  dict(values=[0.25, 0.35, 0.50], label='assumption',
                 basis='Snapshot: 98% of low-band priced listings are on BMS/District, but many small events '
                       '(standup, fitness, 5k runs) sell via Instagram/UPI and are invisible to scraping. '
                       'R3 (off-platform count) replaces this.'),
    'mid':  dict(values=[0.35, 0.45, 0.60], label='assumption',
                 basis='Snapshot: 99% of mid-band priced listings are on BMS/District, but arts/crafts '
                       'workshops have the highest Instagram/DM booking share (orgs_kochi.csv: 3 of 9 arts '
                       'organisers use own site or DM). R3 replaces this.'),
    'high': dict(values=[0.05, 0.10, 0.20], label='assumption',
                 basis='Snapshot: 88% of high-band priced listings are on BMS/District. '
                       'NYE and concerts are BMS/District\'s core offering. Very few organisers sell '
                       'high-price events independently. R3 replaces this.'),
}

# Capacity per band (median venue capacity): assumption until R2
CAPACITY = {
    'low':  dict(values=[30, 50, 80], label='assumption',
                 basis='Low band: standup comedy clubs 40–80 seats, fitness sessions 20–40, '
                       '5k runs 50–200. No Kochi venue capacities sourced. R2 replaces this.'),
    'mid':  dict(values=[12, 20, 30], label='assumption',
                 basis='Mid band: art workshops at cafes 8–20, theatre 50–200, culture events 20–50. '
                       'Weighted toward workshops (71 of 153 listings). '
                       'orgs_kochi.csv shows 8, 15, 15, 20 for workshops (n=4). R2 replaces this.'),
    'high': dict(values=[100, 200, 400], label='assumption',
                 basis='High band: NYE at resorts 100–300, concerts 500–2,000+, parties 100–500. '
                       '22 of 43 high-band listings are NYE. No Kochi venue capacities sourced. R2 replaces this.'),
}

# Per-band parameters that vary by case (all unmeasured)
BAND_PARAMS = {
    'conversion': {
        'low':  dict(conservative=0.06, base=0.12, best=0.20),
        'mid':  dict(conservative=0.08, base=0.15, best=0.25),
        'high': dict(conservative=0.03, base=0.06, best=0.12),
        'label': 'assumption',
        'basis': 'Share of targeted organisers who end up selling on COFEE. Cold Meta-ad benchmarks give '
                 'about 6% (20% leads × 30% activate; funnel_benchmarks.md). High band is lowest: those '
                 'organisers get the most from BMS/District and have the least reason to switch. '
                 'The pilot measures it.',
    },
    'events': {
        'low':  dict(conservative=0.8, base=1.5, best=2.5),
        'mid':  dict(conservative=0.5, base=1.0, best=1.5),
        'high': dict(conservative=0.2, base=0.5, best=1.0),
        'label': 'assumption',
        'basis': 'Events per organiser per month (before seasonal factor). Low band (standup, fitness) '
                 'runs more frequently. High band (NYE, concerts) is episodic. Dated listings show '
                 '~0.5–0.6/mo for workshops (a floor). R4 (repeated snapshots) replaces this.',
    },
    'fill': {
        'low':  dict(conservative=0.50, base=0.65, best=0.80),
        'mid':  dict(conservative=0.60, base=0.75, best=0.90),
        'high': dict(conservative=0.50, base=0.70, best=0.85),
        'label': 'assumption',
        'basis': 'Share of capacity sold. No listing shows seats sold. One workshop shows "sold out". '
                 'R2 (venue capacities + attendance) replaces this.',
    },
    'churn': {
        'low':  dict(conservative=0.06, base=0.04, best=0.02),
        'mid':  dict(conservative=0.05, base=0.03, best=0.02),
        'high': dict(conservative=0.08, base=0.05, best=0.03),
        'label': 'benchmark',
        'basis': 'Monthly share of organisers who stop for good. Small-business software loses 3–7% a month '
                 '(funnel_benchmarks.md §4). High band is highest churn: episodic organisers may '
                 'do one NYE event and not return.',
    },
    'cac': {
        'low':  dict(conservative=3000, base=1500, best=800),
        'mid':  dict(conservative=5000, base=2000, best=1000),
        'high': dict(conservative=8000, base=4000, best=2000),
        'label': 'benchmark',
        'basis': 'Cost to win one organiser = cost per lead ÷ share who run an event. High-band '
                 'organisers (venues, promoters) need direct sales effort → higher CAC.',
    },
}

SEASON_WHY = {
    'Jan':'New Year resolutions (fitness peak); professional upskilling before fiscal year end',
    'Feb':'Pre-FY budget spend; Biennale running; Valentine events',
    'Mar':'Board exams; fiscal year close freezes L&D budgets',
    'Apr':'Kerala school vacation starts; Vishu; kids\' workshops up',
    'May':'Peak vacation (family/kids); arts & hobby peak; heat limits outdoor',
    'Jun':'SW monsoon onset (~1 Jun); lowest outdoor; some indoor continues',
    'Jul':'Heavy monsoon; lowest event volume',
    'Aug':'Late monsoon; moderate pickup; college semester starts',
    'Sep':'Onam; household spend diverts to festival; mixed signal',
    'Oct':'Post-monsoon recovery; Dussehra/Diwali buildup',
    'Nov':'Event season opens — festivals, concerts, holiday workshops',
    'Dec':'Peak — NYE, Christmas, Biennale, tourist season for Fort Kochi',
}

CITY_CFG = {
    'kochi': dict(
        name='Kochi',
        pool=dict(values=[100, 200, 400], label='assumption',
                  status='Estimate, not yet counted (all events)',
                  source='Snapshot: 316 Ernakulam listings, 14 named organisers (11 Dec 2026). '
                         'Web search is judged to see 10–15% → 100–200. 400 if coverage is worse. '
                         'Wider than workshop-only pool (v4: 55–220). R1 replaces this.'),
        band_share=BAND_SHARE_KOCHI,
        band_share_label='counted',
        band_share_source='events_snapshot.csv: 44 low / 153 mid / 43 high of 240 priced Ernakulam listings (11 Dec 2026).',
    ),
    'bengaluru': dict(
        name='Bengaluru',
        pool=dict(values=[200, 400, 800], label='assumption',
                  status='Estimate, not yet counted (all events)',
                  source='ohblr.in listed 392 Bengaluru events on 17 Dec 2026; workshop sample has 73 organisers. '
                         'All-events pool estimated 2× Kochi (larger metro). R1+R5 replace this.'),
        band_share=BAND_SHARE_BLR,
        band_share_label='assumption',
        band_share_source='Copied from Kochi snapshot; Bengaluru has no all-events snapshot yet (R5).',
    ),
}

# ── Projection per city × band × case × pricing ──
def project_band(city, band, case, pricing='6', pool_override=None, months=24):
    cfg = CITY_CFG[city]
    seas = seasonality(cfg['name'])
    total_pool = pool_override if pool_override is not None else cfg['pool']['values'][1]
    band_pool = round(total_pool * cfg['band_share'][band])
    bp = BAND_PARAMS
    conv   = bp['conversion'][band][case]
    ev_mo  = bp['events'][band][case]
    fill   = bp['fill'][band][case]
    churn  = bp['churn'][band][case]
    cac    = bp['cac'][band][case]
    os_idx = {'conservative':0, 'base':1, 'best':2}[case]
    open_s = OPEN_SHARE[band]['values'][os_idx]
    cap    = CAPACITY[band]['values'][os_idx]
    targeted = round(band_pool * open_s, 1)
    snap = read_snapshot()
    price  = snap['bands'][band]['median'] if snap and city == 'kochi' else {
        'low': 400, 'mid': 1399, 'high': 2500
    }.get(band, 899)
    # Bengaluru: use Kochi prices until R5
    if city == 'bengaluru' and snap:
        price = snap['bands'][band]['median']
    tickets = cap * fill
    k = keeps(pricing)
    active = 0.0
    remaining = targeted
    rows = []
    for m in range(months):
        s = seas[m % 12]
        if m < 12:
            tgt = targeted / 12
            new = tgt * conv
        else:
            tgt = remaining / 12
            new = tgt * conv / 2
        remaining -= new if m < 12 else 0
        lost = active * churn
        active = active - lost + new
        events = active * ev_mo * s
        tix = events * tickets
        gmv = tix * price
        rev = gmv * k
        acq = new * cac
        cost_m = acq  # band-level: only acquisition; ops and mkt are at city level
        city_events = band_pool * ev_mo * s
        rows.append(dict(
            m=m+1, month=MONTHS[m%12], year=1 if m<12 else 2, season=round(s,2),
            targeted=round(tgt,2), new=round(new,3), lost=round(lost,3), active=round(active,3),
            events=round(events,2), city_events=round(city_events,1),
            tickets=round(tix,1), gmv=round(gmv), rev=round(rev), acq=round(acq), cost=round(cost_m),
        ))
    Y = lambda y, f: sum(r[f] for r in rows if r['year']==y)
    rev_org = ev_mo * tickets * price * k
    net_org = rev_org - churn * cac
    be = round(0 / net_org, 1) if net_org <= 0 else None  # band-level break-even not meaningful (ops at city)
    return dict(
        band=band, band_label=BAND_LABEL[band],
        inputs=dict(
            pool=band_pool, open_share=open_s, targeted=round(targeted,1),
            conversion=conv, onboarded_y1=round(targeted*conv, 1),
            events=ev_mo, capacity=cap, fill=fill, tickets=round(tickets,1),
            price=price, keeps=round(k,4), churn=churn, cac=cac,
            gmv_org=round(ev_mo*tickets*price), rev_org=round(rev_org),
        ),
        y1={f: round(Y(1,f)) for f in ['gmv','rev','cost','acq','events','tickets','city_events','new']},
        y2={f: round(Y(2,f)) for f in ['gmv','rev','cost','acq','events','tickets','city_events','new']},
        active_m12=round(rows[11]['active'],2), active_m24=round(rows[23]['active'],2),
        rows=rows,
    )

# City-level projection: sum three bands + city-level costs
def project_city(city, case, pricing='6', pool_override=None):
    band_projs = {}
    for b in BANDS:
        band_projs[b] = project_band(city, b, case, pricing, pool_override)
    # city-level monthly aggregation
    months_n = 24
    city_rows = []
    cum = 0.0
    for m_idx in range(months_n):
        row = dict(m=m_idx+1, month=MONTHS[m_idx%12], year=1 if m_idx<12 else 2)
        row['season'] = band_projs['mid']['rows'][m_idx]['season']
        for field in ['targeted','new','lost','active','events','city_events','tickets','gmv','rev','acq']:
            row[field] = round(sum(band_projs[b]['rows'][m_idx][field] for b in BANDS), 2)
        row['cost'] = round(OPS + MKT + row['acq'])
        row['pl'] = round(row['rev'] - row['cost'])
        cum += row['pl']
        row['cum'] = round(cum)
        # per-band revenue for stacked charts
        for b in BANDS:
            row[f'rev_{b}'] = round(band_projs[b]['rows'][m_idx]['rev'])
            row[f'gmv_{b}'] = round(band_projs[b]['rows'][m_idx]['gmv'])
            row[f'events_{b}'] = round(band_projs[b]['rows'][m_idx]['events'], 2)
        city_rows.append(row)
    Y = lambda y, f: sum(r[f] for r in city_rows if r['year']==y)
    # city-level totals
    y1 = {f: round(Y(1,f)) for f in ['gmv','rev','acq','events','tickets','city_events','new']}
    y1['cost'] = round(Y(1,'cost'))
    y1['pl'] = round(Y(1,'pl'))
    y2 = {f: round(Y(2,f)) for f in ['gmv','rev','acq','events','tickets','city_events','new']}
    y2['cost'] = round(Y(2,'cost'))
    y2['pl'] = round(Y(2,'pl'))
    # break-even: how many total organisers needed so monthly rev covers monthly cost
    total_rev_per_org = sum(band_projs[b]['inputs']['rev_org'] * CITY_CFG[city]['band_share'][b] for b in BANDS)
    total_churn_cost  = sum(band_projs[b]['inputs']['churn'] * band_projs[b]['inputs']['cac'] * CITY_CFG[city]['band_share'][b] for b in BANDS)
    net_per_org = total_rev_per_org - total_churn_cost
    monthly_fixed = OPS + MKT
    be = round(monthly_fixed / net_per_org, 1) if net_per_org > 0 else None
    total_targeted = sum(band_projs[b]['inputs']['targeted'] for b in BANDS)
    be_conv = round(be / total_targeted, 3) if be and total_targeted > 0 else None
    first_profit = next((r['m'] for r in city_rows if r['pl'] > 0), None)
    # what has to be true: minimum conversion per band for year-2 monthly P&L to reach zero
    whbt = {}
    for b in BANDS:
        bi = band_projs[b]['inputs']
        other_rev = sum(band_projs[ob]['inputs']['rev_org'] *
                        band_projs[ob]['rows'][23]['active'] for ob in BANDS if ob != b)
        needed_rev = monthly_fixed - other_rev
        if bi['rev_org'] > 0 and needed_rev > 0:
            needed_active = needed_rev / bi['rev_org']
            # rough: how many need to have been onboarded over 24 months (ignoring churn for simplicity)
            whbt[b] = dict(needed_active=round(needed_active, 1), pool=bi['pool'],
                           pct_of_pool=round(needed_active/bi['pool']*100, 1) if bi['pool'] > 0 else None)
        else:
            whbt[b] = dict(needed_active=0, pool=bi['pool'], pct_of_pool=0)
    return dict(
        bands=band_projs,
        rows=city_rows,
        y1=y1, y2=y2,
        active_m12=round(sum(band_projs[b]['active_m12'] for b in BANDS), 2),
        active_m24=round(sum(band_projs[b]['active_m24'] for b in BANDS), 2),
        breakeven=be, breakeven_conv=be_conv,
        first_profit=first_profit,
        cum24=city_rows[23]['cum'],
        what_has_to_be_true=whbt,
        total_targeted=round(total_targeted, 1),
        total_onboarded_y1=round(sum(band_projs[b]['inputs']['onboarded_y1'] for b in BANDS), 1),
    )

def build():
    snap = read_snapshot()
    out = dict(
        meta=dict(
            pg=PG, ops=OPS, mkt=MKT, months=MONTHS,
            pricing={p: dict(label=PRICING_LABEL[p], org=PRICING[p][0], buyer=PRICING[p][1],
                             keeps=round(keeps(p),4)) for p in PRICING},
            cases=CASES, case_label=CASE_LABEL,
            bands=BANDS, band_label=BAND_LABEL, band_range=BAND_RANGE, band_color=BAND_COLOR,
            open_share={b: OPEN_SHARE[b] for b in BANDS},
            capacity={b: CAPACITY[b] for b in BANDS},
            band_params={
                k: {b: dict(values={c: BAND_PARAMS[k][b][c] for c in CASES})
                    for b in BANDS} | {'label': BAND_PARAMS[k]['label'], 'basis': BAND_PARAMS[k]['basis']}
                for k in BAND_PARAMS
            },
            season_why=SEASON_WHY,
        ),
        snapshot=snap,
        cities={},
    )
    for city, cfg in CITY_CFG.items():
        seas = seasonality(cfg['name'])
        ev = evidence(city)
        cd = dict(
            name=cfg['name'], pool=cfg['pool'], seas=seas, ev=ev,
            band_share=cfg['band_share'],
            band_share_label=cfg['band_share_label'],
            band_share_source=cfg['band_share_source'],
            proj={}, grid=[],
        )
        for case in CASES:
            cd['proj'][case] = {p: project_city(city, case, p) for p in PRICING}
        # outcome grid: pool × case
        for pi, pool in enumerate(cfg['pool']['values']):
            for case in CASES:
                x = project_city(city, case, '6', pool)
                cd['grid'].append(dict(
                    pool=pool, pool_idx=pi, case=case,
                    active_m12=x['active_m12'], y1_rev=x['y1']['rev'],
                    y1_pl=x['y1']['pl'], cum24=x['cum24'], first_profit=x['first_profit'],
                ))
        out['cities'][city] = cd
    # Sanity checks
    for city, cd in out['cities'].items():
        for case in CASES:
            for p in PRICING:
                x = cd['proj'][case][p]
                for r in x['rows']:
                    # COFEE events never exceed city events
                    assert r['events'] <= r['city_events'] + 0.1, \
                        f"{city} {case} {p} m{r['m']}: COFEE events {r['events']} > city {r['city_events']}"
                # Year totals = sum of months
                for f in ['gmv','rev','events','tickets']:
                    y1_sum = sum(r[f] for r in x['rows'] if r['year']==1)
                    assert abs(y1_sum - x['y1'][f]) < 2, \
                        f"{city} {case} {p}: Y1 {f} sum {y1_sum} != {x['y1'][f]}"
                # Revenue ≈ GMV × keeps (within rounding tolerance)
                for r in x['rows']:
                    if r['gmv'] > 0:
                        expected = r['gmv'] * keeps(p)
                        assert abs(r['rev'] - expected) < max(2, expected * 0.01), \
                            f"{city} {case} {p} m{r['m']}: rev {r['rev']} != gmv {r['gmv']} × keeps"
    # top-down cross-check (placeholder)
    out['topdown_crosscheck'] = dict(
        note='Cross-check only, not used for revenue.',
        kochi=dict(tam_cr=14, sam_cr=4.5, source='research-framework.md, top-down method'),
        bengaluru=dict(tam_cr=230, sam_cr=75, source='research-framework.md, top-down method'),
    )
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(out, open(OUT, 'w'), ensure_ascii=False)
    return out

if __name__ == '__main__':
    o = build()
    for city, cd in o['cities'].items():
        e = cd['ev']
        print(f"\n{cd['name']}: pool {cd['pool']['values']} | "
              f"median price ₹{e['price_median']} (n={e['price_n']}) | "
              f"band share {cd['band_share']}")
        for case in CASES:
            for p in ['6']:
                x = cd['proj'][case][p]
                print(f"  {case:12} {PRICING_LABEL[p]}  "
                      f"target {x['total_targeted']:5.1f} → onboard {x['total_onboarded_y1']:4.1f} | "
                      f"Y1 GMV ₹{x['y1']['gmv']:,} rev ₹{x['y1']['rev']:,} cost ₹{x['y1']['cost']:,} P&L ₹{x['y1']['pl']:,} | "
                      f"BE {x['breakeven']} orgs ({x['breakeven_conv']}) | "
                      f"m12 {x['active_m12']} m24 {x['active_m24']}")
                for b in BANDS:
                    bx = x['bands'][b]
                    bi = bx['inputs']
                    print(f"    {BAND_LABEL[b]:25} pool {bi['pool']:3} open {bi['open_share']:.0%} "
                          f"→ tgt {bi['targeted']:4.1f} → onb {bi['onboarded_y1']:4.1f} | "
                          f"ev {bi['events']}/mo × {bi['tickets']:.0f} tix × ₹{bi['price']} "
                          f"= ₹{bi['gmv_org']:,}/org/mo → keeps ₹{bi['rev_org']}/org")
    print('\nwrote', os.path.normpath(OUT))
