"""
COFEE skill events: bottom-up revenue model (v4). Single source for the dashboard.

Revenue in a month = organisers selling on COFEE
                     x events each runs that month (base rate x that month's seasonal factor)
                     x tickets sold per event (median capacity x fill rate)
                     x median ticket price
                     x what COFEE keeps (fee - payment cost)

Organisers selling on COFEE come from an explicit target:
  organisers in the city  x  share who bring their own buyers  =  organisers COFEE targets in year 1
  targeted evenly over 12 months  x  conversion  =  organisers onboarded;  minus monthly drop-out.

Cases vary only the things nobody has measured yet (conversion, events per organiser, fill rate,
drop-out, acquisition cost). Organiser pool and prices stay at the measured/estimated middle, so the
conservative case is not a stack of every worst value at once. Pool size is tested separately.

Pricing options (organiser % + buyer %): 3+3, 2.5+2.5, 2+2. Payment cost 1.95% applies to the buyer's total.

Run: python3 research2/model_v4.py   (writes ../cofee-skill-events/data/bottomup.json)
"""
import csv, json, os, re, statistics as st

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'cofee-skill-events', 'data', 'bottomup.json')
MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
PG = 0.0195
OPS = 10000                       # monthly support + admin (assumption)
PRICING = {'6': (0.03, 0.03), '5': (0.025, 0.025), '4': (0.02, 0.02)}
PRICING_LABEL = {'6': '3% + 3% = 6%', '5': '2.5% + 2.5% = 5%', '4': '2% + 2% = 4%'}
CASES = ['conservative', 'base', 'best']
CASE_LABEL = {'conservative': 'Conservative', 'base': 'Base', 'best': 'Best case (unlikely)'}

def keeps(p):
    fo, fb = PRICING[p]
    return fo + fb - PG * (1 + fb)

# ------------------------------------------------------------------ evidence from the organiser lists
def evidence(city):
    rows = list(csv.DictReader(open(os.path.join(HERE, f'orgs_{city}.csv'))))
    prices, ev = [], []
    for r in rows:
        nums = [int(x.replace(',', '')) for x in re.findall(r'\d[\d,]*', r.get('ticket_price_inr') or '')]
        nums = [n for n in nums if 200 <= n <= 10000]
        if nums: prices.append(min(nums))
        e = (r.get('events_last_90d') or '').strip()
        if e.isdigit() and int(e) > 0: ev.append(int(e))
    return dict(rows=len(rows), price_n=len(prices), price_median=round(st.median(prices)),
                price_p25=round(st.quantiles(prices, n=4)[0]) if len(prices) >= 4 else min(prices),
                price_p75=round(st.quantiles(prices, n=4)[2]) if len(prices) >= 4 else max(prices),
                events_n=len(ev), events90_median=st.median(ev), events90_mean=round(sum(ev) / len(ev), 2))

def seasonality(city):
    acc = {m: [] for m in range(1, 13)}
    for r in csv.DictReader(open(os.path.join(HERE, 'seasonality.csv'))):
        if r['city'] == city: acc[int(r['month'])].append(float(r['index']))
    return [round(sum(v) / len(v), 2) for _, v in sorted(acc.items())]

def kochi_pool():
    path = os.path.join(HERE, 'capture_recapture_kochi.csv')
    r = next(csv.DictReader(open(path)), {}) if os.path.exists(path) else {}
    num = lambda c: int(r[c]) if (r.get(c) or '').strip().isdigit() else None
    a, b, ov = num('list_a_count'), num('list_b_count'), num('overlap')
    if a and b and ov:
        est = (a + 1) * (b + 1) / (ov + 1) - 1
        return dict(values=[round(est), round(est * 1.2), round(est * 1.4)], label='counted', status='Counted (two-list count)',
                    source=f'Instagram {a}, platforms {b}, on both {ov}: Chapman estimate; high end ×1.4 for list-overlap bias.')
    return dict(values=[55, 110, 220], label='assumption', status='Estimate, not yet counted',
                source='11 Kochi organisers with a dated event in the last 90 days were found by web search (orgs_kochi.csv). '
                       'Web search is judged to see 10–20% of them → 55–110; 220 if coverage is worse. '
                       'Replaced automatically once capture_recapture_kochi.csv is filled in.')

