"""COFEE Events, Kerala: commercial feasibility model.
Bottom-up TAM -> SAM -> SOM by category, per-ticket revenue on 2% organiser + 3% buyer fee,
monthly operating model for 36 months in three scenarios, break-even and sensitivity.
Every input carries an evidence id (CAT-, FEE-, ORG-, MOD-) that resolves in data/evidence.json.
Run: python3 feas.py  -> ../data/model.json
"""
import json, os, copy
HERE = os.path.dirname(os.path.abspath(__file__))
L = 1e5; CR = 1e7; GST = 0.18
S3 = ["low", "base", "high"]

# ---------------------------------------------------------------- market
# events/yr, tickets/event, price: (low, base, high) from categories.md summary table.
# locked: share of category spend held by incumbents (exclusive/own-presented). mid of range.
# advance: share of tickets sold in advance online (rest at door / by invite) -> serviceable.
# reach: share inside Kochi + Thiruvananthapuram + Kozhikode (launch reach, 3 yrs).
# epo: events per organiser per year (base), for organiser counts and per-organiser yield.
# c3: paid events a year in Kochi + Thiruvananthapuram + Kozhikode (low, base, high), re-based on 15 Dec 2026
# on what our listing scan actually saw. Scale-up rule for a snapshot (SUP-62, MOD-24): the scan looked about
# 45 days ahead in peak season, roughly a quarter of a year's events, and about half of paid events are on the
# platforms scanned, so seen x 4 x 2 = a year. ev (all Kerala) = c3 / reach; events outside the 3 cities are
# estimated from the 3-city share, never counted. basis: how each base count was reached, shown on the page.
CATS = [
 dict(k="concert", n="Mid-size concerts & indie music", c3=(60, 100, 170), tix=(300,500,900), pr=(600,850,1100), locked=.40, adv=.85, reach=.85, epo=3,  ids="CAT-07 CAT-08 CAT-10 CAT-11 CAT-12",
      basis="Kochi alone: 22 concerts on IndiaEve in 2026 (KOC-04) and 13–29 Kochi gigs on BookMyShow at any time (KOC-02); about 60 a year in Kochi, 100 across the 3 cities", tbasis="Halls seat 900–5,000 (SUP-58); most indie gigs fill far less", ev_ids="KOC-02 KOC-04 CAT-07 SUP-60", tix_ids="SUP-58 CAT-11 DEM-27", pr_ids="CAT-07 SUP-63"),
 dict(k="conf",    n="Conferences, summits & meetups",  c3=(35, 55, 90), tix=(100,150,300), pr=(1000,2000,3500), locked=.40, adv=.90, reach=.85, epo=1.5,ids="CAT-43 CAT-44 CAT-45 CAT-46",
      basis="7 priced talks and summits in one listing scan (CAT-43); most of the 25–43 business and tech talks Kochi2go lists a month are free (KOC-01)", tbasis="Paid delegates at regional summits", ev_ids="CAT-43 KOC-01 CAT-48", tix_ids="MOD-07", pr_ids="CAT-43 CAT-44 CAT-45"),
 dict(k="nye",     n="New Year & seasonal parties",     c3=(25,40,60),  tix=(200,300,500), pr=(1200,2000,3000), locked=.35, adv=.70, reach=.85, epo=1.5,ids="CAT-49 CAT-50 CAT-51 CAT-52 CAT-53",
      basis="21 New Year parties listed for one night (CAT-49), plus Onam, Christmas and Vishu nights", tbasis="Hotel and venue parties", ev_ids="CAT-49 SUP-33 SUP-34 SUP-35 SUP-36", tix_ids="SUP-34 MOD-08", pr_ids="CAT-49 SUP-34 SUP-36"),
 dict(k="club",    n="DJ & club nights (pre-sold)",     c3=(30, 60, 150), tix=(80,150,300),  pr=(500,800,1200), locked=.15, adv=.50, reach=.95, epo=8,  ids="CAT-13 CAT-14 CAT-15 CAT-16 CAT-17",
      basis="Kochi2go lists 26–44 nightlife events a month in Kochi, mostly with no ticket (KOC-01); only a few are pre-sold online (CAT-13)", tbasis="Club capacity", ev_ids="KOC-01 CAT-13 SUP-59", tix_ids="SUP-56 MOD-04", pr_ids="CAT-16 CAT-17"),
 dict(k="arts",    n="Theatre, classical & touring acts",c3=(40, 80, 120),tix=(150,250,400),  pr=(400,600,900),  locked=.50, adv=.60, reach=.80, epo=4,  ids="CAT-32 CAT-33 CAT-34 CAT-35 CAT-37",
      basis="Touring shows and mentalism dates: 16 on IndiaEve in Kochi in 2026 (KOC-04), Candlelight concerts, JT Pac and Tagore Theatre programmes", tbasis="Tagore Theatre seats 905", ev_ids="KOC-04 CAT-32 CAT-37 SUP-40", tix_ids="SUP-28 MOD-05", pr_ids="CAT-37 SUP-40"),
 dict(k="workshop",n="Workshops & paid classes",        c3=(400, 700, 1200),tix=(8,12,20), pr=(700,850,1100), locked=.27, adv=.90, reach=.85, epo=30, ids="CAT-23 CAT-24 CAT-25",
      basis="Kochi2go lists 31–51 workshops a month in Kochi (KOC-01); 87 priced workshops in one listing scan (CAT-23)", tbasis="Class size 8–20", ev_ids="KOC-01 CAT-23 CAT-24", tix_ids="MOD-06", pr_ids="CAT-23"),
 dict(k="tourist", n="Fort Kochi daily cultural shows", c3=(365,730,1100),tix=(15,25,40),   pr=(500,650,900),  locked=0.0, adv=.30, reach=1.0, epo=300,ids="CAT-38",
      basis="About 2 venues with a show every day (CAT-38) = 730", tbasis="Small halls; mostly bought at the door", ev_ids="CAT-38 DEM-06", tix_ids="CAT-38", pr_ids="CAT-38"),
 dict(k="runs",    n="Smaller runs & fitness events",   c3=(15, 22, 30),   tix=(300,500,1000),pr=(500,700,1000), locked=.20, adv=.95, reach=.75, epo=1.5,ids="CAT-26 CAT-27 CAT-28 CAT-29 CAT-30 CAT-31",
      basis="13 Kochi races on the 2026 Kerala race calendar (KOC-10); 32 dated races across Kerala (CAT-26)", tbasis="Race results: 300–1,000 runners", ev_ids="KOC-10 CAT-26", tix_ids="MOD-11", pr_ids="CAT-27 CAT-28 CAT-31"),
 dict(k="fair",    n="Food fests, flea markets & carnivals",c3=(15, 30, 45),tix=(1000,2000,5000),pr=(100,150,250),locked=.40, adv=.40, reach=.80, epo=1.5,ids="CAT-39 CAT-40 CAT-41 CAT-42",
      basis="19 fests, flea markets and carnivals on IndiaEve in Kochi in 2026 (KOC-04)", tbasis="Paid entries, not footfall", ev_ids="KOC-04 CAT-39 CAT-41", tix_ids="MOD-09", pr_ids="SUP-42 SUP-47"),
 dict(k="comedy",  n="Stand-up comedy",                 c3=(150, 200, 280),tix=(40,60,100),   pr=(450,550,700),  locked=.32, adv=.90, reach=.90, epo=10, ids="CAT-01 CAT-02 CAT-03 CAT-04 CAT-05 CAT-06",
      basis="Spotlight Socials alone runs 80–100 shows a year (KOC-07); 29 more comedy listings on IndiaEve in Kochi in 2026 (KOC-04): about 120 in Kochi, 200 across the 3 cities", tbasis="Spotlight's room seats 60–80 (CAT-03)", ev_ids="KOC-07 KOC-04 ORL-01", tix_ids="CAT-03 SUP-64", pr_ids="CAT-01 SUP-37"),
 dict(k="college", n="College fests (paid passes)",     c3=(15,30,60),  tix=(300,500,1000),pr=(100,200,400),  locked=.15, adv=.60, reach=.70, epo=1,  ids="CAT-18 CAT-19 CAT-20 CAT-21 CAT-22",
      basis="Paid passes at the bigger fests (Ragam, Tathva, K-arnival); campus rules since 2024 limit outside concerts", tbasis="Paid passes, not attendance", ev_ids="CAT-18 CAT-19 CAT-22 DEM-26", tix_ids="CAT-18 MOD-10", pr_ids="CAT-19"),
]
# Excluded from TAM (locked or out of scope), annual ticket spend, Rs crore (from earlier anchor work)
EXCLUDED = [
 ("ISL, Super League Kerala, cricket internationals", "14-18", "Exclusive club or federation ticketing contracts (District, SkillBox, TicketGenie)", "LRG-01 LRG-14"),
 ("Big concerts & festivals (2,000+ paid)", "4.5-60 (base 15)", "Promoter tours tied to BookMyShow / District / own platforms", "SUP-14 SUP-15 MOD-01"),
 ("Self-run cultural anchors (Biennale, IFFK, Nehru Trophy, Huddle Global)", "5-6", "Run their own ticketing", "LRG-20 LRG-24"),
 ("Big marathons", "2.5-3", "Own portals and long-term vendors", "LRG-27"),
 ("Movies", "not counted", "Separate business; never in scope", ""),
]

