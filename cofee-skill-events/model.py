"""COFEE Skill Events: 5-city market model (classes, workshops, masterclasses, skill-based experiences).

Scope: paid skill/learning events only. Concerts, comedy, NYE, festivals are excluded
from the primary analysis (they appear in a separate broader_events_context layer).

Pricing: 3% organiser-side + 3% buyer-side = 6% total.

Run:  python3 model.py  -> writes data/model.json
"""
import json, os, math

HERE = os.path.dirname(os.path.abspath(__file__))
CR = 1e7
LAKH = 1e5
GST = 0.18

# ---------------------------------------------------------------------------
# 1. CITY x CATEGORY TAM (Rs crore / year)
#    Sources: creator-classes-market-study.md Parts 1-6, categories.md, model.py
#    Every row: (low, base, high)
# ---------------------------------------------------------------------------

CITIES = {
    "bengaluru": {
        "name": "Bengaluru",
        "pop_m": 14.0,
        "categories": {
            "A": {"name": "Arts, Crafts and Creative",         "tam": (28, 42, 60),   "median_ticket": 899,  "avg_batch": 12},
            "B": {"name": "Professional Masterclasses",        "tam": (55, 80, 115),  "median_ticket": 3000, "avg_batch": 30},
            "C": {"name": "Software and Technical Training",   "tam": (22, 35, 55),   "median_ticket": 10000,"avg_batch": 20},
            "D": {"name": "Lifestyle and Personal Dev",        "tam": (50, 63, 80),   "median_ticket": 1500, "avg_batch": 15},
            "E": {"name": "Niche Skill-Based",                 "tam": (6, 10, 15),    "median_ticket": 2000, "avg_batch": 15},
        },
        "organisers": {"total": (800, 1200, 2000), "platform_listed": (250, 400, 600), "accessible": (350, 550, 900)},
        "broader_events_gmv_cr": (220, 320, 440),
    },
    "mumbai": {
        "name": "Mumbai",
        "pop_m": 21.0,
        "categories": {
            "A": {"name": "Arts, Crafts and Creative",         "tam": (50, 78, 110),  "median_ticket": 999,  "avg_batch": 12},
            "B": {"name": "Professional Masterclasses",        "tam": (55, 85, 125),  "median_ticket": 3500, "avg_batch": 25},
            "C": {"name": "Software and Technical Training",   "tam": (15, 25, 40),   "median_ticket": 8000, "avg_batch": 20},
            "D": {"name": "Lifestyle and Personal Dev",        "tam": (55, 78, 105),  "median_ticket": 1800, "avg_batch": 15},
            "E": {"name": "Niche Skill-Based",                 "tam": (10, 14, 20),   "median_ticket": 2500, "avg_batch": 15},
        },
        "organisers": {"total": (900, 1400, 2200), "platform_listed": (300, 500, 750), "accessible": (380, 600, 950)},
        "broader_events_gmv_cr": (300, 440, 600),
    },
    "delhi_ncr": {
        "name": "Delhi NCR",
        "pop_m": 32.0,
        "categories": {
            "A": {"name": "Arts, Crafts and Creative",         "tam": (28, 43, 65),   "median_ticket": 699,  "avg_batch": 12},
            "B": {"name": "Professional Masterclasses",        "tam": (50, 75, 110),  "median_ticket": 3000, "avg_batch": 30},
            "C": {"name": "Software and Technical Training",   "tam": (18, 28, 42),   "median_ticket": 8000, "avg_batch": 20},
            "D": {"name": "Lifestyle and Personal Dev",        "tam": (52, 78, 118),  "median_ticket": 1500, "avg_batch": 15},
            "E": {"name": "Niche Skill-Based",                 "tam": (10, 16, 25),   "median_ticket": 2000, "avg_batch": 12},
        },
        "organisers": {"total": (1200, 1800, 3000), "platform_listed": (300, 450, 700), "accessible": (500, 750, 1200)},
        "broader_events_gmv_cr": (130, 190, 270),
    },
    "hyderabad": {
        "name": "Hyderabad",
        "pop_m": 10.5,
        "categories": {
            "A": {"name": "Arts, Crafts and Creative",         "tam": (22, 34, 50),   "median_ticket": 799,  "avg_batch": 10},
            "B": {"name": "Professional Masterclasses",        "tam": (28, 45, 68),   "median_ticket": 2500, "avg_batch": 25},
            "C": {"name": "Software and Technical Training",   "tam": (18, 28, 42),   "median_ticket": 10000,"avg_batch": 20},
            "D": {"name": "Lifestyle and Personal Dev",        "tam": (25, 38, 55),   "median_ticket": 1200, "avg_batch": 12},
            "E": {"name": "Niche Skill-Based",                 "tam": (6, 10, 15),    "median_ticket": 2000, "avg_batch": 15},
        },
        "organisers": {"total": (500, 800, 1300), "platform_listed": (180, 300, 450), "accessible": (220, 350, 580)},
        "broader_events_gmv_cr": (175, 255, 350),
    },
    "kochi": {
        "name": "Kochi",
        "pop_m": 2.1,
        "categories": {
            "A": {"name": "Arts, Crafts and Creative",         "tam": (1.5, 2.8, 5.0),"median_ticket": 799,  "avg_batch": 12},
            "B": {"name": "Professional Masterclasses",        "tam": (2.0, 3.5, 6.0),"median_ticket": 2000, "avg_batch": 50},
            "C": {"name": "Software and Technical Training",   "tam": (1.0, 1.8, 3.0),"median_ticket": 5000, "avg_batch": 15},
            "D": {"name": "Lifestyle and Personal Dev",        "tam": (2.5, 4.5, 8.0),"median_ticket": 600,  "avg_batch": 15},
            "E": {"name": "Niche Skill-Based",                 "tam": (0.5, 1.4, 2.0),"median_ticket": 1500, "avg_batch": 10},
        },
        "organisers": {"total": (40, 60, 100), "platform_listed": (15, 25, 40), "accessible": (13, 20, 33)},
        "broader_events_gmv_cr": (25, 42, 65),
    },
}

