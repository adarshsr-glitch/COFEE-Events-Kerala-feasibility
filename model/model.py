"""COFEE Events: Kerala market and viability model (simplified).

One bottom-up market-sizing method (category x events x paid attendance x price)
with low/base/high, a top-down sanity check, unit economics, three positioning
options, break-even, sensitivity and pilot thresholds.

Every input carries ledger ids (research notes) or a MOD-xx assumption id.
Run:  python3 model.py   -> writes outputs.json, inputs.json, ../report/data/model.json
"""
import json, os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
CR = 1e7      # 1 crore
LAKH = 1e5
GST = 0.18

# --------------------------------------------------------------------------
# 1. MARKET SIZING (Kerala, annual, INR)
# Each category: events/yr, avg paid attendance, avg realised price (low/base/high)
# plus SAM filters: online share, switchable/own-audience share, launch-district share.
# --------------------------------------------------------------------------
CATEGORIES = [
    # name, events (l,b,h), paid pax (l,b,h), price (l,b,h), online, switchable, launch_geo, ids
    dict(key="large", name="Large concerts & festivals (2,000+)", ev=(15, 25, 40), pax=(3000, 4000, 6000), price=(1000, 1500, 2500),
         online=0.90, switch=0.30, geo=0.80,
         ids=["SUP-14", "SUP-15", "SUP-60", "MOD-01"], note="CULTR 12,000+ at Rs2,000+, Alan Walker 6-10k, Vedan Bekal ~25k, Hanan Shah 10k+; count and averages are assumptions"),
    dict(key="mid", name="Mid-size concerts (Malayalam indie, film-music)", ev=(60, 100, 150), pax=(500, 800, 1500), price=(700, 800, 1000),
         online=0.80, switch=0.60, geo=0.75,
         ids=["SUP-63", "SUP-58", "MOD-02"], note="Entry Rs499-799 (Job Kurian 599, Agam 549); halls 900-5,000"),
    dict(key="comedy", name="Stand-up comedy", ev=(80, 150, 300), pax=(80, 150, 300), price=(500, 600, 800),
         online=0.85, switch=0.60, geo=0.85,
         ids=["SUP-64", "MOD-03"], note="Kochi Comedy Fest ~Rs700, Vir Das Rs799; club capacity 80-200 (A)"),
    dict(key="club", name="DJ & club nights (pre-sold)", ev=(177, 530, 1060), pax=(100, 150, 200), price=(500, 700, 900),
         online=0.40, switch=0.70, geo=0.95,
         ids=["SUP-04", "SUP-59", "MOD-04"], note="1,770-3,540 Kochi DJ nights/yr; only 10/20/30% assumed pre-sold as tickets"),
    dict(key="theatre", name="Theatre, classical & performing arts", ev=(50, 100, 200), pax=(200, 300, 400), price=(300, 450, 700),
         online=0.50, switch=0.70, geo=0.70,
         ids=["DEM-03", "MOD-05"], note="ITFoK ~17,000 tickets/47 events; Candlelight Rs599-2,599"),
    dict(key="workshop", name="Workshops, classes & experiences", ev=(600, 1200, 2500), pax=(15, 20, 25), price=(500, 800, 1200),
         online=0.70, switch=0.85, geo=0.70,
         ids=["SUP-02", "MOD-06"], note="TVM listings dominated by paid workshops; Wayanad retreats Rs10,000"),
    dict(key="conf", name="Conferences & professional events", ev=(80, 150, 300), pax=(150, 200, 300), price=(1000, 1500, 2500),
         online=0.70, switch=0.70, geo=0.75,
         ids=["MOD-07"], note="Merge Future Rs1,000; award nights Rs2,360-11,800; excludes Huddle Global (anchor)"),
    dict(key="nye", name="New Year & seasonal specials", ev=(30, 60, 100), pax=(250, 400, 600), price=(1500, 2500, 4000),
         online=0.60, switch=0.50, geo=0.80,
         ids=["SUP-56", "MOD-08"], note="All In Kochi Rs499 to Holiday Inn Rs47,200 packages; Sunburn Reload sold out"),
    dict(key="fair", name="Fairs, food & beach festivals", ev=(10, 25, 40), pax=(5000, 10000, 20000), price=(75, 100, 150),
         online=0.30, switch=0.40, geo=0.50,
         ids=["MOD-09"], note="Mavelicuz Rs100, Bekal Beach Fest Rs100/25"),
    dict(key="college", name="College fests (paid passes)", ev=(20, 40, 80), pax=(500, 1000, 2000), price=(200, 300, 500),
         online=0.50, switch=0.70, geo=0.60,
         ids=["LRG-50", "MOD-10"], note="Pro-shows legally constrained since 2024 (CUSAT stampede rules)"),
    dict(key="runs", name="Smaller runs & community sports", ev=(15, 30, 60), pax=(300, 500, 1000), price=(400, 600, 900),
         online=0.90, switch=0.60, geo=0.70,
         ids=["MOD-11"], note="Excludes the large marathons counted as anchors"),
]

# Anchor events (from the large-format notes), annual GTV in INR crore by ticketing controller
ANCHORS = dict(
    incumbent_exclusive=(3.0, 4.5, 6.0),     # Kerala Blasters on District
    challenger_exclusive=(9.0, 10.5, 12.0),  # SLK on SkillBox, India matches on TicketGenie
    self_run=(5.0, 5.5, 6.0),                # Nehru Trophy, IFFK, Biennale, Huddle Global
    open_multi=(2.5, 2.75, 3.0),             # marathons
)
ANCHOR_IDS = ["LRG-01", "LRG-14", "LRG-20", "LRG-24", "LRG-27"]
ANCHOR_OPEN_LAUNCH_GEO = 0.85  # Kochi + TVM marathons dominate (A)


