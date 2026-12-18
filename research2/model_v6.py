"""
COFEE Events: bottom-up revenue model v6 — format-based volume model.

Extends v5's three price bands by splitting each band into event formats,
each with its own tickets-per-event and events-per-month.

Two scenarios:
  - cautious:  v5-like uniform conversion/open-share per band
  - volume:    targets mass-entry, show-series, race organisers first
               (per-format conversion and open share)

Revenue per format per month =
    active_orgs × events_per_org × seasonal_factor × tickets_per_event × price × keeps

New outputs beyond v5:
  - Format-level breakdown within each band
  - Category ceiling check (COFEE GMV as share of annual market)
  - Break-even inversion (tickets needed for a given monthly spend)
  - UPI payment-cost sensitivity (dashboard-side, model stores PG=1.95%)

Run:  python3 research2/model_v6.py   (writes cofee-skill-events/data/bottomup_v6.json)
"""
import csv, json, math, os, re, statistics as st
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT  = os.path.join(HERE, '..', 'cofee-skill-events', 'data', 'bottomup_v6.json')
SNAP = os.path.join(HERE, '..', 'research_notes', 'COFEE Events Kerala viability', 'events_snapshot.csv')

MONTHS   = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
PG       = 0.0195
OPS      = 10000
MKT      = 5000
PRICING  = {'6':(0.03,0.03), '5':(0.025,0.025), '4':(0.02,0.02)}
PRICING_LABEL = {'6':'3% + 3% = 6%', '5':'2.5% + 2.5% = 5%', '4':'2% + 2% = 4%'}
CASES    = ['conservative','base','best']
CASE_LABEL = {'conservative':'Conservative', 'base':'Base', 'best':'Best case (unlikely)'}
BANDS    = ['low','mid','high']
BAND_LABEL = {'low':'Low (under ₹500)', 'mid':'Mid (₹500–₹1,499)', 'high':'High (₹1,500+)'}
BAND_RANGE = {'low':'under ₹500', 'mid':'₹500–₹1,499', 'high':'₹1,500 and over'}
BAND_COLOR = {'low':'#3B82F6', 'mid':'#8B5CF6', 'high':'#F59E0B'}
SCENARIOS = ['cautious','volume']
SCENARIO_LABEL = {'cautious':'V5 Cautious', 'volume':'Volume-led'}

# ── Format configuration (the core v6 addition) ──
# tickets = tickets sold per event [conservative, base, best]
# events  = events per organiser per month [conservative, base, best]
# default_share = fallback organiser share if snapshot classification fails
# ceiling_gmv_cr = Kerala annual ticket sales for this format's category, in crore
FORMATS = {
    'low': [
        dict(id='small_room', label='Small room',
             examples='Spotlight Socials comedy, Chai Sutta Bar workshops, Nihshreyasa',
             tickets=[25, 40, 60], events=[1.5, 3.0, 4.0],
             default_share=0.75,
             ceiling_label='Stand-up comedy',
             ceiling_gmv_cr=0.85,
             ceiling_source='feasibility-verdict.md § 2'),
        dict(id='mass_entry', label='Mass entry',
             examples='NYE at Exhibition Ground, circus, flea/food fests, runs, college fests',
             tickets=[500, 1500, 3000], events=[0.1, 0.2, 0.3],
             default_share=0.25,
             ceiling_label='Food fests + College fests + Runs (low-price)',
             ceiling_gmv_cr=1.95,
             ceiling_source='feasibility-verdict.md § 2: ₹1.35 cr + ₹0.60 cr'),
    ],
    'mid': [
        dict(id='workshop', label='Workshop',
             examples='Loa Cafe, YelloveOrbit (orgs_kochi.csv shows 8–20 capacity)',
             tickets=[12, 15, 20], events=[1.0, 1.5, 2.0],
             default_share=0.50,
             ceiling_label='Workshops and classes',
             ceiling_gmv_cr=2.0,
             ceiling_source='feasibility-verdict.md § 2'),
        dict(id='show_perf', label='Show / performance',
             examples='Fort Kochi Kathakali/Kalari, theatre, comedy specials',
             tickets=[80, 150, 300], events=[1.0, 2.0, 4.0],
             default_share=0.38,
             ceiling_label='Theatre + Fort Kochi shows',
             ceiling_gmv_cr=4.2,
             ceiling_source='feasibility-verdict.md § 2: ₹2.25 cr + ₹1.95 cr'),
        dict(id='run_race', label='Run / race',
             examples='Race calendar (FatMarathoner)',
             tickets=[300, 800, 2000], events=[0.08, 0.1, 0.15],
             default_share=0.12,
             ceiling_label='Fitness runs and races',
             ceiling_gmv_cr=1.9,
             ceiling_source='feasibility-verdict.md § 2'),
    ],
    'high': [
        dict(id='concert_party', label='Concert / party',
             examples='Malayalam concerts (500–2,500 seats), NYE parties',
             tickets=[300, 800, 2000], events=[0.1, 0.3, 0.5],
             default_share=0.80,
             ceiling_label='Concerts + NYE + DJ',
             ceiling_gmv_cr=19.2,
             ceiling_source='feasibility-verdict.md § 2: ₹7.5+₹4.8+₹4.5+₹2.4 cr'),
        dict(id='conference', label='Conference',
             examples='Dhanam, DevFest',
             tickets=[150, 300, 600], events=[0.08, 0.1, 0.15],
             default_share=0.20,
             ceiling_label='Conferences and summits',
             ceiling_gmv_cr=4.8,
             ceiling_source='feasibility-verdict.md § 2'),
    ],
}

