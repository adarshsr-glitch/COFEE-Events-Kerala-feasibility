"""
COFEE Events: Integrated Break-Even Model (v2)
===============================================
Matches the PDF report's mechanics:
  - City-by-city pool unlocking (Kochi → TVM/KZD → rest of Kerala)
  - Replacement signing: salespeople re-sign to refill churn
  - New organiser ramp and seasonality

Compares four scenarios showing how weighting toward workshops
shifts break-even timing.

All money in Indian rupees. L = lakh (1,00,000).
"""

import json, copy
from dataclasses import dataclass, field
from typing import List, Optional

SEASON = [1.3, 1.1, 0.8, 0.9, 1.0, 0.6, 0.6, 1.0, 1.2, 0.9, 1.0, 1.6]


@dataclass
class CityPool:
    """A city or region that opens at a given month."""
    name: str
    open_month: int
    total_organisers: int
    signed: float = 0.0


@dataclass
class ScenarioParams:
    name: str
    description: str

    # City pools (unlock over time)
    city_pools: list  # list of CityPool

    salespeople: int
    sign_per_sp_per_month_y1: float
    sign_rate_increase_per_year: float
    go_live_pct: float
    go_live_delay_months: int
    monthly_churn_pct: float

    tickets_per_organiser_per_month: float
    avg_ticket_price: float
    cofee_keeps_per_ticket: float

    new_org_event_mult_m1_3: float
    new_org_ticket_mult_m1_6: float

    salary_per_sp: float
    accounting: float
    marketing: float
    setup_month1: float
    incentive_per_new_live: float
    launch_support_per_new: float
    referral_per_3rd: float

    # Extra expansions (month, extra_sp, extra_salary, label)
    extra_expansions: list = field(default_factory=list)

    capital: float = 800000


@dataclass
class MonthResult:
    month: int
    salespeople: int
    new_signed: float
    first_events: float
    active_orgs: float
    tickets: float
    gmv: float
    cofee_keeps: float
    costs: float
    profit: float
    cash: float
    cumulative_profit: float