def size_market():
    rows = []
    tot = {"low": 0, "base": 0, "high": 0}
    sam_launch = {"low": 0, "base": 0, "high": 0}
    sam_kerala = {"low": 0, "base": 0, "high": 0}
    for c in CATEGORIES:
        r = {"key": c["key"], "name": c["name"], "ids": c["ids"], "note": c["note"],
             "online": c["online"], "switch": c["switch"], "geo": c["geo"]}
        for i, s in enumerate(["low", "base", "high"]):
            gtv = c["ev"][i] * c["pax"][i] * c["price"][i]
            r[s] = {"events": c["ev"][i], "pax": c["pax"][i], "price": c["price"][i],
                    "tickets": c["ev"][i] * c["pax"][i], "gtv_cr": gtv / CR}
            tot[s] += gtv / CR
            sk = gtv / CR * c["online"] * c["switch"]
            sam_kerala[s] += sk
            sam_launch[s] += sk * c["geo"]
        rows.append(r)
    anchors = {"low": 0, "base": 0, "high": 0}
    for i, s in enumerate(["low", "base", "high"]):
        a = sum(v[i] for v in ANCHORS.values())
        anchors[s] = a
        tot[s] += a
        sam_kerala[s] += ANCHORS["open_multi"][i]
        sam_launch[s] += ANCHORS["open_multi"][i] * ANCHOR_OPEN_LAUNCH_GEO
    return rows, anchors, tot, sam_kerala, sam_launch


# District split of the non-anchor market: allevents 58:27:15 for the top three,
# rescaled so the rest of Kerala takes a share (A).
DISTRICT_SPLIT = [
    ("Ernakulam (Kochi)", 0.50, "Tier 1", ["SUP-01", "SUP-60", "SUP-04"]),
    ("Thiruvananthapuram", 0.20, "Tier 2", ["SUP-02", "SUP-60"]),
    ("Kozhikode", 0.11, "Tier 2", ["SUP-03", "SUP-60"]),
    ("Thrissur", 0.05, "Tier 3", ["SUP-30", "MOD-12"]),
    ("Kasaragod & Palakkad", 0.04, "Tier 3 (spiky)", ["SUP-14", "MOD-12"]),
    ("Kottayam, Kollam, Kannur", 0.07, "Tier 3", ["MOD-12"]),
    ("Alappuzha & Wayanad", 0.02, "Tier 4", ["MOD-12"]),
    ("Malappuram, Idukki, Pathanamthitta", 0.01, "No paid-event evidence", ["MOD-12"]),
]


def top_down():
    # FICCI-EY organised live events 2025: Rs14,500 cr incl ~Rs2,500 cr Kumbh (DEM-17)
    nat = 14500 - 2500
    tick_share = (0.20, 0.25, 0.30)   # ticketing share of live-events revenue (A; pre-COVID <15%)
    kerala_share = (0.015, 0.022, 0.03)  # population 2.6%, MPCE 1.6x, but no top-10 metro (A)
    return {s: nat * tick_share[i] * kerala_share[i] for i, s in enumerate(["low", "base", "high"])} | {
        "national_live_events_cr_ex_kumbh": nat, "ids": ["DEM-17", "DEM-48", "MOD-13"]}


# --------------------------------------------------------------------------
# 2. UNIT ECONOMICS: same formulas as calculator.js (parity-tested)
# --------------------------------------------------------------------------
BASE = dict(
    fee_pct=2.0, gst_inclusive=False, bearer="cofee", buyer_fee_pct=0.0, flat_fee=0.0,
    mix_upi=75, mix_credit=13, mix_debit=4, mix_nb=4, mix_other=4,
    mdr_upi=0.0, mdr_credit=1.9, mdr_debit=0.9, mdr_nb=1.0, mdr_other=1.1,
    upi_mdr_over2000=0.0, share_orders_over2000=35,
    pa_cost_per_order=1.0, tickets_per_order=1.8,
    price=958, tickets_per_event=305, events=0,
    refund_rate=2.0, cb_rate=0.3, cb_cost=300, promo_pct=0.0, support_per_ticket=1.5,
    organisers_acquired=0, organiser_cac=6100, organisers_active=1,
    paid_buyer_share=0, consumer_cac=500, tickets_per_buyer=1.5,
    fixed=0,
)


def compute(p):
    """Mirror of calculator.js compute(). All money in INR."""
    mix = [p["mix_upi"], p["mix_credit"], p["mix_debit"], p["mix_nb"], p["mix_other"]]
    msum = sum(mix) or 1
    w = [m / msum for m in mix]
    mdr = [p["mdr_upi"], p["mdr_credit"], p["mdr_debit"], p["mdr_nb"], p["mdr_other"]]
    blended = sum(w[i] * mdr[i] for i in range(5)) + w[0] * p["share_orders_over2000"] / 100 * p["upi_mdr_over2000"]
    card_share = w[1] + w[2]

    def per_ticket(price):
        div = (1 + GST) if p["gst_inclusive"] else 1
        org_fee = (price * p["fee_pct"] / 100 + p["flat_fee"]) / div
        buyer_fee = price * p["buyer_fee_pct"] / 100 / div
        fee_rev = org_fee + buyer_fee
        txn_amount = price + buyer_fee * (1 + GST)
        proc = txn_amount * blended / 100
        proc_cost = proc if p["bearer"] == "cofee" else 0.0
        pa = p["pa_cost_per_order"] / p["tickets_per_order"]
        refund = fee_rev * p["refund_rate"] / 100
        cb = card_share * p["cb_rate"] / 100 * p["cb_cost"] / p["tickets_per_order"]
        promo = price * p["promo_pct"] / 100
        support = p["support_per_ticket"]
        contrib = fee_rev - proc_cost - pa - refund - cb - promo - support
        organiser_cost = (price * p["fee_pct"] / 100 + p["flat_fee"]) * ((1 + GST) if not p["gst_inclusive"] else 1) + (proc * (1 + GST) if p["bearer"] == "organiser" else 0)
        buyer_extra = buyer_fee * (1 + GST) + (proc * (1 + GST) if p["bearer"] == "buyer" else 0)
        return dict(fee_rev=fee_rev, proc=proc, proc_cost=proc_cost, pa=pa, refund=refund, cb=cb,
                    promo=promo, support=support, contrib=contrib,
                    organiser_cost=organiser_cost, buyer_extra=buyer_extra)

    t = per_ticket(p["price"])
    tickets = p["tickets_per_event"] * p["events"]
    gtv = tickets * p["price"]
    gross = t["fee_rev"] * tickets
    net_after_proc = (t["fee_rev"] - t["proc_cost"] - t["pa"]) * tickets
    contribution = t["contrib"] * tickets
    mkt_org = p["organisers_acquired"] * p["organiser_cac"]
    consumer_per_ticket = p["paid_buyer_share"] / 100 * p["consumer_cac"] / p["tickets_per_buyer"]
    mkt_cons = consumer_per_ticket * tickets
    op = contribution - mkt_org - mkt_cons - p["fixed"]
    margin = (t["contrib"] - consumer_per_ticket) / p["price"]
    be_gtv = (p["fixed"] + mkt_org) / margin if margin > 0 else None
    per_org_year = contribution / p["organisers_active"] if p["organisers_active"] else 0
    payback = p["organiser_cac"] / (per_org_year / 12) if per_org_year > 0 else None
    w1000 = per_ticket(1000)
    return dict(
        blended_mdr_pct=blended, tickets=tickets, gtv=gtv, gross_revenue=gross,
        net_revenue_after_processing=net_after_proc, contribution=contribution,
        marketing=mkt_org + mkt_cons, marketing_organiser=mkt_org, marketing_consumer=mkt_cons,
        fixed=p["fixed"], operating_profit=op,
        net_take_pct=(t["contrib"] / p["price"] * 100) if p["price"] else 0,
        contribution_after_consumer_mkt_pct=margin * 100,
        breakeven_gtv=be_gtv,
        breakeven_tickets=(be_gtv / p["price"]) if be_gtv else None,
        breakeven_events=(be_gtv / p["price"] / p["tickets_per_event"]) if be_gtv else None,
        payback_months=payback,
        per_ticket=t, waterfall_1000=w1000,
    )


