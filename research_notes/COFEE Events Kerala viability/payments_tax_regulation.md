# Payments, tax and regulation: per-ticket unit economics for an event-ticketing platform in Kerala (as of 11 Dec 2026)

Scope note: these notes cover payment-processing cost by method, payment mix, RBI payment-aggregator (PA) rules, refund and chargeback benchmarks, GST on the fee and on the ticket, GST TCS and income-tax TDS, Kerala entertainment tax and event licensing, consumer-protection and dark-pattern rules, and DPDP. The subject platform charges about 2% per transaction and is run by a fintech subsidiary that says it holds PA approvals. Every number is listed in the Evidence ledger (PAY-xx) with a grade: V = verified from a primary or credible published source, E = estimated (method shown), A = assumption. Several pages returned HTTP 403 or binary PDFs. Where a figure was seen only in a search-result snippet, the ledger says so.

---

## 1. Merchant discount rate (MDR), interchange and payment-aggregator pricing by method

### Takeaway
At 11 Dec 2026, UPI person-to-merchant (P2M) payments and RuPay debit cards still carry zero MDR, so for a UPI-heavy ticketing mix the platform pays almost nothing to accept most payments. A government notification (14 Sep 2026) and an NPCI circular (15 Sep 2026) set an MDR of up to 0.4%, capped at ₹300, on UPI P2M payments above ₹2,000 to larger merchants. Rollout has been postponed: first to after Diwali, and reportedly possibly to 1 Jan 2027. Credit cards are the expensive method. Interchange is about 1.85% for retail merchant categories, and merchant rates online are about 2–2.5%, so a credit-card payment uses up nearly all of a 2% platform fee.

