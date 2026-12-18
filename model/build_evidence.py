"""Parse every 'Evidence ledger' markdown table in the research notes into report/data/evidence.json, plus MOD assumptions."""
import json, os, re, glob
HERE = os.path.dirname(os.path.abspath(__file__))
NOTES = os.path.join(HERE, "..", "research_notes", "COFEE Events Kerala viability")
WS = {"SUP": "Kerala supply", "LRG": "Large-format events", "CMP": "BMS & District", "SEC": "Other platforms & tools",
      "PAY": "Payments, tax, regulation", "DEM": "Demand", "GTM": "Go-to-market", "OBS": "Live listings"}
rows = []
for f in sorted(glob.glob(os.path.join(NOTES, "*.md"))):
    for line in open(f, encoding="utf-8"):
        m = re.match(r"^\|\s*((SUP|LRG|CMP|SEC|PAY|DEM|GTM|OBS)-\d+)\s*\|", line)
        if not m: continue
        c = [x.strip() for x in line.strip().strip("|").split("|")]
        if len(c) < 10: continue
        c = c[:9] + [" | ".join(c[9:])]
        rows.append(dict(id=c[0], claim=c[1], value=c[2], unit=c[3], period=c[4], source_title=c[5], url=c[6],
                         accessed=c[7], grade=c[8][:1], method_or_limits=c[9], workstream=WS[m.group(2)]))
MOD = [
 ("MOD-01","Large concerts/festivals: 15/25/40 a year, 3,000/4,000/6,000 paid, Rs1,000/1,500/2,500","Anchored on CULTR, Alan Walker, Vedan Bekal, Hanan Shah examples (SUP-14/15)"),
 ("MOD-02","Mid-size concerts: 60/100/150 a year, 500/800/1,500 paid","Hall capacities 900-5,000 (SUP-58); frequent 'sold out' flags"),
 ("MOD-03","Comedy: 80/150/300 shows, 80/150/300 paid","Kochi comedy circuit plus touring acts; club capacity SUP-64"),
 ("MOD-04","DJ nights pre-sold as tickets: 10/20/30% of 1,770-3,540 nights","Many Kochi nights are door or table sales"),
 ("MOD-05","Theatre/performing arts: 50/100/200 events, 200/300/400 paid","ITFoK 17,000 tickets over 47 events"),
 ("MOD-06","Workshops/experiences: 600/1,200/2,500 a year, 15-25 paid","TVM listings dominated by paid workshops"),
 ("MOD-07","Conferences: 80/150/300 a year, 150-300 paid, Rs1,000-2,500","Kozhikode/Kochi listings; excludes Huddle Global"),
 ("MOD-08","NYE/seasonal: 30/60/100 events, 250-600 paid, Rs1,500-4,000","Allevents NYE listings; hotel packages"),
 ("MOD-09","Fairs/food/beach festivals: 10-40 a year, 5,000-20,000 paid, Rs75-150","Mavelicuz, Bekal Beach Fest"),
 ("MOD-10","College fests: 20-80 a year, 500-2,000 paid passes","Constrained by 2024 campus rules"),
 ("MOD-11","Smaller runs: 15-60 a year, 300-1,000 runners","Large marathons sit in anchors"),
 ("MOD-12","District split of non-anchor market (Kochi 50%, TVM 20%, Kozhikode 11%, rest 19%)","Allevents 58:27:15 and live listings rescaled for rest of Kerala"),
 ("MOD-13","Top-down: ticketing 20-30% of live-events revenue; Kerala 1.5-3% of India","Population 2.6%, MPCE 1.6x, no top-10 metro"),
 ("MOD-14","Obtainable event mix 76% small / 23% medium / 1% large","Large events mostly locked to incumbents"),
 ("MOD-15","Business lead Rs18 lakh/yr","Kochi senior hire benchmark (assumption)"),
 ("MOD-16","Engineering maintenance, tools, office: Rs3-12 lakh lines","Build is sunk; running costs only"),
 ("MOD-17","Organiser marketing budget Rs6-12 lakh/yr","Meet-ups, collateral, content"),
 ("MOD-18","Shared CoFee support/marketing time at 0.3-0.5 FTE","Add-on model"),
 ("MOD-19","Marketplace extras: content team, PM, Rs36 lakh brand budget","Needed for consumer discovery"),
 ("MOD-20","Retention 65%, 4 events per active organiser a year","No benchmark found (GTM-39)"),
 ("MOD-21","New-entrant share of SAM capped at 10/22/35% in years 1-3","Analyst assumption"),
 ("MOD-22","Pilot GTV target Rs1 cr in 6 months; budget = half-year lean cost + Rs3 lakh incentives","Derived from SOM Y1"),
 ("MOD-23","Onboarding incentive Rs1,000 per signed organiser (sales salaries in fixed cost)","Avoids double counting field-sales CAC"),
 ("MOD-24","Listings method: 30-60 day horizon, 40-60% of paid events on BMS/District, 180-350 paid per event, 1.2-1.5x price uplift","Snapshot 11 Dec 2026"),
 ("MOD-25","Venue method event-days and utilisation","Assumptions per venue"),
 ("MOD-26","Repricing keeps 90% of volume","To test in pilot"),
 ("MOD-27","White-label wins 40% of self-run anchor GTV at 2.5% + Rs3 lakh setup cost","Assumption"),
 ("MOD-28","Anchor contract: Rs5 cr GTV at 3%, Rs4/ticket gate cost, Rs8 lakh ops","Assumption"),
 ("MOD-29","Townscript/DIY capture: Rs1.5 cr GTV by year 3","Assumption"),
 ("MOD-30","Academy channel: CAC lens only, never demand","Guardrail"),
 ("MOD-31","South India expansion not sized","Out of scope"),
]
for i, claim, why in MOD:
    rows.append(dict(id=i, claim=claim, value="", unit="", period="2026", source_title="Model assumption", url="", accessed="2026-12-13",
                     grade="A", method_or_limits=why, workstream="Model"))
rows.append(dict(id="OBS-snapshot", claim="Unique paid Kerala listings on BookMyShow + District (BMS 151, District 25, 7 overlap)", value="169", unit="events",
                 period="11 Dec 2026", source_title="Live listing scan (1,406 rows incl. non-Kerala padding)", url="https://in.bookmyshow.com/explore/events-kochi", accessed="2026-12-11",
                 grade="V", method_or_limits="Dec peak; median entry price Rs899; quartiles Rs700/899/2,000", workstream="Live listings"))
seen, out = set(), []
for r in rows:
    if r["id"] in seen: continue
    seen.add(r["id"]); out.append(r)
json.dump(out, open(os.path.join(HERE, "..", "report", "data", "evidence.json"), "w"), ensure_ascii=False)
from collections import Counter
print(len(out), Counter(r["grade"] for r in out), Counter(r["workstream"] for r in out))
