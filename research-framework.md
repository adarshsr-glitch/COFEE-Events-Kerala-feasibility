# COFEE creator-workshop opportunity: research execution framework

This document fixes how the research is done before any numbers are collected. Every number in the final study has to come through one of the steps below, carry a source label, and show the arithmetic that produced it.

---

## 0. The decision this research serves

**Question:** Is there a problem in creator-led paid workshops and classes that COFEE is well placed to solve, and can COFEE build a business on solving it?

**Possible outcomes:**
- **GO:** build and launch.
- **PIVOT:** narrow to the segment or city that passes.
- **NO-GO:** stop.

The thresholds that decide which outcome applies are in section 9. They are fixed now, before any data comes in, so the data cannot be read to fit a conclusion.

**Business being tested:** COFEE as the way creators collect registrations and payments (business types B and C in the brief). COFEE is not a place where people come to find events (business type A). The study assumes organisers bring their own buyers. If the research shows organisers mainly want buyers, that is a finding against the idea, not a reason to start building discovery.

---

## 1. Hypotheses and what would disprove each

| # | Hypothesis | Disproved if | Evidence that settles it |
|---|---|---|---|
| H1 | Enough active paid workshop organisers exist | Fewer than ~150 active organisers across the 2 deep-dive cities (see section 3) after deduplication | Organiser database (section 4) |
| H2 | Organisers have a real collection or registration problem | Fewer than 40% of interviewed organisers describe a concrete problem in their last 3 events, such as missed payments, reconciliation hours, refund disputes or no-shows | Interviews (section 6) |
| H3 | Organisers would adopt COFEE | Fewer than 25% of organisers who have a problem agree to run a real paid event on COFEE in the pilot | Pilot sign-ups, not stated intent |
| H4 | 3% organiser + 3% buyer fees work | Organisers who pay 0–2% today (UPI, payment links) refuse 3%, or buyers drop out at the extra 3% | Price test in the pilot; current-cost question in interviews |
| H5 | Organisers can be acquired digitally, with no sales team | Cost to get one organiser to a first paid event is more than 6 months of COFEE's fee income from that organiser | Acquisition experiments (section 7) |

This study assumes no sales team: organisers are acquired only through digital campaigns, referrals and COFEE's existing network. If H5 fails, the result is a NO-GO or PIVOT under section 9, not a switch to field sales.

---

## 2. Market definition

**Included:** paid, ticketed, small-group experiences that an individual or small business runs and sells to its own audience. The ticket price band is ₹300 to ₹10,000.

**Segments (six, no more until the data justifies a split):**
1. Arts, crafts and creative: pottery, painting, resin, calligraphy.
2. Professional masterclasses: design, marketing, finance literacy (not regulated investment advice).
3. Software and technical: AI, coding, data, no-code.
4. Fitness, wellness and lifestyle: yoga, dance, breathwork, running clubs.
5. Hobby and recreational learning: cooking, baking, photography, music, languages.
6. Niche creator-led experiences: heritage walks, retreats, supper clubs, book circles.

**Excluded:**
- Free events.
- Schools and degree programmes.
- Concerts and large events over 300 people, which is the BookMyShow and District business.
- Regulated advice.
- Long subscriptions over 3 months. These are a different product (recurring fees). Note them, but don't count them.

**Who the customer is:**
- **Organiser.** This is who COFEE sells to and gets paid by.
- **Participant.** This is the person who pays at checkout. Research their drop-off at the 3% buyer fee, not their discovery habits.

---

## 3. Cities: scope recommendation

**My pushback, stated once:** five cities in four weeks is too wide for the primary research. Interviews and acquisition tests in Delhi, Mumbai and Hyderabad mean four metros with no COFEE presence and much stronger existing tools: Skillbox, District, Townscript, Topmate, Razorpay and Instamojo pages.

**Recommendation:**
- **Deep dive (database, interviews, pilot):** Kochi, where COFEE's institutes and team are, and Bengaluru, the largest creator-workshop market in the South and a test of whether the idea travels.
- **Desk only (database sample, no interviews):** Delhi, Mumbai and Hyderabad. They are used to check whether the Kochi and Bengaluru numbers scale, not to plan a launch.

If you still want all five as deep dives, the framework works unchanged. The interview count goes to about 40 and week 2 needs a second person.

---

## 4. Building the market from the ground up

### 4.1 The organiser database (the evidence)

**One row per organiser** (not per event), with their events in a linked table.

