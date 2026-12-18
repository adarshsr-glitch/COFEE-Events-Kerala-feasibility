# Monthly seasonality index: paid creator-led workshops (5 cities x 6 segments)

File: `seasonality.csv` (city, segment, month, index, basis, confidence). The index averages 1.00 over 12 months for each city and segment.

## Read this first: what the evidence is and is not
- **Every row is `basis=calendar`.** None of these indices was measured from listings or search data. Each is an **assumption** built from dated calendar drivers (section C) and directional qualitative evidence. Confidence is **low** everywhere except Fitness in January (**med**), where the New Year effect has published support [5].
- **(a) Listing-date counts were not obtained.** Meetup's city search shows only upcoming events, with no past-event counts by month [7]. I did not get usable archives from Allevents, Townscript, Insider/District or Eventbrite in this pass. No counts are reported, and none were invented.
- **(b) Google Trends was not obtained.** A direct fetch of the Trends API was refused (HTTP 400). I found no published India monthly Trends series for "pottery workshop", "cooking class", "AI workshop" or "workshop Kochi". The only Trends evidence found is a secondary analysis of yoga searches (below) [5], and it does not cover India.
- **(d) Industry data has no monthly breakdown.** BookMyShow's year-end reports give annual totals only: 30,687 live events in 2024 and more than 34,000 events in 2025 (+17%). They give one peak day, 1 Nov 2024, when 2.3M tickets were sold, but that day was driven by concerts and is not relevant to workshops [3][4]. The BookMyShow / EY-Parthenon report sizes the live-events market at Rs 13,000 cr, with no monthly figures [6].
- **To raise confidence, the data needed is:** (1) Google Trends CSV exports for 2023–2026, India and Kerala/Karnataka/Maharashtra/Delhi/Telangana, for the listed terms. These are pulled manually in a browser; it takes about 30 minutes. (2) Monthly counts of past workshop listings from Allevents city pages or District/Insider "workshops" category archives. (3) CoFee's own event-module data by month, if any institutes run paid workshops.