CATEGORY_NAMES = {
    "A": "Arts, Crafts and Creative",
    "B": "Professional Masterclasses",
    "C": "Software and Technical Training",
    "D": "Lifestyle and Personal Dev",
    "E": "Niche Skill-Based",
}


# ---------------------------------------------------------------------------
# 2. SAM FILTERS  (applied to TAM to get Serviceable Available Market)
# ---------------------------------------------------------------------------
# These are city-level and category-level adjustments

SAM_FILTERS = {
    "category_compatible": {
        "A": 0.95,  # almost all creative workshops can use a ticketing tool
        "B": 0.80,  # some corporate training is B2B / invoice-based, not ticketed
        "C": 0.70,  # many are sold via own websites or course platforms (Graphy, Classplus)
        "D": 0.85,  # recurring studio subscriptions may not use per-event ticketing
        "E": 0.80,  # mixed: 1:1 sessions (Topmate) vs group workshops
    },
    "not_locked_to_platform": {
        "A": 0.60,  # 40% locked: cafe-venue partnerships with District/BMS for discovery
        "B": 0.80,  # most sell independently; LinkedIn/Instagram/own pages
        "C": 0.85,  # very few on BMS/District; mostly own channels
        "D": 0.65,  # studios list on platforms but not exclusively
        "E": 0.85,  # mostly independent
    },
    "organiser_willing": {
        "A": 0.50,  # cafes get F&B upsell from platform traffic; moderate willingness
        "B": 0.60,  # already manage own payments; willing if tool is better
        "C": 0.55,  # already use course platforms; need clear advantage
        "D": 0.50,  # fragmented; many happy with UPI/WhatsApp
        "E": 0.55,  # small; value simplicity
    },
}

def compute_sam(tam_tuple, cat_key):
    """SAM = TAM x category_compatible x not_locked x organiser_willing"""
    cc = SAM_FILTERS["category_compatible"][cat_key]
    nl = SAM_FILTERS["not_locked_to_platform"][cat_key]
    ow = SAM_FILTERS["organiser_willing"][cat_key]
    combined = cc * nl * ow
    return tuple(round(t * combined, 2) for t in tam_tuple), round(combined, 4)


# ---------------------------------------------------------------------------
# 3. SOM: Bottom-up organiser adoption model
# ---------------------------------------------------------------------------

