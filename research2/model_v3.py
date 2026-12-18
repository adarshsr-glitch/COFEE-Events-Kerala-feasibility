"""
COFEE Events Kerala feasibility — bottom-up model v3

Changes from v2:
  - Kochi only (Bengaluru blocked until its own two-list count is done)
  - 3 groups instead of 6 segments (arts+hobby, fitness+niche, professional+tech)
  - City-wide capture-recapture for organiser count, with correlation-adjusted range
  - Filters (platform-dependent, one-off) default to None; model skips them and warns
  - Finite acquisition pool: reached organisers are removed each month
  - Single seasonal factor on GMV; flat 3% monthly churn (no dormancy mechanism)
  - Break-even inversion printed first, including ad spend for replacement
  - COFEE keeps 4.0% (corrected: 6% - 1.95% * 1.03 = 3.991%, rounded)
  - Projection blocked entirely when organiser count is missing

Every number is labelled: observed, assumption, benchmark, or needs_data.
"""

import csv, sys

# ---------------------------------------------------------------------------
# Seasonality index for Kochi (average of 6 segments from seasonality.csv)
# Label: assumption (calendar-based, low confidence)
# ---------------------------------------------------------------------------
MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
SEAS_KOCHI = [1.18, 1.14, 0.94, 0.95, 1.03, 0.91,
              0.85, 0.87, 0.94, 1.01, 1.10, 1.10]

# ---------------------------------------------------------------------------
# Organiser count: capture-recapture inputs (city-wide for Kochi)
#
# Set list_a_count, list_b_count, overlap from the manual two-list count.
# Until then, all three stay None and the projection is blocked.
# ---------------------------------------------------------------------------
KOCHI_CR = {
    'list_a_count': None,       # Instagram count (needs_data)
    'list_b_count': 22,         # District + Allevents (observed, orgs_kochi.csv)
    'overlap': None,            # organisers on both lists (needs_data)
    'correlation_factor': 1.4,  # assumption: adjust Chapman upward for positive
                                # correlation (bigger organisers appear on both lists,
                                # inflating overlap and underestimating total)
}

# ---------------------------------------------------------------------------
# 3 groups — collapsed from 6 segments because most have 1-5 Kochi rows
#
# share_of_list: observed from orgs_kochi.csv (22 rows)
# events_per_month: (low, mid, high) — assumption, needs interviews
# seats: (low, mid, high) — assumption, needs interviews
# price: observed median where data exists; assumption where thin
# ---------------------------------------------------------------------------
GROUPS = {
    'arts_hobby': {
        'segments': '1 Arts/crafts + 5 Hobby learning',
        'share_of_list': 11 / 22,   # observed: 9 arts + 2 hobby of 22 rows
        'events_per_month': (0.5, 1.5, 2.0),
        'seats': (8, 12, 18),
        'price': 1300,               # observed median (arts/crafts Kochi)
        'price_label': 'observed',
    },
    'fitness_niche': {
        'segments': '4 Fitness/wellness + 6 Niche experiences',
        'share_of_list': 8 / 22,    # observed: 5 fitness + 3 niche
        'events_per_month': (0.5, 1.0, 1.5),
        'seats': (8, 15, 20),
        'price': 1450,               # assumption — only 1 price (Trodly 1,450)
        'price_label': 'assumption (thin data)',
    },
    'professional_tech': {
        'segments': '2 Professional + 3 Software/technical',
        'share_of_list': 3 / 22,    # observed: 1 professional + 2 tech
        'events_per_month': (0.3, 0.8, 1.5),
        'seats': (12, 18, 25),
        'price': 600,                # observed (DevFest 399-599, only priced row)
        'price_label': 'observed (single source: DevFest)',
    },
}

# ---------------------------------------------------------------------------
# Filters: None = not yet measured, model skips and warns
# ---------------------------------------------------------------------------
FILTERS = {
    'platform_dependent_share': None,   # from interviews: "where did buyers come from?"
    'outside_price_range': 0.0,         # observable from listings (all within 300-10,000)
    'one_off_share': None,              # from interviews or grade-A/B dated rows only
}

# ---------------------------------------------------------------------------
# Funnel assumptions (benchmark ranges until ad test + pilot)
# ---------------------------------------------------------------------------
FUNNEL = {
    'monthly_reach_rate': (0.03, 0.05, 0.07),  # share of remaining pool per month
    'lead_rate': (0.10, 0.20, 0.35),            # reached -> lead
    'activation': (0.15, 0.30, 0.45),           # lead -> first paid event
    'churn': 0.03,                               # flat monthly permanent attrition
    'cpl': (1500, 600, 250),                     # cost per lead (INR)
}

