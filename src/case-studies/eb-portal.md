---
# How to write this page: see the note in btpl-gamification.md.
# Still to confirm, left off the page until then:
#   - Team makeup, and whether you were the only designer
#   - Processing time (was 4–7 business days) or ops tickets after launch
# Visuals to export from Figma: "without / with our portal" diagram, policy
# and movement status components, 3 final screens.
kicker: Case study · Cermati Protect
title: Letting HR teams manage staff insurance themselves
dek: An employee benefit portal that replaces paperwork between companies and their insurers.
date: Q1 2023
facts:
  - label: Role
    value: "Product designer: user flow, UI, internal usability testing"
  - label: Users
    value: HR teams at corporate clients
  - label: Timeline
    value: Q1 2023
  - label: Platform
    value: Desktop web
---

*The problem*
## Every staff change was paperwork

As an insurance broker, Cermati Protect sits between corporate clients and insurers. Every staff change (a new hire, a resignation, a plan change) went through our operations team as paperwork.

- <strong style="color: #FF5A5F">4–7</strong> business days to process each change

*The goal*
## Put HR in control

- **Self-service.** Let client HR manage members and policies directly.

- **Less manual work.** Cut our operations team's workload.

- **Longer relationships.** Raise customer lifetime value and renewals.

- **Later: more benefits.** Offer Indodana cash loans as an employee benefit.

---

*Research*
## Understanding HR's work

I couldn't reach client HR teams within the timeline, so I interviewed our own HR team as a stand-in. I also reviewed three insurer portals: Great Eastern, eBenefit and Aigis.

What I learned:

1. Each insurer wants batch registration in its own file format.
2. Companies often switch insurers every year, chasing a better price.
3. Staff changes are occasional but urgent.

> That set our value: HR fills in one template, and the portal converts it to each insurer's format.

**MVP scope:** member changes (activate, deactivate, update), bulk actions, and plan details.

---

*Decision : Policy and movement status*
## A status system that matches reality

Competitor portals show only Active or Inactive. That breaks during transitions. A policy can still cover reimbursements while the company moves to a new insurer, and every insurer processes changes at a different speed.

| Option | Verdict |
| --- | --- |
| A. Two statuses, the competitor standard | Simple, but it hides changes in progress, so HR would call us to ask. |
| B. Add a third status, "Pending" | Closer, but "pending" could mean activation, update or deactivation. |
| C. Split it into two signals | **✅ Shipped** |

- **Policy status** shows what is true today.

- **Movement status** shows what is in progress: the type of change, its effective date and where it is with the insurer.

> I chose C because HR can answer both questions alone: "Is this person covered today?" and "When does my change take effect?"

*Final design*
## Three screens for the whole job

- **Member list.** Add members; open, edit or deactivate one; see pending changes and their effective date at a glance.

- **Member details.** Up to 3 plans from different insurers, plus the employee's personal details and dependants.

- **Bulk update.** Short instructions, a downloadable template, and a validation log showing which rows uploaded and which failed.

---

*Results*
## A third of clients on board in three months

- **35%** of clients adopted the portal within three months

Aftersales reported consistently positive feedback, with clients praising ease of use.

---

*Reflection*
## What I'd do differently

- **I designed for too much, too early.** Early on, I designed for members holding several policies across insurers. That made the MVP too big and dragged out alignment. We cut back to a single policy as the foundation.

- **Agree on the smallest scope first.** Now I agree on the smallest workable scope with the PM before exploring edge cases.
