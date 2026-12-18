# Bengaluru creator-led workshop organisers: sample notes (16-17 Dec 2026)

## Method
WebSearch (about 25 queries) and WebFetch on aggregator and listing pages. Rows are organisers, or the host named on the listing where the platform hides the organiser. Values are blank when the source did not show them. Window: dated paid events from 17 Sep 2026 to 16 Dec 2026, or listed as upcoming now.

## Result: 73 organisers, not the 150 targeted
| Segment | n | Median low-end price (INR, A/B rows only) |
|---|---|---|
| 1 Arts/crafts | 32 | ~1,500 (n=25 priced) |
| 2 Professional | 6 | ~1,000 (n=3; weak) |
| 3 Software/tech | 6 | ~1,850 (n=2; weak) |
| 4 Fitness/wellness | 7 | n/a (only 1 priced: 499-1,499) |
| 5 Hobby (food, coffee, photo, dance) | 14 | ~2,500 (n=8) |
| 6 Niche (improv, walks, tastings) | 8 | ~1,200 (n=6) |

- Booking method: platform 39, own_site 23, unknown 11. No google_form, dm_upi or payment_link rows were found, because search does not reach Instagram-only sellers. This is a known bias.
- Confidence: A 31, B 15, C 27.
- Instagram followers: none captured, because Instagram is not readable through fetch.

## Sources: what worked and what failed
- Worked: ohblr.in/events-in-bengaluru (392 events listed, updated 17 Dec 2026; the best single source), District /activities/ category pages (show only the first 12 listings), inblr.today/events, oazis.app event pages, allevents.in/bangalore/workshops and /classes (15 listings per page, mostly without prices), organiser websites.
- Failed: bookmyshow.com (fetch blocked); skillboxes.com (page rendered by JavaScript, empty); townscript.com (the service is discontinued); district.in/events listing (geolocated to Delhi); oazis city page (empty); Meetup and Topmate (search found only scattered pages); Instagram (no access).

## Total-market estimate per segment (weak; proxy-based)
No platform exposed a category total. The proxy is the ohblr.in aggregate (392 Bengaluru events on 17 Dec 2026, https://ohblr.in/events-in-bengaluru/). The first ~200k characters of that page held about 95 workshop/class listings, roughly 25% of all events.
- Many listings come from one operator. On 26 Dec, about 48 Church Street Social formats belong to one unnamed operator, and Arihant Studio lists 15. Distinct organisers are therefore about 1 per 3-4 listings. Platform-listed active organisers in a 2-4 week window ≈ 95 / 3.5 ≈ **25-35**. Only part of our sample is visible at any one time.
- Scale-up (assumption, labelled): visible platform organisers make up perhaps 30-50% of active paid organisers. The rest are studios with their own sites and Instagram/DM sellers. Over a 90-day window, turnover multiplies distinct organisers by about 2-3.
  - Arithmetic: 30 visible × 2.5 (90-day turnover) ÷ 0.4 (platform share) ≈ **190 organisers** (range 100-350).
  - Split by sample shares (seg 1 44%, seg 5 19%, seg 6 11%, seg 4 10%, seg 2 8%, seg 3 8%): about 85 / 35 / 20 / 20 / 15 / 15.
- The sample-to-market factor is about 190 / 73 ≈ 2.6x, with a wide range (1.4x-4.8x). Segments 2-4 are under-sampled the most: tech and professional work runs on Meetup, Luma and KonfHub, and fitness on Instagram and studio apps. Treat their totals as floors.

## Completeness judgement
- Segment 1 (arts/crafts in cafes and bars) is well covered and is clearly the densest. It is mainly District-listed, and the operators often run multiple venues, so it is not one creator per listing.
- Segments 2, 3 and 4 are poorly covered: few prices, many C rows.
- Instagram/DM sellers, the core of the "creator-led" thesis, are almost entirely missing. To close the gap you need manual Instagram and Topmate sampling, or District/Skillbox data from a logged-in browser.
- Exclusions: Byg Brewski gingerbread (Rs 295, below Rs 300), Fabelle/ITC (corporate), Learners Ink (Rs 1.89 lakh, above Rs 10,000), GHCI and Bengaluru Tech Summit (large conferences), free events (Lavonne, eMexo, Jatre), and listings dated outside the window.
- Possible duplicates: the LetsGetaway row merges its Kaavu and URU venues, but CBD and Story Coffee rows may be the same operator. "Host" rows (Blue Tokai, Third Wave, Costa) may be one third-party operator.
