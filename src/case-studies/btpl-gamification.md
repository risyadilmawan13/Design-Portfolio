---
# The page lives at /work/<this file's name>/. Point the project's href in
# site.config.ts there, e.g. href: "/work/btpl-gamification/".
kicker: Case study · Indodana × tiket.com
title: Turning a sign-up form into a race worth winning
dek: Gamifying Blibli Tiket PayLater registration with time-bound point rewards.
date: May 2026
facts:
  - label: Role
    value: "Product designer: reward mechanic UI, form states, success screens, UX copy"
  - label: Team
    value: "1 PM, 5+ engineers, BI, tiket.com partner team"
  - label: Launched
    value: 7 May 2026
  - label: Platform
    value: Indodana webview inside the tiket.com app
glance:
  - value: "+36%"
    label: Completed applications
  - value: "+29%"
    label: Submission rate uplift
  - value: 37.8%
    label: of users who earned points went on to transact
glanceNote: Initial vs weeks after launch.
---

<!--
How to write this page (plain Markdown):
  *Small label*          an italic line right above a ## heading is its label
  ## Heading             section heading;  ### smaller heading
  **Bold lead.** text    a titled point
  > quote                pull quote
  - **+26%** label       a list whose items start in bold: big numbers
  ![alt](/images/x.webp)
  *caption*              image, with the italic line under it as its caption
  | a | b |              table; an italic line under it is small print
  *Sources: ...*         any other italic-only line is small print
  ---                    star divider between chapters
  <hr class="line">      a plain thin line
                         The numbers sit on cards. Colours for one list: wrap
                         it in <div style="--card: #1f5f3a; --number: #fff">,
                         blank line, the list, blank line, </div>
                         (also --card-border)
  - <strong style="color: #ff3b30">22%</strong> label
                         one number in its own colour, same row as the rest
-->

*The problem*
## Same registration form, a third of the sign-ups

- <strong style="color: #fff">65%</strong> Blibli submission rate
- <strong style="color: #FF5A5F">22%</strong> tiket.com submission rate

> *Both uses the same application form. On Blibli, most people who started it finished. On tiket.com, barely finished and in all of 2025 the average rate never went above 30%.*

- **People stopped before the first step.** <20% of the tiket.com users who opened the form ever uploaded their ID card (KTP). Most left before the form asked anything hard.

- **Nothing rewarded finishing now.** Every applicant got the same 50% voucher, whether they finished in five minutes or five days. "Do it later" cost them nothing.

- **Payment for bookings can't wait.** Some payments are time sensitive, stopping for registration risks losing the ticket or current deals. The form had to earn their attention mid-booking.


*The goal*
## Get more tiket.com users to finish signing up

Grow the share of people who finish the form by 14% within two months of launch.

- <strong style="color: #fff">22%</strong> tiket.com submission rate, 2025 average
- <strong style="color: #fff">25%</strong> the target, within two months of launch
- **+14%** relative lift target.

---

*Analysis : Competitive benchmark*
## Traveloka rewards each step, different reward model from ours.
The closest benchmark was Traveloka PayLater. It shows a row of milestones at the top of the form and pays a reward as each one is completed.

![Two Traveloka PayLater screens: an activation page with coupons, and an application form with a row of reward milestones at the top.](/images/btpl-gamification/benchmark.webp)
*Benchmark: Traveloka PayLater, captured for internal comparison.*

> <strong style="color: #FFF"> Our users weren't stuck on a hard step; they left early and meant to come back. A per-step reward still lets them stop between steps for free. A countdown puts a price on 'Do it later'. </strong>

*Analysis : Why they left?*
## How might we motivate user to finish now than later?

It says a person acts only when motivation, ability and a prompt (or trigger) line up at the same moment. If any one is missing, they don't act.

![Fogg Behavior Model of the current issue.](/images/btpl-gamification/fogg_behavior_model_btpl.svg)
*The weakest link is reward model as "Motivation", and urgency as the "Prompt/Trigger".*

|  | Fact | Verdict |
| --- | --- | --- |
| Ability | Blibli users submit the same form at 65%. | **✅ No Issue** |
| Motivation | 50% off voucher, whether they finished in five minutes or five days. | **❗ Weak** |
| Prompt | Nothing in the form asked for action now. "Do it later" cost nothing. | **❗ Issue** |

> <strong style="color: #FFF"> Ability was already solved. What was left was motivation and a prompt, and both depend on the reward scheme, and how long the user is given. </strong>


*Decision : How long should the window be?*
## From "finish within a day" to "finish within minutes"

I raised my concern to the team. The drop-off happened inside a single session, so the incentive had to work inside that session too. A clock measured in minutes speaks to the moment a user is about to tap "Do it later". 

|  | First spec | What's changed |
| --- | --- | --- |
| Window | 1 day | <15 Minutes |
| Reward | 50,000 (within a day), then 20,000 | More points on faster completion |
| What it means | Come back tomorrow, it's fine | Every minute counts |

*The first spec gave people a whole day. Anyone who came back within 24 hours still got the top reward, so the urge to finish right now was weak.*


*New Reward Scheme*
## One timer, three point tiers and a safety net

