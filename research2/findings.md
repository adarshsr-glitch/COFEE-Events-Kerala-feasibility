# Creator workshops: desk research findings (updated 18 Dec 2026)

**Scope:**
- **Kochi:** deep dive, with capture-recapture organiser count (pending manual Instagram count).
- **Bengaluru:** desk sample, projected with the same model; its organiser pool is flagged "not yet counted".
- **Delhi, Mumbai and Hyderabad:** sample only, no sizing.
- **Acquisition:** no sales team; digital only.
- **Method:** follows `../research-framework.md`. The single model is `model_v6.py` (format-based volume model, builds on v5); it also feeds the dashboard in `../cofee-skill-events/dashboard.html`.

**Status of the evidence:**
- **Desk research only.** No interviews, ad test or pilot have been run yet.
- **Labels:** every number is marked **Observed** (seen in a source), **Benchmark** (published figure from elsewhere) or **Assumption** (ours, with a range).

---

## 1. Headline

**Pilot in Kochi to measure conversion; scale to Bengaluru only if it passes. On today's evidence, year 1 does not pay for itself in either city in the conservative or base case.** Each city costs about ₹1.4–1.5 L a year to run (₹10k a month for support and admin, plus the cost of winning organisers).

Revenue is built bottom-up: organisers targeted × conversion → organisers selling × events each month (with the month's seasonal factor) × tickets per event × median ticket price × what COFEE keeps. The organiser pool and price stay at their middle values in every case. Only the unmeasured inputs (conversion, events, seats sold, drop-out, cost to win an organiser) move, so the conservative case is not every worst value stacked at once.

### Year 1 at 3% + 3% (COFEE keeps 3.99% after 1.95% payment cost)

| Case | Kochi: onboarded / tickets | Kochi: year-1 revenue | Kochi: year-1 P&L | Bengaluru: onboarded / tickets | Bengaluru: year-1 revenue | Bengaluru: year-1 P&L |
|---|---|---|---|---|---|---|
| Conservative | 4.8 / 118 | ₹5.2k | −₹1.39 L | 8.4 / 203 | ₹11.3k | −₹1.50 L |
| Base | 9.1 / 630 | ₹27.7k | −₹1.10 L | 15.7 / 1,088 | ₹60.8k | −₹90.6k |
| Best case (unlikely) | 15.1 / 2,041 | ₹89.6k | −₹45.5k | 26.2 / 3,525 | ₹1.97 L | ₹50.7k |

The best case puts every unmeasured input at its favourable end at once. It is a ceiling, not an expectation.

### How the base case is built (Kochi / Bengaluru)

| Step | Kochi | Bengaluru | Label |
|---|---|---|---|
| Organisers in the city | 110 (range 55–220) | 190 (range 100–350) | Estimate, not yet counted |
| × share who bring their own buyers | 55% | 55% | Assumption |
| = organisers targeted in year 1 | 60.5 | 104.5 | Assumption |
| × conversion → onboarded in year 1 | 15% → 9.1 | 15% → 15.7 | Assumption |
| Events per organiser a month (× seasonal factor) | 1.0 | 1.0 | Assumption; listings show a median of 1.0 event per 90 days (a floor) |
| Tickets per event | 12 (15 seats × 80% sold) | 12 | Assumption |
| Median ticket price | ₹1,100 (n=6, IQR ₹565–2337) | ₹1,399 (n=45, IQR ₹774–2100) | Observed (listings) |
| Ticket value per organiser a month | ₹13.2k | ₹16.8k | Derived |
| COFEE keeps per organiser a month | ₹527 | ₹670 | Derived (3.99%) |
| Events / tickets on COFEE in year 1 | 53 / 630 | 91 / 1,088 | Derived |
| Year-1 ticket value through COFEE | ₹6.93 L | ₹15.23 L | Derived |
| Year-1 COFEE revenue | ₹27.7k | ₹60.8k | Derived |
| Break-even organisers selling | 21.4 (35% of targeted) | 16.4 (16% of targeted) | Derived |
| Selling at month 12 / 24 | 7.7 / 8.6 | 13.3 / 14.9 | Derived |

### The fee level is where the pushback shows (base case)

| Fee | COFEE keeps | Kochi year-1 revenue | Kochi break-even | Bengaluru year-1 revenue | Bengaluru break-even |
|---|---|---|---|---|---|
| 3% + 3% = 6% | 3.99% | ₹27.7k | 21.4 (35% of targeted) | ₹60.8k | 16.4 (16% of targeted) |
| 2.5% + 2.5% = 5% | 3.00% | ₹20.8k | 29.7 (49% of targeted) | ₹45.7k | 22.5 (22% of targeted) |
| 2% + 2% = 4% | 2.01% | ₹13.9k | 48.7 (80% of targeted) | ₹30.6k | 36.0 (34% of targeted) |

Lowering the fee does not win more organisers in this model, because there is no data yet on how much a lower fee lifts conversion. So a lower fee only raises the number needed: at 2% + 2%, Kochi needs about 80% of everyone targeted to be selling. The pilot can test whether a lower fee converts enough more to make up for it.

**The binding constraint is conversion, not market size.** Kochi base needs about 35% of targeted organisers selling every month to cover costs, against 15% assumed. Bengaluru needs about 16%. Nobody has measured that rate; the two-list count, the ₹50k ad test and the pilot do.

---

## 1B. v6 Volume Model — Format-Based Projections (from `model_v6.py`)

### Why v6?

v5 assigned one average venue size per price band. The low band (under ₹500) got 50 seats × 65% sold = **32 tickets/event**. But the listings show two distinct animals at ₹200–499: a 15-seat pottery class and a NYE party at Kaloor Exhibition Ground with "thousands expected." Averaging them into 32 wipes out exactly the mass-entry events where volume lives. v6 splits each band into 2–3 event **formats**, each with its own ticket count, share of events, and (in the volume-led scenario) its own conversion and open-share assumptions.

### The 7 event formats

| Band | Format | Tix/event (con/base/best) | Evidence |
|---|---|---|---|
| **Low** (< ₹500) | Small room | 20 / 40 / 60 | Pottery, cooking, small meetups |
| | Mass entry | 500 / 1,500 / 3,000 | NYE, circus, food fests, college |
| **Mid** (₹500–₹1,499) | Workshop | 10 / 15 / 25 | Multi-day courses, creative labs |
| | Show / performance | 80 / 150 / 300 | Theatre, stand-up, concerts |
| | Run / race | 300 / 800 / 1,500 | Marathons, triathlons, runs |
| **High** (₹1,500+) | Concert / party | 300 / 800 / 1,500 | Big concerts, premium DJ, galas |
| | Conference | 100 / 300 / 600 | Tech summits, industry events |

Ticket counts are **Assumption** — the single biggest sensitivity. R2 (venue-capacity data) has not been done.

### Two scenarios

- **V5 Cautious:** uniform conversion (12–20%) and open-share (40–65%) per band, same as v5 logic, just with format-level ticket counts. Reproduces v5 Bengaluru base Y1 ≈ ₹83k when forced to single-format-per-band.
- **Volume-led:** per-format conversion and open share that target mass-entry and race organisers first (open share up to 55–65%, conversion 20%). This is the aggressive scenario.

### Results at 3% + 3% = 6% (COFEE keeps 3.99%)

| Metric | Kochi Cautious | Kochi Volume-led | Bengaluru Cautious | Bengaluru Volume-led |
|---|---|---|---|---|
| **Y1 Revenue** | ₹1.84 L | ₹1.39 L | ₹3.67 L | ₹2.75 L |
| **Y1 Cost** | ₹2.00 L | ₹2.02 L | ₹2.21 L | ₹2.24 L |
| **Y1 P&L** | −₹16.0k | −₹63.3k | +₹1.46 L | +₹51.6k |
| Tickets Y1 | 6,929 | 5,261 | 13,756 | 10,424 |
| Break-even conv. | 2% of 74 | 2% of 77 | 1% of 148 | 1% of 153 |

Cautious actually produces *more* revenue because uniform conversion means every format gets the same 15% rate, so even low-share formats contribute meaningfully. Volume-led focuses on fewer formats at higher conversion, but the formats with the highest ticket counts (mass entry, races) make up a tiny share of organiser pool — so more conversions from a small base ≈ fewer total onboarded organisers.

**Key insight: Bengaluru breaks even in year 1 under both scenarios.** Kochi does not (small pool, same fixed costs).

### Hard ceiling

COFEE keeps **₹16 per ₹400 ticket** (3.99%). If 100% of Kerala's ~₹30 cr switchable market flowed through COFEE, that is ~₹1.2 cr in revenue. The base case asks for ₹1.39–1.84 L, which is **0.5–5% of each category's annual market** — well under the 25% red-flag threshold.

The best case pushes Theatre + Fort Kochi shows above 50% — clearly unreachable, but that's what ceiling checks are for: surface the impossible before anyone believes it.

### UPI sensitivity

If CoFee Connect pays **0% on UPI** and 70% of payments are UPI:
- Effective PG cost: 1.95% × 30% = 0.585%
- COFEE keeps: **5.40%** (up from 3.99%)
- This raises revenue ~35% and dramatically lowers break-even

This is the single biggest unknown input. One internal email settles it.

---

## 2. Break-even first (from `model_v4.py`)

The break-even answers "how many organisers does COFEE need?" before asking "how many exist?"

### What COFEE keeps per ticket

COFEE charges 3% to the organiser (inside the ticket price) and 3% to the buyer (added on top). The 1.95% payment cost applies to the buyer's total (price + 3%):

> COFEE keeps = 6.0% − (1.95% × 1.03) = **3.99% of ticket price**. At 2.5% + 2.5% it keeps 3.00%; at 2% + 2%, 2.01%.

This is an input, not a constant. If CoFee Connect's real UPI cost is 0%, COFEE keeps the whole 6%.

### Per-organiser economics (Kochi / Bengaluru)

| Case | Events/mo | Tickets/event | Median price | Ticket value per org/mo | COFEE keeps per org/mo |
|---|---|---|---|---|---|
| Conservative | 0.5 | 9 | ₹1,100 / ₹1,399 | ₹4,950 / ₹6,296 | ₹198 / ₹251 |
| Base | 1.0 | 12 | ₹1,100 / ₹1,399 | ₹13,200 / ₹16,788 | ₹527 / ₹670 |
| Best case (unlikely) | 1.5 | 15 | ₹1,100 / ₹1,399 | ₹24,750 / ₹31,478 | ₹988 / ₹1,256 |

### Break-even (including the cost of replacing organisers who stop)

Break-even organisers = ₹10,000 monthly cost ÷ (COFEE keeps per organiser − drop-out × cost to win one).

| Case | Kochi | Bengaluru |
|---|---|---|
| Conservative | not reachable | not reachable |
| Base | 21.4 (35% of 60 targeted) | 16.4 (16% of 104 targeted) |
| Best case (unlikely) | 10.3 (17% of 60 targeted) | 8.1 (8% of 104 targeted) |

Monthly running cost: ₹10,000 (assumption). In the base case Kochi needs 35% of everyone it targets to be selling every month; the model assumes 15% convert. Bengaluru needs 16%.

### Payment cost sensitivity (Kochi, base case, 3% + 3%)

| Payment cost | COFEE keeps | Keeps per org/month | Break-even organisers |
|---|---|---|---|
| 0.00% | 6.00% | ₹792 | 13.7 |
| 0.50% | 5.48% | ₹724 | 15.1 |
| 1.00% | 4.97% | ₹656 | 16.8 |
| 1.50% | 4.46% | ₹588 | 18.9 |
| 1.95% (Cashfree list) | 3.99% | ₹527 | 21.4 |

**CoFee Connect's real payment cost is the most useful internal number still missing.** If UPI costs COFEE nothing, Kochi's base break-even falls from about 21 organisers to about 14.

---

## 3. Organisers found (Observed)

### 3A. What desk research found

| City | Organisers found | With price + date (A/B) | File |
|---|---|---|---|
| Kochi | 22 (~11 active in last 90 days) | 7 | `orgs_kochi.csv` |
| Bengaluru | 73 | 31 | `orgs_bengaluru.csv` |
| Delhi | 20 | 9 | `orgs_delhi.csv` |
| Mumbai | 18 | 11 | `orgs_mumbai.csv` |
| Hyderabad | 18 | 3 | `orgs_hyderabad.csv` |

**What the data shows:**
1. **Web search cannot see COFEE's target organisers.** These are people who sell by Instagram DM, UPI or Google Forms. Almost every row came from District, Allevents or organiser websites. The 22 for Kochi is a floor, not an estimate.
2. **Platform supply is concentrated.** In every metro, most District workshops come from one or two cafe-based operators. In Bengaluru there is about 1 organiser per 3–4 listings.
3. **Arts and crafts dominate what is visible.** Professional and technical workshops are almost absent because they list on Luma, Meetup or their own sites.
4. **Prices** (median of rows with a price):
   - Arts/crafts: Kochi ~₹1,300, Bengaluru ~₹1,500.
   - Bengaluru, other segments: Hobby ~₹2,500, Tech ~₹1,850.

### 3B. Three groups, not six

Most Kochi segments have 1–5 rows. Six categories gives false precision. The model uses 3 groups:

| Group | Segments included | Kochi rows | Price (label) |
|---|---|---|---|
| Arts + hobby | 1 Arts/crafts + 5 Hobby learning | 11 | ₹1,300 (observed median) |
| Fitness + niche | 4 Fitness/wellness + 6 Niche experiences | 8 | ₹1,450 (assumption, thin: only Trodly ₹1,450 priced) |
| Professional + tech | 2 Professional + 3 Software/technical | 3 | ₹600 (observed, single source: DevFest ₹399–599) |

Each group carries its own events/month, seats, and price. The capture-recapture city-wide total is split across groups by their share of the list.

### 3C. How the Kochi total will be estimated: capture-recapture

The v2 estimate (55–220 organisers) was derived from a "10–20% coverage" guess. That guess is replaced by the **Lincoln-Petersen capture-recapture method** (Chapman correction for small samples):

> Estimated total = (list A count × list B count) / overlap

**How it works:**
1. **List A:** count every paid workshop organiser found by scrolling Instagram hashtags (#kochiworkshop, #kochievents, #ernakulamworkshop) and local repost accounts, within the same 90-day window (17 Sep – 16 Dec 2026).
2. **List B:** the 16 platform-listed organisers already in `orgs_kochi.csv` (District, Allevents, KonfHub, Viator, Trodly, MindsetMingle).
3. **Overlap:** organisers who appear on both lists. Each organiser in `orgs_kochi.csv` now has a `source_list` column to track this.

**Example:** if Instagram finds 60, platforms found 16, and 8 appear on both: estimated total = 60 × 16 / 8 = 120.

**The method reports a range, not a point estimate:**
- **Low:** Chapman-corrected estimate.
- **High:** Chapman × 1.4 (assumption). The correction is for positive correlation: bigger, more established organisers tend to appear on both lists, which inflates the overlap and underestimates the total. The 1.3–1.5× factor is an assumption labelled as such.

**Caveats:**
- The two lists must be **independent** in who they capture. If the same organisers always appear on both Instagram and platforms, the overlap is high and the estimate is low. The correlation factor partially corrects for this.
- The count runs **city-wide for all of Kochi**, not per category, because per-category samples (about 9 on one list) are too small. The total is split across the 3 groups by each group's share of the combined list.
- Both lists must use the **same 90-day window** and the **same definition** of "organiser" (ran or listed a paid event in the window, price ₹300–10,000, in Kochi metro).
- A **third list** (e.g. local event repost pages, kochi2go) can cross-check the estimate.

**Template:** `capture_recapture_kochi.csv` has the structure for this count. List B is pre-filled. List A (Instagram) needs about 1 hour of manual scrolling.

**How the Bengaluru total was estimated (v2, not updated):**
- 392 events on ohblr.in on 17 Dec → ~25% workshops → ~30 organisers visible → 30 × 2.5 ÷ 0.4 ≈ 190 (range 100–350). The ×2.5 and ÷0.4 are assumptions. This is not a capture-recapture estimate and cannot be compared directly with Kochi once the two-list count is done.

---

## 4. Filters: from total organisers to what COFEE can serve

The v2 model applied three filters to get from total organisers to the serviceable market (SAM). Two of those filters were read from missing data and have been reset to "not yet measured":

| Filter | v2 value | v3 value | Why changed |
|---|---|---|---|
| Platform-dependent (buyers come from BMS/District) | 30–60% (assumed) | **Not yet measured** | "Listed on District" does not mean "buyers come from District." Many list on platforms and still sell mostly to their Instagram followers. Answer comes from interviews: "where did your last 3 events' buyers come from?" |
| Outside price range (₹300–10,000) | ~0% | 0% (observed) | All Kochi rows fall within the range |
| One-off (runs only one event a year) | 45% (from desk data) | **Not yet measured** | 15 of 22 Kochi rows are grade C with no dates. Having zero events in the data does not mean the organiser is one-off — it means the desk search did not find dates. Answer comes from interviews or grade-A/B dated rows only. |

**Until these are measured, the model runs on the full organiser count (no filters applied) and prints a warning.** This is intentionally aggressive — it shows the ceiling, not a filtered midpoint. The interviews will narrow it.

---

## 5. Conversion funnel (benchmarks, not measured)

Sources are in `funnel_benchmarks.md`. Most are vendor blogs.

| Step | Low | Mid | High | Basis |
|---|---|---|---|---|
| Share of remaining pool reached per month | 3% | 5% | 7% | Assumption |
| Reached → lead | 10% | 20% | 35% | Assumption, informed by landing-page benchmarks of 1–6% |
| Lead → first paid event | 15% | 30% | 45% | Activation medians 37–42%, adjusted down |
| Monthly permanent attrition | 3% | 3% | 3% | Assumption (SMB SaaS low end). v2 used 3–8%; v3 uses a flat 3% with no dormancy (see below) |
| Cost per lead | ₹1,500 | ₹600 | ₹250 | India Meta CPL ₹150–2,000 |
| Payment cost | 1.95% | | | Cashfree published rate. CoFee Connect actual needed |

### Why flat 3% churn and no dormancy

v2 used case-varying churn (3–8%) from SaaS subscription benchmarks. That overstated attrition because workshop organisers are episodic, not subscribers: a pottery studio pauses during monsoon and returns in October.

v3 uses a single 3% monthly rate for **permanent attrition only** (organiser tried COFEE and left for good). Seasonal variation is handled entirely by the seasonality index on ticket sales — that index already lowers GMV in monsoon months. Adding a dormancy mechanism on top would count the low season twice and introduce two new unobserved rates.

Dormancy modelling is added only when CoFee's own event-module cohort data shows the pattern and can calibrate the rates.

### The acquisition pool is finite

v2 reached 1/12 of the same SAM pool every month, forever. In a city with ~100–200 organisers, the unreached pool runs out. v3 tracks the pool of not-yet-reached organisers and subtracts each month's reached organisers from it.

Effect: year 1 acquisition is similar to v2, but year 2 slows as fewer new organisers remain. This is realistic and prevents the model from overstating late-period growth.

---

## 6. Monthly projection (what-if until the organiser count exists)

`model_v4.py` projects 24 months for Kochi and Bengaluru, in conservative / base / best (unlikely) cases, on the estimated pools, each figure flagged "not yet counted". The month-by-month tables are in the dashboard (Monthly Projection tab), with toggles for city, case and fee. When `capture_recapture_kochi.csv` is filled in, the Kochi pool is replaced by the two-list count automatically.

**Seasonality (Kochi, average of 6 segments, all low confidence):**

| Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.18 | 1.14 | 0.94 | 0.95 | 1.03 | 0.91 | 0.85 | 0.87 | 0.94 | 1.01 | 1.10 | 1.10 |

Applied to the number of events each organiser runs that month, so winter months (Nov–Feb, average 1.13) carry about 27% more events than monsoon months (Jun–Sep, average 0.89). No dormancy applied to organisers.

---

## 7. Competitors and price (`competitors.md`)

| What the organiser pays for | Typical all-in fee | Examples |
|---|---|---|
| Admin only (organiser brings buyers) | 0% (UPI) to ~2–4% | Razorpay Payment Pages 2% + GST, Cashfree ~1.95%, Instamojo 2% + ₹3, KonfHub 2–3.75% |
| Creator storefront | 5–12% | Superprofile 5% + plan, Topmate 10% + 2% |
| Buyers brought by the platform | 10–20%+ | ClassBento 20% (3.9% when organiser brings the buyer); BookMyShow, District, Allevents unpublished |

**COFEE's position:**
- At 3% + 3% COFEE charges about 2.5–3× a payment page, while bringing no buyers.
- The proposal has to show what organisers get for the extra fee: registration, attendee lists, refunds, reconciliation.
- Otherwise price at about 2–2.5% and accept a thin margin, or charge more only on buyers COFEE brings.

---

## 8. Hypotheses after week 1

| Hypothesis | Status | Why |
|---|---|---|
| H1 Enough organisers | **Not yet measured** | Kochi 55–220 and Bengaluru 100–350 are estimates until the two-list count. Base break-even: about 21 selling in Kochi (35% of targeted), 16 in Bengaluru (16%). |
| H2 Real problem | **Not yet tested** | Needs interviews |
| H3 Would adopt | **Not yet tested** | Needs pilot |
| H4 3% + 3% works | **At risk** | 2.5–3× payment-page prices for admin-only value. The buyer fee adds friction vs. free alternatives (UPI, Razorpay). The StubHub 14% figure measures the cost of *fee transparency*, not the cost of *adding a fee*. The real buyer drop-off from a 3% surcharge is unknown. |
| H5 Digital acquisition | **Not yet tested** | The cost to win an organiser (₹2,000 base) is earned back in about 4 months. The constraint is how many convert, not the cost of each. |
| H6 Lower fee (4–5% total) | **At risk** | At 2% + 2% COFEE keeps 2.01%, and Kochi's base break-even rises to about 49 organisers (80% of targeted). Works only if a lower fee converts far more organisers. |

---

## 9. What would change the answer (order of work)

1. **CoFee Connect's payment-cost rate card.** One internal email. This fixes what COFEE keeps per ticket. At 0% payment cost, Kochi's base break-even drops from about 21 to about 14 organisers. Also decides whether a lower total fee (4–5%) is workable.

2. **CoFee's own event-module data.** Events, seats sold, and repeat rate by month. Gives real seats per event (the biggest unknown after organiser count), the monthly pattern, and actual retention. This single dataset could move the low case toward the mid case.

3. **The two-list count for Kochi.** Instagram hashtag scroll (about 1 hour per group) + existing platform list → capture-recapture range. Template in `capture_recapture_kochi.csv`. This unblocks the projection.

4. **20 organiser interviews.** Gives events/month, seats, current costs, the problem, and the two filters still unmeasured (platform-dependent share, one-off share). Ask: "where did your last 3 events' buyers come from?" and "how many paid seats did you fill?"

5. **₹50k Meta lead-ads test over 2–4 weeks.** Gives real CPL and lead → first-event rate. Worth running to validate digital acquisition works at all, but cannot fix a market-size problem.

6. **Only then, the full 24-month projection.** Same model structure (`model_v3.py`), with each assumption swapped for a measured number as it arrives.

---

## Files in this folder

| File | Contents |
|---|---|
| `orgs_*.csv` + `*_notes.md` | Organiser databases, one row per organiser, with source URLs. `orgs_kochi.csv` has a `source_list` column for capture-recapture. |
| `capture_recapture_kochi.csv` | Template for the two-list count. List B pre-filled, list A blank. |
| `competitors.csv` / `.md` | 22 tools, fees with source and published/reported label |
| `seasonality.csv` / `.md` | Index for 5 cities × 6 segments × 12 months, with confidence |
| `funnel_benchmarks.md` | Conversion, ad cost, churn, payment cost, buyer-fee evidence |
| `model_v2.py` | Previous model (Kochi + Bengaluru, guessed counts, infinite pool). Kept for comparison. |
| `model_v3.py` | Intermediate model (Kochi only, capture-recapture, finite pool, 3 groups, break-even first). |
| `model_v5.py` | Band-level model (Kochi + Bengaluru, 3 bands, single capacity per band). |
| `model_v6.py` | **Current model.** Format-based volume model: 3 bands × 7 formats, two scenarios (cautious/volume-led), UPI toggle, ceiling check. Outputs `bottomup_v6.json`. |
| `projection_v2.csv` | v2 output: 24 months × 3 cases × 2 pricings |
| `projection_v3.csv` | v3 output: created when the Kochi organiser count is filled in |
