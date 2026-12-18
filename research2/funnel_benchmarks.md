# Funnel benchmarks: self-serve acquisition of workshop organisers (no sales team)

Compiled 17 Dec 2026 from web search summaries. Labels: **PS** = published study, **CD** = company-disclosed, **VB** = vendor/agency blog, **AN** = anecdotal or relayed by a third party. Most of the inputs below are vendor blogs; very few India-SMB-specific primary studies exist. **Weak** marks a figure that should not carry the model alone. Figures were read from search-result summaries; open the source before quoting a number to Prashanth.

## Recommended planning ranges (low = conservative)

| # | Step | Low (conservative) | Mid | High | Basis / reason |
|---|------|------|-----|------|----------------|
| 1a | Meta CPM, India | ₹350 | ₹150 | ₹50 | India Feed ₹150–350, Reels ₹45–140 [1][2]; Meta India median CPC ~$0.10 [3]. A B2B/creator audience is narrower than D2C audiences, so plan for the upper part of the range. |
| 1b | Meta CPC, India | ₹40 | ₹20 | ₹8 | Most sources give ₹8–25, with an overall range of ₹4–55 [1][2]; Superads median ~$0.10 (~₹8.5) [3] covers all categories. |
| 1c | Meta CTR | 0.8% | 1.2% | 2.5% | Range of 1.2–2.8% from a vendor [4] (weak). The low case is an assumption. |
| 1d | Cost per lead (organiser signup intent) | ₹1,500 | ₹600 | ₹250 | India: ₹150–2,000 overall, finance ₹400–2,000 [5]; edtech ₹200–450 [2]. No B2B-SMB-specific India CPL found. **Weak.** |
| 2 | Landing visit to signup | 1% | 3% | 6% | Unbounce SaaS median 3.8% (41k pages, Q4 2024) [6]; First Page Sage B2B SaaS PPC 0.7%, blended 1.1% [7] (relayed via a secondary source). |
| 3 | Signup to first real transaction | 15% | 30% | 45% | SaaS 7-day activation median 41.7%, quartiles 19% / 71% (one agency's 38 products) [8]; Userpilot mean 37.5% (n=62) [9]. The first *paid ticket* needs a real event plus buyers, which is a harder bar than in-app activation, so plan below these medians. No Razorpay, Instamojo or Stripe activation disclosure found. |
| 4 | Monthly logo churn (active organisers) | 8% | 5% | 3% | SMB SaaS 3–7% per month [10][11]; SMB under $10K ACV ~4.1% [12]; Lenny's "good" for SMB is 2.5–5% [13]. Workshop organisers run events episodically, so expect churn above SaaS levels. Implied 3-month retention: ~78% / 86% / 91%. No Topmate, Gumroad, Teachable or Eventbrite cohort data found. **This needs data.** |
| 5 | Share of new customers from referral | 10% | 25% | 50% | The only number found is Instamojo's claim of "80% word of mouth" [14] (AN, undated, **weak**). Razorpay is described as developer word-of-mouth with no percentage given [15]. 80% should not be used as a planning value. |
| 6 | Buyer behaviour when a fee is added | All-in price: conversion −14%, spend −21% | n/a | n/a | StubHub randomised trial (Blake et al., Marketing Science 2021) [16][17]. Buyers who saw fees only at checkout ("drip pricing") were 14% more likely to buy and spent 21% more than buyers shown all-in prices upfront. **Important: this study measured hidden-fee vs transparent-fee presentation, NOT fee vs no-fee.** It does not directly tell us the drop-off from adding a 3% buyer fee vs. a competitor that charges no buyer fee (e.g. Razorpay or UPI). The 14% figure is the cost of *transparency*, not the cost of *the fee itself*. For COFEE's case, the relevant question is: how many buyers abandon when they see a 3% surcharge that BMS/Razorpay/UPI don't charge? No study measuring this was found. The StubHub number is a floor for the planning range, not a ceiling. No BookMyShow convenience-fee drop-off study found. |
| 7a | PG cost (Cashfree list price) | 1.95% (cards, netbanking, wallets, UPI) | 0% promo up to ₹20L GMV/month | n/a | Cashfree list price 1.95%; RuPay credit card on UPI 2.15%; 0% offer is limited-time and fair-use, and is withdrawn if credit cards are 60% or more of GMV [18][19]. The policy UPI MDR on P2M is zero, so the "UPI costs nothing" premise depends on CoFee Connect's own terms with Cashfree. **Need CoFee's actual rate card.** |
| 7b | Chargebacks, event ticketing | 0.9% | 0.3% | 0.07% | Industry table 0.9% [20] (weak); RunSignup 0.2–0.3% per month [21]; Spektrix 0.07% [22]; Visa VAMP threshold 0.5% from 2026 [22]. No published refund-rate benchmark found. Assume 2–5% refunds for cancellations (**assumption**). |

### Worked CAC per activated organiser (derived from the ranges above)
CAC per activated organiser = CPL ÷ activation rate.
- Low: ₹1,500 ÷ 15% ≈ **₹10,000**
- Mid: ₹600 ÷ 30% ≈ **₹2,000**
- High: ₹250 ÷ 45% ≈ **₹560**

Cross-check from clicks: ₹20 CPC ÷ 3% signup = ₹670 per signup; ₹670 ÷ 30% = ₹2,200 per activated organiser, which agrees with the mid case.

### Organiser LTV and payback (derived)

Revenue per organiser uses the case-specific events/year (12/18/24), seats (10/15/20), and avg price across Kochi + Bengaluru, at 3%+3% fees minus 1.95% PG cost. Numbers from `model_v2.py`.

| Case | Monthly rev/org | Expected lifetime | LTV | CAC | LTV:CAC | Payback | Annual ad spend |
|---|---|---|---|---|---|---|---|
| Low | ₹559 | 12.5 months | ₹6,985 | ₹10,000 | **0.7×** | 17.9 mo (exceeds lifetime) | ₹2,790 (₹232/mo) |
| Mid | ₹1,257 | 20 months | ₹25,146 | ₹2,000 | **12.6×** | 1.6 mo | ₹9,900 (₹825/mo) |
| High | ₹2,235 | 33 months | ₹74,508 | ₹556 | **134×** | 0.2 mo | ₹24,439 (₹2,037/mo) |

**What this tells us:**
- **Low case: acquisition destroys value.** LTV:CAC of 0.7× means CoFee loses ~₹3,000 on every organiser it acquires through ads. Combined with ₹10,000/month ops, the business never breaks even.
- **Mid case: per-organiser economics are healthy** (12.6× is well above the 3× threshold), but the annual ad spend is only ₹9,900 — that's how few organisers there are to acquire. There are only ~6 active organisers by month 24. Total year-2 fee income is ₹0.7L — the problem is the pool, not the unit economics.
- **High case: everything works** — but it requires the organiser count, conversion rates, and churn to all land at the optimistic end simultaneously.

### ⚠ Churn is the wrong concept for episodic organisers
The 3–8% monthly churn figures above come from SaaS subscription benchmarks, which measure permanent cancellations. Workshop organisers are episodic: a pottery studio may run 6 events over 6 weeks, pause during monsoon, and return in October. This is not churn — it is dormancy. The model (and projection) treat any month without an event as attrition and never recover those organisers.

**The correct model** would separate:
- **Permanent attrition** (organiser tried COFEE and switched to something else or stopped running events): probably 2–4%/month (**assumption**).
- **Seasonal dormancy** (organiser is inactive this month but will return): captured by the seasonality index, not by churn.

Using SaaS churn for both effects likely **overstates attrition by 1.5–3×**, making the low case look worse than reality and the monsoon months look worse than they are. Until COFEE has its own cohort data, this remains a known bias in the model. **The projection numbers should be read with this in mind: actual retention is probably better than the model shows.**

### Original payback example (unchanged, for reference)
(**Assumption**): an organiser running a 30-seat workshop at ₹1,000 generates GMV of ₹30,000. CoFee's take is 6% (₹1,800) minus about 2% PG cost (₹600), leaving about **₹1,200 net per event**. At the mid case, that is roughly 2 events to pay back CAC. At the low case it is roughly 8 events, against 5–8% monthly churn. The model is therefore very sensitive to activation and churn, the two least-evidenced steps.

## The real constraint: market size, not cost

In the mid case, the model implies monthly ad spend of only ~₹825 (Kochi + Bengaluru combined). The ₹10,000/month ops cost is 12× the acquisition cost. This means:
- **Acquisition efficiency barely matters.** Even if leads were free, the mid case still produces only ~6 active organisers at month 24.
- **The bottleneck is the pool of addressable organisers (~300 in two cities), not the funnel.** Improving conversion from 3% to 6% doubles organisers from 6 to 12 — still small.
- **The numbers only work if either (a) the organiser count is at the high end (~570), or (b) COFEE expands to 4–5 cities, or (c) each organiser runs more events than assumed.**

This is a market-size problem, not a funnel problem. The ₹50k ad test (below) is still worthwhile — it measures real conversion — but it cannot fix a market that is too small.

## Gaps / what would settle them
- CoFee's own Meta lead-ads test (about ₹50k over 2–4 weeks) to measure real CPL and activation. This is the cheapest way to replace steps 1–3.
- CoFee Connect's Cashfree rate card (7a).
- Organiser churn: retention cohorts from CoFee's existing event module. **Note:** what is really needed is not SaaS-style churn but the distinction between permanent attrition and seasonal dormancy (see the churn section above).
- Buyer-fee drop-off: an A/B test on CoFee checkout. The StubHub study (row 6) is about fee transparency, not fee existence. No Indian fee-vs-no-fee study exists.

## Sources
1. upGrowth, Instagram ads pricing India 2026 (VB). https://upgrowth.in/instagram-ads-pricing-india-2026/
2. OwlClaw, Meta ads benchmarks India (VB, client data). https://owlclaw.com/benchmarks/meta-ads-benchmarks-india
3. Superads, Facebook CPM/CPC India (VB, aggregated from more than $3B in ad spend). https://www.superads.ai/facebook-ads-costs/cpm-cost-per-mille/india
4. Sotros Infotech, Paid social benchmarks India & SEA 2026 (VB, weak). https://sotrosinfotech.com/blog/paid-social-ads-benchmarks-india-southeast-asia-2026/
5. upGrowth, CPL fintech/lending India (VB). https://upgrowth.in/cost-per-lead-fintech-lending-india-google-meta-benchmarks/
6. Unbounce, SaaS conversion benchmark (VB, large dataset). https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/
7. SaaS Hero, summarising First Page Sage (VB, secondary). https://www.saashero.net/content/landing-page-conversion-rate-benchmarks/
8. Visionary Marketing, SaaS onboarding benchmark 2026 (VB). https://visionary-marketing.co.uk/blog/customer-onboarding-statistics-2026
9. Userpilot, activation rate (VB, n=62). https://userpilot.com/blog/activation-rate/
10. Vena, SaaS churn rate (VB, citing Recurly/Paddle). https://venasolutions.com/blog/saas-churn-rate
11. Recurly, churn benchmarks (CD/VB). https://www.recurly.com/research/churn-rate-benchmarks
12. CRV, SaaS churn benchmarks (VB/investor). https://crv.com/content/saas-churn-rate
13. Lenny's Newsletter, what is good monthly churn (2022, ProfitWell data). https://www.lennysnewsletter.com/p/what-is-good-monthly-churn
14. Sacra, Instamojo/payment links (AN, weak). https://sacra.com/chat/h/94847a34-2449-4e8e-aaa7-070351c45146/
15. Contrary Research, Razorpay (VB/analyst). https://research.contrary.com/reports/razorpay
16. Blake, Moshary, Sweeney, Tadelis, "Price Salience and Product Choice" (PS). https://faculty.haas.berkeley.edu/stadelis/AIP.pdf
17. Berkeley Haas newsroom summary (PS summary). https://newsroom.haas.berkeley.edu/research/buyer-beware-massive-experiment-shows-why-ticket-sellers-hit-you-with-hidden-fees-drip-pricing/
18. Cashfree pricing docs (CD). https://www.cashfree.com/docs/help/account/pricing
19. Cashfree, payment gateway charges (CD). https://www.cashfree.com/payment-gateway-charges/
20. SeamlessChex, chargeback rates by industry (VB, weak). https://www.seamlesschex.com/blog/chargeback-rates-by-industry
21. RunSignup/TicketSignup, chargebacks (CD). https://info.ticketsignup.io/2025/02/11/ticketsignup-fights-chargebacks-for-customers/
22. Spektrix, ticketing fraud detection (CD). https://www.spektrix.com/en-us/blog/ticketing-fraud-detection/