| Field | Notes |
|---|---|
| Organiser name, city, segment | |
| Source URL(s), date observed | Every row needs one |
| Events in last 90 days (count, dates) | Counts only dated past or current listings |
| Ticket price(s) | As listed |
| Capacity or seats sold if shown | Often "sold out" or "X left" |
| Booking method | Platform / own site / Google Form / DM + UPI / payment link |
| Platform used | BookMyShow, District, Skillbox, Townscript, Topmate, Razorpay page, Instamojo, other |
| Instagram followers | Shows whether they can bring their own buyers |
| Repeat organiser? | 2 or more events in 90 days |
| Confidence grade | A = seen on a listing with price and date. B = seen on social media with a price. C = mentioned with no price or date |

**Sources:**
- BookMyShow, District, Skillbox, Insider archives, Townscript, Meetup and Eventbrite.
- Instagram hashtags and location tags, such as #kochiworkshop and #bangaloreworkshops.
- Google search and community groups.

**Deduplication:** match organisers on Instagram handle first, then on name plus city.

**Time window:** listings from the last 90 days only. An organiser with no event in that window counts as inactive.

**Sample target:**
- All organisers findable in Kochi.
- In Bengaluru and the three desk cities, about 150 organisers each, sampled across all six segments.

Large cities are scaled up from the sample. The scale-up factor is shown, never hidden.

### 4.2 From total market to what COFEE can win

Each step is a separate, labelled number for each city and segment. Nothing is combined until the last line.

| Step | What is counted | How it is set | Label |
|---|---|---|---|
| 1. Active organisers | Organisers with ≥1 paid event in last 90 days | Database count (scaled for sampled cities) | Observed |
| 2. × Events per organiser per year | From the 90-day count, adjusted for the time of year using the seasonality index | Database + section 5 | Derived |
| 3. × Paid participants per event | From seats sold or capacity; interview answers where missing | Database + interviews | Observed or stated |
| 4. × Average ticket price | Listed prices | Database | Observed |
| **= TAM** (₹ of tickets a year) | | | |
| 5. × Share COFEE can serve | Excludes organisers who depend on a platform's buyers (most bookings come from BookMyShow, District or Skillbox discovery) and those outside the price band | Database: booking method + followers | Observed |
| **= SAM** | | | |
| 6. × Share reachable | Organisers COFEE can contact through Instagram, ads and referrals | Acquisition test | Measured, with a range until then |
| 7. × Reached who sign up | | Acquisition test | Measured |
| 8. × Signed who run a first paid event | | Pilot | Measured |
| 9. × Still active after 3 months | | Pilot, or benchmark until month 3 | Measured or benchmark |
| **= SOM** (₹ of tickets COFEE handles) | | | |
| 10. × 6% fee, minus payment costs | | Price test | |
| **= COFEE revenue** | | | |

**Conversion rates (steps 6 to 9):**
- These cannot be researched from a desk. A figure like "40% convert" only means something once it is measured.
- Until then, each step carries a published benchmark as a range (for example, SaaS self-serve signup-to-activation rates) and is marked **Assumption**.
- Projections show the low end of each range first.

**The rule for TAM, SAM and SOM figures:** wherever one appears ("₹14 cr open in Kochi"), the page shows the formula, the count behind each factor and a link to the database rows.

---

## 5. Seasonality: why January ≠ June

Monthly projections use a **seasonality index** for each city and segment. Its average over the year is 1.0. For example, Kochi crafts in July might be 0.6 during the monsoon and 1.4 in December.

