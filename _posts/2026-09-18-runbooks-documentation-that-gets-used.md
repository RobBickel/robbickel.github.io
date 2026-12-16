---
title: "Runbooks: Turning What One Person Knows Into What the Company Owns"
date: 2026-09-18 09:00:00 -0500
description: "Most system documentation is never read. Runbooks are short, tested instructions for operating a system, and they are how operating knowledge moves from individuals to the company. Which to write first, and how to keep them true."
image: /assets/img/blog/runbooks-documentation-that-gets-used.png
---

Most companies that set out to "document their systems" end up with one of two results: nothing, or a long, ambitious document that was out of date the week after it was finished.

Both fail for the same reason. They try to describe how a system works, which is hard to write, rarely read, and impossible to keep current. What the business actually needs is narrower and far more valuable: the ability for someone other than the person who built a system to operate it, recover it, and change it safely.

That is what runbooks provide. A runbook is a short, step-by-step guide for a specific operational task. It isn't an explanation of the system. It is instructions for doing something with it. A good set of runbooks is the point at which operating knowledge stops belonging to one person and starts belonging to the company.

## Why runbooks work when other documentation doesn't

- **They are written for a moment of need.** Someone has to restart a service, restore a backup, or rotate a key, so they open the runbook.
- **They are short.** One task, one page.
- **They are testable.** Either following the steps works, or it doesn't.
- **They decay visibly.** When a step is wrong, the person following it notices, and can fix it.

ISO/IEC 27001 expects documented operating procedures to be available to the people who need them (Annex A 5.37), and ITIL 4 treats knowledge management as a practice in its own right. Runbooks are the form of both that actually gets used.

## Which runbooks to write first

Write them for capabilities, in order of importance. On a [capability map](/blog/own-the-capability-not-the-application/), start with the Level 2 capabilities the business depends on most, then cover every component that realizes them. For each critical component, these seven cover most of what matters, roughly in this order:

1. **System overview (one page).** What it does, which capability it realizes, who uses it, where it is hosted, what it connects to, and who owns it.
2. **Access.** Where credentials live and how an authorized person gets in. Never the credentials themselves.
3. **Deploying a change.** How code gets from the repository to production, and how to roll back.
4. **Restarting or recovering.** What to do when it is down.
5. **Restoring from backup.** Where backups are and the step-by-step restore, with the time it took last time. This is the runbook that proves [recovery](/blog/untested-backups-are-not-backups/).
6. **Rotating credentials.** How to replace a password or API key without breaking anything.
7. **Known issues.** The three or four problems that recur, and how to fix them.

That set removes most [key-person risk](/blog/key-person-risk-in-software/) from a system. Lower-importance components can make do with the overview and the access runbook, deliberately.

## How to write a good one

- **Title it as a task.** "Restore the customer database from backup," not "Database information."
- **State the prerequisites.** Access needed, tools required, and how long it takes.
- **Number the steps.** One action per step.
- **Be exact.** Name the file and the setting, the command and the flag, the screen and the button. "Update the config" is not a step.
- **Say how to verify success.** "The dashboard loads and shows today's orders."
- **Say what to do if it fails,** including who to escalate to.
- **Date it,** with when it was last tested and by whom.

## Tie them to the alerts

The moment a runbook is most valuable is when an alert fires at an inconvenient hour. Every alert in your [monitoring](/blog/application-monitoring-for-business-software/) should link to the runbook for the response, so the person on call never needs the original developer. If an alert has no runbook, either write one or ask whether the alert should exist.

## Where to keep them

Close to the work, and reachable when the system isn't. A folder in the code repository, a shared wiki, or the documentation tool the team already uses are all fine, as long as two things are true: it is where someone will look during an incident, and it doesn't depend on the system being up. A restore runbook stored on the server that just failed is not a runbook.

Runbooks belong to the company. Keep them in company-owned accounts and repositories, never in a contractor's or an agency's own tools.

## AI tools need runbooks too

An AI workflow the business depends on has the same needs as any other component, plus a few of its own: which model and version it calls, where its prompts and configuration live, how to tell when its output has degraded, and what to do when the provider retires the model. Those are usually written down nowhere, which is why AI tools become [unowned so quickly](/blog/ai-sprawl-governing-ai-experiments/).

## The test that matters

> Could a competent engineer who has never seen this system complete the task using only the runbook?

Test it the only way that counts: have someone other than the author follow it, for real, in a safe environment. If it works, that knowledge now belongs to your company. If it doesn't, fix it and try again. A runbook that has never been followed by someone else is a draft.

## What a good runbook looks like

A short example makes the format concrete. Here is the outline of a restore runbook for a fictional order database.

> **Restore the order database from backup**
>
> **Prerequisites.** Vault access to the "orders-db" entry. Cloud console access with the database restore role. About 45 minutes. Tell the operations lead before starting.
>
> 1. In the cloud console, open the backup vault for the order database.
> 2. Choose the most recent backup before the incident, and note its timestamp.
> 3. Restore it to a new database instance named with today's date.
> 4. Point the staging copy of the application at the new instance, using the connection setting named in the vault entry.
> 5. Log in to staging and confirm that yesterday's orders appear and the order count matches the backup report.
> 6. Switch production to the new instance during the maintenance window, then repeat the check in production.
>
> **If it fails.** Leave production on the old instance and escalate to the technical owner named in the system overview.
>
> **Last tested:** the date, who followed it, and how long it took.

Every element earns its place: a task title, what you need before starting, numbered single actions, a check that proves success, what to do if it doesn't work, and evidence that someone has actually followed it.

## Where we come in

Keeping runbooks current, not ceremonial, is part of how my team owns software. When we take on after-build ownership, we write the runbooks for every critical component, test them by following them, link them to the alerts, and keep them in your company's repositories, so the knowledge stays yours even if you change partners. Change management updates them whenever a change alters how a system is deployed, recovered, or operated. And when a system has failed and nobody can find any documentation at all, our break-fix engagement stabilizes it and leaves the runbooks behind.

For the broader process of regaining control over unowned systems, see [The Unowned Capability](/blog/the-unowned-capability-orphaned-software/) and the free [Orphaned Software Playbook](/assets/pdf/orphaned-software-playbook.pdf). If you'd like help getting your most important systems documented, [book a 20-minute call](/contact/#book).
