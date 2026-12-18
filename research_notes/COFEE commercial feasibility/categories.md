# Kerala small and mid-sized paid event categories: volume and economics for the COFEE Events bottom-up TAM/SAM/SOM (as of 14 Dec 2026)

Scope: paid, ticketed events below anchor scale in Kerala, starting with Kochi. Anchors (Kerala Blasters/ISL, SLK, KCA cricket, Nehru Trophy, IFFK, Biennale, Huddle Global, the 4 big marathons) are excluded from the counts. They appear only under "locked inventory".

**Classification tags:** **O** = Observed (read directly from a listing or snapshot row). **R** = Reported (press or organiser statement). **E** = Estimate (derived; method shown). **A** = Assumption (judgement; no direct source).

**Access dates:** web sources were accessed 14 Dec 2026 unless stated otherwise. Snapshot rows (SNAP) were captured 11 Dec 2026 from `research_notes/COFEE Events Kerala viability/events_snapshot.csv` and analysed 14 Dec 2026.

**Snapshot method (SNAP):**
- Kept the 532 Kerala rows (district not containing "NON-KERALA").
- De-duplicated on title + date + venue, leaving 334 unique listings. The snapshot repeated the same BMS rows up to 5×.
- Hand-mapped each priced row to the 9 categories below. Attractions (Wonderla day tickets, water parks, tours, brunches) were excluded.
- Prices are the **entry ("from") price** the platform shows, not the average paid.

---

## Q0. Summary table: model inputs by category (Kerala, addressable = paid, sold in advance, below anchor scale)

### Takeaway
Overall, the evidence supports the model's GTV for mid-size concerts, conferences and NYE. It argues for cutting club nights (about -55%), stand-up comedy (about -35%) and college fests (about -50%), and for raising smaller runs (about 2×). It also shows two gaps in the model: the Fort Kochi daily tourist-show segment is missing, and the paid workshop market has fewer people per session than assumed and is held by about 4 organisers.

| Category | Kerala addressable events/yr L / B / H | Tickets per event L / B / H | Avg ticket price ₹ L / B / H | Share locked to incumbents (of category spend) | Key evidence | Confidence |
|---|---|---|---|---|---|---|
| Stand-up comedy | 120 / 220 / 350 (E) | 40 / 70 / 150 (E) | 450 / 550 / 700 (O→E) | 25–40% (touring acts via BMS/District national promoters) (E) | CAT-01–06, SNAP | Medium on price; low on count and pax |
| Indie / mid-size Malayalam concerts (500–2,500) | 70 / 110 / 170 (E) | 400 / 800 / 1,500 (E) | 600 / 850 / 1,100 (O→E) | 30–50% (TicketCookie/Quickerala own-presented shows, BMS Radio Mango series, District national tours) (E) | CAT-07–12, SNAP | Medium on price; low on count |
| DJ & nightlife (pre-sold tickets only) | 80 / 200 / 450 (E) | 80 / 150 / 300 (A) | 500 / 800 / 1,200 (O→E) | 10–20% (Sunburn-branded nights on BMS/Quickerala) (E) | CAT-13–17, SNAP | Low |
| College fests (paid passes, post-2024 rules) | 25 / 50 / 100 (E/A) | 300 / 600 / 1,500 (E/A) | 100 / 200 / 400 (O→A) | 10–20% (MakeMyPass and other college specialists) (E) | CAT-18–22 | Low |
| Workshops & paid classes (sessions) | 1,000 / 2,000 / 4,000 sessions (E) | 8 / 12 / 20 (A) | 700 / 850 / 1,100 (O) | 20–35% (BMS-dependent cafe organisers; not contractual) (E) | CAT-23–25, SNAP | Medium on price; low on sessions |
| Fitness & smaller paid runs | 30 / 45 / 70 (O→E) | 300 / 600 / 1,200 (A) | 500 / 700 / 1,000 (O) | 15–25% (media-owned runs ticketed by Quickerala; own portals) (E) | CAT-26–31 | Medium on count and price; low on pax |
| Cultural & community: (a) performing arts, theatre, classical, touring magic | 80 / 150 / 250 (E) | 150 / 250 / 400 (A) | 400 / 600 / 900 (O→E) | 40–60% incl. ITFoK (Ticmint), Candlelight (Fever), Comic Con (District exclusive) (E) | CAT-32–37, SNAP | Low |
| Cultural & community: (b) Fort Kochi daily tourist shows (Kathakali/Kalari/Theyyam) | 800 / 1,200 / 1,800 show-dates (E) | 15 / 25 / 40 (A) | 500 / 650 / 900 (O) | ~0% locked; already on both BMS and District (E) | CAT-38, SNAP | Medium on price; low on pax |
| Cultural & community: (c) food fests, flea markets, carnivals (ticketed) | 15 / 30 / 50 (E) | 1,000 / 3,000 / 8,000 (A) | 100 / 150 / 250 (O→E) | 30–50% (Manorama-owned fairs on Quickerala; government fests self-run) (E) | CAT-39–42 | Low |
| Conferences, summits, meetups (paid) | 60 / 120 / 250 (E) | 100 / 200 / 400 (A) | 1,000 / 2,000 / 3,500 (O→E) (+18% GST shown separately) | 30–50% (media-house summits on own platforms, KSUM portal, association sites) (E) | CAT-43–48, SNAP | Medium on price; low on count |
| New Year & seasonal parties | 35 / 60 / 100 (O→E) | 250 / 400 / 600 (A) | 1,200 / 2,000 / 3,000 per ticket, ticket-weighted (O→E) | 30–40% (Sunburn/BMS, Wonderla, Manorama TicketCookie events) (E) | CAT-49–54, SNAP | Medium on price and count; low on pax |

**Base-case GTV implied (events × tickets × price, E):**

| Category | This note, base | model.py, base | Change |
|---|---|---|---|
| Comedy | ₹0.85 cr | ₹1.35 cr | −37% |
| Mid concerts | ₹7.5 cr | ₹6.4 cr | +17% |
| Club | ₹2.4 cr | ₹5.6 cr | −57% |
| College | ₹0.6 cr | ₹1.2 cr | −50% |
| Workshops | ₹2.0 cr | ₹1.9 cr | ~0% |
| Runs | ₹1.9 cr | ₹0.9 cr | +110% |
| Performing arts | ₹2.25 cr | ₹1.35 cr ("theatre") | +67% |
| Tourist shows | ₹1.95 cr | not in model | new |
| Fairs | ₹1.35 cr | ₹2.5 cr | −46% |
| Conferences | ₹4.8 cr | ₹4.5 cr | +7% |
| NYE | ₹4.8 cr | ₹6.0 cr | −20% |

Net base: roughly ₹30 cr here vs ₹31.6 cr for the same categories in model.py. The total barely moves, but the mix shifts away from club nights and comedy toward runs, tourist shows and performing arts.

### Cited Findings
**Snapshot statistics (SNAP, O, captured 11 Dec 2026). Entry prices, Kerala, de-duplicated, priced rows only:**

| Category (hand-mapped) | n | Min | P25 | Median | Mean | P75 | Max | Platforms |
|---|---|---|---|---|---|---|---|---|
| Stand-up comedy (incl. improv, open mic) | 14 | 200 | 399 | 499 | 499 | 499 | 999 | BMS 14/14 |
| Mid-size music (excl. Shreya Ghoshal) | 8 | 300 | 574 | 899 | 824 | 999 | 1,199 (VANDORA tier max ₹4,999) | BMS 8/8 |
| DJ / nightlife / dance socials | 3 | 499 | – | 799 | 766 | – | 999 | BMS 3/3 |
| NYE & seasonal (excl. ₹72,100 retreat and ₹33,000 trip) | 21 | 499 | 1,200 | 1,999 | 3,215 | 4,373 | 14,159 | BMS 14, District 6, AllEvents 1 |
| Workshops & classes | 87 | 499 | 799 | 799 | 931 | 999 | 1,999 | BMS 87/87 |
| Runs & fitness (excl. Kochi Marathon) | 4 | 149 | 212 | 524 | 506 | 782 | 826 | BMS 2, District 2 |
| Cultural (tourist shows, ballet, circus, Comic Con) | 20 | 300 | 500 | 600 | 672 | 862 | 1,300 | BMS 13, District 6, AllEvents 1 |
| Touring mentalist ("The Secret Letter", 8 Kerala dates) | 8 | 2,000 | 2,000 | 2,000 | 2,062 | 2,000 | 2,500 | BMS 8/8 |
| Conferences / talks / awards | 7 | 250 | 250 | 2,000 | 1,486 | 2,400 | 2,500 | BMS 3, AllEvents native 4 |