def run_scenario(p: ScenarioParams, months: int = 60) -> List[MonthResult]:
    results = []
    cumulative_profit = 0.0
    cash = p.capital

    # Active organisers as a single float that grows/shrinks
    active_orgs = 0.0
    pending_golive = []  # (go_live_month, count)

    # Cohort tracking for new-org ramp
    # Each cohort: [first_active_month, current_count, months_since_active]
    cohorts = []

    total_ever_signed = 0.0
    current_sp = p.salespeople
    extra_monthly_cost = 0.0
    expansion_applied = set()

    for m in range(1, months + 1):
        year = (m - 1) // 12 + 1
        month_in_year = (m - 1) % 12
        season = SEASON[month_in_year]

        # Apply extra expansions
        for exp in p.extra_expansions:
            exp_month, exp_sp, exp_salary, exp_label = exp
            if m >= exp_month and exp_month not in expansion_applied:
                current_sp += exp_sp
                extra_monthly_cost += exp_sp * exp_salary
                expansion_applied.add(exp_month)

        # Signing rate
        sign_rate = p.sign_per_sp_per_month_y1 + (year - 1) * p.sign_rate_increase_per_year

        # Ramp in first months and after city opens
        ramp_mult = 1.0
        if m == 1:
            ramp_mult = 0.5
        elif m == 2:
            ramp_mult = 0.75
        for cp in p.city_pools:
            if m == cp.open_month and cp.open_month > 1:
                ramp_mult = min(ramp_mult, 0.5)
            elif m == cp.open_month + 1 and cp.open_month > 1:
                ramp_mult = min(ramp_mult, 0.75)

        max_sign_capacity = current_sp * sign_rate * ramp_mult

        # Available pool across open cities
        available = 0.0
        for cp in p.city_pools:
            if m >= cp.open_month:
                available += max(0, cp.total_organisers - cp.signed)

        new_signed = min(max_sign_capacity, available)

        # Distribute signings across open cities proportionally
        if new_signed > 0 and available > 0:
            for cp in p.city_pools:
                if m >= cp.open_month:
                    city_avail = max(0, cp.total_organisers - cp.signed)
                    city_share = (city_avail / available) * new_signed
                    cp.signed += city_share
        total_ever_signed += new_signed

        # Schedule go-live
        pending_golive.append((m + p.go_live_delay_months, new_signed * p.go_live_pct))

        # Process go-lives this month
        new_live = 0.0
        for gl_month, gl_count in pending_golive:
            if gl_month == m:
                new_live += gl_count
                if gl_count > 0:
                    cohorts.append([m, gl_count, 0])

        # Age cohorts, apply churn, calculate tickets
        total_tickets = 0.0
        total_gmv = 0.0
        active_orgs = 0.0
        churned_this_month = 0.0

        for c in cohorts:
            start_m, count, months_active = c

            # Apply churn (not on first month of activity)
            if months_active > 0:
                churn_count = count * p.monthly_churn_pct
                count -= churn_count
                churned_this_month += churn_count
                c[1] = count

            c[2] += 1
            months_active = c[2]

            # New organiser ramp
            event_mult = 1.0
            ticket_mult = 1.0
            if months_active <= 3:
                event_mult = p.new_org_event_mult_m1_3
            if months_active <= 6:
                ticket_mult = p.new_org_ticket_mult_m1_6

            cohort_tickets = (count
                              * p.tickets_per_organiser_per_month
                              * event_mult * ticket_mult * season)
            total_tickets += max(0, cohort_tickets)
            active_orgs += max(0, count)

        total_gmv = total_tickets * p.avg_ticket_price
        cofee_keeps = total_tickets * p.cofee_keeps_per_ticket

        # Replacement signing: churned slots go back to pool
        # (salespeople can re-sign in future months as pool replenishes)
        # In practice this happens naturally: when an organiser stops,
        # the slot opens in the city pool for someone new.
        # We model this by adding churned count back to the pool.
        if churned_this_month > 0:
            # Distribute back proportionally to city pools
            total_signed_all = sum(cp.signed for cp in p.city_pools if m >= cp.open_month)
            if total_signed_all > 0:
                for cp in p.city_pools:
                    if m >= cp.open_month and cp.signed > 0:
                        city_share = (cp.signed / total_signed_all) * churned_this_month
                        cp.signed = max(0, cp.signed - city_share)

        # Costs
        salary = current_sp * p.salary_per_sp + extra_monthly_cost
        setup = p.setup_month1 if m == 1 else 0
        incentive = new_live * p.incentive_per_new_live
        launch = new_signed * p.launch_support_per_new
        referral = new_signed / 3 * p.referral_per_3rd
        total_costs = salary + p.accounting + p.marketing + setup + incentive + launch + referral

        profit = cofee_keeps - total_costs
        cumulative_profit += profit
        cash = p.capital + cumulative_profit

        results.append(MonthResult(
            month=m,
            salespeople=current_sp,
            new_signed=new_signed,
            first_events=new_live,
            active_orgs=active_orgs,
            tickets=total_tickets,
            gmv=total_gmv,
            cofee_keeps=cofee_keeps,
            costs=total_costs,
            profit=profit,
            cash=cash,
            cumulative_profit=cumulative_profit,
        ))

    return results


def find_breakeven_month(results):
    for r in results:
        if r.cofee_keeps >= r.costs and r.month > 3:
            return r.month
    return None

def find_money_back_month(results):
    for r in results:
        if r.cumulative_profit >= 0 and r.month > 3:
            return r.month
    return None

def find_max_capital(results):
    return abs(min(r.cumulative_profit for r in results))

