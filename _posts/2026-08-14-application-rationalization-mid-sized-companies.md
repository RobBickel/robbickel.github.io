---
title: "Application Rationalization for Mid-Sized Companies: Enterprise Discipline at the Right Scale"
date: 2026-08-14 09:00:00 -0500
description: "Application rationalization isn't only for large enterprises. A right-sized method for companies with dozens of systems: map them to capabilities, score value and health, decide each one's future, and sequence the work."
image: /assets/img/blog/application-rationalization-mid-sized-companies.png
---

Application rationalization sounds like something only large enterprises do, with architecture teams, governance boards, and multi-year roadmaps. The core idea is simpler than that, and it arguably matters more to mid-sized companies: decide deliberately which applications the business keeps, invest in the ones that matter, and stop paying, in money and attention, for the rest.

A company with 150 people and 60 applications doesn't need an enterprise program. It needs the same discipline, at a scale that fits a few working sessions and a quarterly review.

## Why mid-sized companies need it most

Large enterprises have portfolio managers whose job is to look at the whole estate. Small companies have few systems to begin with. Mid-sized companies sit in between: big enough to have accumulated [real sprawl](/blog/software-sprawl-signs-costs-fixes/) through departmental purchases, acquisitions, contractors, and now AI tools, but rarely staffed to manage it.

The result is a portfolio that grew through many individual decisions, each reasonable on its own, with nobody looking at the whole. Rationalization is the act of looking at the whole and deciding.

## Rationalize capabilities, not applications

The most common mistake is to rationalize application by application: is this tool good, is that one expensive? That misses the point. Applications exist to realize [business capabilities](/blog/own-the-capability-not-the-application/), and the useful questions are about the capability. Which capabilities matter most? How well is each one realized today? Where is one capability realized by four tools, and where is an important capability realized by nothing reliable?

That is why the method below starts with a capability map, the same anchor enterprise architecture teams use, kept to a few pages.

## A right-sized method

### Step 1: Inventory and map

List every application, integration, automation, and AI tool, with its purpose, owner, users, annual cost, and dependencies, then map each to the Level 2 capabilities it realizes. [How to Inventory Your Company's Software](/blog/how-to-inventory-company-software/) walks through it. In TOGAF terms this produces an Application Portfolio Catalog cross-referenced to the capability map.

### Step 2: Score the capability and the component

Score each capability on **importance** to the business: revenue, customers, compliance, daily operations. Score each component on **business fit**, how well it realizes its capability, and **technical health**: supported, secure, documented, owned.

Keep the scales simple. High, medium, and low is enough to make decisions, and more precision rarely changes them.

### Step 3: Classify each component

The TIME model, widely used in application portfolio management, turns those scores into four classifications:

| | Good technical health | Poor technical health |
|---|---|---|
| **High business fit** | **Invest:** keep and improve | **Migrate:** the capability needs a better realization |
| **Low business fit** | **Tolerate:** keep stable, contain, don't extend | **Eliminate:** retire it |

One table resolves most decisions quickly. Where the scores are contested, the capability's importance breaks the tie: a poorly fitting tool behind an unimportant capability can be tolerated, the same tool behind a critical one cannot.

### Step 4: Resolve the overlaps

Wherever several components realize the same capability, pick the one that will carry it and plan the others' retirement. "I prefer this tool" is not a reason. Fit, health, and cost are.

### Step 5: Sequence the work

Start with retirements of tools nobody will miss: quick wins that reduce cost and exposure immediately. Then consolidations, where the overlaps are resolved. Leave rebuilds and replacements for last, after the landscape around them has been simplified. In TOGAF terms this is Migration Planning (Phase F): a sequence of transition steps, each leaving every capability with a working realization.

[Lifecycle Decisions on a Capability Map](/blog/lifecycle-decisions-on-a-capability-map/) covers the classification and realization choices in more depth, including how AI changes the build-or-buy question.

## Common pitfalls

- **Rationalizing by preference.** Decisions made on taste rather than fit and health get reversed the next time someone new arrives.
- **Forgetting the data.** Every retirement needs a data export and a plan for where the records go, including what regulations require you to keep.
- **Ignoring integrations.** Removing a system can break something downstream. Map dependencies first.
- **Underestimating retirement.** Switching a system off is a change like any other. It needs testing, communication, and a rollback plan.
- **Doing it once.** Without a gate on new tools and a regular review, sprawl returns within a year or two.

## Make it a habit

The most valuable outcome isn't the one-time cleanup. It is a habit: a quarterly look at the capability map and heat map, a short check before any new tool or AI service is adopted, a named owner for everything that remains, and a lifecycle state for every component. That is how large enterprises keep their portfolios under control, and it scales down well.

## An illustrative example

A composite example shows the method at work in a company of about 150 people with around sixty applications.

The capability map has nine Level 1 and thirty-eight Level 2 capabilities, drafted with four leaders in an afternoon. Mapping the applications shows four capabilities with more than two overlapping realizations: project tracking, file sharing, customer feedback, and internal chat, the last after an acquisition. It also shows that Revenue Recognition and Field Scheduling, both rated critical, depend on components with poor technical health and no technical owner.

Classification then sorts the sixty applications into roughly four groups. About half are tolerated: adequate, low-change tools kept stable. A dozen are invested in, led by the two critical capabilities. Eight are migrated as the overlaps are resolved. And around ten are eliminated, most of them tools nobody had used in months.

The sequence follows the method. Month one retires the unused tools and cancels their subscriptions. Months two to four consolidate the overlapping capabilities, one at a time, with data exported and people told in advance. The investments in Revenue Recognition and Field Scheduling run alongside, because those capabilities are too important to wait. By the end of the year the portfolio is smaller, every remaining application has an owner and a lifecycle state, and the quarterly review keeps it that way.

None of this needed an architecture team. It needed a map, a few honest scores, and someone to carry the work out.

## The AI dimension

AI tools belong in the same exercise. Each AI assistant, agent, and automation goes on the map against the capability it supports, gets the same fit and health scores, and gets a TIME classification. Many will be tolerated or eliminated. The few that matter get an owner and are promoted into the portfolio properly. [AI sprawl](/blog/ai-sprawl-governing-ai-experiments/) covers the governance that keeps that manageable.

## Where we come in

A [software portfolio audit](/portfolio-audit/) does steps 1 to 3 in a fixed scope and produces a sequenced roadmap for 4 and 5, with every artifact written for handoff. [Building the Map](/blog/building-the-map-software-portfolio-audit/) describes how it works.

My team then carries the plan out. Change management runs the retirements, consolidations, and migrations as governed changes against the capability map, each under its own statement of work. After-build ownership keeps the components that remain monitored, patched, recoverable, and documented, with quarterly portfolio reviews built in so the portfolio stays rationalized. And break-fix is there when a system fails before its turn on the roadmap. For companies that want the whole function led for them, [portfolio governance](/portfolio-governance/) covers it.

If you'd like to see what rationalization would look like for your portfolio, [book a 20-minute call](/contact/#book).
