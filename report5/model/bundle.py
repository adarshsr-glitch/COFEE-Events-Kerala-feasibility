"""Builds ../data/bundle.json: model + organisers + evidence ledger (old report4 ledger + new CAT/FEE rows)."""
import json, csv, re, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, "..", "..")
N = os.path.join(R, "research_notes", "COFEE commercial feasibility")
M = json.load(open(os.path.join(H, "..", "data", "model.json")))
E = json.load(open(os.path.join(R, "report4", "data", "evidence.json")))
CLS = {"O": "Observed", "R": "Reported", "E": "Estimate", "A": "Assumption", "R/O": "Reported", "O→E": "Estimate", "R (internal)": "Reported", "O (internal)": "Observed", "R (snippet)": "Reported"}
url = lambda s: (re.search(r"https?://[^\s)\]|]+", s) or [None])[0] if s else None
new = []
# categories ledger
cat = open(os.path.join(N, "categories.md")).read().split("## Evidence ledger")[1].split("**Flags")[0]
for line in cat.splitlines():
    c = [x.strip() for x in line.strip().strip("|").split("|")]
    if len(c) == 5 and (c[0].startswith("CAT-") or c[0] == "SNAP"):
        new.append(dict(id=c[0] if c[0] != "SNAP" else "CAT-00", claim=c[1], value=c[2], unit="", period="2025-26",
            source_title=re.sub(r"https?://\S+", "", c[4]).strip() or (re.sub(r"^https?://(www\.)?","",url(c[4]) or "").split("/")[0] or "Listing snapshot, 11 Dec 2026"), url=url(c[4]),
            accessed="2026-12-14", grade=CLS.get(c[3], c[3]), method_or_limits="", workstream="Category volumes and prices"))
# fee/cost inputs table
FEEURL = {3:"https://help.konfhub.com/payments/india/tax-and-charges",5:"https://gstcouncil.gov.in/sites/default/files/2025-09/faq_0.pdf",
 6:"https://www.taxmann.com/post/blog/ecos-to-collect-0-5-tcs-on-net-value-of-taxable-supplies-made-through-it-by-other-suppliers-notification/",
 7:"https://blog.tdsman.com/2026/11/tds-on-e-commerce-transactions-section-3931-194o/",8:"https://newsroom.haas.berkeley.edu/research/buyer-beware-massive-experiment-shows-why-ticket-sellers-hit-you-with-hidden-fees-drip-pricing/",
 9:"https://www.afaqs.com/news/mktg/ccpa-fines-zepto-bookmyshow-indigo-and-six-others-over-dark-patterns-12235494",10:"https://www.cashfree.com/payment-gateway-charges/",
 11:"https://konfhub.com/pricing",13:"https://inc42.com/buzz/upi-mdr-rollout-may-be-deferred-to-january-2027-amid-pushback-by-retailers/",
 14:"https://www.cashfree.com/payment-gateway-charges/",15:"https://www.cashfree.com/payment-gateway-charges/",16:"https://razorpay.com/blog/refunds-and-mdr-in-payment-gateways/",
 17:"https://razorpay.com/docs/payments/disputes/chargeback-fees-and-penalties.md",19:"https://razorpay.com/docs/payments/disputes/chargeback-fees-and-penalties.md",
 21:"https://www.billboard.com/pro/have-ticket-prices-gotten-too-high-touring-experts-weigh-in/",22:"https://district.in/policies/events/booking-terms",
 23:"https://in.indeed.com/explorer/sales-jobs-kochi,-kl",24:"https://www.adgully.com/petpooja-continues-to-thrive-in-india-and-overseas-121677.html",
 27:"https://owlclaw.com/benchmarks/meta-ads-benchmarks-india",29:"https://www.superads.ai/facebook-ads-costs/cost-per-lead/india",
 31:"https://www.themediaant.com/digital/humans-of-kerala-social-media-platform-advertising",33:"https://caller.digital/blog/cost-per-resolved-contact-chat-vs-voice-ai-india-2026",
 34:"https://ambitionbox.com/profile/customer-support-salary/kochi-location",35:"https://www.apna.co/job/kochi/guest-relations-executive-944805655"}