SCENARIOS = {
    "conservative": {
        "label": "Conservative",
        "adoption_pct": 0.10,       # % of accessible organisers who adopt
        "events_per_org_yr": 2,     # events per year on COFEE
        "avg_ticket_price": None,   # use category median (overridden below)
        "cofee_txn_share": 0.60,    # % of event tickets processed through COFEE
        "retention_yr2": 0.50,
        "retention_yr3": 0.40,
        "new_cities_yr2": 0,        # additional cities in year 2
        "new_cities_yr3": 1,
        "price_discount": 0.85,     # conservative: lower avg ticket than median
    },
    "base": {
        "label": "Base Case",
        "adoption_pct": 0.25,
        "events_per_org_yr": 4,
        "avg_ticket_price": None,
        "cofee_txn_share": 0.75,
        "retention_yr2": 0.65,
        "retention_yr3": 0.55,
        "new_cities_yr2": 1,
        "new_cities_yr3": 2,
        "price_discount": 1.0,
    },
    "optimistic": {
        "label": "Optimistic",
        "adoption_pct": 0.40,
        "events_per_org_yr": 6,
        "avg_ticket_price": None,
        "cofee_txn_share": 0.85,
        "retention_yr2": 0.75,
        "retention_yr3": 0.65,
        "new_cities_yr2": 2,
        "new_cities_yr3": 3,
        "price_discount": 1.10,
    },
}


# ---------------------------------------------------------------------------
# 4. UNIT ECONOMICS at 3% + 3%
# ---------------------------------------------------------------------------

PRICING = {
    "organiser_fee_pct": 3.0,
    "buyer_fee_pct": 3.0,
    "total_fee_pct": 6.0,
    "gst_on_fees": 0.18,
    "gst_inclusive": False,  # fees quoted exclusive of GST
}

COSTS = {
    "blended_mdr_pct": 0.355,
    "pa_cost_per_order": 1.0,
    "tickets_per_order": 1.5,
    "refund_rate_pct": 2.0,
    "chargeback_rate_pct": 0.3,
    "chargeback_cost": 300,
    "card_share": 0.17,  # credit 13% + debit 4%
    "support_per_ticket": 1.5,
}

FIXED_COSTS_ANNUAL = {
    "single_city_lean": {
        "label": "Single-city lean team",
        "total_lakh": 17.5,
        "breakdown": [
            ("Sales executive (1 dedicated)", 4.9),
            ("Support & ops (0.5 FTE shared)", 1.6),
            ("Marketing (0.3 FTE shared)", 2.6),
            ("Engineering maintenance (0.25 FTE)", 3.0),
            ("Tools, WhatsApp/SMS, infra", 2.0),
            ("Marketing budget", 2.0),
            ("Travel and misc", 1.4),
        ],
    },
    "per_additional_city": {
        "label": "Incremental cost per additional city",
        "total_lakh": 10.0,
        "breakdown": [
            ("Sales executive (1)", 4.9),
            ("Marketing budget (city)", 2.0),
            ("Support increment", 1.5),
            ("Travel", 1.6),
        ],
    },
    "full_team": {
        "label": "Full dedicated team (HQ + multi-city)",
        "total_lakh": 55.0,
        "breakdown": [
            ("Business lead / GM", 18.0),
            ("Sales executives (3)", 14.7),
            ("Key account manager", 6.6),
            ("Support & ops executive", 3.2),
            ("Marketing manager", 8.8),
            ("Engineering maintenance (0.5 FTE)", 6.0),
            ("Tools and infra", 3.0),
            ("Marketing budget", 12.0),
            ("Office, travel, misc", 3.0),
        ],
    },
}

ORGANISER_INCENTIVE = 1000  # Rs per signed organiser (A)
FIELD_REPS_PER_CITY = 1
ORGS_PER_REP_PER_MONTH = 6


def unit_economics(price):
    """Per-ticket economics at a given ticket price."""
    org_fee = price * PRICING["organiser_fee_pct"] / 100
    buyer_fee = price * PRICING["buyer_fee_pct"] / 100
    gross_rev = org_fee + buyer_fee

    txn_amount = price + buyer_fee * (1 + GST)
    processing = txn_amount * COSTS["blended_mdr_pct"] / 100
    pa = COSTS["pa_cost_per_order"] / COSTS["tickets_per_order"]
    refund_provision = gross_rev * COSTS["refund_rate_pct"] / 100
    cb = COSTS["card_share"] * COSTS["chargeback_rate_pct"] / 100 * COSTS["chargeback_cost"] / COSTS["tickets_per_order"]
    support = COSTS["support_per_ticket"]

    contribution = gross_rev - processing - pa - refund_provision - cb - support

    buyer_total = price + buyer_fee * (1 + GST)
    organiser_cost = org_fee * (1 + GST)

    return {
        "price": price,
        "org_fee": round(org_fee, 2),
        "buyer_fee": round(buyer_fee, 2),
        "gross_rev": round(gross_rev, 2),
        "processing": round(processing, 2),
        "pa": round(pa, 2),
        "refund_provision": round(refund_provision, 2),
        "chargeback": round(cb, 2),
        "support": round(support, 2),
        "contribution": round(contribution, 2),
        "contribution_pct": round(contribution / price * 100, 3),
        "buyer_pays_total": round(buyer_total, 2),
        "organiser_cost_incl_gst": round(organiser_cost, 2),
        "take_rate_pct": round(gross_rev / price * 100, 2),
    }


