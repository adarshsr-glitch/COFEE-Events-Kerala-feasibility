# Metro organiser sample: Delhi NCR, Mumbai, Hyderabad (desk check, 16-17 Dec 2026)

## Method
- Sources fetched 17 Dec 2026: District category pages (workshops, fitness) per city, Allevents "workshops" pages per city, and about 10 targeted web searches (pottery, crafts, wellness, masterclass, tech, dance, baking). Skillboxes city page returned no content (JS-rendered). Insider now redirects to District.
- One row per organiser. Where a listing named only a venue, the row is labelled "host unnamed @ venue". The venue is not assumed to be the organiser. Price, date and follower fields are blank where not seen. No Instagram follower counts were collected.
- Excluded: marathons and walkathons (District "fitness" pages are almost all large runs), expos, conferences, parties, free events and college-hosted courses.

## Result: target missed
The target was ~50 organisers per city. The sample has **Delhi 20, Mumbai 18, Hyderabad 18**. Of these, only 9, 11 and 3 rows are grade A (listing shows price and date). Treat this as a qualitative sample, not a census.

| Segment | Delhi | Mumbai | Hyderabad |
|---|---|---|---|
| 1 Arts/crafts | 13 | 7 | 9 |
| 2 Professional masterclass | 1 | 1 | 0 |
| 3 Software/technical | 0 | 1 | 1 |
| 4 Fitness/wellness | 2 | 3 | 2 |
| 5 Hobby learning | 1 | 3 | 5 |
| 6 Niche creator-led | 3 | 3 | 1 |

Booking method: 54 of 56 rows are platform-listed (District, Allevents, HappeningNext, Unstop) and 2 are unknown. This is **selection bias**: the method only finds organisers who are already on a platform. DM/UPI and Google Form organisers, the ones CoFee would target, are invisible to this method. Finding them needs Instagram-level search.

Median listed price (grade A/B rows only, small n):
- Seg 1: Delhi about ₹499-699 (SOL Garden Cafe, Costa, Weaving Homes, ClayTherapy ₹1,499). Mumbai about ₹999-1,200 (Mixsy, Hitchki, Meeraya). Hyderabad about ₹599-899 (Third Wave Coffee series).
- Seg 4: Delhi ₹1,100 (n=1). Mumbai ₹750-2,100 (n=2).
- Seg 5: Hyderabad ₹1,999 (n=1).
- Seg 6: ₹550-2,200 (n=4).
- Seg 2/3: too few rows to state.

## Total-market estimate: not possible from these pages
- District category pages (for example https://www.district.in/events/workshops-in-mumbai-book-tickets, .../workshops-in-delhi-ncr-book-tickets, .../workshops-in-hyderabad-book-tickets, fetched 17 Dec 2026) render exactly **12 cards each**. That is a page cap, not a count, and no total is shown.
- Allevents Mumbai and Hyderabad workshop pages show about 15 cards each with no total. Allevents Delhi mixes expos and parties.
- **No sourced total-organiser count exists for any city or segment.** Scale-up arithmetic (sample ÷ coverage) cannot be done honestly without a coverage ratio.
- One qualitative signal does hold: in all three cities, the visible District workshop inventory is dominated by **one or two operators running many SKUs at chain cafe venues**: SOL Garden Cafe in Delhi, Third Wave Coffee in Hyderabad, and Mixsy, Hitchki and Rude Lounge in Mumbai. These are not long-tail individual creators. Platform-listed supply is therefore concentrated, and probably already sits on District at whatever fee District charges.

## Completeness judgement
- This is low coverage, perhaps a small fraction of active organisers. It is biased toward arts and crafts and toward platform-listed operators.
- Segments 2 and 3 are near-absent because those organisers use Luma, Meetup, Topmate or their own sites, which were not crawled.
- To settle the total-market question: (1) count organisers via District's per-city search API or a browser scroll of the full listing; (2) pull Luma and Meetup city calendars for segments 2-3; (3) run an Instagram hashtag sample (#mumbaiworkshops etc.) to measure the off-platform DM/UPI share.
- Until then, do not use these files to claim that metro supply "scales" by a given multiple over Kerala.
