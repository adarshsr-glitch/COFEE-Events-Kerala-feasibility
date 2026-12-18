# Named Kerala event organisers COFEE Events could realistically win (as of 14 Dec 2026)

**Scope and method.** This file covers real, named organisers that sell paid tickets in Kerala, Kochi first. It does not repeat the market sizing, competitor or payments work in the earlier "COFEE Events Kerala viability" notes. Evidence comes from organiser websites, ticket pages (District, IndiaEve, Insider, Townscript, Skillboxes, KonfHub, AllEvents), city listing sites (kochi2go, trivandrum2go, eventsaroundme), trade and music press, and the earlier `events_snapshot.csv`, a scrape of BookMyShow, District and AllEvents Kerala listings taken on 11 Dec 2026. Rows built from that snapshot cite it by file name, because it stored no per-event URLs.

**Limits:**
- **Instagram did not load, and search snippets gave no follower counts.** Every follower field is "unknown".
- **Reddit cannot be searched** (the search tool blocks reddit.com), so these notes contain **no r/Kochi or r/Kerala evidence**.
- **Onmanorama and Quickerala pages returned HTTP 403.** Facts from them come from search snippets only.
- **IndiaEve** (indiaeve.com) appears often below. It is a regional Kerala ticketing platform and is counted as **non-incumbent**. "Incumbent" here means BookMyShow, District or Paytm Insider.
- **COFEE fit** = how likely COFEE is to win this organiser at 2% + 3%, UPI-first, with no consumer marketplace. It is a judgement made from the evidence in the row.

Full row data (all 15 fields) is in `organisers.csv` in this folder. The compact table below shows the decision-relevant columns.

---

## 1. Summary: which organisers did we find, and how many are winnable?

### Takeaway
I found **60 named organisers**:
- **38 in Ernakulam/Kochi**, 9 in Thiruvananthapuram, 7 in Kozhikode, 4 in Thrissur, 1 in Kottayam and 1 in Alappuzha.
- **22 are recurring (4+ paid events a year)**, and **18 of those are in Kochi**.
- **32 already use at least one non-incumbent channel**: Razorpay links, WhatsApp, own portal, Townscript, IndiaEve, KonfHub, Skillboxes, AllEvents, MakeMyPass, JotForm or OTAs.
- **21 were seen only on BookMyShow or District.** For 7, the ticketing channel is unknown.
- **No organiser in the main table shows an explicit "presented by" or exclusive deal.** Six were seen on only one incumbent platform. Organisers with explicit ties are listed separately in Section 4.

The best near-term targets are high-frequency, low-price, own-audience organisers in Kochi: comedy rooms, café workshop programmes, wellness and dance studios. The second group is run clubs and summits orphaned by Townscript's shutdown.

### Cited Findings

**Counts by segment (60 rows; one row per organiser; Mentalist Aathi is counted under comedy/stage):**
| Segment | Count | of which recurring (4+/yr) |
|---|---|---|
| Workshops / classes / wellness / dance | 9 | 7 |
| Music (festivals, series, collectives) | 8 | 3 |
| Comedy & stage (stand-up, mentalism) | 7 | 4 |
| Independent promoters (NYE, concerts) | 7 | 0 |
| Summits / meetups / conferences | 7 | 1 |
| Cultural (daily Kathakali/Kalari shows, heritage, lit/comic fests) | 6 | 4 |
| Fitness / running | 6 | 0 |
| Venues with paid nights (hotel, pub, café, comedy room) | 5 | 3 |
| DJ / nightlife promoters | 3 | 0 |
| College fests with paid passes | 2 | 0 |
| **Total** | **60** | **22** |

**Counts by district:** Ernakulam 38 (recurring 18) · Thiruvananthapuram 9 (recurring 2) · Kozhikode 7 (recurring 1) · Thrissur 4 (recurring 1) · Kottayam 1 · Alappuzha 1.