# ---------------------------------------------------------------------------
# 5. MARKET SIZING ENGINE
# ---------------------------------------------------------------------------

def size_markets():
    """Compute TAM, SAM for each city x category."""
    results = {}
    for city_key, city in CITIES.items():
        city_result = {
            "name": city["name"],
            "pop_m": city["pop_m"],
            "categories": {},
            "tam_total": {"low": 0, "base": 0, "high": 0},
            "sam_total": {"low": 0, "base": 0, "high": 0},
            "organisers": {
                "total": list(city["organisers"]["total"]),
                "platform_listed": list(city["organisers"]["platform_listed"]),
                "accessible": list(city["organisers"]["accessible"]),
                "independent": [
                    city["organisers"]["total"][i] - city["organisers"]["platform_listed"][i]
                    for i in range(3)
                ],
            },
            "broader_events_gmv_cr": list(city["broader_events_gmv_cr"]),
        }
        for cat_key, cat in city["categories"].items():
            sam, sam_rate = compute_sam(cat["tam"], cat_key)
            cat_result = {
                "name": cat["name"],
                "tam": {"low": cat["tam"][0], "base": cat["tam"][1], "high": cat["tam"][2]},
                "sam": {"low": sam[0], "base": sam[1], "high": sam[2]},
                "sam_rate": sam_rate,
                "median_ticket": cat["median_ticket"],
                "avg_batch": cat["avg_batch"],
            }
            city_result["categories"][cat_key] = cat_result
            for i, s in enumerate(["low", "base", "high"]):
                city_result["tam_total"][s] += cat["tam"][i]
                city_result["sam_total"][s] += sam[i]
        results[city_key] = city_result
    return results


