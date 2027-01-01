---
# How to write this page: see the note in btpl-gamification.md.
# Still to confirm, left off the page until then:
#   - Team makeup, and whether you were the only designer
#   - What the discounts actually were (The brief)
#   - The label that replaced the two confusing ones (Decision)
#   - Whether the offer really expires, i.e. what the countdown is tied to
#   - Statistical confidence: the p-value, or "directional, not
#     statistically significant" (Results)
#   - Is ~1% relative or percentage points?
# Visuals to export from Figma: promo vs plain prototype side by side,
# first vs final design with callouts.
kicker: Case study · Indodana
title: How far can e-commerce urgency tactics go in lending?
dek: A pricing and urgency experiment on the cash loan disbursement screen, and where those cues start to cost trust.
date: Q2 2025
facts:
  - label: Role
    value: "Product designer: usability test, UI, final recommendation to stakeholders"
  - label: Method
    value: Prototype test, then a one-month A/B test
  - label: Timeline
    value: Q2 2025
  - label: Platform
    value: Indodana app, cash loan disbursement screen
---

*CONTEXT & OBJECTIVE*

## Approved, then disappeared

- <strong style="color: #ffffff">~55%</strong> of users dropped after adjust amount, tenure or promo.
- **+3-5%** target conversion

Users got approved, then walked away at the disburse screen. The business hypothesis was that they had no reason to disburse now.

![](/images/pricing-urgency/loan-conversion-4.webp)
*Illustration of cash loan funnel conversion*

> Based on our recent research, the top three drivers of lending conversion are <strong style="color: var(--accent)">urgency</strong>, <strong style="color: var(--accent)">affordability</strong>, and <strong style="color: var(--accent)">credibility</strong>. So I pushed to test how users perceive urgency by reframing our existing discount as a limited-time offer.

---

*Approach: test it before we build it*

## Why not ship the A/B test right away?

E-commerce urgency works when the cost of waiting is losing a deal. In lending, the same cues can read as pressure, and pressure costs trust. An A/B test would tell us <strong>*whether* conversion moved, but not the *why's*</strong>.

### The Plan:

- **Hypothesis:** framing the existing discount as a limited-time offer makes the loan feel cheaper, and that pushes people to disburse now.

- **What I needed to learn:** does the discount framing make the monthly installment feel *affordable*? Do users *urged* to take the loan?

- **Method:** a think-aloud prototype test comparing a promo version with a plain version, with the same loan and the same price, only the framing changed.

*PROTOTYPING: DESIGNING THE PROMO VERSION*

## A selective approach to the design

![](/images/pricing-urgency/benchmark-2.webp)
*Benchmark from Adakami, Tokopedia, and Blibli.*

I collected approaches from selected e-commerce and lending apps, e.g:  Tokopedia, Shopee,  Adakami, etc. <strong style="color: rgb(255, 255, 255)">This tactic is commonly used to trigger emotional decision-making: </strong>*strikethrough prices*, *discount badges* and *countdown timers*.

![](/images/pricing-urgency/initialdraft.webp)
*Draft prototype: default (left) and promo (right) state of loan page*

**Two versions, one variable.** To test the framing alone, both versions showed the exact same loan, rate and total. Only the presentation changed:

- **Default:** the current state in production, with the discount shown as a line item.

- **Promo:** strikethrough original price, promo placement pushed above, discount labels ("Promo Terpakai", "Diskon Tambahan"), and a countdown on the offer.

*Research : Testing PROTOTYPE*

## Does a promo make a loan feel affordable?

I ran a prototype test with 5 internal staff. Most had never taken a cash loan, but all used PayLater or credit products.

> Scenario: "You have an urgent unexpected bill and need Rp25.000.000 quickly. You want a loan that fits your budget."

Their task was to think aloud what they feel between the promo version first then the default version. Some of these questions were asked for the purpose of this test:

1. Does the discount framing make the loan feel cheaper?
2. Do users urged to take the loan because of the extra discount or limited-time deals?

*Research : RESULTS*

## "Interested, but skeptical"

- <strong style="color: var(--accent)">4 of 5</strong>saw the promo version as cheaper at first glance
- <strong style="color: #FF5A5F">3 of 5</strong>Not urged to take the loan, and feel the UX are too pushy

What was behind it:

- **Anchoring worked.** The strikethrough prices on the installment options made users happy about the discount amount.

- **Users feel pressured.** A countdown on a loan offer felt pushy. Taking a loan needs clarity and a considered decision, unlike making a purchase  in e-commerce flash deal.

- **Confusion costs trust**. The "extra discount" confused users: they had never applied for it, and nothing explained where it came from. That's because there was no extra promo. We had only reframed the existing calculation. So nobody could tell "Promo Terpakai" (promo applied) from "Diskon Tambahan" (extra discount).

*Five internal testers is a small sample. I treated it as a direction, not proof, but it was enough to change the design.*

---

*Decision : A toned-down version*
## Keep the offer, cut the noise

![](/images/pricing-urgency/finalMock.mp4)
*Final version of the design*

I took the findings to stakeholders and recommended either a much simpler version or no experiment. We agreed on a toned-down version:

- **Improved the installment information structure.** By letting user read the amount they had to pay each month first and label it as "most affordable" for them.

  <!-- -->

- <strong>Removed the countdown. </strong>Most user feel the countdown too pushy and distracting their decision making.

- <strong>Clearer labels.</strong> I switched the position of actual promo applied above the "extra discount" gimmick, because people remember the first and last items in a list best, to avoid the confusion.

---

*Results*
## A small lift, and a clearer limit

- **+1%** disbursement conversion
- **~+IDR 50-100K**increase on average ticket/loan size

*One-month A/B test. Actual figures are withheld to protect Indodana data; all percentages are actual figures.*

- The result has been projected from the test, the conversion was insignificant as there are multiple factors that decide users to take loan. And it showed that, **urgency approach on e-commerce doesn't work on loan product.**

- **Visual cues barely move how affordable a loan feels.** Trust in the brand and clear terms matter more.