def with_(**kw):
    d = dict(BASE)
    d.update(kw)
    return d


# --------------------------------------------------------------------------
# 3. EVENT ARCHETYPES and COFEE-obtainable mix
# --------------------------------------------------------------------------
ARCHETYPES = [
    dict(key="small", name="Small: workshop, comedy club, community show", tickets=80, price=600, share=0.76,
         ids=["SUP-64", "MOD-06", "MOD-14"]),
    dict(key="medium", name="Medium: Malayalam indie gig at Tagore/mall stage", tickets=800, price=800, share=0.23,
         ids=["SUP-63", "SUP-58", "SUP-40"]),
    dict(key="large", name="Large: festival or big-ticket concert", tickets=6000, price=1800, share=0.01,
         ids=["SUP-14", "SUP-15", "MOD-14"]),
]


def mix_avgs():
    tix = sum(a["tickets"] * a["share"] for a in ARCHETYPES)
    gtv = sum(a["tickets"] * a["price"] * a["share"] for a in ARCHETYPES)
    return tix, gtv, gtv / tix


# --------------------------------------------------------------------------
# 4. FIXED COSTS (annual, INR). Engineering build is sunk; maintenance allocated.
# --------------------------------------------------------------------------
LOAD = 1.10
def ctc(base_lakh, variable=0.0):
    return base_lakh * LAKH * LOAD + base_lakh * LAKH * variable

TEAMS = {
    "B_full": [
        ("Business lead / GM", 1, 18.0 * LAKH, ["MOD-15"]),
        ("Sales executives", 3, ctc(3.0, 0.20) + 48000, ["GTM-26", "GTM-36"]),
        ("Key account manager", 1, ctc(6.0), ["GTM-30"]),
        ("Support & ops executive", 1, ctc(2.9), ["GTM-33"]),
        ("Marketing manager", 1, ctc(8.0), ["GTM-34"]),
        ("Engineering maintenance (0.5 FTE)", 1, 6.0 * LAKH, ["MOD-16"]),
        ("Tools, WhatsApp/SMS, infra", 1, 3.0 * LAKH, ["MOD-16"]),
        ("Organiser marketing & events budget", 1, 12.0 * LAKH, ["MOD-17"]),
        ("Office, travel, misc", 1, 3.0 * LAKH, ["MOD-16"]),
    ],
    "B_lean": [
        ("Sales executive (dedicated)", 1, ctc(3.0, 0.20) + 48000, ["GTM-26", "GTM-36"]),
        ("Support & ops (0.5 FTE, shared with CoFee)", 1, ctc(2.9) * 0.5, ["GTM-33", "MOD-18"]),
        ("Marketing (0.3 FTE, shared)", 1, ctc(8.0) * 0.3, ["GTM-34", "MOD-18"]),
        ("Engineering maintenance (0.25 FTE)", 1, 3.0 * LAKH, ["MOD-16"]),
        ("Tools, WhatsApp/SMS, infra", 1, 2.0 * LAKH, ["MOD-16"]),
        ("Organiser marketing budget", 1, 6.0 * LAKH, ["MOD-17"]),
        ("Travel, misc", 1, 1.5 * LAKH, ["MOD-16"]),
    ],
    "A_marketplace": [
        ("B_full team", 1, None, []),
        ("Content & community (2 FTE)", 2, ctc(4.0), ["MOD-19"]),
        ("Product manager for discovery", 1, ctc(14.0), ["MOD-19"]),
        ("Brand campaigns (always-on)", 1, 36.0 * LAKH, ["MOD-19", "GTM-46"]),
    ],
}


def team_cost(name):
    total = 0
    lines = []
    for role, n, unit, ids in TEAMS[name]:
        if role == "B_full team":
            sub = team_cost("B_full")[0]
            lines.append({"role": "Organiser-first team (as option B)", "n": 1, "annual": sub, "ids": ["see B_full"]})
            total += sub
            continue
        amt = n * unit
        lines.append({"role": role, "n": n, "annual": amt, "ids": ids})
        total += amt
    return total, lines


# --------------------------------------------------------------------------
# 5. SOM (capacity and share caps) and option P&Ls
# --------------------------------------------------------------------------
def som(sam_kerala_base):
    tix, gtv_ev, _ = mix_avgs()
    reps, per_rep, activation, retention, ev_per_org = 3, 6, 0.60, 0.65, 4
    active_end, rows = 0, []
    share_caps = [0.10, 0.22, 0.35]   # max share of all-Kerala SAM a new entrant reaches (A)
    for y in range(3):
        new = reps * per_rep * 12 * activation
        start = active_end
        active_end = start * retention + new
        avg_active = (start + active_end) / 2
        cap_gtv = avg_active * ev_per_org * gtv_ev
        share_gtv = sam_kerala_base * CR * share_caps[y]
        g = min(cap_gtv, share_gtv)
        rows.append(dict(year=y + 1, new_signed=new, active_end=active_end, avg_active=avg_active,
                         capacity_gtv_cr=cap_gtv / CR, share_cap_gtv_cr=share_gtv / CR, som_gtv_cr=g / CR,
                         binding="SAM share" if share_gtv < cap_gtv else "sales capacity",
                         organisers_needed=g / (ev_per_org * gtv_ev)))
    return rows, dict(reps=reps, per_rep_month=per_rep, activation=activation, retention=retention,
                      events_per_org=ev_per_org, ids=["GTM-37", "GTM-39", "MOD-20", "MOD-21"])