def compute_som_scenarios(markets):
    """Bottom-up SOM for each scenario, 3-year projection."""
    all_scenarios = {}

    for sc_key, sc in SCENARIOS.items():
        years = []
        for year in range(1, 4):
            year_data = {"year": year, "cities": {}, "totals": {}}
            total_gmv = 0
            total_revenue = 0
            total_contribution = 0
            total_orgs_active = 0
            total_tickets = 0

            for city_key, mkt in markets.items():
                # Determine if this city is active in this year
                city_active = False
                if city_key == "kochi":
                    city_active = True  # always start with Kochi
                elif city_key == "bengaluru":
                    city_active = year >= 2 if sc["new_cities_yr2"] >= 1 else year >= 3
                elif city_key == "hyderabad":
                    city_active = (year >= 2 and sc["new_cities_yr2"] >= 2) or (year >= 3 and sc["new_cities_yr3"] >= 2)
                elif city_key == "mumbai":
                    city_active = year >= 3 and sc["new_cities_yr3"] >= 3
                elif city_key == "delhi_ncr":
                    city_active = year >= 3 and sc["new_cities_yr3"] >= 4

                if not city_active:
                    year_data["cities"][city_key] = {"active": False}
                    continue

                years_active = year - (1 if city_key == "kochi" else (2 if city_active and year >= 2 else 3)) + 1
                years_active = max(1, min(years_active, year))

                city_gmv = 0
                city_cats = {}
                accessible_base = mkt["organisers"]["accessible"][1]  # base

                for cat_key, cat in mkt["categories"].items():
                    adopted = round(accessible_base * (cat["sam"]["base"] / mkt["sam_total"]["base"]) * sc["adoption_pct"])
                    if years_active == 2:
                        adopted = round(adopted * (1 + sc["retention_yr2"]))
                    elif years_active >= 3:
                        adopted = round(adopted * (1 + sc["retention_yr2"] + sc["retention_yr3"]))

                    avg_price = cat["median_ticket"] * sc["price_discount"]
                    events = sc["events_per_org_yr"]
                    tickets_per_event = cat["avg_batch"] * sc["cofee_txn_share"]
                    cat_tickets = adopted * events * tickets_per_event
                    cat_gmv = cat_tickets * avg_price

                    ue = unit_economics(avg_price)

                    city_cats[cat_key] = {
                        "name": cat["name"],
                        "organisers_active": adopted,
                        "events": adopted * events,
                        "tickets": round(cat_tickets),
                        "avg_price": round(avg_price),
                        "gmv_cr": round(cat_gmv / CR, 3),
                        "revenue_lakh": round(cat_tickets * ue["gross_rev"] / LAKH, 2),
                        "contribution_lakh": round(cat_tickets * ue["contribution"] / LAKH, 2),
                    }
                    city_gmv += cat_gmv
                    total_gmv += cat_gmv
                    total_revenue += cat_tickets * ue["gross_rev"]
                    total_contribution += cat_tickets * ue["contribution"]
                    total_orgs_active += adopted
                    total_tickets += cat_tickets

                year_data["cities"][city_key] = {
                    "active": True,
                    "years_active": years_active,
                    "categories": city_cats,
                    "gmv_cr": round(city_gmv / CR, 2),
                }

            # Fixed costs
            active_cities = sum(1 for c in year_data["cities"].values() if c.get("active"))
            if active_cities <= 1:
                fixed = FIXED_COSTS_ANNUAL["single_city_lean"]["total_lakh"] * LAKH
            else:
                fixed = (FIXED_COSTS_ANNUAL["single_city_lean"]["total_lakh"] +
                         (active_cities - 1) * FIXED_COSTS_ANNUAL["per_additional_city"]["total_lakh"]) * LAKH

            orgs_signed = active_cities * FIELD_REPS_PER_CITY * ORGS_PER_REP_PER_MONTH * 12
            marketing = orgs_signed * ORGANISER_INCENTIVE

            op_profit = total_contribution - fixed - marketing

            year_data["totals"] = {
                "active_cities": active_cities,
                "organisers_active": round(total_orgs_active),
                "total_tickets": round(total_tickets),
                "gmv_cr": round(total_gmv / CR, 2),
                "gross_revenue_lakh": round(total_revenue / LAKH, 2),
                "contribution_lakh": round(total_contribution / LAKH, 2),
                "fixed_costs_lakh": round(fixed / LAKH, 2),
                "marketing_lakh": round(marketing / LAKH, 2),
                "operating_profit_lakh": round(op_profit / LAKH, 2),
            }
            years.append(year_data)

        # Cumulative
        cum_profit = sum(y["totals"]["operating_profit_lakh"] for y in years)
        all_scenarios[sc_key] = {
            "label": sc["label"],
            "params": {k: v for k, v in sc.items() if k != "label"},
            "years": years,
            "cumulative_profit_lakh": round(cum_profit, 2),
        }

    return all_scenarios


# ---------------------------------------------------------------------------
# 6. SENSITIVITY ANALYSIS
# ---------------------------------------------------------------------------