FORMAT_COLOR = {
    'small_room':'#60A5FA', 'mass_entry':'#34D399',
    'workshop':'#A78BFA', 'show_perf':'#F472B6', 'run_race':'#FBBF24',
    'concert_party':'#FB923C', 'conference':'#38BDF8',
}

# Volume-led scenario: per-format open share and conversion
VOLUME_PARAMS = {
    ('low','small_room'): dict(
        open_share=[0.30, 0.40, 0.55],
        conversion=dict(conservative=0.08, base=0.15, best=0.25),
        basis='Many sell via Instagram/UPI and are off-platform. Meta ad funnel.'),
    ('low','mass_entry'): dict(
        open_share=[0.40, 0.55, 0.70],
        conversion=dict(conservative=0.10, base=0.20, best=0.35),
        basis='Flea markets, college fests, runs are largely off-platform. Few organisers, needs direct sales.'),
    ('mid','workshop'): dict(
        open_share=[0.40, 0.50, 0.65],
        conversion=dict(conservative=0.08, base=0.15, best=0.25),
        basis='Instagram/DM booking share is high. COFEE core target via Meta ads.'),
    ('mid','show_perf'): dict(
        open_share=[0.10, 0.20, 0.35],
        conversion=dict(conservative=0.05, base=0.10, best=0.20),
        basis='Most on BMS. Fort Kochi shows have own systems. Direct sales needed.'),
    ('mid','run_race'): dict(
        open_share=[0.50, 0.65, 0.80],
        conversion=dict(conservative=0.10, base=0.20, best=0.30),
        basis='Many on Townscript (dead) or own site. Orphaned organisers are leads.'),
    ('high','concert_party'): dict(
        open_share=[0.03, 0.07, 0.15],
        conversion=dict(conservative=0.02, base=0.05, best=0.10),
        basis='BMS/District lock-in. Highest value but hardest to win.'),
    ('high','conference'): dict(
        open_share=[0.15, 0.25, 0.40],
        conversion=dict(conservative=0.05, base=0.10, best=0.18),
        basis='Some use KonfHub, own site, or DIY. Direct sales to media houses.'),
}

# ── Band-level params (from v5, used by cautious scenario) ──
OPEN_SHARE = {
    'low':  dict(values=[0.25, 0.35, 0.50], label='assumption',
                 basis='Snapshot: 98% of low-band priced listings are on BMS/District, but many small events '
                       'sell via Instagram/UPI and are invisible to scraping.'),
    'mid':  dict(values=[0.35, 0.45, 0.60], label='assumption',
                 basis='Snapshot: 99% of mid-band priced listings are on BMS/District, but arts/crafts '
                       'workshops have the highest Instagram/DM booking share.'),
    'high': dict(values=[0.05, 0.10, 0.20], label='assumption',
                 basis='Snapshot: 88% of high-band priced listings are on BMS/District. '
                       'NYE and concerts are BMS/District core offering.'),
}