def market():
    rows = []; T = {s: dict(events=0, tickets=0, gmv=0, orgs=0) for s in S3}
    SAM = {s: dict(events=0, tickets=0, gmv=0, orgs=0) for s in S3}
    for c in CATS:
        r = dict(k=c["k"], n=c["n"], ids=c["ids"], locked=c["locked"], adv=c["adv"], reach=c["reach"], epo=c["epo"],
                 basis=c["basis"], tbasis=c["tbasis"], ev_ids=c["ev_ids"], tix_ids=c["tix_ids"], pr_ids=c["pr_ids"])
        for i, s in enumerate(S3):
            ev, tx, pr = c["c3"][i] / c["reach"], c["tix"][i], c["pr"][i]
            r[s + "_c3"] = c["c3"][i]
            gmv = ev * tx * pr
            f = (1 - c["locked"]) * c["adv"] * c["reach"]
            orgs = ev / c["epo"]
            sam_orgs = orgs * (1 - c["locked"]) * c["reach"]
            r[s] = dict(events=ev, tix=tx, price=pr, tickets=ev*tx, gmv=gmv, orgs=orgs,
                        sam_gmv=gmv*f, sam_tickets=ev*tx*f, sam_events=ev*(1-c["locked"])*c["reach"], sam_orgs=sam_orgs)
            for k, v in (("events", ev), ("tickets", ev*tx), ("gmv", gmv), ("orgs", orgs)): T[s][k] += v
            SAM[s]["events"] += r[s]["sam_events"]; SAM[s]["tickets"] += r[s]["sam_tickets"]
            SAM[s]["gmv"] += r[s]["sam_gmv"]; SAM[s]["orgs"] += sam_orgs
        rows.append(r)
    return rows, T, SAM