# ---------------------------------------------------------------------------
# Costs and fees
# ---------------------------------------------------------------------------
PG_COST = 0.0195            # Cashfree published rate (need CoFee Connect actual)
FEE_ORG = 0.03
FEE_BUY = 0.03
# PG applies to buyer's total = base * (1 + FEE_BUY)
COFEE_KEEPS = FEE_ORG + FEE_BUY - PG_COST * (1 + FEE_BUY)   # 0.039915 ~ 4.0%
OPS = 10000                  # monthly ops + support (assumption)

CASE_NAMES = ['low', 'mid', 'high']
CASE_IDX = {'low': 0, 'mid': 1, 'high': 2}


# ===== Capture-recapture ====================================================

def chapman_estimate(a, b, overlap):
    """Chapman-corrected Lincoln-Petersen estimator.
    Returns None if any input is None or overlap is 0."""
    if any(x is None for x in (a, b, overlap)) or overlap == 0:
        return None
    return ((a + 1) * (b + 1)) / (overlap + 1) - 1


def cr_range(cr):
    """Return (low, high) range for city-wide organiser total.
    Low = Chapman estimate. High = Chapman * correlation_factor."""
    est = chapman_estimate(cr['list_a_count'], cr['list_b_count'], cr['overlap'])
    if est is None:
        return None
    low = round(est)
    high = round(est * cr['correlation_factor'])
    return (low, high)


# ===== Filtering =============================================================

def apply_filters(total, filters):
    """Apply each filter that has a value. Return (sam, warnings)."""
    sam = total
    warnings = []
    for name, val in filters.items():
        if val is not None:
            sam *= (1 - val)
        else:
            warnings.append(f'FILTER NOT YET MEASURED: {name}')
    return sam, warnings


# ===== Per-organiser economics ===============================================

def weighted_gmv_per_org(groups, case_idx):
    """Weighted-average monthly GMV per active organiser (before seasonality)."""
    total = 0
    for g in groups.values():
        total += (g['share_of_list']
                  * g['events_per_month'][case_idx]
                  * g['seats'][case_idx]
                  * g['price'])
    return total


def rev_per_org(groups, case_idx):
    """What COFEE keeps per active organiser per month (before seasonality)."""
    return weighted_gmv_per_org(groups, case_idx) * COFEE_KEEPS


# ===== Break-even inversion ==================================================

def breakeven_analysis(groups, funnel, pg_cost=PG_COST):
    """Print break-even for each case. Includes replacement cost from ad spend."""
    cofee_keeps = FEE_ORG + FEE_BUY - pg_cost * (1 + FEE_BUY)
    print('\n' + '=' * 72)
    print('BREAK-EVEN ANALYSIS (how many active organisers to cover monthly costs)')
    print('=' * 72)
    print(f'  Pricing: {FEE_ORG*100:.0f}% org + {FEE_BUY*100:.0f}% buyer')
    print(f'  PG cost: {pg_cost*100:.2f}% of buyer total')
    print(f'  COFEE keeps: {cofee_keeps*100:.2f}% of ticket price')
    print(f'  Ops cost: ₹{OPS:,}/month')
    print(f'  Churn: {funnel["churn"]*100:.0f}%/month (permanent attrition, assumption)')
    print()

    for ci, case in enumerate(CASE_NAMES):
        gmv_org = weighted_gmv_per_org(groups, ci)
        rev_org = gmv_org * cofee_keeps
        cac = funnel['cpl'][ci] / funnel['activation'][ci]
        replacement_cost = funnel['churn'] * cac
        net_per_org = rev_org - replacement_cost

        print(f'  {case.upper()} case:')
        print(f'    GMV per org/month:          ₹{gmv_org:,.0f}')
        print(f'    COFEE rev per org/month:    ₹{rev_org:,.0f}')
        print(f'    CAC (CPL / activation):     ₹{cac:,.0f}')
        print(f'    Replacement cost/org/month: ₹{replacement_cost:,.0f}  '
              f'(churn {funnel["churn"]*100:.0f}% × CAC)')
        print(f'    Net per org/month:          ₹{net_per_org:,.0f}')

        if net_per_org <= 0:
            print(f'    ** Acquisition destroys value: net per org is negative **')
            print(f'    Break-even: IMPOSSIBLE at this case')
        else:
            be = OPS / net_per_org
            print(f'    Break-even:                 {be:.1f} active organisers')
            print(f'    For ₹25k/mo profit:         {(OPS + 25000) / net_per_org:.0f} organisers')
            print(f'    For ₹50k/mo profit:         {(OPS + 50000) / net_per_org:.0f} organisers')

        print(f'    LTV ({1/funnel["churn"]:.0f} mo lifetime):     '
              f'₹{rev_org / funnel["churn"]:,.0f}')
        print(f'    LTV:CAC:                    '
              f'{(rev_org / funnel["churn"]) / cac:.1f}x')
        print()