INCENTIVE = 1000   # onboarding incentive per signed organiser (A, MOD-23); sales salaries sit in fixed cost
def signed_per_year(k):
    """Organisers signed per year: 3 reps (A, B) or 1 rep (lean, C, D) x 6 per month x 12 (GTM-37)."""
    return (3 if k in ("A", "B") else 1) * 6 * 12


def option_pnl(som_rows, tix_ev, price):
    fixed_full, _ = team_cost("B_full")
    fixed_lean, _ = team_cost("B_lean")
    fixed_A, _ = team_cost("A_marketplace")
    out = {}
    specs = {
        "A": dict(label="A. Discovery marketplace at 2%", fixed=fixed_A, kw=dict(paid_buyer_share=40, promo_pct=0.5), gtv_mult=1.3),
        "B": dict(label="B. Organiser-first ticketing at 2% (dedicated team)", fixed=fixed_full, kw={}, gtv_mult=1.0),
        "B_lean": dict(label="B-lean. Add-on run by shared CoFee team at 2%", fixed=fixed_lean, kw={}, gtv_mult=1.0),
        "C": dict(label="C. Hybrid: organiser 2% + 2.5% buyer fee on discovery sales", fixed=fixed_lean + 20 * LAKH,
                  kw=dict(buyer_fee_pct=0.75), gtv_mult=1.15),
        "D": dict(label="D. Repriced add-on: organiser 2% + 3% buyer fee (lean team)", fixed=fixed_lean,
                  kw=dict(buyer_fee_pct=3.0), gtv_mult=0.9),
    }
    for k, s in specs.items():
        years = []
        cum = 0
        for r in som_rows:
            gtv = r["som_gtv_cr"] * CR * s["gtv_mult"]
            events = gtv / (tix_ev * price)
            orgs_new = signed_per_year(k)
            res = compute(with_(price=price, tickets_per_event=tix_ev, events=events, organiser_cac=INCENTIVE,
                                organisers_acquired=orgs_new, fixed=s["fixed"], **s["kw"]))
            cum += res["operating_profit"]
            years.append(dict(year=r["year"], gtv_cr=gtv / CR, gross_rev_lakh=res["gross_revenue"] / LAKH,
                              net_rev_lakh=res["net_revenue_after_processing"] / LAKH,
                              contribution_lakh=res["contribution"] / LAKH,
                              marketing_lakh=res["marketing"] / LAKH, fixed_lakh=s["fixed"] / LAKH,
                              op_profit_lakh=res["operating_profit"] / LAKH, cum_cash_lakh=cum / LAKH))
        be = compute(with_(price=price, tickets_per_event=tix_ev, events=1, fixed=s["fixed"], organiser_cac=INCENTIVE,
                           organisers_acquired=signed_per_year(k), **s["kw"]))
        out[k] = dict(label=s["label"], fixed_lakh=s["fixed"] / LAKH, years=years,
                      net_take_pct=be["net_take_pct"],
                      contribution_after_consumer_mkt_pct=be["contribution_after_consumer_mkt_pct"],
                      breakeven_gtv_cr=(be["breakeven_gtv"] / CR) if be["breakeven_gtv"] else None)
    return out


# --------------------------------------------------------------------------
# 6. PRICING ARCHITECTURES on a Rs1,000 ticket
# --------------------------------------------------------------------------
def architectures():
    rows = []
    specs = [
        ("a", "2% all-in (COFEE absorbs processing)", dict()),
        ("b", "2% + processing passed to organiser at cost", dict(bearer="organiser")),
        ("c", "0% organiser + 2.5% buyer fee", dict(fee_pct=0, buyer_fee_pct=2.5)),
        ("d", "Flat Rs10 per ticket + 1%", dict(fee_pct=1.0, flat_fee=10)),
        ("e", "Method-priced: ~1% UPI / 2.5% cards (blended 1.4%)", dict(fee_pct=1.4)),
        ("f", "Organiser 2% + 3% buyer fee (5% total)", dict(buyer_fee_pct=3.0)),
    ]
    for code, name, kw in specs:
        for mixname, mix in [("blended", {}), ("upi", dict(mix_upi=100, mix_credit=0, mix_debit=0, mix_nb=0, mix_other=0)),
                             ("card", dict(mix_upi=0, mix_credit=100, mix_debit=0, mix_nb=0, mix_other=0))]:
            r = compute(with_(price=1000, **kw, **mix))["waterfall_1000"]
            rows.append(dict(code=code, name=name, mix=mixname, organiser_cost=r["organiser_cost"],
                             buyer_extra=r["buyer_extra"], cofee_revenue=r["fee_rev"], cofee_contribution=r["contrib"]))
    comparators = [
        dict(name="BookMyShow / District (organiser commission, assumed 8-12% + GST)", organiser_cost_low=94.4, organiser_cost_high=141.6,
             buyer_fee="Unpublished, variable convenience fee", ids=["CMP-40", "CMP-41", "CMP-11"]),
        dict(name="Razorpay / PayU / Stripe payment link (2% + GST)", organiser_cost_low=23.6, organiser_cost_high=23.6, buyer_fee="None", ids=["SEC-29", "PAY-20"]),
        dict(name="Cashfree (1.95% + GST)", organiser_cost_low=23.01, organiser_cost_high=23.01, buyer_fee="None", ids=["SEC-33", "PAY-21"]),
        dict(name="Instamojo link (2% + Rs3 + GST)", organiser_cost_low=27.14, organiser_cost_high=27.14, buyer_fee="None", ids=["SEC-36"]),
        dict(name="KonfHub Lite (2.5% + GST, UPI only)", organiser_cost_low=29.5, organiser_cost_high=29.5, buyer_fee="None", ids=["SEC-04"]),
        dict(name="KonfHub Silver (3.75% + GST, gateway incl.)", organiser_cost_low=44.25, organiser_cost_high=44.25, buyer_fee="None", ids=["SEC-07"]),
        dict(name="DIY: personal UPI QR + Google Form", organiser_cost_low=0, organiser_cost_high=0, buyer_fee="None", ids=["PAY-01"]),
    ]
    return rows, comparators