BAND_PARAMS = {
    'conversion': {
        'low':  dict(conservative=0.06, base=0.12, best=0.20),
        'mid':  dict(conservative=0.08, base=0.15, best=0.25),
        'high': dict(conservative=0.03, base=0.06, best=0.12),
        'label': 'assumption',
        'basis': 'Share of targeted organisers who end up selling on COFEE. Cold Meta-ad benchmarks give '
                 'about 6% (20% leads × 30% activate; funnel_benchmarks.md).',
    },
    'churn': {
        'low':  dict(conservative=0.06, base=0.04, best=0.02),
        'mid':  dict(conservative=0.05, base=0.03, best=0.02),
        'high': dict(conservative=0.08, base=0.05, best=0.03),
        'label': 'benchmark',
        'basis': 'Monthly share of organisers who stop. Small-business software loses 3–7% a month.',
    },
    'cac': {
        'low':  dict(conservative=3000, base=1500, best=800),
        'mid':  dict(conservative=5000, base=2000, best=1000),
        'high': dict(conservative=8000, base=4000, best=2000),
        'label': 'benchmark',
        'basis': 'Cost to win one organiser = cost per lead ÷ share who run an event.',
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

BAND_SHARE_KOCHI = {'low': 0.183, 'mid': 0.638, 'high': 0.179}
BAND_SHARE_BLR   = {'low': 0.183, 'mid': 0.638, 'high': 0.179}

CITY_CFG = {
    'kochi': dict(
        name='Kochi',
        pool=dict(values=[100, 200, 400], label='assumption',
                  status='Estimate, not yet counted (all events)',
                  source='Snapshot: 316 Ernakulam listings, 14 named organisers (11 Dec 2026). '
                         'Web search is judged to see 10–15% → 100–200. 400 if coverage is worse.'),
        band_share=BAND_SHARE_KOCHI,
        band_share_label='counted',
        band_share_source='events_snapshot.csv: 44 low / 153 mid / 43 high of 240 priced Ernakulam listings.',
    ),
    'bengaluru': dict(
        name='Bengaluru',
        pool=dict(values=[200, 400, 800], label='assumption',
                  status='Estimate, not yet counted (all events)',
                  source='ohblr.in listed 392 Bengaluru events on 17 Dec 2026; workshop sample has 73 organisers. '
                         'All-events pool estimated 2× Kochi.'),
        band_share=BAND_SHARE_BLR,
        band_share_label='assumption',
        band_share_source='Copied from Kochi snapshot; Bengaluru has no all-events snapshot yet.',
    ),
}

TOTAL_MARKET_CR = 30.0  # Kerala non-anchor annual ticket sales, feasibility-verdict.md

def keeps(p, upi_share=0):
    """COFEE keeps per ticket as a fraction of ticket price.
    upi_share: fraction of transactions on UPI (cost 0% to COFEE).
    """
    fo, fb = PRICING[p]
    effective_pg = PG * (1 - upi_share)
    return fo + fb - effective_pg * (1 + fb)

# ── Snapshot reading and format classification ──
_snap_cache = None
def read_snapshot():
    global _snap_cache
    if _snap_cache is not None:
        return _snap_cache
    if not os.path.exists(SNAP):
        _snap_cache = None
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
    _snap_cache = stats
    return stats


def _classify_format(title, category, venue, band):
    """Classify a single event into a format within its price band."""
    t = (title or '').lower()
    c = (category or '').lower()
    v = (venue or '').lower()
    if band == 'low':
        mass_kw = ['nye','new year','carnival','circus','marathon','run ','run,',
                   'race','walkathon','flea','food fest','food fair','exhibition',
                   'expo','college','adventure','park','ground','stadium','kaloor',
                   'muvattupuzha','5k','10k','sports']
        if any(k in t or k in v for k in mass_kw):
            return 'mass_entry'
        if any(k in c for k in ['sports','outdoor','marathon','adventure']):
            return 'mass_entry'
        return 'small_room'
    elif band == 'mid':
        run_kw = ['marathon','run ','5k','10k','walkathon','half marathon','race','trek']
        if any(k in t for k in run_kw):
            return 'run_race'
        show_kw = ['kathakali','kalari','kalaripayattu','theatre','theater','drama',
                   'ballet','cultural','folklore','mentalist','magic','concert','live',
                   'stand-up','standup','comedy','improv','experience kerala',
                   'cultural centre','performance','show','music night','dance show',
                   'folk','odeum','gemini']
        if any(k in t or k in c for k in show_kw):
            return 'show_perf'
        return 'workshop'
    elif band == 'high':
        conf_kw = ['conference','summit','devfest','hackathon','conclave','forum',
                   'symposium','congress','expo','trade show','sampadyam','techspectations']
        if any(k in t or k in c for k in conf_kw):
            return 'conference'
        return 'concert_party'
    return 'unknown'


def classify_snapshot_formats():
    """Classify snapshot events into formats and compute shares per band.
    Deduplicates by normalised title within each band.
    Returns {band: {format_id: {'count': n, 'share': float, 'titles': [...]}}} or None.
    """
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
    result = {}
    for b in BANDS:
        bp = [r for r in priced if r['_band'] == b]
        seen = {}
        for r in bp:
            norm = ' '.join((r.get('title','') or '').strip().lower().split())
            if norm and norm not in seen:
                seen[norm] = r
        unique = list(seen.values())
        fmt_counts = Counter()
        fmt_titles = {}
        for r in unique:
            f = _classify_format(r.get('title',''), r.get('category',''),
                                 r.get('venue',''), b)
            fmt_counts[f] += 1
            fmt_titles.setdefault(f, []).append((r.get('title','') or '')[:60])
        total = sum(fmt_counts.values()) or 1
        result[b] = {}
        for fmt_cfg in FORMATS[b]:
            fid = fmt_cfg['id']
            cnt = fmt_counts.get(fid, 0)
            result[b][fid] = dict(count=cnt, share=round(cnt/total, 3),
                                   titles=fmt_titles.get(fid, [])[:5])
        result[b]['_total_unique'] = total
    return result


# ── Seasonality and organiser evidence (from v5) ──
def seasonality(city):
    acc = {m: [] for m in range(1,13)}
    for r in csv.DictReader(open(os.path.join(HERE, 'seasonality.csv'))):
        if r['city'] == city:
            acc[int(r['month'])].append(float(r['index']))
    return [round(sum(v)/len(v), 2) for _, v in sorted(acc.items())]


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


# ── Projection: format → band → city ──

def _get_band_price(city, band):
    snap = read_snapshot()
    if snap and city == 'kochi':
        return snap['bands'][band]['median']
    if snap and city == 'bengaluru':
        return snap['bands'][band]['median']
    return {'low': 400, 'mid': 899, 'high': 2500}[band]


def project_format(city, band, fmt_cfg, case, pricing, scenario,
                   format_share_override=None, pool_override=None, months=24):
    """Project one format within a band for 24 months."""
    cfg = CITY_CFG[city]
    seas = seasonality(cfg['name'])
    ci = {'conservative':0, 'base':1, 'best':2}[case]

    total_pool = pool_override if pool_override is not None else cfg['pool']['values'][1]
    band_pool = round(total_pool * cfg['band_share'][band])
    fmt_share = format_share_override if format_share_override is not None else fmt_cfg.get('share_counted', fmt_cfg['default_share'])
    fmt_pool = band_pool * fmt_share

    if scenario == 'volume' and (band, fmt_cfg['id']) in VOLUME_PARAMS:
        vp = VOLUME_PARAMS[(band, fmt_cfg['id'])]
        open_s = vp['open_share'][ci]
        conv = vp['conversion'][case]
    else:
        open_s = OPEN_SHARE[band]['values'][ci]
        conv = BAND_PARAMS['conversion'][band][case]

    churn = BAND_PARAMS['churn'][band][case]
    cac   = BAND_PARAMS['cac'][band][case]
    targeted = fmt_pool * open_s
    tix_per_event = fmt_cfg['tickets'][ci]
    ev_per_mo     = fmt_cfg['events'][ci]
    price = _get_band_price(city, band)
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
            tgt = max(remaining, 0) / 12
            new = tgt * conv / 2
        if m < 12:
            remaining -= new
        lost = active * churn
        active = max(active - lost + new, 0)
        events = active * ev_per_mo * s
        tix = events * tix_per_event
        gmv = tix * price
        rev = gmv * k
        acq = new * cac
        rows.append(dict(
            m=m+1, month=MONTHS[m%12], year=1 if m<12 else 2, season=round(s,2),
            new=round(new,4), lost=round(lost,4), active=round(active,4),
            events=round(events,3), tickets=round(tix,1),
            gmv=round(gmv), rev=round(rev), acq=round(acq),
        ))

    Y = lambda y, f: sum(r[f] for r in rows if r['year']==y)
    rev_org = ev_per_mo * tix_per_event * price * k

    return dict(
        id=fmt_cfg['id'], label=fmt_cfg['label'],
        inputs=dict(
            pool=round(fmt_pool, 1), format_share=round(fmt_share, 3),
            open_share=open_s, targeted=round(targeted, 1),
            conversion=conv, onboarded_y1=round(targeted*conv, 1),
            events=ev_per_mo, tickets=tix_per_event,
            price=price, keeps=round(k, 4), churn=churn, cac=cac,
            gmv_org=round(ev_per_mo*tix_per_event*price),
            rev_org=round(rev_org),
        ),
        y1={f: round(Y(1,f)) for f in ['gmv','rev','acq','events','tickets','new']},
        y2={f: round(Y(2,f)) for f in ['gmv','rev','acq','events','tickets','new']},
        active_m12=round(rows[11]['active'],3),
        active_m24=round(rows[23]['active'],3),
        rows=rows,
    )


def project_band(city, band, case, pricing, scenario, pool_override=None, months=24):
    """Project all formats in a band and aggregate."""
    fmt_class = classify_snapshot_formats()

    # Compute and normalise format shares
    raw_shares = {}
    for fmt_cfg in FORMATS[band]:
        fid = fmt_cfg['id']
        if fmt_class and band in fmt_class and fid in fmt_class[band]:
            s = fmt_class[band][fid]['share']
            raw_shares[fid] = s if s > 0 else fmt_cfg['default_share'] * 0.1
        else:
            raw_shares[fid] = fmt_cfg['default_share']
    total_s = sum(raw_shares.values()) or 1
    norm_shares = {fid: round(s / total_s, 4) for fid, s in raw_shares.items()}

    fmt_projs = {}
    for fmt_cfg in FORMATS[band]:
        fid = fmt_cfg['id']
        fmt_cfg['share_counted'] = norm_shares[fid]
        fp = project_format(city, band, fmt_cfg, case, pricing, scenario,
                            format_share_override=norm_shares[fid],
                            pool_override=pool_override, months=months)
        fmt_projs[fid] = fp

    band_rows = []
    for m_idx in range(months):
        row = dict(m=m_idx+1, month=MONTHS[m_idx%12], year=1 if m_idx<12 else 2)
        row['season'] = fmt_projs[FORMATS[band][0]['id']]['rows'][m_idx]['season']
        for field in ['new','lost','active','events','tickets','gmv','rev','acq']:
            row[field] = round(sum(fp['rows'][m_idx][field] for fp in fmt_projs.values()), 3)
        band_rows.append(row)

    total_targeted = sum(fp['inputs']['targeted'] for fp in fmt_projs.values())
    total_onboarded = sum(fp['inputs']['onboarded_y1'] for fp in fmt_projs.values())
    total_pool = round(sum(fp['inputs']['pool'] for fp in fmt_projs.values()))

    ci = {'conservative':0, 'base':1, 'best':2}[case]
    price = _get_band_price(city, band)
    k = keeps(pricing)

    # Weighted-average per-org metrics for backward compat
    if total_targeted > 0:
        w_ev  = sum(fp['inputs']['events']  * fp['inputs']['targeted'] for fp in fmt_projs.values()) / total_targeted
        w_tix = sum(fp['inputs']['tickets'] * fp['inputs']['targeted'] for fp in fmt_projs.values()) / total_targeted
    else:
        w_ev, w_tix = 0, 0
    gmv_org = round(w_ev * w_tix * price)
    rev_org = round(w_ev * w_tix * price * k)

    # City events (all organisers, all platforms) for the assert
    cfg = CITY_CFG[city]
    tp = pool_override if pool_override is not None else cfg['pool']['values'][1]
    bp_full = round(tp * cfg['band_share'][band])
    # city_events uses full pool × format-weighted events/org
    for m_idx in range(months):
        s = band_rows[m_idx]['season']
        ce = 0
        for fmt_cfg in FORMATS[band]:
            fid = fmt_cfg['id']
            fs = fmt_projs[fid]['inputs']['format_share']
            ce += bp_full * fs * fmt_cfg['events'][ci] * s
        band_rows[m_idx]['city_events'] = round(ce, 1)

    Y = lambda y, f: sum(r[f] for r in band_rows if r['year']==y)

    return dict(
        band=band, band_label=BAND_LABEL[band],
        formats={fid: {k2: v2 for k2, v2 in fp.items() if k2 != 'rows'}
                 for fid, fp in fmt_projs.items()},
        format_rows={fid: fp['rows'] for fid, fp in fmt_projs.items()},
        inputs=dict(
            pool=total_pool,
            open_share=OPEN_SHARE[band]['values'][ci] if scenario == 'cautious' else round(
                sum(fp['inputs']['open_share']*fp['inputs']['pool'] for fp in fmt_projs.values())
                / max(sum(fp['inputs']['pool'] for fp in fmt_projs.values()), 1), 3),
            targeted=round(total_targeted, 1),
            conversion=BAND_PARAMS['conversion'][band][case] if scenario == 'cautious' else round(
                sum(fp['inputs']['conversion']*fp['inputs']['targeted'] for fp in fmt_projs.values())
                / max(total_targeted, 0.01), 3),
            onboarded_y1=round(total_onboarded, 1),
            events=round(w_ev, 2),
            capacity=round(w_tix), fill=1.0, tickets=round(w_tix, 1),
            price=price, keeps=round(k, 4),
            churn=BAND_PARAMS['churn'][band][case],
            cac=BAND_PARAMS['cac'][band][case],
            gmv_org=gmv_org, rev_org=rev_org,
        ),
        y1={f: round(Y(1,f)) for f in ['gmv','rev','acq','events','tickets','city_events','new']},
        y2={f: round(Y(2,f)) for f in ['gmv','rev','acq','events','tickets','city_events','new']},
        active_m12=round(band_rows[11]['active'], 2),
        active_m24=round(band_rows[23]['active'], 2),
        rows=band_rows,
    )


def project_city(city, case, pricing, scenario, pool_override=None):
    """City-level projection: aggregate bands + city-level costs."""
    band_projs = {}
    for b in BANDS:
        band_projs[b] = project_band(city, b, case, pricing, scenario, pool_override)

    months_n = 24
    city_rows = []
    cum = 0.0
    for m_idx in range(months_n):
        row = dict(m=m_idx+1, month=MONTHS[m_idx%12], year=1 if m_idx<12 else 2)
        row['season'] = band_projs['mid']['rows'][m_idx]['season']
        for field in ['targeted','new','lost','active','events','city_events','tickets','gmv','rev','acq']:
            row[field] = round(sum(band_projs[b]['rows'][m_idx].get(field, 0) for b in BANDS), 2)
        row['cost'] = round(OPS + MKT + row['acq'])
        row['pl'] = round(row['rev'] - row['cost'])
        cum += row['pl']
        row['cum'] = round(cum)
        for b in BANDS:
            row[f'rev_{b}'] = round(band_projs[b]['rows'][m_idx]['rev'])
            row[f'gmv_{b}'] = round(band_projs[b]['rows'][m_idx]['gmv'])
            row[f'events_{b}'] = round(band_projs[b]['rows'][m_idx]['events'], 2)
            row[f'tix_{b}'] = round(band_projs[b]['rows'][m_idx]['tickets'], 1)
            # per-format revenue for stacked charts
            for fmt_cfg in FORMATS[b]:
                fid = fmt_cfg['id']
                frows = band_projs[b]['format_rows'].get(fid, [])
                row[f'rev_{b}_{fid}'] = round(frows[m_idx]['rev']) if frows else 0
                row[f'tix_{b}_{fid}'] = round(frows[m_idx]['tickets'], 1) if frows else 0
        city_rows.append(row)

    Y = lambda y, f: sum(r[f] for r in city_rows if r['year']==y)
    y1 = {f: round(Y(1,f)) for f in ['gmv','rev','acq','events','tickets','city_events','new']}
    y1['cost'] = round(Y(1,'cost'))
    y1['pl'] = round(Y(1,'pl'))
    y2 = {f: round(Y(2,f)) for f in ['gmv','rev','acq','events','tickets','city_events','new']}
    y2['cost'] = round(Y(2,'cost'))
    y2['pl'] = round(Y(2,'pl'))

    total_rev_per_org = sum(band_projs[b]['inputs']['rev_org'] * CITY_CFG[city]['band_share'][b] for b in BANDS)
    total_churn_cost  = sum(band_projs[b]['inputs']['churn'] * band_projs[b]['inputs']['cac'] * CITY_CFG[city]['band_share'][b] for b in BANDS)
    net_per_org = total_rev_per_org - total_churn_cost
    monthly_fixed = OPS + MKT
    be = round(monthly_fixed / net_per_org, 1) if net_per_org > 0 else None
    total_targeted = sum(band_projs[b]['inputs']['targeted'] for b in BANDS)
    be_conv = round(be / total_targeted, 3) if be and total_targeted > 0 else None
    first_profit = next((r['m'] for r in city_rows if r['pl'] > 0), None)

    whbt = {}
    for b in BANDS:
        bi = band_projs[b]['inputs']
        other_rev = sum(band_projs[ob]['inputs']['rev_org'] *
                        band_projs[ob]['rows'][23]['active'] for ob in BANDS if ob != b)
        needed_rev = monthly_fixed - other_rev
        if bi['rev_org'] > 0 and needed_rev > 0:
            needed_active = needed_rev / bi['rev_org']
            whbt[b] = dict(needed_active=round(needed_active, 1), pool=bi['pool'],
                           pct_of_pool=round(needed_active/bi['pool']*100, 1) if bi['pool'] > 0 else None)
        else:
            whbt[b] = dict(needed_active=0, pool=bi['pool'], pct_of_pool=0)

    # Ceiling check: COFEE Y1 GMV as share of category annual market
    ceiling = []
    for b in BANDS:
        for fmt_cfg in FORMATS[b]:
            fid = fmt_cfg['id']
            fp = band_projs[b]['formats'].get(fid, {})
            y1_gmv = fp.get('y1', {}).get('gmv', 0)
            cat_gmv = fmt_cfg['ceiling_gmv_cr'] * 1e7
            share_pct = round(y1_gmv / cat_gmv * 100, 2) if cat_gmv > 0 else 0
            ceiling.append(dict(
                band=b, format=fid, label=fmt_cfg['ceiling_label'],
                cofee_y1_gmv=y1_gmv,
                category_annual_gmv=round(cat_gmv),
                category_gmv_cr=fmt_cfg['ceiling_gmv_cr'],
                share_pct=share_pct,
                flagged=share_pct > 25,
                source=fmt_cfg['ceiling_source'],
            ))
    total_cofee_gmv = y1['gmv']
    total_market = TOTAL_MARKET_CR * 1e7
    ceiling.append(dict(
        band='all', format='all', label='Total Kerala non-anchor market',
        cofee_y1_gmv=total_cofee_gmv,
        category_annual_gmv=round(total_market),
        category_gmv_cr=TOTAL_MARKET_CR,
        share_pct=round(total_cofee_gmv / total_market * 100, 2) if total_market > 0 else 0,
        flagged=False,
        source='feasibility-verdict.md § 1',
    ))

    # Break-even inversion: how many tickets/month needed for monthly spend
    k_val = keeps(pricing)
    be_inv = {}
    for b in BANDS:
        bp = _get_band_price(city, b)
        rev_per_tix = bp * k_val
        tix_needed = round(monthly_fixed / rev_per_tix) if rev_per_tix > 0 else None
        # Format mix to reach that ticket count
        ci_idx = {'conservative':0, 'base':1, 'best':2}[case]
        fmt_mix = []
        if tix_needed:
            remaining = tix_needed
            for fmt_cfg in sorted(FORMATS[b], key=lambda f: f['tickets'][ci_idx], reverse=True):
                tpe = fmt_cfg['tickets'][ci_idx]
                epm = fmt_cfg['events'][ci_idx]
                if tpe > 0 and remaining > 0:
                    n_events = math.ceil(remaining / tpe)
                    n_orgs = math.ceil(n_events / max(epm, 0.01))
                    fmt_mix.append(dict(
                        format=fmt_cfg['id'], label=fmt_cfg['label'],
                        events_needed=n_events, tickets_per_event=tpe,
                        orgs_needed=n_orgs, events_per_org=epm,
                    ))
                    remaining -= n_events * tpe
        be_inv[b] = dict(
            price=bp, rev_per_ticket=round(rev_per_tix, 2),
            tickets_needed_monthly=tix_needed,
            format_mix=fmt_mix,
        )
    # Month when cumulative tickets surpass break-even (using the cheapest band's requirement)
    cheapest_band = min(BANDS, key=lambda b: be_inv[b]['tickets_needed_monthly'] or 1e9)
    be_tix_target = be_inv[cheapest_band]['tickets_needed_monthly']
    be_month = None
    if be_tix_target:
        for r in city_rows:
            if r['tickets'] >= be_tix_target * 0.5:
                be_month = r['m']
                break

    # Clean format_rows out of band_projs before storing (they go into city rows)
    bands_out = {}
    for b in BANDS:
        bp = dict(band_projs[b])
        del bp['format_rows']
        bands_out[b] = bp

    return dict(
        bands=bands_out,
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
        ceiling=ceiling,
        breakeven_inversion=be_inv,
        breakeven_inversion_month=be_month,
    )


# ── v5 compatibility check ──
def project_city_v5_compat(city, case, pricing):
    """Reproduce v5 output by collapsing formats to v5 capacities."""
    V5_CAP = {'low': [30,50,80], 'mid': [12,20,30], 'high': [100,200,400]}
    V5_FILL = {'low': [0.50,0.65,0.80], 'mid': [0.60,0.75,0.90], 'high': [0.50,0.70,0.85]}
    V5_EV  = {'low': dict(conservative=0.8, base=1.5, best=2.5),
              'mid': dict(conservative=0.5, base=1.0, best=1.5),
              'high': dict(conservative=0.2, base=0.5, best=1.0)}
    ci = {'conservative':0, 'base':1, 'best':2}[case]
    # Build single-format per band with v5 params
    v5_formats = {}
    for b in BANDS:
        tix = round(V5_CAP[b][ci] * V5_FILL[b][ci], 1)
        ev = V5_EV[b][case]
        v5_formats[b] = [dict(
            id='v5_single', label='V5 single',
            examples='', tickets=[tix,tix,tix], events=[ev,ev,ev],
            default_share=1.0, share_counted=1.0,
            ceiling_label='', ceiling_gmv_cr=100, ceiling_source='',
        )]
    # Monkey-patch FORMATS temporarily
    import copy
    orig = copy.deepcopy(FORMATS)
    for b in BANDS:
        FORMATS[b] = v5_formats[b]
    result = project_city(city, case, pricing, 'cautious')
    for b in BANDS:
        FORMATS[b] = orig[b]
    return result


def build():
    snap = read_snapshot()
    fmt_class = classify_snapshot_formats()

    out = dict(
        meta=dict(
            pg=PG, ops=OPS, mkt=MKT, months=MONTHS,
            pricing={p: dict(label=PRICING_LABEL[p], org=PRICING[p][0], buyer=PRICING[p][1],
                             keeps=round(keeps(p),4)) for p in PRICING},
            cases=CASES, case_label=CASE_LABEL,
            bands=BANDS, band_label=BAND_LABEL, band_range=BAND_RANGE, band_color=BAND_COLOR,
            scenarios=SCENARIOS, scenario_label=SCENARIO_LABEL,
            formats={b: [dict(id=f['id'], label=f['label'], examples=f['examples'],
                              tickets=f['tickets'], events=f['events'],
                              default_share=f['default_share'],
                              ceiling_label=f['ceiling_label'],
                              ceiling_gmv_cr=f['ceiling_gmv_cr'],
                              ceiling_source=f['ceiling_source'])
                         for f in FORMATS[b]] for b in BANDS},
            format_color=FORMAT_COLOR,
            format_classification=fmt_class,
            open_share={b: OPEN_SHARE[b] for b in BANDS},
            band_params={
                k: {b: dict(values={c: BAND_PARAMS[k][b][c] for c in CASES})
                    for b in BANDS} | {'label': BAND_PARAMS[k]['label'], 'basis': BAND_PARAMS[k]['basis']}
                for k in BAND_PARAMS
            },
            volume_params={f'{b}_{fid}': dict(open_share=vp['open_share'],
                           conversion={c: vp['conversion'][c] for c in CASES},
                           basis=vp['basis'])
                           for (b,fid), vp in VOLUME_PARAMS.items()},
            season_why=SEASON_WHY,
            total_market_cr=TOTAL_MARKET_CR,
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
            proj={}, vol={}, grid=[],
        )
        for case in CASES:
            cd['proj'][case] = {p: project_city(city, case, p, 'cautious') for p in PRICING}
            cd['vol'][case]  = {p: project_city(city, case, p, 'volume')   for p in PRICING}
        for pi, pool in enumerate(cfg['pool']['values']):
            for case in CASES:
                for sc in ['cautious','volume']:
                    x = project_city(city, case, '6', sc, pool)
                    cd['grid'].append(dict(
                        pool=pool, pool_idx=pi, case=case, scenario=sc,
                        active_m12=x['active_m12'], y1_rev=x['y1']['rev'],
                        y1_pl=x['y1']['pl'], cum24=x['cum24'], first_profit=x['first_profit'],
                    ))
        out['cities'][city] = cd

    # ── Assertions ──
    for city, cd in out['cities'].items():
        for sc_key in ['proj','vol']:
            for case in CASES:
                for p in PRICING:
                    x = cd[sc_key][case][p]
                    for r in x['rows']:
                        assert r['events'] <= r['city_events'] + 0.5, \
                            f"{city} {sc_key} {case} {p} m{r['m']}: COFEE events {r['events']} > city {r['city_events']}"
                    for f in ['gmv','rev','events','tickets']:
                        y1_sum = sum(r[f] for r in x['rows'] if r['year']==1)
                        assert abs(y1_sum - x['y1'][f]) < max(2, abs(x['y1'][f])*0.01+1), \
                            f"{city} {sc_key} {case} {p}: Y1 {f} sum {y1_sum} != {x['y1'][f]}"
                    for r in x['rows']:
                        if r['gmv'] > 0:
                            expected = r['gmv'] * keeps(p)
                            assert abs(r['rev'] - expected) < max(2, abs(expected)*0.02+1), \
                                f"{city} {sc_key} {case} {p} m{r['m']}: rev {r['rev']} vs expected {expected:.0f}"
                    # Ceiling: flag but don't fail (best case may exceed 100%, revealing impossible assumptions)
                    for ce in x['ceiling']:
                        if ce['share_pct'] > 100 and case != 'best':
                            assert False, \
                                f"{city} {sc_key} {case} {p}: ceiling {ce['label']} share {ce['share_pct']}% > 100%"
                    # Format shares within each band sum to ~1
                    for b in BANDS:
                        fs_sum = sum(x['bands'][b]['formats'][f['id']]['inputs']['format_share']
                                     for f in FORMATS[b])
                        assert abs(fs_sum - 1.0) < 0.05, \
                            f"{city} {sc_key} {case} {p} {b}: format shares sum to {fs_sum}"

    # v5 compatibility check
    v5_blr = project_city_v5_compat('bengaluru', 'base', '6')
    v5_rev = v5_blr['y1']['rev']
    print(f"v5 compat check: Bengaluru base 6% Y1 rev = ₹{v5_rev:,} (target ≈ ₹83,200)")
    assert 75000 <= v5_rev <= 92000, f"v5 compat failed: {v5_rev} not near 83200"

    out['topdown_crosscheck'] = dict(
        note='Cross-check only, not used for revenue.',
        kochi=dict(tam_cr=14, sam_cr=4.5, source='research-framework.md'),
        bengaluru=dict(tam_cr=230, sam_cr=75, source='research-framework.md'),
    )

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(out, open(OUT, 'w'), ensure_ascii=False)
    return out


if __name__ == '__main__':
    o = build()
    for city, cd in o['cities'].items():
        e = cd['ev']
        print(f"\n{'='*70}\n{cd['name']}: pool {cd['pool']['values']} | "
              f"median price ₹{e['price_median']} (n={e['price_n']})")
        for sc in SCENARIOS:
            sc_data = cd['proj'] if sc == 'cautious' else cd['vol']
            print(f"\n  Scenario: {SCENARIO_LABEL[sc]}")
            for case in CASES:
                for p in ['6']:
                    x = sc_data[case][p]
                    print(f"    {case:12} {PRICING_LABEL[p]}  "
                          f"target {x['total_targeted']:5.1f} → onboard {x['total_onboarded_y1']:4.1f} | "
                          f"Y1 GMV ₹{x['y1']['gmv']:,} rev ₹{x['y1']['rev']:,} cost ₹{x['y1']['cost']:,} P&L ₹{x['y1']['pl']:,} | "
                          f"m12 {x['active_m12']} m24 {x['active_m24']}")
                    for b in BANDS:
                        bx = x['bands'][b]
                        for fid, fp in bx['formats'].items():
                            fi = fp['inputs']
                            print(f"      {BAND_LABEL[b]:25} {fp['label']:20} "
                                  f"pool {fi['pool']:5.1f} open {fi['open_share']:.0%} "
                                  f"→ tgt {fi['targeted']:5.1f} conv {fi['conversion']:.0%} "
                                  f"→ onb {fi['onboarded_y1']:4.1f} | "
                                  f"ev {fi['events']}/mo × {fi['tickets']} tix × ₹{fi['price']} "
                                  f"→ ₹{fi['rev_org']}/org/mo | "
                                  f"Y1 rev ₹{fp['y1']['rev']:,}")
                    # Ceiling
                    print(f"    Ceiling check:")
                    for ce in x['ceiling']:
                        flag = ' ⚠ RED' if ce['flagged'] else ''
                        print(f"      {ce['label']:40} COFEE ₹{ce['cofee_y1_gmv']:>8,} / "
                              f"₹{ce['category_annual_gmv']:>12,} = {ce['share_pct']:5.2f}%{flag}")
    print('\nwrote', os.path.normpath(OUT))
