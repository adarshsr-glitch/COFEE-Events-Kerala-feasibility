"""Writes the model spreadsheet from report5/data/bundle.json. Market and winnable sheets carry live formulas."""
import json, sys, openpyxl
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter as CL
R = sys.argv[1]; OUT = sys.argv[2]
B = json.load(open(f"{R}/report5/data/bundle.json")); M = B["model"]; L = 1e5
wb = openpyxl.Workbook(); H = Font(bold=True); HF = PatternFill("solid", fgColor="ECEEF1"); BF = PatternFill("solid", fgColor="E8F6F0")
def sheet(name, head, rows, widths=None):
    ws = wb.create_sheet(name); ws.append(head)
    for c in ws[1]: c.font = H; c.fill = HF; c.alignment = Alignment(wrap_text=True, vertical="top")
    for r in rows: ws.append(r)
    ws.freeze_panes = "B2"
    for i, w in enumerate(widths or [], 1): ws.column_dimensions[CL(i)].width = w
    return ws
G = json.load(open(f"{R}/report5/data/engine.json")); ORD = ["Conservative", "Base", "Aggressive"]; b = G["Base"]; ms = b["ms"]; P = b["P"]
def mo(x): return x if x and x <= 120 else "not within 10 years"
def pay(c): m = c["ms"]; return m["payback"] or (f"about {m['paybackEst']}" if m["paybackEst"] and m["paybackEst"] <= 120 else "not within 10 years")
ws = wb.active; ws.title = "Summary"; ws.append(["Item", "Conservative", "Base case", "Aggressive", "Note"])
for c in ws[1]: c.font = H; c.fill = HF
C3 = [G[n] for n in ORD]
rows = [("Small and mid-sized paid event ticket sales in Kerala, Rs cr a year", "", round(M["tam"]["base"]["gmv"] / 1e7, 2), "", "Market sheet"),
        ("Open to COFEE in the 3 launch cities, Rs cr a year", "", round(M["sam"]["base"]["gmv"] / 1e7, 2), "", "Not locked to a platform, sold online ahead"),
        ("Fees, organiser + buyer", *(f"{c['P']['org_fee']*100:g}% + {c['P']['buyer_fee']*100:g}%" for c in C3), "Fee tests sheet"),
        ("Salespeople, every year", *(c["P"]["reps1"] for c in C3), ""),
        ("Thiruvananthapuram and Kozhikode open in month", *(c["stages"]["three"] for c in C3), "When salespeople have signed Kochi's winnable organisers"),
        ("Other Kerala cities open in month", *(c["stages"]["cluster"] for c in C3), "When the 3 cities are signed"),
        ("Marketing a month, Rs", *(c["P"]["mkt_org"] + c["P"]["mkt_con"] for c in C3), "Provisional")]
for i in range(3):
    for f, l in (("active_end", "organisers selling through COFEE at year end"), ("events", "events"), ("tickets", "tickets"), ("gmv", "ticket sales (GMV), Rs"), ("rev", "platform revenue, Rs"), ("ptc", "payment and per-ticket costs, Rs"), ("contrib", "COFEE keeps (contribution), Rs"), ("opex", "COFEE spends (operating costs), Rs"), ("op", "profit or loss, Rs")):
        rows.append((f"Year {i+1}: {l}", *(round(c["years"][i][f], 1) for c in C3), ""))
rows += [("Most money needed, Rs", *(round(c["ms"]["need"]) for c in C3), "Deepest cumulative loss"), ("A month's fees cover a month's costs, month", *(mo(c["ms"]["opBE"]) for c in C3), "Average month of the year"),
         ("Money put in earned back, month", *(pay(c) for c in C3), "")]