# --------------------------------------------------------------------------
# 7. SENSITIVITY (tornado on option B-lean break-even GTV)
# --------------------------------------------------------------------------
def tornado(tix_ev, price, fixed_lean):
    base_kw = dict(price=price, tickets_per_event=tix_ev, events=1, fixed=fixed_lean, organisers_acquired=72, organiser_cac=INCENTIVE)
    base = compute(with_(**base_kw))["breakeven_gtv"] / CR
    tests = [
        ("Fee 1.5% / 2.5%", dict(fee_pct=1.5), dict(fee_pct=2.5)),
        ("Credit-card share 20% / 8%", dict(mix_upi=68, mix_credit=20), dict(mix_upi=80, mix_credit=8)),
        ("Average ticket Rs700 / Rs1,300", dict(price=700), dict(price=1300)),
        ("UPI MDR 0.4% on >Rs2,000 orders (on) / off", dict(upi_mdr_over2000=0.4), dict()),
        ("Refund rate 5% / 0.5%", dict(refund_rate=5), dict(refund_rate=0.5)),
        ("Support cost Rs3 / Rs0.75 per ticket", dict(support_per_ticket=3), dict(support_per_ticket=0.75)),
        ("Fixed cost +50% / -30%", dict(fixed=fixed_lean * 1.5), dict(fixed=fixed_lean * 0.7)),
        ("Onboarding incentive Rs3,000 / Rs0 per organiser", dict(organiser_cac=3000), dict(organiser_cac=0)),
        ("GST inside the 2% / on top", dict(gst_inclusive=True), dict()),
    ]
    rows = []
    for name, worse, better in tests:
        w = compute(with_(**{**base_kw, **worse}))["breakeven_gtv"]
        b = compute(with_(**{**base_kw, **better}))["breakeven_gtv"]
        rows.append(dict(name=name, worse_cr=(w / CR) if w else None, better_cr=(b / CR) if b else None))
    rows.sort(key=lambda r: -abs((r["worse_cr"] or 999) - (r["better_cr"] or 0)))
    return base, rows


# --------------------------------------------------------------------------
# 8. PILOT THRESHOLDS (derived)
# --------------------------------------------------------------------------
def pilot(tix_ev, gtv_ev, price, fixed_lean, be_lean_cr, sam_kerala):
    contrib_rate = compute(with_(price=price))["net_take_pct"] / 100
    per_org_year = 4 * gtv_ev * contrib_rate                       # 4 events/yr
    max_cac = per_org_year                                          # <=12-month payback
    per_ticket_contrib = compute(with_(price=price))["per_ticket"]["contrib"]
    budget_6m = fixed_lean / 2 + 3 * LAKH                           # + organiser incentives (A)
    gtv_target = 1.0 * CR                                           # ~ half of Y1 SOM
    run_rate_needed = be_lean_cr * CR / 12 * 0.35                   # month-6 run-rate on a path to BE by month 36 (A: 35% ramp point)
    return dict(
        duration_months=6, districts=["Ernakulam (Kochi)"], second_district_gate="Thiruvananthapuram only after Kochi gate is met",
        categories=["Workshops & classes", "Stand-up comedy", "Malayalam indie & mid-size concerts", "Community runs & sports", "Professional meet-ups"],
        organisers_signed=45, organisers_active=30, events=90, tickets=round(gtv_target / price), gtv_cr=gtv_target / CR,
        platform_revenue_lakh=gtv_target * 0.02 / LAKH, contribution_lakh=gtv_target * contrib_rate / LAKH,
        budget_lakh=budget_6m / LAKH,
        max_organiser_cac=max_cac, contribution_per_organiser_year=per_org_year,
        max_consumer_cost_per_ticket=per_ticket_contrib,
        repeat_organiser_rate_needed=0.50,
        month6_monthly_gtv_needed_cr=run_rate_needed / CR,
        breakeven_lean_gtv_cr=be_lean_cr, sam_kerala_cr=sam_kerala,
        ids=["MOD-22", "GTM-38", "GTM-39"],
    )



# --------------------------------------------------------------------------
# 9. TRIANGULATION: Method 1 (live listings) and Method 2 (venues)
# --------------------------------------------------------------------------
def method_listings():
    L = json.load(open(os.path.join(HERE, "listings_summary.json")))
    unique = L["unique_bms"] + L["unique_district"] - L["overlap_titles"]     # unique paid Kerala listings, 11 Dec 2026
    window_days = (30, 45, 60)            # listing horizon (A)
    dec_index = 0.18 * 12                 # December weight 18% vs 8.3% average (SUP-62, A)
    platform_share = (0.60, 0.50, 0.40)   # share of paid events sold via BMS/District (A; Allevents shows most events have no ticket link)
    pax = (180, 250, 350)                 # avg paid attendance per listed event (A)
    uplift = (1.2, 1.3, 1.5)              # min price -> realised average (A)
    med = L["quartiles_min_price"][1]
    res = {}
    for i, sc in enumerate(["low", "base", "high"]):
        listed_yr = unique * (365 / window_days[2 - i]) / dec_index if False else unique * (365 / window_days[i]) / dec_index
        # low uses the longest window (fewest events/yr): reverse the window order
        listed_yr = unique * (365 / window_days[2 - i]) / dec_index
        all_paid = listed_yr / platform_share[i]
        gtv = all_paid * pax[i] * med * uplift[i] / CR
        res[sc] = dict(listed_events_yr=listed_yr, all_paid_events_yr=all_paid, gtv_cr_nonanchor=gtv,
                       gtv_cr_total=gtv + sum(v[i] for v in ANCHORS.values()))
    return dict(unique_listings=unique, median_min_price=med, by_platform={k: L[k] for k in ("BMS", "District", "AllEvents")},
                overlap=L["overlap_titles"], scenarios=res, ids=["OBS-snapshot", "SUP-62", "MOD-24"])


