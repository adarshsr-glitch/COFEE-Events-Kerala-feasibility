# COFEE Events commercial feasibility: revenue-quality and cost inputs (2% organiser fee + 3% buyer booking fee, Kerala)

Compiled 14 Dec 2026. Scope: fill gaps left by `../COFEE Events Kerala viability/payments_tax_regulation.md` (cited below as **PAY**), `../COFEE Events Kerala viability/gtm_economics_analogues.md` (**GTM**) and `~/Downloads/research-findings (1).md` (**RF**). Figures already in those notes are reused by reference rather than re-researched. Anything new was accessed on **14 Dec 2026** unless the row says otherwise.

Classification:
- **Observed**: seen directly on a live page or checkout.
- **Reported**: published by a named source. I read it, or the search snippet named the source.
- **Estimate**: derived by me; the method is shown.
- **Assumption**: no benchmark exists, so I picked a value.

Confidence is High, Med or Low.

## Inputs table (for the modeller)

All values are per ticket or per order on COFEE's own payments stack unless the unit says otherwise. "Pass-through" lines are not COFEE revenue or cost.

| # | Parameter | Low | Base | High | Unit | Class | Conf. | Basis / source (detail in sections below) |
|---|---|---|---|---|---|---|---|---|
| 1 | Organiser platform fee (list) | 2.0 | 2.0 | 2.0 | % of ticket base price | Given | High | COFEE offer |
| 2 | Buyer booking fee (list) | 3.0 | 3.0 | 3.0 | % of ticket base price (ex-GST) | Given | High | COFEE offer; TicketCookie also charges 3% (RF, observed 14 Dec) |
| 3 | GST on COFEE's 2% and 3% fees | 18 | 18 | 18 | % of fee | Reported | High | PAY §5; KonfHub, Cashfree and Razorpay all charge 18% on platform fees |
| 4 | Fee quoted GST-**exclusive** (COFEE nets the full 2% + 3%) vs **inclusive** (nets 2%/1.18 + 3%/1.18) | inclusive: 4.24 | exclusive: 5.00 | exclusive: 5.00 | % of ticket base kept by COFEE | Estimate | High | Arithmetic. Market norm: KonfHub, District and BMS add 18% on top or break it out; TicketCookie shows ₹0 GST on its fee line (§1) |
| 5 | Ticket GST: ≤₹500 / >₹500 (concerts, theatre, sport) / IPL-type | 0 | 18 | 40 | % of admission value; **organiser's liability, pass-through** | Reported | High | Notif. 12/2017 Entry 81; Notif. 15/2025-CT(R); GST Council FAQ (PAY §5). 28% no longer applies to event admission after 22 Sep 2025 |
| 6 | GST TCS, s.52 CGST Act (on taxable, i.e. >₹500, tickets) | 0.5 | 0.5 | 0.5 | % of net taxable value; **withheld from organiser, pass-through** | Reported | High | Notif. 15/2024-CT (PAY §6) |
| 7 | Income-tax TDS, s.393(1) IT Act 2025 (ex-194-O) | 0.1 | 0.1 | 0.1 | % of gross sales; **withheld from organiser, pass-through** | Reported | Med-High | PAY §6 (₹5 lakh threshold for individual/HUF organisers) |
| 8 | Conversion loss from a **visible, upfront** 3% buyer fee | 0 | 2 | 5 | % of orders lost vs no buyer fee | Estimate | Low-Med | StubHub field experiment scaled; LocalCircles; Baymard; incumbents charge more (§2) |
| 9 | Extra loss if the fee or GST appears only at checkout (drip) | do not model | n/a | n/a | n/a | Reported (law) | High | CCPA Dark Patterns Guidelines 2023; BMS among those fined in 2026 (PAY §8). Treat as a compliance must, not a scenario |
| 10 | Share of organisers who accept 2% (vs walk to 0% tools) | 30 | 50 | 70 | % of pitched small organisers who convert | Assumption | Low | No survey of absorb vs pass-on found (§3). Cashfree 0% offer on first ₹20 lakh GMV until 31 Mar 2027 is a direct 0% substitute |
| 11 | Of accepting organisers, share passing the 2% on to buyers (raises buyer fee to ~5%) | 20 | 40 | 60 | % | Assumption | Low | KonfHub and Tikkl let organisers pass fees on; Eventbrite defaults to buyer-pays (§3) |
| 12 | Blended processing cost, in-house stack, base mix (no UPI MDR) | 0.2 | 0.355 | 0.8 | % of buyer gross | Estimate | Med | PAY inputs table (reuse) |
| 13 | UPI P2M MDR on orders >₹2,000 (non-exempt merchant) | 0 | 0 (Dec 2026); 0.4 from 2027 | 0.4 (cap ₹300) | % of order | Reported | Med | NPCI circular 15 Sep 2026. Start deferred; 1 Jan 2027 reported as likely; no confirmed date found 14 Dec (§4) |
| 14 | Third-party PG list price (if COFEE priced as an outside merchant) | 1.95 | 2.0 | 2.15 | % + 18% GST | Observed | High | Cashfree page 14 Dec: 1.95% standard; Razorpay 2% (PAY) |
| 15 | Instant/same-day settlement fee | 0 | 0.30 | 0.30 | % of settled amount | Observed | High | Cashfree page 14 Dec. T+1 offered under festive offer |
| 16 | Refund processing fee (PG) | 0 | 0 | 0 | ₹ | Observed (absence) | Med | Not listed on Cashfree's page; MDR not returned on refund (Razorpay, PAY) |
| 17 | Network fee per chargeback at **first** stage | 0 | 0 | 0 | ₹ | Reported | High | Razorpay docs: Nil for Visa, MC, RuPay, UPI at the chargeback stage |
| 18 | Cost per chargeback incl. lost ticket value + internal handling (not escalated) | 150 | 300 | 600 | ₹ + disputed amount | Estimate | Low-Med | PAY blog range retained as an all-in ops cost. Fees apply only if escalated |
| 19 | Escalated dispute fee (arbitration) | 3,000 (RuPay) | 3,500 (UPI ₹500 + ₹3,000 + GST) | ~₹53,000 (Visa $600) | ₹ per arbitration | Reported | High | Razorpay chargeback-fee table |
| 20 | Card chargeback rate | 0.1 | 0.3 | 1.0 | % of card txns | Estimate | Low | PAY §4 (reuse) |
| 21 | Event cancellation / postponement rate (fees refunded) | 1 | 2 | 5 | % of events | Reported (1–2%) / Assumption (5%) | Low-Med | Billboard: Ticketmaster/Live Nation historical 1–2%. Kerala monsoon/Nipah/permission risk → 5% high |
| 22 | Is the buyer fee refunded on organiser cancellation | yes | yes | yes | n/a | Reported | Med | District terms: fee refundable when the merchant cancels (one clause conflicts); E-Commerce Rules push towards it (PAY §8) |
| 23 | Salesperson cost (given ₹30,000/month) fully loaded | 33,000 | 38,000 | 45,000 | ₹/month | Estimate | Med | ₹30k × 1.05–1.15 CTC loading + ₹3–5k travel/phone + incentive (GTM §4 method). ₹30k is at the top of the Kochi field band (Indeed ₹19.4k avg; postings ₹20–30k) |
| 24 | New active organisers signed per rep per month | 3 | 6 | 10 | organisers | Assumption anchored on analogues | Low | Paytm field roles 10–15 merchant visits/day; Petpooja ~3,000 restaurants/month with ~350 field sales ≈ 8–9 per rep-month (§5) |
| 25 | Organiser CAC (field sales only) | 3,300 | 6,300 | 15,000 | ₹ per active organiser | Estimate | Low | Row 23 ÷ row 24 (low cost/high productivity → low CAC) |
| 26 | Organiser referral reward (if used) | 500 | 1,000 | 2,500 | ₹ per activated organiser | Assumption | Low | No Townscript/Insider/District organiser referral programme found (§5) |
| 27 | Meta CPC / CPM, India | ₹8 / ₹50 | ₹15 / ₹85 | ₹28 / ₹120 | ₹ | Reported | Med | GTM inputs (reuse). No Kerala-specific data |
| 28 | Paid CAC per ticket buyer (not recommended at 5% take) | 250 | 500 | 1,500 | ₹ per first order | Estimate | Low | RF §6A; GTM §1 |
| 29 | Organiser-acquisition ad cost (Meta lead ads to organisers) | 150 | 400 | 1,000 | ₹ per lead | Assumption | Low | No reliable India B2B CPL found. LinkedIn India CPC ₹150–650 (vendor) |
| 30 | Lead → active organiser conversion | 5 | 10 | 20 | % | Assumption | Low | No benchmark |
| 31 | Kochi micro-creator Reel / Kerala aggregator-page post | 8,000 / 10,200 | 25,000 / 11,220 | 80,000 / 11,220 | ₹ per post | Reported | Med | GTM §2 (reuse) |
| 32 | Support contacts per order | 1 | 2 | 5 | % of orders | Assumption | Low | No ticketing benchmark found |
| 33 | Cost per support contact | 25 | 50 | 130 | ₹ per contact | Reported (vendor) | Low | Chat ₹25–45; voice ₹55–75 (BPO) to ₹85–130 (in-house) |
| 34 | Support/ops executive, Kochi | 2.3 | 2.9 | 3.5 | ₹ lakh/yr base | Reported | Med | GTM §4 (reuse) |
| 35 | Gate-scanning / entry staff day rate, Kochi | 700 | 1,000 | 2,500 | ₹ per person per day | Estimate | Low | Proxies: Kochi ticket-checker/ground-staff ₹1,000–2,500/day listing; Kochi promoter ₹16–25k/month ≈ ₹650–1,000/day. Normally the organiser's cost |
| 36 | Scanners needed | 1 per 300 | 1 per 500 | 1 per 800 | attendees | Assumption | Low | No source |

