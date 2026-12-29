---
# How to write this page: see the note in btpl-gamification.md.
# Still to confirm, left off the page until then:
#   - Team makeup, and whether you were the only designer
#   - Is ~IDR 145M per month or in total?
#   - What the homepage heatmap showed (one line, Decision 1)
#   - Removing the PIN step: was it approved by risk/compliance? (Decision 3)
#   - Status of multi-bill conversion, and your next bets (Results)
# Visuals to export from Figma: homepage before/after, tenure page
# before/after, adjusted user flow, 4 final screens.
kicker: Case study · Indodana
title: Letting PayLater users stretch their bill into smaller installments
dek: Convert Tenure turns a short PayLater bill into a longer, lighter one.
date: Q4 2024
facts:
  - label: Role
    value: "Product designer: research synthesis, user flow, UI, internal usability testing"
  - label: Designed
    value: Q3 2024
  - label: Launched
    value: Q4 2024
  - label: Platform
    value: Indodana app
---

*The problem*
## Most users picked the shortest tenures

In Q2 2024, Most PayLater users picked 1 or 3 months, which earn Indodana the least interest.  At the same time, some users struggled to repay short tenures after unexpected expenses.

| Tenure | Share of loans |
| --- | --- |
| 1 month | 18.5% |
| 3 months | 40% |
| 6 months | 27.5% |
| 12 months | 14% |

*Absolute figures are withheld to comply with NDA.*

> A longer tenure helps both sides: a smaller monthly bill for the user, more interest for the business.

*THE GOAL*

## Move short loans to longer tenures

We aimed for an increase in  6 and 12 months options as it provides better revenue and reduce the risk of default .

- <strong style="color: #fff">2–5%</strong> of 1-month transactions moved to 3, 6 or 12 months
- **Up to +2%** projected interest income

---

*Analysis : Competitive benchmark*
## What I checked before designing

The timeline was tight, so I kept research to what would change design decisions: a teardown of four banking apps that already offer tenure conversion.

| App | Multi-bill | Tenure | Min. | Steps |
| --- | --- | --- | --- | --- |
| BCA | No | 36 mo | 500k | ~4 |
| Jenius | No | 36 mo | 500k | ~5 |
| OCTO | No | 36 mo | 300k | ~5 |
| DBS | Yes | 60 mo | 300k | ~5–6 |

*Multi-bill: converts several bills at once. Tenure: the longest on offer, in months. Min.: the smallest transaction users can convert, in Rupiah. OCTO is by CIMB.*

Two findings shaped my design:

1. **Three of four apps convert only one bill at a time.** Converting several at once was a gap we could fill.

2. **Every app hid the entry point.** Getting users to find the feature was a bigger risk than the flow itself.

---

*Decision 1 : Where users find it*
## A feature nobody finds converts nobody

I explored three entry points:

| Option | Verdict |
| --- | --- |
| A. An icon in the homepage menu grid, my first design | Dropped. It blended in with ten other icons. |
| B. An entry in repayment details | Dropped after the team review. The funnel was too small to justify the extra complexity. |
| C. A homepage banner where heatmaps showed users look most, plus a coachmark on the Transactions tab and a push notification | **✅ Shipped** |

I chose C because the banner states the benefit ("make your installments lighter") instead of a feature name, and sits where attention already is.

*Decision 2 : What the user sees first*
## Lead with the monthly installment

- **The new installment comes first.** In testing, users cared about the new monthly installment, not the transaction total. I flipped the hierarchy: the monthly installment leads, the total sits underneath.

- **A countdown instead of a date.** I replaced expiry dates with "Ends in 5 hours". Eligibility really does expire, so the countdown is honest, and it was faster to read than a date.

*Decision 3 : Scoping the MVP with engineering*
## Wireframes first, so the scope could still move

I shared the flow as wireframes with the PM, engineers and stakeholders before going high fidelity. The review changed the design:

- **One bill at a time.** Engineering flagged the complexity of converting several bills at once. We shipped single-bill conversion first and moved multi-bill to a later release.

- **"Don't show again".** I added it to the explanation page, so returning users skip it.

*Final design*
## Four steps from bill to new tenure

1. Coachmark
2. Feature explanation
3. Choose a bill
4. Confirm the new tenure

---

*Results*
## The low end of the target, shipped early

- **~2%** shift to longer tenures · target was 2–5%
- **~1,200** contracts converted a month
- **~IDR 830M** value converted a month
- **~IDR 145M** added revenue from interest and admin fees

*Numbers are obfuscated to comply with NDA.*