def sensitivity(markets):
    """Tornado chart: how break-even GMV changes with each variable."""
    base_price = 1200  # weighted avg across categories
    base_ue = unit_economics(base_price)
    base_fixed = FIXED_COSTS_ANNUAL["single_city_lean"]["total_lakh"] * LAKH
    base_mkt = 72 * ORGANISER_INCENTIVE
    base_be = (base_fixed + base_mkt) / (base_ue["contribution"] / base_price) if base_ue["contribution"] > 0 else None

    tests = [
        {
            "name": "Total fee: 4% vs 8%",
            "worse": {"organiser_fee_pct": 2.0, "buyer_fee_pct": 2.0},
            "better": {"organiser_fee_pct": 4.0, "buyer_fee_pct": 4.0},
        },
        {
            "name": "Average ticket: Rs 700 vs Rs 2,000",
            "worse": {"price": 700},
            "better": {"price": 2000},
        },
        {
            "name": "Fixed costs: +50% vs -30%",
            "worse": {"fixed_mult": 1.5},
            "better": {"fixed_mult": 0.7},
        },
        {
            "name": "Organiser adoption: 10% vs 40%",
            "worse": {"adoption_note": "Fewer organisers -> need more GMV per organiser"},
            "better": {"adoption_note": "More organisers -> lower break-even"},
        },
        {
            "name": "UPI MDR 0.4% on >Rs 2K orders (on vs off)",
            "worse": {"mdr_add": 0.15},
            "better": {"mdr_add": 0},
        },
        {
            "name": "Refund rate: 5% vs 0.5%",
            "worse": {"refund_rate": 5.0},
            "better": {"refund_rate": 0.5},
        },
    ]

    rows = []
    for t in tests:
        # Compute worse case
        w_price = t["worse"].get("price", base_price)
        w_org = t["worse"].get("organiser_fee_pct", PRICING["organiser_fee_pct"])
        w_buy = t["worse"].get("buyer_fee_pct", PRICING["buyer_fee_pct"])
        w_fixed = base_fixed * t["worse"].get("fixed_mult", 1.0)
        w_mdr = COSTS["blended_mdr_pct"] + t["worse"].get("mdr_add", 0)
        w_ref = t["worse"].get("refund_rate", COSTS["refund_rate_pct"])

        old_org = PRICING["organiser_fee_pct"]
        old_buy = PRICING["buyer_fee_pct"]
        old_mdr = COSTS["blended_mdr_pct"]
        old_ref = COSTS["refund_rate_pct"]
        PRICING["organiser_fee_pct"] = w_org
        PRICING["buyer_fee_pct"] = w_buy
        COSTS["blended_mdr_pct"] = w_mdr
        COSTS["refund_rate_pct"] = w_ref
        w_ue = unit_economics(w_price)
        w_be = (w_fixed + base_mkt) / (w_ue["contribution"] / w_price) / CR if w_ue["contribution"] > 0 else None
        PRICING["organiser_fee_pct"] = old_org
        PRICING["buyer_fee_pct"] = old_buy
        COSTS["blended_mdr_pct"] = old_mdr
        COSTS["refund_rate_pct"] = old_ref

        # Compute better case
        b_price = t["better"].get("price", base_price)
        b_org = t["better"].get("organiser_fee_pct", PRICING["organiser_fee_pct"])
        b_buy = t["better"].get("buyer_fee_pct", PRICING["buyer_fee_pct"])
        b_fixed = base_fixed * t["better"].get("fixed_mult", 1.0)
        b_mdr = COSTS["blended_mdr_pct"] + t["better"].get("mdr_add", 0)
        b_ref = t["better"].get("refund_rate", COSTS["refund_rate_pct"])

        PRICING["organiser_fee_pct"] = b_org
        PRICING["buyer_fee_pct"] = b_buy
        COSTS["blended_mdr_pct"] = b_mdr
        COSTS["refund_rate_pct"] = b_ref
        b_ue = unit_economics(b_price)
        b_be = (b_fixed + base_mkt) / (b_ue["contribution"] / b_price) / CR if b_ue["contribution"] > 0 else None
        PRICING["organiser_fee_pct"] = old_org
        PRICING["buyer_fee_pct"] = old_buy
        COSTS["blended_mdr_pct"] = old_mdr
        COSTS["refund_rate_pct"] = old_ref

        rows.append({
            "name": t["name"],
            "worse_be_cr": round(w_be, 2) if w_be else None,
            "better_be_cr": round(b_be, 2) if b_be else None,
        })

    rows.sort(key=lambda r: -abs((r["worse_be_cr"] or 99) - (r["better_be_cr"] or 0)))

    return {
        "base_price": base_price,
        "base_be_cr": round(base_be / CR, 2) if base_be else None,
        "rows": rows,
    }


# ---------------------------------------------------------------------------
# 7. PRICING COMPARISON
# ---------------------------------------------------------------------------

def pricing_comparison():
    """Compare COFEE's 6% with competitors on a Rs 1,000 ticket."""
    cofee = unit_economics(1000)
    return {
        "cofee_6pct": {
            "organiser_cost": cofee["organiser_cost_incl_gst"],
            "buyer_extra": round(cofee["buyer_fee"] * (1 + GST), 2),
            "total_platform_take": cofee["gross_rev"],
            "cofee_contribution": cofee["contribution"],
        },
        "competitors": [
            {"name": "BookMyShow / District", "organiser_cost_range": "Rs 94-142 (8-12% + GST)", "buyer_fee": "Variable convenience fee (undisclosed)", "total_take_est": "9-15%", "source": "PF-01, PF-02"},
            {"name": "KonfHub Lite (UPI only)", "organiser_cost": "Rs 29.50 (2.5% + GST)", "buyer_fee": "None", "total_take": "2.95%", "source": "PF-03"},
            {"name": "KonfHub Silver", "organiser_cost": "Rs 44.25 (3.75% + GST)", "buyer_fee": "None", "total_take": "4.43%", "source": "PF-04"},
            {"name": "TicketCookie (Kerala)", "organiser_cost": "Unknown", "buyer_fee": "Rs 30 (3%)", "total_take": "3%+ (organiser fee unknown)", "source": "PF-05"},
            {"name": "Tikkl India", "organiser_cost": "Rs 80 (8%) + Rs 23.60 PG (2%+GST)", "buyer_fee": "None", "total_take": "10.36%", "source": "PF-06"},
            {"name": "Cashfree pages (promo)", "organiser_cost": "Rs 0 (until Mar 2027, first Rs 20L)", "buyer_fee": "None", "total_take": "0%", "source": "PF-07"},
            {"name": "Razorpay pages", "organiser_cost": "Rs 23.60 (2% + GST)", "buyer_fee": "None", "total_take": "2.36%", "source": "PF-08"},
            {"name": "DIY: UPI + Google Form", "organiser_cost": "Rs 0", "buyer_fee": "None", "total_take": "0%", "source": "diy"},
        ],
        "cofee_positioning": "COFEE's 6% total (3+3) is below BMS/District (9-15%) and Tikkl (10.4%), roughly in line with KonfHub Silver (4.4%), and above payment-link alternatives (0-2.4%). The buyer-side 3% fee matches TicketCookie's rate.",
    }