VENUES = [  # name, capacity, ticketed event-days/yr (l,b,h), utilisation, avg price, ids
    ("Lulu Bolgatty Intl Convention Centre (Kochi)", 3000, (15, 25, 40), 0.60, 1200, ["SUP-25"]),
    ("Adlux Convention Centre (Angamaly)", 3000, (8, 15, 25), 0.60, 1000, ["SUP-27"]),
    ("Bolgatty Palace grounds (open-air festivals)", 8000, (2, 4, 6), 0.70, 2000, ["SUP-14", "SUP-15"]),
    ("Tagore Theatre (TVM)", 905, (30, 60, 90), 0.60, 500, ["SUP-28"]),
    ("Nishagandhi (TVM)", 3000, (8, 15, 25), 0.50, 500, ["SUP-29"]),
    ("Lulu Convention Centre (Thrissur)", 5000, (5, 10, 15), 0.50, 800, ["SUP-30"]),
    ("LuLu mall stages & hotel ballrooms (4 districts)", 1500, (80, 160, 240), 0.55, 700, ["SUP-40", "MOD-25"]),
    ("Kochi DJ venues (34+, pre-sold nights)", 150, (177, 530, 1060), 1.0, 700, ["SUP-04", "SUP-59"]),
    ("Small rooms: comedy, workshops, theatre, meet-ups", 60, (2000, 3500, 6000), 0.75, 700, ["MOD-25"]),
]


def method_venues():
    res = {}
    rows = []
    for name, cap, days, util, price, ids in VENUES:
        rows.append(dict(name=name, capacity=cap, days=list(days), utilisation=util, price=price, ids=ids,
                         gtv_cr_base=cap * days[1] * util * price / CR))
    for i, sc in enumerate(["low", "base", "high"]):
        g = sum(cap * days[i] * util * price for _, cap, days, util, price, _ in VENUES) / CR
        res[sc] = dict(gtv_cr_nonanchor=g, gtv_cr_total=g + sum(v[i] for v in ANCHORS.values()))
    return dict(rows=rows, scenarios=res, ids=["SUP-23", "SUP-58", "MOD-25"])


# --------------------------------------------------------------------------
# 10. WAYS TO MAKE IT WORK: strategic paths, each sized and costed
# --------------------------------------------------------------------------
def paths(tix_ev, price, sam_k, som_rows, fixed_lean):
    y3 = som_rows[2]["som_gtv_cr"]
    def contrib(gtv_cr, **kw):
        r = compute(with_(price=price, tickets_per_event=tix_ev, events=gtv_cr * CR / (tix_ev * price), **kw))
        return r["contribution"] / LAKH
    out = []
    out.append(dict(key="reprice", name="Reprice: organiser 2%, buyer 3% shown upfront (total 5%, about half the incumbents' take)",
        gtv_cr=y3 * 0.9, contribution_lakh=contrib(y3 * 0.9, buyer_fee_pct=3.0), extra_fixed_lakh=0,
        mechanism="Organisers still pay a payment-link price; fans pay a visible fee lower than BMS/District convenience fees.",
        must_be_true="Buyer conversion falls by no more than 10% versus organiser-paid pricing (test A/B in pilot).",
        ids=["CMP-12", "SEC-29", "PAY-48", "MOD-26"]))
    out.append(dict(key="whitelabel", name="White-label ticketing for self-run institutions (IFFK, Nehru Trophy, Biennale, KSUM, ITFoK-type)",
        gtv_cr=ANCHORS["self_run"][1] * 0.4, contribution_lakh=contrib(ANCHORS["self_run"][1] * 0.4, fee_pct=2.5) - 3.0, extra_fixed_lakh=3.0,
        mechanism="Sell COFEE's gateway + QR check-in under the institution's own brand; tender or direct award, 2.5% plus setup fee.",
        must_be_true="Win 2 of the ~5 self-run anchors within 18 months; fraud-proof check-in is the hook (ITFoK had check-in fraud).",
        ids=["LRG-62", "DEM-03", "MOD-27"]))
    out.append(dict(key="anchor", name="Win one contestable anchor at renewal (Super League Kerala or Kerala Blasters)",
        gtv_cr=5.0, contribution_lakh=contrib(5.0, fee_pct=3.0, support_per_ticket=4.0) - 8.0, extra_fixed_lakh=8.0,
        mechanism="Bundle ticketing + gate scanning + T+1 settlement + fan-data ownership; SLK already switched to a challenger (SkillBox) in 2026.",
        must_be_true="Offer gate operations at match scale (15-40k) without failure; one public failure defines the brand (Kyazoonga 2011).",
        ids=["LRG-24", "LRG-14", "GTM-59", "MOD-28"]))
    out.append(dict(key="townscript", name="Capture organisers stranded by Townscript's shutdown and DIY UPI sellers",
        gtv_cr=1.5, contribution_lakh=contrib(1.5), extra_fixed_lakh=0,
        mechanism="Migration offer: import attendee lists, first 3 events at 1%, WhatsApp tickets; position as the 'official link' against Instagram ticket scams.",
        must_be_true="At least 40 Kerala organisers who used Townscript or DIY UPI can be found and 50% convert.",
        ids=["SEC-01", "DEM-21", "MOD-29"]))
    out.append(dict(key="academy", name="Academy recitals and annual days through CoFee's existing customers (acquisition channel only)",
        gtv_cr=0.0, contribution_lakh=0.0, extra_fixed_lakh=0,
        mechanism="Not counted in demand. Tested in the pilot as a cheaper way to sign organisers: an in-app 'sell tickets for your annual day' prompt.",
        must_be_true="Pilot shows academy-sourced organisers cost <50% of field-sales CAC and sell >=100 paid tickets per event.",
        ids=["MOD-30"]))
    out.append(dict(key="southindia", name="Extend the organiser-first model to Chennai and Coimbatore after Kochi proves out",
        gtv_cr=None, contribution_lakh=None, extra_fixed_lakh=fixed_lean / LAKH,
        mechanism="KeyValue already operates in Chennai; replicate the lean team per city once Kochi hits its gates.",
        must_be_true="Not researched in this study (Kerala-only scope). Needs a city-level sizing before any commitment.",
        ids=["MOD-31"]))
    combo_gtv = sum(p["gtv_cr"] or 0 for p in out if p["key"] in ("reprice", "whitelabel", "townscript"))
    combo_contrib = sum(p["contribution_lakh"] or 0 for p in out if p["key"] in ("reprice", "whitelabel", "townscript"))
    combo = dict(name="Recommended combination by Year 3: reprice + white-label + Townscript capture (lean team)",
                 gtv_cr=combo_gtv, contribution_lakh=combo_contrib, fixed_lakh=fixed_lean / LAKH + 3.0,
                 op_profit_lakh=combo_contrib - fixed_lean / LAKH - 3.0 - 72 * INCENTIVE / LAKH,
                 with_anchor_op_profit_lakh=combo_contrib + out[2]["contribution_lakh"] - fixed_lean / LAKH - 3.0 - 72 * INCENTIVE / LAKH)
    return out, combo