# ===== PG cost sensitivity ===================================================

def pg_sensitivity(groups, funnel):
    """Show break-even at different PG cost levels."""
    print('\n' + '-' * 72)
    print('PG COST SENSITIVITY (mid case, break-even organisers)')
    print('-' * 72)
    ci = 1  # mid
    for pg in [0.0, 0.005, 0.01, 0.015, 0.0195]:
        keeps = FEE_ORG + FEE_BUY - pg * (1 + FEE_BUY)
        gmv_org = weighted_gmv_per_org(groups, ci)
        rev_org = gmv_org * keeps
        cac = funnel['cpl'][ci] / funnel['activation'][ci]
        replacement = funnel['churn'] * cac
        net = rev_org - replacement
        be = OPS / net if net > 0 else float('inf')
        print(f'  PG {pg*100:5.2f}% → keeps {keeps*100:.2f}% → '
              f'rev/org ₹{rev_org:,.0f} → break-even {be:.1f} orgs')
    print()


# ===== Monthly projection (Kochi only) ======================================

def run_projection(total_orgs, groups, filters, funnel, case_idx, months=24):
    """Month-by-month projection with finite pool depletion.
    Returns (rows, filter_warnings)."""
    sam, warnings = apply_filters(total_orgs, filters)
    pool = sam
    active = 0.0
    cum = 0
    rows = []

    for m in range(months):
        mo = m % 12
        season = SEAS_KOCHI[mo]

        # Finite pool: reach a share of what remains
        reach_rate = funnel['monthly_reach_rate'][case_idx]
        reached = pool * reach_rate
        pool -= reached

        leads = reached * funnel['lead_rate'][case_idx]
        new = leads * funnel['activation'][case_idx]
        active = active * (1 - funnel['churn']) + new

        # GMV across groups, with seasonality
        gmv = 0
        for g in groups.values():
            seg_orgs = active * g['share_of_list']
            seg_gmv = (seg_orgs
                       * g['events_per_month'][case_idx]
                       * g['seats'][case_idx]
                       * g['price']
                       * season)
            gmv += seg_gmv

        net_rev = gmv * COFEE_KEEPS
        ad_spend = leads * funnel['cpl'][case_idx]
        spend = OPS + ad_spend
        profit = net_rev - spend
        cum += profit

        cal = MONTHS[mo] + (' 27' if m < 12 else ' 28')
        rows.append(dict(
            month=m + 1,
            cal=cal,
            new=round(new, 2),
            active=round(active, 1),
            pool_left=round(pool, 0),
            gmv=round(gmv),
            net_rev=round(net_rev),
            ad_spend=round(ad_spend),
            spend=round(spend),
            profit=round(profit),
            cum=round(cum),
        ))

    return rows, warnings


# ===== Main ==================================================================

def main():
    # --- Always print break-even first ---
    breakeven_analysis(GROUPS, FUNNEL)
    pg_sensitivity(GROUPS, FUNNEL)

    # --- Check whether the organiser count exists ---
    rng = cr_range(KOCHI_CR)
    if rng is None:
        print('=' * 72)
        print('PROJECTION BLOCKED: organiser count not yet measured for Kochi')
        print('=' * 72)
        print()
        print('The capture-recapture inputs are incomplete:')
        print(f'  list_a (Instagram):   {KOCHI_CR["list_a_count"]}')
        print(f'  list_b (platforms):   {KOCHI_CR["list_b_count"]}')
        print(f'  overlap:              {KOCHI_CR["overlap"]}')
        print()
        print('To unblock: do the manual Instagram count for Kochi (all segments,')
        print('same 90-day window as the platform list), fill in list_a_count and')
        print('overlap in KOCHI_CR at the top of this file, then re-run.')
        print()
        print('The break-even analysis above tells you how many organisers COFEE')
        print('needs. The two-list count tells you how many exist. Together they')
        print('answer whether the pool is large enough.')
        return

    cr_low, cr_high = rng
    print(f'Capture-recapture estimate: {cr_low} – {cr_high} organisers in Kochi')
    print(f'  (Chapman: {cr_low}, correlation-adjusted ×{KOCHI_CR["correlation_factor"]}: {cr_high})')
    print()

    # Run projection at both ends of the CR range
    all_csv_rows = []
    for cr_label, total_orgs in [('cr_low', cr_low), ('cr_high', cr_high)]:
        for ci, case in enumerate(CASE_NAMES):
            rows, warnings = run_projection(
                total_orgs, GROUPS, FILTERS, FUNNEL, ci)

            for w in warnings:
                rows[0]['_warning'] = w

            for x in rows:
                all_csv_rows.append(dict(
                    cr_estimate=cr_label,
                    total_orgs=total_orgs,
                    case=case,
                    **{k: v for k, v in x.items() if k != '_warning'}
                ))

            # Print summary
            y1 = rows[:12]
            y2 = rows[12:]
            be_month = next((x['month'] for x in rows if x['profit'] > 0), None)
            print(
                f'{cr_label:7} {case:5} '
                f'orgs m12 {rows[11]["active"]:5.1f} m24 {rows[23]["active"]:5.1f} '
                f'pool left {rows[23]["pool_left"]:4.0f} | '
                f'GMV y1 {sum(x["gmv"] for x in y1)/1e5:5.1f}L '
                f'y2 {sum(x["gmv"] for x in y2)/1e5:5.1f}L | '
                f'net y1 {sum(x["net_rev"] for x in y1)/1e5:5.2f}L '
                f'y2 {sum(x["net_rev"] for x in y2)/1e5:5.2f}L | '
                f'spend y1 {sum(x["spend"] for x in y1)/1e5:5.2f}L | '
                f'first profit mo {be_month} | '
                f'cum m24 {rows[23]["cum"]/1e5:6.2f}L'
            )

        if warnings:
            print()
            for w in warnings:
                print(f'  ⚠ {w}')
        print()

    # Write CSV (same shape concept as v2, with extra columns for pool and CR estimate)
    if all_csv_rows:
        fieldnames = list(all_csv_rows[0].keys())
        with open('projection_v3.csv', 'w', newline='') as f:
            w = csv.DictWriter(f, fieldnames=fieldnames)
            w.writeheader()
            w.writerows(all_csv_rows)
        print(f'Written {len(all_csv_rows)} rows to projection_v3.csv')