**Net revenue per ₹1,000 base-price ticket (Estimate, rows 1–4, 8, 12):**
- **Fees GST-exclusive.** COFEE nets ₹20 + ₹30 = ₹50. The buyer pays ₹1,000 + ₹180 ticket GST (organiser's) + ₹30 + ₹5.40 = ₹1,215.40. The organiser pays ₹20 + ₹3.60 GST, and can claim ITC on the ₹3.60 if registered. Processing at 0.355% of buyer gross is about ₹4.31, which leaves a contribution of about **₹45.7 per ticket before conversion loss**.
- **Fees GST-inclusive.** COFEE nets ₹16.95 + ₹25.42 = ₹42.37, which leaves a contribution of about **₹38.1**.
- **₹400 ticket (≤₹500, no ticket GST).** Exclusive: COFEE nets ₹20, and the buyer pays ₹400 + ₹12 + ₹2.16. **The fee itself still carries 18% GST.** Inclusive: COFEE nets ₹16.95.

---

## 1. GST on platform fees, how the 3% is displayed, ticket GST, TCS/TDS treatment

### Takeaway
Both COFEE fees are COFEE's own taxable services at 18% GST. The 2% is billed to the organiser and the 3% to the buyer. Market practice in India is to quote platform fees **exclusive** of GST and itemise the GST at checkout (KonfHub, District, BookMyShow's breakdown). TicketCookie's 3% shows no separate GST line, which suggests its fee is GST-inclusive.

Ticket GST is the organiser's liability: 0% up to ₹500 per person, 18% above, and 40% for IPL-type sport. COFEE only passes it through.

TCS at 0.5% (on taxable tickets only) and TDS at 0.1% are withheld from organiser payouts and are not COFEE cost or revenue. Quoting "3% + GST" keeps 5.0% of ticket value. Quoting "3% inclusive" keeps about 4.24%. Either way, the all-in price must be visible from the first price shown.