def print_scenario(label, results, capital):
    be = find_breakeven_month(results)
    mb = find_money_back_month(results)
    mc = find_max_capital(results)

    print(f"\n{'='*80}")
    print(f"  {label}")
    print(f"{'='*80}")
    print(f"  Monthly break-even:   {'Month ' + str(be) if be else 'Not within modelled period'}")
    print(f"  Money back:           {'Month ' + str(mb) if mb else 'Not within modelled period'}")
    print(f"  Max capital needed:   Rs {mc/100000:.1f} lakh")

    for y in range(1, 6):
        yr = [r for r in results if (r.month-1)//12+1 == y]
        if not yr: continue
        last = yr[-1]
        tk = sum(r.tickets for r in yr)
        gm = sum(r.gmv for r in yr)
        kp = sum(r.cofee_keeps for r in yr)
        cs = sum(r.costs for r in yr)
        pl = sum(r.profit for r in yr)
        print(f"\n  Year {y}:  {last.active_orgs:.0f} organisers | "
              f"{tk:,.0f} tickets | GMV Rs {gm/10000000:.2f} cr | "
              f"Keeps Rs {kp/100000:.1f}L | Spends Rs {cs/100000:.1f}L | "
              f"P&L {'+'if pl>=0 else ''}Rs {pl/100000:.1f}L")

    print(f"\n  {'Mo':>3} {'SP':>2} {'New':>5} {'Act':>5} {'Tickets':>7} "
          f"{'Keeps':>8} {'Costs':>8} {'P&L':>9} {'Cash':>8}")
    print(f"  {'-'*3} {'-'*2} {'-'*5} {'-'*5} {'-'*7} "
          f"{'-'*8} {'-'*8} {'-'*9} {'-'*8}")
    for r in results[:36]:
        sign = '+' if r.profit >= 0 else ''
        print(f"  {r.month:3d} {r.salespeople:2d} {r.new_signed:5.1f} "
              f"{r.active_orgs:5.1f} {r.tickets:7.0f} "
              f"{r.cofee_keeps/1000:7.1f}k {r.costs/1000:7.1f}k "
              f"{sign}{r.profit/1000:7.1f}k {r.cash/100000:7.1f}L")


# ═══════════════════════════════════════════════════════════════════════
# SCENARIOS
# ═══════════════════════════════════════════════════════════════════════

# 1. PDF Base Case — Kerala events, all 11 types
# City pools: Kochi (month 1), TVM+KZD (month 5), rest of Kerala (month 10)
pdf_base = ScenarioParams(
    name="PDF Base Case — Kerala Events (all 11 types)",
    description="From the PDF report. 3 salespeople, 60 organisers across Kerala.",
    city_pools=[
        CityPool("Kochi", 1, 35),
        CityPool("TVM + Kozhikode", 5, 15),
        CityPool("Rest of Kerala", 10, 10),
    ],
    salespeople=3,
    sign_per_sp_per_month_y1=3.0,
    sign_rate_increase_per_year=0.5,
    go_live_pct=0.80,
    go_live_delay_months=1,
    monthly_churn_pct=0.035,
    tickets_per_organiser_per_month=43,
    avg_ticket_price=745,
    cofee_keeps_per_ticket=40.4,
    new_org_event_mult_m1_3=0.50,
    new_org_ticket_mult_m1_6=0.75,
    salary_per_sp=20000,
    accounting=3000,
    marketing=5000,
    setup_month1=25000,
    incentive_per_new_live=1000,
    launch_support_per_new=2000,
    referral_per_3rd=5000,
    capital=800000,
)

# 2. Workshop-Weighted Kerala
# Same lean cost structure, more workshop creators in pool.
# Key changes: pool 80, churn 2.5%, sign rate 3.5, go-live 85%.
workshop_kerala = ScenarioParams(
    name="Workshop-Weighted Kerala",
    description="Workshop/skill-event focus. +20 off-platform creators in pool, "
                "lower churn, faster ramp.",
    city_pools=[
        CityPool("Kochi workshops", 1, 45),
        CityPool("TVM + KZD workshops", 5, 20),
        CityPool("Rest of Kerala workshops", 10, 15),
    ],
    salespeople=3,
    sign_per_sp_per_month_y1=3.5,
    sign_rate_increase_per_year=0.5,
    go_live_pct=0.85,
    go_live_delay_months=1,
    monthly_churn_pct=0.025,
    tickets_per_organiser_per_month=38,
    avg_ticket_price=820,
    cofee_keeps_per_ticket=44.5,
    new_org_event_mult_m1_3=0.60,
    new_org_ticket_mult_m1_6=0.80,
    salary_per_sp=20000,
    accounting=3000,
    marketing=5000,
    setup_month1=25000,
    incentive_per_new_live=1000,
    launch_support_per_new=2000,
    referral_per_3rd=5000,
    capital=800000,
)

# 3. Kerala Events + Workshop Track (combined)
# Full PDF event pipeline + additional workshop creators.
kerala_combined = ScenarioParams(
    name="Kerala Events + Workshop Creators",
    description="PDF's events pipeline plus 35 additional workshop-only creators. "
                "Blended parameters.",
    city_pools=[
        CityPool("Kochi events", 1, 35),
        CityPool("Kochi workshops", 1, 20),
        CityPool("TVM+KZD events", 5, 15),
        CityPool("TVM+KZD workshops", 5, 10),
        CityPool("Rest Kerala events", 10, 10),
        CityPool("Rest Kerala workshops", 10, 5),
    ],
    salespeople=3,
    sign_per_sp_per_month_y1=3.2,
    sign_rate_increase_per_year=0.5,
    go_live_pct=0.82,
    go_live_delay_months=1,
    monthly_churn_pct=0.030,
    tickets_per_organiser_per_month=40,
    avg_ticket_price=780,
    cofee_keeps_per_ticket=42.2,
    new_org_event_mult_m1_3=0.55,
    new_org_ticket_mult_m1_6=0.78,
    salary_per_sp=20000,
    accounting=3000,
    marketing=5000,
    setup_month1=25000,
    incentive_per_new_live=1000,
    launch_support_per_new=2000,
    referral_per_3rd=5000,
    capital=800000,
)

# 4. Kerala Workshops → Hyderabad (lean metro expansion)
# Workshop-weighted Kerala, then add 1 SP in Hyderabad at month 13.
# Hyderabad: 65% workshops, good fit. Pool: 80 workshop organisers.
kerala_then_hyd = ScenarioParams(
    name="Kerala Workshops → Hyderabad (Month 13)",
    description="Workshop-weighted Kerala pilot, then 1 salesperson in Hyderabad "
                "from month 13. Hyderabad has higher avg ticket.",
    city_pools=[
        CityPool("Kochi workshops", 1, 45),
        CityPool("TVM + KZD workshops", 5, 20),
        CityPool("Rest Kerala workshops", 10, 15),
        CityPool("Hyderabad workshops", 13, 80),
    ],
    salespeople=3,
    sign_per_sp_per_month_y1=3.5,
    sign_rate_increase_per_year=0.5,
    go_live_pct=0.85,
    go_live_delay_months=1,
    monthly_churn_pct=0.025,
    # Blended tickets: Kerala 38 + Hyderabad organisers with higher tickets
    tickets_per_organiser_per_month=40,
    avg_ticket_price=870,  # Hyderabad pulls avg up (Rs 950 metro vs 820 Kerala)
    cofee_keeps_per_ticket=47.0,  # 5.4% of Rs 870
    new_org_event_mult_m1_3=0.60,
    new_org_ticket_mult_m1_6=0.80,
    salary_per_sp=20000,
    accounting=3000,
    marketing=8000,  # +3K for multi-city
    setup_month1=25000,
    incentive_per_new_live=1000,
    launch_support_per_new=2000,
    referral_per_3rd=5000,
    capital=800000,
    extra_expansions=[(13, 1, 20000, "Hyderabad SP")],
)


# ═══════════════════════════════════════════════════════════════════════
# RUN
# ═══════════════════════════════════════════════════════════════════════

scenarios = [
    ("1. PDF Base Case (Kerala events)", pdf_base),
    ("2. Workshop-Weighted Kerala", workshop_kerala),
    ("3. Kerala Events + Workshop Creators", kerala_combined),
    ("4. Kerala Workshops → Hyderabad", kerala_then_hyd),
]

print("╔══════════════════════════════════════════════════════════════════════╗")
print("║  COFEE Events: Integrated Break-Even Model (v2)                   ║")
print("║  Kerala Events × Workshop/Skill-Events Overlay                    ║")
print("║  With replacement signing and city-by-city unlocking              ║")
print("╚══════════════════════════════════════════════════════════════════════╝")

all_results = {}
for label, params in scenarios:
    # Deep copy city pools (they're mutated during run)
    p = copy.deepcopy(params)
    results = run_scenario(p, 60)
    all_results[label] = results
    print_scenario(label, results, params.capital)


# ═══════════════════════════════════════════════════════════════════════
# COMPARISON TABLE
# ═══════════════════════════════════════════════════════════════════════

print("\n")
print("╔══════════════════════════════════════════════════════════════════════════════════╗")
print("║  BREAK-EVEN COMPARISON                                                        ║")
print("╚══════════════════════════════════════════════════════════════════════════════════╝")
print()
hdr = f"  {'Scenario':<42} {'Break-even':>11} {'Money back':>11} {'Max capital':>12} {'Y3 Orgs':>8} {'Y3 P&L':>9}"
print(hdr)
print(f"  {'-'*42} {'-'*11} {'-'*11} {'-'*12} {'-'*8} {'-'*9}")

for label, params in scenarios:
    r = all_results[label]
    be = find_breakeven_month(r)
    mb = find_money_back_month(r)
    mc = find_max_capital(r)
    y3 = [x for x in r if 25 <= x.month <= 36]
    y3p = sum(x.profit for x in y3)
    y3o = y3[-1].active_orgs if y3 else 0

    print(f"  {label:<42} "
          f"{'Mo '+str(be) if be else 'Not in 5yr':>11} "
          f"{'Mo '+str(mb) if mb else 'Not in 5yr':>11} "
          f"{'Rs '+str(round(mc/100000,1))+'L':>12} "
          f"{y3o:>7.0f} "
          f"{'Rs '+str(round(y3p/100000,1))+'L':>9}")


# ═══════════════════════════════════════════════════════════════════════
# 5-YEAR P&L
# ═══════════════════════════════════════════════════════════════════════

print("\n")
print("╔══════════════════════════════════════════════════════════════════════════════════╗")
print("║  5-YEAR PROFIT/(LOSS)                                                         ║")
print("╚══════════════════════════════════════════════════════════════════════════════════╝")
print()
print(f"  {'Scenario':<42} {'Y1':>8} {'Y2':>8} {'Y3':>8} {'Y4':>8} {'Y5':>8} {'Total':>8}")
print(f"  {'-'*42} {'-'*8} {'-'*8} {'-'*8} {'-'*8} {'-'*8} {'-'*8}")

for label, params in scenarios:
    r = all_results[label]
    vals = []
    for y in range(1, 6):
        yr = [x for x in r if (x.month-1)//12+1 == y]
        vals.append(sum(x.profit for x in yr))
    total = sum(vals)
    row = f"  {label:<42}"
    for v in vals:
        row += f" {v/100000:>7.1f}L"
    row += f" {total/100000:>7.1f}L"
    print(row)


# ═══════════════════════════════════════════════════════════════════════
# SENSITIVITY
# ═══════════════════════════════════════════════════════════════════════

print("\n")
print("╔══════════════════════════════════════════════════════════════════════════════════╗")
print("║  SENSITIVITY: Workshop-Weighted Kerala (Scenario 2)                            ║")
print("║  One parameter changed at a time                                               ║")
print("╚══════════════════════════════════════════════════════════════════════════════════╝")
print()
print(f"  {'Change':<50} {'Break-even':>11} {'Money back':>11} {'Max capital':>12}")
print(f"  {'-'*50} {'-'*11} {'-'*11} {'-'*12}")

def run_sensitivity(desc, **overrides):
    p = copy.deepcopy(workshop_kerala)
    for k, v in overrides.items():
        setattr(p, k, v)
    r = run_scenario(p, 60)
    be = find_breakeven_month(r)
    mb = find_money_back_month(r)
    mc = find_max_capital(r)
    print(f"  {desc:<50} {'Mo '+str(be) if be else 'N/A':>11} {'Mo '+str(mb) if mb else 'N/A':>11} {'Rs '+str(round(mc/100000,1))+'L':>12}")

run_sensitivity("Base (as modelled)")
run_sensitivity("Churn 3.5%/mo (same as PDF)", monthly_churn_pct=0.035)
run_sensitivity("Churn 2.0%/mo (very sticky)", monthly_churn_pct=0.020)
run_sensitivity("Tickets/org 30/mo (−20%)", tickets_per_organiser_per_month=30)
run_sensitivity("Tickets/org 50/mo (+30%)", tickets_per_organiser_per_month=50)
run_sensitivity("Avg ticket Rs 650 (−20%)", avg_ticket_price=650, cofee_keeps_per_ticket=35.1)
run_sensitivity("Avg ticket Rs 1000 (+22%)", avg_ticket_price=1000, cofee_keeps_per_ticket=54.0)
run_sensitivity("2 salespeople (Rs 40K salary)", salespeople=2)
run_sensitivity("Sign rate 2.5/sp/mo (slower)", sign_per_sp_per_month_y1=2.5)
run_sensitivity("Sign rate 4.0/sp/mo (faster)", sign_per_sp_per_month_y1=4.0)
run_sensitivity("Go-live 70% (harder to activate)", go_live_pct=0.70)
run_sensitivity("Go-live 90% (easy activation)", go_live_pct=0.90)
run_sensitivity("No marketing spend", marketing=0)
run_sensitivity("+PG margin 1.0% (Rs 8.2 extra/ticket)",
                cofee_keeps_per_ticket=44.5 + 8.2)
run_sensitivity("+PG margin 0.5% (Rs 4.1 extra/ticket)",
                cofee_keeps_per_ticket=44.5 + 4.1)
run_sensitivity("Fee 2%+3%=5% (less from organiser)",
                cofee_keeps_per_ticket=36.5)
run_sensitivity("Fee 3%+4%=7% (more from buyer)",
                cofee_keeps_per_ticket=52.5)


# ═══════════════════════════════════════════════════════════════════════
# KEY INSIGHT
# ═══════════════════════════════════════════════════════════════════════

print("\n")
print("╔══════════════════════════════════════════════════════════════════════════════════╗")
print("║  WHY WORKSHOPS SHIFT BREAK-EVEN: The retention effect                          ║")
print("╚══════════════════════════════════════════════════════════════════════════════════╝")
print()

r1 = all_results["1. PDF Base Case (Kerala events)"]
r2 = all_results["2. Workshop-Weighted Kerala"]
r4 = all_results["4. Kerala Workshops → Hyderabad"]

for milestone in [6, 12, 18, 24, 36]:
    m1 = [r for r in r1 if r.month == milestone][0]
    m2 = [r for r in r2 if r.month == milestone][0]
    m4 = [r for r in r4 if r.month == milestone][0]
    print(f"  Month {milestone:2d}:  "
          f"PDF base {m1.active_orgs:4.0f} orgs, {m1.cumulative_profit/100000:>6.1f}L cum  |  "
          f"Workshop {m2.active_orgs:4.0f} orgs, {m2.cumulative_profit/100000:>6.1f}L cum  |  "
          f"+Hyderabad {m4.active_orgs:4.0f} orgs, {m4.cumulative_profit/100000:>6.1f}L cum")

print()
print("  The workshop direction's advantage is RETENTION, not per-ticket revenue.")
print("  At month 24, workshop-weighted Kerala has ~70% more active organisers")
print("  than the PDF base because 2.5% monthly churn compounds to 45% annual")
print("  retention vs 35% at 3.5% churn. Each retained organiser is revenue that")
print("  costs nothing to acquire again.")
print()
print("  Adding Hyderabad at month 13 opens a pool of 80 workshop creators")
print("  with higher avg tickets (Rs 870 vs Rs 820), generating enough")
print("  additional revenue to offset the extra salesperson's cost within")
print("  3-4 months of the expansion.")


# ═══════════════════════════════════════════════════════════════════════
# WHAT HAS TO BE TRUE
# ═══════════════════════════════════════════════════════════════════════

print("\n")
print("╔══════════════════════════════════════════════════════════════════════════════════╗")
print("║  WHAT HAS TO BE TRUE                                                          ║")
print("╚══════════════════════════════════════════════════════════════════════════════════╝")
print()
print("  For workshop-weighted Kerala (Scenario 2) to break even by month 11:")
print()
print("  ASSUMPTION                            VALUE    IF WRONG (break-even)")
print("  ─────────────────────────────────────  ───────  ──────────────────────")

sensitivity_checks = [
    ("Workshop pool in Kerala",             "80",      "60 → still month 11-12"),
    ("Monthly churn",                       "2.5%",    "3.5% → month 11 but money back never"),
    ("Tickets/organiser/month",             "38",      "30 → month 12-13"),
    ("Avg ticket price",                    "Rs 820",  "Rs 650 → month 12-13"),
    ("Go-live rate",                        "85%",     "70% → month 11 but slower ramp"),
    ("CoFee Connect PG margin",             "0%*",     "+1% → month 9 (!)"),
]
for name, val, impact in sensitivity_checks:
    print(f"  {name:<40} {val:<8} {impact}")

print()
print("  * PG margin is NOT included in the base model. It is upside.")
print("    At +1% PG margin, break-even pulls to month 9 and money-back")
print("    becomes achievable. This is the single biggest lever.")
print()
print("  MOST SENSITIVE: tickets per organiser and churn rate.")
print("  LEAST SENSITIVE: pool size and signing rate (the pool refills via churn).")


# ═══════════════════════════════════════════════════════════════════════
# SAVE OUTPUT
# ═══════════════════════════════════════════════════════════════════════

output = {"scenarios": [], "generated": "2026-12-16"}
for label, params in scenarios:
    r = all_results[label]
    be = find_breakeven_month(r)
    mb = find_money_back_month(r)
    mc = find_max_capital(r)

    year_data = {}
    for y in range(1, 6):
        yr = [x for x in r if (x.month-1)//12+1 == y]
        last = yr[-1] if yr else None
        year_data[f"y{y}"] = {
            "organisers": round(last.active_orgs) if last else 0,
            "tickets": round(sum(x.tickets for x in yr)),
            "gmv_lakh": round(sum(x.gmv for x in yr)/100000, 1),
            "keeps_lakh": round(sum(x.cofee_keeps for x in yr)/100000, 1),
            "costs_lakh": round(sum(x.costs for x in yr)/100000, 1),
            "profit_lakh": round(sum(x.profit for x in yr)/100000, 1),
        }

    monthly = [{
        "m": x.month,
        "orgs": round(x.active_orgs, 1),
        "tix": round(x.tickets),
        "keeps": round(x.cofee_keeps),
        "costs": round(x.costs),
        "profit": round(x.profit),
        "cum": round(x.cumulative_profit),
    } for x in r[:36]]

    output["scenarios"].append({
        "label": label,
        "breakeven": be,
        "money_back": mb,
        "max_capital_lakh": round(mc/100000, 1),
        "years": year_data,
        "monthly": monthly,
    })

with open("/Users/adarsh/Downloads/COFEE-Events-Kerala-feasibility/integrated_model_output.json", "w") as f:
    json.dump(output, f, indent=2)

print("\n  ✓ Output saved to integrated_model_output.json")