# --------------------------------------------------------------------------
def required_take(fixed, gtv):
    return fixed / gtv * 100


def main():
    cats, anchors, tam, sam_k, sam_l = size_market()
    td = top_down()
    tix_ev, gtv_ev, price = mix_avgs()
    som_rows, som_params = som(sam_k["base"])
    options = option_pnl(som_rows, tix_ev, price)
    archs, comps = architectures()
    fixed_lean, lean_lines = team_cost("B_lean")
    fixed_full, full_lines = team_cost("B_full")
    fixed_A, A_lines = team_cost("A_marketplace")
    be_base, torn = tornado(tix_ev, price, fixed_lean)

    # Revenue benchmarks
    unit = compute(with_(price=1000))
    bench = {
        "ticket_1000": dict(gross=unit["waterfall_1000"]["fee_rev"], net_after_processing=unit["waterfall_1000"]["fee_rev"] - unit["waterfall_1000"]["proc_cost"] - unit["waterfall_1000"]["pa"], contribution=unit["waterfall_1000"]["contrib"]),
        "tickets_100_at_1000": None,
        "archetypes": [],
        "volumes": [],
    }
    r100 = compute(with_(price=1000, tickets_per_event=100, events=1))
    bench["tickets_100_at_1000"] = dict(gtv=r100["gtv"], gross=r100["gross_revenue"], net_after_processing=r100["net_revenue_after_processing"], contribution=r100["contribution"])
    for a in ARCHETYPES:
        r = compute(with_(price=a["price"], tickets_per_event=a["tickets"], events=1))
        bench["archetypes"].append(dict(key=a["key"], name=a["name"], tickets=a["tickets"], price=a["price"], share=a["share"],
                                        gtv=r["gtv"], gross=r["gross_revenue"], net_after_processing=r["net_revenue_after_processing"],
                                        contribution=r["contribution"], ids=a["ids"]))
    for n in (100, 500, 1000):
        r = compute(with_(price=price, tickets_per_event=tix_ev, events=n))
        bench["volumes"].append(dict(events=n, tickets=r["tickets"], gtv_cr=r["gtv"] / CR, gross_lakh=r["gross_revenue"] / LAKH,
                                     net_lakh=r["net_revenue_after_processing"] / LAKH, contribution_lakh=r["contribution"] / LAKH,
                                     vs_lean_fixed=r["contribution"] / fixed_lean, vs_full_fixed=r["contribution"] / fixed_full))

    # Waterfalls by payment method
    wf = {}
    for nm, mix in [("blended", {}), ("upi", dict(mix_upi=100, mix_credit=0, mix_debit=0, mix_nb=0, mix_other=0)),
                    ("credit", dict(mix_upi=0, mix_credit=100, mix_debit=0, mix_nb=0, mix_other=0)),
                    ("gst_inclusive", dict(gst_inclusive=True))]:
        wf[nm] = compute(with_(price=1000, **mix))["waterfall_1000"]
    wf["blended_mdr_pct"] = unit["blended_mdr_pct"]

    # Marketing economics
    contrib_rate = compute(with_(price=price))["net_take_pct"] / 100
    per_org_year = 4 * gtv_ev * contrib_rate
    buyer_ltv = (unit["waterfall_1000"]["contrib"] * price / 1000) * 1.5 / (1 - 0.25)
    mkt = dict(
        organiser_cac=dict(low=2500, base=6100, high=17800, ids=["GTM-38"]),
        consumer_cac=dict(low=63, base=500, high=2150, ids=["GTM-02", "GTM-15", "GTM-17"]),
        contribution_per_ticket=unit["per_ticket"]["contrib"] * price / 1000,
        contribution_per_organiser_year=per_org_year,
        organiser_ltv_3yr=per_org_year * (1 + 0.65 + 0.65 ** 2),
        organiser_payback_months=6100 / (per_org_year / 12),
        buyer_ltv=buyer_ltv, buyer_ltv_to_cac=buyer_ltv / 500,
        cost_per_paid_ticket=500 / 1.5,
        tickets_per_event=tix_ev, gtv_per_event=gtv_ev, avg_price=price,
        ids=["GTM-39", "MOD-20", "MOD-21"],
    )

    be = {
        "B_full": dict(fixed_lakh=fixed_full / LAKH, lines=full_lines),
        "B_lean": dict(fixed_lakh=fixed_lean / LAKH, lines=lean_lines),
        "A": dict(fixed_lakh=fixed_A / LAKH, lines=A_lines),
        "required_net_take_at_Y3_SOM_pct": {
            "B_full": required_take(fixed_full + 216 * INCENTIVE, som_rows[2]["som_gtv_cr"] * CR),
            "B_lean": required_take(fixed_lean + 72 * INCENTIVE, som_rows[2]["som_gtv_cr"] * CR),
        },
        "required_net_take_at_full_SAM_pct": {
            "B_full": required_take(fixed_full + 216 * INCENTIVE, sam_k["base"] * CR),
            "B_lean": required_take(fixed_lean + 72 * INCENTIVE, sam_k["base"] * CR),
        },
    }

    districts = []
    nonanchor_base = tam["base"] - anchors["base"]
    for name, share, tier, ids in DISTRICT_SPLIT:
        districts.append(dict(name=name, share=share, tier=tier, gtv_cr_base=nonanchor_base * share, ids=ids))

    out = dict(
        meta=dict(title="COFEE Events: Kerala viability model", date="2026-12-11", currency="INR",
                  note="Simplified model: one bottom-up sizing method with ranges; low/high are outer bounds (all-low / all-high)."),
        market=dict(categories=cats, anchors=dict(by_controller={k: list(v) for k, v in ANCHORS.items()}, total=anchors, ids=ANCHOR_IDS),
                    tam_cr=tam, sam_kerala_cr=sam_k, sam_launch_cr=sam_l, top_down_cr=td, districts=districts),
        som=dict(rows=som_rows, params=som_params),
        unit=dict(waterfalls=wf, architectures=archs, comparators=comps, benchmarks=bench),
        options=options, breakeven=be, marketing=mkt,
        sensitivity=dict(base_breakeven_lean_cr=be_base, rows=torn),
        pilot=pilot(tix_ev, gtv_ev, price, fixed_lean, options["B_lean"]["breakeven_gtv_cr"], sam_k["base"]),
        triangulation=dict(method1_listings=method_listings(), method2_venues=method_venues(),
                           method3_categories=dict(scenarios={k: tam[k] for k in ("low", "base", "high")})),
        paths=dict(zip(("rows", "combo"), paths(tix_ev, price, sam_k, som_rows, fixed_lean))),
        conflicts=[
            dict(topic="TicketGenie activity", resolution="Dated 2026 evidence (India v Hong Kong, Greenfield T20I) shows it sold Kerala internationals; treated as active.", ids=["LRG-17", "LRG-27"]),
            dict(topic="GST on event tickets", resolution="FICCI-EY's '28%' is superseded: concerts/theatre/recognised sport exempt to Rs500, 18% above; IPL-type 40% (GST 2.0, 22 Sep 2025).", ids=["PAY-42", "PAY-43", "PAY-44", "DEM-17"]),
            dict(topic="UPI MDR", resolution="0% base. 0.4% (cap Rs300) on orders over Rs2,000 modelled as a 2027 scenario; notified Sep 2026 but postponed.", ids=["PAY-01", "PAY-06", "PAY-07", "PAY-11"]),
            dict(topic="Super League Kerala Season 2 attendance", resolution="548k (league) vs 354,713 (team table sum) carried as a range in the anchor estimate.", ids=["LRG-18", "LRG-20"]),
            dict(topic="Incumbent take rate vs brief's 5-7%", resolution="Evidence shows 9-15% blended take (District 9.2-12.3%/qtr; Paytm ticketing 14.9%); 5-7% only plausible for negotiated large events.", ids=["CMP-11", "CMP-12", "CMP-24", "GTM-50"]),
        ],
        guardrail="No COFEE subscriber, institute or fee-volume figure feeds TAM, SAM, SOM or volumes.",
    )
    with open(os.path.join(HERE, "outputs.json"), "w") as f:
        json.dump(out, f, indent=1, default=lambda o: round(o, 4) if isinstance(o, float) else o)
    os.makedirs(os.path.join(HERE, "..", "report", "data"), exist_ok=True)
    with open(os.path.join(HERE, "..", "report", "data", "model.json"), "w") as f:
        json.dump(out, f, separators=(",", ":"))
    # Presets for the calculator (written so JS and Python share them)
    presets = make_presets(tix_ev, price, fixed_lean, som_rows)
    with open(os.path.join(HERE, "presets.json"), "w") as f:
        json.dump(presets, f, indent=1)
    return out