for r in rows: ws.append(list(r))
ws.column_dimensions["A"].width = 62
for col in "BCD": ws.column_dimensions[col].width = 20
ws.column_dimensions["E"].width = 44
# market with formulas
ws = sheet("Market", ["Category", "Events a year", "Tickets per event", "Average price Rs", "Ticket sales Rs", "Not tied to a platform", "Sold online ahead", "In the 3 cities", "Open to COFEE Rs", "Events per organiser a year", "Organisers in open market", "Evidence IDs"], [], [36, 12, 12, 12, 16, 12, 12, 12, 16, 12, 14, 40])
for i, c in enumerate(M["cats"], 2):
    x = c["base"]
    ws.append([c["n"], x["events"], x["tix"], x["price"], f"=B{i}*C{i}*D{i}", 1 - c["locked"], c["adv"], c["reach"], f"=E{i}*F{i}*G{i}*H{i}", c["epo"], f"=B{i}/J{i}*F{i}*H{i}", c["ids"]])
n = len(M["cats"]) + 1
ws.append(["All categories", f"=SUM(B2:B{n})", "", "", f"=SUM(E2:E{n})", "", "", "", f"=SUM(I2:I{n})", "", f"=SUM(K2:K{n})", ""])
for r in ws.iter_rows(min_row=2, min_col=5, max_col=9):
    for c in r:
        if c.column in (5, 9): c.number_format = "#,##0"
        if c.column in (6, 7, 8): c.number_format = "0%"
ws = sheet("Market low-high", ["Category", "Case", "Events a year", "Tickets per event", "Average price Rs", "Ticket sales Rs cr", "Open to COFEE Rs cr"],
          [[c["n"], s, c[s]["events"], c[s]["tix"], c[s]["price"], round(c[s]["gmv"] / 1e7, 3), round(c[s]["sam_gmv"] / 1e7, 3)] for c in M["cats"] for s in ("low", "base", "high")], [36, 8, 12, 12, 12, 14, 14])
sheet("Excluded", ["Left out before counting", "Rs cr a year", "Why", "Evidence IDs"], [list(x) for x in M["excluded"]], [60, 16, 60, 24])
# winnable with formulas
ws = sheet("Where we win", ["Category", "Group", "Organisers in open market", "Named organisers researched", "Chance we win one (avg fit)", "Organisers COFEE can win (expected)"], [], [36, 22, 14, 14, 14, 16])
for i, c in enumerate(M["cats"], 2):
    ws.append([c["n"], c["tier"], round(c["base"]["sam_orgs"], 2), c["named"], round(c["win"], 4), f"=C{i}*E{i}"])
    ws.cell(i, 5).number_format = "0%"; ws.cell(i, 6).number_format = "0.0"
ws.append(["All", "", f"=SUM(C2:C{n})", f"=SUM(D2:D{n})", f"=F{n+1}/C{n+1}", f"=SUM(F2:F{n})"]); ws.cell(n + 1, 5).number_format = "0%"
ws.append([]); ws.append(["Fit grade read as chance of winning: " + ", ".join(f"{k} {int(v*100)}%" for k, v in M["fitp"].items())])
PK = [("growth", "Market growth a year"), ("pool_mult", "Organisers COFEE can win (x research)"), ("win_gain", "Extra organisers won per year after year 1"), ("sign_rate", "New organisers per salesperson a month, year 1"), ("sign_gain", "Added per year after"),
      ("activation", "Onboarded who run a first event"), ("churn", "Active organisers who stop a month"), ("epo_mult", "Events per organiser (x research)"), ("tpe_mult", "Tickets per event (x research)"), ("price_mult", "Ticket prices (x research)"),
      ("org_fee", "Organiser fee"), ("buyer_fee", "Buyer fee"), ("big_disc", "Discount to large organisers"), ("reps1", "Salespeople year 1"), ("reps2", "Salespeople year 2"), ("reps3", "Salespeople year 3"),
      ("salary", "Salary Rs a month"), ("statutory", "PF and ESI Rs a month"), ("travel", "Travel and phone Rs a month"), ("travel_x", "Extra travel from month 13 Rs"), ("incentive", "Sales incentive Rs"), ("launch", "Launch support Rs"),
      ("referral", "Referral reward Rs"), ("ref_share", "Share of new organisers referred"), ("support", "Support Rs a month"), ("admin", "Accounting and tax filings Rs a month"), ("mkt_org", "Marketing to organisers Rs a month"),
      ("mkt_con", "Promotion to buyers Rs a month"), ("setup", "One-off setup Rs"), ("eng", "Engineering Rs a month"), ("kochi_share", "Kochi share of 3-city organisers (year 1)"), ("big_y1", "Share of large-event organisers reachable in year 1"),
      ("cluster_cover", "Share of other-Kerala organisers reachable from month 25"), ("new_level", "Events by new organisers, first 3 months"), ("tix_level", "Tickets by new organisers, first 6 months"), ("approach_conv", "Approached who are onboarded"), ("capital", "Capital committed Rs")]