CITY = {
    'kochi': dict(name='Kochi', pool=kochi_pool(), seas=seasonality('Kochi'), ev=evidence('kochi')),
    'bengaluru': dict(name='Bengaluru', seas=seasonality('Bengaluru'), ev=evidence('bengaluru'),
        pool=dict(values=[100, 190, 350], label='assumption', status='Estimate, not yet counted',
                  source='ohblr.in listed 392 Bengaluru events on 17 Dec 2026; ~25% workshops ≈ 30 organisers visible at once; '
                         '× 2.5 turnover over 90 days ÷ 0.4 share that list on platforms ≈ 190 (range 100–350).')),
}

OPEN_SHARE = 0.55   # share of organisers whose buyers come mainly from their own following (assumption until interviews)
CAPACITY = 15       # median seats per session from listings that show it: 8, 15, 15, 20 (n=4)

# what varies by case: every one of these is unmeasured
P = {
    'conversion': dict(conservative=0.08, base=0.15, best=0.25,
        label='assumption', basis='Share of targeted organisers who end up selling on COFEE. Cold Meta-ad benchmarks give about 6% '
              '(20% become leads × 30% of leads run a paid event; funnel_benchmarks.md). Direct outreach to organisers already known '
              'to run paid events is assumed to do better. The pilot measures it.'),
    'events': dict(conservative=0.5, base=1.0, best=1.5,
        label='assumption', basis='Events per organiser per month (before the seasonal factor). Dated listings show about 1.4 (Kochi) '
              'and 1.8 (Bengaluru) events per organiser in 90 days, i.e. ~0.5–0.6 a month, but web search misses many sessions, '
              'so that is a floor. Conservative uses the floor; base assumes one a month.'),
    'fill': dict(conservative=0.6, base=0.8, best=1.0,
        label='assumption', basis=f'Share of seats sold. Median capacity is {CAPACITY} seats per session (listings showing 8, 15, 15, 20). '
              'No listing shows seats sold; one shows "sold out".'),
    'churn': dict(conservative=0.05, base=0.03, best=0.02,
        label='benchmark', basis='Monthly share of organisers who stop for good. Small-business software loses 3–7% a month '
              '(funnel_benchmarks.md §4); no data exists for workshop organisers.'),
    'cac': dict(conservative=5000, base=2000, best=1000,
        label='benchmark', basis='Cost to win one organiser = cost per lead ÷ share of leads who run an event (India Meta ads ₹250–1,500 per lead).'),
}

