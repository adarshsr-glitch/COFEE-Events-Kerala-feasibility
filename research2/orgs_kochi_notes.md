# Kochi creator-led workshop organisers: notes (16 Dec 2026)

## Method
~15 web searches (WebSearch) plus fetches of allevents.in/kochi/workshops, allevents.in/kochi/all, kochi2go.in weekend guide, nihshreyasa.com/schedule. One row per organiser in `orgs_kochi.csv`; venues used as organiser where the listing named no host. Nothing invented; blanks mean unknown.

## Sources: worked vs failed
- Worked (partly): allevents.in (dated, but no prices or organisers), kochi2go.in (dated, no prices), District (search finds individual event pages, but most carry Feb/Apr 2026 dates; the city workshop index URL returned 404), KonfHub (DevFest), Viator/Trodly/MindsetMingle (recurring tourist experiences, prices, no dated sessions), organiser sites (Art Planet, Photowant).
- Failed: BookMyShow, Insider, Skillbox, Townscript, Meetup, Eventbrite, Topmate returned no Kochi workshop results via search. Instagram is not indexed usefully: follower counts and DM+UPI organisers are essentially invisible to web search. The District city listing is client-rendered and could not be fetched.

## Counts (22 organisers; target of 80+ not met)
- By segment: 1 Arts/crafts 9; 2 Professional 1; 3 Tech 2; 4 Fitness/wellness 5; 5 Hobby 2; 6 Niche/heritage 3.
- By booking method: platform 6 (District 2, KonfHub, MindsetMingle, Viator, Trodly); own_site 6; dm_upi 1; unknown 9.
- Confidence: A 1, B 6, C 15.
- Active per the 90-day rule (dated session 17 Sep to 16 Dec, or upcoming): about 11. Repeat (2+ in 90 days): 1 (Loa Cafe, 6 sessions).

## Median price per segment (only where a price was seen; very thin)
- 1 Arts/crafts: ~₹1,300 (620, 900, 1,299, 1,500, 2,500)
- 3 Tech: ₹599 (DevFest regular; Tutorsbot ₹32k is outside the price cap)
- 5 Hobby: ₹4,999 (Photowant, n=1)
- 6 Heritage: ₹1,450 (Trodly, n=1)
- 2 and 4: no prices found

## Completeness judgement
Low. My guess is this captures roughly 10-20% of Kochi's real paid creator-led workshop supply, and most of what it misses is the long tail. Why:
1. Most Kochi hosts sell via Instagram posts + DM/UPI or Google Forms. Web search does not index those posts, so the dm_upi segment is almost missing (1 row).
2. District/BookMyShow/Insider city listings are JS-rendered; only stale individual pages surface in search.
3. Aggregators (allevents, kochi2go) list dates but not prices or hosts, so most rows are confidence C.
This is a floor, not a market size. Do not use the row count as a supply estimate. To get close to 80+ you need a manual pass: scroll District/BookMyShow Kochi "workshops" in the app, search Instagram hashtags (#kochiworkshop, #kochievents, #ernakulamworkshop) and accounts that repost events (e.g. Kochi event aggregator pages), and spend about 1 hour per segment. Studios worth checking first: Loa Cafe hosts, Art Planet, The Movement Hub, Nihshreyasa, pottery studios (Soil to Soul, Terracrafts), and Infopark tech communities.