- **Snapshot coverage (O):** 532 Kerala rows become 334 unique listings after de-duplication. 195 carry a price above ₹0. Of the priced listings, 155 of 195 (79%) are in Ernakulam, but 67 of those are workshops at one cafe. TVM has 13, Kozhikode 10, Thrissur 5 and every other district ≤3 — SNAP.
- **Comparison with the earlier Kochi-only count (R, internal):** the 13 Dec Kochi set of 76 listings had a median entry of ₹887 and a "median show ~55 tickets" (A). Its comedy median was ₹499 (n=11) and workshops ₹949 (n=28) — `/Users/adarsh/Downloads/research-findings (1).md` §4B–4C. This note's Kerala-wide snapshot matches on comedy (₹499). It is lower on workshops (median ₹799 at n=87) because the full Loa Cafe menu is included.

### Inferences
- The aggregator-to-paid adjustment matters most for AllEvents. Of 150 unique AllEvents Kerala rows, 122 (81%) had **no ticket link** and only 11 (7%) had a price above ₹0 — SNAP. Many are not events at all (e.g. rows titled "Happy", "sh", "K", a Bengali Eid post, a medical aid appeal). **Adjustment used throughout:** AllEvents rows count toward paid volume only when they carry a ticket link or a price, so about **7–25% of raw AllEvents counts** (E). BMS and District rows are treated as paid. They are then reduced for listing ≠ event (see workshops and tourist shows: one "onwards" listing = many session-dates) and for cross-platform duplicates (e.g. the Cochin Cultural Centre shows are on both BMS and District at identical prices).
- The snapshot is a December forward view (window ~11 Dec–Apr). It over-weights NYE and under-weights the Onam peak (Aug–Sep). The supply note's month weights (Dec 18%, Jan 11%, Feb 10%, Mar 6%, Apr 8%, May 8%, Jun 4%, Jul 4%, Aug 8%, Sep 8%, Oct 6%, Nov 9%; A) were used to annualise where needed — `kerala_supply_by_district.md` Q6.

### Gaps
- No platform publishes tickets sold per event for any Kerala category. Every "tickets per event" figure is an assumption bounded by venue capacity, which is **not** taken as sales.
- No BookMyShow or District convenience fee was observed at checkout for a Kerala event in this pass (see Q10).

---

## Q1. Stand-up comedy

### Takeaway
Kerala comedy is a **Kochi, one-venue circuit plus touring acts**. Spotlight Socials (~60–80 seats, unverified) hosts most shows, and BMS lists all 14 priced Kerala comedy shows in the snapshot. Entry prices sit at ₹399–499 (median ₹499). The model's **150 tickets per show is about 2× too high** for the typical show. Event count may be higher than modelled once weekly open mics are included, but those are ₹200–300 shows with small rooms.