def project(city, case, pricing='6', pool=None, months=24):
    c = CITY[city]
    v = {k: P[k][case] for k in P}
    total = pool if pool is not None else c['pool']['values'][1]
    targeted = total * OPEN_SHARE
    price = c['ev']['price_median']
    tickets = CAPACITY * v['fill']
    k = keeps(pricing)
    active = 0.0; cum = 0.0; rows = []
    remaining = targeted
    for m in range(months):
        s = c['seas'][m % 12]
        if m < 12:
            tgt = targeted / 12                         # year 1: every open organiser approached once
            new = tgt * v['conversion']
        else:
            tgt = remaining / 12                        # year 2: re-approach those who said no, at half the rate
            new = tgt * v['conversion'] / 2
        remaining -= new if m < 12 else 0
        lost = active * v['churn']
        active = active - lost + new
        ev_per_org = v['events'] * s
        events = active * ev_per_org
        tix = events * tickets
        gmv = tix * price
        rev = gmv * k
        acq = new * v['cac']
        cost = OPS + acq
        cum += rev - cost
        city_events = total * v['events'] * s
        rows.append(dict(m=m + 1, month=MONTHS[m % 12], year=1 if m < 12 else 2, season=s,
                         targeted=round(tgt, 2), new=round(new, 2), lost=round(lost, 2), active=round(active, 2),
                         city_events=round(city_events, 1), events=round(events, 2), tickets=round(tix, 1),
                         gmv=round(gmv), rev=round(rev), acq=round(acq), cost=round(cost), pl=round(rev - cost), cum=round(cum)))
    Y = lambda y, f: sum(r[f] for r in rows if r['year'] == y)
    rev_org = v['events'] * tickets * price * k
    net_org = rev_org - v['churn'] * v['cac']
    be = OPS / net_org if net_org > 0 else None
    return dict(
        inputs=dict(pool=total, open_share=OPEN_SHARE, targeted=round(targeted, 1), conversion=v['conversion'],
                    onboarded_y1=round(targeted * v['conversion'], 1), events=v['events'], capacity=CAPACITY, fill=v['fill'],
                    tickets=round(tickets, 1), price=price, keeps=round(k, 4), churn=v['churn'], cac=v['cac'], ops=OPS,
                    gmv_org=round(v['events'] * tickets * price), rev_org=round(rev_org), net_org=round(net_org)),
        y1={f: Y(1, f) for f in ['gmv', 'rev', 'cost', 'acq', 'pl', 'events', 'tickets', 'city_events', 'new']},
        y2={f: Y(2, f) for f in ['gmv', 'rev', 'cost', 'acq', 'pl', 'events', 'tickets', 'city_events', 'new']},
        active_m12=rows[11]['active'], active_m24=rows[23]['active'],
        breakeven=round(be, 1) if be else None,
        breakeven_conv=round(be / targeted, 3) if be else None,
        first_profit=next((r['m'] for r in rows if r['pl'] > 0), None), cum24=rows[23]['cum'], rows=rows)

def build():
    out = dict(meta=dict(pg=PG, ops=OPS, open_share=OPEN_SHARE, capacity=CAPACITY, months=MONTHS,
                         pricing={p: dict(label=PRICING_LABEL[p], org=PRICING[p][0], buyer=PRICING[p][1], keeps=round(keeps(p), 4)) for p in PRICING},
                         cases=CASES, case_label=CASE_LABEL,
                         params={k: dict(values={c: P[k][c] for c in CASES}, label=P[k]['label'], basis=P[k]['basis']) for k in P}),
               cities={})
    for city, c in CITY.items():
        cd = dict(name=c['name'], pool=c['pool'], seas=c['seas'], ev=c['ev'], proj={}, grid=[])
        for case in CASES:
            cd['proj'][case] = {p: project(city, case, p) for p in PRICING}
        for pi, pool in enumerate(c['pool']['values']):
            for case in CASES:
                x = project(city, case, '6', pool)
                cd['grid'].append(dict(pool=pool, pool_idx=pi, case=case, active_m12=x['active_m12'], y1_rev=x['y1']['rev'],
                                       y1_pl=x['y1']['pl'], cum24=x['cum24'], first_profit=x['first_profit']))
        out['cities'][city] = cd
    json.dump(out, open(OUT, 'w'), ensure_ascii=False)
    return out

if __name__ == '__main__':
    o = build()
    for city, cd in o['cities'].items():
        e = cd['ev']
        print(f"\n{cd['name']}: pool {cd['pool']['values']} | median price ₹{e['price_median']} (n={e['price_n']}, IQR ₹{e['price_p25']}–{e['price_p75']}) | "
              f"events/90d median {e['events90_median']} mean {e['events90_mean']} (n={e['events_n']})")
        for case in CASES:
            for p in ['6', '5', '4']:
                x = cd['proj'][case][p]; i = x['inputs']
                print(f"  {case:12} {p}%  target {i['targeted']:5.1f} → onboard {i['onboarded_y1']:4.1f} | {i['events']}/mo × {i['tickets']:4.1f} tix × ₹{i['price']} "
                      f"= ₹{i['gmv_org']:,}/org/mo → keeps ₹{i['rev_org']}/org | Y1 GMV ₹{x['y1']['gmv']:,} rev ₹{x['y1']['rev']:,} P&L ₹{x['y1']['pl']:,} | "
                      f"BE {x['breakeven']} orgs ({x['breakeven_conv']}) | m24 {x['active_m24']}")
    print('\nwrote', os.path.normpath(OUT))
