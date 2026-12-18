# Plan for Cursor: COFEE Events dashboard v5 (Kochi + Bengaluru, three price bands)

**Repo:** `COFEE-Events-Kerala-feasibility/` (branch `bottom-up-revenue-model`, commit `381678e`)
**Deliverable:** an updated `cofee-skill-events/dashboard.html` that a reader with no context can follow in a meeting, driven by a new model with three price bands and a 24-month month-by-month projection for Kochi and Bengaluru.
**Audience of the dashboard:** Prashanth (decision-maker). It must survive a sceptical CFO reading.

---

## 0. Rules that apply to every step (do not break these)

1. **Kochi and Bengaluru only.** Remove Hyderabad, Delhi NCR and Mumbai from every number, chart, table, KPI and text. Do not keep a "5-city" total anywhere.
2. **Keep the dashboard's existing design.** Same sidebar, tabs, KPI cards, `.card` / `.grid` / `.tbl` / `.pill` / `.tag` classes, Chart.js charts and donut charts. Change content and charts, not the visual language. Do not turn it into a text-heavy page.
3. **Every number carries a label:** `Counted` (from a listing or source, with a link), `Benchmark` (published figure from elsewhere, with a link) or `Assumption` (ours, with the range tested). Hovering or clicking a number shows its source.
4. **Fees:** the organiser fee is inside the ticket price; the buyer fee is added on top. Payment cost = 1.95% of what the buyer pays (Cashfree published rate). COFEE keeps = org fee + buyer fee − 1.95% × (1 + buyer fee). At 3% + 3% that is 3.99%.
5. **Costs are shown separately from revenue.** Never net fees against spending in a chart or a KPI.
6. **No sales team.** Acquisition is digital and referral only. Cost to win an organiser is a labelled input.
7. **Never use CoFee's existing 2,000+ institute customers to inflate market size.**
8. **The best case stays labelled "Best case (unlikely)".** The conservative case must not stack every worst value at once.
9. **Single source of truth.** All numbers come from one model's JSON. No hard-coded figures in the HTML.

---

## 1. Decisions taken, and the risk on each (read before building)

The user asked for higher volume, lower prices, three price bands and faster organiser switching. The evidence supports some of that and contradicts some of it. Build what was asked, but carry these caveats into the dashboard text.