# ---------------------------------------------------------------- per ticket
def per_ticket(price, sc):
    org_fee = price * sc["org_fee"] * sc["org_accept"]     # share of organisers on the 2% (rest waived)
    buy_fee = price * sc["buyer_fee"]
    fee = org_fee + buy_fee                                 # COFEE revenue, ex-GST (GST collected on top, passed to govt)
    buyer_pays = price + buy_fee * (1 + GST)               # ticket GST belongs to organiser; excluded here
    proc = buyer_pays * sc["proc"]                          # in-house PA blended cost
    upi = buyer_pays * sc["upi_mdr"] * sc["share_over2000"]
    refund = fee * sc["cancel"]                             # fees returned on cancelled events
    cb = sc["card_share"] * sc["cb_rate"] * sc["cb_cost"] / sc["tpo"]
    support = sc["support_contacts"] * sc["support_cost"] / sc["tpo"]
    contrib = fee - proc - upi - refund - cb - support
    return dict(price=price, org_fee=org_fee, buyer_fee=buy_fee, fee=fee, gst_on_fees=fee*GST, buyer_pays=buyer_pays,
                proc=proc+upi, refund=refund, cb=cb, support=support, contrib=contrib)

# ---------------------------------------------------------------- scenarios
BASE = dict(
    name="Base", org_fee=.02, buyer_fee=.03, org_accept=1.0, conv_loss=.02,
    proc=.00355, upi_mdr=0.0, share_over2000=.10, cancel=.02, card_share=.17, cb_rate=.003, cb_cost=300, tpo=1.8,
    support_contacts=.02, support_cost=50,
    reps=2, rep_cost=37000, incentive=1000, sign_rate=3, ramp=[.5, .75], churn=.035, rep3_month=None,
    support_staff=12000, tools=0, eng=0, mkt=15000, referral=5000, ref_share=1/3, launch=2000, one_time=0, price_mult=1.0,
    yield_mult=1.0, win_mult=1.0, invest=900000,
)
CONS = dict(BASE, name="Conservative", org_accept=.50, conv_loss=.05, upi_mdr=.004, share_over2000=.15, cancel=.04,
            sign_rate=2, churn=.05, yield_mult=.7, win_mult=.67, cb_rate=.01, support_contacts=.05, support_cost=80)