### Cited Findings
- **18% GST on platform/convenience fees.** KonfHub: "18% GST is applicable on both KonfHub Fee & Payment Gateway Fee"; Lite is "2.5% + 18% GST" and Silver "3.75% + 18% GST". Observed 14 Dec 2026; High. — [KonfHub pricing](https://konfhub.com/pricing). Cashfree deducts 18% GST from settlements. Observed 14 Dec 2026. — [Cashfree charges](https://www.cashfree.com/payment-gateway-charges/). Commentary and SAC-code ambiguity are covered in PAY §5. — [TaxGuru](https://taxguru.in/?p=1108049)
- **Who bears fee and GST: organiser's choice (KonfHub).** "Organiser" builds the fee into the listed price. "Attendees" adds it on top at checkout. Ticket tax is handled the same way: organiser-borne (inclusive) or attendee-borne (added at checkout). Organisers without GST registration can choose "No tax" and accept responsibility. Observed 14 Dec 2026; High. — [KonfHub help: tax and charges](https://help.konfhub.com/payments/india/tax-and-charges)
- **District/Zomato.** Its events policy defines a "Convenience Fee" charged to attendees with GST added on top (search-result summary of the Eternal policy page; Reported, Med). — [Eternal events policy](https://www.eternal.com/policies/events/). District's booking terms say the fee varies by cart value, time of day and season. They do not say whether GST is inclusive. The fee is "non-refundable except for the Event(s) which are cancelled by the Merchant(s)", but s.7(a) excludes convenience fees from refunds, so the terms conflict. Observed 14 Dec 2026. — [District booking terms](https://district.in/policies/events/booking-terms). District's organiser commission is defined as "percentage (%) plus applicable taxes … per Gross Ticket(s) Value", i.e. GST-exclusive. Reported. — [Eternal events policy](https://www.eternal.com/policies/events/)
- **BookMyShow.** The checkout breaks the convenience fee into a base amount plus 18% IGST. Examples: ₹64 + ₹11.52 = ₹75.52 (2019); ₹37 + ₹6.66 on a ₹310 ticket (2019); ₹16.80 + ₹3.02. Reported; old examples; Med. — [Deccan Herald](https://deccanherald.com/india/karnataka/bengaluru/internet-handling-fee-under-scrutiny-731842.html); [Dazeinfo 2019](https://dazeinfo.com/2019/03/15/bookmyshow-illegally-charging-internet-handling-fee/); [The News Minute](https://www.thenewsminute.com/amp/story/telangana/case-against-bookmyshow-pvr-levying-internet-handling-fee-customers-98257)
- **TicketCookie (Kerala, Manorama-linked).** Observed 14 Dec 2026, from RF §5:
  - ₹1,248 of tickets → 3% fee ₹37.44, shown with ₹0 GST on the fee, + ₹224.64 GST (18% of ₹1,248, i.e. ticket GST added at checkout) = ₹1,510.08.
  - ₹299 ticket → ₹8.97 fee, with no GST.
  - So the 3% is computed on the ticket base price and appears GST-inclusive (or GST is not charged on it). Ticket GST is added at checkout. — RF §5, [TicketCookie events](https://www.ticketcookie.com/events)
- **Townscript.** Its pricing page says "Townscript and Townhall services are no longer operational", so it no longer sets a current display norm. Observed 14 Dec 2026; High. — [Townscript pricing](https://www.townscript.com/pricing)
- **Ticket GST rates.** Exempt ≤₹500 per person (Entry 81, Notif. 12/2017, raised from ₹250 by Notif. 2/2018). 18% above ₹500, with a cliff effect on the whole value. 40% for IPL-type sport, casinos and race clubs from 22 Sep 2025; IPL was **28%** before that. Cinema is 5% ≤₹100 and 18% above. The 28% slab no longer applies to event admission. Reported; High. — PAY §5: [GST Council FAQ Sep 2025](https://gstcouncil.gov.in/sites/default/files/2025-09/faq_0.pdf); [Notif. 15/2025-CT(R)](https://bcasonline.org/wp-content/uploads/2025/09/No.15-2025-Central-Tax-Rate.pdf); [Upstox](https://upstox.com/news/business-news/tax/ipl-tickets-casino-entries-lottery-and-betting-to-attract-40-gst-from-september-22/article-180684/)
- **TCS s.52.** 0.5% total (0.25% CGST + 0.25% SGST intra-state) of the net value of taxable supplies, from 10 Jul 2024. Reported; High. — PAY §6: [Taxmann](https://www.taxmann.com/post/blog/ecos-to-collect-0-5-tcs-on-net-value-of-taxable-supplies-made-through-it-by-other-suppliers-notification/)
- **TDS.** 0.1% on gross sales via an e-commerce operator. Section 194-O (from 1 Oct 2024) became s.393(1) of the Income-tax Act 2025 from 1 Apr 2026, with a ₹5 lakh threshold for individual/HUF participants. Reported; Med-High. — PAY §6: [TDSMan Nov 2026](https://blog.tdsman.com/2026/11/tds-on-e-commerce-transactions-section-3931-194o/); [Income Tax Dept s.194-O](https://incometaxindia.gov.in/w/section-194-o-6)

### Inferences
- **Treatment in the model** (Estimate):
  - **Revenue** is COFEE's fees net of GST.
  - **Output GST** of 18% on fees is collected and remitted. It is neither revenue nor cost if fees are GST-exclusive.
  - **Ticket GST** belongs to the organiser. COFEE collects it within the ticket amount and settles it to the organiser, who files it.
  - **TCS 0.5%** applies only to taxable tickets (>₹500) and **TDS 0.1%** to gross. Both are deducted from organiser settlements, deposited monthly by COFEE, and credited to the organiser's GST cash ledger or Form 26AS. They are a working-capital timing item and a compliance cost (monthly GSTR-8, quarterly TDS return), **not P&L**.
  - **GST on Cashfree/Omniware/bank fees** is ITC-able if COFEE is registered.
- **Recommended display.** Show "₹1,000 + ₹35.40 booking fee (incl. GST)" on the event page, or the all-in total. Option 4 in the table ("3% + GST", i.e. 3.54% to the buyer) earns 0.76 pp more per ticket than a 3%-inclusive fee. Its risk is a visibly higher fee than TicketCookie's 3%.
- **Unregistered organisers bear the 18% GST on the 2% as a real cost**, which makes the 2% effectively 2.36%. Most small Kerala organisers are below the GST registration threshold, so frame the fee as 2.36% all-in in the sales pitch (Estimate).
- **₹500 threshold.** Keep the 3% fee invoiced as COFEE's own supply, separate from the organiser's ticket price. Otherwise a ₹490 ticket plus fee could cross ₹500 and become fully taxable (PAY §5 inference).
- The TicketCookie pattern of adding ticket GST at checkout sits close to the CCPA "drip pricing" definition. COFEE should not copy it.

### Gaps
- No primary current (2025–26) BookMyShow live-event checkout breakdown was captured. The BMS examples are 2019-era movie bookings.
- I could not open TicketCookie's terms (HTTP 403), so whether its 3% is GST-inclusive or GST is not charged is inferred, not confirmed.
- The GST registration threshold for service-only organisers in Kerala (₹20 lakh) and the TCS exemption for unregistered suppliers through an ECO (Notif. 65/2017) were not re-verified this session.
- The no-PAN TDS rate under s.393 was not verified.

---

## 2. Buyer-fee acceptance: abandonment and conversion loss from a visible 3% fee

### Takeaway
"Extra costs" is the top avoidable reason for checkout abandonment worldwide: 40% of non-browsing abandoners per Baymard. But the best causal evidence (StubHub) concerns fees shown *late* versus *upfront*, and a fee about 5x COFEE's. Indian consumers resent convenience fees (83% "pay disapprovingly") yet mostly pay them (only 5% prefer queuing). Courts upheld the fees in 2025. Kerala's TicketCookie already charges 3% and BMS/District charge more.

A defensible loss for a 3% fee shown upfront is **0–5% of orders, base 2%**. Drip-style disclosure is not a modelling option because it is prohibited.

### Cited Findings
- **Baymard.** Average documented cart abandonment is 70.22% (50 studies, 2006–2025). Excluding the 42% who were "just browsing", 40% cite "extra costs too high (shipping, tax, fees)" and 12% "couldn't see/calculate total order cost up-front". Fixing checkout usability could raise conversion by 35.26% for an average large site. US sample; survey date and n not shown on the page. Reported; accessed 14 Dec 2026; Med. — [Baymard cart abandonment](https://baymard.com/blog/cart-abandonment-rate). An earlier Feb 2024 Baymard survey figure of 48% is cited by eMarketer. — [eMarketer](https://www.emarketer.com/content/extra-costs-are-the-top-reason-consumers-abandon-online-carts?utm_id=cotd.6.7.2024)
- **StubHub field experiment** (Blake, Moshary, Sweeney, Tadelis):
  - Users shown fees only at checkout were about **14% more likely to buy** and **spent about 21% more** than users shown all-in prices.
  - Fees were about **15% of ticket price**, plus shipping and handling.
  - Veteran users still spent about 15% more.
  - About a quarter of the spending gap came from buying pricier seats.
  - Sample: half of all US StubHub users ("millions").
  - Reported; High for direction, Med for transfer to India. — [Berkeley Haas newsroom, Feb 2021](https://newsroom.haas.berkeley.edu/research/buyer-beware-massive-experiment-shows-why-ticket-sellers-hit-you-with-hidden-fees-drip-pricing/); [NBER w25186](https://www.nber.org/papers/w25186.pdf)
- **LocalCircles (India), fieldwork 16 Jun–19 Oct 2023, 32,000+ responses, 319 districts:**
  - 83% "pay disapprovingly" when paying convenience fees for online tickets or services.
  - 10% "happily pay" to avoid queues; 5% prefer to stand in a queue.
  - 79% are "fed up" with excessive fees.
  - 84% want government and PSUs such as IRCTC to stop charging them.
  - Fees reach "as high as 20%" of transaction value.
  - No abandonment percentage was reported. Reported; Med. — [Outlook Business, 25 Oct 2023](https://www.outlookbusiness.com/news/majority-of-consumers-disapprovingly-pay-convenience-fees-on-online-platforms-survey); [Business Standard](https://business-standard.com/amp/companies/news/79-consumers-fed-up-with-excessive-convenience-fee-localcircle-survey-123102401036_1.html)
- **Bombay High Court, 10 Jul 2025** (PVR Ltd v. State of Maharashtra, WP 497/2014). The court quashed the 2013–14 Maharashtra orders banning convenience fees on online cinema tickets as lacking legislative backing and violating Art. 19(1)(g). Booking online is the consumer's choice, and charging for it is a legitimate business practice. Reported; High. — [Bar & Bench](https://www.barandbench.com/news/litigation/win-for-pvr-bookmyshow-as-bombay-high-court-allows-convenience-fees-on-online-movie-tickets); [Business Standard](https://www.business-standard.com/india-news/bombay-hc-bookmyshow-pvr-convenience-fee-online-ticket-ruling-125071100495_1.html)
- **Andhra Pradesh State Commission, reported Jan 2025.** It set aside a district order against BookMyShow and held that the convenience-fee model is transparent and not a deficiency of service. Reported (law firm release); Med. — [Trilegal](https://trilegal.com/news-insights/trilegal-successfully-represented-big-tree-entertainment-validating-bookmyshow-convenience-fee/)
- **Earlier contrary order (2021).** A Hyderabad commission ordered BMS to refund internet-handling charges (₹39.64 and ₹59.46, less ₹6 each), noting an RBI RTI reply that BMS had no authorisation to collect them. Reported; Med. — [Free Press Journal](https://www.freepressjournal.in/business/hyderabad-court-fines-bookmyshow-pvr-for-unfair-internet-handling-fees); [Inc42](https://inc42.com/buzz/the-ills-of-tech-movie-ticket-booking-sites-not-allowed-to-charge-internet-handling-fees)
- **Dark patterns (India).** The CCPA Guidelines of 30 Nov 2023 ban drip pricing. In 2026 the CCPA fined nine platforms, including BookMyShow, which was told to remove a pre-ticked ₹1 donation. Reported; High. See PAY §8. — [PIB 30 Nov 2023](https://pib.gov.in/PressReleasePage.aspx?PRID=1983994); [afaqs](https://www.afaqs.com/news/mktg/ccpa-fines-zepto-bookmyshow-indigo-and-six-others-over-dark-patterns-12235494)
- **US comparison.** The FTC's junk-fee rule requiring all-in pricing for live-event tickets took effect in May 2025. Reported; Med. — [Consumer Reports/NCSL 2026](https://advocacy.consumerreports.org/wp-content/uploads/2026/07/NCSL-Takeaway-2026-Junk-Fees.docx-1.pdf)
- **Kerala market norm.** TicketCookie charges buyers 3% (Observed 14 Dec, RF §5). BMS/District convenience fees are estimated at 7–20% plus GST (anecdotal, RF §1). LocalCircles reports fees up to 20%.

### Inferences
- **Conversion-loss range for a visible 3% fee (Estimate):**
  - **(a) StubHub scaling.** An upfront 15% fee cost about 12% of purchases (1 − 1/1.14) relative to hiding it. Scaled linearly to 3%, that is about 2.5%. This overstates the impact of a fee that is shown all along and was always expected, and understates it if buyers compare against a 0% organiser link.
  - **(b) Price-elasticity framing.** A 3% price rise × elasticity of −0.5 to −1.5 (Assumption; no clean live-event elasticity found) gives a 1.5–4.5% volume loss.
  - **(c) Floor of 0%.** The buyer usually cannot buy the same event elsewhere: the organiser is the only seller, and COFEE's fee is lower than the BMS/District alternative.
  - **Result:** low 0%, base 2%, high 5%. Use the high case where the organiser also sells via a fee-free UPI link or at the door, so buyers can easily bypass the fee.
- **Where the high end bites.** The risk sits with college fests, community events and ≤₹300 tickets, where ₹9 can feel material, and with organisers who keep a parallel UPI/WhatsApp channel. The fee is least noticed on premium concerts, where BMS-style fees are normal.
- **The 2025 court rulings lower the legal risk of a buyer fee**, but the CCPA requires it to be shown up front and excludes pre-ticked add-ons. Model drip pricing as prohibited, not as an upside.

### Gaps
- No Indian study measuring checkout abandonment caused by a convenience fee. LocalCircles measures sentiment, not behaviour.
- No published price elasticity for Indian live-event tickets.
- The Baymard 40% figure is US-based, with sample size and date not shown on the page.
- No direct primary source found for the exact StubHub conversion statistics beyond the Haas summary and the NBER paper reference. The Haas article also contains a "45% less likely" statement whose definition is unclear.

---

## 3. Organiser-fee acceptance and competitor organiser commissions (2025–26)

### Takeaway
No source measures what share of Indian organisers pay, absorb or pass on platform fees. Platforms universally let organisers pass fees to buyers, and Eventbrite defaults to buyer-pays. Self-serve Indian rates cluster at **2.5–3.75% + GST including the gateway** (KonfHub). Marketplaces charge more: Tikkl 8% + PG, BMS around 12% (anecdotal), District contract-based and unpublished.

COFEE's real competition for small organisers is 0%:
- **Cashfree's own festive offer: 0% platform fee on the first ₹20 lakh GMV for new merchants until 31 Mar 2027.**
- Direct UPI.
- KonfHub Freemium for free events.

Townscript has shut down.

### Cited Findings
- **KonfHub (Observed 14 Dec 2026; High):**
  - Freemium 0% for free tickets, up to 100 registrations.
  - Lite **2.5% + 18% GST**: UPI only, 300 registrations per event.
  - Silver (default) **3.75% + 18% GST**, inclusive of gateway charges, 2,500 registrations; non-INR 5% + GST.
  - Gold custom. Extra attendees ₹10 each.
  - Weekly settlement every Thursday.
  - — [KonfHub pricing](https://konfhub.com/pricing)
  - A third-party tracker reports that Lite rose from 2% to 2.5% in late Oct–early Nov 2026 (Reported; Med). — [PricingSaaS diff 2026W45](https://pricingsaas.com/companies/konfhub/diffs/2026W45)
- **Tikkl India (Observed 14 Dec 2026; High):**
  - Pro Events 8% per ticket, minimum ₹25,000 per event. Series/festivals 8%, minimum ₹50,000. Conferences 8%, minimum ₹1 lakh.
  - Card processing is extra at 2% + GST via Razorpay.
  - Tikkl does not charge attendees. Organisers absorb (recommended) or pass the fee on as a custom fee.
  - — [Tikkl pricing India](https://tikkl.com/corp/pricing-india)
- **District.** Commission is a percentage of gross ticket value plus taxes, set in the merchant agreement and not published. Third-party comparison sites confirm it is not public. Reported; Med. — [Eternal events policy](https://www.eternal.com/policies/events/); [Ticket Fairy comparison](https://www.ticketfairy.com/compare/ticketing/bookmyshow-vs-district)
- **BookMyShow** organiser commission is not published. About 12% is reported for comedians (anecdote, RF §1).
- **Townscript** is no longer operational (Observed). — [Townscript pricing](https://www.townscript.com/pricing). Before closure: 1.99% + ₹10 + 1.99% PG (RF §1).
- **Allevents.** Its official India organiser fee was not found. A third-party aggregator lists "flat fee per ticket + 5%" without confirming it applies to India. Unverified. — [xpay](https://www.xpay.sh/saas-pricing/allevents-in/)
- **TicketCookie** organiser commission is not public (RF §5).
- **Cashfree 0% offer (Observed 14 Dec 2026; High).** "Festive offer till 31-Mar-27": zero platform fees on the first ₹20 lakh GMV for new merchants who signed up from 21 Jul 2026, then 1.95% + GST. Excludes Amex, Diners, corporate cards, EMI, pay later and international. May be withdrawn if credit cards exceed 60% of GMV. One use per PAN or bank account. — [Cashfree charges](https://www.cashfree.com/payment-gateway-charges/)
- **Razorpay payment pages** cost 2% + GST, with UPI labelled "Zero MDR — 2% platform fee applies" (PAY §1). — [Razorpay pricing](https://razorpay.com/pricing/)
- **Pass-on defaults.** Eventbrite's default is that ticket buyers pay the fees, and organisers can switch this per ticket type. Vendor blogs (AttendStar, Ticket Fairy) say passing fees on risks abandonment while absorbing them cuts margin. I found no measured split. Reported; Low. — [Eventbrite help](https://www.eventbrite.co.uk/support/articleredirect?anum=7285); [AttendStar](https://www.attendstar.com/choosing-the-right-ticket-fee-strategy/); [Ticket Fairy blog](https://www.ticketfairy.com/blog/a-festival-producers-guide-to-ticketing-platform-cost-comparison-and-trade-offs)
- **Substitutes for small Kerala organisers** are Google Forms + UPI screenshots, Instagram/WhatsApp DMs, and Razorpay/Cashfree pages (RF §5, §4 point 4).

### Inferences
- **Effective organiser cost.** COFEE's 2% + 18% GST = 2.36% to an unregistered organiser. Against KonfHub Lite (2.95% all-in, UPI only), Silver (4.43% all-in) and Tikkl (8% + 2.36%), COFEE is cheapest among the paid tools. **Against a Cashfree page at 0% (until Mar 2027) or a personal UPI QR, it is not.**
- **Revenue risk from COFEE's own payment partner.** Cashfree markets 0% to the very small organisers COFEE would pitch. Price the 2% on the value of ticketing features (QR tickets, scanning, attendee data, GST/TCS handling, refunds), not on payments (Estimate).
- **Pass-on.** Organisers who pass COFEE's 2% on raise the buyer's total to about 5% + GST. That is still below BMS/District, but above TicketCookie's 3%. Model rows 10–11 of the inputs table as assumptions and test them in pilot sales calls.

### Gaps
- No Indian or global survey of the share of organisers who absorb vs pass on fees.
- No published BMS, District, Insider, Allevents or TicketCookie organiser commission for 2025–26.
- No data on the share of Kerala organisers using 0% tools.

---

## 4. Payment costs: MDR, settlement, refunds, chargebacks, cancellations

### Takeaway
PAY already covers MDR by method. The new findings are:
- **The UPI >₹2,000 MDR (0.4%, capped at ₹300) still has no confirmed start date.** The latest reports point to a likely 1 Jan 2027 deferral.
- Cashfree's live list price is 1.95% + GST, with instant settlement at 0.30% and no listed refund fee.
- **First-stage chargebacks carry no network fee** (Razorpay table). Only escalations are costly (₹3,000–3,500 for RuPay/UPI arbitration; $600–675 for Visa/Mastercard).
- Industry cancellation rates are historically 1–2% of events.

### Cited Findings
- **UPI MDR.** NPCI set 0.4% on P2M >₹2,000, capped at ₹300, originally effective 15 Oct 2026. Deferral reports point to 1 Jan 2027, and an exemption for turnover ≤₹40 lakh was under consideration. No confirmation of a final date was found as of 14 Dec 2026. Reported; Med. — [Inc42](https://inc42.com/buzz/upi-mdr-rollout-may-be-deferred-to-january-2027-amid-pushback-by-retailers/); [Business Today FAQ 15 Sep 2026](https://www.businesstoday.in/personal-finance/story/upi-mdr-rules-rs12-on-rs3000-rs200-on-rs50000-and-rs300-cap-on-rs75000-payments-check-faqs-555724-2026-09-15); [Outlook Money](https://www.outlookmoney.com/news/upi-mdr-rollout-may-be-delayed-to-january-2027-heres-why). Incentive-scheme budget: FY26 RE ₹2,196 crore; FY27 BE ₹2,000 crore (PAY §1).
- **Cashfree (Observed 14 Dec 2026):**
  - 1.95% standard; corporate cards 2.25%; Diners 2.95%; credit-card EMI 2.2%; international 2.99%.
  - Instant settlement 0.30% + GST; T+1 by 8 pm under the festive offer.
  - Zero setup fee. No refund fee or chargeback fee listed.
  - — [Cashfree charges](https://www.cashfree.com/payment-gateway-charges/)
- **Razorpay chargeback fees (Reported; High):**
  - Chargeback stage: **Nil** for Mastercard, Visa, RuPay and UPI.
  - Pre-arbitration: Mastercard USD 15, Visa USD 0.75.
  - Arbitration: Mastercard USD 675, Visa USD 600 (up from USD 500 on 1 Oct 2024), RuPay ₹3,000, UPI ₹500 + GST plus ₹3,000 + GST.
  - Under "deduct at onset" the disputed amount plus fees is debited when the dispute is raised.
  - — [Razorpay chargeback fees](https://razorpay.com/docs/payments/disputes/chargeback-fees-and-penalties.md)
- **Cashfree disputes.** The disputed amount is debited immediately. Disputes take about 3 months. Escalation carries a "hefty fee" (amount not stated). Reported; Med. — [Cashfree disputes overview](https://www.cashfree.com/docs/payments/manage/disputes/overview)
- **MDR is not returned on refunds.** — [Razorpay blog](https://razorpay.com/blog/refunds-and-mdr-in-payment-gateways/) (PAY §4)
- **Cancellation rate.** An industry executive is quoted that Ticketmaster, Live Nation and the industry "tend to have a 1%-2% cancellation rate historically". COVID-era spikes were much higher (Ticketmaster March 2020: 21% of altered events cancelled). Reported; Med (single quote; US). — [Billboard](https://www.billboard.com/pro/have-ticket-prices-gotten-too-high-touring-experts-weigh-in/); [AccessAA on Ticketmaster data](https://accessaa.co.uk/ticketmaster-data-showcases-percentage-of-cancelled-postponed-events/)
- **District refund timelines.** Merchant-approved refunds take 7–10 working days. Failed payments are processed in 3–5 days. Post-event claims must be raised within 72 hours. Observed. — [District booking terms](https://district.in/policies/events/booking-terms)

### Inferences
- **Cost per chargeback** (Estimate): on COFEE's in-house stack the first-stage network fee is about ₹0. The real cost is the lost ticket value (if lost), the MDR already paid, and 30–60 minutes of ops time. Keep ₹150/300/600 as an all-in handling cost, plus arbitration only in tail cases.
- **Settlement policy.** Paying organisers after the event (RF §6) nearly eliminates the chargeback/cancellation credit loss and earns float in escrow. It conflicts with organisers' cash-flow wishes, and KonfHub settles weekly.
- **Cancellation.** A 2% base is consistent with industry history. Use 5% as the Kerala high case (monsoon, Nipah-type closures, police/fire permission refusals; PAY §7). On cancellation, COFEE loses both fees and the card MDR.

### Gaps
- No Indian ticketing chargeback rate or cancellation rate.
- Cashfree's dispute fee schedule is not published.
- The Omniware / COFEE Connect rate card was not found publicly. It is the decisive input and must come from COFEE.

---

## 5. Organiser acquisition: field-sales productivity, CAC analogues, salaries, referrals

### Takeaway
There is still no public "organisers signed per rep" benchmark. Indian SMB analogues give order-of-magnitude anchors:
- Paytm field roles advertise **10–15 merchant visits a day**.
- Paytm's sales workforce is about 40,500 (Q4 FY26).
- **Petpooja reportedly onboarded 3,000+ restaurants a month with about 350 field salespeople, roughly 8–9 per rep-month.**

Event organisers buy episodically, so 3/6/10 active organisers per rep-month remains the right assumption band. At the given ₹30k salary, about ₹38k fully loaded, organiser CAC is roughly **₹3.3k–15k, base ₹6.3k**. No organiser referral programme was found at Townscript, Insider or District.

### Cited Findings
- **Paytm field-sales listings.** "Conduct daily market visits (e.g., 10–15 merchants per day)". A Kanpur listing offers ₹16,000–21,000 fixed with about ₹5,000 average incentive. Job-board data; Reported; Low-Med. — [apna.co Paytm FSE](https://apna.co/job/ahmednagar/field-sales-executive-651876576); [apna.co Paytm FSE Kanpur](https://www.apna.co/job/kanpur/field-sales-executive-532648377)
- **Paytm scale.** Sales workforce was 40,512 in Q4 FY26, up from 36,724. Device subscribers grew by 8 lakh in Q4 FY25 to 1.24 crore. Paytm hired about 2,000 sales staff between Sep and Dec 2024. Reported; Med. — [Paytm Q4 FY25 release](https://paytm.com/blog/investor-relations/paytm-q4-fy2025-revenue-reached-rs1911cr-ebitda-before-esop-and-pat-improved-to-rs81cr-and-rs23cr-respectively); [Inc42](https://inc42.com/features/payments-vs-lending-the-tale-of-paytms-two-engines/)
- **Petpooja.** "Onboarding 3000+ restaurants every month", per an undated Adgully article. — [Adgully](https://www.adgully.com/petpooja-continues-to-thrive-in-india-and-overseas-121677.html). Its field sales force grew to 350 after a 30-person inside-sales pilot (LeadSquared case study, search snippet; the page returned 403). — [LeadSquared](https://www.leadsquared.com/case-studies/petpooja-boosts-sales-and-reduces-lead-leakage-with-leadsquared/). Reported; Low-Med. The figures come from different dates.
- **Kochi salaries** (GTM §4, reused): sales executive average about ₹19,396/month (Indeed); live postings ₹20–30k plus perks; support ₹2.3–3.5 lakh/yr; KAM ₹4.8–8 lakh/yr. — [Indeed Kochi sales](https://in.indeed.com/explorer/sales-jobs-kochi,-kl)
- **Referral programmes.** No organiser referral scheme for Townscript (now closed), Insider/District or BMS was found in search. Indian SaaS refer-and-earn schemes (e.g. UrbanPiper, Shiprocket) exist but publish no event-specific amounts. — [UrbanPiper referral](https://urbanpiper.com/blog/urbanpiper-india-referral-program-everything-you-need-to-know); [Shiprocket roundup](https://www.shiprocket.in/blog/refer-and-earn-programs/)

### Inferences
- **Analogue productivity** (Estimate):
  - Paytm: 8 lakh net device adds per quarter ÷ about 36.7k sales staff ≈ 7 devices per head per month. This mixes device sales with other roles and counts net, not gross, adds.
  - Petpooja: 3,000 ÷ 350 ≈ 8.6 per field rep per month. This ignores inside sales, partners and self-serve.
  - Both are continuous-need SMBs. Event organisers have a narrow pre-event buying window and churn between events. That supports the 3/6/10 band, with 6 as base.
- **Loaded rep cost at ₹30k** (Estimate): ₹30k × 1.10 + ₹4k travel/phone + about ₹1k average incentive ≈ ₹38k/month. Low ₹33k, high ₹45k.
- **CAC = loaded cost ÷ organisers per month** = ₹38k ÷ 6 ≈ ₹6.3k base; ₹33k ÷ 10 = ₹3.3k low; ₹45k ÷ 3 = ₹15k high.
- **Payback check.** At 5% net take on a ₹1,000 ticket, COFEE earns about ₹46 contribution per ticket. A ₹6.3k CAC needs about 137 tickets, i.e. one mid-size event. Payback is fast if the organiser runs at least one 150+ ticket event.
- **Referral reward** (Assumption): ₹500–2,500 per activated organiser, paid after their first event settles. That is about 10–40% of field CAC, so it is cheap if it converts.

### Gaps
- No public field-sales conversion rate (meetings → signed) for Indian SMB fintech/SaaS.
- No disclosed CAC per merchant for Razorpay, PhonePe, Paytm, Petpooja, DotPe or Zomato restaurant sales.
- No organiser referral incentive amounts found for any Indian ticketing platform.

---

## 6. Marketing costs

### Takeaway
GTM already covers Meta CPM/CPC (₹50–120 CPM; ₹8–28 CPC), Kerala creator and aggregator-page rates (micro Reel ₹8k–80k; Humans of Kerala about ₹11k per post), and derived buyer CAC (₹250–1,500). Nothing Kerala-specific or events-specific was found in this pass.

Organiser-acquisition ad costs have no reliable India benchmark. LinkedIn India CPC is ₹150–650 per vendor data. A Meta B2B cost-per-lead series for India (Superads) was internally inconsistent and is excluded. Treat organiser lead cost as an assumption (₹150/400/1,000) and validate it with a ₹30–50k test.

### Cited Findings
- Meta India CPM ₹50–120 and CPC ₹8–25 (Reels ₹8–18). Reported; Med. — [OwlClaw](https://owlclaw.com/benchmarks/meta-ads-benchmarks-india) (GTM §1)
- Meta median cost per purchase in India swings from $9.77 to $74.86 per month in 2025–26. Reported; Med. — [Superads](https://www.superads.ai/facebook-ads-costs/cost-per-purchase/india) (GTM §1)
- Creator rates: micro (10k–100k) ₹8k–80k per Reel. Humans of Kerala ₹10,200–11,220 per post. Reported; Med. — [upGrowth 2026](https://upgrowth.in/influencer-marketing-pricing-india-2026/); [The Media Ant](https://www.themediaant.com/digital/humans-of-kerala-social-media-platform-advertising) (GTM §2)
- LinkedIn India CPC ₹150–650, said to be 5–15x Meta per click. Small-business B2B campaigns typically start around ₹30k/month. Vendor/agency blogs; Reported; Low. — [upGrowth LinkedIn cost guide](https://upgrowth.in/linkedin-ads-cost-pricing-guide/); [Wildnet](https://www.wildnettechnologies.com/blogs/what-is-a-reasonable-cost-per-lead-in-b2b)
- The Superads India Meta cost-per-lead page shows values from 0.26 to 13,727 with no currency label. It is unusable. — [Superads CPL India](https://www.superads.ai/facebook-ads-costs/cost-per-lead/india)
- BookMyShow A&P is about 5.2% of revenue (FY25) (GTM §8).

### Inferences
- **Organiser acquisition vs buyer acquisition.** One organiser brings a whole event's buyers. At a ₹400 lead and 10% conversion, the cost is about ₹4,000 per organiser, the same order as field CAC. Buyer CAC of about ₹500 against roughly ₹46 contribution per ticket does not pay back. This confirms RF §6A: spend on organisers, not buyers.
- **Event-page promotion.** COFEE can resell boosted placement or Meta co-op to organisers, since organisers budget 15–25% of ticket price for promotion (RF §6A). That is a revenue line, not a cost.

### Gaps
- No Kerala or Malayalam Meta CPM/CPC. No India events-category CPA. No reliable India Meta B2B cost per lead.

---

## 7. Support and operations

### Takeaway
No ticketing-specific support cost per ticket or per event was found. The vendor benchmarks for India are:
- about ₹25–45 per human chat contact;
- ₹55–75 per voice connect through a BPO;
- ₹85–130 per voice connect in-house.

At an assumed 1–5 contacts per 100 orders, that is ₹0.25–6.5 per order, which is small next to ₹38–50 of fee revenue. A dedicated Kochi support hire costs ₹2.3–3.5 lakh a year.

No Kochi day rate for gate-scanning staff was found. Proxies suggest about ₹700–2,500 per person per day, normally paid by the organiser.

### Cited Findings
- **Voice support, India 2026.** Cost per connect is ₹55–75 (BPO, loaded) and ₹85–130 (in-house). Loaded agent cost is ₹30–45k/month (BPO) and ₹45–70k (in-house mid-tier), at 25–40 meaningful connects a day and 22 days a month. Vendor blog; Reported; Low-Med. — [caller.digital](https://caller.digital/blog/cost-per-resolved-contact-chat-vs-voice-ai-india-2026)
- **Chat support.** About ₹25–45 per human chat contact (vendor blog, search snippet). Reported; Low. — [MyOperator 2026](https://myoperator.com/blog/ai-support-agent-vs-call-center-india-cost-2026)
- **Kochi support salary** ₹2.3–3.5 lakh/yr (GTM §4). — [AmbitionBox](https://ambitionbox.com/profile/customer-support-salary/kochi-location)
- **E-commerce grievance rules.** Acknowledge within 48 hours and resolve within one month. A grievance officer is required (PAY §8).
- **Kochi day-rate proxies:**
  - A Kochi airport ground-staff / ticket-checker listing pays ₹1,000–2,500 a day. — [Talent.com Cochin](https://in.talent.com/jobs/l-cochin%2C-india)
  - A Kochi promoter role pays ₹16,000–25,000 a month. — [apna.co Kochi](https://www.apna.co/job/kochi/guest-relations-executive-944805655)
  - AmbitionBox "Ticketing Staff" in Kochi shows ₹0.9–3 lakh a year (n = 4). — [AmbitionBox](https://ambitionbox.com/profile/ticketing-staff-salary/kochi-location)
  - Reported; Low.

### Inferences
- **Per-event ops cost to COFEE** (Estimate): if COFEE supplies the scanning app and the organiser's volunteers or staff scan, COFEE's marginal cost is near zero. If COFEE staffs gates as a paid add-on, charge it at about ₹1,000–1,500 per scanner-day plus travel. At 1 scanner per 500 attendees, that is about ₹2–3 per attendee.
- **Support sizing** (Estimate): one ₹25k/month support executive handling about 30 contacts a day covers about 660 contacts a month. At 2 contacts per 100 orders, that is about 33,000 orders a month, so one hire suffices well beyond year-1 volumes. Model support as a step-fixed cost, not a per-ticket variable.

### Gaps
- No ticketing support-contact rate (contacts per order) or cost per event from any platform.
- No Kochi event-staffing agency rate card for gate scanners, hostesses or bouncers.