# ---------------------------------------------------------------------------
# 8. WATERFALL for key price points
# ---------------------------------------------------------------------------

def waterfalls():
    return {
        "rs_500": unit_economics(500),
        "rs_1000": unit_economics(1000),
        "rs_2000": unit_economics(2000),
        "rs_5000": unit_economics(5000),
        "rs_10000": unit_economics(10000),
    }


# ---------------------------------------------------------------------------
# 9. RISK ASSESSMENT
# ---------------------------------------------------------------------------

RISKS = [
    {
        "id": "R1",
        "category": "Market accessibility",
        "risk": "Most of the market is controlled by established platforms (District/BMS) or is invisible (Instagram/UPI)",
        "likelihood": "High",
        "impact": "High",
        "mitigation": "Target independent/fragmented organisers, not platform-listed ones. Position as checkout tool, not marketplace.",
    },
    {
        "id": "R2",
        "category": "Distribution",
        "risk": "COFEE does not generate event discovery or audience traffic. Organisers must bring their own audience.",
        "likelihood": "Certain",
        "impact": "High",
        "mitigation": "Price for tools value (registration, payments, check-in), not distribution value. Compete with Razorpay pages, not District.",
    },
    {
        "id": "R3",
        "category": "Switching barriers",
        "risk": "Organisers on District/BMS get meaningful discovery traffic and may not switch",
        "likelihood": "High",
        "impact": "Medium",
        "mitigation": "Offer parallel use (list on BMS for discovery, use COFEE for own-channel sales). Do not require exclusive adoption.",
    },
    {
        "id": "R4",
        "category": "Pricing",
        "risk": "Combined 6% fee may face resistance from organisers used to 0% (UPI) or 2% (Razorpay pages)",
        "likelihood": "Medium",
        "impact": "High",
        "mitigation": "Demonstrate value vs DIY (QR tickets, scanning, dashboard, WhatsApp delivery). Offer introductory pricing.",
    },
    {
        "id": "R5",
        "category": "Pricing",
        "risk": "Buyer-side 3% fee reduces conversion, especially on sub-Rs 500 tickets",
        "likelihood": "Medium",
        "impact": "Medium",
        "mitigation": "A/B test buyer fee in pilot. Consider absorbing buyer fee for sub-Rs 500 events. Evidence: 2% base conversion loss (UE-03).",
    },
    {
        "id": "R6",
        "category": "Market quality",
        "risk": "Many identified events are seasonal, one-off, or too small to generate meaningful revenue per organiser",
        "likelihood": "High",
        "impact": "Medium",
        "mitigation": "Focus on recurring organisers (weekly/monthly classes). 10 high-frequency organisers matter more than 100 annual ones.",
    },
    {
        "id": "R7",
        "category": "Competition",
        "risk": "Cashfree offers 0% platform fee (until Mar 2027). Razorpay pages at 2% + GST. Free alternatives exist.",
        "likelihood": "Certain",
        "impact": "High",
        "mitigation": "Compete on features (ticketing, check-in, attendee management), not price. Payment processing alone is not defensible.",
    },
    {
        "id": "R8",
        "category": "Data reliability",
        "risk": "TAM estimates rely on off-platform multipliers (2-3x) that are assumed, not measured",
        "likelihood": "Certain",
        "impact": "Medium",
        "mitigation": "Label all multiplier-dependent numbers as estimates. Use SOM (bottom-up from organisers) not TAM for revenue planning.",
    },
]