rc = open(os.path.join(N, "revenue_costs.md")).read().split("## Inputs table")[1].split("**Net revenue")[0]
for line in rc.splitlines():
    c = [x.strip() for x in line.strip().strip("|").split("|")]
    if len(c) == 9 and c[0].isdigit():
        i = int(c[0])
        new.append(dict(id=f"FEE-{i:02d}", claim=re.sub(r"\*\*", "", c[1]), value=f"{c[2]} / {c[3]} / {c[4]}", unit=re.sub(r"\*\*", "", c[5]), period="2025-26",
            source_title=re.sub(r"\*\*", "", c[8]), url=FEEURL.get(i), accessed="2026-12-14", grade=c[6].split(" ")[0], method_or_limits="Low / base / high. Confidence: " + c[7], workstream="Fees, payments and costs"))
# organisers
O = list(csv.DictReader(open(os.path.join(N, "organisers.csv"))))
GRP = ['Comedy & stage']*7+['Workshops & classes','Comedy & stage']+['Music']*7+['DJ & nightlife']*2+['Music','Promoters']+['Promoters','Music','DJ & nightlife']+['Promoters']*5+['Venues & cafés']*2+['Workshops & classes']*9+['Cultural']*3+['Cultural','Venues & cafés','Summits & meetups']+['Running']*6+['Summits & meetups']*6+['Cultural','Cultural','College fests']
assert len(GRP)==60, len(GRP)
orgs = []
for i, o in enumerate(O, 1):
    oid = f"ORL-{i:02d}"
    u = [x.strip() for x in o["source_urls"].split(";") if x.strip().startswith("http")]
    new.append(dict(id=oid, claim=f"{o['name']}: {o['evidence_of_past_events']}", value=o["estimated_events_per_year"], unit="events/yr", period="2021-27",
        source_title=o["source_urls"][:300], url=u[0] if u else None, accessed=o["access_date"], grade="Observed" if o["confidence"] == "High" else "Reported",
        method_or_limits="Confidence: " + o["confidence"], workstream="Organiser database"))
    orgs.append(dict(id=oid, name=o["name"], seg=o["segment"], city=o["district_city"], events=o["estimated_events_per_year"], prices=o["observed_ticket_prices_and_tiers"],
        venue=o["typical_venue_and_capacity"], tix=o["tickets_per_event_evidence"], method=o["current_ticketing_method"], excl=o["signs_of_exclusive_relationship"],
        fit=o["cofee_fit"], grp=GRP[i-1], dist=re.split(r'[ /(,;]',o['district_city'])[0], conf=o["confidence"], past=o["evidence_of_past_events"]))