sheet("Scenarios", ["Input", *ORD], [[l, *(G[n]["P"].get(k) for n in ORD)] for k, l in PK] + [[]] + [[f"Year {i+1}: {l}", *(round(G[n]["years"][i][f]) for n in ORD)] for i in range(3) for f, l in (("active_end", "active organisers at year end"), ("events", "events"), ("tickets", "tickets"), ("gmv", "ticket sales Rs"), ("rev", "platform revenue Rs"), ("contrib", "contribution Rs"), ("opex", "operating costs Rs"), ("op", "operating profit Rs"))]
      + [["Capital needed Rs", *(round(G[n]["ms"]["need"]) for n in ORD)], ["Monthly break-even month", *(mo(G[n]["ms"]["opBE"]) for n in ORD)], ["Capital recovered month", *(pay(G[n]) for n in ORD)]], [52, 16, 16, 16])
sheet("Fee tests", ["Organiser fee", "Buyer fee", "Combined", "Kept per ticket Rs", "Active organisers year 3", "Tickets 3 years", "Platform revenue 3 years Rs", "Operating profit 3 years Rs", "Capital needed Rs", "Break-even month", "Capital recovered month"],
      [[g["o"], g["b"], round(g["o"] + g["b"], 3), round(g["cpt"], 2), round(g["active3"], 1), round(g["t3"]), round(g["rv3"]), round(g["cum3"]), round(g["need"]), mo(g["opBE"]), g["pay"]] for g in sorted(G["grid"], key=lambda g: -g["cum3"])], [12] * 11)
ws = sheet("By event type", ["Case", "Year", "Event type", "Active organisers at year end", "Events", "Tickets", "Tickets per event", "Average price Rs", "GMV Rs", "Organiser fee Rs", "Buyer fee Rs", "Platform revenue Rs", "Payment costs Rs"], [], [12, 6, 36] + [14] * 10)
for n in ["Base"]:
    for i, y in enumerate(G[n]["years"][:3]):
        for c in y["cat"]:
            ws.append([n, i + 1, c["n"], round(c["active_end"], 2), round(c["events"], 1), round(c["tickets"]), round(c["tickets"] / c["events"], 1) if c["events"] else 0, round(c["gmv"] / c["tickets"]) if c["tickets"] else 0, round(c["gmv"]), round(c["org_rev"]), round(c["buy_rev"]), round(c["rev"]), round(c["ptc"])])
YF = [("pool_end", "Organisers COFEE can win (cities open)"), ("approached", "Approached"), ("onb", "Onboarded"), ("activated", "Ran a first event"), ("active_start", "Active at start"), ("retained", "Of whom still active at year end"), ("churned", "Became inactive"), ("active_end", "Active at year end"),
      ("evNew", "Events by new organisers"), ("evOld", "Events by established organisers"), ("events", "Events"), ("tickets", "Tickets"), ("tpe", "Tickets per event"), ("price", "Average ticket price Rs"), ("gmv", "Ticket sales Rs"),
      ("org_rev", "Organiser-side revenue Rs"), ("buy_rev", "Buyer-side revenue Rs"), ("rev", "Platform revenue Rs"), ("gst", "GST on fees Rs (pass-through)"), ("ptc", "Payment and per-ticket costs Rs"), ("contrib", "Contribution Rs"),
      ("salary", "Sales salaries Rs"), ("statutory", "PF and ESI Rs"), ("travel", "Travel and phone Rs"), ("inc", "Sales incentives Rs"), ("launch", "Launch support Rs"), ("ref", "Referral rewards Rs"), ("sup", "Support Rs"), ("admin", "Accounting and tax Rs"),
      ("mkt_org", "Marketing to organisers Rs"), ("mkt_con", "Promotion to buyers Rs"), ("eng", "Engineering Rs"), ("setup", "One-off setup Rs"), ("opex", "Operating costs Rs"), ("op", "Operating profit Rs"), ("cum_end", "Cumulative operating profit Rs")]