if __name__ == '__main__':
    main()


# ---------------------------------------------------------------------------
# V3 vs V2 comparison notes (18 Dec 2026)
#
# Structural differences:
#   1. Scope: v3 is Kochi only. v2 ran Kochi + Bengaluru combined.
#   2. Organiser count: v3 uses capture-recapture (blocked until measured).
#      v2 used 55/110/220 for Kochi from a "10-20% coverage" guess.
#   3. Pool depletion: v3 tracks unreached organisers and depletes them
#      each month. v2 reached 1/12 of the same pool forever. This makes
#      v3 year-2 acquisition slower and more realistic.
#   4. Churn: v3 uses flat 3% permanent attrition. v2 used 8%/5%/3% by
#      case. v3 is lower at the low end, which partly offsets the smaller
#      pool.
#   5. Seasonality: v3 applies one seasonal factor to GMV (same index as
#      v2). No dormancy mechanism. v2 also applied seasonality to GMV only,
#      but the churn note in funnel_benchmarks.md recommended adding
#      dormancy — v3 deliberately does not, to avoid double-counting.
#   6. Groups: v3 uses 3 groups with group-specific prices. v2 used one
#      city-wide price (Kochi ₹1,300, Bengaluru ₹1,500).
#   7. Filters: v3 defaults platform-dependent and one-off to None (not
#      applied). v2 applied SAM filter of 40%/55%/70%.
#   8. COFEE keeps: v3 uses 4.0% (corrected). v2 used ~4.05% (PG applied
#      to base price, not buyer total).
#   9. Break-even: v3 prints break-even before the projection. v2 did not.
#  10. Buyer drop-off: v3 does not model buyer drop-off from the 3% fee.
#      v2 applied 14%/7%/0% from the StubHub study. That study measured
#      fee transparency, not fee existence, so the v2 application was
#      inappropriate.
#
# Effect on numbers (at comparable inputs):
#   With mock CR data producing ~107 Kochi organisers (comparable to v2's
#   mid-case 110), and no SAM filter applied:
#
#   v2 mid (3%+3%, Kochi+Bengaluru): 3.8 orgs at m12, 5.8 at m24
#   v3 mid (cr_low=107, Kochi only):  2.5 orgs at m12, 3.0 at m24
#
#   v3 is smaller because:
#     - Kochi only (no Bengaluru's ~190 organisers)
#     - Finite pool depletes (year 2 acquisition slower)
#     - Different group-weighted GMV (v3 ₹20,787/org vs v2 ~₹29,250 at
#       mid, because professional/tech group has lower price and fewer
#       events, dragging down the weighted average)
#
#   v3 high (cr_high=150): 11.4 at m12, 12.7 at m24 — just below the
#   13-org break-even target. Profitable from month 5.
#
#   The key insight from v3: the mid case reaches only 3 organisers with
#   a 107-organiser pool, well short of the 13 needed for break-even.
#   Either the pool must be larger (~150+) and conversion must land at
#   the high end, or the business does not work for Kochi alone.
# ---------------------------------------------------------------------------