| Request | What the data says | How to build it |
|---|---|---|
| Kochi median price is too high; many events are under ₹500 or ₹1,000 | **Correct.** In 319 Kochi listings (`research_notes/COFEE Events Kerala viability/events_snapshot.csv`, captured 11 Dec 2026), the median paid ticket is **₹899**, against the ₹1,100 used now (which rested on only 6 workshop prices). | Use the full Kochi listing data, banded (section 2). |
| A lower median means more revenue | **No.** A lower price per ticket means less revenue per ticket. Any extra revenue has to come from more tickets per event and more organisers. | Show this explicitly in the band comparison chart (revenue per event by band). |
| Target bigger, moderately priced concerts that are not on BMS or District | **Mostly contradicted.** BMS and District carry ~83% of Kochi listings (BMS ~167, District ~99 of 319). In the ₹1,500+ band, 38 of 43 priced listings are on BMS or District. Events *outside* those platforms do exist (44 AllEvents listings with no ticket link) but have no price or crowd data. | Make "share of each band not locked to BMS/District" its own labelled input per band. The ₹1,500+ band gets a **low** open share by default. Add a research task (R3) to size the off-platform segment. |
| Organisers will switch to COFEE because of the undercut, so conversion should go up | **Unproven.** BMS and District publish no organiser commission (District's terms say it is set per contract). We cannot yet show what organisers pay today, so we cannot show how big the undercut is. They also bring the buyers; COFEE does not. | Conversion per band is a toggle with three levels. The dashboard always shows "conversion needed to break even" next to "conversion assumed", so a higher assumption is visible as a bet. |
| More tickets per event, based on research | **Only where sourced.** We have crowd data for very large events (cricket 35,000; KBFC 3,000–16,000) but almost none for small and mid events. | Tickets per event per band = venue capacity × share sold. Every capacity needs a source (research task R2). Until then, label it as an assumption with a range. |
| 4.8 organisers onboarded in year 1 is too low | 4.8 is the conservative Kochi case; base is 9.1. The base case is low because only 61 workshop organisers were targeted. | Widening scope to all event types (three bands) raises the pool. Recount the pool (R1). Do not raise conversion just to raise the count. |

**Show this in the dashboard:** one "What would have to be true" card per city, listing the conversion, tickets per event and open share the base case needs to break even, next to what each band assumes.

---

## 2. Three price bands, not one weighted average

Kochi bands from `events_snapshot.csv` (Ernakulam rows, priced listings, `price_min`):

| Band | Price range | Kochi listings | Median price | Mostly |
|---|---|---|---|---|
| Low | under ₹500 | 44 | ₹400 | sports and fitness, stand-up, small parties |
| Mid | ₹500–1,499 | 153 | ₹899 | arts and crafts workshops, theatre, culture |
| High | ₹1,500 and over | 43 | ₹2,500 | New Year's Eve, parties, concerts |

**Caveats to show on the dashboard:**
- This is one day's snapshot and is December-heavy (238 of 319 events in Dec 2026), so New Year's Eve inflates the High band. R4 fixes this.
- Bengaluru has only a workshop sample (`research2/orgs_bengaluru.csv`, n=45, median ₹1,399). It needs the same all-events snapshot (R5) before its bands are real. Until then, use Kochi's band shares with Bengaluru's prices, flagged "not yet measured".

**Per band, per city, the model takes these inputs:**

| Input | Label today | Where it comes from |
|---|---|---|
| Organisers in the band | Assumption, until R1 | Distinct organisers in listings ÷ estimated listing coverage |
| Share not locked to BMS/District (open to COFEE) | Assumption, until R3 | Listing platform mix + off-platform count |
| Conversion of targeted organisers (3 levels) | Assumption | Toggle: conservative / base / best (unlikely) |
| Events per organiser per month | Counted floor + assumption | Listings per organiser over the R4 window |
| Tickets per event = venue capacity × share sold | Assumption, until R2 | Venue capacities with sources |
| Median ticket price | Counted | Band median from listings |
| Seasonal factor by month | Assumption, until R4 | `research2/seasonality.csv` now; the R4 panel later |

**Never average the bands into one "per organiser" figure.** Each band projects on its own, and the city total is the sum of the three bands. The weighted average is only ever shown as a derived result, labelled as such.

---

## 3. Research tasks (do these first; each replaces a number in the model)

- **R1. Count Kochi and Bengaluru organisers by band.**
  - **Method:** collect distinct organisers from BMS, District, AllEvents, Insider and Instagram event pages over 4–8 weeks.
  - **Dedupe:** use the two-list (capture-recapture) method already set up in `research2/capture_recapture_kochi.csv` (Chapman estimator in `research2/model_v4.py`).
  - **Output:** `research2/organisers_by_band.csv` with city, band, organiser, platforms and source URL.
  - **Gap:** only 14 distinct organisers are named in today's Kochi snapshot, so this count is the biggest missing number.
- **R2. Tickets per event by band.**
  - For each band, list 10+ Kochi venues actually used: cafés and studios, halls and auditoria, open grounds and resorts.
  - Record the published capacity and source URL for each.
  - Add any reported attendance or sell-out evidence (e.g. IndieGaga sold out, 13AD sold out; see `research_notes/COFEE Events Kerala viability/demand_organisers_consumers.md` DEM-27/28).
  - **Output:** `research2/venue_capacity.csv`.
  - **Model input:** tickets per event = median capacity × share sold (assumption: 60/75/90%).
- **R3. Size the off-platform segment.**
  - Count Kochi events sold by Instagram, WhatsApp or direct UPI, with no BMS/District link: the AllEvents "no ticket link" rows plus an Instagram sample.
  - **Output:** the open share per band.
- **R4. Repeat the listing snapshot** weekly for 4+ weeks, in Kochi and Bengaluru. This gives events per month by band and replaces the calendar-based seasonality.
- **R5. Bengaluru all-events snapshot** in the same format as `events_snapshot.csv` (BMS, District, AllEvents), so Bengaluru gets real bands.
- **R6. What organisers pay today.** Collect any published or quoted BMS, District, Insider, Townscript or KonfHub organiser fee for Kochi or Bengaluru events, with a source. Without it, the undercut cannot be quantified; show "not yet known".

Each research output must have a source URL per row. If a task cannot be finished, the model keeps the assumption, and the dashboard shows it as an assumption.

---

## 4. Model: `research2/model_v5.py` → `cofee-skill-events/data/bottomup_v5.json`

Start from `research2/model_v4.py`, which already reads the CSVs, applies seasonality and writes JSON.

**What `model_v5.py` does:**
1. **Bands.** It reads `events_snapshot.csv` (Kochi) and the R5 file (Bengaluru, when present). It assigns each listing to a band and computes, per band: listing count, median price, p25/p75, platform mix and category mix.
2. **Per city × band × case × fee,** it projects **24 months**:
   ```
   targeted_m      = organisers_band × open_share_band / 12        (year 1; year 2 re-approaches the rest at half conversion)
   new_m           = targeted_m × conversion_band
   active_m        = active_{m-1} × (1 − churn) + new_m
   events_m        = active_m × events_per_org_band × season_m
   tickets_m       = events_m × capacity_band × share_sold_band
   gmv_m           = tickets_m × median_price_band
   revenue_m       = gmv_m × keeps(fee)
   cost_m          = ops_monthly + new_m × cac + marketing_monthly     (each listed separately)
   ```
   - The city total is the sum of the three bands.
   - Also output `city_events_m` (all events in the city that month) and COFEE's share of them.
3. **Cases.** Conservative, base and best (unlikely) vary only the unmeasured inputs: conversion, share sold, events per organiser, churn and CAC. Price and organiser count stay at their counted or middle values.
4. **Fees.** 3% + 3%, 2.5% + 2.5% and 2% + 2%, as today.
5. **Break-even per city:** organisers needed, and the conversion needed per band (holding the other bands at base).
6. **"What has to be true" output:** for each city, the minimum conversion, tickets per event and open share at which the year-2 monthly P&L reaches zero.
7. **Sanity checks** (asserts; fail the build if broken):
   - COFEE's events never exceed city events.
   - Tickets per event never exceed band capacity.
   - Year totals equal the sum of their months.
   - Revenue = GMV × keeps.
8. **`topdown_crosscheck` key.** Kochi and Bengaluru top-down TAM only, labelled "cross-check, not used for revenue". No other cities.

**Update `cofee-skill-events/build_dashboard.py`** to run `model_v5.py` and inject the JSON between the existing `BU_DATA` markers.

---

## 5. Dashboard changes, tab by tab

### 5.1 Market Overview
- **Remove:** the 5-city TAM/SAM, the 5-city donut and every reference to Hyderabad, NCR or Mumbai.
- **New KPI row (per city):**
  - organisers (counted or estimated)
  - events a month (city)
  - ticket value a year (city)
  - year-1 COFEE revenue (base)
  - year-1 cost
- **Donut:** each city's ticket value by price band (Low / Mid / High), from the band model.
- **Funnel bar, per city:** all ticket value → open to COFEE → through COFEE in year 1. Every bar carries its % of the bar before.
- **Year-1 revenue by case chart:** revenue bars with a cost line, using the fee toggle (exists today; keep it).
- **Key finding card:** conversion needed vs conversion assumed, per city.

### 5.2 City Analysis
- Kochi and Bengaluru only. Keep the deep-dive cards and the head-to-head table.
- Add a band row per city: organisers, median price and listings per band.
- Keep the pilot verdict card. The gate number comes from JSON.

### 5.3 Category Analysis
- Kochi and Bengaluru only. For each category:
  - listing count
  - median price
  - band it mostly falls in
  - share on BMS / District / other
  - whether COFEE can serve it ("open", "locked to platform" or "needs research")
- Chart: a stacked bar of categories by band, per city.
- One line per category explains why it is or is not a target.

### 5.4 Competitive Landscape
- Keep the fee table, but **lead with market share, not fee.**
- **New chart:** share of Kochi listings by platform. BMS ~52%, District ~31%, AllEvents/other ~17% (Counted, from `events_snapshot.csv`). Add Bengaluru when R5 exists.
- **New chart:** platform share within each price band.
- **Caption:** "BookMyShow and District carry most Kochi events. Low-fee tools such as Class Bento take a smaller cut but serve a narrow niche (workshops/classes), not the main market."
- **Organiser fee column:** add one per competitor. Where it is unpublished, write "not published" with the source that says so (`research_notes/COFEE Events Kerala viability/primary_competitors_bms_district.md` Q4).

### 5.5 Revenue Model (must be readable with no context)
- **Calculation chain:** keep it, but one chain **per band**, shown as three columns (Low / Mid / High). Each column runs: organisers → targeted → onboarded → events/month → tickets/event → price → ticket value → COFEE keeps. Then add a "City total = Low + Mid + High" row.
- **Unit economics, rebuilt so a newcomer gets it:**
  - **Replace the bare waterfall with a "₹1,000 ticket, explained" card.** It has a stacked horizontal bar of what the buyer pays (₹1,030), split into what the organiser receives, COFEE's fee and payment cost.
  - Every segment is labelled in rupees and in plain words, e.g. "₹20.1 payment cost: Cashfree 1.95% of ₹1,030".
  - One sentence under it: "For every ₹1,000 ticket, COFEE keeps ₹39.90."
  - **Add a "per event, per band" card:** tickets × price × 3.99% = COFEE revenue per event, for Low, Mid and High side by side. This shows why one ₹2,500 concert can outweigh ten ₹400 classes.
- **Replace the year-by-year P&L chart:**
  - **Do not plot costs as negative bars below zero.**
  - **Use grouped bars per year:** revenue (one bar), costs (separate bars for team, acquisition and marketing, each labelled), and net result as a separate marker or line in its own colour, with a label like "−₹1.10 L".
  - **Or use a two-panel layout:** revenue vs total cost side by side, with net shown as a number.
  - The y-axis starts at 0. Every bar has a value label.
- **Year-by-year table:** keep it, adding a band column split (revenue from Low / Mid / High).
- **Input basis table:** one row per input per band, with value, label and source link.

### 5.6 Monthly Projection (must give confidence in a meeting)
- **Toggles:** city, case, fee (as today) **plus** a band toggle (All / Low / Mid / High).
- **Header KPIs:**
  - organisers targeted
  - onboarded
  - events on COFEE (year 1)
  - tickets (year 1)
  - ticket value (year 1)
  - revenue (year 1)
  - first profitable month
- **Chart 1:** events per month in the city vs events on COFEE (bars), coloured by season (winter / summer / monsoon), with a season legend.
- **Chart 2:** monthly revenue as a stacked bar by band, with a monthly cost line.
- **Chart 3: range band.** Monthly revenue for the conservative, base and best cases, shown as a shaded range with the base as a line. This shows the reader the uncertainty instead of one false-precise line.
- **Chart 4:** organisers selling by band vs break-even organisers.
- **"Why this month" column** in the 24-month table: one short reason per month, e.g. "Dec: NYE, holidays, factor 1.10".
- **"How confident is each input" strip:** each input with its label (Counted / Benchmark / Assumption) and the research task (R1–R6) that would replace it.
- **Month 1 sanity line:** "In Jan Y1 COFEE runs X events out of Y in Kochi (Z%)." It shows the projection is a small slice of a real market.

### 5.7 Break-Even
- Per city: break-even organisers by fee × case (keep), plus break-even **by band** (how many High-band organisers alone would cover costs).
- The outcome grid uses organiser count × case.
- The "what would have to be true" card comes from the model output (section 4, step 6).

### 5.8 Risks
- Remove anything tied to the 3 other cities. Rewrite in band terms:
  - **High-band platform lock-in:** BMS/District hold most ₹1,500+ events.
  - **The undercut is unquantified:** R6 is outstanding.
  - **Tickets-per-event evidence is thin:** R2 is outstanding.

---

## 6. Acceptance checks (Cursor must run these before saying done)

1. `python3 cofee-skill-events/build_dashboard.py` runs cleanly. The model asserts in section 4, step 7 all pass.
2. Load `dashboard.html` with Chart.js available. Every tab × city × case × fee × band combination renders with no JS errors and no `NaN`, `undefined`, `Infinity` or `null` in the page text. Script this with a loop, as was done for v4.
3. `grep -i "hyderabad\|mumbai\|delhi\|ncr\|5-city\|5 cities"` on `dashboard.html` returns nothing in visible text.
4. **Cross-tab consistency:** Overview year-1 revenue, Revenue tab year-1 revenue and Monthly tab year-1 total match for the same city, case and fee.
5. **Each band's year-1 revenue = Σ months; city = Σ bands.**
6. No P&L chart plots costs as negative values.
7. Every number in the calculation chain and input table has a label and, where Counted or Benchmark, a source link.
8. Screenshots of each tab at 1440 px wide, checked for overlapping labels.
9. Update `research2/findings.md` sections 1, 2 and 6 to the v5 numbers and regenerate `research2/COFEE-creator-workshops-findings.pdf`.

---

## 7. Order of work

1. R1, R2 and R6 desk research. These are the three inputs that move revenue most. R3, R4 and R5 are next, if time allows.
2. `model_v5.py` + JSON + asserts.
3. Dashboard tabs in this order: Revenue Model → Monthly Projection → Overview → Break-Even → Competitive → Category → City → Risks.
4. Acceptance checks, then findings and PDF.

**Bottom line to keep in the dashboard copy:** with three bands, a lower Kochi median price (₹899) and wider scope, revenue can rise, but only through more organisers and more tickets per event. Those two inputs, and conversion, remain assumptions until R1, R2 and the pilot measure them. The dashboard should make that visible, not hide it.