sheet("Years", ["Case", "Year", *(l for _, l in YF)], [[n, i + 1, *(round(yy[f], 1) for f, _ in YF)] for n in ORD for i, yy in enumerate(G[n]["years"])], [14, 6] + [13] * len(YF))
MF = [("reps", "Salespeople"), ("onb", "Onboarded"), ("activated", "Ran a first event"), ("active", "Active organisers"), ("events", "Events"), ("tickets", "Tickets"), ("gmv", "Ticket sales Rs"), ("org_rev", "Organiser-side revenue Rs"), ("buy_rev", "Buyer-side revenue Rs"), ("rev", "Platform revenue Rs"),
      ("ptc", "Payment and per-ticket costs Rs"), ("contrib", "Contribution Rs"), ("salary", "Sales salaries Rs"), ("statutory", "PF and ESI Rs"), ("travel", "Travel and phone Rs"), ("inc", "Sales incentives Rs"), ("launch", "Launch support Rs"), ("ref", "Referral rewards Rs"),
      ("sup", "Support Rs"), ("admin", "Accounting and tax Rs"), ("mkt_org", "Marketing to organisers Rs"), ("mkt_con", "Promotion to buyers Rs"), ("eng", "Engineering Rs"), ("setup", "One-off setup Rs")]
n = len(MF); cc = [i for i, (f, _) in enumerate(MF) if f == "salary"][0] + 2  # first cost column
ws = sheet("Monthly (base case)", ["Month", *(l for _, l in MF), "Operating costs Rs", "Operating profit Rs", "Cumulative operating profit Rs", "Cash position Rs"], [], [8] + [12] * (n + 4))
for i, m in enumerate(b["months"], 2):
    ws.append([m["m"], *(round(m[f], 2) for f, _ in MF), f"=SUM({CL(cc)}{i}:{CL(1 + n)}{i})", f"={CL(cc - 1)}{i}-{CL(2 + n)}{i}", f"={CL(3 + n)}{i}" if i == 2 else f"={CL(4 + n)}{i-1}+{CL(3 + n)}{i}", f"={ms['capital']}+{CL(4 + n)}{i}"])
sheet("Cohorts (base case)", ["First event in quarter", "Organisers", "Still active end Y1", "End Y2", "End Y3", "Tickets Y1", "Tickets Y2", "Tickets Y3"],
      [[f"Y{(c['q'] - 1) // 4 + 1} Q{(c['q'] - 1) % 4 + 1}", round(c["act"], 2), *(round(v, 2) for v in c["alive"]), *(round(v) for v in c["tk"])] for c in b["cohorts"]], [22] + [14] * 7)
sheet("Organisers", ["ID", "Name", "Segment", "City", "Events/yr", "Prices", "Ticketing today", "Exclusive signs", "COFEE fit", "Confidence"],
      [[o["id"], o["name"], o["seg"], o["city"], o["events"], o["prices"], o["method"], o["excl"], o["fit"], o["conf"]] for o in B["orgs"]], [8, 30, 20, 18, 16, 30, 36, 30, 40, 10])
GR = {"V": "Observed", "E": "Estimate", "A": "Assumption"}
sheet("Evidence", ["ID", "Claim", "Value", "Unit", "Type", "Source", "URL", "Accessed", "Method / limits"],
      [[e["id"], str(e["claim"]), str(e.get("value") or ""), e.get("unit") or "", GR.get(e["grade"], e["grade"]), str(e.get("source_title") or ""), e.get("url") or "", e.get("accessed") or "", str(e.get("method_or_limits") or "")] for e in B["ev"]], [10, 70, 20, 10, 12, 40, 40, 12, 40])
wb.save(OUT); print("saved", OUT, [w.title for w in wb])