AGGR = dict(BASE, name="Aggressive", org_accept=1.0, conv_loss=0.0, sign_rate=5, churn=.025,
            yield_mult=1.2, cancel=.01, win_mult=1.33)
SEASON = [1.3, 1.1, .8, .9, 1, .6, .6, 1, 1.2, .9, 1, 1.6]   # Jan..Dec, avg 1.0 (OPS-04)

# ---------------------------------------------------------------- who we can win
# Win share per category = average "COFEE fit" of the named organisers in that segment (organisers.csv, ORL-01..60),
# with fit grades read as a chance of winning the organiser within two years. The grade-to-chance map is our assumption.
FITP = {"High": .70, "Medium-High": .50, "Medium": .30, "Low-Medium": .15, "Low": .05}
GRP = ['Comedy & stage']*7+['Workshops & classes','Comedy & stage']+['Music']*7+['DJ & nightlife']*2+['Music','Promoters']+['Promoters','Music','DJ & nightlife']+['Promoters']*5+['Venues & cafés']*2+['Workshops & classes']*9+['Cultural']*3+['Cultural','Venues & cafés','Summits & meetups']+['Running']*6+['Summits & meetups']*6+['Cultural','Cultural','College fests']
CATSEG = dict(concert=["Music"], conf=["Summits & meetups"], nye=["Promoters", "Venues & cafés"], club=["DJ & nightlife"],
              arts=["Cultural"], workshop=["Workshops & classes"], tourist=["Cultural"], runs=["Running"],
              fair=["Promoters", "Venues & cafés"], comedy=["Comedy & stage"], college=["College fests"])
TIER = dict(comedy="Easier", workshop="Easier", runs="Easier", club="Needs a relationship", arts="Needs a relationship",
            tourist="Needs a relationship", conf="Needs a relationship", concert="Needs a relationship",
            nye="Hard or low value", fair="Hard or low value", college="Hard or low value")
def win_shares():
    import csv
    O = list(csv.DictReader(open(os.path.join(HERE, "..", "..", "research_notes", "COFEE commercial feasibility", "organisers.csv"))))
    seg = {}
    for o, g in zip(O, GRP):
        seg.setdefault(g, []).append(FITP[o["cofee_fit"].split(":")[0].strip()])
    out = {}
    for k, gs in CATSEG.items():
        v = [p for g in gs for p in seg.get(g, [])]
        out[k] = dict(win=sum(v) / len(v), named=len(v))
    return out
WIN = win_shares()

def winnable(rows, sc):
    """Organisers COFEE can realistically win, by category: open-market organisers x win share."""
    out = {}
    for r in rows:
        out[r["k"]] = r[sc.get("mcase_", "base")]["sam_orgs"] * min(1, WIN[r["k"]]["win"] * sc["win_mult"])
    return out

def org_yield(sc, rows, mix):
    """Per active organiser per year at the winnable mix: events, tickets through COFEE, GMV, fees and contribution."""
    ev = t = g = f = c = fo = fb = 0; cat = {}
    for r in rows:
        w = mix[r["k"]]; b = r["base"]; e = r["epo"]
        tix = r[sc.get("mcase_", "base")]["tix"] * r["adv"] * sc["yield_mult"] * (1 - sc["conv_loss"])
        price = b["price"] * sc["price_mult"]; pt = per_ticket(price, sc)
        ev += w * e; t += w * e * tix; g += w * e * tix * price
        f += w * e * tix * pt["fee"]; c += w * e * tix * pt["contrib"]
        fo += w * e * tix * pt["org_fee"]; fb += w * e * tix * pt["buyer_fee"]
        cat[r["k"]] = dict(tickets=w * e * tix, gmv=w * e * tix * price, events=w * e, tpe=tix, price=price)
    return dict(events=ev, tickets=t, gmv=g, fees=f, contrib=c, price=g / t, contrib_per_ticket=c / t,
                fee_per_ticket=f / t, org_fee_per_ticket=fo / t, buyer_fee_per_ticket=fb / t, cat=cat)