def make_presets(tix_ev, price, fixed_lean, som_rows):
    y3_events = som_rows[2]["som_gtv_cr"] * CR / (tix_ev * price)
    base = with_(price=round(price), tickets_per_event=round(tix_ev), events=round(y3_events),
                 organisers_acquired=72, organiser_cac=INCENTIVE, organisers_active=round(som_rows[2]["avg_active"] * som_rows[2]["som_gtv_cr"] / som_rows[2]["capacity_gtv_cr"]),
                 fixed=round(fixed_lean))
    cons = dict(base, mix_upi=68, mix_credit=20, price=750, tickets_per_event=200, events=round(y3_events * 0.6),
                refund_rate=4, support_per_ticket=2.5, organiser_cac=2000, organisers_active=round(base["organisers_active"] * 0.7),
                fixed=round(fixed_lean * 1.2))
    opt = dict(base, mix_upi=82, mix_credit=9, price=1100, tickets_per_event=360, events=round(y3_events * 1.4),
               refund_rate=1, support_per_ticket=1.0, organiser_cac=500, organisers_active=round(base["organisers_active"] * 1.3),
               fixed=round(fixed_lean * 0.9))
    return {"conservative": cons, "base": base, "optimistic": opt}


if __name__ == "__main__":
    o = main()
    m = o["market"]
    print("TAM cr", {k: round(v, 1) for k, v in m["tam_cr"].items()})
    print("SAM Kerala cr", {k: round(v, 1) for k, v in m["sam_kerala_cr"].items()})
    print("SAM launch cr", {k: round(v, 1) for k, v in m["sam_launch_cr"].items()})
    print("Top-down cr", {k: round(v, 1) for k, v in m["top_down_cr"].items() if k in ("low", "base", "high")})
    print("SOM", [(r["year"], round(r["som_gtv_cr"], 2), r["binding"]) for r in o["som"]["rows"]])
    for k, v in o["options"].items():
        print(k, v["label"], "fixed L", round(v["fixed_lakh"], 1), "take%", round(v["net_take_pct"], 3),
              "BE cr", v["breakeven_gtv_cr"] and round(v["breakeven_gtv_cr"], 1),
              "Y3 op L", round(v["years"][2]["op_profit_lakh"], 1), "cum L", round(v["years"][2]["cum_cash_lakh"], 1))
    w = o["unit"]["waterfalls"]
    print("Waterfall contrib blended/upi/credit/gstincl", [round(w[k]["contrib"], 2) for k in ("blended", "upi", "credit", "gst_inclusive")], "blended mdr", round(w["blended_mdr_pct"], 3))
    print("Required take", o["breakeven"]["required_net_take_at_Y3_SOM_pct"], o["breakeven"]["required_net_take_at_full_SAM_pct"])
    print("Pilot", {k: (round(v, 2) if isinstance(v, float) else v) for k, v in o["pilot"].items() if k not in ("categories",)})
    print("Marketing", {k: (round(v, 2) if isinstance(v, float) else v) for k, v in o["marketing"].items() if not isinstance(v, dict)})
    print("Tornado base", round(o["sensitivity"]["base_breakeven_lean_cr"], 2))
    for r in o["sensitivity"]["rows"]:
        print("  ", r)
    t = o["triangulation"]
    print("M1 listings", {k: round(v["gtv_cr_total"], 1) for k, v in t["method1_listings"]["scenarios"].items()}, "unique", t["method1_listings"]["unique_listings"])
    print("M2 venues", {k: round(v["gtv_cr_total"], 1) for k, v in t["method2_venues"]["scenarios"].items()})
    for pp in o["paths"]["rows"]: print("  path", pp["key"], pp["gtv_cr"] and round(pp["gtv_cr"], 2), pp["contribution_lakh"] and round(pp["contribution_lakh"], 1))
    print("  combo", {k: (round(v, 1) if isinstance(v, float) else v) for k, v in o["paths"]["combo"].items()})
    for a in o["unit"]["architectures"]:
        if a["mix"] == "blended":
            print("  arch", a["code"], round(a["organiser_cost"], 2), round(a["buyer_extra"], 2), round(a["cofee_contribution"], 2))