**Ticketing method (from row evidence):**
- **Uses a non-incumbent channel (32).** Examples: Spotlight Socials sells through BookMyShow *and* its own Razorpay link (rzp.io/l/SS-KOM), with a WhatsApp community for early birds ([Spotlight Socials](https://spotlightsocials.com/kochi-open-mics/)). Mentalist Aathi, Mahadevan, Dhanam Summit, Bhavaragam and Club Travalet use IndiaEve ([IndiaEve listings](https://www.indiaeve.com/search-public-events)). Indiegaga uses Skillboxes ([Skillboxes](https://skillboxes.com/events/indiegaga-trivandrum-2024)). GDG Cochin uses KonfHub ([KonfHub](https://konfhub.com/devfest-kochi-2024)). KSUM runs its own portal ([KSUM tickets](https://tickets.startupmission.in/huddle-global-2025)). Ragam 2026 uses MakeMyPass ([Wikipedia: Ragam](https://en.wikipedia.org/wiki/Ragam_(festival))). Kochi Dialogue uses JotForm ([JotForm](https://form.jotform.com/262303438484458)). Soles of Cochin runs its own race portal ([fatmarathoner](https://fatmarathoner.com/spice-coast-marathon-kochi/)).
- **Seen only on BMS/District (21).** Examples: Loa Cafe's 67 BMS workshop listings, YelloveOrbit, LITJAM (District, all editions), Radio Mango Spotlight, the daily Kathakali theatres.
- **DM + UPI / Google Form, confirmed (0 of 60).** No legitimate Kerala organiser was found publicly documenting a DM + UPI flow. Two pieces of indirect evidence:
  - trivandrum2go says TVM comedy open mics register performers "through the organiser's form or Instagram page" ([trivandrum2go comedy](https://trivandrum2go.in/events/comedy)).
  - Trivandrum Socials takes prebookings by 5 PM with no platform link ([SalsaVida](https://www.salsavida.com/event/india/kerala/trivandrum-socials/)).
- **Exclusive ties in the main table: 0 explicit.** Six were seen on one incumbent only (LITJAM, Radio Mango, Loa Cafe, YelloveOrbit, Chai Sutta Bar, NOIZZ). One has a non-incumbent specialist in place (Ragam/MakeMyPass).

**COFEE fit distribution:** High 11 · Medium-High 3 · Medium 30 · Low-Medium 13 · Low 3.

**Confidence distribution:** High 11 · Med 31 · Low 18.

**Most recurring organisers found (estimated events a year; method in CSV):**
- **Loa Cafe – Slow Burn Social Lounge:** 67 concurrent BMS workshop listings, ₹799–1,499; est. 270–400 sessions a year (`events_snapshot.csv`, 11 Dec 2026).
- **Kochi's three daily Kathakali/Kalari theatres** (Cochin Cultural Centre, Kerala Kathakali Centre, Kochi Folklore Odeum): ~300–350 shows a year each, ₹400–1,300 ([District, Cochin Cultural Centre](https://www.district.in/events/experience-kerala-kathakali-and-kalari-nov17-2026-buy-tickets)).
- **Spotlight Socials:** ~100 a year (weekly "Untested" plus monthly "Kochi Open Mics", ₹200–999) and the 10-show Kochi Comedy Festival 2026 at ₹499–1,800 ([Kerala Events](https://keralaevents.in/happenings/kochi-comedy-festival-2026/)).
- **Nihshreyasa (Fort Kochi):** 100+ a year (sound baths ₹1,499; meditations ₹499).
- **Holiday Inn Cochin:** weekly brunch at ₹2,356, plus NYE parties at ₹2,831–4,719.
- **Trivandrum Socials:** weekly, ₹499–599.

**Evidence of sell-outs or attendance (the only hard numbers found):**
- **Ocha Ed. 3:** nearly 10,000 attendees over two days ([Loudest](https://loudest.in/festivals/ocha-wraps-successful-third-edition-draws-nearly-10000-fans-across-two-days-in-kerala-18990.html)).
- **Kappa CULTR:** 12,000+ at an edition ([Homegrown](https://homegrown.co.in/homegrown-explore/kappa-cultrs-3rd-point-could-be-a-turning-point-for-keralas-electronic-music-scene)).
- **Indiegaga:** May 2022 and Jan 2023 sold out ([District](https://district.in/indiegaga-international-music-arts-festival-may8-2022/event); [Insider](https://insider.in/indiegaga-music-arts-festival-kochi-jan21-2023/event)).
- **LITJAM Kochi:** "After 7 sold out shows" ([District](https://www.district.in/events/litjam-kochi-a-live-music-jam-show-edition-8-nov29-2026-buy-tickets)).
- **Mentalist Aathi, Thrissur, 1 Feb 2026:** Platinum, Gold and Silver zones all sold out ([IndiaEve](https://www.indiaeve.com/event/mentalist-aathi's-insomnia-hello-thrissur)).
- **Kochi Duskathon 2018:** 1,200+ runners ([Sportskeeda](https://www.sportskeeda.com/running/kochi-duskathon-2019-guinness-world-record-attempt)).
- **Karupp Cypher:** 500+ rappers, beat-makers and filmmakers ([Homegrown](https://homegrown.co.in/homegrown-explore/karupp-cyphers-return-to-kochi-is-bringing-together-south-indian-independent-hip-hop)).

**Compact organiser table** (sorted by district, then segment; full fields in `organisers.csv`):

| # | Organiser | Segment | City | Est. events/yr | Observed prices | Ticketing today | COFEE fit | Conf. | Key source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Little Big Festival | College | Ernakulam / Kochi | 1 | 2025: Rs 199+; 2027: free | District (2025) -> IndiaEve free RSVP (2027) | Low-Medium | Med | [district.in](https://district.in/little-big-festival-apr5-2025/event) |
| 2 | Comedy Lounge | Comedy | Ernakulam / Kochi | unknown; est. 12-25 | unknown for own-branded shows (member shows at Spotlight Rs 299-499) | History: Insider (2021) -> IndiaEve -> BMS/Razorpay via Spotlight; bookings/enquiries by phone, WhatsApp, email | High | Med | [comedylounge.in](https://comedylounge.in/) |
| 3 | John Joe | Comedy | Ernakulam / Kochi | unknown | unknown | IndiaEve | Medium | Low | [indiaeve.com](https://indiaeve.com/event/snake-&-ladder-%E2%80%93-a-standup-special-by-john-joe) |
| 4 | Mahadevan A R ('MaHAHAdevan Live!') | Comedy | Ernakulam / Kochi; Thrissur | est. 6-10 | From Rs 499 | IndiaEve + District | Medium-High | Med | [www.indiaeve.com](https://www.indiaeve.com/event/mahahadevan-live!-malayalam-crowd-work-show) |
| 5 | Spotlight Socials | Comedy | Ernakulam / Kochi | ~100 | Untested Rs 200; open mic Rs 300; club shows Rs 399-999 (mostly Rs 499); festival Rs 499-1,800; early-bird tickets offered via WhatsApp community | BookMyShow + own Razorpay payment link (rzp.io/l/SS-KOM) + WhatsApp community for early bird; IndiaEve used for Kochi Comedy Festival opening night | High | High | [spotlightsocials.com](https://spotlightsocials.com/kochi-open-mics/) |
| 6 | Cochin Cultural Centre | Cultural | Ernakulam / Kochi | ~350 | Rs 400-1,300 | BookMyShow + District | Medium | High | events_snapshot.csv (BMS, 11 Dec 2026) |
| 7 | Kerala Kathakali Centre | Cultural | Ernakulam / Fort Kochi | ~300+ | Rs 500-750 | BookMyShow | Medium | Med | events_snapshot.csv (BMS, 11 Dec 2026) |
| 8 | Kochi Comic Con | Cultural | Ernakulam / Kochi | 1 | Rs 899 (2027) | District (2026) -> BookMyShow (2027) | Low-Medium | Med | [www.district.in](https://www.district.in/events/kochi-comic-con-2026-buy-tickets) |
| 9 | Kochi Folklore Odeum | Cultural | Ernakulam / Fort Kochi | est. 300+ | Rs 500-1,200 | BookMyShow + OTAs | Medium | Med | events_snapshot.csv (BMS, 11 Dec 2026) |
| 10 | The Kochi Heritage Project | Cultural | Ernakulam / Fort Kochi | est. 50+ walks | ~US$27-28 per adult (OTA price) | Townscript (now shut) -> OTAs (Pelago, Expedia) | High | Med | [www.townscript.com](https://www.townscript.com/e/paithrika-yogam-with-the-kochi-heritage-project-124423) |
| 11 | Kochi Duskathon (Joanns) | Fitness | Ernakulam / Kochi | 0-1 | unknown | Townscript (now shut) | Low | Med | [townscript.com](https://townscript.com/e/joanns-kochi-duskathon-sunset-beach-run-224104) |
| 12 | News18 Kerala - Nammude Run | Fitness | Ernakulam / Kochi | 1-2 | unknown | IndiaEve (2026) -> BookMyShow (2027) | Low-Medium | Med | [www.indiaeve.com](https://www.indiaeve.com/event/nammude-run-%E2%80%93-kochi-south-edition-2026) |
| 13 | Soles of Cochin Running Club | Fitness | Ernakulam / Kochi | 1 major race | HM Rs 1,500 early / Rs 1,750 later; 5K Rs 700 / Rs 800; Rs 150 off without T-shirt (third-party guide) | Own 'Soles of Cochin events portal' (no race-day registration); also on IndiaEve | Medium | Med | [fatmarathoner.com](https://fatmarathoner.com/spice-coast-marathon-kochi/) |
| 14 | Kappa CULTR (Mathrubhumi group) | Music | Ernakulam / Kochi; Kovalam | 2-4 | Phased tickets, 3-day and day passes, early bird for SHIFT; amounts not captured | Insider (2025); own website thekappa.com/shift (early bird) | Low | High | [homegrown.co.in](https://homegrown.co.in/homegrown-explore/kappa-cultrs-3rd-point-could-be-a-turning-point-for-keralas-electronic-music-scene) |
| 15 | Karupp Records (Karupp Cypher) | Music | Ernakulam / Kochi | ~1 | unknown | unknown | Medium | Low | [homegrown.co.in](https://homegrown.co.in/homegrown-explore/karupp-cyphers-return-to-kochi-is-bringing-together-south-indian-independent-hip-hop) |
| 16 | LITJAM (Kochi chapter) | Music | Ernakulam / Kochi | ~10-12 | Rs 349 (Ed. 8); 21+ | District (all Kerala editions). LITJAM Chennai earlier sold on Townscript | Low-Medium | High | [www.district.in](https://www.district.in/events/litjam-kochi-a-live-music-jam-show-edition-8-nov29-2026-buy-tickets) |
| 17 | Land of Amboo | Music | Ernakulam / Kochi | 1 | Rs 899-999 'from' (varies by listing) | BookMyShow AND IndiaEve simultaneously | Medium | Med | [www.indiaeve.com](https://www.indiaeve.com/search-public-events) |
| 18 | Radio Mango ('Radio Mango Spotlight' series) | Music | Ernakulam / Kochi | est. 6-12 | Rs 799; Rs 999 | BookMyShow | Low-Medium | Med | [kochi2go.in](https://kochi2go.in/events/music) |
| 19 | Saina Music Indie (with Pacayafog) - OCHA festival | Music | Ernakulam / Kochi | 1 festival a year | 2024: Rs 699 onwards; 2027: Rs 799 onwards | Insider (2024); 2027 platform not confirmed | Medium | High | [loudest.in](https://loudest.in/festivals/ocha-wraps-successful-third-edition-draws-nearly-10000-fans-across-two-days-in-kerala-18990.html) |
| 20 | Wonderwall Media Network (Indiegaga) | Music | Ernakulam / Kochi and Thiruvananthapuram | 1-3 | 2019: Rs 199-299; 2022: Rs 1,499 + GST; 2023: Rs 999 onwards | Insider/District (2019-2023) -> Skillboxes (TVM 2024) | Medium-High | High | [www.indiegaga.com](https://www.indiegaga.com/indiegaga) |
| 21 | Kalaaverse - The Creative Collective | Nightlife | Ernakulam / Kochi | unknown | Rs 949-999 | BookMyShow | Medium | Low | events_snapshot.csv (BMS, 11 Dec 2026) |
| 22 | Wrap Up Eventz and Production | Nightlife | Ernakulam / Kochi | unknown | Not shown on page | District ('Organized by') | Medium | Med | [www.district.in](https://www.district.in/events/the-cage-millennials-kochi-oct18-2026-buy-tickets) |
| 23 | All In Kochi (NYE festival brand) | Promoter | Ernakulam / Kochi | 1 | From Rs 499 | BookMyShow + District | Low-Medium | Med | [www.district.in](https://www.district.in/events/all-in-kochi-new-year-fest-2026-dec30-2026-buy-tickets) |
| 24 | Dhanam Business Summit (Dhanam Publications) | Summit | Ernakulam / Kochi | 1 | Delegate Rs 2,999-3,999 + 18% GST; stalls Rs 50,000-1,25,000 | IndiaEve | Medium-High | Med | [indiaeve.com](https://indiaeve.com/event/dhanam-business-summit-&-award-nite-2026) |
| 25 | GDG Cochin (DevFest Kochi) | Summit | Ernakulam / Kochi | 1 major + meetups | Paid; amount not captured | KonfHub | Medium | High | [konfhub.com](https://konfhub.com/devfest-kochi-2024) |
| 26 | Kerala Startup Mission (KSUM) | Summit | Ernakulam / Kochi; Thiruvananthapuram | est. 20+ | Huddle passes Rs 4,000-6,000 (2025) with coupon codes; Rs 7,000-9,000 listed for 2026 | Own portal ('Powered by Kerala Startup Mission') + Townscript + Google Forms | Low-Medium | High | [tickets.startupmission.in](https://tickets.startupmission.in/huddle-global-2025) |
| 27 | Kochi Dialogue | Summit | Ernakulam / Kochi | unknown | unknown | JotForm | Medium | Low | [form.jotform.com](https://form.jotform.com/262303438484458) |
| 28 | South India Media Summit | Summit | Ernakulam / Kochi | 1 | unknown | Townscript (now shut) | Medium | Med | [www.townscript.com](https://www.townscript.com/e/south-india-media-summit-2024-season-5-211013) |
| 29 | Commons (Panampilly Nagar) | Venue | Ernakulam / Kochi | unknown; est. 6-12 paid nights | Rs 499+ (comedian-set) | Ticketing done by the performer on IndiaEve | Medium | Low | [www.indiaeve.com](https://www.indiaeve.com/event/mahahadevan-live!-malayalam-crowd-work-show) |
| 30 | Holiday Inn Cochin | Venue | Ernakulam / Kochi | ~55-60 | Rs 2,356-4,719 | BookMyShow; AllEvents organiser page | Medium | Med | events_snapshot.csv (BMS, 11 Dec 2026) |
| 31 | Kerala Cafe, Fort Kochi | Venue | Ernakulam / Fort Kochi | 1-2 | unknown | Townscript (now shut) | Low-Medium | Med | [www.townscript.com](https://www.townscript.com/e/kerala-cafe-fort-kochi-onam-sadhya-2024-213030) |
| 32 | Millennials Restobar | Venue | Ernakulam / Kochi | unknown | unknown | ZillOut (venue bookings) + District (promoter nights) | Low-Medium | Low | [www.district.in](https://www.district.in/events/the-cage-millennials-kochi-oct18-2026-buy-tickets) |
| 33 | Chai Sutta Bar Kochi (The Canvas Club / The Playing Society / Sculpt & Soul) | Workshop | Ernakulam / Kochi | est. 20-50 | Rs 499 each | BookMyShow | Medium | Low | events_snapshot.csv (BMS, 11 Dec 2026) |
| 34 | Loa Cafe - Slow Burn Social Lounge | Workshop | Ernakulam / Kochi | est. 270-400 sessions | Rs 799-1,499 (couple terrarium Rs 1,499; Christmas lamps Rs 1,299) | BookMyShow | High | Med | events_snapshot.csv (BMS, 11 Dec 2026) |
| 35 | Nihshreyasa | Workshop | Ernakulam / Fort Kochi | est. 100+ | Rs 499-1,999; OTA ~US$30 / RM 121 | BookMyShow + District + OTAs (Expedia, Lokalee) + AllEvents | High | High | events_snapshot.csv (BMS, 11 Dec 2026) |
| 36 | Santhi School of Yoga & Vedanta Studies | Workshop | Ernakulam / Fort Kochi | ~12 cohorts | unknown | AllEvents listing (no ticket link) | Low-Medium | Med | [allevents.in](https://allevents.in/kochi/workshops) |
| 37 | Vichithra Chithrakari | Workshop | Ernakulam / Kochi | unknown | Rs 1,600 | BookMyShow + AllEvents | Medium | Low | [allevents.in](https://allevents.in/kochi/workshops) |
| 38 | YelloveOrbit | Workshop | Ernakulam / Kochi | est. 30-60 | Rs 799-1,999 | BookMyShow | High | Med | events_snapshot.csv (BMS, 11 Dec 2026) |
| 39 | The Atomic (Trivandrum) | Comedy | Thiruvananthapuram | unknown | Rs 499 | BookMyShow | Medium | Low | events_snapshot.csv (BMS, 11 Dec 2026) |
| 40 | ITEN Runners Club Trivandrum - Golden Peak Half Marathon | Fitness | Thiruvananthapuram | 1 | unknown | Townscript (now shut) | High | Med | [townscript.com](https://townscript.com/e/goldenpeakrun2025) |
| 41 | Young Indians Trivandrum (CII) - Kovalam Marathon | Fitness | Thiruvananthapuram | 1 | FM Rs 1,500; HM Rs 1,000; 10K Rs 750; 5K Rs 500; + 18% GST | Townscript (now shut) + IndiaEve | High | High | [www.townscript.com](https://www.townscript.com/e/kovalam-marathon-2026-040224) |
| 42 | Lazie India Magazine (International Indie Music Festival, Kovalam) | Music | Thiruvananthapuram | ~1 | unknown | unknown | Medium | Low | [www.thenewsminute.com](https://www.thenewsminute.com/kerala/international-indie-music-rocks-kerala-s-kovalam-five-days-169892) |
| 43 | Electro Cult | Nightlife | Thiruvananthapuram | 2 editions known | unknown | unknown (AllEvents listing, no ticket link) | Medium | Low | [trivandrum2go.in](https://trivandrum2go.in/this-week) |
| 44 | kanthari | Summit | Thiruvananthapuram | 1 | Rs 250 | BookMyShow | Low | Med | events_snapshot.csv (BMS, 11 Dec 2026) |
| 45 | Luxe Dance Studio | Workshop | Thiruvananthapuram | est. 12-24 | Rs 499; Rs 750 | BookMyShow | High | Med | events_snapshot.csv (BMS, 11 Dec 2026) |
| 46 | Marinas Indian Cooking Lessons Trivandrum | Workshop | Thiruvananthapuram | unknown; likely frequent | unknown | unknown | Medium | Low | [trivandrum2go.in](https://trivandrum2go.in/this-week) |
| 47 | Trivandrum Socials | Workshop | Thiruvananthapuram | ~50 | Rs 499-599; prebooking deadline 5 PM | Prebooking (channel not stated; no platform link) | High | Med | [www.salsavida.com](https://www.salsavida.com/event/india/kerala/trivandrum-socials/) |
| 48 | Ragam (NIT Calicut cultural fest) | College | Kozhikode | 1 | unknown | MakeMyPass (2026) | Low-Medium | Med | [en.wikipedia.org](https://en.wikipedia.org/wiki/Ragam_(festival)) |
| 49 | Kerala Literature Festival (DC Books) | Cultural | Kozhikode | 1 | unknown | IndiaEve | Low-Medium | Low | [www.indiaeve.com](https://www.indiaeve.com/event/kerala-literature-festival--delegate-entry) |
| 50 | Rotary (Rotary Dream Run Kozhikode) | Fitness | Kozhikode | 1 | Rs 637 | unknown (aggregator listing) | Medium | Low | [eventsaroundme.in](https://eventsaroundme.in/events-in-kozhikode) |
| 51 | Chorus Reflection (NYE concert series) | Promoter | Kozhikode | 1 | Rs 1,500 | IndiaEve (6.0) -> BookMyShow (7.0) | Medium | Med | [indiaeve.com](https://indiaeve.com/event/chorus-reflection-6-0) |
| 52 | HOLA (HOLA NYE) | Promoter | Kozhikode | 1 | Rs 799 | unknown (aggregator listing) | Medium | Low | [eventsaroundme.in](https://eventsaroundme.in/events-in-kozhikode) |
| 53 | MERGE FUTURE | Summit | Kozhikode | 1 | Rs 1,000 | AllEvents native ticketing | Medium | Med | [eventsaroundme.in](https://eventsaroundme.in/events-in-kozhikode) |
| 54 | Design Ashram | Venue | Kozhikode | est. 12+ paid events | Rs 599 (comedy) | IndiaEve (performer-listed); AllEvents | Medium | Med | [eventsaroundme.in](https://eventsaroundme.in/events-in-kozhikode) |
| 55 | Mentalist Aathi ('Insomnia') | Comedy | Thrissur; Thiruvananthapuram; Kozhikode; Kannur | est. 20-40 | Tiered seating Platinum/Gold/Silver; from Rs 1,000 (TVM), Rs 1,500 (Calicut), Rs 2,000 (Thrissur) | IndiaEve | High | High | [www.indiaeve.com](https://www.indiaeve.com/search-public-events) |
| 56 | Mentalist Anandhu ('The Secret Letter') | Comedy | Thrissur | unknown | Rs 2,000 | BookMyShow | Medium | Low | events_snapshot.csv (BMS, 11 Dec 2026) |
| 57 | Bhavaragam Musical Creations | Promoter | Thrissur | unknown | From Rs 1,500 | IndiaEve | Medium | Low | [www.indiaeve.com](https://www.indiaeve.com/search-public-events) |
| 58 | Trumpets (Thrissur NYE) | Promoter | Thrissur | 1 | Rs 1,500 | IndiaEve (2.0) -> BookMyShow (3.0) | Medium | Med | [indiaeve.com](https://indiaeve.com/event/trumpets-2-0) |
| 59 | NOIZZ Entertainment | Promoter | Kottayam / Kochi | unknown | unknown | District | Low-Medium | Med | [www.district.in](https://www.district.in/events/vineet-sreenivasan-live-in-kottayam-nov30-2025-buy-tickets) |
| 60 | Club Travalet | Promoter | Alappuzha | 1 | Rs 6,500 (IndiaEve); Rs 7,350 (BMS) / Rs 7,999 (District) if same event | IndiaEve (+ possibly BMS and District) | Medium | Low | [www.indiaeve.com](https://www.indiaeve.com/search-public-events) |
### Inferences
- **The winnable core is small, specific and concentrated in Kochi.** **10 organisers are both recurring and rated High or Medium-High fit; 7 of them are in Kochi.**
  - Kochi (7): Spotlight Socials, Comedy Lounge, Mahadevan A R, Loa Cafe, YelloveOrbit, Nihshreyasa, The Kochi Heritage Project.
  - Elsewhere (3): Mentalist Aathi, Luxe Dance Studio, Trivandrum Socials.
  - These organisers run many small, cheap events. On a ₹300–1,500 ticket, BMS/District buyer fees are a large share of the price, and the organiser already brings the audience.
- **Comedy is the clearest beachhead.** Spotlight Socials already does what COFEE would do (Razorpay link + WhatsApp community + early bird). It still lists on BMS, probably for reach. A pitch of "your own branded checkout, WhatsApp-first, cheaper than BMS for your regulars" maps directly onto how it already works.
- **Café workshop programmes are the largest volume pocket, but the riskiest.**
  - Loa Cafe's 67 concurrent listings and YelloveOrbit's 8 suggest BMS's Activities/Workshops vertical is a real discovery channel for them.
  - They may treat BMS as marketing, not only ticketing.
  - COFEE would need to win their repeat customers, not first-time discovery.
- **Daily cultural theatres are high-volume but tourist-led.** Their buyers arrive through OTAs (Expedia, Klook, Pelago) and hotels, so a UPI-first, no-marketplace tool fits them only for walk-in or WhatsApp sales.
- **One-a-year promoters are not first targets.** These are NYE brands, festivals and mall concerts. Many already switch platform between editions (see Section 3), which shows they are not locked. But each is one sale a year, and they want reach.
- **Running clubs and summits suit a "Townscript replacement" pitch.** Townscript is shut, and these organisers need GST invoices, categories and early-bird tiers, which COFEE's fee-collection background covers.

### Gaps
- **Instagram follower counts:** none could be retrieved. Instagram did not load, and no search snippet quoted counts for these handles.
- **Reddit (r/Kochi, r/Kerala):** not searchable with the tools available.
- **Venue capacities** for small rooms (Spotlight Socials, Commons, Watson's, Design Ashram, Loa Cafe) are not published. Earlier notes assume 80–200 for comedy rooms.
- **Kochi pottery/art studios, yoga studios, run clubs and open-mic hosts that sell only by Instagram DM** could not be found by web search. They are almost certainly under-represented here (see Section 2).
- **Organiser identity is ambiguous for some rows.**
  - Loa Cafe vs the workshop operator behind its listings.
  - Land of Amboo and All In Kochi (the promoter is not named).
  - Club Travalet vs the BMS/District Ramada Alleppey NYE listing (not confirmed to be the same event).
- **Excluded for lack of a named organiser or ticket evidence:**
  - "Run Club" at Marine Drive, Kochi (BMS Sports, ₹149 onwards, organiser not named).
  - Cake/baking classes at SRA 6, Sreemoolam Road, TVM (many AllEvents listings, host not named).
  - Damru "One Day in Kochi" (The Orb Restobar, ₹799+).
  - Vandora Winter Swag (₹999, BMS).
  - Summertide Music Fest, Kozhikode (₹250, year unknown).
  - The Week Half Marathon (Manorama-owned; ~3,000 runners).

---

## 2. How many recurring paid-event organisers exist in Kochi and in Kerala overall?

### Takeaway
**Base estimate: ~60 recurring (4+ a year) paid-event organisers in Kochi** (range 40–100), and **~120 in Kerala** (range 65–250). Of these, roughly **one in three is a realistic COFEE win**: **~20 in Kochi (13–33) and ~40 in Kerala (22–80)**. These are order-of-magnitude estimates built on stated assumptions, not counts.

### Cited Findings
- **Named recurring organisers found:** 22 in Kerala, 18 of them in Ernakulam/Kochi. See Section 1 and `organisers.csv`.
- **Kochi dominates Kerala event listings.** In the 11 Dec 2026 snapshot of Kerala listings on BookMyShow, District and AllEvents, Ernakulam had 316 of 532 (59%). Next were Alappuzha 55 (mostly duplicated NYE hotel packages), Thiruvananthapuram 49, Kozhikode 42 and Thrissur 21 (`events_snapshot.csv`, prior COFEE notes).
- **Small comedy is organised off-platform.** In TVM, "local collectives run open mics and line-up nights in cafes", and performers register "through the organiser's form or Instagram page" ([trivandrum2go](https://trivandrum2go.in/events/comedy)). This confirms an off-platform layer that listing scrapes miss.
- **Directory cross-check:** Dun & Bradstreet lists **289** companies in Kerala under "Promoters of Performing Arts, Sports, and Similar Events". This is a broad category that includes inactive and non-ticketing firms, and it excludes clubs, studios and informal collectives ([D&B](https://www.dnb.com/business-directory/company-information.promoters_of_performing_arts_sports_and_similar_events.in.kerala.html), via prior notes).

### Inferences
**Method (all inputs below are assumptions, marked A):**
1. **Start:** 18 named recurring organisers in Kochi.
2. **Coverage of platform-listed organisers.** BMS's Kochi listings were captured almost in full by the snapshot. District, IndiaEve and AllEvents were sampled through searches and listing pages, not crawled. I assume this research captured **60–80%** of recurring Kochi organisers who list on any platform (A).
3. **Share that never lists on any platform.** These organisers sell by Instagram DM + UPI, WhatsApp or forms: open mics, run clubs, studios, dance socials, pottery and yoga. I assume they are **30–60%** of all recurring organisers (A). Evidence: TVM open mics use forms/Instagram; Trivandrum Socials sells by prebooking with no platform link. I found zero Kochi run clubs or pottery studios with platform listings, even though both segments clearly exist.
4. **Overall coverage = (2) × (1 − 3):**

| Scenario | Coverage | Kochi estimate |
|---|---|---|
| High-coverage (gives the low estimate) | 0.75 × 0.6 ≈ **0.45** | 18 / 0.45 = **40** |
| Base | 0.65 × 0.45 ≈ **0.30** | 18 / 0.30 = **60** |
| Low-coverage (gives the high estimate) | 0.6 × 0.3 ≈ **0.18** | 18 / 0.18 = **100** |

5. **Kochi to Kerala.** Kochi has 59% of platform listings, but platforms over-represent Kochi. My own named list is also Kochi-heavy (82% of recurring), because the search started with Kochi. I assume Kochi holds **40–60%** of Kerala's recurring paid-event organisers (A). The 50% base sits between the 59% listing share and the larger populations of TVM, Kozhikode and Thrissur.

| Scenario | Calculation | Kerala estimate |
|---|---|---|
| Low | 40 / 0.6 | **≈ 67** |
| Base | 60 / 0.5 | **= 120** |
| High | 100 / 0.4 | **= 250** |

6. **Winnable share.** In the named list, 7 of 18 Kochi recurring organisers (39%) are rated High or Medium-High. I apply **~33%** to the totals: **Kochi ~20 (13–33); Kerala ~40 (22–80)**.

**Sanity check:** the high case (250) is just under D&B's 289 registered promoter companies, and that list excludes clubs, studios and collectives. So the high case is plausible but should not be exceeded without new evidence.

**Implication for the co-founder:** the reachable recurring base is **tens of organisers in Kochi, not hundreds**. Volume has to come from frequency: weekly comedy, daily or weekly workshops, weekly dance socials. A large organiser count will not be there.

### Gaps
- No platform publishes organiser counts by city. District, BMS and IndiaEve organiser-directory pages were not accessible or not crawled.
- The off-platform share (step 3) is the biggest uncertainty. A 2–3 hour manual Instagram hashtag and location sweep would narrow it: #kochiopenmic, #kochiworkshop, #kochirunners, #kochipottery, cafés tagged "Kochi". The tools here could not do that sweep.
- Organisers with 4+ events a year outside Kochi are under-sampled. Only 4 were found (Luxe Dance Studio, Trivandrum Socials, Mentalist Aathi, Design Ashram).

---

## 3. Switching signals: complaints, and organisers who changed platform

### Takeaway
**I found no public complaint by a Kerala organiser about fees, payouts or ticketing.** Reddit was not searchable, so this is not proof that none exist. The strong signals are behavioural:
- **Townscript has shut down.** That has orphaned a set of Kerala runs, summits, heritage events and workshops that used it.
- **9 named Kerala organisers have changed ticketing platform** between editions.

Organisers here move between platforms readily. Lock-in is low below the big-tour level.

### Cited Findings
**Forced switch: Townscript is no longer operational.** townscript.com now says "Townscript and Townhall services are no longer operational" (prior notes; [eChai summary](https://echai.ventures/startingup/r/townscript-notice-of-closure--t5-su-tools-mkt-r220)). Kerala organisers with Townscript history who therefore need a new tool:
- **Young Indians Trivandrum (Kovalam Marathon):** 2024 and 2026 on Townscript; 2026 also on IndiaEve ([Townscript 2026](https://www.townscript.com/e/kovalam-marathon-2026-040224); [IndiaEve](https://indiaeve.com/event/kovalam-marathon-2026)).
- **ITEN Runners Club (Golden Peak Half Marathon):** 2024 and 2025 on Townscript ([Townscript 2025](https://townscript.com/e/goldenpeakrun2025)).
- **The Kochi Heritage Project:** Paithrika Yogam on Townscript; walks now sold on OTAs ([Townscript](https://www.townscript.com/e/paithrika-yogam-with-the-kochi-heritage-project-124423); [Pelago](https://www.pelago.com/en/activity/pnvvpwie3-fort-cochin-heritage-tour-by-the-kochi-heritage-project-kochi)).
- **South India Media Summit, Season 5 (2024)** ([Townscript](https://www.townscript.com/e/south-india-media-summit-2024-season-5-211013)).
- **Kerala Cafe, Fort Kochi:** Onam Sadhya 2024 ([Townscript](https://www.townscript.com/e/kerala-cafe-fort-kochi-onam-sadhya-2024-213030)).
- **Other Kerala Townscript listings** (one-off or organiser not profiled): Fablab Kerala's 3D-printing workshop at KLF ([Townscript](https://www.townscript.com/e/3-d-printing-workshop-at-kerala-literature-festival-klf-141132)); Roots and Rhythms, Payyanur ([Townscript](https://townscript.com/e/roots-and-rhythms-032323)); Palakkad New Year Event 2026 ([Townscript](https://www.townscript.com/e/palakkad-new-year-event-2026-102212)); Tanjore painting master class, Kochi ([Townscript](https://www.townscript.com/e/tanjore-painting-workshop-by-nishitha-naidu-koc)); Resin master class by Affshana, Ernakulam ([Townscript](https://www.townscript.com/e/resin-master-class-by-affshana-koc)); Joann's Kochi Duskathon, dormant since 2019 ([Townscript](https://townscript.com/e/joanns-kochi-duskathon-sunset-beach-run-224104)).

**Voluntary platform changes between editions (observed):**
| Organiser | From | To | Evidence |
|---|---|---|---|
| Wonderwall Media (Indiegaga) | Insider/District (2019–2023) | Skillboxes (TVM, Dec 2024) | [Insider 2023](https://insider.in/indiegaga-music-arts-festival-kochi-jan21-2023/event); [Skillboxes 2024](https://skillboxes.com/events/indiegaga-trivandrum-2024) |
| Comedy Lounge | Insider (2021) | IndiaEve; then BMS/Razorpay via Spotlight | [Insider](https://origin.insider.in/straight-outta-kochi-oct17-2021/event); [IndiaEve](https://www.indiaeve.com/event/comedy-lounge-prime-time) |
| Chorus Reflection (Kozhikode NYE) | IndiaEve (6.0) | BookMyShow (7.0, NYE 2026) | [IndiaEve](https://indiaeve.com/event/chorus-reflection-6-0); `events_snapshot.csv` |
| Trumpets (Thrissur NYE) | IndiaEve (2.0) | BookMyShow (3.0, NYE 2026) | [IndiaEve](https://indiaeve.com/event/trumpets-2-0); `events_snapshot.csv` |
| Kochi Comic Con | District (Feb 2026) | BookMyShow (Jan 2027) | [District](https://www.district.in/events/kochi-comic-con-2026-buy-tickets); `events_snapshot.csv` |
| News18 Kerala – Nammude Run | IndiaEve (2026) | BookMyShow (Feb 2027) | [IndiaEve](https://www.indiaeve.com/event/nammude-run-%E2%80%93-kochi-south-edition-2026); `events_snapshot.csv` |
| Little Big Festival | District (2025, ₹199) | IndiaEve free RSVP (2027) | [District](https://district.in/little-big-festival-apr5-2025/event); [IndiaEve](https://www.indiaeve.com/search-public-events) |
| LITJAM (brand level) | Townscript (Chennai edition) | District (all current cities incl. Kochi) | [Townscript](https://www.townscript.com/e/litjam-chennai-music-jamming); [District](https://www.district.in/events/litjam-kochi-a-live-music-jam-show-edition-8-nov29-2026-buy-tickets) |
| Mathrubhumi Kappa CULTR | Insider (Jan 2025) | Own website for CULTR SHIFT (Nov 2026) | [Insider](https://insider.in/cultr-jan10-2025/event); [medianews4u](https://www.medianews4u.com/kappa-cultr-introduces-cultr-shift-in-kovalam-this-november/) |

**Multi-homing (selling on several channels at once):**
- **Spotlight Socials:** BMS + Razorpay link + WhatsApp + IndiaEve ([Spotlight Socials](https://spotlightsocials.com/kochi-open-mics/); [IndiaEve](https://www.indiaeve.com/event/kochi-comedy-festival-opening-night-show)).
- **Nihshreyasa:** BMS + District + OTAs.
- **Land of Amboo:** BMS + IndiaEve.
- **Mahadevan A R:** IndiaEve + District.
- **Cochin Cultural Centre:** BMS + District.

**Trust and fee-adjacent signals (not organiser complaints):**
- **Alboe By The Beach, Varkala:** the 2024 festival was cancelled one day before it started. Ticket buyers were promised refunds, although the Insider FAQ had said tickets were non-refundable ([Rolling Stone India](https://rollingstoneindia.com/varkalas-alboe-by-the-beach-cancelled-one-day-before-festival/amp)). The festival was ticketed on Insider ([Insider](https://insider.in/alboe-by-the-beach-vol1-feb9-2024/event)).
- **Kerala cyber police (Sep 2026)** warned about fake Instagram ticket pages that move buyers to WhatsApp, forms and UPI advances (prior notes, DEM-21). That is a buyer-trust headwind for "DM + UPI" organisers, and an argument for a verified checkout link.
- **Runner fee complaint:** a change.org petition, "Let passion decide who runs, not registration fees", complains about race fees from the participant side. Location and Kerala relevance not verified ([change.org](https://www.change.org/p/let-passion-decide-who-runs-not-registration-fees)).

### Inferences
- **Switching costs are low for Kerala's mid-size and annual organisers.** Nine named organisers changed platform between consecutive editions, and five multi-home. But 5 of those 9 moves went *toward* BMS or District (Chorus Reflection, Trumpets, Kochi Comic Con, Nammude Run, LITJAM), which suggests reach is what wins these organisers. COFEE, with no marketplace, should not expect to win annual promoters on price alone.
- **The Townscript shutdown is the most concrete, time-bound opening.** Kovalam Marathon (Sep), Golden Peak (Mar) and similar annual events will choose a new tool 2–4 months before race day. That makes Jan–Jul 2027 the outreach window.
- **IndiaEve is the regional incumbent COFEE actually meets in Kerala below BMS level.** It hosts comedians, mentalists, NYE events, runs and summits. Its organiser fees were not researched here and should be.

### Gaps
- No organiser quotes on fees, payout timing or platform service were found in press or on the open web. Reddit and Instagram comments were not reachable.
- Townscript's shutdown date, and where its Kerala organisers actually moved, is unknown.
- MakeMyPass (Ragam 2026's ticketing) could not be profiled. Its location, fees and college-fest share in Kerala are unknown.

---

## 4. Locked / not addressable organisers (excluded from the main table)

### Takeaway
At least 15 big Kerala event properties are not realistically winnable. The reasons are platform contracts, franchise or brand deals, media owners running their own ticketing, or national tours. All are listed with evidence below.

### Cited Findings
| Organiser / property | District | Why locked | Evidence |
|---|---|---|---|
| Kerala Blasters FC (ISL) | Ernakulam | League/club ticketing on District | ISL 2026-27 KBFC vs Punjab FC on District (`events_snapshot.csv`) |
| Kerala Cricket Association / BCCI internationals | TVM | Governing-body ticketing contracts; official-channel requirement | Kerala cyber police India–WI ODI ticket-scam warning, Sep 2026 (prior notes, [Onmanorama](https://www.onmanorama.com/sports/cricket/2026/09/25/kerala-cyber-cops-warn-online-cricket-ticket-scam-india-vs-windies-odi.html)) |
| Kerala Super League | Multiple | League-level ticketing (excluded per brief) | not researched further |
| Sunburn Reload / Sunburn Select (franchised NYE and pool parties) | Kochi, TVM, Kozhikode | National franchise sold through Quickerala/BMS/IndiaEve; hotel partner sells under brand terms | [Quickerala](https://www.quickerala.com/events/sunburn-reload-kochi-ft-19-26/157); `events_snapshot.csv` (BMS Sunburn Reload NYE 2027 Kochi, ₹999) |
| Shreya Ghoshal "Unstoppable India Tour", Kochi, 7 Mar 2027 | Ernakulam | National tour on District | [District](https://www.district.in/events/music-in-kochi-book-tickets) |
| Fever "Candlelight" (Le Méridien Kochi) | Ernakulam | Sold only through Fever's own app/site | Prior notes ([Fever newsroom](https://newsroom.feverup.com/en-IN/262081-candlelight-s-valentine-s-day-special-brings-a-romantic-experience-to-kochi-on-14th-february/)) |
| Federal Bank Kochi Marathon | Ernakulam | Title-sponsored; on District | [District](https://www.district.in/events/federal-bank-kochi-marathon-2027-buy-tickets) |
| SBI Green Marathon (TVM) | TVM | National series on District | [District](https://www.district.in/events/sbi-green-marathon-s7--trivandrum-buy-tickets) |
| Climate Awareness Run India (Kochi) | Ernakulam | National series on District + BMS | [District](https://www.district.in/events/climate-awareness-run-india-2027-kochi-jan16-2027-buy-tickets) |
| Kochi-Muziris Biennale | Ernakulam | Excluded per brief (foundation-run) | not researched |
| Wonderla Kochi (incl. NYE) | Ernakulam | Listed company, own ticketing + BMS/District | `events_snapshot.csv` |
| Royal Enfield HunterHood (Kochi, 8 Aug 2026) | Ernakulam | Brand-owned property, ticketed on District | [District](https://www.district.in/events/hunterhood-kochi-2026-buy-tickets); [Autocar Pro](https://www.autocarpro.in/news/royal-enfield-hunterhood-brings-street-culture-festival-to-kochi-134012?amp=1) |
| Malayala Manorama events (Hortus, The Week Half Marathon, Sampadyam summit) | Kochi + | Owner runs its own ticketing platform (Quickerala) | [Quickerala The Week Marathon](https://www.quickerala.com/events/the-week-marathon/145); [Onmanorama Hortus](https://www.onmanorama.com/news/kerala/2026/10/23/manorama-hortus-2026-registration.html) |
| Vineeth Sreenivasan "Anuragathin Velayil" Kochi, 27 Dec 2026 | Ernakulam | Ticketcookie is the presenter (platform-promoter tie) | Prior notes ([Onmanorama](https://www.onmanorama.com/entertainment/music/2026/12/11/vineeth-sreenivasan-to-perform-live-in-kochi-on-december-27.html)) |
| Laetitia Events (The OG Show by M.G. Sreekumar, Calicut Trade Centre, 13 Dec 2026) | Kozhikode | Tickets "exclusively on BookMyShow" | [eventsaroundme](https://eventsaroundme.in/event/5044f994-2daf-4248-ba74-ddb2cf45cc91) (snippet) |
| National touring comedians (Kanan Gill, Vir Das, Rahul Subramanian) | Kochi | National promoters' platform deals; Kochi is one stop on the tour | [kochi2go](https://kochi2go.in/events/comedy); `events_snapshot.csv` |
| Sargaalaya / DTPC events (Mavelicuz, FESTOPIA) | Kozhikode | Government body; District for Mavelicuz | [District](https://www.district.in/events/mavelicuz-2025-sargalaya-sep1-2025-buy-tickets) |

### Inferences
- **These properties drive most of Kerala's headline GMV**, but each is controlled by a league, brand, national promoter or a media house with its own ticketing. Fee level is not what decides their platform. COFEE should leave them out of its pipeline and its revenue model.

### Gaps
- Contract terms (exclusivity length, minimum guarantees) were not visible for any of these properties. "Locked" is inferred from presenter text, a single-platform pattern, or ownership.