The clock starts when a new applicant opens the ID card (KTP) page and keeps running across every step after it.

- **+30,000** points within 5 min. The top tier.
- **+10,000** points within 10 min. The previous tier is "Expired".
- **+5,000** points within 15 min. The last window before the timer ends.
- **50% off** Additional voucher (up to IDR 100k) given immediately once submitted.

Notes:
- Points are equivalent to IDR cashback, and can be used for transactions 
- The additional 50% off voucher was the previous reward scheme, and is now the default reward given for users that submits the form

*Decision : The mission banner*
## Show what's at stake, and what's already been lost

![Four states of the reward banner, at 14:59, 09:59, 04:59 and 00:00. Passed tiers carry an Expired stamp.](/images/btpl-gamification/banner-states.webp)
*Multiple states of the mission banner*

- **Clear and visible tiers.** Users see the whole ladder, not just the current time reward. A flame marks the live tier and a red bar drains under it.

- **Expired, not erased.** Passed tiers stay on screen with an "Expired" stamp. Framing the Loss Aversion, preventing further losses by speeding up the registration.

- **A promise you can check.** The green voucher line opens the full terms, so the reward is never just a claim.

- **Built to be tuned.** Title, reward wording, tier values and durations are all configurable, so the business can change the offer without new design work.

## The banner rides along through every step

![Four KTP upload screens with the reward banner above the step indicator, the last one after the timer has ended showing only the voucher.](/images/btpl-gamification/flow.webp)
*Mission banner placement inside the registration form*

- **Above the step indicator.** The banner sits over the KTP, face and personal-data steps, so the clock is never out of sight.

- **"Do it later" stays.** The timer persuades; it doesn't trap. Users can still leave.

- **No dead countdown.** At 00:00 mark, on reload the stamps is removed and the banner shrinks to the voucher, which is still worth having.

*Decision: After submit*
## The promise follows the user out of the form

Points are only paid on approval, so every screen says "if approved". The pending page and the tiket.com landing page remind users what they earned. The success page confirms the exact tier with a note on timing, and users outside the tiers see only the voucher, with no empty reward slot.

![Four screens: application pending, the tiket.com PayLater landing page, approval with 30,000 points, and approval with the voucher only.](/images/btpl-gamification/after-submit.webp)
*Pending, tiket.com landing page, approved with points, approved with the voucher only.*

<!-- *Designing around a constraint*
## No API for points, so the copy had to carry the wait

For security reasons tiket.com could not let Indodana add points through an API. Their team had to add every reward by hand.

**The operational fix.** An automated report goes to tiket.com every Monday with last week's eligible applicants: phone number, time to finish and tier. A new "start" timestamp made the timing provable. tiket.com credits points within 14 days.

**What it meant for design.** The 14-day window appears on the success page and in the terms, points are tied to the registered phone number, and users get a push notification when they're approved.

> A delayed reward feels like a broken promise unless users expect it. -->

---

*Results · Funnels*
## Every step of the form converted better

User funnel who started the form and reached each step, before vs after the launch.

*Note: Absolute figures are withheld to protect Indodana and tiket.com business data. All percentages and changes shown are actual results*

| Step | Before | After | Change |
| --- | --- | --- | --- |
| Uploaded ID Card (KTP) | ~30.000 | ~40.000 | +30% |
| Filled document details | ~29.000 | ~39.000 | +30% |
| Filled personal data | ~25.000 | ~33.000 | +34% |
| Submitted application | ~20.000 | ~28.000 | <strong style="color: #1effb8"> +36% </strong> |


## Other post-launch insights

| Reward tier | Transacted |
| --- | --- |
| 30,000 points · within 5 min | 40.0% |
| 10,000 points · within 10 min | 37.4% |
| 5,000 points · within 15 min | 36.7% |
| All rewarded users | **37.8%** |

*Records of users went on to transact after rewards received.*

- **Fastest finishers converted best,** should the reward be given immediately the transaction conversion could be better.

- **About 37% of applicants still submitted two or more days after starting,** the same as before. The timer only reaches people while they're in the form.

- **The approval rate fell from 36.1% to 33.6%** More people finished and more were approved, but a wider funnel let in some weaker applications.

---

*Reflection*
## What I learned, and what I'd do next

- **Put the incentive where people quit.** Most applicants used to leave before uploading their ID card, so the timer starts on that page. The largest gain came at that step, and it carried through to submission.

- **Design for users who miss the reward.** Expired tiers, a timer at 00:00 and users outside the tiers each have their own screen, and every one still offers the 50% voucher. Missing a tier never means losing the whole reward.

- **A reward is only as strong as its delivery.** Points arrive up to 14 days after approval because tiket.com adds them by hand. Clear copy sets that expectation, but it doesn't shorten the wait.

### Opportunity for Improvement

- **Credit points automatically.** Add points the moment an application is approved, through an integration with tiket.com. This is already the team's planned next iteration.

- **Test a nudge for late finishers.** About a third of applicants still submit two or more days after starting, the same as before launch. The timer can't reach them, so I'd test a reminder with a smaller second reward.

- **Watch approval quality.** Track the approval rate alongside completions, so a faster form doesn't fill up with weaker applications.
