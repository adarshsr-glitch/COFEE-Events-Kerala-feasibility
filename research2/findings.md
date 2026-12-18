# Creator workshops: week-1 desk research findings

**Scope:**
- **Kochi and Bengaluru:** deep dive.
- **Delhi, Mumbai and Hyderabad:** sample only.
- **Acquisition:** no sales team; digital only.
- **Method:** follows `../research-framework.md`.

**Status of the evidence:**
- **Desk research only.** No interviews, ad test or pilot have been run yet.
- **Labels:** every number is marked **Observed** (seen in a source), **Benchmark** (published figure from elsewhere) or **Assumption** (ours, with a range).

---

## 1. Headline

On desk evidence, a creator-workshop business run without a sales team looks **too small to pay back**, unless the fieldwork measures conversion near the high end of the published benchmarks.

| Case | Organisers selling at month 24 | Fee income, year 2 | Cumulative result at month 24 |
|---|---|---|---|
| Low (all ranges at the low end) | <1 | ~₹1k | −₹2.4 L |
| Mid | ~6 | ₹0.7 L | −₹1.6 L |
| High (all ranges at the high end) | ~63 | ₹14.2 L | +₹17.1 L |

These figures use 3% + 3% fees in Kochi + Bengaluru, from `projection_v2.csv`.

**Why the mid case is so small:**
- Only about 1 in 30 organisers who could use COFEE ends up running a paid event on it: 50% reached × 20% become a lead × 30% run a first event.
- The starting pool is small: about 300 active paid workshop organisers in the two cities combined, in the mid case.

**What decides it:** what decides the result is how many organisers COFEE can get to a first paid event, and how many keep running events after that. Neither can be researched from a desk; the small ad test and pilot are the only way to measure them.

**The deeper problem:** even in the mid case, monthly acquisition spend is only ~₹825 — the ₹10,000/month ops cost is 12× larger. The constraint is not funnel efficiency or ad cost: it is the small size of the addressable organiser pool (~300 in two cities). Improving the funnel does not fix this. The numbers only work at the high end of the organiser count, or by expanding to more cities.

---

## 2. Organisers found (Observed)

| City | Organisers found | With price + date (A) | Researcher's estimate of real market | File |
|---|---|---|---|---|
| Kochi | 22 (~11 active in last 90 days) | 1 | Found = 10–20% of real supply | `orgs_kochi.csv` |
| Bengaluru | 73 | 31 | ~190 active (range 100–350) | `orgs_bengaluru.csv` |
| Delhi | 20 | 9 | No total found | `orgs_delhi.csv` |
| Mumbai | 18 | 11 | No total found | `orgs_mumbai.csv` |
| Hyderabad | 18 | 3 | No total found | `orgs_hyderabad.csv` |

**What the data shows:**
1. **Web search can't see COFEE's target organisers.** These are people who sell by Instagram DM, UPI or Google Forms. Almost every row came from District, Allevents or organiser websites. The market estimates are therefore floors, and they are uncertain.
2. **Platform supply is concentrated, not a long tail.** In every metro, most District workshops come from one or two cafe-based operators: SOL Garden Cafe (Delhi), Mixsy Club and Hitchki (Mumbai), Third Wave Coffee (Hyderabad), and an operator running ~48 formats at Social venues (Bengaluru). In Bengaluru there is about 1 organiser per 3–4 listings.
3. **Arts and crafts dominate what is visible.** Professional and technical workshops are almost absent because they list on Luma, Meetup or their own sites, which were not searched.
4. **Prices** (median of rows with a price):
   - Arts/crafts: Kochi ~₹1,300, Bengaluru ~₹1,500, Delhi ₹499–699, Mumbai ₹999–1,200, Hyderabad ₹599–899.
   - Bengaluru, other segments: Hobby ~₹2,500, Tech ~₹1,850.

**How the Bengaluru total is estimated:**
- **The one observed number:** 392 events listed on ohblr.in on 17 Dec.
- **Workshops visible on platforms:** ~25% of those are workshops, giving ~30 organisers visible at once.
- **Calculation:** 30 × 2.5 ÷ 0.4 ≈ 190 active paid organisers (range 100–350).
- **The ×2.5 turnover over 90 days and ÷0.4 platform share are assumptions.**

**How the Kochi total is estimated:**
- **The observed number:** 11 organisers active in the last 90 days.
- **The scaling:** ÷ the researcher's 10–20% coverage judgement gives 55–110 organisers. The high case of 220 allows for coverage being worse.

---

## 3. Market size: TAM and SAM (derived; every input labelled)

**Formula:**
> TAM = active organisers × events a year × paid seats per event × price

> SAM = TAM × share not dependent on a platform's buyers