def run(sc, rows, SAM, months=60, start_month=1):
    win = winnable(rows, sc); cap = sum(win.values()); mix = {k: v / cap for k, v in win.items()}
    y = org_yield(sc, rows, mix)
    active = 0.0; cum = -sc["one_time"]; out = []
    for m in range(1, months + 1):
        full = sc["reps"] + (1 if sc["rep3_month"] and m >= sc["rep3_month"] else 0)
        ramp = sc["ramp"][m - 1] if m <= len(sc["ramp"]) else 1
        need = max(cap - active * (1 - sc["churn"]), 0)          # organisers still to win this month
        reps = max(1, min(full, int(need / (sc["sign_rate"] * ramp) + .5)))  # keep only the salespeople the gap needs
        new = min(reps * sc["sign_rate"] * ramp, need)
        active = active * (1 - sc["churn"]) + new
        s = SEASON[(start_month + m - 2) % 12]
        tickets = active * y["tickets"] / 12 * s * (1 + sc.get("growth", 0)) ** ((m - 1) // 12)
        fees = tickets * y["fee_per_ticket"]; contrib = tickets * y["contrib_per_ticket"]
        fixed = reps * sc["rep_cost"] + sc["support_staff"] + sc["tools"] + sc["eng"] + sc["mkt"] + new * (sc["referral"] * sc["ref_share"] + sc["incentive"] + sc["launch"])
        op = contrib - fixed; cum += op
        out.append(dict(m=m, reps=reps, new=new, active=active, events=active * y["events"] / 12 * s, tickets=tickets,
                        gmv=tickets * y["price"], org_fee=tickets * y["org_fee_per_ticket"], buyer_fee=tickets * y["buyer_fee_per_ticket"],
                        fees=contrib, gross=fees, ptc=fees - contrib, var=0.0, contrib=contrib, fixed=fixed, op=op, cum=cum,
                        op_avg=active * y["contrib"] / 12 - fixed))
    inv = sc["invest"]
    runway = next((x["m"] - 1 for x in out if x["cum"] < -inv), None)       # last month the investment still covers
    low = min(out, key=lambda x: x["cum"])
    op_month = next((x["m"] for x in out if x["op_avg"] >= 0), None)        # an average-season month covers its costs
    be_month = next((i + 1 for i in range(11, len(out)) if sum(x["op"] for x in out[i-11:i+1]) >= 0), None)  # 12 months in profit
    payback = next((x["m"] for x in out if x["cum"] >= 0), None)
    tail = sum(x["op"] for x in out[-12:]) / 12                            # year-5 monthly pace, for repayment beyond the horizon
    payback_est = payback or (months + int(-out[-1]["cum"] / tail + .999) if tail > 0 else None)
    yrs = []
    for k in range(months // 12):
        seg = out[k*12:(k+1)*12]
        yrs.append({f: sum(x[f] for x in seg) for f in ("events", "tickets", "gmv", "org_fee", "buyer_fee", "fees", "gross", "ptc", "var", "contrib", "fixed", "op", "new")} |
                   dict(active_end=seg[-1]["active"], reps_end=seg[-1]["reps"], cum_end=seg[-1]["cum"]))
    fixed_m = out[-1]["fixed"] - out[-1]["new"] * (sc["referral"] * sc["ref_share"] + sc["incentive"] + sc["launch"])
    full_fixed = (sc["reps"]) * sc["rep_cost"] + sc["support_staff"] + sc["tools"] + sc["eng"] + sc["mkt"]
    be_t = fixed_m / y["contrib_per_ticket"]
    return dict(name=sc["name"], yield_=y, months=out, years=yrs, be_month=be_month, payback=payback, payback_est=payback_est, op_month=op_month,
                runway=runway, low=dict(m=low["m"], cum=low["cum"]), peak_cash=-low["cum"], cap=cap, win=win, mix=mix,
                fixed_build=full_fixed, fixed_keep=fixed_m,
                be=dict(fixed_month=fixed_m, tickets_month=be_t, gmv_month=be_t * y["price"],
                        events_month=be_t / (y["tickets"] / y["events"]), organisers=be_t * 12 / y["tickets"]))

def sensitivity(rows, SAM):
    base = run(BASE, rows, SAM)["years"][2]["op"]
    tests = [
        ("Each salesperson signs 2 organisers a month, not 3", dict(sign_rate=2)),
        ("Each salesperson signs 4 a month", dict(sign_rate=4)),
        ("Every ticket price 20% lower", dict(price_mult=0.8)),
        ("Every ticket price 20% higher", dict(price_mult=1.2)),
        ("Tickets per event 30% lower", dict(yield_mult=.7)),
        ("Tickets per event 20% higher", dict(yield_mult=1.2)),
        ("Only half of organisers pay the 2%", dict(org_accept=.5)),
        ("3 in 10 organisers refuse the 2%", dict(org_accept=.7)),
        ("Buyer fee loses 5% of orders", dict(conv_loss=.05)),
        ("Drop the 3% buyer fee", dict(buyer_fee=0.0, conv_loss=0.0)),
        ("UPI charge of 0.4% on orders over ₹2,000", dict(upi_mdr=.004, share_over2000=.15)),
        ("Marketing doubled to ₹30k a month", dict(mkt=30000)),
        ("Salesperson fixed cost ₹44k a month, not ₹37k", dict(rep_cost=44000)),
        ("6% of organisers leave each month, not 3.5%", dict(churn=.06)),
        ("We win a third fewer organisers", dict(win_mult=.67)),
        ("We win a third more organisers", dict(win_mult=1.33)),
        ("Event market grows 10% a year (FICCI-EY national forecast)", dict(growth=.10)),
    ]
    res = []
    for label, kw in tests:
        v = run(dict(BASE, **kw), rows, SAM)["years"][2]["op"]
        r_ = run(dict(BASE, **kw), rows, SAM); res.append(dict(label=label, y3=v, delta=v - base, payback=r_["payback_est"], peak=-r_["low"]["cum"]))
    res.sort(key=lambda r: r["delta"], reverse=True)
    return dict(base_y3=base, rows=res)

def mcase(rows, SAM):
    """The plan if every event count and ticket count sits at the low or high end of its range (prices unchanged)."""
    out = {}
    for case in ("low", "base", "high"):
        r = run(dict(BASE, mcase_=case), rows, SAM)
        out[case] = dict(cap=r["cap"], tam=sum(x[case]["gmv"] for x in rows), sam=sum(x[case]["sam_gmv"] for x in rows), sam_orgs=sum(x[case]["sam_orgs"] for x in rows),
                         tpe=r["yield_"]["tickets"] / r["yield_"]["events"], payback=r["payback_est"], op_month=r["op_month"], tix46=sum(x["tickets"] for x in r["months"][3:6]),
                         years=[{f: y[f] for f in ("tickets", "gmv", "fees", "fixed", "var", "op", "active_end")} for y in r["years"][:3]])
    return out

def pmix(rows, SAM):
    """The plan at the research event-mix prices (average about Rs 818) instead of Rs 1,000."""
    r = run(dict(BASE, price_mult=1.0), rows, SAM); mult = 1.0
    return dict(mult=mult, price=r["yield_"]["price"], fee=r["yield_"]["fee_per_ticket"], keep=r["yield_"]["contrib_per_ticket"], payback=r["payback_est"],
                years=[{f: y[f] for f in ("tickets", "gmv", "fees", "fixed", "var", "op")} for y in r["years"][:3]])

def checks(rows, SAM):
    """Paths behind the stop lines: what the numbers look like at months 6 and 12, and what each path costs in the end."""
    out = {}
    for key, kw in (("plan", {}), ("slow", dict(sign_rate=2)), ("small", dict(yield_mult=.7))):
        r = run(dict(BASE, **kw), rows, SAM); m = r["months"]; y = r["yield_"]
        out[key] = dict(m6_active=m[5]["active"], m12_active=m[11]["active"], m6_cum=m[5]["cum"], m12_cum=m[11]["cum"],
                        tpe=y["tickets"] / y["events"], peak=-r["low"]["cum"], peak_m=r["low"]["m"], payback=r["payback_est"], op_month=r["op_month"],
                        cum=[x["cum"] for x in m[:36]], y3op=r["years"][2]["op"], act=[x["active"] for x in m[:36]], tix=[x["tickets"] for x in m[:36]], spend=[x["fixed"] + x["var"] for x in m[:36]], fees=[x["fees"] for x in m[:36]])
    return out

if __name__ == "__main__":
    rows, T, SAM = market()
    sc = {s["name"]: run(s, rows, SAM) for s in (CONS, BASE, AGGR)}
    pt = {n: per_ticket(1000, s) for n, s in (("Conservative", CONS), ("Base", BASE), ("Aggressive", AGGR))}
    for r in rows:
        k = r["k"]; r["win"] = WIN[k]["win"]; r["named"] = WIN[k]["named"]; r["tier"] = TIER[k]
        r["winnable"] = sc["Base"]["win"][k]
    import copy as _c
    keep = _c.deepcopy(CATS); NEED = 2.0
    for c in CATS: c["c3"] = tuple(x * NEED for x in c["c3"])
    rN, TN, SN = market()
    for c, k0 in zip(CATS, keep): c["c3"] = k0["c3"]
    sc["Full"] = run(dict(BASE, name="Full"), rN, SN)
    out = dict(cats=rows, tam=T, sam=SAM, excluded=EXCLUDED, per_ticket_1000=pt, fitp=FITP,
               scenarios=sc, inputs={**{s["name"]: {k: v for k, v in s.items()} for s in (CONS, BASE, AGGR)}, "Full": dict(BASE, name="Full")},
               sens=sensitivity(rN, SN), season=SEASON, checks=checks(rN, SN), pmix=pmix(rows, SAM), mcase=mcase(rows, SAM))
    # what the full plan needs: the market at twice the recount
    rn = sc["Full"]
    paid = lambda m: sum(c["c3"][1] * m for c in CATS if c["k"] not in ("workshop", "tourist"))
    qshare = sum(SEASON[:3]) / 12
    out["need"] = dict(mult=NEED, sam=SN["base"]["gmv"], orgs=SN["base"]["orgs"], cap=rn["cap"], payback=rn["payback_est"], op_month=rn["op_month"],
                       paid_year=paid(NEED), paid_q1=paid(NEED) * qshare, base_paid_year=paid(1), base_paid_q1=paid(1) * qshare, qshare=qshare,
                       years=[{f: y[f] for f in ("tickets", "gmv", "fees", "fixed", "op", "active_end")} for y in rn["years"][:3]])
    rt = run(dict(BASE, reps=1), rows, SAM)["months"][:3]
    out["test"] = dict(months=[{f: m[f] for f in ("new", "active", "tickets", "fees", "fixed", "events")} for m in rt])
    json.dump(out, open(os.path.join(HERE, "..", "data", "model.json"), "w"), indent=1, default=float)
    p = lambda x: f"{x/CR:.2f} cr"
    for s in S3: print(s, "TAM", p(T[s]["gmv"]), "| SAM", p(SAM[s]["gmv"]), round(SAM[s]["orgs"]))
    for r in rows: print("  %-36s win %.0f%% (%d named) SAM orgs %.1f -> winnable %.1f" % (r["n"], r["win"]*100, r["named"], r["base"]["sam_orgs"], r["winnable"]))
    for n, r in sc.items():
        y = r["yield_"]
        print(n, "cap %.0f" % r["cap"], "org/yr: events %.1f tickets %.0f gmv %.1fL contrib %.1fL price %.0f contrib/tkt %.1f" % (y["events"], y["tickets"], y["gmv"]/L, y["contrib"]/L, y["price"], y["contrib_per_ticket"]))
        for i, yr in enumerate(r["years"]): print("  Y%d active %d reps %d events %d tickets %d GMV %s fees %.1fL var %.1fL contrib %.1fL fixed %.1fL op %+.1fL cum %+.1fL" % (i+1, yr["active_end"], yr["reps_end"], yr["events"], yr["tickets"], p(yr["gmv"]), yr["fees"]/L, yr["var"]/L, yr["contrib"]/L, yr["fixed"]/L, yr["op"]/L, yr["cum_end"]/L))
        print("  runway(9L) to m", r["runway"], "| op month", r["op_month"], "| 12m profit from", r["be_month"], "| low m%d %.1fL" % (r["low"]["m"], r["low"]["cum"]/L), "| payback", r["payback"], "est", r["payback_est"], "| BE orgs %.0f tickets/mo %.0f" % (r["be"]["organisers"], r["be"]["tickets_month"]))
    for x in out["sens"]["rows"]: print("  %+.1fL repay m%s %s" % (x["delta"]/L, x["payback"], x["label"]))