# ---------------------------------------------------------------------------
# 10. MAIN: assemble and write
# ---------------------------------------------------------------------------

def main():
    markets = size_markets()
    scenarios = compute_som_scenarios(markets)
    sens = sensitivity(markets)
    pricing = pricing_comparison()
    wf = waterfalls()

    # Aggregate TAM/SAM totals
    tam_total = {"low": 0, "base": 0, "high": 0}
    sam_total = {"low": 0, "base": 0, "high": 0}
    for mkt in markets.values():
        for s in ["low", "base", "high"]:
            tam_total[s] += mkt["tam_total"][s]
            sam_total[s] += mkt["sam_total"][s]
    for s in ["low", "base", "high"]:
        tam_total[s] = round(tam_total[s], 1)
        sam_total[s] = round(sam_total[s], 1)

    # Category totals across cities
    cat_totals = {}
    for cat_key in CATEGORY_NAMES:
        ct = {"name": CATEGORY_NAMES[cat_key], "tam": {"low": 0, "base": 0, "high": 0}, "sam": {"low": 0, "base": 0, "high": 0}}
        for mkt in markets.values():
            if cat_key in mkt["categories"]:
                for s in ["low", "base", "high"]:
                    ct["tam"][s] += mkt["categories"][cat_key]["tam"][s]
                    ct["sam"][s] += mkt["categories"][cat_key]["sam"][s]
        for s in ["low", "base", "high"]:
            ct["tam"][s] = round(ct["tam"][s], 1)
            ct["sam"][s] = round(ct["sam"][s], 1)
        ct["tam_share_pct"] = round(ct["tam"]["base"] / tam_total["base"] * 100, 1) if tam_total["base"] else 0
        cat_totals[cat_key] = ct

    output = {
        "meta": {
            "title": "COFEE Skill Events: 5-City Market Model",
            "date": "2026-12-16",
            "scope": "Paid classes, workshops, masterclasses and skill-based experiences",
            "pricing": "3% organiser + 3% buyer = 6% total",
            "cities": ["Kochi", "Bengaluru", "Hyderabad", "Delhi NCR", "Mumbai"],
            "categories": CATEGORY_NAMES,
            "exclusions": "Concerts, comedy, DJ nights, college fests, NYE parties, food festivals — excluded from primary analysis",
        },
        "tam_sam": {
            "tam_total_cr": tam_total,
            "sam_total_cr": sam_total,
            "sam_filters": SAM_FILTERS,
            "category_totals": cat_totals,
            "cities": markets,
        },
        "som_scenarios": scenarios,
        "unit_economics": {
            "pricing": PRICING,
            "costs": COSTS,
            "waterfalls": wf,
        },
        "pricing_comparison": pricing,
        "fixed_costs": FIXED_COSTS_ANNUAL,
        "sensitivity": sens,
        "risks": RISKS,
    }

    os.makedirs(os.path.join(HERE, "data"), exist_ok=True)
    with open(os.path.join(HERE, "data", "model.json"), "w") as f:
        json.dump(output, f, indent=1, default=lambda o: round(o, 4) if isinstance(o, float) else o)
    print("Wrote data/model.json")

    # Print summary
    print(f"\nTAM (5 cities): Rs {tam_total['low']}-{tam_total['high']} cr, base Rs {tam_total['base']} cr")
    print(f"SAM (5 cities): Rs {sam_total['low']}-{sam_total['high']} cr, base Rs {sam_total['base']} cr")
    print(f"SAM/TAM ratio: {sam_total['base']/tam_total['base']*100:.1f}%")
    print()
    for sc_key, sc in scenarios.items():
        y3 = sc["years"][2]["totals"]
        print(f"{sc['label']:15s}  Y3 GMV Rs {y3['gmv_cr']:6.1f} cr  Revenue Rs {y3['gross_revenue_lakh']:7.1f}L  "
              f"Profit Rs {y3['operating_profit_lakh']:7.1f}L  Orgs {y3['organisers_active']:4d}  Cities {y3['active_cities']}")
    print()
    print(f"Unit economics @ Rs 1,000 ticket:")
    ue = wf["rs_1000"]
    print(f"  Gross rev: Rs {ue['gross_rev']:.2f}  Contribution: Rs {ue['contribution']:.2f}  ({ue['contribution_pct']:.1f}% of ticket)")
    print(f"  Buyer pays: Rs {ue['buyer_pays_total']:.2f}  Organiser cost: Rs {ue['organiser_cost_incl_gst']:.2f}")


if __name__ == "__main__":
    main()