| Input | Low | Mid | High | Label |
|---|---|---|---|---|
| Active organisers, Kochi | 55 | 110 | 220 | Observed 11 ÷ coverage (assumption) |
| Active organisers, Bengaluru | 100 | 190 | 350 | Section 2 estimate |
| Events per organiser a year | 12 | 18 | 24 | Assumption. One Kochi studio (Loa Cafe) ran 6 in 6 weeks |
| Paid seats per event | 10 | 15 | 20 | Assumption. No source showed seats sold |
| Price | ₹1,300 Kochi / ₹1,500 Bengaluru | | | Observed medians |
| Share not dependent on platform buyers | 40% | 55% | 70% | Assumption. Bengaluru sample is 47% own-site/unknown, but the sample is biased toward platforms |

| | TAM (₹ cr a year) | SAM (₹ cr a year) |
|---|---|---|
| Kochi | 0.9 / **3.9** / 13.7 | 0.3 / **2.1** / 9.6 |
| Bengaluru | 1.8 / **7.7** / 25.2 | 0.7 / **4.2** / 17.6 |

Values are low / **mid** / high.

**The range is wide (up to 15×), and that is the honest answer.** The two unknowns driving it are seats per event and organiser count. Interviews (seats) and a manual Instagram count (organisers) narrow it most.

**Delhi, Mumbai and Hyderabad are not sized.** No source gave a total, and inventing a multiple of Bengaluru would be the arbitrary number the framework rules out.

---

## 4. From SAM to COFEE: the conversion steps (benchmarks, not measured)

Sources are in `funnel_benchmarks.md`. Most are vendor blogs.

| Step | Low | Mid | High | Basis |
|---|---|---|---|---|
| SAM organisers reached by ads or referral, per year | 30% | 50% | 70% | Assumption |
| Reached → lead | 10% | 20% | 35% | Assumption, informed by landing-page benchmarks of 1–6% of visits |
| Lead → first paid event | 15% | 30% | 45% | In-app activation medians 37–42%, adjusted down because a paid event needs real buyers |
| Monthly churn | 8% | 5% | 3% | SMB SaaS 3–7% a month |
| Cost per lead | ₹1,500 | ₹600 | ₹250 | India Meta CPL ₹150–2,000 |
| Buyer drop-off from the 3% buyer fee | 14% | 7% | 0% | StubHub randomised trial: −14% |
| Payment cost | 1.95% | | | Cashfree published rate. CoFee Connect's actual rate is still needed |

**Combined, low / mid / high:** 0.5% / 3% / 11% of SAM organisers run a first paid event each year.

---

## 4B. Organiser LTV and what it means for the decision

Sources: derived from the funnel benchmarks (`funnel_benchmarks.md`) and pricing (`competitors.md`).

Numbers from `model_v2.py`, using case-specific events/year (12/18/24), seats (10/15/20), and avg price across both cities, at 3%+3% fees minus 1.95% PG.

| Case | Monthly rev/org | Expected lifetime | LTV | CAC | LTV:CAC | Payback | Annual ad spend |
|---|---|---|---|---|---|---|---|
| Low | ₹559 | 12.5 months | ₹6,985 | ₹10,000 | **0.7×** | 17.9 mo (exceeds lifetime) | ₹2,790 (₹232/mo) |
| Mid | ₹1,257 | 20 months | ₹25,146 | ₹2,000 | **12.6×** | 1.6 mo | ₹9,900 (₹825/mo) |
| High | ₹2,235 | 33 months | ₹74,508 | ₹556 | **134×** | 0.2 mo | ₹24,439 (₹2,037/mo) |

**What this tells us:**
- **Low case: acquisition destroys value.** LTV:CAC of 0.7× means CoFee loses ~₹3,000 on every organiser it acquires. Combined with ₹10,000/month ops, the business never breaks even.
- **Mid case: per-organiser economics are healthy** (12.6×), but the annual ad spend is only ₹9,900 — that's how few organisers there are to acquire. There are only ~6 active organisers by month 24. Total year-2 fee income is ₹0.7L — the problem is the pool, not the unit economics.
- **High case: everything works** — but it requires the organiser count, conversion rates, and churn to all land at the optimistic end simultaneously.

### ⚠ The churn figures overstate attrition (known model bias)

The 3–8% monthly churn rates are SaaS benchmarks for permanent subscription cancellations. Workshop organisers are **episodic**: a pottery studio pauses during monsoon and returns in October. The model treats this as permanent loss. It likely overstates attrition by 1.5–3×, which means:
- Real LTV is probably **higher** than shown above.
- Real active-organiser counts are probably **higher** than the projection shows, especially in seasonal dip months.
- The low case may actually be closer to the mid case in practice.

**Until COFEE has its own retention cohorts, all projection numbers carry this downward bias.** The correct fix is to separate permanent attrition (organiser leaves) from seasonal dormancy (organiser is between events), as described in `funnel_benchmarks.md`.

---

## 5. Monthly projection, Jan 2027 – Dec 2028 (`projection_v2.csv`, `model_v2.py`)

**How each month is calculated:**
> organisers selling × events ÷ 12 × seats × price × seasonality index for that month × (1 − buyer drop-off)