EXM = [
 dict(id="EXM-01", claim="Vineeth Sreenivasan 'Anuragathin Velayil', Forum Kochi, 27 Dec 2026, 6:30 PM: Silver standing Rs 499, Gold standing Rs 799, Fan Pit Rs 1,299, VIP Rs 1,999, Couple Fan Pit Rs 2,299, VIP Couple and VVIP Rs 3,499. Presented by TicketCookie.", value="Rs 499-3,499", unit="Rs/ticket", period="Dec 2026",
      source_title="Quickerala Events / TicketCookie event page", url="https://events.quickerala.com/event/anuragathin-velayil-by-vineeth-sreenivasan-5", accessed="2026-12-14", grade="Observed", method_or_limits="Tier prices as listed; venue capacity not published, so tickets sold is our estimate (1,500-3,000).", workstream="Worked examples"),
 dict(id="EXM-02", claim="Kochi Spice Coast Marathon (Soles of Cochin): organiser reported over 8,000 participants across formats (2024); 2026 recap lists 356 full and 1,912 half marathon finishers, plus 5K runners not counted.", value="2,300-8,000+", unit="runners", period="2024-26",
      source_title="Lokmat Times; Fat Marathoner 2026 results", url="https://www.lokmattimes.com/other-sports/keralas-benson-reena-win-kochi-spice-coast-marathon-titles", accessed="2026-12-14", grade="Reported", method_or_limits="Counts conflict; we use 3,000-8,000 paid entries.", workstream="Worked examples"),
 dict(id="EXM-03", claim="Kochi Spice Coast Marathon 2026 results: 356 full marathon and 1,912 half marathon finishers.", value="2,268", unit="finishers", period="Oct 2026",
      source_title="Fat Marathoner", url="https://fatmarathoner.com/kochi-spice-coast-marathon-2026-results/", accessed="2026-12-14", grade="Reported", method_or_limits="Finishers only; excludes 5K and non-finishers.", workstream="Worked examples"),
]
new += EXM
KOC = [
 ("KOC-01","Kochi2go monthly archive: 216 Kochi events listed for November 2026 (52 with a price, 33 free, 131 no price shown); 180 for October 2026 from 12 Oct. By type in November: workshops 31, business/tech talks 43, nightlife 34, music 23, comedy 9.","216","events listed, Nov 2026","Nov 2026","Kochi2go archive","https://kochi2go.in/archive/2026/11","Observed","Scraped aggregator started Oct 2026; recurring shows listed per date; about 1 in 10 listings duplicated."),
 ("KOC-02","BookMyShow 'events in Kochi' page, Internet Archive snapshots: Kochi-venue events shown at a time averaged about 10 (2024), 17 (2025) and 29 (Feb 2026).","10 / 17 / 29","Kochi events listed at a time","2024-26","Wayback Machine snapshots of in.bookmyshow.com/explore/events-kochi","https://web.archive.org/web/2026*/in.bookmyshow.com/explore/events-kochi","Observed","Page shows at most ~33 cards, so these are floors; no dates on cards."),
 ("KOC-03","AllEvents Kochi page snapshots: about 10 events within the next 30 days (2024, 2025); 23 on the first page of all events (June 2026).","10 / 10 / 23","events in next 30 days","2024-26","Wayback Machine snapshots of allevents.in/kochi","https://web.archive.org/web/2026*/allevents.in/kochi*","Observed","First page only; includes free events."),
 ("KOC-04","IndiaEve past events: 51 Kochi events in 2025 and 188 in 2026 to 15 Dec (164 of 188 with a ticket price). 2026 by type: comedy 29, concerts 22, fests and markets 19, mentalism 16, parties 15, conferences 11, runs 7, workshops 4.","51 / 188","Kochi events","2025-26","IndiaEve past events","https://indiaeve.com/search-past-events","Observed","Small Kochi platform; 2025 likely incomplete."),
 ("KOC-05","KeralaOrbit event sitemap: 72 events in the platform's history, all in 2026; 29-50 in Kochi.","29-50","Kochi events","2026","KeralaOrbit sitemap","https://keralaorbit.com/sitemap-events.xml","Observed","Mostly resells District and Insider listings."),
 ("KOC-06","SkillBoxes ticket sitemap: 66 ticket pages with a Kochi venue in the name (11 last updated 2024, 18 in 2025, 37 in 2026).","66","ticket pages","2024-26","SkillBoxes sitemap","https://www.skillboxes.com/media/sitemap/sitemap-ticket.xml","Observed","Undercount: many URLs do not name the city."),
 ("KOC-07","Spotlight Socials' own event counter: 50+ events (Jun 2024), 70+ (Dec 2024), 100+ (Feb 2025), 150+ (Apr 2025): about 80-100 paid comedy shows a year from one 75-seat room.","80-100","shows a year","2024-25","spotlightsocials.com, Wayback snapshots","https://web.archive.org/web/2025*/spotlightsocials.com","Reported","Counter on the organiser's own site."),
 ("KOC-08","BookMyShow year-end reports: 30,687 live events in 319 Indian cities in 2024; 34,000+ from January to November 2025. Kochi is named as a growing concert city; no Kochi count is published.","30,687 / 34,000+","live events, India","2024-25","Onmanorama; Business Today","https://www.onmanorama.com/entertainment/entertainment-news/2024/12/31/book-my-show-figures-reveal-live-entertainment-is-growing-in-india.html","Reported","National only."),
 ("KOC-09","Cochin Cultural Centre runs 5 ticketed Kathakali and Kalari shows daily (5:30 pm and 7 pm), ₹400-1,300.","5","ticketed shows a day","Dec 2026","District listing","https://www.district.in/events/upcoming-events-in-kochi","Observed","Tourist shows, mostly sold at the door or by hotels."),
 ("KOC-10","Kerala 2026 race calendar: 49 races across Kerala; 9 dated Kochi races plus 4 undated.","13","Kochi races","2026","Fat Marathoner","https://fatmarathoner.com/upcoming-marathons-kerala-2026/","Reported","Excludes very small community runs."),
]
for k in KOC:
    new.append(dict(id=k[0], claim=k[1], value=k[2], unit=k[3], period=k[4], source_title=k[5], url=k[6], accessed="2026-12-15", grade=k[7], method_or_limits=k[8], workstream="Kochi event counts"))
ids = {e["id"] for e in E}
assert not ids & {e["id"] for e in new}
json.dump(dict(model=M, orgs=orgs, ev=E + new), open(os.path.join(H, "..", "data", "bundle.json"), "w"), default=float)
print(len(new), "new evidence rows;", len(orgs), "organisers;", sum(1 for e in new if e["url"]), "with url")
