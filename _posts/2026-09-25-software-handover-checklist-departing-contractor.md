---
title: "Taking Over Software From a Departing Contractor: A Handover Checklist"
date: 2026-09-25 09:00:00 -0500
description: "When a developer, contractor, or agency steps away, ownership of a business capability changes hands. A practical checklist for transferring access, code, infrastructure, data, and knowledge so nothing is lost."
image: /assets/img/blog/software-handover-checklist-departing-contractor.png
---

The best time to plan a software handover is before anyone leaves. The second-best time is the moment you learn they are leaving. Either way, a structured handover saves weeks of reverse-engineering and protects the business from discovering, during an outage, what it never received.

A handover is more than a technical transfer. When the person or firm that built and maintains a system steps away, ownership of a [business capability](/blog/own-the-capability-not-the-application/) changes hands. If it isn't transferred deliberately, it isn't transferred at all, and the capability becomes [unowned](/blog/the-unowned-capability-orphaned-software/) the day the contract ends.

Use this checklist whenever a developer, contractor, or agency that built or maintains your software is stepping away.

## Before you start: confirm what you are taking over

Map the systems involved to the capabilities they realize: which business abilities depend on this person's work, how important each one is, and what other systems connect to them. That tells you where to spend the handover time. The integration behind Quote to Order deserves a full walkthrough. An internal report generator may need only an overview.

Check your contract as well. You need the right to use, modify, and hand the code to someone else, and the contract should say who owns the work product. If it is unclear, resolve it before the relationship ends, while goodwill is highest.

## 1. Accounts and access

Every account should end up owned by the company, not the individual.

- [ ] Domain registrar
- [ ] DNS provider
- [ ] Hosting and cloud accounts
- [ ] Code repository (an organization the company owns, not a personal account)
- [ ] Database and storage
- [ ] Third-party services: email delivery, payments, maps, analytics, authentication
- [ ] AI services and their API keys
- [ ] App store accounts, if applicable
- [ ] Monitoring, error tracking, and logging tools

For each, transfer ownership to a company account, store credentials in the company's vault, and confirm at least two people can log in. [Credential custody](/blog/secrets-in-code-how-api-keys-leak/) covers the wider practice.

## 2. Code

- [ ] All source code is in a company-owned repository
- [ ] The repository matches what is actually running in production, with no "latest version on my laptop"
- [ ] Private libraries, forks, and build scripts are included
- [ ] Secrets have been removed from the code and its history, or are scheduled for rotation

## 3. Infrastructure and deployment

- [ ] A list of every server, service, and environment (production, staging, and so on)
- [ ] How code is deployed, step by step, and how to roll back
- [ ] Scheduled jobs, what each does, and what depends on it
- [ ] Environment variables and configuration, stored securely
- [ ] Certificates and their renewal process

## 4. Data and recovery

- [ ] Where every data store lives and what it holds
- [ ] How backups are taken, where they are stored, and how to restore them
- [ ] A test restore performed and timed before the handover is complete

The test restore is the single most valuable item on this list. It proves the backups exist, that someone other than the departing person can use them, and how long [recovery](/blog/untested-backups-are-not-backups/) actually takes.

## 5. Knowledge

Ask the departing person to write, or record a walkthrough of:

- [ ] A one-page system overview
- [ ] How to deploy a change
- [ ] Known issues and workarounds
- [ ] Anything fragile, or "don't touch this"
- [ ] Business rules that live only in the code
- [ ] Upcoming renewals, expirations, and end-of-support dates they know about

A recorded screen-share walkthrough is often the most efficient way to capture this. Turn the most important parts into [runbooks](/blog/runbooks-documentation-that-gets-used/) afterwards, and have someone else follow them while the departing person is still reachable to answer questions.

## 6. After they are gone

- [ ] Rotate every password and API key they could reach
- [ ] Remove their access from every system
- [ ] Verify everything still works after rotation
- [ ] Point alerts, invoices, and renewal notices to company addresses
- [ ] Name the new technical owner for each capability, formally

## If it's already too late

If the person is already gone and the handover didn't happen, don't panic, but do act in order. Recover access first: domain, hosting, and code repository, since those are the hardest to replace and losing any of them can take the business offline. Most providers have an ownership recovery process when you can prove the account belongs to the company. Then work through the rest of the list as far as you can.

Most systems can be recovered and documented. It takes focused effort, and it goes faster with someone who has done it before.

## Make the next handover easier

The reason handovers are hard is that ownership was personal. The lasting fix is to make it organizational: access in company custody from day one, knowledge written down as the work happens, and more than one person able to operate every critical system. Then the next departure is a routine change rather than a crisis. [Key-person risk](/blog/key-person-risk-in-software/) covers how to get there.

## Handing over from an agency

When the departing party is an agency rather than an individual, the checklist is the same but a few things need more attention.

**Accounts may be the agency's.** Agencies often host clients on their own cloud accounts, repositories, and monitoring tools. Each needs a planned migration into your accounts, not just a password change, and some can only move during a maintenance window.

**Knowledge is spread across people.** Several people may have worked on the system over the years, some of whom have since left the agency. Ask for the people who know the system best, by name, for the knowledge sessions.

**The contract matters more.** Check the intellectual property and exit clauses, any retained rights to shared libraries the agency reuses across clients, and whether a transition period with support is included. If not, negotiate one: a few weeks of overlap is worth far more than it costs.

**Agree a timeline.** A realistic sequence for a single important system is access and code in the first week, infrastructure and deployment in the second, and knowledge capture and the test restore in the third, with a short period afterwards when questions can still be asked.

## Where we come in

Taking over systems from departing developers and agencies is a core part of what my team does. We run the handover with the departing party where possible, recover access where it isn't, rotate what is exposed, and test a restore before we call it done. From there, after-build ownership keeps the system monitored, patched, recoverable, and documented under your company's accounts, with change management for everything that follows. And if the system has already failed and nobody can reach the person who built it, our break-fix engagement stabilizes it first.

If you are facing a handover right now, [book a 20-minute call](/contact/#book), or [get in touch](/contact/).
