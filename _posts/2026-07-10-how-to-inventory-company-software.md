---
title: "How to Inventory Your Company's Software: From a List to a Capability Map"
date: 2026-07-10 09:00:00 -0500
description: "A step-by-step guide to building a software inventory that leadership can decide from: where to look, what to record, how to map it to business capabilities, and how to keep it true."
image: /assets/img/blog/how-to-inventory-company-software.png
---

You can't decide what to keep, secure, consolidate, or retire if you can't see what you run. A software inventory is the starting point for every portfolio decision, and for most mid-sized companies it is simpler to build than they expect.

The difference between an inventory that gets used and one that gets filed is what it is organized around. A list of applications answers "what do we have?" An inventory mapped to business capabilities answers the questions leadership actually asks: what does the business depend on, where are we exposed, and where are we paying twice for the same thing?

This is the method I use, sized for a company of a few hundred people.

## Step 1: Follow the money

The fastest way to find software is to follow the spending. Pull the last twelve months of:

- Corporate card statements
- Accounts payable and the vendor list
- Cloud provider invoices (AWS, Azure, Google Cloud, hosting companies)
- Domain registrar and DNS renewals
- AI service subscriptions and usage bills, including the ones on individual cards

Every recurring software charge goes on the list. Almost every company finds tools nobody remembers buying, and AI services are now the most common surprise.

## Step 2: Ask the people who use it

Spending won't reveal free tools, internal scripts, or systems paid for years ago. So ask each department head one question:

> "What software would stop you from doing your job if it went down tomorrow?"

That question surfaces the systems that matter, including the spreadsheet with macros that runs half of operations and the automation someone built last spring that now sends every invoice.

## Step 3: Look at the technical footprint

Where you have access, check:

- Code repositories (GitHub, GitLab, Bitbucket), and which accounts own them
- Scheduled jobs and automation platforms (Zapier, Make, Power Automate, cron jobs, scheduled scripts)
- Integrations configured inside the major platforms: CRM, ERP, accounting, support
- Servers and cloud accounts, including the ones nobody logs into anymore
- AI tools, agents, and API keys connected to company systems or data

## Step 4: Record the fields decisions need

A spreadsheet is fine. What matters is capturing the fields that later decisions depend on:

| Field | Why it matters |
|---|---|
| Name and purpose | What it actually does, not what it was bought for |
| Capability it supports | The business ability it realizes (see Step 5) |
| Business owner | Who decides what happens to it |
| Technical owner | Who maintains it, or "nobody" |
| Users | Who would notice if it disappeared |
| Annual cost | Licenses, hosting, and an estimate of staff time |
| Dependencies | What it connects to, upstream and downstream |
| Access | Where credentials live, and whether they are in company accounts |
| Data | What data it holds or sends elsewhere, including to AI services |
| Criticality | Impact if it fails: high, medium, or low |
| Support status | Whether its platform is still supported, and until when |

ISO/IEC 27001 expects an inventory like this (Annex A 5.9, with owners assigned to each asset), so it doubles as the foundation for [security questionnaires](/blog/answering-security-questionnaires-software-you-didnt-build/).

## Step 5: Map it to capabilities

This is the step that turns a list into a decision tool. Draft a [business capability map](/blog/own-the-capability-not-the-application/): eight to twelve Level 1 capabilities that describe the whole business, such as Sell, Deliver, Serve, Finance, People, and Comply, and thirty to sixty Level 2 capabilities beneath them, in business language. A few leaders can draft it in a working session.

Then map every item in the inventory to the Level 2 capabilities it realizes. In TOGAF terms you are producing an Application Portfolio Catalog and its cross-reference to the capability map, the same artifacts an enterprise architecture team would produce, at a scale that fits on a few pages.

The cross-reference shows three things a flat list never will:

- **Overlap.** Several tools realizing the same capability, each paid for and maintained separately.
- **Gaps.** Capabilities realized by nothing reliable, often a spreadsheet and one person's memory.
- **Concentration.** Components that carry a disproportionate share of the business and deserve the most care.

## Step 6: Turn the map into decisions

Rate each Level 2 capability on two dimensions: its importance to the business, and how well its current realization performs. That heat map points leadership at the capabilities where the gap is largest.

Then give every component a lifecycle state, using the TIME model widely used in application portfolio management:

- **Tolerate:** it works and isn't strategic, so keep it stable and contained
- **Invest:** it is important and worth improving
- **Migrate:** the capability is important but this component isn't the right realization
- **Eliminate:** nobody will miss it, so export the data and retire it

Anything high-criticality with no technical owner goes to the top of the list. [Lifecycle Decisions on a Capability Map](/blog/lifecycle-decisions-on-a-capability-map/) covers how to make those calls well, and [application rationalization](/blog/application-rationalization-mid-sized-companies/) covers sequencing the work.

## Keep it true

An inventory decays quickly unless something keeps it current. Three habits are enough:

- **A gate on new tools.** Nothing goes into use, AI services included, without being added to the inventory with an owner.
- **A quarterly review.** Leadership looks at the map, the heat map, and what has changed.
- **Offboarding hooks.** When someone leaves, their tools and accounts are checked against the inventory.

## An illustrative example

Here is what the method tends to produce for a company of around 150 people. The numbers are illustrative, not from a specific client.

Following the money turns up around sixty paid tools, a dozen of which nobody can immediately explain, and several AI subscriptions on individual cards. Asking department heads adds a handful of internal tools, spreadsheets, and automations that cost nothing and that the business can't run without. The technical footprint adds repositories in former employees' personal accounts and a cloud account still paying for servers from a finished project.

Mapping all of it to roughly forty Level 2 capabilities is where the insight comes. Customer Onboarding turns out to be realized by a CRM, a forms tool, two automations, an e-signature service, and a spreadsheet, each owned by a different team. Revenue Recognition, which the finance lead rates as critical, depends on one integration with no technical owner. Meanwhile three capabilities are realized by tools with overlapping licenses, and one has no reliable realization at all: it is done by hand, by memory.

The heat map then makes the first decisions obvious. The unowned integration behind Revenue Recognition gets an owner this month. Customer Onboarding becomes the first consolidation. The unexplained subscriptions are cancelled after checking nobody needs them. None of these decisions required new software, only a view of what was already there.

## Where we come in

A [software portfolio audit](/portfolio-audit/) is the fixed-scope way to do all of this at once: discovery across spending, people, and technical footprint, a capability map validated with your leaders, the application portfolio and its cross-reference, an AI register, a heat map, and a sequenced roadmap. [Building the Map](/blog/building-the-map-software-portfolio-audit/) describes how it works in practice.

After the audit, my team can carry the decisions out. Change management runs the consolidations, migrations, and retirements as governed changes against the map. After-build ownership keeps the components that remain monitored, patched, recoverable, and documented, and keeps the inventory current as part of the work. And break-fix is there when an important system fails before its turn on the roadmap.

If you'd like help building yours, [book a 20-minute call](/contact/#book).