- **Fee income** = that GMV × 6%, minus the payment cost.
- **Spending** = leads × cost per lead + ₹10,000 a month for support and admin (assumption).
- **Acquisition pace:** the same in year 2 as in year 1.

**Seasonality (Kochi, average of the six segments):**

| Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.18 | 1.14 | 0.94 | 0.95 | 1.03 | 0.91 | 0.85 | 0.87 | 0.94 | 1.01 | 1.10 | 1.10 |

- **Busiest:** Jan–Feb (New Year, before the financial year ends) and Nov–Dec (festivals and holidays).
- **Quietest:** Jun–Aug (monsoon) and March (exams and financial year close).
- **Confidence: low.** The index is built from calendar drivers only. No listing archive or Google Trends series could be fetched. See `seasonality.md`.

**When money arrives:** fees are collected at checkout, so income lands in the month tickets sell.

**Mid case, year 1:** ~0.4 organisers selling in January rising to ~3.8 in December. Fee income goes from ~₹600 to ~₹4,800 a month, against ~₹10,800 of spending, so every month is a loss.

**High case:** profitable from month 2 at 3% + 3%, because almost all the cost is fixed and leads are cheap.

**2.5% all-in pricing (no buyer fee):**
- What COFEE keeps after the 1.95% payment cost is about 0.5% of ticket sales.
- It breaks even nowhere, unless CoFee Connect's real UPI cost is close to zero.
- **The CoFee Connect rate card is the most useful single number still missing.**

---

## 6. Competitors and price (`competitors.md`)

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

## 7. Hypotheses after week 1

| Hypothesis | Status | Why |
|---|---|---|
| H1 Enough organisers | **Partly validated, borderline** | ~150–300 active in Kochi + Bengaluru (mid). The framework's floor of 150 is met only in the mid case. **But even 300 organisers is a small pool: the model produces only ~6 active organisers at month 24 in the mid case. The market size, not the funnel, is the binding constraint.** |
| H2 Real problem | **Not yet tested** | Needs interviews |
| H3 Would adopt | **Not yet tested** | Needs pilot |
| H4 3% + 3% works | **At risk** | 2.5–3× payment-page prices for admin-only value. The buyer fee adds friction vs. free alternatives (UPI, Razorpay). Note: the StubHub 14% figure measures the cost of *fee transparency*, not the cost of *adding a fee* (see `funnel_benchmarks.md` row 6). The real buyer drop-off from a 3% surcharge vs. no surcharge is unknown. |
| H5 Digital acquisition | **Not yet tested** | Per-organiser payback is 1.7 months (mid) to 12.7 months (low). LTV:CAC is 12× (mid) to 1.0× (low). The mid case per-organiser economics are healthy, but total acquisition spend is tiny (~₹10k/year) because the market is small — there simply aren't enough organisers to acquire. |
| H6 2.5% all-in pricing | **Disproved on desk evidence** | At 2.5% all-in with 1.95% PG cost, COFEE keeps ~0.55% of GMV. The projection shows this never breaks even in any case. Unless CoFee Connect's UPI cost is near zero, this pricing is eliminated. |

---

## 8. What would change the answer, cheapest first

1. **CoFee Connect rate card for UPI and cards.** One internal email. This decides whether 2–2.5% pricing can work. It also decides whether the 2.5% all-in scenario (currently dead) can be revived.
2. **CoFee's own event-module data:** events, seats sold and repeat rate by month. This gives real seats per event, seasonality, and — critically — the split between permanent attrition and seasonal dormancy (which the current model conflates as "churn"). This single dataset could move the low case toward the mid case.
3. **Manual Instagram count:** 1 hour per segment in Kochi. This is the **highest-leverage research action** because the binding constraint is market size, not cost or conversion. If the real organiser count is 2–3× what desk research found (plausible, since DM+UPI organisers are invisible to web search), the mid case improves significantly.
4. **20 organiser interviews:** this gives seats, current costs, the problem, and whether they will run a pilot event. **Ask explicitly about their monthly/seasonal rhythm** — this replaces the SaaS churn assumption with real episodic-usage data.
5. **₹50k Meta lead-ads test over 2–4 weeks:** this gives the real cost per lead and lead → first-event rate. Note: this test matters less than items 1–4 because the model's ad spend is tiny (~₹10k/year in the mid case). The test is still worth running to validate that digital acquisition works at all, but it cannot fix a market-size problem.

---

## Files in this folder

| File | Contents |
|---|---|
| `orgs_*.csv` + `*_notes.md` | Organiser databases, one row per organiser, with source URLs |
| `competitors.csv` / `.md` | 22 tools, fees with source and published/reported label |
| `seasonality.csv` / `.md` | Index for 5 cities × 6 segments × 12 months, with confidence |
| `funnel_benchmarks.md` | Conversion, ad cost, churn, payment cost, buyer-fee evidence |
| `model_v2.py` | Every assumption at the top. Change and re-run |
| `projection_v2.csv` | 24 months × 3 cases × 2 pricings |