## Segment base shapes (before city adjustments) and reasoning
1. **Arts/crafts.** Peaks in May (school vacation: kids' and family workshops) and Nov–Dec (holidays, gifting crafts). Dips in March (exams, fiscal year end) and July (monsoon).
2. **Professional masterclasses.** Peaks in Jan–Feb (new-year upskilling, and budgets before fiscal year end). Dips in March (fiscal close), Oct–Nov (Diwali, 28–29 Oct 2027) and December (holidays).
3. **Software/technical.** Similar to masterclasses but flatter. The Jul–Sep plateau assumes students are back in college and hiring cycles are under way. Dips in March and December.
4. **Fitness/wellness.** Peak in January from New Year resolutions (**med** confidence). A June bump around International Yoga Day (21 June). One Trends analysis reports that yoga search spikes moved from January to June after 2015 [5]. **Disagreement:** that source says yoga peaks in June while gyms peak in January. I kept both peaks rather than averaging them, with January higher. This is not verified for India.
5. **Hobby learning (cooking, photography, music).** Peaks in May (vacation) and Nov–Dec (festive season, Christmas baking). Dips in March (exams).
6. **Niche experiences (walks, retreats).** Strongly weather-driven: peaks Oct–Feb, troughs Apr–Jun (heat, then rain).

## City adjustments (multipliers on the base shape, then renormalised)
- **Kochi.** Jun–Aug ×0.88 for arts, hobby and fitness, and ×0.8 for niche (Southwest monsoon, roughly June to September). Sep ×0.9 for arts, hobby and niche (Onam, Thiruvonam on 12 Sep 2027 [1][2]; household spending goes to the festival). Apr–May ×1.08 for arts and hobby (Kerala school vacation, roughly April to May). Dec ×1.1 for niche (tourist season; Kochi-Muziris Biennale years). The result is the strongest swing of any city: niche runs from 0.59 in June to 1.51 in December.
- **Mumbai.** Jul–Aug ×1.35 for niche. **This conflicts with the generic "monsoon = trough" rule:** monsoon treks in the Sahyadris are a peak product around Mumbai and Pune. Arts and hobby are ×0.93 in Jun–Aug (commuting in heavy rain).
- **Bengaluru.** Mild climate, so few adjustments. Jul–Aug ×1.1 for niche (Western Ghats monsoon treks).
- **Delhi NCR.** May–Jun ×0.85 for fitness and niche (heat above 40°C). Nov ×0.9 (smog). Jan–Feb ×1.05 for niche (best walking weather).
- **Hyderabad.** Feb–Mar ×0.95 across segments (Ramadan, roughly 8/9 Feb to 9/10 Mar 2027; sources differ by 1–2 days [1]). Apr–May ×0.85 for niche (heat).

## Calendar drivers, 2027 (sourced where noted, otherwise standard knowledge to be verified)
- Ramadan: about 8–9 Feb to 9–10 Mar 2027; sources differ [1].
- Onam (Thiruvonam): 12 Sep 2027 [1][2].
- Diwali: 28 Oct (Drik Panchang) or 29 Oct 2027 (Calendarific / officeholidays); sources differ [1][8].
- Board exams: CBSE about mid-Feb to early April. Kerala SSLC and Plus Two: March. *Not sourced in this pass.*
- Summer vacation: Kerala about April to May; Karnataka about mid-April to end of May; Delhi about mid-May to June; Maharashtra about May; Telangana about late April to mid-June. *Not sourced in this pass.*
- Monsoon: Kerala from about 1 June to September; Mumbai mid-June to September; Bengaluru June to October, moderate.
- Fiscal year end on 31 March: corporate L&D budgets are spent in Jan–Feb and frozen in March. College odd semester starts Jul–Aug; even semester starts in January.
- Wedding season: Nov–Feb (peaks Nov–Dec). This is an assumed mild dampener on weekend availability. Not modelled separately.
- Christmas and New Year: peak for niche and hobby in the last two weeks of December, then a fitness surge in January.

## How to use these numbers
Treat these indices as directional shape only. At low confidence, a plausible error is ±0.15–0.25 on any single month, larger for niche. Do not let these indices drive the monthly run-rate in the model until Trends or listing data replace at least the Kochi rows.

### Interaction with the churn model
The projection model (`model_v2.py`) applies seasonality to GMV but uses a flat monthly churn rate year-round. In reality, the two effects are linked: organisers "churn" (go dormant) during low-season months and return during high-season months. The current model double-counts the seasonal effect — once through the seasonality index (reducing GMV) and again through churn (permanently removing organisers who are actually just dormant). This makes the monsoon months (Jun–Aug) look worse in the projection than they would be in practice, and it suppresses the recovery in the following peak season. See the churn note in `funnel_benchmarks.md` for the recommended fix.

## Sources
1. [calendarific.com: India holidays 2027](https://calendarific.com/holidays/2027/IN); also [truecalendar 2027](https://truecalendar.com/public-holidays/india/2027)
2. [Prokerala: Onam 2027](https://www.prokerala.com/festivals/onam.html)
3. [Business Today: BookMyShow 2024 report](https://www.businesstoday.in/technology/news/story/from-pushpa-2-to-coldplay-a-blockbuster-year-of-cinematic-and-live-experiences-bookmyshow-2024-report-458334-2024-12-24)
4. [Business Today: BookMyShow 2025 report](https://www.businesstoday.in/amp/lifestyle/news/story/india-turned-entertainment-into-a-lifestyle-choice-in-2025-bookmyshow-report-506151-2025-12-10)
5. [Substack: Yoga as India's soft power (Trends analysis)](https://tapen.substack.com/p/yoga-as-indias-soft-power)
6. [EY: BookMyShow–EY-Parthenon live events report, Mar 2026](https://ey.com/en_in/newsroom/2026/03/india-s-13-000-crore-live-events-market-fuels-shift-to-experiential-marketing-bookmyshow-ey-parthenon-report)
7. [Meetup Bangalore workshop search (upcoming only)](https://www.meetup.com/find/?location=in--Bangalore&source=EVENTS&keywords=workshop)
8. [Drik Panchang Malayalam calendar 2027](https://www.drikpanchang.com/malayalam/calendar/malayalam-calendar.html?year=2027); [officeholidays India 2027](https://www.officeholidays.com/countries/india/2027)