**How it is built:**
1. **Listing dates.** Count listings by month from 12 months of archives on District, Insider, Meetup, Townscript and Instagram post dates.
2. **Search interest.** Google Trends for terms such as "pottery workshop Bangalore" and "weekend workshop Kochi", by month, over 3 years.
3. **Calendar.** These are known drivers, not guesses:
   - school exams in Mar–Apr
   - summer break in Apr–May (kids' workshops up, adult workshops mixed)
   - the Kerala monsoon in Jun–Sep
   - Onam in Aug–Sep
   - Ramadan, which moves every year
   - Diwali in Oct–Nov
   - the Dec–Jan holiday season and New Year resolutions (fitness up in January)
   - fiscal-year-end budgets for corporate workshops in March
4. **Interviews.** Ask organisers which months are best and worst for them.

Where these sources disagree, the gap is shown, not averaged away.

---

## 6. Primary research: organiser interviews

**Who:**
- **Stage 1:** 20 organisers, 10 in Kochi and 10 in Bengaluru, chosen from the database as repeat organisers across the six segments.
- **Stage 2:** 20 more, but only if stage 1 shows a repeated problem.

**Rules:**
- Ask about their **last three events**: what happened, what they paid and what went wrong.
- Never ask "would you use COFEE?". Commitment is measured by the pilot.

**Script:** use the 20 questions from the brief, in four blocks: business, workflow, pain, adoption. Add three money questions:
- What did your last event make in ticket sales?
- What did you pay in fees or tools?
- How did buyers pay?

**What is recorded for each interview:** the problem in their words, hours spent per event, current cost as a percentage of ticket sales, best and worst months, and whether they agreed to a pilot event.

---

## 7. Acquisition experiments

**Budget:** about ₹50,000 to ₹1,00,000 in total, across Kochi and Bengaluru, over 3 to 4 weeks.

| Test | Measures | Pass mark (set now) |
|---|---|---|
| Instagram/Meta ads to 2 segments (crafts, tech) | Cost per landing-page visit, cost per lead | Cost per lead under ₹500 |
| Landing page with organiser offer | Visit → lead | ≥ 5% |
| Demo and onboarding | Lead → onboarded | ≥ 30% |
| Free first event (no organiser fee) | Onboarded → first paid event | ≥ 40% |
| Second-event follow-up | First → second paid event within 60 days | ≥ 50% |

**The number that matters:** the cost of getting one organiser to a first paid event. Compare it with COFEE's fee income per organiser per month to get the payback period, which H5 caps at 6 months.

Measuring repeat events takes 60 or more days, so this test runs past the 4 weeks.

---

## 8. Competitors: the job organisers hire them for

For each competitor, record:
- traffic or discovery
- registration
- payment
- attendee data
- refunds
- analytics
- fee
- whether the organiser must bring their own buyers

| Type | Examples |
|---|---|
| Discovery platforms | BookMyShow, District, Skillbox |
| Registration + ticketing | Townscript, KonfHub, Allevents |
| Creator tools | Topmate, Graphy, Superprofile |
| Payment pages | Razorpay Payment Pages, Instamojo, Cashfree |
| Do-it-yourself | Google Forms + UPI, WhatsApp |

**The question to answer:** for each segment, which job is the organiser paying for, buyers or administration? If it is mostly buyers, COFEE's offer is weak in that segment.

**Fee warning:** payment pages charge about 2% or less with no buyer fee. COFEE at 3% + 3% is more expensive than those, not cheaper. H4 has to prove the extra cost is worth it.

---

## 9. Decision criteria (fixed before data)

Each dimension is rated Validated, Partly validated, Not yet tested or Disproved.

| Dimension | Validated means |
|---|---|
| Market (H1) | SAM in deep-dive cities ≥ ₹10 cr a year of tickets |
| Problem (H2) | ≥ 40% of interviewees with a concrete problem |
| Adoption (H3) | ≥ 25% of interviewees with a problem run a pilot event |
| Price (H4) | Pilot organisers keep 3% + 3%; buyer drop-off at checkout < 10% |
| Acquisition (H5) | Payback period ≤ 6 months |
| Economics | Break-even within 24 months in the low-end case |

| Outcome | When it applies |
|---|---|
| **GO** | All six dimensions validated or partly validated, and none disproved |
| **PIVOT** | Market and Problem pass in some segments or cities only. Narrow to those and re-test |
| **NO-GO** | Problem or Acquisition disproved |

---

## 10. Monthly projection (built last)

COFEE revenue in month *m* is calculated as:

> organisers active in *m* × events per organiser per month × seasonality index for *m* × participants × price × 6% − payment costs.

Here, "organisers active in *m*" comes from the measured funnel and pace in section 7, applied month by month.

- **When money arrives:** fees are collected at checkout, so revenue arrives in the month the tickets are sold.
- **Low-end case first:** the projection shows the low end before the base case.
- **What sits behind every monthly number:** each figure links back to the organiser count, the conversion step and the seasonality value that produced it.

---

## 11. Schedule and who does what

| Week | Work | Who can do it |
|---|---|---|
| 1 | Database for 5 cities; competitor matrix; seasonality (listing dates, Trends, calendar) | **Desk research (Claude can do most of this)** |
| 2 | 20 interviews in Kochi and Bengaluru | **COFEE team only** |
| 3 | TAM and SAM from the database; ranged conversion steps; first monthly model | Desk, using interview inputs |
| 4–8 | Ads, landing page, pilot events, repeat tracking | **COFEE team** (Claude can draft the ads, landing page and tracking sheet) |
| End | Go / pivot / no-go document + dashboard + database | Desk |

**What carries over from the Kerala study:**
- the evidence base
- the fee arithmetic
- the competitor fee research
- the cost model, without the sales team

**What changes:**
- the market definition (workshops, not all small events)
- the conversion steps, which become measured instead of assumed
- monthly seasonality
