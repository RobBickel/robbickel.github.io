---
title: "Key-Person Risk in Software: When One Person Holds a Capability"
date: 2026-07-03 09:00:00 -0500
description: "When one person is the only one who can change a critical system, a business capability depends on their availability. How to find key-person risk on a capability map, measure it, and move it back to the company."
image: /assets/img/blog/key-person-risk-in-software.png
---

Here is a question worth asking at the next leadership meeting: if one specific person left tomorrow, which of our systems would nobody be able to change?

If the answer includes anything that touches revenue, customers, or compliance, the business has key-person risk in its software. A business capability, something the company needs to be able to do, is being held by an individual rather than by the organization.

The risk is not that these people did anything wrong. Usually they did something valuable: they built the integration, wrote the macros, kept the portal running. The risk is that the knowledge, and often the access, lives with them rather than with the company. That is a governance gap, and like most governance gaps it is invisible until the day it isn't.

## Where it hides

Key-person risk rarely looks like a full-time developer with a title. The common versions are quieter:

- A contractor who built the customer portal and still holds the hosting login
- An operations manager whose spreadsheet macros drive inventory and purchasing
- An IT generalist who set up the integration between the CRM and the accounting system
- A founder or early employee who built the original internal tools and still fixes them on weekends
- A team member who built an AI-powered workflow on a personal account, which the support or sales team now depends on

The last one is the fastest-growing category. AI tools have made it easy for one capable person to build something the business relies on within a week, with no repository anyone else can see and no record of the prompts, models, or keys involved.

## Why it stays invisible

Key-person risk is hidden by the competence of the person who holds it. While they are around, questions get answered, things get fixed quickly, and everything runs. The dependency only surfaces when they resign, fall ill, change roles, or stop answering after a contract ends.

By then the company is recovering access through provider support processes, reverse-engineering code, and rediscovering business rules that were never written down. That can take weeks, and during those weeks the capability is fragile or down.

## Find it on the capability map

The way to see key-person risk is to stop looking at applications and look at [capabilities](/blog/own-the-capability-not-the-application/). Map every application, integration, automation, and AI tool to the Level 2 capabilities it realizes, then ask four questions of each capability:

1. **Who could safely change its components today?** One person is a flag. Nobody is a bigger one.
2. **Who holds the credentials?** Hosting, domain, repository, database, and third-party services. Are they in company accounts, or in someone's personal ones?
3. **Could a competent engineer operate it from the documentation alone?** Not perfect documentation, just enough to deploy a fix and restore from backup.
4. **What would a day without it cost?** This sets how urgently the risk needs addressing.

Score the answers and put them on the heat map alongside importance and performance. The capabilities that are both important and held by one person stand out immediately, and they are usually a short enough list to act on within a quarter. A [software portfolio audit](/portfolio-audit/) produces exactly this view.

When ownership has already been lost entirely, the person gone and nobody accountable, the capability is [unowned](/blog/the-unowned-capability-orphaned-software/). Key-person risk is the stage before that: ownership is real, but it is personal.

## Move it back to the company

Reducing key-person risk is mostly about making ownership organizational rather than personal. In ArchiMate terms, the capability should be assigned to a role the organization fills, not to an individual who happens to fill it.

**Put access in company custody.** Every account is registered to the company, credentials sit in a shared vault, and at least two people can reach them. [Credential custody](/blog/secrets-in-code-how-api-keys-leak/) covers how.

**Capture the operating knowledge.** A one-page overview per system, plus [runbooks](/blog/runbooks-documentation-that-gets-used/) for the tasks that matter: deploy a change, restart it, restore it, rotate a key. The test is whether someone who has never seen the system can carry them out.

**Create a second pair of hands.** Another employee or an outside team should be able to operate and change each critical component, and should actually do so occasionally. Knowledge that is never exercised decays.

**Make ownership explicit.** Name a business owner and a technical owner for each capability, formally, so that responsibility doesn't rest on whoever was last helpful.

**Plan transitions before they happen.** When someone who holds knowledge announces they are leaving, run a structured [handover](/blog/software-handover-checklist-departing-contractor/) while they are still available.

## Hold every partner to the same standard

This applies to outside partners too. A company that replaces dependence on one employee with dependence on one contractor, or on one person inside an agency, hasn't reduced its risk. The test for any partner is the same four questions: are credentials in the company's accounts, is knowledge written down where the company controls it, can more than one person act, and is ownership defined by role rather than by name?

## The AI dimension

The NIST AI Risk Management Framework puts accountability at the center of its Govern function: an organization should know which AI systems it runs and who is responsible for them. For a mid-sized company the practical version is simple. When an AI tool or automation becomes something people depend on, it goes on the capability map, gets a technical owner who is not just its builder, and gets the same custody and documentation as any other component. [AI sprawl](/blog/ai-sprawl-governing-ai-experiments/) covers the broader pattern.

## An illustrative example

Consider a distribution company of about two hundred people. This is a composite, not a client, but the pattern is common.

Its Order Fulfilment capability is realized by three components: a customer portal built by a contractor five years ago, an integration that pushes orders into the accounting system, and a set of spreadsheet macros the operations manager wrote to allocate stock across two warehouses. Everything works, and everyone is busy, so nobody has looked at who holds what.

Run the four questions and the picture changes. Only the contractor can deploy the portal, and the hosting account is in their name. The integration was set up by an IT generalist who left last year, and nobody knows where its credentials live. The macros exist on one laptop, and only the operations manager understands the allocation rules inside them. Order Fulfilment is the company's most important capability, and it is held by three individuals, one of whom has already gone.

The remediation is not a rebuild. Hosting and repository ownership move to company accounts. The integration's credentials are found, rotated, and put in the vault. The macros move to a shared location under version control, and the allocation rules are written down as a one-page runbook. A second engineer learns to deploy the portal and does so once a month. Within a quarter the capability is held by the company, and the decision about whether to modernize any of it can be made calmly rather than in a crisis.

## Where we come in

Removing key-person risk is a core part of how my team takes on ownership of a company's software. After-build ownership moves access into your company's custody, writes down how each system runs, and puts a team, not a single person, behind every capability, so that no individual is a point of failure, including anyone on our team. Change management keeps it that way, so new components arrive documented and owned. And when the person who understood a critical system has already gone and it has failed, our break-fix engagement stabilizes it, recovers access, and leaves it documented.

If one person is holding something your business can't do without, [book a 20-minute call](/contact/#book), or try the free [Software Estate Risk Scorecard](/assets/pdf/software-estate-risk-scorecard.pdf) for a quick read on your exposure.