### Cited Findings
**UPI and RuPay debit: zero MDR and the incentive scheme**
- The MDR on RuPay debit cards and BHIM-UPI has been zero since January 2020 under Section 10A of the PSS Act and Section 269SU of the Income-tax Act, 1961. The government pays banks an incentive instead. — [PIB, Cabinet approves incentive scheme for low-value BHIM-UPI (P2M), Mar 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2112771&reg=48&lang=2); [PIB backgrounder "Advancing Cashless India"](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc2025324525401.pdf)
- FY2024-25 scheme: ₹1,500 crore, running 1 Apr 2024 to 31 Mar 2025. It paid an incentive of 0.15% of transaction value on UPI P2M payments up to ₹2,000 to **small merchants** only. — [PIB, Mar 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2112771&reg=48&lang=2)
- FY2025-26: the original Budget Estimate was ₹437 crore and the Revised Estimate ₹2,196 crore. FY2026-27 Budget Estimate is ₹2,000 crore for RuPay debit and low-value BHIM-UPI incentives, about 8.9% below the FY26 final figure. — [YourStory, Feb 2026](https://yourstory.com/2026/02/government-allocates-rs-2000-cr-upi-rupay-incentives-budget-2026); [Business Standard, 1 Feb 2026](https://www.business-standard.com/budget/news/upi-rupay-subsidy-fy27-rs-2000-crore-mdr-126020100741_1.html); [Inc42](https://inc42.com/?p=547197)
- Industry puts the cost of running UPI at about ₹20,700 crore a year, against the ₹2,000 crore budget. The Department of Financial Services is reportedly considering a tiered, phased reduction of incentives. — [Outlook Business](https://www.outlookbusiness.com/economy-and-policy/20700-crore-upi-cost-vs-2000-crore-budget-govt-rethinks-payment-model); [Angel One](https://www.angelone.in/news/economy/dfs-considers-phased-withdrawal-of-upi-support-through-tiered-incentives)
- On 12 Jun 2025 the Finance Ministry called reports of MDR on UPI "completely false, baseless and misleading". — [News on AIR, 12 Jun 2025](https://www.newsonair.gov.in/finance-ministry-says-there-is-no-plan-to-levy-mdr-charge-on-upi-transactions)

**UPI MDR for larger merchants (2026)**
- NPCI issued its circular on **15 Sep 2026**, following a central government notification dated **14 Sep 2026**. NPCI's Supreme Court affidavit (3 Nov 2026) says: "MDR not exceeding 0.4% will apply to P2M transactions above INR 2000". It says about 4% of P2M transactions are affected and about 96% stay free. Merchants may not pass MDR on to customers, and UPI apps may not add platform fees. Small merchants in the P2PM category (inward UPI credits up to ₹1 lakh a month) stay free. — [LiveLaw, 5 Nov 2026](https://www.livelaw.in/top-stories/merchants-cannot-pass-on-upi-charges-to-customers-mdr-necessary-to-sustain-upi-ecosystem-npci-tells-supreme-court-557510)
- The charge is capped at ₹300 per transaction, which is reached at ₹75,000. Specified categories pay a flat ₹5 per transaction above ₹2,000. Inc42 lists bill payments, utilities, education and fuel; Sarkaritel lists railways, telecom, insurance and fuel. An exemption for businesses with annual turnover up to ₹40 lakh was under consideration. — [Inc42, 8 Oct 2026](https://inc42.com/buzz/upi-mdr-rollout-may-be-deferred-to-january-2027-amid-pushback-by-retailers/); [Sarkaritel, 13 Oct 2026](https://www.sarkaritel.com/npci-defers-upi-mdr-rollout-after-diwali-2026/)
- Reported split of the 0.40%: the acquiring bank pays 0.28% to the issuer as interchange, 0.12% goes to the payer-side PSP bank, and 0.08% of that is passed to the UPI app (TPAP). — [Inc42, 8 Oct 2026](https://inc42.com/buzz/upi-mdr-rollout-may-be-deferred-to-january-2027-amid-pushback-by-retailers/)
- Timeline: the original start date was **15 Oct 2026**. NPCI's UPI and Services Steering Committee postponed it to "immediately post Diwali", with a date to be announced (reported 13 Oct 2026). Inc42 and Deccan Chronicle reported a possible move to **1 Jan 2027**. As of 5 Nov 2026 the start was still "postponed" with no new date, and a Supreme Court challenge was pending. — [Sarkaritel](https://www.sarkaritel.com/npci-defers-upi-mdr-rollout-after-diwali-2026/); [Moneylife](https://www.moneylife.in/article/npci-defers-upi-mdr-rollout-amid-festive-season-select-merchant-payments-to-attract-charges-postdiwali/81931.html); [Deccan Chronicle](https://www.deccanchronicle.com/amp/nation/merchant-fee-on-upi-payments-may-be-deferred-till-january-1-1994195); [LiveLaw, 5 Nov 2026](https://www.livelaw.in/top-stories/merchants-cannot-pass-on-upi-charges-to-customers-mdr-necessary-to-sustain-upi-ecosystem-npci-tells-supreme-court-557510)
- The same September 2026 NPCI circular keeps credit cards on UPI limited to RuPay credit cards. — [ThePrint](https://theprint.in/economy/no-us-pressure-in-upi-mdr-decision-npci-circular-offers-no-advantage-to-foreign-credit-cards-finmin/3045344/)

**RuPay credit card on UPI**
- NPCI set nil MDR (no interchange, PSP or app-provider charges) for small merchants on transactions up to ₹2,000. — [Inc42](https://inc42.com/buzz/upi-linked-rupay-credit-card-no-mdr-for-small-merchants-for-up-to-inr-2k-transactions); [NPCI operating circular, 2022](https://www.npci.org.in/PDF/npci/rupay/2022/Operating-circular-for-RuPay-Credit-Cards-linked-to-UPI.pdf)
- Interchange for RuPay credit card on UPI above ₹2,000 is "around 2 per cent". — [Business Standard, Aug 2024](https://business-standard.com/finance/news/banks-to-offer-equal-benefits-for-rupay-credit-card-on-upi-transactions-124080700859_1.html)

**Debit cards (Visa, Mastercard and other non-RuPay)**
- RBI's MDR caps (RBI/2017-18/105, DPSS.CO.PD No.1633/02.14.003/2017-18, Dec 2017, effective 1 Jan 2018):
  - Merchants with turnover up to ₹20 lakh: 0.40%, capped at ₹200, for POS and online (0.30% for QR).
  - Merchants above ₹20 lakh: 0.90%, capped at ₹1,000 (0.80% for QR).
  - Merchants may not pass MDR on to customers.
  - — [RBI notification](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=11183); [Business Standard](https://business-standard.com/article/finance/rbi-caps-charges-on-debit-card-transaction-at-rs-200-for-small-merchants-117120601060_1.html)

**Credit cards**
- Mastercard and RuPay raised interchange for the utility merchant category from 0.85% to 1.85%. Interchange for retail merchant categories is about 1.85%. — [Business Standard, May 2025](https://www.business-standard.com/amp/finance/news/rbi-lens-on-payments-fintechs-over-misclassified-merchants-125052901817_1.html)
- Merchant charges are about 2% for physical transactions and about 2.3–2.5% online. — [IDFC FIRST Bank](https://www.idfcfirst.bank.in/finfirst-blogs/credit-card/credit-card-swipe-charges)
- Premium and rewards cards carry higher interchange than standard cards. — [Kotak](https://www.kotak.bank.in/en/stories-in-focus/cards/credit-cards/what-are-credit-card-interchange-fees1.html)
- I found no authoritative published Indian interchange table for premium or corporate Visa/Mastercard cards (see Gaps).

**Payment-aggregator list prices (what an outside PA would charge the platform)**
- **Razorpay** (Standard plan) platform fee:
  - 2% on UPI (labelled "Zero MDR — 2% platform fee applies"), RuPay debit, all debit and domestic credit cards, netbanking, wallets, EMI and pay later.
  - Corporate or business credit cards 2.15%; international cards up to 3%.
  - GST of 18% extra on the fee. Zero setup fee and zero annual maintenance charge (AMC).
  - Standard settlement T+2; instant settlement priced separately.
  - — [Razorpay pricing](https://razorpay.com/pricing/)
- **Cashfree**:
  - 1.95% on UPI and Visa, Mastercard, RuPay, Maestro and wallets.
  - Corporate credit cards 2.25%; Amex 2.0% or 2.95% (the page is ambiguous); Diners 2.95%; international 2.99%.
  - Credit-card EMI 2.2%; pay later 2.2–2.5%.
  - Instant settlement 0.30%. T+1 by 8 pm for new merchants under a festive offer (zero fees on the first ₹20 lakh GMV until 31 Mar 2027). GST 18% extra.
  - — [Cashfree pricing](https://www.cashfree.com/payment-gateway-charges/)
- **PayU**:
  - Visa, Mastercard, netbanking, wallets and BNPL 2%.
  - Diners, Amex, EMI and international 3%.
  - UPI priced by business type and volume.
  - Settlement T+2; GST extra.
  - — [PayU pricing](https://payu.in/pricing/)
- MDR is not refunded when a payment is refunded. — [Razorpay blog](https://razorpay.com/blog/refunds-and-mdr-in-payment-gateways/)

### Inferences
- **A PA's own cost by method** is roughly interchange plus network and acquiring-bank margin. When an in-house PA processes COFEE's payments, that is the group's real cost: UPI P2M ≈ 0% until the larger-merchant MDR takes effect; RuPay debit 0%; Visa or Mastercard debit ≤0.9%, capped at ₹1,000; consumer credit card about 1.85–2.0%, plus a few basis points of network fees; RuPay credit on UPI about 2% above ₹2,000; premium, corporate, Amex and Diners about 2.15–3% (based on PA list prices). A third-party PA charging a flat 2% would earn almost all of that 2% on UPI. That margin is the value of having an in-house PA.
- **Which payments the 2026 UPI MDR would hit.** It would apply only to individual UPI payments **above ₹2,000** made to a merchant that does not qualify for the small-merchant exemption. If COFEE is the merchant of record (a marketplace collecting for organisers), it would almost certainly not be exempt. Multi-ticket orders above ₹2,000 would then cost 0.4% (₹8 on ₹2,000, ₹20 on ₹5,000). If the money is collected in each organiser's name as a sub-merchant, small organisers might be exempt. That depends on the final definition of the exemption, which is not settled.
- **Pass-through.** Both the RBI debit-card circular and the NPCI UPI MDR framework bar merchants from passing MDR to customers. A payment-method-specific surcharge such as "+2% for credit card" is therefore risky. A uniform platform or convenience fee shown upfront is the usual approach (see section 8 on drip pricing).

### Gaps
- No source confirmed whether the UPI larger-merchant MDR actually started after Diwali 2026 or on 1 Jan 2027. The latest dated source found is 5 Nov 2026 (still postponed). The model should run it as a 2027 scenario.
- I found no published Indian interchange table for Visa or Mastercard consumer, premium or corporate credit cards. Acquiring banks' rate cards would be needed.
- I found no verified figure for netbanking issuer charges or for prepaid-wallet (PPI) interchange on UPI. My recollection of an NPCI circular from March 2023 setting PPI-on-UPI interchange of 0.5–1.1% above ₹2,000 was **not re-verified** in this session.
- I could not confirm which section of the Income-tax Act, 2025 replaced Section 269SU (the zero-MDR mandate) from 1 Apr 2026.

---

## 2. Payment mix: shares of online and ticketing payments by method

### Takeaway
I found no official split by payment method for Indian e-commerce checkouts, and none specific to ticketing. Market proxies all show UPI dominating by number of transactions: about 77% of P2M transactions, about 87% of retail payment volumes, and about 68% of online e-commerce value through UPI-led wallets. Credit cards are about 18% of merchant payments and are growing in high-value online spending. Debit cards are shrinking fast. A base mix of about 75% UPI, 13% credit card, 4% debit card, 4% netbanking and 4% wallets/other is an assumption built on these proxies.

### Cited Findings
- UPI processed 228.5 billion transactions in calendar 2025 (+33% year on year), worth ₹299.74 trillion. Online credit-card payments reached ₹14.53 trillion. Debit-card volumes fell 23%. — [Worldline press release, 2025 report](https://worldline.com/en-in/home/top-navigation/media-relations/press-releases/worldline-reports-that-india-digital-payments-cross-new-milestones-as-upi-reaches-228-billion-transactions-in-2025); [Tribune](https://www.tribuneindia.com/news/business/india-emerges-as-a-micro-payments-economy-upi-hits-228-billion-transactions-in-2025-worldline-report/); [Lokmat Times](https://www.lokmattimes.com/business/high-value-buying-shifts-to-credit-cards-upi-for-everyday-payments-amid-decline-in-debit-card-usage-report/amp)
- In the first half of 2025, UPI handled 106.36 billion transactions (+35%) worth ₹143.34 trillion. — [Worldline 1H 2025](https://worldline.com/en-in/home/top-navigation/media-relations/press-releases/worldline-releases-india-digital-payments-report-for-1H-2025)
- An Equirus report says UPI took a record 77.3% of P2M transactions in July. Credit cards' share of merchant payments fell from 19.8% to 17.7%. — [NewsBytes (search snippet; page returned 403)](https://www.newsbytesapp.com/news/business/upi-gains-ground-in-digital-payments-market/story)
- CareEdge: UPI's share of retail payment volumes rose from 73.6% in FY23 to 86.8% in Q1 FY27. — [Outlook Business (snippet)](https://www.outlookbusiness.com/news/upi-emerges-as-dominant-retail-payment-system-with-transaction-volume-share-at-87-careedge)
- UPI was about 84% of digital payment transactions in FY25. — [Angel One](https://oga-prod.angelone.in/news/economy/upi-dominates-digital-payments-hits-84-share-in-fy25)
- Worldpay Global Payments Report 2026: India's UPI-driven wallet ecosystem was 68% of online and 61% of in-store transaction value in 2025. — [PaymentExpert, 1 Apr 2026 (snippet; page returned 403)](https://paymentexpert.com/2026/04/01/digital-wallets-worldpay-gpr-2026/)
- "No official source publishes UPI's share of ecommerce checkouts specifically." — [ClickPost](https://www.clickpost.ai/blog/upi-digital-payment-statistics-in-india)
- Ticketing context: RuPay (NPCI) signed a year-long partnership with BookMyShow for live entertainment in 2025. The release gives no payment-mix data. — [NPCI press release 2025](https://www.npci.org.in/PDF/npci/press-releases/2025/Culture-meets-commerce-RuPay-backs-Indias-booming-live-entertainment-market-with-strategic-year-long-partnership-with-BookMyShow.pdf)

### Inferences
- Share by count and share by value differ. Credit cards are used more for high-value purchases, so their share of **value** is higher than their share of **count**. Premium tickets (above about ₹2,000) and group orders will lean more to cards than ₹300–₹800 tickets. The blended cost should be weighted by value.
- Kerala's mix is probably close to the national mix or more UPI-heavy, but I found no Kerala-specific payment data.

### Gaps
- No ticketing or events split by payment method from BookMyShow, Paytm Insider/District, Razorpay or others was found.
- No netbanking or wallet share for online checkouts was found from a primary source. The base shares for netbanking and wallets are assumptions.

---

## 3. RBI rules for payment aggregators: escrow, settlement, net worth, refunds, chargebacks, card storage

### Takeaway
On 15 Sep 2025 RBI's Master Direction on Regulation of Payment Aggregators replaced the 2020–21 PA and payment-gateway guidelines. It covers online PAs (PA-O), physical PAs (PA-P) and cross-border PAs (PA-CB). It keeps the escrow model and the ₹15 crore / ₹25 crore net-worth thresholds. Marketplaces are now explicitly treated as merchants, and settlement is allowed with marketplaces. Refunds must go to the original payment method unless the customer agrees to another method in their own name. The 2020 settlement rule was explicit: merchants must be paid within one day of shipment, delivery or the end of the refund period. Failed transactions follow RBI's 2019 rules: UPI merchant failures must reverse within T+5, with ₹100 a day compensation after that.

### Cited Findings
- **Master Direction** issued 15 Sep 2025, effective immediately, consolidating everything issued since 17 Mar 2020. Deadlines:
  - PA-P-only entities had to apply by 31 Dec 2025 or wind up by 28 Feb 2026.
  - All merchants onboarded from 1 Jan 2026 must meet the new KYC rules.
  - Merchants onboarded up to 31 Dec 2025 had to be brought into compliance by 14 Sep 2026.
  - — [Cyril Amarchand Mangaldas client alert, 23 Sep 2025](https://www.cyrilshroff.com/wp-content/uploads/2025/10/Client-Alert-RBI-Introduces-Consolidated-Framework-for-Payment-Aggregators-3.pdf); [Outlook Business](https://www.outlookbusiness.com/news/rbi-issues-new-master-directions-for-payment-aggregators-rules-take-effect-immediately)
- **Changes in the 2025 Direction:**
  - Refunds to an alternate method only if (x) the customer specifically agrees and (y) the alternate method belongs to the same customer.
  - The escrow balance may not fall below the amount payable to merchants but not yet settled.
  - The core portion of the escrow may now earn interest inside the escrow account.
  - Marketplaces are included in the definition of merchant, and PAs may settle with them. A PA must process and settle only for sellers that the marketplace has onboarded.
  - Settlement to third parties on a merchant's direction is allowed only for merchants with turnover above ₹40 lakh (or export turnover above ₹5 lakh).
  - PAs must assign correct merchant category codes (MCCs), verify merchants' bank accounts and monitor transactions continuously.
  - An officer to handle merchant issues must be appointed and named on the PA's website.
  - — [Cyril Amarchand Mangaldas](https://www.cyrilshroff.com/wp-content/uploads/2025/10/Client-Alert-RBI-Introduces-Consolidated-Framework-for-Payment-Aggregators-3.pdf)
- **Net worth:** non-bank PAs need ₹15 crore when applying and ₹25 crore by the end of the third year, maintained at all times after that. Other requirements include FIU-IND registration, a CERT-In audit, monthly statistics returns to RBI, quarterly auditor and escrow-bank certificates, and an annual net-worth certificate by 30 Sep. — [Outlook Business](https://www.outlookbusiness.com/news/rbi-issues-new-master-directions-for-payment-aggregators-rules-take-effect-immediately); [RBI 2020 guidelines, para 4](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822)
- **Settlement under the 2020 guidelines:** money debited from the customer reaches escrow on Tp+0 or Tp+1. Merchants must be paid "not later than" Ts+1 (when the PA is responsible for delivery), Td+1 (when the merchant delivers), or Tr+1 (when funds are held until the refund period ends). — [RBI, Guidelines on Regulation of PAs and PGs, 17 Mar 2020, paras 8.3–8.4](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822)
- One secondary summary says the 2025 Direction leaves settlement timing "as per the agreement between the PA and the merchant", which must be fair and transparent. I could not check this against the Direction text (see Gaps). — [search-result summary of The Digital Fifth and Legal500 explainers](https://thedigitalfifth.com/rbi-payment-aggregator-framework-2025-2/)
- **Marketplaces acting as PAs (2020):** "E-commerce marketplaces providing PA services shall not continue this activity beyond the deadline … it shall be separated from the marketplace business." — [RBI 2020, para 3.6](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822)
- **Card data:** "Merchant site shall not save customer card and such related data." PAs "shall not store the customer card credentials within their database or the server accessed by the merchant". — [RBI 2020, paras 7.4 and 10.4](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822)
- **Disclosures and disputes:** the merchant's website must show its terms and the "time-line for processing returns and refunds" (para 7.2). PAs need a binding dispute-resolution mechanism with turnaround times for each stage (para 9.3), and a Board-approved policy on refunds and complaints that follows RBI's TAT rules (para 5.5). — [RBI 2020](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822)
- **Failed transactions (RBI/2019-20/67, 20 Sep 2019, effective 15 Oct 2019):** for a UPI merchant payment where the account is debited but the merchant gets no confirmation, the amount must auto-reverse within T+5, with ₹100 a day compensation after that. IMPS: T+1 and ₹100 a day. Prepaid wallets (on-us): T+1. Compensation is credited automatically, without a complaint. — [RBI TAT circular](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11693)

### Inferences
- **Group structure.** The 2020 rule required marketplace PA activity to sit in a separate entity, and the 2025 rules treat marketplaces as merchants. COFEE Events (the marketplace) and the fintech subsidiary (the PA) should therefore stay separate entities. Ticket money must move through the PA's escrow at a scheduled commercial bank, and organisers must be onboarded as sellers with KYC.
- **When organisers get paid.** Under the "Td+1" logic, a ticket is arguably "delivered" on the event date. Paying organisers out before the event exposes the platform to refund and chargeback risk if an event is cancelled. Whatever settlement policy is chosen (immediate T+1 or T+2, or holding funds until after the event), it should be written into the merchant agreement, which the 2025 Direction appears to leave to contract. That affects both the float earned on escrow (the core portion may now earn interest) and organiser cash flow.
- **₹25 crore net worth** is a capital cost the parent has to carry. It is not a per-ticket cost.

### Gaps
- The full text of the 2025 Master Direction (RBI/DPSS/2025-26/141, reportedly) was not retrieved. Its settlement wording, chargeback-handling clauses and any limit on a PA processing transactions for group companies were not verified.
- The card-on-file tokenisation deadline (my recollection: 1 Oct 2022) was not re-verified in this session.
- The TAT row for card-not-present (e-commerce) card transactions was blank in the fetched RBI page.

---

## 4. Chargeback and refund benchmarks for ticketing and events in India

### Takeaway
I found no India-specific ticketing benchmarks for chargebacks or refunds. Indian acquirers generally want card chargebacks below 1% of transactions, and preferably below 0.5%. Each dispute costs about ₹150–600 in fees on top of the disputed amount. MDR is not returned when a payment is refunded. Refund rates are therefore assumptions, and event cancellation is the main tail risk.

### Cited Findings
- India has no separate RBI-mandated chargeback threshold. Merchants are advised to stay below 1%, and many acquirers prefer below 0.5%. — [PhonePe Payment Gateway](https://business.phonepe.com/articles/how-to-calculate-chargeback-ratio-and-keep-it-below-bank-thresholds); [Stripe](https://stripe.com/en-at/resources/more/what-is-an-average-chargeback-rate-a-guide-for-ecommerce-businesses)
- Card-not-present chargeback rates are usually 0.6–1%, card-present about 0.5%, and travel and online services about 1%. This is a lower-quality consumer finance source. — [Outlook Money](https://www.outlookmoney.com/banking/credit-card/credit-card-chargebacks-how-they-protect-you-from-failed-purchases-frauds)
- Each chargeback costs about ₹150–500, or ₹200–600, in dispute fees plus the transaction amount. Merchants win about one-third of disputes. These figures come from search-result summaries of PA and industry blogs. — [YourStory, Aug 2025](https://yourstory.com/2025/08/rising-chargeback-fraud-india-digital-economy-merchants-consumer); [Cashfree blog](https://www.cashfree.com/blog/how-growing-businesses-tackle-disputes-and-chargebacks/)
- MDR is not refunded when a customer is refunded in full. — [Razorpay blog](https://razorpay.com/blog/refunds-and-mdr-in-payment-gateways/)
- Kerala precedent on refunds and unsold inventory: the Kerala High Court (June 2024) held that entertainment tax applies only to tickets actually sold (see section 7). — [LiveLaw](https://www.livelaw.in/high-court/kerala-high-court/kerala-high-court-entertainment-tax-could-only-be-levied-sold-tickets-and-not-on-unsold-tickets-261488)

### Inferences
- Card chargebacks only touch the card share of the mix (about 17% of transactions in the base case). UPI disputes go through NPCI's dispute system rather than card chargebacks. Blended over all of GMV, dispute losses are therefore small: about 0.05% in the base case. They concentrate on cancelled or postponed events.
- Each refund destroys the MDR already paid. For a 2% fee that is not refundable to the customer, refunds of individual tickets cost the platform little. If the fee is refunded too, for example on event cancellation, which consumer rules and goodwill push toward, the platform loses its fee as well as the MDR.

### Gaps
- No published refund or cancellation rate for Indian event ticketing was found, and no ticketing chargeback rate. Rates of event postponement or cancellation in Kerala (monsoon, permission refusals, Nipah-type public-health closures) are not quantified.

---

## 5. GST on the platform fee and on the ticket; agent vs principal

### Takeaway
The platform's fee or commission is taxed at 18% GST. Admission tickets are the organiser's supply, so the organiser is liable for GST on them. Under the rates in force from 22 Sep 2025 ("GST 2.0"):
- Concerts, theatre, dance, circus, award functions and recognised sporting events are **exempt up to ₹500 per person** and taxed at **18% above ₹500**.
- Admission to IPL-type sporting events, casinos and race clubs is **40%**.
- Cinema tickets up to ₹100 are 5%; above ₹100, 18%.

Under agent accounting, only the platform's fee or commission is its revenue.

### Cited Findings
- GST Council FAQ (published Sep 2025):
  - Q74: "Admission to sporting events like IPL will attract 40% GST, However, this rate of 40% will not apply to admission to recognized sporting events."
  - Q75: "Admission to other sporting events including recognised sporting events where the ticket price is not more than Rs. 500 continues to be exempt, and if the ticket price is more than Rs. 500, it continues to be taxed at the standard rate of 18%."
  - — [GST Council FAQ, Sep 2025](https://gstcouncil.gov.in/sites/default/files/2025-09/faq_0.pdf)
- Notification No. 15/2025-Central Tax (Rate), dated 17 Sep 2025 and effective **22 Sep 2025**, amends Notification 11/2017 at serial 34 (Heading 9996, recreational services):
  - Item (ii) (cinema admission up to ₹100) becomes 2.5% CGST, i.e. 5% total.
  - Items (iiia) and (iv) become 20% CGST, i.e. 40% total.
  - An explanation says clause (b) of item (iiia), the IPL-type sporting events clause, does not apply to a "recognised sporting event". That term takes its meaning from clause (zw) of Notification 12/2017.
  - — [Notification 15/2025-CT(R) gazette PDF (BCAS mirror)](https://bcasonline.org/wp-content/uploads/2025/09/No.15-2025-Central-Tax-Rate.pdf); [Business Today, 4 Sep 2025](https://www.businesstoday.in/personal-finance/news/story/gst-revision-moviegoers-get-relief-in-small-screens-ipl-goers-face-40-rate-for-match-tickets-492552-2025-09-04)
- The 40% rate also covers admission to casinos and race clubs; the IPL rate was previously 28%. — [Upstox](https://upstox.com/news/business-news/tax/ipl-tickets-casino-entries-lottery-and-betting-to-attract-40-gst-from-september-22/article-180684/); [ClearTax](https://cleartax.in/s/gst-on-ipl-tickets)
- **The ₹500 exemption (Entry 81, Notification 12/2017-CT(R))** covers admission to circus, dance, theatrical performances including drama and ballet, award functions, concerts, pageants, musical performances and sporting events where consideration is "not more than ₹500 per person". Notification 2/2018 raised the limit from ₹250 to ₹500 (25 Jan 2018). Above the limit, the rate is 18%. — [TaxGuru](https://taxguru.in/goods-and-service-tax/gst-exemption-ticket-price-rs-500-circus-dance-award-functions.html); [Taxmann](https://taxmann.com/post/blog/gst-on-entertainment-services)
- **Cliff effect:** once consideration exceeds ₹500 even slightly, the exemption is lost on the whole ticket. A bundled invoice that pushed the value to ₹570 per person lost the exemption. — [CAClubIndia](https://www.caclubindia.com/articles/the-rs-500-exemption-illusion-when-a-concert-ticket-turns-into-a-taxable-symphony-54412.asp)
- Where a platform invoices the organiser separately and charges customers no extra booking fee, its service charges are not automatically added to the admission price. — [CA Rajput blog](https://carajput.com/blog/gst-on-event-entry-tickets/)
- **The platform's own fee:**
  - Online booking and convenience fees are taxed at 18% (commentary sources).
  - Sources disagree on the SAC code: 998554 (reservation services for event tickets and entertainment), 998599 (other support services) or 998551.
  - PAs charge 18% GST on their own platform fees.
  - — [TaxGuru](https://taxguru.in/?p=1108049); [taxclue](https://taxclue.in/gst-on-travel-agent/); [Razorpay pricing](https://razorpay.com/pricing/); [Cashfree pricing](https://www.cashfree.com/payment-gateway-charges/)
- Whether the 40% rate comes with or without input tax credit (ITC) is reported inconsistently. — [GST Council FAQ](https://gstcouncil.gov.in/sites/default/files/2025-09/faq_0.pdf); [PL India](https://www.plindia.com/blogs/gst-council-40-percent-tax-ipl-tickets-casinos-lotteries-betting-sept-22/)

### Inferences
- **Revenue recognition.** On a ₹1,000 ticket with a 2% fee, platform revenue is ₹20 (excluding GST), not ₹1,000. If the ₹20 is collected GST-inclusive, net revenue is ₹16.95, so GST takes about 15% of a gross-inclusive fee.
- **Keep the fee out of the organiser's ticket price.** A convenience fee that is the platform's own separately invoiced supply should not count toward the organiser's ₹500-per-person test. If the fee is folded into the organiser's ticket price (principal-style pricing), a ₹490 ticket plus a ₹10 fee could cross ₹500 and become taxable at 18% on the whole value.
- **Place of supply** (statutory inference, not fetched this session): under Section 12(6) of the IGST Act, admission to an event, "and services ancillary thereto", is supplied where the event is held, so Kerala CGST+SGST applies for Kerala events. A commission charged to a registered organiser (B2B) is supplied at the recipient's location under Section 12(2). How a B2C convenience fee should be treated needs professional confirmation.
- COFEE can claim ITC on the 18% GST charged by its PA or bank on processing fees, so GST on processing is not a final cost if COFEE is registered and makes taxable supplies.

### Gaps
- The exact current text of serial 34 items (iiia) and (iv) (which venues or events fall under clause (a)), and of Entry 81 as consolidated, was not read in full.
- No official ruling fixes the SAC code for a ticketing platform's convenience fee.
- It is unclear whether the ₹500 exemption covers IPL-type events at or below ₹500. The FAQ wording ("other sporting events") is ambiguous.

---

## 6. E-commerce operator obligations: GST TCS (Section 52) and income-tax TDS (old Section 194-O, now Section 393)

### Takeaway
A ticketing platform that collects money for organisers' taxable admission services is an e-commerce operator (ECO). It must register and collect **GST TCS of 0.5%** of the net value of taxable supplies (0.25% CGST + 0.25% SGST for intra-state; 0.5% IGST for inter-state) from 10 Jul 2024. It must also deduct **income-tax TDS of 0.1%** on gross sales of e-commerce participants. That rate has applied since 1 Oct 2024, and from 1 Apr 2026 the provision sits in Section 393(1) of the Income-tax Act, 2025. Both amounts are credits to the organiser, not costs to the platform. They add compliance cost, and the amounts withheld reduce what organisers receive.

### Cited Findings
- Notification 15/2024-Central Tax (10 Jul 2024) cut the central component of Section 52 TCS from 0.5% to 0.25%, by amending Notification 52/2018-CT. Notification 01/2024-Integrated Tax cut the IGST rate from 1% to 0.5%. The total is 0.5% on the net value of taxable supplies. — [Taxmann](https://www.taxmann.com/post/blog/ecos-to-collect-0-5-tcs-on-net-value-of-taxable-supplies-made-through-it-by-other-suppliers-notification/); [Mondaq](https://www.mondaq.com/india/sales-taxes-vat-gst/1516974/reduction-in-rate-of-gst-collected-by-the-e-commerce-operators); [ClearTax](https://cleartax.in/s/tcs-under-goods-and-services-tax)
- Section 52 TCS is separate from Section 9(5), under which the ECO pays the GST itself as the deemed supplier for notified services. The Finance (No. 2) Act, 2024 penalty changes apply to TCS defaults under Section 52. — [ClearTax on notified services](https://cleartax.in/s/gst-on-notified-services-ecommerce-operators-95); [Terra Insight](https://www.terra-insight.com/rules/gst-tcs-e-commerce-section-52/)
- **TDS:** Section 194-O of the 1961 Act (0.1% on gross sales or services through an e-commerce platform) carries into Section 393(1) of the Income-tax Act, 2025 (table Sl. No. 8(v) per one source; other sources give other row numbers) from 1 Apr 2026. The threshold is ₹5 lakh for individual or HUF participants, the rate is 0.1%, and it is reported in Form 26Q. The 1961 Act applies if the earlier of credit or payment fell on or before 31 Mar 2026. — [TDSMan blog, Nov 2026](https://blog.tdsman.com/2026/11/tds-on-e-commerce-transactions-section-3931-194o/); [Zoho Books Academy](https://www.zoho.com/in/books/academy/taxes-and-compliance/income-tax-act-tds-tcs-updates-india.html); [Taxmann on s.393](https://www.taxmann.com/post/blog/section-393-income-tax-act-2025-tds); [Income Tax Dept, s.194-O page](https://incometaxindia.gov.in/w/section-194-o-6)

### Inferences
- Admission services are not among the Section 9(5) notified services, so the organiser remains the supplier and pays GST. The platform collects 0.5% TCS on **taxable** tickets, i.e. those above ₹500 (net of returns, excluding GST). Exempt tickets at or below ₹500 attract no TCS.
- Worked example (E). On a ₹1,000 GST-inclusive ticket the taxable value is ₹847.46, so TCS is ₹4.24. TDS is 0.1% of gross, about ₹0.85–1.00 depending on whether GST is excluded. Both are withheld from the organiser's payout and deposited by the platform.
- Registration: an ECO required to collect TCS must register under GST compulsorily. Small organisers selling services through an ECO have generally been exempt from compulsory registration below the threshold (Notification 65/2017-CT). That exemption was **not re-verified** this session.

### Gaps
- No CBIC circular or ruling found applying Section 52 specifically to event-ticketing platforms. The applicability above is an inference from the statute's general scope.
- The exact Section 393 table row, the rate for participants without PAN, and the GST-exclusion rule for the TDS base under the 2025 Act were not verified from primary text.

---

## 7. Kerala-specific: local-body entertainment tax; police, fire and event licensing; crowd-safety rules after CUSAT

### Takeaway
The **Kerala Local Authorities Entertainments Tax Act, 1961 (KLAET)** has not been repealed. Local bodies have kept levying under it after GST. In 2016 a concert was taxed at about 20% of ticket face value. In 2019 Kerala let local bodies add entertainment tax to cinema tickets on top of GST. A 2017 government order exempted football matches. Whether a ticketed concert or programme in a given municipality or corporation owes KLAET today is **unresolved and municipality-specific**: this is the biggest Kerala-specific risk to ticket economics. There is no single statewide licensing SOP for events. After the CUSAT stampede (Nov 2023) and the Kaloor stadium fall (Dec 2024), scrutiny of permissions, crowd control and venue safety has risen sharply.

### Cited Findings
**Entertainment tax**
- KLAET Act, Section 3:
  - Local authorities may levy tax "at a rate not less than twenty four per cent and not more than forty eight per cent" on each payment for admission (substituted by Act 16 of 2000).
  - Section 3A allows tax based on seating capacity; 3B covers amusement parks; 3C a cinema cess of up to ₹3.
  - Section 2(4) defines "entertainment" to include "any exhibition, performance, amusement, game, sport or race" with paid admission.
  - Section 5 requires a stamped or **electronic** ticket and security for the tax.
  - Section 7 exempts entertainment that is wholly educational, run by non-profits for educational, cultural or scientific purposes, or whose proceeds go to charitable or religious purposes.
  - This is a snapshot edited Jan 2019; its amendment list ends with Act 21 of 2013.
  - — [Kerala LSGD Panchayatwiki, KLAET Act 1961](https://panchayatwiki.lsgkerala.gov.in/KERALA_LOCAL_AUTHORITIES_ENTERTAINMENTS_TAX_ACT,_1961)
- *JTPAC v Maradu Municipality* (Kerala HC, WP(C) 31296/2017, 2024 LiveLaw (Ker) 390, decided June 2024):
  - For a 2016 music concert (1,020 tickets at ₹600, at Le Meridien in Maradu), the organiser paid entertainment tax of ₹1,24,080, service cess of ₹3,102 and a ₹50,000 security deposit.
  - Only 265 tickets sold.
  - The court held that tax "could be levied only on the number of tickets that had actually been sold", and ordered a refund on the 755 unsold tickets.
  - — [LiveLaw, 26 Jun 2024](https://www.livelaw.in/high-court/kerala-high-court/kerala-high-court-entertainment-tax-could-only-be-levied-sold-tickets-and-not-on-unsold-tickets-261488); [Onmanorama](https://www.onmanorama.com/news/kerala/2024/06/26/entertainment-tax-unsold-concert-tickets-high-court.html); [Verdictum](https://www.verdictum.in/court-updates/high-courts/kerala-high-court-jtpac-v-maradu-municiplaity-2024ker43994-sections-21-22-section-3-kerala-local-authorities-entertainment-tax-act-1961-1541751)
- The JTPAC figures imply ₹121.65 tax per ₹600 ticket: about 20.3% of face value, or about 25.4% of the price net of tax. That is consistent with the 24–48% statutory band applied to a tax-inclusive price (E; pre-GST, 2016).
- **Cinema after GST (2019):** Kerala allowed local bodies to levy entertainment tax on top of GST, reported as 5% on tickets up to ₹100 and 8.5% above. Another report says 10%. An earlier High Court stay had blocked collection on top of GST. — [Onmanorama, 31 Aug 2019](https://www.onmanorama.com/news/kerala/2019/08/31/movie-tickets-to-become-dearer-in-kerala.html); [The News Minute](https://www.thenewsminute.com/amp/story/kerala/movie-tickets-become-costlier-kerala-10-entertainment-tax-comes-effect-103404); [The Federal](https://thefederal.com/states/south/kerala/entertainment-tax-is-back-in-kerala-movie-tickets-to-get-costlier/)
- The Kerala HC has noted that tax on entertainment collected by local bodies stayed on the State List after GST. — [Kerala Film Exhibitors Federation v State of Kerala](https://www.courtkutchehry.com/judgements/1214271/kerala-film-exhibitors-federation-appellant-hash-state-of-kerala-respondent/)
- **Sport:** in Oct 2022 Cochin Corporation demanded entertainment tax from Kerala Blasters for ISL home matches and threatened to withhold a licence. The club cited Kerala Government Order No. 123/2017 (24 Jun 2017), which exempted football matches from entertainment tax after GST, and a High Court stay. No outcome was reported. — [Onmanorama, 20 Oct 2022](https://www.onmanorama.com/sports/football/2022/10/20/kerala-blasters-cochin-corporation-entertainment-tax-isl-home-matches.html)

**Licensing and crowd safety**
- **CUSAT stampede, 25 Nov 2023** (four students killed at a concert during a tech fest). Police said no written permission had been sought. Contributing factors: a single narrow entry gate, steep steps and a sudden rush when it rained. — [Onmanorama, 26 Nov 2023](https://www.onmanorama.com/news/kerala/2023/11/26/cusat-stampede-police-says-university-not-sought-permission-for-programme.html); [Onmanorama, 25 Nov 2023](https://www.onmanorama.com/news/kerala/2023/11/25/custat-stampede-poor-crowd-management-what-led-to-tragedy-in-cusat.html)
- **Kerala government directives for campus fests (April 2024):**
  - Prior permission from the head of the institution, with details submitted at least five working days in advance.
  - External musical events allowed only in consultation with the Institutional Risk Management Committee.
  - Crowd management, medical teams and ambulances required, for both closed auditoria and open spaces.
  - — [Onmanorama, 18 Apr 2024](https://www.onmanorama.com/career-and-campus/top-news/2024/04/18/campus-fest-directives-permission-cusat-stampeded.html)
- **Kaloor (Jawaharlal Nehru) Stadium, Kochi, 29 Dec 2024:** an MLA fell about 15 ft from a temporary stage at a mass dance event.
  - GCDA had granted use of the stadium on 16 Oct 2024 for a ₹9 lakh fee, for the stadium only. The stage was built without GCDA's knowledge, and GCDA said it would tighten safety protocols for non-sports rentals.
  - Police booked the organisers for safety lapses and investigated financial irregularities.
  - The High Court criticised the organisers for carrying on after the fall.
  - — [Onmanorama, 30 Dec 2024](https://onmanorama.com/news/kerala/2024/12/30/kochi-stadium-accident-mla-injured.html); [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkerala%2Fuma-thomas-mla-still-critical-police-booked-organisers-for-safety-lapses-3335950); [Onmanorama, 6 Jan 2025](https://www.onmanorama.com/news/kerala/2025/01/06/uma-thomas-thrikkakara-mla-accident-high-court.html); [Onmanorama, 31 Dec 2025](https://www.onmanorama.com/news/kerala/2025/12/31/mla-uma-thomas-compensation.html); [The South First](https://thesouthfirst.com/keralam/kaloor-stadium-accident-celebrities-organisers-under-scrutiny-for-financial-irregularities/)
- For comparison, after the June 2025 Bengaluru stadium stampede, Karnataka drafted a crowd-control law. It would require organisers to get police permission, with jail and fines of up to ₹5 lakh. That law is not Kerala law. — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fbengaluru-stampede-effect-karnataka-draft-law-proposes-jail-rs-5-lakh-fine-on-event-managers-3593773)

### Inferences
- If a local body applies KLAET to a ticketed programme at even the 24% floor, the tax would far exceed the platform's 2% fee. The organiser would bear it, not COFEE, but it lowers organisers' willingness to sell tickets formally rather than as invitations or passes. Section 5's ticket-stamping or e-ticket and security requirements could also create a role for the platform as the system of record. The model should treat KLAET as an organiser-side scenario variable (0% base; 24% stress case) and should not deduct it from platform revenue.
- Section 5 accepts e-tickets. Collection is per local body: Kochi Corporation, Maradu, Thiruvananthapuram Corporation and others each act separately. A platform that records sold-ticket counts (the JTPAC holding taxes only sold tickets) has a compliance feature to sell to organisers.
- Expect venue owners (GCDA, universities, municipalities) to demand proof of police intimation, crowd-management plans and safety audits after CUSAT and Kaloor. Capacity caps and ticket-scan data at the gate are useful features for organisers.

### Gaps
- I did not find the current (2024–2026) rate notifications of any Kerala municipality or corporation for non-cinema programmes, or any post-2019 amendment to KLAET Section 3. The current status of the 2019 cinema levy and the stay is unconfirmed.
- I found no general Kerala SOP for public concerts and events beyond the campus-fest order. Requirements for Kerala Police Act permission, fire NOC (Kerala Fire & Rescue Services), PPL/IPRS music licences, temporary-structure certification and liquor rules were not researched or verified.

---

## 8. Consumer protection: E-Commerce Rules 2020, CCPA dark-pattern guidelines and 2025–2026 enforcement

### Takeaway
A ticketing platform is an e-commerce entity. It must have a grievance officer who acknowledges complaints within 48 hours and resolves them within one month. It must show the total price as a single figure with a breakdown of every compulsory charge, and disclose refund and cancellation terms and charge-back options. The CCPA's Dark Patterns Guidelines (30 Nov 2023) ban **drip pricing**, i.e. revealing price elements late in the checkout. In 2026 the CCPA fined nine platforms, including **BookMyShow**, for dark patterns. A 2% fee must therefore be shown upfront and included in the first price displayed, not added at checkout.

### Cited Findings
- Consumer Protection (E-Commerce) Rules, 2020, in force 23 Jul 2020:
  - A grievance officer must acknowledge complaints within 48 hours and resolve them within one month.
  - The entity must show its legal name, address, customer care and grievance officer contact.
  - "Total price in single figure" with a breakdown of all compulsory and voluntary charges.
  - Information on return, refund, exchange, warranty and delivery, plus payment methods, fees applicable and charge-back options.
  - No cancellation charges on consumers who cancel after confirming, unless the entity bears similar charges when it cancels unilaterally.
  - — [Lakshmikumaran & Sridharan](https://www.lkslaw.com/insights/news/e-commerce-consumer-protection-e-commerce-rules-2020-notified); [LiveLaw analysis](https://www.livelaw.in/columns/consumer-protection-in-the-online-marketplace-an-analysis-of-consumer-protection-e-commerce-rules-2020-161516)
- Guidelines for Prevention and Regulation of Dark Patterns, 2023 (notified 30 Nov 2023; 13 specified patterns). "Drip pricing" means "elements of prices are not revealed upfront or are revealed surreptitiously within the user experience; or revealing the price post-confirmation of purchase". Price changes caused by third-party sellers or input-cost increases may not count. — [PIB, 30 Nov 2023](https://pib.gov.in/PressReleasePage.aspx?PRID=1983994); [Vikaspedia (text of guidelines)](https://en.vikaspedia.in/viewcontent/social-welfare/social-awareness/consumer-education/the-guidelines-for-prevention-and-regulation-of-dark-patterns-2023); [Deloitte](https://www2.deloitte.com/content/dam/Deloitte/in/Documents/tax/in-tax-gbt-the-guidelines-for-prevention-and-regulation-of-dark-patterns-noexp.pdf)
- A June 2025 CCPA advisory asked platforms to audit themselves for dark patterns. One explainer reports that 21 of 26 platforms that declared themselves clean still had dark patterns, including drip pricing on 11. That is a news explainer, not an official audit. — [Lexfolio](https://lexfolio.in/dark-patterns-guidelines-india/); [News4Bharat (2026)](https://news4bharat.com/bharat-explainers/dark-patterns-indian-ott-ticketing-apps-hidden-charges-ccpa-2026)
- **CCPA enforcement in 2026** (Business Standard URL dated about 6 Aug 2026):
  - Nine platforms fined about ₹20 lakh in total, including BookMyShow, Zepto, IndiGo and FirstCry.
  - Zepto paid ₹7 lakh for drip pricing (handling charges) and basket sneaking.
  - BookMyShow was directed to remove its pre-ticked ₹1 BookASmile donation.
  - FirstCry was fined ₹2 lakh in Sep 2025 for adding GST at checkout to an "inclusive" MRP.
  - — [afaqs](https://www.afaqs.com/news/mktg/ccpa-fines-zepto-bookmyshow-indigo-and-six-others-over-dark-patterns-12235494); [Business Standard](https://www.business-standard.com/industry/news/ccpa-fines-indigo-zepto-bookmyshow-dark-patterns-quick-commerce-penalty-126080600580_1.html); [Madhyamam](https://madhyamamonline.com/business/ccpa-penalises-indigo-zepto-bookmyshow-among-9-platforms-for-dark-patterns-1543698)
- Convenience fees on ticketing platforms are a long-running consumer complaint, and are often not refunded when a show is cancelled. — [News4Bharat](https://news4bharat.com/bharat-explainers/dark-patterns-indian-ott-ticketing-apps-hidden-charges-ccpa-2026)

### Inferences
- **Fee design.** The lowest-risk pattern is to show the all-in price, including the convenience fee and GST, on the event page and in the first price displayed. Alternatively, absorb the fee in the organiser's commission. Adding "+2% + GST" only at the payment step is drip pricing.
- **No pre-ticked add-ons** (donations, insurance). That is the basket-sneaking pattern the CCPA targeted at BookMyShow.
- **Cancellations.** Refund terms and charge-back options must be disclosed up front. The rule against one-sided cancellation charges pushes toward refunding the fee when the organiser cancels, which feeds into the refund assumptions in section 4.

### Gaps
- The amount of BookMyShow's penalty and the date of the CCPA order were not confirmed from a primary source (the Business Standard page returned 403). The sub-rule numbers of the E-Commerce Rules were not checked against the gazette text.

---

## 9. Data protection: DPDP Act 2023 and DPDP Rules 2025

### Takeaway
The DPDP Rules were notified on **14 Nov 2025**, with 18 months of phased compliance. The substantive duties are notice (Rule 3), consent, security safeguards, breach notification and retention, all due around **13–14 May 2027**. At Dec 2026 the platform is in the build-out window. Penalties reach ₹250 crore, so consent and notice flows, breach response and a 90-day process for data-subject requests should be budgeted now as fixed costs.

### Cited Findings
- Rules notified 14 Nov 2025 with an 18-month phased compliance period.
  - Every data fiduciary must issue a separate, clear consent notice stating the specific purpose.
  - Breaches must be notified to affected individuals without delay.
  - Access, correction and erasure requests must be handled within 90 days.
  - A contact or DPO must be published.
  - Children's data needs verifiable parental consent.
  - Penalties: up to ₹250 crore for failing to keep reasonable security safeguards; up to ₹200 crore each for failing to notify a breach or breaching children's-data duties; up to ₹50 crore for other breaches.
  - — [PIB backgrounder, 17 Nov 2025](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)
- Phases:
  - Rules 1, 2 and 17–21 (Data Protection Board) in force immediately.
  - Rule 4 (consent managers) after 12 months, about Nov 2026.
  - Rules 3, 5–16, 22 and 23 after 18 months, about 13–14 May 2027.
  - — [YourStory, Nov 2025](https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months); [AZB & Partners](https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/); [Grant Thornton](https://www.grantthornton.in/en/insights/articles/dpdp-act-businesses-should-prepare-now-for-phased-obligations/)

### Inferences
- Ticket-buyer data (name, phone, email, payment status, gate scans) is personal data. Sharing it with organisers for marketing needs purpose-specific consent. COFEE and each organiser could each be a data fiduciary, which should be set out in contracts. Card data must not be stored at all (section 3).
- The cost is mostly fixed (consent tooling, a DPO or contact person, security audits, which the PA's CERT-In audit already partly covers). It is not a per-ticket cost.

### Gaps
- No official clarification was found on whether the 18-month timeline has been shortened, and no Significant Data Fiduciary notifications that might cover ticketing platforms.

---

## Illustrative per-ticket waterfall (E, built from ledger inputs)

Assumptions:
- ₹1,000 concert ticket, GST-inclusive, so the organiser's taxable value is ₹847.46 and GST is ₹152.54 (PAY-42, PAY-44).
- Platform fee is 2% of face value = ₹20, plus 18% GST (₹3.60) charged to the buyer. The buyer pays ₹1,023.60.
- The UPI larger-merchant MDR is not in force (PAY-11).

| Line | ₹ per ticket | Basis |
|---|---|---|
| Buyer pays | 1,023.60 | ₹1,000 + ₹20 fee + ₹3.60 GST |
| GST on platform fee remitted | −3.60 | 18% (PAY-48/49) |
| Platform fee revenue (net of GST) | 20.00 | agent model: fee only |
| Processing cost if UPI (≤₹2,000) | 0.00 | zero MDR (PAY-01) |
| Processing cost if Visa/MC debit | −9.21 | 0.9% (PAY-17) |
| Processing cost if consumer credit card | −19.45 | ~1.9% (PAY-18/19, E) |
| **Blended processing cost, base mix** | **−3.63** | 0.355% of ₹1,023.60 (PAY-70) |
| Contribution before refunds, chargebacks and fixed costs | ≈16.37 | 20.00 − 3.63 |
| GST TCS withheld from organiser and deposited | (4.24) | 0.5% × ₹847.46; organiser's credit (PAY-50) |
| TDS withheld from organiser and deposited | (0.85–1.00) | 0.1% (PAY-51) |
| Organiser-side GST on ticket | (152.54) | 18% (PAY-42/44); organiser's liability |
| Organiser-side KLAET (stress case) | (0 to ~203) | 0% base; ~20.3% of face per JTPAC (PAY-54/55) |

Sensitivity:
- **UPI MDR from 2027.** If it applies and the order is above ₹2,000 (for example 3 × ₹1,000 = ₹3,072 including fees), UPI cost becomes 0.4% = ₹12.29 per order (₹4.10 per ticket). The blended cost then rises by about 0.4% × UPI share × share of UPI value in orders above ₹2,000.
- **Credit-card-heavy premium events.** At a 30% credit-card share, the blended cost is about 0.7–0.8% of GMV.

---

## Evidence ledger

| id | claim | value | unit | period | source_title | url | accessed | grade | method_or_limits |
|---|---|---|---|---|---|---|---|---|---|
| PAY-01 | MDR on BHIM-UPI P2M and RuPay debit is zero by statute (PSS Act s.10A; IT Act 1961 s.269SU) | 0 | % of txn | since Jan 2020; in force Dec 2026 for ≤₹2,000 and small merchants | PIB – Cabinet approves incentive scheme for low-value BHIM-UPI (P2M) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2112771&reg=48&lang=2 | 2026-12-11 | V | PIB release, read via search summary; Income-tax Act 2025 successor section to 269SU not verified |
| PAY-02 | FY25 UPI incentive scheme size; incentive rate on UPI P2M ≤₹2,000 at small merchants | ₹1,500 cr; 0.15 | ₹ crore; % of txn value | 1 Apr 2024–31 Mar 2025 | PIB – Cabinet approval, Mar 2025 | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2112771&reg=48&lang=2 | 2026-12-11 | V | Incentive goes to banks for small merchants only; not to COFEE |
| PAY-03 | UPI/RuPay incentive outlay FY26: original BE and revised estimate | 437; 2,196 | ₹ crore | FY2025-26 | YourStory – Govt allocates ₹2,000 cr for UPI, RuPay incentives | https://yourstory.com/2026/02/government-allocates-rs-2000-cr-upi-rupay-incentives-budget-2026 | 2026-12-11 | V | Search-summary figures; Inc42 consistent |
| PAY-04 | UPI/RuPay incentive Budget Estimate FY27 | 2,000 | ₹ crore | FY2026-27 | Business Standard – UPI, RuPay subsidy FY27 ₹2,000 crore | https://www.business-standard.com/budget/news/upi-rupay-subsidy-fy27-rs-2000-crore-mdr-126020100741_1.html | 2026-12-11 | V | 8.9% below FY26 final; DFS considering tiered phase-out (Angel One) |
| PAY-05 | Finance Ministry denied plans for UPI MDR | n/a | – | 12 Jun 2025 | News on AIR | https://www.newsonair.gov.in/finance-ministry-says-there-is-no-plan-to-levy-mdr-charge-on-upi-transactions | 2026-12-11 | V | Policy later reversed (PAY-06) |
| PAY-06 | UPI P2M MDR ceiling for transactions above ₹2,000 (govt notification 14 Sep 2026; NPCI circular 15 Sep 2026) | ≤0.4 | % of txn | notified Sep 2026; not yet in force at last check | LiveLaw – NPCI tells Supreme Court MDR necessary | https://www.livelaw.in/top-stories/merchants-cannot-pass-on-upi-charges-to-customers-mdr-necessary-to-sustain-upi-ecosystem-npci-tells-supreme-court-557510 | 2026-12-11 | V | From NPCI counter-affidavit of 3 Nov 2026; SC challenge pending |
| PAY-07 | Per-transaction cap on UPI MDR | 300 | ₹ per txn | proposed 2026 framework | Inc42 – UPI MDR rollout may be deferred to Jan 2027 | https://inc42.com/buzz/upi-mdr-rollout-may-be-deferred-to-january-2027-amid-pushback-by-retailers/ | 2026-12-11 | V | Cap binds at ₹75,000 (0.4% × 75,000) – E |
| PAY-08 | Flat fee for specified categories (utilities, education, fuel etc.) above ₹2,000 | 5 | ₹ per txn | proposed 2026 framework | Inc42 (8 Oct 2026); Sarkaritel (13 Oct 2026) | https://www.sarkaritel.com/npci-defers-upi-mdr-rollout-after-diwali-2026/ | 2026-12-11 | V | Category lists differ between sources; entertainment not listed |
| PAY-09 | Share of P2M transactions affected by UPI MDR | ~4 (96 unaffected) | % of P2M txns | 2026 | LiveLaw (NPCI affidavit) | https://www.livelaw.in/top-stories/merchants-cannot-pass-on-upi-charges-to-customers-mdr-necessary-to-sustain-upi-ecosystem-npci-tells-supreme-court-557510 | 2026-12-11 | V | National share; ticketing orders above ₹2,000 may be a higher share |
| PAY-10 | Exemptions: P2PM small merchants (≤₹1 lakh/month UPI inward); proposed exemption for turnover ≤₹40 lakh | 1 lakh/month; 40 lakh/yr | ₹ | 2026 | LiveLaw; Inc42 | https://inc42.com/buzz/upi-mdr-rollout-may-be-deferred-to-january-2027-amid-pushback-by-retailers/ | 2026-12-11 | V | ₹40 lakh exemption only "under consideration" |
| PAY-11 | UPI MDR start: 15 Oct 2026 planned; deferred to post-Diwali; possibly 1 Jan 2027; no confirmed date as of 5 Nov 2026 | n/a | date | Oct–Nov 2026 | Sarkaritel; Deccan Chronicle; LiveLaw | https://www.deccanchronicle.com/amp/nation/merchant-fee-on-upi-payments-may-be-deferred-till-january-1-1994195 | 2026-12-11 | V | No Dec 2026 confirmation found; model as 2027 scenario |
| PAY-12 | Reported split of 0.40% UPI MDR: interchange to issuer / to payer PSP / to TPAP | 0.28 / 0.12 / 0.08 | % of txn | proposed 2026 | Inc42 (8 Oct 2026) | https://inc42.com/buzz/upi-mdr-rollout-may-be-deferred-to-january-2027-amid-pushback-by-retailers/ | 2026-12-11 | V | As reported; internal consistency of split unclear |
| PAY-13 | Merchants cannot pass UPI MDR to customers; UPI apps cannot add platform fees | n/a | – | 2026 | LiveLaw (NPCI affidavit) | https://www.livelaw.in/top-stories/merchants-cannot-pass-on-upi-charges-to-customers-mdr-necessary-to-sustain-upi-ecosystem-npci-tells-supreme-court-557510 | 2026-12-11 | V | Constrains method-specific surcharges |
| PAY-14 | RuPay credit card on UPI: nil MDR at small merchants for txns ≤₹2,000 | 0 | % | since Oct 2023 | Inc42; NPCI operating circular | https://inc42.com/buzz/upi-linked-rupay-credit-card-no-mdr-for-small-merchants-for-up-to-inr-2k-transactions | 2026-12-11 | V | Small merchant = turnover ≤₹20 lakh (RBI definition per Inc42) |
| PAY-15 | RuPay credit card on UPI interchange above ₹2,000 | ~2 | % of txn | Aug 2024 | Business Standard – banks to offer equal benefits for RuPay CC on UPI | https://business-standard.com/finance/news/banks-to-offer-equal-benefits-for-rupay-credit-card-on-upi-transactions-124080700859_1.html | 2026-12-11 | V | Press figure, not NPCI rate table |
| PAY-16 | Credit cards on UPI limited to RuPay credit cards (NPCI circular 15 Sep 2026) | n/a | – | Sep 2026 | ThePrint | https://theprint.in/economy/no-us-pressure-in-upi-mdr-decision-npci-circular-offers-no-advantage-to-foreign-credit-cards-finmin/3045344/ | 2026-12-11 | V | Search snippet |
| PAY-17 | RBI debit-card MDR caps: ≤₹20 lakh turnover 0.40% cap ₹200 (QR 0.30%); >₹20 lakh 0.90% cap ₹1,000 (QR 0.80%) | 0.40 / 0.90 | % of txn | from 1 Jan 2018 | RBI – Rationalisation of MDR for debit card transactions | https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=11183 | 2026-12-11 | V | Applies to non-RuPay debit; RuPay debit 0% (PAY-01) |
| PAY-18 | Credit-card interchange, retail MCC (Mastercard/RuPay); utility MCC raised 0.85→1.85 | ~1.85 | % of txn | May 2025 | Business Standard – RBI lens on misclassified merchants | https://www.business-standard.com/amp/finance/news/rbi-lens-on-payments-fintechs-over-misclassified-merchants-125052901817_1.html | 2026-12-11 | V | Search snippet; Visa expected to follow |
| PAY-19 | Credit-card merchant charges: ~2% physical; ~2.3–2.5% online | 2.0; 2.3–2.5 | % of txn | 2025–26 | IDFC FIRST Bank – credit card swipe charges | https://www.idfcfirst.bank.in/finfirst-blogs/credit-card/credit-card-swipe-charges | 2026-12-11 | V | Bank blog; merchant-facing rates, not interchange |
| PAY-20 | Razorpay standard platform fee: 2% (UPI, cards, NB, wallets, pay later); corporate 2.15%; intl up to 3%; GST 18% extra; T+2 | 2.0 / 2.15 / 3.0 | % of txn | Dec 2026 | Razorpay pricing | https://razorpay.com/pricing/ | 2026-12-11 | V | List price; negotiated rates lower |
| PAY-21 | Cashfree: 1.95% (UPI, cards, wallets); corporate 2.25%; Amex/Diners 2.95%; intl 2.99%; instant settlement 0.30% | 1.95 / 2.25 / 2.95 / 0.30 | % | Dec 2026 | Cashfree payment gateway charges | https://www.cashfree.com/payment-gateway-charges/ | 2026-12-11 | V | Page table ambiguous for Amex (2.0% vs 2.95%) |
| PAY-22 | PayU: 2% Visa/MC/NB/wallets/BNPL; 3% Amex/Diners/EMI/intl; UPI custom; T+2 | 2.0 / 3.0 | % | Dec 2026 | PayU pricing | https://payu.in/pricing/ | 2026-12-11 | V | – |
| PAY-23 | MDR not refunded when a customer refund is issued | n/a | – | current | Razorpay blog – refunds and MDR | https://razorpay.com/blog/refunds-and-mdr-in-payment-gateways/ | 2026-12-11 | V | – |
| PAY-24 | UPI transactions and value, CY2025 | 228.5 bn; ₹299.74 trn | count; ₹ | CY2025 | Worldline India Digital Payments Report 2025 (press release) | https://worldline.com/en-in/home/top-navigation/media-relations/press-releases/worldline-reports-that-india-digital-payments-cross-new-milestones-as-upi-reaches-228-billion-transactions-in-2025 | 2026-12-11 | V | – |
| PAY-25 | Online credit-card payments value; debit-card volume change | ₹14.53 trn; −23% | ₹; % YoY | CY2025 | Tribune / Worldline | https://www.tribuneindia.com/news/business/india-emerges-as-a-micro-payments-economy-upi-hits-228-billion-transactions-in-2025-worldline-report/ | 2026-12-11 | V | – |
| PAY-26 | UPI share of P2M transactions; credit-card share of merchant payments | 77.3; 17.7 (from 19.8) | % of txns | July (yr ≈2025) | Equirus report via NewsBytes | https://www.newsbytesapp.com/news/business/upi-gains-ground-in-digital-payments-market/story | 2026-12-11 | V | Search snippet only (page 403); month/year not confirmed |
| PAY-27 | UPI share of retail payment volumes | 86.8 (73.6 in FY23) | % of volume | Q1 FY27 | CareEdge via Outlook Business | https://www.outlookbusiness.com/news/upi-emerges-as-dominant-retail-payment-system-with-transaction-volume-share-at-87-careedge | 2026-12-11 | V | Snippet; includes P2P-type retail flows |
| PAY-28 | UPI-led wallets' share of India e-commerce value (POS 61%) | 68 | % of online value | 2025 | Worldpay GPR 2026 via PaymentExpert | https://paymentexpert.com/2026/04/01/digital-wallets-worldpay-gpr-2026/ | 2026-12-11 | V | Snippet only (page 403); category is "digital wallets" incl. UPI |
| PAY-29 | No official source publishes UPI share of e-commerce checkouts | n/a | – | 2026 | ClickPost | https://www.clickpost.ai/blog/upi-digital-payment-statistics-in-india | 2026-12-11 | V | Negative finding |
| PAY-30 | RBI Master Direction on Regulation of PAs issued 15 Sep 2025; supersedes 2020–21 guidance; effective immediately | n/a | – | 15 Sep 2025 | Cyril Amarchand Mangaldas client alert | https://www.cyrilshroff.com/wp-content/uploads/2025/10/Client-Alert-RBI-Introduces-Consolidated-Framework-for-Payment-Aggregators-3.pdf | 2026-12-11 | V | Law-firm summary; full MD text not read |
| PAY-31 | PA net worth: ₹15 cr at application; ₹25 cr by end of year 3, maintained thereafter | 15; 25 | ₹ crore | 2020 rules carried into 2025 MD | RBI 2020 PA/PG guidelines para 4; Outlook Business | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822 | 2026-12-11 | V | – |
| PAY-32 | Escrow floor = amount payable to merchants but unsettled; core portion may earn interest in escrow | n/a | – | 2025 MD | Cyril Amarchand Mangaldas | https://www.cyrilshroff.com/wp-content/uploads/2025/10/Client-Alert-RBI-Introduces-Consolidated-Framework-for-Payment-Aggregators-3.pdf | 2026-12-11 | V | Core portion = average of lowest fortnightly balances (2020 para 8.15) |
| PAY-33 | Settlement: to escrow Tp+0/Tp+1; to merchant not later than Ts+1 / Td+1 / Tr+1 | 1 | business day after trigger | 2020 guidelines | RBI – Guidelines on Regulation of PAs and PGs (17 Mar 2020) | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822 | 2026-12-11 | V | 2025 MD reportedly leaves timing to PA–merchant agreement (unverified) |
| PAY-34 | Refunds to original payment mode; alternate mode only with customer consent and if it belongs to same customer | n/a | – | 2020; tightened 2025 | RBI 2020 para 12.4; CAM 2025 | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822 | 2026-12-11 | V | – |
| PAY-35 | Merchants and PAs may not store card credentials | n/a | – | 2020– | RBI 2020 paras 7.4, 10.4 | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822 | 2026-12-11 | V | Tokenisation deadline not re-verified |
| PAY-36 | Marketplace PA activity to be separated from marketplace business (2020); marketplaces now "merchants" and PA may settle with them (2025) | n/a | – | 2020; 2025 | RBI 2020 para 3.6; CAM 2025 | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822 | 2026-12-11 | V | Supports separate-entity structure |
| PAY-37 | Failed-txn TAT: UPI merchant auto-reversal T+5; IMPS T+1; PPI on-us T+1; ₹100/day compensation beyond TAT | 5 / 1 / 1; 100 | days; ₹/day | from 15 Oct 2019 | RBI – TAT harmonisation (RBI/2019-20/67) | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11693 | 2026-12-11 | V | Card-not-present row blank in fetched page |
| PAY-38 | Merchant KYC: new onboarding under MD from 1 Jan 2026; legacy merchants (to 31 Dec 2025) compliant by 14 Sep 2026; PA-P-only entities to apply by 31 Dec 2025 | n/a | dates | 2025–26 | Cyril Amarchand Mangaldas | https://www.cyrilshroff.com/wp-content/uploads/2025/10/Client-Alert-RBI-Introduces-Consolidated-Framework-for-Payment-Aggregators-3.pdf | 2026-12-11 | V | – |
| PAY-39 | Chargeback ratio guidance: keep <1%; acquirers prefer <0.5% | 0.5–1.0 | % of card txns | current | PhonePe Payment Gateway | https://business.phonepe.com/articles/how-to-calculate-chargeback-ratio-and-keep-it-below-bank-thresholds | 2026-12-11 | V | Industry guidance, not regulation |
| PAY-40 | Typical chargeback rates: CNP 0.6–1%; card-present 0.5%; travel/online services ~1% | 0.6–1.0 | % of card txns | n.d. | Outlook Money – credit card chargebacks | https://www.outlookmoney.com/banking/credit-card/credit-card-chargebacks-how-they-protect-you-from-failed-purchases-frauds | 2026-12-11 | V | Low-quality source; likely high for domestic India |
| PAY-41 | Cost per chargeback (fees, excluding txn amount); merchants win about one-third | 150–600 | ₹ per dispute | 2025 | YourStory (Aug 2025); Cashfree blog | https://yourstory.com/2025/08/rising-chargeback-fraud-india-digital-economy-merchants-consumer | 2026-12-11 | V | Search-summary figures; two ranges (150–500, 200–600) |
| PAY-42 | GST on admission to sporting events incl. recognised: exempt if ticket ≤₹500; 18% if >₹500 | 0 / 18 | % | from 22 Sep 2025 (unchanged) | GST Council FAQ (Q75) | https://gstcouncil.gov.in/sites/default/files/2025-09/faq_0.pdf | 2026-12-11 | V | Primary (GST Council) |
| PAY-43 | GST on admission to IPL-type (non-recognised) sporting events; casinos; race clubs | 40 (was 28) | % | from 22 Sep 2025 | GST Council FAQ Q74; Notification 15/2025-CT(R) | https://bcasonline.org/wp-content/uploads/2025/09/No.15-2025-Central-Tax-Rate.pdf | 2026-12-11 | V | 20% CGST + 20% SGST; ITC position reported inconsistently |
| PAY-44 | Admission to concerts, theatre, dance, circus, award functions: exempt ≤₹500 per person (Entry 81, N12/2017; raised from ₹250 by N2/2018); 18% above | 0 / 18 | % | since 25 Jan 2018; unchanged by GST 2.0 | TaxGuru; Taxmann | https://taxguru.in/goods-and-service-tax/gst-exemption-ticket-price-rs-500-circus-dance-award-functions.html | 2026-12-11 | V | Secondary explainers; consolidated notification text not read |
| PAY-45 | Cinema admission ≤₹100 cut to 5% (2.5% CGST); >₹100 18% | 5 / 18 | % | from 22 Sep 2025 | Notification 15/2025-CT(R); Business Today | https://www.businesstoday.in/personal-finance/news/story/gst-revision-moviegoers-get-relief-in-small-screens-ipl-goers-face-40-rate-for-match-tickets-492552-2025-09-04 | 2026-12-11 | V | – |
| PAY-46 | ₹500 test is a cliff: exceeding it removes exemption on whole ticket; bundling can push value over | n/a | – | current | CAClubIndia | https://www.caclubindia.com/articles/the-rs-500-exemption-illusion-when-a-concert-ticket-turns-into-a-taxable-symphony-54412.asp | 2026-12-11 | V | Commentary |
| PAY-47 | Platform service charges invoiced to organiser (no customer booking fee) not automatically added to admission price | n/a | – | current | CA Rajput – GST on event entry tickets | https://carajput.com/blog/gst-on-event-entry-tickets/ | 2026-12-11 | V | Commentary; supports keeping fee separate |
| PAY-48 | GST on PA platform fees | 18 | % of fee | Dec 2026 | Razorpay pricing; Cashfree pricing | https://razorpay.com/pricing/ | 2026-12-11 | V | ITC available to registered platform |
| PAY-49 | GST on ticketing convenience/booking fee; SAC 998554 or 998599 (sources disagree) | 18 | % of fee | current | TaxGuru; taxclue | https://taxguru.in/?p=1108049 | 2026-12-11 | V | Rate consistent; SAC unresolved |
| PAY-50 | GST TCS by e-commerce operator (s.52): 0.25% CGST + 0.25% SGST, or 0.5% IGST, on net value of taxable supplies | 0.5 | % of net taxable value | from 10 Jul 2024 | Taxmann – ECOs to collect 0.5% TCS (N15/2024-CT; N01/2024-IT) | https://www.taxmann.com/post/blog/ecos-to-collect-0-5-tcs-on-net-value-of-taxable-supplies-made-through-it-by-other-suppliers-notification/ | 2026-12-11 | V | Applicability to ticketing is an inference (admission not a 9(5) service) |
| PAY-51 | Income-tax TDS on e-commerce participants (old s.194-O → s.393(1) IT Act 2025); ₹5 lakh threshold for individual/HUF | 0.1 | % of gross sales | 0.1% since 1 Oct 2024; s.393 from 1 Apr 2026 | TDSMan blog; Zoho Books Academy | https://blog.tdsman.com/2026/11/tds-on-e-commerce-transactions-section-3931-194o/ | 2026-12-11 | V | Secondary; table row reference varies across sources |
| PAY-52 | KLAET Act s.3 entertainment tax band on each admission payment | 24–48 | % of admission price | Act 16 of 2000; snapshot Jan 2019 | Kerala LSGD Panchayatwiki – KLAET Act 1961 | https://panchayatwiki.lsgkerala.gov.in/KERALA_LOCAL_AUTHORITIES_ENTERTAINMENTS_TAX_ACT,_1961 | 2026-12-11 | V | Post-2019 amendments not captured; e-tickets allowed (s.5); exemptions s.7 |
| PAY-53 | JTPAC v Maradu Municipality: ET ₹1,24,080 + cess ₹3,102 + ₹50,000 deposit on 1,020 × ₹600 concert tickets; tax only on sold tickets (265 sold) | 124,080 | ₹ | 2016 event; HC June 2024 | LiveLaw – ET cannot be levied on unsold concert tickets | https://www.livelaw.in/high-court/kerala-high-court/kerala-high-court-entertainment-tax-could-only-be-levied-sold-tickets-and-not-on-unsold-tickets-261488 | 2026-12-11 | V | Pre-GST event |
| PAY-54 | Implied KLAET effective rate on concert ticket | 20.3 of face (25.4 on net-of-tax price) | % | 2016 | Derived from PAY-53 | https://www.livelaw.in/high-court/kerala-high-court/kerala-high-court-entertainment-tax-could-only-be-levied-sold-tickets-and-not-on-unsold-tickets-261488 | 2026-12-11 | E | 124,080 ÷ (1,020 × 600) = 20.27%; 121.65 ÷ (600 − 121.65) = 25.4% |
| PAY-55 | Kerala cinema ET on top of GST: 5% ≤₹100; 8.5% >₹100 (another report: 10%) | 5 / 8.5 (10) | % | from Sep 2019 | Onmanorama – movie tickets to become dearer | https://www.onmanorama.com/news/kerala/2019/08/31/movie-tickets-to-become-dearer-in-kerala.html | 2026-12-11 | V | Conflicting rate; current status unverified |
| PAY-56 | GO 123/2017 (24 Jun 2017) exempted football matches from ET after GST; Cochin Corp demanded ET on ISL in 2022; HC stay | n/a | – | 2017; Oct 2022 | Onmanorama – Kerala Blasters vs Cochin Corporation | https://www.onmanorama.com/sports/football/2022/10/20/kerala-blasters-cochin-corporation-entertainment-tax-isl-home-matches.html | 2026-12-11 | V | Club's account; outcome not reported |
| PAY-57 | CUSAT stampede deaths; no written police permission sought | 4 | deaths | 25 Nov 2023 | Onmanorama | https://www.onmanorama.com/news/kerala/2023/11/26/cusat-stampede-police-says-university-not-sought-permission-for-programme.html | 2026-12-11 | V | – |
| PAY-58 | Kerala campus-fest directives: permission ≥5 working days in advance; IRMC for external music events; medical and ambulance | 5 | working days | Apr 2024 | Onmanorama | https://www.onmanorama.com/career-and-campus/top-news/2024/04/18/campus-fest-directives-permission-cusat-stampeded.html | 2026-12-11 | V | Campus events only |
| PAY-59 | Kaloor stadium: GCDA permission fee; organisers booked for safety lapses | 9 | ₹ lakh | permission 16 Oct 2024; incident 29 Dec 2024 | Onmanorama; Deccan Herald | https://www.onmanorama.com/news/kerala/2025/12/31/mla-uma-thomas-compensation.html | 2026-12-11 | V | Venue-hire benchmark, not a tax |
| PAY-60 | E-Commerce Rules 2020: grievance ack ≤48 h, redress ≤1 month; total price + breakup; disclose refund and charge-back options; cancellation-charge parity | 48; 30 | hours; days | from 23 Jul 2020 | Lakshmikumaran & Sridharan | https://www.lkslaw.com/insights/news/e-commerce-consumer-protection-e-commerce-rules-2020-notified | 2026-12-11 | V | Sub-rule numbers not verified |
| PAY-61 | Dark Patterns Guidelines: 13 patterns incl. drip pricing and basket sneaking | 13 | patterns | notified 30 Nov 2023 | PIB; Vikaspedia | https://pib.gov.in/PressReleasePage.aspx?PRID=1983994 | 2026-12-11 | V | – |
| PAY-62 | CCPA advisory asking platforms to self-audit for dark patterns | n/a | – | Jun 2025 | Lexfolio | https://lexfolio.in/dark-patterns-guidelines-india/ | 2026-12-11 | V | Secondary |
| PAY-63 | CCPA fines on 9 platforms incl. BookMyShow (pre-ticked ₹1 BookASmile removal); Zepto ₹7 lakh | ~20 (total) | ₹ lakh | ~Aug 2026 | afaqs; Business Standard | https://www.afaqs.com/news/mktg/ccpa-fines-zepto-bookmyshow-indigo-and-six-others-over-dark-patterns-12235494 | 2026-12-11 | V | BMS penalty amount not found; date inferred from BS URL |
| PAY-64 | DPDP penalties: up to ₹250 cr (security), ₹200 cr (breach notice / children), ₹50 cr (other); rights requests within 90 days | 250 / 200 / 50; 90 | ₹ crore; days | Rules notified 14 Nov 2025 | PIB backgrounder on DPDP Rules 2025 | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf | 2026-12-11 | V | Primary (PIB) |
| PAY-65 | DPDP phases: Board immediately; consent managers +12 months; notice, consent, security etc. +18 months (~13–14 May 2027) | 12; 18 | months | Nov 2025–May 2027 | YourStory; AZB & Partners | https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months | 2026-12-11 | V | Sources differ on 13 vs 14 May 2027 |
| PAY-66 | Payment-mix base case (by value): UPI 75 / credit card 13 / debit 4 / netbanking 4 / wallets and other 4 | 75/13/4/4/4 | % of GMV | 2026–27 | Assumption anchored on PAY-26, -27, -28 | https://www.newsbytesapp.com/news/business/upi-gains-ground-in-digital-payments-market/story | 2026-12-11 | A | No ticketing-specific split exists; credit share set below 17.7% count share because ticket sizes are modest |
| PAY-67 | Netbanking processing cost to the PA | 1.0 (0.5–1.5) | % of txn | 2026 | Assumption | n/a | 2026-12-11 | A | No issuer-fee data found; PA list price 2% (PAY-20/22) bounds it above |
| PAY-68 | Wallet / PPI / BNPL processing cost | 1.1 (0.5–2.0) | % of txn | 2026 | Assumption | n/a | 2026-12-11 | A | Recalled NPCI PPI-on-UPI interchange 0.5–1.1% (not verified); BNPL list 2–2.5% |
| PAY-69 | Consumer credit-card all-in cost to in-house PA | 1.9 (1.6–2.3) | % of txn | 2026 | Estimate from PAY-18 + network fees; high from PAY-19 | https://www.business-standard.com/amp/finance/news/rbi-lens-on-payments-fintechs-over-misclassified-merchants-125052901817_1.html | 2026-12-11 | E | 1.85% interchange + ~0.05% scheme/acquirer; online merchant rates up to 2.3–2.5% |
| PAY-70 | Blended processing cost at base mix (UPI MDR not in force) | 0.355 | % of GMV | 2026 | Derived: 0.13×1.9 + 0.04×0.6 + 0.04×1.0 + 0.04×1.1 + 0.75×0 | n/a | 2026-12-11 | E | Debit 0.6% = blend of RuPay 0% and Visa/MC 0.9%; excl. GST (ITC-able) |
| PAY-71 | Refund rate excluding full event cancellations | 2 (0.5–5) | % of GMV | 2026 | Assumption | n/a | 2026-12-11 | A | No Indian ticketing benchmark found |
| PAY-72 | Chargeback rate on card transactions | 0.3 (0.1–1.0) | % of card txns | 2026 | Assumption anchored on PAY-39/40 | https://business.phonepe.com/articles/how-to-calculate-chargeback-ratio-and-keep-it-below-bank-thresholds | 2026-12-11 | A | Upper bound = acquirer tolerance |
| PAY-73 | KLAET applied to ticketed programmes (organiser-side) | 0 base; 24 stress | % of admission | 2026 | Assumption from PAY-52/54/56 | https://panchayatwiki.lsgkerala.gov.in/KERALA_LOCAL_AUTHORITIES_ENTERTAINMENTS_TAX_ACT,_1961 | 2026-12-11 | A | Municipality-specific; legal status post-GST unresolved |
| PAY-74 | Per-ticket contribution on a ₹1,000 ticket with 2% fee (before refunds, chargebacks, fixed costs) | 16.37 | ₹ | 2026 | Derived waterfall | n/a | 2026-12-11 | E | ₹20 fee − ₹3.63 blended processing (0.355% × ₹1,023.60) |

---

## Benchmark inputs for the model

| parameter | low | base | high | unit | ledger_id |
|---|---|---|---|---|---|
| UPI P2M MDR, txn ≤₹2,000 | 0 | 0 | 0 | % of txn | PAY-01 |
| UPI P2M MDR, txn >₹2,000, non-exempt merchant (2027 scenario) | 0 | 0 (Dec 2026) / 0.4 (2027) | 0.4 (cap ₹300) | % of txn | PAY-06, PAY-07, PAY-11 |
| RuPay debit MDR | 0 | 0 | 0 | % of txn | PAY-01 |
| Visa/Mastercard debit MDR (merchant >₹20 lakh) | 0.4 | 0.9 | 0.9 (cap ₹1,000) | % of txn | PAY-17 |
| Consumer credit card cost (interchange + fees) | 1.6 | 1.9 | 2.3 | % of txn | PAY-18, PAY-19, PAY-69 |
| Premium/corporate/Amex/Diners card cost | 2.15 | 2.5 | 3.0 | % of txn | PAY-20, PAY-21, PAY-22 |
| RuPay credit card on UPI (>₹2,000) | 1.5 | 2.0 | 2.0 | % of txn | PAY-14, PAY-15 |
| Netbanking cost | 0.5 | 1.0 | 1.5 | % of txn | PAY-67 |
| Wallet / PPI / BNPL cost | 0.5 | 1.1 | 2.0 | % of txn | PAY-68 |
| Third-party PA list price (if not in-house) | 1.95 | 2.0 | 2.15 | % of txn | PAY-20, PAY-21, PAY-22 |
| Instant settlement fee (optional) | 0 | 0.30 | 0.30 | % of txn | PAY-21 |
| Payment mix: UPI | 65 | 75 | 85 | % of GMV | PAY-66, PAY-26, PAY-27, PAY-28 |
| Payment mix: credit cards | 8 | 13 | 20 | % of GMV | PAY-66, PAY-26 |
| Payment mix: debit cards | 2 | 4 | 6 | % of GMV | PAY-66, PAY-25 |
| Payment mix: netbanking | 2 | 4 | 6 | % of GMV | PAY-66 |
| Payment mix: wallets / BNPL / other | 1 | 4 | 6 | % of GMV | PAY-66 |
| Blended processing cost (base mix, no UPI MDR) | 0.2 | 0.355 | 0.8 | % of GMV | PAY-70 |
| Refund rate (excl. cancellations) | 0.5 | 2 | 5 | % of GMV | PAY-71 |
| Chargeback rate (card txns) | 0.1 | 0.3 | 1.0 | % of card txns | PAY-72, PAY-39 |
| Cost per chargeback (fees) | 150 | 300 | 600 | ₹ per dispute | PAY-41 |
| GST on platform/convenience fee | 18 | 18 | 18 | % of fee | PAY-48, PAY-49 |
| GST on PA/bank processing fees (ITC-able) | 18 | 18 | 18 | % of fee | PAY-48 |
| GST on ticket – concerts/theatre/sport ≤₹500 / >₹500 / IPL-type | 0 | 18 | 40 | % of admission (organiser) | PAY-42, PAY-43, PAY-44 |
| GST TCS (s.52) on taxable ticket value | 0.5 | 0.5 | 0.5 | % of net taxable value | PAY-50 |
| Income-tax TDS (s.194-O / s.393) on gross sales | 0.1 | 0.1 | 0.1 | % of gross | PAY-51 |
| Kerala entertainment tax (organiser-side) | 0 | 0 | 24 | % of admission | PAY-52, PAY-54, PAY-73 |