### Cited Findings
- **Listings and prices (O):** 14 priced comedy listings in Kerala (11 Ernakulam, 3 TVM): Kanan Gill at JT Performing Arts Centre ₹799; Tissue Paper ₹999 Kochi / ₹499 TVM; Gautham Govindan, Sahil Shah, Rupali Tyagi and Vishnu Pai ₹499; Navin Kumar ₹399 (Kochi and TVM); "Kochi Open Mics" ₹300; "UNTESTED" ₹200 (recurring, "onwards"); Kana Kona Malayalam panel show TVM ₹499 — SNAP (BMS rows, captured 11 Dec 2026).
- **Concentration (R, internal):** 9 of 11 Kochi comedy shows were at Spotlight Socials — `research-findings (1).md` §4B.
- **Venue (R, unverified aggregator):** Spotlight Socials is on the 2nd floor of Chakos Tower near Padma Junction, Kochi. It hosts regular stand-up, open mics and improv, often on weekends. Seating is "usually ~60–80" and some open mics are ticketed at about ₹250 — search summary of venue listings ([keralaevents.in](https://keralaevents.in/?p=2478); [premiertickets.co listing (did not render on fetch)](https://www.premiertickets.co/?p=30374)).
- **Kochi Comedy Festival 2026 (R):** a "month-long lineup". Opening night was 19 Apr 2026 at KINFRA International Exhibition cum Convention Centre, Kakkanad, "approx ₹700 onwards", free seating; later shows were at Spotlight Socials. No show count or sold-out status was given — [indiaeve](https://www.indiaeve.com/event/kochi-comedy-festival-opening-night-show).
- **PVR INOX × Comedy Lounge "Comedy Fest" (R, 10 Jun 2025):** three weekend shows in cinema auditoriums: PVR Lulu Kochi (14 and 28 Jun) and INOX Sobha City Thrissur (21 Jun). No prices or attendance — [indiantelevision](https://indiantelevision.com/mam/screen-time-turns-scream-time-as-pvr-inox-rolls-out-kerala-comedy-fest-250610/).
- **Comedy Lounge (R, 2023):** runs weekly "Confidential Open Mics" every Thursday (online) and has played "most major locations" in Ernakulam. One private show was ₹2,500/ticket — [The South First, 29 Jun 2023](https://thesouthfirst.com/kerala/confidential-open-mics-and-tonnes-of-laughter-how-a-comedy-collective-is-promoting-standups-in-kerala/).
- **Other venues and acts (R, internal):** Commons (Panampilly Nagar), Rajagiri Auditorium (Vir Das ₹799+), The Avenue Center Hotel (LOLStars, Kanan Gill, marked sold out on Insider, year not shown) — `kerala_supply_by_district.md` Q1; [Insider LOLStars](https://insider.in/lolstars-001/event) (502 on fetch 14 Dec; sold-out status from search snippet). Mahadevan Live ran at Commons, Kochi, 20 Sep–25 Oct 2026, as a multi-date run on District — [District](https://www.district.in/events/mahahadevan-live-sep20-2026-buy-tickets).
- **Earlier context (R):** a 2018 piece said the scene was "restricted to Kochi alone", and a 2023 interview said stand-up was "still finding its momentum" — [Onmanorama 2018](https://www.onmanorama.com/entertainment/entertainment-news/2018/06/11/stand-up-comedy-growth-kerala.html); [Onmanorama 2023](https://www.onmanorama.com/entertainment/interviews/2023/12/21/malayalam-standup-comedy-special-truly-malayali-sabareesh-interview.html).
- **Capacity reference (R):** JT Performing Arts Centre has 600 seats — `research-findings (1).md` ref [64].

### Inferences
- **Events/yr (E):**
  - Spotlight Socials runs ~2–4 ticketed shows a week (open mics, solo specials, improv) → 100–200 dates/yr (A, from the 9 Kochi listings in a ~11-week forward window plus recurring "onwards" listings).
  - Other Kochi rooms and touring acts add 15–40 dates. TVM adds 10–50 (3 in window). Thrissur and Kozhikode add 5–30.
  - **Kerala total: 120 / 220 / 350.** Kochi is about 75–80%.
  - Unique organisers ≈ 8–15 (Comedy Lounge, Spotlight's in-house brand, touring promoters, a few TVM collectives) (E).
- **Tickets per event (E):**
  - Club rooms: 40–70 (60–80 seats; sell-through unknown).
  - Open mics: 20–40.
  - Touring auditorium shows: 300–550 at JT PAC/Rajagiri, but only ~10–15% of dates.
  - Ticket-weighted base ≈ 70, low 40, high 150.
  - The **model's 80/150/300 overstates the base by ~2×.**
- **Price:** the observed entry median is ₹499. Touring acts sell ₹799–999 entry with higher tiers. Ticket-weighted **₹450 / 550 / 700**. The model's ₹600 base is about 10% high.
- **Paid vs free:** nearly all listed Kochi comedy is paid. Some online and in-house open mics are free (A).
- **Seasonality:** comedy is less December-skewed. There are festival spikes in Apr–May (Comedy Festival) and June (PVR fest) (R/E).
- **Locked inventory (E):**
  - There is no exclusive contract evidence, but BMS holds 14/14 listings, so the local circuit is "established on BMS", not contractually locked.
  - National touring acts come via their promoters' national ticketing deals (BMS/District). They are ~10–15% of dates but ~25–40% of comedy GTV because of bigger rooms and prices.

### Gaps
- No published tickets sold or attendance for any Kerala comedy show.
- No official Spotlight Socials capacity.
- An "over 500 shows" claim for Kochi Open Mics appeared only in a search summary and was **not** found in the cited article, so it is excluded.

---

## Q2. Independent music, bands and mid-size Malayalam concerts (500–2,500 seats)

### Takeaway
This is the largest small/mid category by GTV and **the model's assumptions hold** (₹6.4 cr base vs ₹7.5 cr here). The scene runs on mall stages (Lulu, Forum, HiLITE), auditoriums (Tagore 905 seats) and grounds. Entry prices are ₹299–999. The main finding is **how many tiers there are**: 6–7 tiers (Silver → VVIP/couple fan pit) on Malayalam singer shows. The Manorama group (TicketCookie/Quickerala) now **presents and tickets its own concerts**, so part of this segment is locked to a regional incumbent, not just BMS/District.

### Cited Findings
- **Listings (O):**
  - Kochi: Radio Mango Spotlight series at Forum Mall Kochi (Benny Dayal ₹799, 12 Dec; Peter Cat Recording Co. ₹999, 16 Jan); VANDORA Winter Swag, HMT School Ground, ₹999–4,999; Land of Amboo (music festival), Chakola Mill grounds, ₹999; Therapy Modules (ambient) ₹1,199.
  - Elsewhere: Shaan Rahman at Lulu TVM ₹499; Hridayaraagam at LuLu Kozhikode ₹799; Anarkali Marikar remix, Sargaalaya Kozhikode, ₹300.
  - Source: SNAP (all BMS).
- **TicketCookie tiers (R):** Vineeth Sreenivasan, "Anuragathin Velayil", Sky Deck of Forum Kochi, 27 Dec 2026, "presented by Ticketcookie". The 7 categories are VVIP, VIP, VIP Couple, Couple Fan Pit, Fan Pit, Gold and Silver. "Only a limited number of VVIP and VIP Couple tickets" remained on 11 Dec — [Onmanorama, 11 Dec 2026](https://www.onmanorama.com/entertainment/music/2026/12/11/vineeth-sreenivasan-to-perform-live-in-kochi-on-december-27.html).
- **TicketCookie fees (O, internal, checked 14 Dec 2026 at basket):** 3% convenience fee, plus 18% GST above ₹500. Vineeth Forum Kochi: ₹1,248 of tickets → ₹1,510.08. Job Kurian at Lulu Kottayam: ₹299 → ₹8.97 fee. 6–7 tiers per concert — `research-findings (1).md` §5.
- **Same artist on several platforms (O):** Vineeth Sreenivasan Kerala shows appear on Quickerala (IDs 73, 151), TicketGenie (Kochi), District (Kottayam, 30 Nov 2025) and indiaeve — search results ([Quickerala Aaravam](https://www.quickerala.com/events/aaravam-vineeth-sreenivasan-show/151); [TicketGenie](https://in.ticketgenie.in/events/Vineeth-Sreenivasan-Live-in-Concert-Kochi); [District Kottayam](https://www.district.in/events/vineet-sreenivasan-live-in-kottayam-nov30-2025-buy-tickets)).
- **Prior evidence (R, internal):** Job Kurian at Tagore from ₹599 (905 seats); Agam at LuLu Kozhikode from ₹549, sold out (12 Sep 2026); Pradeep Kumar from ₹750; mid-size halls 900–5,000 capacity — `kerala_supply_by_district.md` Q5, SUP-58.
- **Onam concerts (R):** "Bridge the Onam" by Thaikkudam Bridge, Lulu Mall TVM, 16 Aug 2026 — [indiaeve](https://www.indiaeve.com/event/bridge-the-onam-by-thaikkudam-bridge).
- **Quickerala throughput (O, from URL IDs):**
  - Event IDs run sequentially: 73 (a Vineeth show), 78 (Shappy Vibes, Nov 2025), 91/96 (Dec 2025 NYE), 143 (Sunburn Select, Jun 2026), 145 (The Week Marathon, Sep 2026), 148 (All Things Bright, Jul 2026), 159 (Coastal Marathon, Nov 2026), 161 (Sampadyam summit, 29 Oct 2026), 163 (Nadakolsavam 2026).
  - That implies **~85 events in ~13 months** created on Quickerala, Kerala-wide and across categories (E: ID deltas; assumes sequential IDs and no deletions) — [quickerala.com/events](https://www.quickerala.com/events) (403 on direct fetch; IDs from search-result URLs).

### Inferences
- **Events/yr (E):**
  - Mall stages: ~8 mall venues (Lulu Kochi/TVM/Kozhikode/Kottayam, Forum Kochi, HiLITE Kozhikode/Thrissur, Lulu Palakkad) × 5–10 paid concerts/yr = 40–80. Concentrated in Onam, Christmas and NYE.
  - Auditoriums and grounds: 25–70.
  - Branded series such as Radio Mango Spotlight run ~monthly: ~10.
  - **Kerala 70 / 110 / 170.** The model's 60/100/150 is confirmed.
  - District split: Ernakulam ~45–50%, TVM ~20%, Kozhikode ~15%, rest ~15% (E from SNAP and the supply note).
- **Tickets (E):** venue capacity is 900–5,000 (do not equate with sales). Sold-out flags exist (Agam Kozhikode) but without counts. **400 / 800 / 1,500** (model confirmed).
- **Price (E):**
  - Entry median ₹899 (n=8; skewed by Kochi English-indie at ₹799–999). Malayalam singer shows open at ₹299–599 with 6–7 tiers.
  - Ticket-weighted average assumes 60–70% of tickets in the bottom two tiers (A): **₹600 / 850 / 1,100**. The model's ₹800 is within range.
- **Locked (E):**
  - (i) Manorama TicketCookie/Quickerala self-presented concerts: ~15–25% of GTV.
  - (ii) BMS-presented branded series (Radio Mango): ~5–10%.
  - (iii) District for national tours (out of scope; see Large).
  - Total **30–50%** is controlled by an incumbent that is also the promoter. Independent promoters multi-home.

### Gaps
- No published ticket counts for any Kerala mid-size concert. TicketCookie's top-tier prices were not visible (403 on fetch).
- Number of distinct mid-size promoters in Kerala not found (A: 15–30).

---

## Q3. DJ & nightlife / club nights

### Takeaway
The model's 530 pre-sold club nights a year (base) are **not supported**. In a peak-season snapshot only **3 ticketed club nights** appear in all of Kerala, plus one unpriced TVM techno night. Most of Kochi's 34+ DJ venues sell at the door, by table or guest list, or through Instagram/UPI. The **legal environment is unstable**: police set an 11 pm cut-off in Apr–May 2026, and the High Court pushed back in Nov 2026. Cut the base to **~200 pre-sold nights a year**, which takes GTV down about 55%.

### Cited Findings
- **Listings (O):** "THE WEEKND NIGHT – Kochi" (BMS Club Gigs, 29 May 2027, venue TBA) ₹799; KALAAVERSE at Bacchus Lounge Kochi ₹999; Trivandrum Latin Nights (dance social) ₹499. Also ELECTRO CULT Vol. 02 underground techno at Amigoz Hub, TVM (AllEvents, no ticket link) — SNAP.
- **Venue supply (R):** Kochi police told the High Court that commercial DJ venues rose from 3 to "more than 34". 34 bars hold 3 a.m. licences (₹5 lakh extra fee) — `kerala_supply_by_district.md` SUP-04/06; [LiveLaw](https://www.livelaw.in/high-court/kerala-high-court/kerala-police-late-night-dj-restriction-drug-cases-public-safety-540342).
- **Regulation (R):**
  - Kochi police tightened curbs and ordered bars to stick to closing hours — [Onmanorama, 28 Apr 2026](https://www.onmanorama.com/news/kerala/2026/04/28/kochi-police-tighten-curbs-on-dj-parties-order-bars-to-stick-to-closing-hours.html).
  - Police defended an 11 pm cut-off — [Bar & Bench](https://www.barandbench.com/news/kerala-police-defends-11-pm-cut-off-for-dj-parties-in-kochi-flags-rise-in-drug-and-sexual-offences).
  - A single judge quashed police notices against late DJ programmes at Radisson Blu Kochi (10 Nov 2026). The Division Bench asked "Is there no nightlife in Keralam?" (16 Nov 2026) — [Onmanorama](https://www.onmanorama.com/news/kerala/2026/11/16/is-there-no-nightlife-in-keralam-hc-questions-police-crackdown-on-dj-parties.html); [Bar & Bench](https://www.barandbench.com/amp/story/news/cant-ban-nightlife-wrong-to-equate-music-dancing-in-bars-to-drug-menace-kerala-high-court-on-dj-party-curbs).
  - The government told the HC it is considering withdrawing 3 a.m. permission — [Kerala Kaumudi](https://www.keralakaumudi.com/en/kerala/general/dj-party-restrictions-govt-considers-withdrawal-3-am-star-bar-permission-1792049).
- **Price points (R):**
  - "Shappy Vibes" at Cochin Club (Nov 2025): ₹2,999 per person "all inclusive", "limited entry", "prior booking mandatory" — [Quickerala](https://www.quickerala.com/events/shappy-vibes-cochin-club/78) (search snippet; 403 on fetch).
  - "Sunburn Select – Pool Party" at Crowne Plaza Kochi (Jun 2026): listed sold out — [Quickerala](https://www.quickerala.com/events/sunburn-select-pool-party/143) (search snippet).
  - An older Holidify page cites ₹2,000 entry at Crowne Plaza's DJ nights (dated, low reliability) — [Holidify](https://Holidify.Com/pages/kochi-nightlife-362.html).
- **Large electronic festivals (excluded here, Large category):** Kappa CULTR 2026 ran 20–22 Feb at Bolgatty Palace with phase-1 three-day and single-day tickets. A new "CULTR SHIFT" format is planned for Kovalam (Nov) — [loudest.in](https://loudest.in/festivals/countdown-begins-for-keralas-flagship-electronic-music-festival-kappa-cultr-2026-19198.html); [mediainfoline](https://www.mediainfoline.com/brand/kappa-cultr-introduces-cultr-shift-in-kovalam-this-november).

### Inferences
- **Adjustment:**
  - 3 visible pre-sold nights. Club nights are listed only ~1–3 weeks ahead, so the snapshot covers about a month for them (A). That is ~3–5 visible a month in a peak month.
  - Assume online listings capture 20–40% of pre-sold nights; the rest are Instagram/UPI/WhatsApp (A). That gives ~8–25 pre-sold nights a month in Kerala, or **80 / 200 / 450 a year**.
  - SUP-59's 1,770–3,540 Kochi DJ nights are mostly **not ticketed events**. They are bar nights with door/cover/table spend and should not be multiplied by a ticket price.
- **Tickets per event:** 80 / 150 / 300 (A). Bar capacities are a few hundred and pool parties more. No counts are published.
- **Price:** observed entry ₹499–999. "All-inclusive" packages run ₹2,000–3,000. Ticket-weighted **₹500 / 800 / 1,200**. The model's ₹700 is ~15% low.
- **Locked:** low, ~10–20% (Sunburn-branded nights via BMS/Quickerala).
- **Kerala vs Kochi:** Kochi is ~70–80%, TVM ~10–15% (Kovalam, underground nights), Kozhikode small (E).
- **Risk:** this category's volume could collapse or expand depending on the HC appeal outcome and the 3 a.m. licence decision. Model it with a wide range.

### Gaps
- No Kerala source on cover-charge revenue, pre-sold vs door share, or tickets per club night.
- Outcome of the Nov 2026 Division Bench appeal not found.

---

## Q4. College fests (paid passes, post-2024 CUSAT rules)

### Takeaway
**There is no public evidence of a large paid-pass market.** No Kerala college-fest pro-show appeared on BMS or District in the snapshot. One big fest (NIT Calicut's Ragam '26) used **MakeMyPass**. One Kochi college carnival (St Teresa's "K-arnival") sold tiered entry from ~₹100 on indiaeve. The legal constraint on external paid acts on campus (2024 rules, partial HC stay) still applies. The model's ₹1.2 cr base looks about 2× too high. College fests remain useful as **an organiser-acquisition channel**, not as GTV.

### Cited Findings
- **Ragam '26, NIT Calicut (R, Wikipedia):** "ticketing operations were handled by MakeMyPass". Pro-shows are held at the institute football ground, "capacity of over 8000 spectators". No prices or attendance — [Wikipedia](https://en.wikipedia.org/wiki/Ragam_(festival)); the fest was confirmed by [NITC](https://nitc.ac.in/news-and-events/nit-calicut-inaugurates-ragam-26-south-indias-premier-cultural-festival).
- **Tathva '25 (NIT Calicut tech fest)** ran from 24 Oct 2025. No ticketing details — [NITC](https://nitc.ac.in/news-and-events/south-indias-largest-techno-management-fest-tathva-25-kicks-off-at-nit-calicut).
- **K-arnival, St Teresa's College Ernakulam, 28 Feb 2026 (O):** General Entry, Platinum Grand Entry (front-row), Group of 5 (buy 4 get 1) and Carnival-area-only. Prices "start from around ₹100". The terms note that handling/convenience fees may not be refunded — [indiaeve](https://www.indiaeve.com/event/k-arnival).
- **College-linked public concerts (R):** Pradeep Kumar "Journey to Nebulakal", Kochi, 11 Oct 2025, from ₹599 on District, reportedly at SH College Thevara — [District](https://www.district.in/journey-to-nebulakal-pradepp-kumar-live-kochi-oct11-2025/event). Little Big Festival (kids' festival at SH College) from ₹199 — [District](https://www.district.in/events/little-big-festival-apr5-2025-buy-tickets).
- **Rules (R, internal):** GO dated 22 Jun 2024 (after HC order of 18 Jan 2024) requires 5-working-day permission, ID tags and CCTV, and restricts external professional music events. In Jul 2024 the HC partly stayed the clause letting principals permit external paid DJ/concerts — `kerala_large_format_institutional.md` §7 (LRG-48–51).
- **College base (R):** Kerala college density was 46 per lakh of the 18–23 population (AISHE 2021-22), 5th highest in India — search summary of [AISHE 2021-22 report](https://education.gov.in/sites/upload_files/mhrd/files/statistics-new/AISHE%20Book_2021-22_4.pdf). The absolute Kerala college count was not retrieved.
- **Specialist platforms (R, internal):** Snaptiqz (Kozhikode, college fests) — `research-findings (1).md` §5.

### Inferences
- **Events/yr (E/A):**
  - Assume ~1,000–1,500 colleges (A; not sourced).
  - 2–5% run a fest with a paid public pass or ticketed pro-show (A), consistent with zero BMS/District college listings and one indiaeve listing.
  - Gives **25 / 50 / 100** ticketed fest-events a year.
  - Most fests charge students for **competition registrations**, not tickets. That is a different product (A).
- **Tickets:** 300 / 600 / 1,500 (A). Ragam's 8,000 capacity is an upper bound, not sales.
- **Price:** ₹100 / 200 / 400 (K-arnival from ₹100; college-linked public concerts ₹199–599). The model's ₹300 base is ~50% high.
- **Model check:** model base 40 × 1,000 × ₹300 = ₹1.2 cr. This note gives 50 × 600 × ₹200 = ₹0.6 cr. **The model overstates pax ~1.7× and price ~1.5×.**
- **Locked:** 10–20% (MakeMyPass/Snaptiqz specialist relationships). Mostly open, but price-sensitive and run on Google Forms/UPI.
- **Seasonality:** fests cluster Oct–Mar (Tathva Oct; Ragam Feb–Mar; K-arnival Feb). They avoid the Apr–May exam period and the monsoon (E).

### Gaps
- No 2024–26 pass prices or attendance for Dhwani (CET), Dhishna (CUSAT), Tathva, Sargam, Rajagiri or SCMS fests.
- Whether CUSAT's Dhishna resumed a pro-show after 2023 was not found.
- Final outcome of the 2024 HC challenge was not found.

---

## Q5. Workshops & paid classes

### Takeaway
BMS lists **87 priced workshop "events" in Kerala, but about 4 organisers supply ~95% of them**. Loa Cafe (Slow Burn Social) alone has 67, then Relish Patisserie/YelloveOrbit 8, Nihshreyasa 5, and Chai Sutta Bar 3. Each listing is a recurring "onwards" product, not a dated event. Prices are tight at ₹799–999 (median ₹799). The model's per-session headcount of 20 is likely too high for cafe DIY sessions (A: ~8–15). The session count is likely higher than modelled, so GTV is roughly unchanged. The bigger insight is **organiser concentration**: winning 2–3 organisers is most of the online-listed workshop market.

### Cited Findings
- **Listings (O):**
  - 87 priced Kerala workshop/class listings: min ₹499, P25 ₹799, median ₹799, mean ₹931, P75 ₹999, max ₹1,999. Single price per listing; no tiers apart from couple formats ("Couple Terrarium Date" ₹1,499).
  - Venues: Loa Cafe – Slow Burn Social 67; Relish Patisserie (YelloveOrbit) 8; Nihshreyasa (sound bath/meditation) 5; Chai Sutta Bar 3; others 4 (Luxe Dance Studio TVM bachata ₹750; online Reiki/sound healing ₹500; a David Hall mirror-painting session ₹1,600).
  - Almost all are dated "2026-12-12 (onwards)", i.e. bookable recurring slots.
  - Source: SNAP (BMS).
- **TVM (O):** a Kumarapuram studio (SRA 6, Sreemoolam Road) lists about 12 cooking/baking classes on AllEvents with no ticket link or price — SNAP; `kerala_supply_by_district.md` SUP-02.
- **Long-format retreats (R):** Rooted Gathering Wayanad ₹10,000; 200-hour yoga teacher trainings in Fort Kochi (no price) — `kerala_supply_by_district.md` Q5; SNAP.
- No press or organiser source for Loa Cafe session frequency or batch size was found ([search 14 Dec](https://liveyourcity.com/en/kochi-india/diy-workshops) returned only generic directories).

### Inferences
- **Listings ≠ events:** 87 listings ≈ 87 products. If each top-organiser product runs 1–4 times a month (A), Kochi's BMS-listed workshops alone are ~1,000–3,000 sessions a year. Adding TVM/Kozhikode studios, fitness/dance classes and Instagram-sold workshops gives **Kerala 1,000 / 2,000 / 4,000 sessions** (E/A).
- **Unique organisers on the national platforms:** ~5–10 in Kerala (O/E). There are many more on Instagram/WhatsApp only (A: 100+).
- **Tickets per session:** 8 / 12 / 20 (A; cafe tables, art materials). The model's 15/20/25 overstates the base ~1.7×.
- **Price:** **₹700 / 850 / 1,100.** The model's ₹800 base is confirmed.
- **Model check:** model 1,200 × 20 × ₹800 = ₹1.9 cr vs this note 2,000 × 12 × ₹850 = ₹2.0 cr. Total unchanged, mix corrected.
- **Locked:** none contractual, but the 4 dominant organisers are fully on BMS → **20–35% "established"** (E). A switch decision by Loa Cafe alone moves ~75% of listed Kerala workshop inventory.
- **Seasonality:** less seasonal. December uplift from Christmas DIY products (Christmas items ≈ 20 of 87 listings) (O).

### Gaps
- No session frequency or sell-through for any Kerala workshop host. Ask Loa Cafe, YelloveOrbit and Nihshreyasa directly.

---

## Q6. Fitness & smaller paid runs / sports events

### Takeaway
A third-party Kerala race calendar lists **32 dated races in 2026** (Jan–Dec), about 9–10 of them in Kochi, plus more with dates TBA. The snapshot adds small local runs not in that calendar. Excluding the 4 big anchors, Kerala has **~30–70 paid runs a year**, at about ₹450–1,500 a head. **The model's 30 events × 500 runners × ₹600 (₹0.9 cr) is too low.** Revise to ~₹1.9 cr base. **Townscript, a common race registration tool, now states it is "no longer operational"**, so many race organisers have to re-platform. That opens the segment.

### Cited Findings
- **FatMarathoner Kerala calendar (R, third-party; "Last updated July 2026"):**
  - 49 events from Jan 2026 to Nov 2027, of which **32 are dated in calendar 2026**.
  - Kochi 2026: Nammude Run Kochi South, Federal Bank Kochi Marathon, Cochin Runners Half, Kochi World Health Day Run, Mother's Lap (Soles of Cochin), Spice Coast, Kochi Half Marathon, SBI Kochi Navy Half. GTech is listed under Kochi but is a Technopark TVM run.
  - Rest of Kerala: Malappuram, Palakkad (Rubfila), Thrissur, Kannur, Kozhikode (×4), Wayanad (×2), Munnar (×2), Vagamon, Kollam (×2), Vadakkenchery, Changanacherry, Peravoor, Balussery and TVM (×3).
  - No fees or participant counts are listed — [FatMarathoner](https://fatmarathoner.com/?p=4709).
- **Not in that calendar (O):** DentCare Muvattupuzha Marathon (District, from ₹400); Vibrant Vypin mini-marathon; Cochin Carnival Marathon; Climate Awareness Run Kochi (₹649, on BMS, District and AllEvents native); a "Run Club" at Marine Drive (₹149, recurring); Republic Run virtual — SNAP.
- **Fees (O/R):**
  - Kovalam Marathon 2026: half ₹1,000, full ₹1,500 (search summary of the Townscript listing).
  - KIMS Health DBM, Kollam, Jul 2026: half ₹700, 3K ₹450 — [indiaeve](https://indiaeve.com/event/kims-health-dbm-2026-%7C-design-and-back-waters-marathon).
  - SBI Green Marathon TVM from ₹826 (District, SNAP).
  - Spice Coast half ₹1,500 (₹1,750 with T-shirt), 5K ₹700 — `kerala_large_format_institutional.md` §5.
  - Ekta Run Kochi 10K ₹1,099 (2025) — [indiarunning](https://www.indiarunning.com/events/ekta_run_kochi_60113).
- **Townscript shutdown (O):** the Kovalam Marathon 2026 Townscript page reads "Townscript and Townhall services are no longer operational" — [Townscript](https://www.townscript.com/e/kovalam-marathon-2026-040224) (fetched 14 Dec 2026).
- **Media-owned runs (O, URLs):** The Week Marathon (Quickerala ID 145) and Peekay Steel Coastal Marathon (Quickerala ID 159) are ticketed by the Manorama group's Quickerala — [Quickerala](https://www.quickerala.com/events/the-week-marathon/145); [Quickerala](https://www.quickerala.com/events/peekay-steel-coastal-marathon/159). The Mathrubhumi Kozhikode Marathon is media-owned too (calendar).
- **Anchor scale for contrast (R, internal):** UST TVM 14,000+ runners; Kochi Marathon "8,000+" — `kerala_large_format_institutional.md` §5.

### Inferences
- **Events/yr (E):** 32 dated (calendar) − 4 anchors (Kochi Marathon, UST TVM, GTech, Spice Coast) = 28. Add ~5–15 TBA/unlisted community runs, plus small charity and school runs (A). That gives **30 / 45 / 70**. Kochi is ~30%. There are runs in at least 11 of 14 districts (O), the widest district spread of any category.
- **Recurring paid fitness:** the ₹149 run club, Zumba/BollyX masterclasses and similar are many but tiny. Excluded from the count (fold into workshops if needed).
- **Tickets per event:** 300 / 600 / 1,200 (A). These are regional half marathons between club runs (hundreds) and anchors (8,000–14,000).
- **Price:** blended across categories (3K/5K cheaper, half dearer): **₹500 / 700 / 1,000** (O-anchored).
- **Model check:** this note's 45 × 600 × ₹700 = ₹1.9 cr vs the model's ₹0.9 cr. **The model understates by ~2×.**
- **Locked:** 15–25% (media-owned runs on Quickerala; some own portals such as Soles of Cochin). District listing does not mean exclusivity: the Climate Awareness Run is on 3 platforms at the same price (O).
- **Seasonality:** Nov–Feb peak (14 of 32 races). Monsoon trough Jun–Jul (3 races) (O).

### Gaps
- Participant counts for sub-anchor runs not found. Fee tables for most 2026 runs not found.

---

## Q7. Cultural & community events (theatre, classical, tourist shows, food fests, flea markets, touring magic)

### Takeaway
This category is three different businesses:
- **(a) Performing arts and touring shows:** theatre, classical, ballet, circus, mentalists at ₹300–2,500.
- **(b) Fort Kochi daily tourist shows:** Kathakali/Kalari/Theyyam at ₹400–1,300, running **every day** from about 3–5 operators, already **on both BMS and District**.
- **(c) Ticketed food fests, flea markets and carnivals:** ₹100–250 entry.

The big festivals (ITFoK, Biennale, Hortus, Comic Con, Candlelight) are **locked or self-run**. The model's "theatre" row misses segment (b) entirely, and its "fair" pax of 10,000 per event applies only to a handful of beach/expo festivals.

### Cited Findings
- **(a) Listings (O):**
  - "The Secret Letter ft. Mentalist Anandhu": 8 Kerala dates (Kochi JT PAC ₹2,500; Thrissur, Palakkad, Kannur, Malappuram, Kozhikode, Kottayam, TVM at ₹2,000), Feb–May 2027 — SNAP (BMS).
  - "Mentalist Aathis Insomnia" at JT PAC Kochi and DBCLC Hall Thrissur is featured on indiaeve's homepage — [indiaeve](https://www.indiaeve.com/).
  - Also: The Nutcracker ballet, AKG Hall TVM, ₹300 (AllEvents native); Gemini Circus Ernakulam ₹400; ABHANG sacred music ₹500 — SNAP.
  - Kochi Comic Con 2027 (Adlux) from ₹899 on BMS — SNAP. Note the 2026 edition was "exclusively on District" per the [European Gaming headline](https://europeangaming.eu/portal/latest-news/2025/12/11/198376/comic-con-expands-to-kerala-with-inaugural-kochi-edition-scheduled-for-february-28-and-march-1-2026/) (403 on fetch; headline only). This may show a platform switch between editions (E).
- **(b) Tourist shows (O):**
  - Cochin Cultural Centre: "Experience Kerala" Kathakali+Kalari ₹1,000; Kalari+Theyyam ₹700; Kalari ₹400; Kathakali ₹500. The same products are on **both BMS and District at identical prices**.
  - Kerala Kathakali Centre: Kathakali ₹750, classical music ₹500, classical dance ₹500, Kalaripayattu ₹600.
  - Kochi Folklore Odeum (Napier Heritage Fort): ₹500–1,200.
  - All are dated "onwards" (daily) — SNAP.
  - Shows run daily (5–6 pm), "popular slots can fill up" — search summary of travel listings ([District Kathakali Experience](https://www.district.in/events/kathakali-experience-in-kochi-live-show-530700-pm-mar3-2026-buy-tickets); [Fodor's](https://fodors.fodors.com/world/asia/india/kerala/things-to-do/performing-arts/reviews/cochin-cultural-centre-446914)). Also sold via Klook/Booking.com experiences — [Klook](https://www.klook.com/activity/193632-kochi-evening-kathakali-theyyam-and-kalaripayattu-show-ickets).
- **(c) Fairs and markets (R):**
  - Kochi On Flea.k (17–18 Jan 2026, ticketed, non-refundable) — [indiaeve](https://www.indiaeve.com/event/kochi-on-flea-k-%7C-2026).
  - All Things Bright Onam Edit 2026 (17–19 Jul, Kaloor; single-day ticket "valid for 3 persons") — [Quickerala](https://www.quickerala.com/events/all-things-bright-onam-edit-2026/148).
  - The Pink Market × Food-On Fest at LuLu (no fee announced; likely free) — [indiaeve](https://www.indiaeve.com/event/the-pink-market-%E2%80%93-luxe-edit-%C3%97-food-on-fest-%7C-kochi-2026).
  - Mavelicuz ₹100; Bekal Beach Fest ₹100/₹25 — `kerala_supply_by_district.md` Q5.
- **Locked / self-run festivals (R):**
  - ITFoK ~17,000 tickets via Ticmint (2024) — `research-findings (1).md` §5.
  - Biennale ₹100–200, own box office; 1.6 lakh visitors in 20 days, 6 of 29 venues ticketed — `kerala_supply_by_district.md` SUP-18.
  - Manorama Hortus 2026 premium delegate ₹1,500 → ₹1,000 early bird — [Onmanorama, 23 Oct 2026](https://www.onmanorama.com/news/kerala/2026/10/23/manorama-hortus-2026-registration.html).
  - Nadakolsavam 2026 on Quickerala — [Quickerala](https://www.quickerala.com/events/nadakolsavam-2026/163).
  - Candlelight Kochi (Fever own platform) ₹599–2,599 — `kerala_supply_by_district.md` Q5.

### Inferences
- **(a) Events/yr:** 80 / 150 / 250 (E). Mentalist tours alone are 8+ dates per tour, with ≥2 touring acts. Add theatre/natakam, classical concerts (Chavara, JT PAC), ballet and circus runs. **Tickets** 150 / 250 / 400 (A; JT PAC 600 seats, AKG Hall). **Price** ₹400 / 600 / 900, ticket-weighted between ₹300 theatre and ₹2,000+ mentalists.
- **(b) Show-dates/yr:** ~3–5 operators × ~250–365 days. Some run multiple products per evening, but these are usually one programme sold as combos. **800 / 1,200 / 1,800** (E).
  - **Tickets** 15 / 25 / 40 per show (A; small halls; tourist footfall).
  - **Price** ₹500 / 650 / 900 (O).
  - Base ≈ ₹1.95 cr GTV. Peak Oct–Mar with the foreign-tourist season (A).
  - Large shares are sold at the door, via hotels and via OTAs (Klook/Booking) (A). The online-switchable share is lower than the multi-homing suggests.
- **(c) Ticketed fairs/markets:** 15 / 30 / 50 a year (E). 1,000 / 3,000 / 8,000 paid entries (A). ₹100 / 150 / 250.
  - **Model check:** the model's 10,000 pax base × 25 events implies 2.5 lakh paid entries. That is plausible only if the beach festivals (Bekal etc.) are included. For flea/food markets cut to ~3,000.
- **Locked:** for (a)+(c), ~40–60% of spend sits with self-run government/institution festivals (ITFoK, Biennale), media-owned festivals (Hortus, Nadakolsavam, Manorama fairs on Quickerala), Fever/Candlelight and District-exclusive Comic Con. (b) is open (multi-homed).

### Gaps
- No ticket counts for tourist shows, mentalist tours or flea markets. ITFoK 2026 and Biennale 2025-26 ticket totals not found in this pass.

---

## Q8. Conferences, summits and meetups with paid tickets

### Takeaway
Kerala business and media summits price at **₹1,500–4,000 + 18% GST** and use early-bird/regular tiers. Talks and podcasts are ₹250, and awards nights ₹2,000–2,400. The biggest are **media-house properties ticketed on the owner's own platform** (Manorama → Quickerala; Dhanam → indiaeve) or on state portals (KSUM). The model's ₹1,500 average is ~25% low. Event count is plausible but slightly high.

### Cited Findings
- **Listings (O):** kanthari TALKS TVM ₹250; "Podcast – Ms. Rita Mathen" Hedge Club ₹250; ICG Youth Excellence Film Awards, Calicut Trade Centre, ₹2,000 (BMS) / ₹2,400 (AllEvents native); MERGE FUTURE 2027 Calicut ₹1,000; Hospitality, Interiors & Real Estate Connect, Kochi, ₹2,000; LevelUp Thrissur ₹2,500 — SNAP.
- **Dhanam Business Summit & Award Nite 2026** (Le Méridien Kochi, 25 Jun): early bird ₹2,999 + 18% GST = ₹3,539 (to 5 Jun); regular ₹3,999 + GST = ₹4,719 — [indiaeve](https://indiaeve.com/event/dhanam-business-summit-&-award-nite-2026) (search summary).
- **Malayala Manorama Sampadyam Kerala Business Summit** (Crowne Plaza Kochi, 29 Oct 2026): ₹2,500 list / ₹1,500 offer, entry for 1 — [Quickerala](https://www.quickerala.com/events/malayala-manorama-sampadyam-kerala-business-summit/161) (search summary).
- **Manorama Online Techspectations 2026** (Kochi, 27 Feb) — [Onmanorama](https://www.onmanorama.com/news/kerala/2026/01/20/kochi-to-host-manorama-online-techspectations.amp.html).
- **Huddle Global** passes ₹6,000–8,000 on KSUM's own portal (anchor, excluded) — `kerala_large_format_institutional.md` §8.
- **KTX Global 2026** (Calicut): startups pay ₹5,000 once selected, via an EOI Google Form — search summary ([Google Form](https://docs.google.com/forms/d/e/1FAIpQLSdZBanmf_L2ZVqSYfSDb4EB5ePvS3xTbfr4FGF35TrRvMxpig/viewform)).
- **AllEvents Kochi** lists many professional events with no ticket link (GEOCON 2026, Hepatopathy 2026, ACOP convention, investment meets) — SNAP. Typical of association events that register on their own sites.

### Inferences
- **Events/yr:** 60 / 120 / 250 (E). About 7 priced in the snapshot window (~2.5 months, Kerala). Scaling ×4–5 for the year and ×2–3 for events registered off-platform gives ~60–100. Professional/medical association conferences and meetups add more.
- **Tickets:** 100 / 200 / 400 (A).
- **Price:** observed median ₹2,000. Summit lists ₹2,500–4,000 + GST; talks ₹250. Ticket-weighted **₹1,000 / 2,000 / 3,500** (ex-GST). **Model ₹1,500 → ₹2,000** (+33%).
- **Locked:** 30–50% (media-house summits on their own ticketing; KSUM; associations on own registration sites or KonfHub-type tools) (E).
- **Product fit:** GST invoices are visible on these listings (O). That supports the earlier finding that B2B invoicing is a selling point.

### Gaps
- Delegate counts for Kerala summits not found. Medical/association conference registration fees not retrieved.

---

## Q9. New Year & seasonal parties

### Takeaway
**21 priced NYE/seasonal events** were visible on 11 Dec across 5 districts. Ernakulam had ~13; Alappuzha, Kozhikode, TVM and Thrissur the rest, and indiaeve adds Malappuram and Kozhikode banners. The median entry was ₹1,999 and the mean ₹3,215, from ₹499 (All In Kochi ground fest) to ₹14,159 (hotel masquerade), with packages to ₹47,200. **The same event can carry different prices on different platforms** (Ramada Alleppey: ₹7,350 BMS vs ₹7,999 District). The model's count holds. Its ₹2,500 average is high once you weight by tickets, because the big ground events sell at ₹499–1,999.

### Cited Findings
- **Listings (O):**
  - Kochi: All In Kochi (Exhibition Ground Kaloor) ₹499; Sunburn Reload NYE (Crowne Plaza) ₹999; 11:11 NYE (Casino Hotel) ₹999; Grand Carnival Festival (Bolgatty) ₹1,999; Golden Eve (Gokulam Convention) ₹1,999–5,999; Wonderla NYE ₹1,518 (BMS and District) / "Wonderla New Year Bash" ₹1,400 (AllEvents/District); Holiday Inn Cochin ×4 products ₹2,831–4,719; Keshia at Radisson Blu ₹2,950; Countdown Carnival ₹700.
  - Alappuzha: Ramada ₹7,350 (BMS) / ₹7,999 (District); Hotel Olivia masquerade ₹14,159.
  - Thrissur: Trumpets 3.0 HiLITE ₹1,500.
  - Kozhikode: Chorus Reflection 7.0 HiLITE ₹1,500; HiLITE Business Park NYE ₹1,499.
  - TVM: Countdown with Sabrina Terrence at O by Tamara ₹3,500.
  - Source: SNAP.
- **Tiers (R/O):**
  - The Grand Carnival Festival (NYE 2025) sold Festival Pass ₹1,200+, Fanzone ₹2,000+ and Gold ₹3,000+, with early-bird access — search summary of [Quickerala](https://www.quickerala.com/events/the-grand-carnival-festival/91).
  - Holiday Inn Cochin packages up to ₹47,200 — `kerala_supply_by_district.md` Q5.
  - All In Kochi 2027 shows only "₹499 onwards" on District. Headliners MVR and Jassie Gift; "thousands" expected; tickets for ages 6+; no capacity stated — [District](https://www.district.in/events/all-in-kochi-new-year-fest-2026-dec30-2026-buy-tickets) (fetched 14 Dec 2026).
- **Sold out (R):** Sunburn Reload NYE Kochi (31 Dec 2025) on Quickerala — SUP-56.
- **Indiaeve homepage (O, 14 Dec):** Grand Countdown 2027 Alleppey, Almaram Live NYE (Chemmad, Malappuram), Calicut Countdown with Vineeth Sreenivasan — [indiaeve](https://www.indiaeve.com/).
- **Demand context (R):** a free Fort Kochi NYE crowd of ~2 lakh expected (2025); Kerala liquor sales on NYE ~₹105 cr — [Asianet Newsable](https://newsable.asianetnews.com/india/kochi-new-year-2-lakh-people-expected-1200-police-on-duty-articleshow-o1o0g0e); [Asianet Newsable](https://newsable.asianetnews.com/amp/kerala-news/cheers-to-2026-kerala-guzzles-rs-105-crore-worth-of-liquor-on-new-year-eve-articleshow-apafubc).

### Inferences
- **Events/yr (E):**
  - 21 priced on BMS/District on 11 Dec, plus ~4–8 more on indiaeve/Quickerala/TicketCookie (O, banners). About 25–30 NYE events were visible 20 days out.
  - Assume 50–70% of paid NYE events are on platforms (rest are hotel desks/Instagram) (A): **35–55 NYE**.
  - Add seasonal specials (Christmas brunches/parties, Onam, Valentine's, Holi) of ~0–45.
  - Total **35 / 60 / 100**. The model's 30/60/100 is confirmed.
  - District mix: Ernakulam ~60%, Alappuzha/Kumarakom ~10%, Kozhikode ~10%, TVM ~10%, others ~10%.
- **Tickets:** 250 / 400 / 600 (A). Ground fests (All In Kochi, Grand Carnival, Wonderla) are likely 1,500–5,000 and hotel parties 100–400. No counts are published.
- **Price (ticket-weighted):**
  - About 60% of tickets go to ₹499–1,999 ground/mall events and 40% to ₹2,800–7,000 hotel events (A). Blended ≈ **₹2,000** (low ₹1,200, high ₹3,000).
  - **Model ₹2,500 base looks ~20% high.** Its ₹4,000 high is plausible only for a hotel-heavy mix.
  - Tiers: typically 3–4 (entry/fanzone/gold or stag/couple/table), with early-bird phases.
- **Locked:** 30–40% (Sunburn brand on BMS/Quickerala; Wonderla's own channels plus District; Manorama TicketCookie/Quickerala NYE properties such as All In Kochi). Hotels mostly multi-home.

### Gaps
- No published NYE attendance or tickets sold in Kerala. Hotel NYE packages sold direct are not visible.

---

## Q10. Convenience/booking fees and other cross-category economics

### Takeaway
Only **TicketCookie (3% + GST)** was observed at checkout. BMS and District fees for Kerala events remain **unobserved** and undisclosed ("varies by transaction"). Conference listings show **GST separately**. **Townscript has shut down**, which frees organisers who used it (runs, conferences, workshops).

### Cited Findings
- **TicketCookie (O, internal, 14 Dec):** 3% convenience fee; 18% GST on tickets above ₹500 — `research-findings (1).md` §5.
- **District (R):** the convenience fee "may vary from transaction to transaction" (cart value, time of day, seasonal peaks) — [District booking terms](https://district.in/policies/events/booking-terms) via `primary_competitors_bms_district.md` Q5.
- **BMS (R):** the fee is not published. A competitor summary says it is not disclosed to organisers either — [Ticket Fairy comparison](https://www.ticketfairy.com/compare/ticketing/ticket-fairy-vs-bookmyshow). LocalCircles (2023) says most platforms charge per seat — [Business Today](https://www.businesstoday.in/personal-finance/top-story/story/79-of-indians-who-buy-tickets-online-are-fed-up-with-exorbitant-convenience-fees-403180-2023-10-25).
- **indiaeve (O):** event terms say "handling and convenience fees" may not be refunded. The amount is not shown on the listing — [indiaeve K-arnival](https://www.indiaeve.com/event/k-arnival).
- **Townscript (O):** "no longer operational" — [Townscript](https://www.townscript.com/e/kovalam-marathon-2026-040224).
- **Cross-platform price gap (O):** Ramada Alleppey NYE ₹7,350 (BMS) vs ₹7,999 (District). Cochin Cultural Centre shows have identical prices on both platforms — SNAP.

### Inferences
- For modelling buyer-side fees at incumbents, keep the earlier range (BMS unofficially 7–20% + GST, anecdotal) as **A**. Do not cite it as observed.
- The quickest way to close this gap is a basket check (no purchase) on one Kerala comedy show (BMS) and one NYE event (District).

### Gaps
- BMS and District convenience fee amounts on Kerala event checkouts: not observed in this pass. This requires a logged-in basket check.

---

## Evidence ledger (all accessed 14 Dec 2026 unless noted)

| ID | Item | Value | Class | Source |
|---|---|---|---|---|
| SNAP | Kerala listings, de-duplicated; per-category price stats | 532 → 334 unique; 195 priced | O | events_snapshot.csv (captured 11 Dec 2026) |
| CAT-01 | Kerala comedy entry prices | n=14, median ₹499, range ₹200–999, all BMS | O | SNAP |
| CAT-02 | Comedy concentration at Spotlight Socials | 9/11 Kochi shows | R (internal) | research-findings (1).md §4B |
| CAT-03 | Spotlight Socials seats | ~60–80 (unverified) | R | keralaevents.in/?p=2478 (search summary) |
| CAT-04 | Kochi Comedy Festival 2026 | month-long; opening ₹700+ at KINFRA | R | https://www.indiaeve.com/event/kochi-comedy-festival-opening-night-show |
| CAT-05 | PVR INOX × Comedy Lounge fest | 3 shows, Jun 2025, Kochi/Thrissur | R | https://indiantelevision.com/mam/screen-time-turns-scream-time-as-pvr-inox-rolls-out-kerala-comedy-fest-250610/ |
| CAT-06 | Comedy Lounge weekly open mic | every Thursday (2023) | R | https://thesouthfirst.com/kerala/confidential-open-mics-and-tonnes-of-laughter-how-a-comedy-collective-is-promoting-standups-in-kerala/ |
| CAT-07 | Mid-size music entry prices | n=8, median ₹899, range ₹300–1,199 | O | SNAP |
| CAT-08 | Vineeth Sreenivasan Forum Kochi tiers | 7 tiers; presented by TicketCookie | R | https://www.onmanorama.com/entertainment/music/2026/12/11/vineeth-sreenivasan-to-perform-live-in-kochi-on-december-27.html |
| CAT-09 | TicketCookie convenience fee | 3% + GST (>₹500) | O (internal) | research-findings (1).md §5 |
| CAT-10 | Quickerala event throughput | ~85 events in ~13 months (ID 78 → 163) | E | quickerala.com event URLs |
| CAT-11 | Agam LuLu Kozhikode sold out; Tagore 905 seats | — | R (internal) | kerala_supply_by_district.md Q5 |
| CAT-12 | Thaikkudam Bridge Onam, Lulu TVM | 16 Aug 2026 | R | https://www.indiaeve.com/event/bridge-the-onam-by-thaikkudam-bridge |
| CAT-13 | Ticketed club nights visible in Kerala | 3 (+1 unpriced) | O | SNAP |
| CAT-14 | Kochi DJ venues; 3 a.m. bars | >34; 34 | R | LiveLaw; Kerala Kaumudi (via SUP-04/06) |
| CAT-15 | HC "no nightlife" hearing; Radisson notices quashed | 10–16 Nov 2026 | R | https://www.onmanorama.com/news/kerala/2026/11/16/is-there-no-nightlife-in-keralam-hc-questions-police-crackdown-on-dj-parties.html |
| CAT-16 | Shappy Vibes Cochin Club | ₹2,999 all-inclusive | R (snippet) | https://www.quickerala.com/events/shappy-vibes-cochin-club/78 |
| CAT-17 | Sunburn Select pool party Crowne Plaza sold out | Jun 2026 | R (snippet) | https://www.quickerala.com/events/sunburn-select-pool-party/143 |
| CAT-18 | Ragam '26 ticketing on MakeMyPass; ground capacity 8,000+ | — | R | https://en.wikipedia.org/wiki/Ragam_(festival) |
| CAT-19 | K-arnival St Teresa's: 4 ticket types from ~₹100 | 28 Feb 2026 | O | https://www.indiaeve.com/event/k-arnival |
| CAT-20 | Campus event rules / HC stay | 2024 | R (internal) | kerala_large_format_institutional.md §7 |
| CAT-21 | Kerala college density | 46 per lakh (18–23 yrs), AISHE 2021-22 | R (snippet) | AISHE 2021-22 report |
| CAT-22 | Tathva '25 dates | from 24 Oct 2025 | R | https://nitc.ac.in/news-and-events/south-indias-largest-techno-management-fest-tathva-25-kicks-off-at-nit-calicut |
| CAT-23 | Workshop prices | n=87, median ₹799, mean ₹931, range ₹499–1,999 | O | SNAP |
| CAT-24 | Workshop organiser concentration | Loa Cafe 67, Relish 8, Nihshreyasa 5, Chai Sutta Bar 3 | O | SNAP |
| CAT-25 | TVM cooking studio listings | ~12, unpriced | O | SNAP |
| CAT-26 | Kerala dated races in 2026 | 32 (49 incl. 2027/TBA) | R | https://fatmarathoner.com/?p=4709 |
| CAT-27 | Kovalam Marathon fees | half ₹1,000 / full ₹1,500 | R (snippet) | Townscript listing via search |
| CAT-28 | KIMS DBM fees | half ₹700 / 3K ₹450 | R | https://indiaeve.com/event/kims-health-dbm-2026-%7C-design-and-back-waters-marathon |
| CAT-29 | Townscript not operational | — | O | https://www.townscript.com/e/kovalam-marathon-2026-040224 |
| CAT-30 | Media-owned runs on Quickerala | The Week Marathon; Coastal Marathon | O | Quickerala IDs 145, 159 |
| CAT-31 | Small-run prices in snapshot | ₹149–826 | O | SNAP |
| CAT-32 | Touring mentalist Kerala dates | 8 dates, ₹2,000–2,500 | O | SNAP |
| CAT-33 | Comic Con Kochi 2026 District-exclusive (headline); 2027 on BMS ₹899 | — | R/O | europeangaming.eu headline; SNAP |
| CAT-34 | ITFoK via Ticmint | ~17,000 tickets (2024) | R (internal) | research-findings (1).md §5 |
| CAT-35 | Biennale self-run, ₹100–200 | 6/29 venues ticketed | R (internal) | SUP-18 |
| CAT-36 | Manorama Hortus premium delegate | ₹1,500 → ₹1,000 EB | R | https://www.onmanorama.com/news/kerala/2026/10/23/manorama-hortus-2026-registration.html |
| CAT-37 | Candlelight Kochi | ₹599–2,599 | R (internal) | kerala_supply_by_district.md Q5 |
| CAT-38 | Fort Kochi tourist shows | ₹400–1,300; daily; on BMS and District | O | SNAP; District listing |
| CAT-39 | Kochi On Flea.k (ticketed) | Jan 2026 | R | https://www.indiaeve.com/event/kochi-on-flea-k-%7C-2026 |
| CAT-40 | All Things Bright Onam Edit (Quickerala) | ticket valid for 3 | R (snippet) | https://www.quickerala.com/events/all-things-bright-onam-edit-2026/148 |
| CAT-41 | Mavelicuz ₹100; Bekal ₹100/25 | — | R (internal) | kerala_supply_by_district.md Q5 |
| CAT-42 | Pink Market × Food-On Fest (no fee announced) | Jul–Aug 2026 | R | indiaeve listing |
| CAT-43 | Conference/talk prices | n=7, median ₹2,000, range ₹250–2,500 | O | SNAP |
| CAT-44 | Dhanam Business Summit | ₹2,999 EB / ₹3,999 + 18% GST | R (snippet) | https://indiaeve.com/event/dhanam-business-summit-&-award-nite-2026 |
| CAT-45 | Manorama Sampadyam summit | ₹2,500 / ₹1,500 | R (snippet) | https://www.quickerala.com/events/malayala-manorama-sampadyam-kerala-business-summit/161 |
| CAT-46 | Huddle Global | ₹6,000–8,000, KSUM portal | R (internal) | kerala_large_format_institutional.md §8 |
| CAT-47 | KTX Global startup fee | ₹5,000 | R (snippet) | Google Form EOI |
| CAT-48 | Unticketed association conferences on AllEvents | several | O | SNAP |
| CAT-49 | NYE/seasonal entry prices | n=21, median ₹1,999, mean ₹3,215, ₹499–14,159 | O | SNAP |
| CAT-50 | Cross-platform NYE price gap | ₹7,350 BMS vs ₹7,999 District | O | SNAP |
| CAT-51 | Grand Carnival tiers | ₹1,200 / 2,000 / 3,000 | R (snippet) | https://www.quickerala.com/events/the-grand-carnival-festival/91 |
| CAT-52 | All In Kochi 2027 | ₹499 onwards; "thousands" | O | https://www.district.in/events/all-in-kochi-new-year-fest-2026-dec30-2026-buy-tickets |
| CAT-53 | Sunburn Reload NYE sold out | 2025 | R (internal) | SUP-56 |
| CAT-54 | indiaeve NYE banners (Malappuram, Kozhikode, Alleppey) | 3 | O | https://www.indiaeve.com/ |

**Flags against model.py (CATEGORIES), base case:**

| Category | Field | Model | Evidence-based | Change |
|---|---|---|---|---|
| comedy | pax | 150 | ~70 | ~−53% |
| comedy | events | 150 | ~220 | +47% (includes open mics) |
| comedy | price | ₹600 | ₹550 | −8% |
| comedy | GTV | | | −37% |
| club | events | 530 | ~200 | −62% |
| club | price | ₹700 | ₹800 | +14% |
| club | GTV | | | −57% |
| college | pax | 1,000 | 600 | |
| college | price | ₹300 | ₹200 | |
| college | GTV | | | −50% |
| workshop | pax | 20 | 12 | −40% |
| workshop | events | 1,200 | 2,000 | +67% |
| workshop | GTV | | | ≈0% |
| runs | events | 30 | 45 | |
| runs | pax | 500 | 600 | |
| runs | price | ₹600 | ₹700 | |
| runs | GTV | | | +110% |
| conf | price | ₹1,500 | ₹2,000 | +33% |
| conf | events | 150 | 120 | −20% |
| conf | GTV | | | +7% |
| nye | price | ₹2,500 | ₹2,000 | −20%, ticket-weighted |
| theatre | segment coverage | no tourist shows | Fort Kochi daily shows | +~₹2 cr GTV not in model (low online share) |
| fair | pax | 10,000 | ~3,000 | −70% for flea/food markets (valid only for beach/expo festivals); split the row |
| mid | all fields | 60/100/150 × 500/800/1,500 × ₹700/800/1,000 | — | Confirmed |
