---
title: "Keeping Business Applications Current: Patching as a Lifecycle Decision"
date: 2026-09-11 09:00:00 -0500
description: "An application that falls behind on its frameworks and runtimes gets more expensive to change every month until it forces a rewrite. How to keep applications current as planned lifecycle work."
image: /assets/img/blog/dependency-updates-patching-applications.png
---

Most companies have their laptops and servers on a patching schedule. An IT provider rolls out updates, tracks compliance, and raises an alert when a machine falls behind.

Ask the same question about the custom applications the business runs on, such as the customer portal, the order integration, or the internal scheduling tool, and the honest answer is often "when it was built." The frameworks, libraries, and runtimes inside those applications have been moving on ever since. The application has not.

The security risk is real, but it is not the main cost. An application that drifts behind its own platform gets harder and more expensive to change every month, until a routine request turns into an upgrade project and an upgrade project turns into a rewrite nobody planned. Keeping applications current is how a company keeps the option to change its software cheaply. That makes it a lifecycle decision, and one leadership should be making deliberately.

## What "current" means for an application

A modern application is assembled mostly from components its developer didn't write: a web framework, a language runtime, database drivers, authentication and payment libraries, PDF and date utilities. Each has its own release cycle and its own support window.

Three kinds of change arrive from that supply chain:

- **Security fixes** to known vulnerabilities, which become public the day they are released, and from then on anyone can look for applications still running the old version.
- **Support deadlines.** Runtimes and frameworks publish end-of-support dates, after which no more fixes arrive at all.
- **Ecosystem drift.** Third-party APIs retire old versions, browsers change behavior, and hosting platforms drop older runtimes.

OWASP lists "Vulnerable and Outdated Components" in its Top 10 web application risks, and ISO/IEC 27001 expects technical vulnerabilities to be identified, evaluated, and acted on (Annex A 8.8). NIST's guide to enterprise patch management, SP 800-40 Revision 4, goes further and reframes patching as preventive maintenance, an ongoing cost of owning technology rather than an emergency response. That framing is the right one for business applications.

## Why applications fall behind

IT providers usually stop at the operating system. The original developer has moved on. Updating a library feels risky when there are no automated tests to show whether anything broke. And outdated components cause no symptoms until the day they do.

The cost compounds. Skip a few years of updates and the application is several major versions behind, the upgrade path runs through every breaking change in between, and the people who understood the original code are gone. At that point the company is no longer choosing when to invest in the system. The platform is choosing for it.

## Treat it as lifecycle work, sized to the capability

On a [capability map](/blog/own-the-capability-not-the-application/), every component carries a lifecycle state, and keeping current looks different in each:

| Lifecycle state | What keeping current means |
|---|---|
| **Invest** | Regular, small updates on a schedule; framework and runtime upgrades planned well ahead of end of support |
| **Tolerate (contained)** | Security fixes and minimum support only; no new features; a watch on end-of-support dates that would force a decision |
| **Migrate** | Security fixes until the replacement is live; no major upgrades that the migration will make redundant |
| **Eliminate** | Protect until retirement, then retire on the date set |

The state comes from the [lifecycle decision](/blog/lifecycle-decisions-on-a-capability-map/), which comes from the capability's importance and how well it is realized today. That is what stops two common mistakes: spending heavily to modernize a system the business is about to retire, and leaving a revenue-bearing system to drift because nobody decided it mattered.

## A sustainable routine

Once the state is set, the routine is plain engineering:

**Know what each application runs.** Generate a dependency list with versions for every application. Most languages have built-in tools for this, and code hosting platforms can produce it automatically.

**Turn on vulnerability alerts.** Automated tools compare dependencies against public vulnerability databases and raise what needs attention, turning an invisible problem into a visible list.

**Prioritize by real exposure.** Not every alert is urgent. Put first the vulnerabilities known to be exploited in the wild, which the US Cybersecurity and Infrastructure Security Agency tracks in its Known Exploited Vulnerabilities catalog. Then components that handle authentication, payments, or user input. Then anything approaching end of support.

**Update a little, often.** Monthly or quarterly updates are far safer than large upgrades every few years. Each change is small enough to test and easy to roll back.

**Add the safety nets.** A few automated tests around the workflows the business depends on, and a staging environment to try updates first, turn patching from a gamble into routine.

**Track support windows.** Keep end-of-support dates for every runtime and framework alongside the capability map, and schedule upgrades a quarter or two ahead of them.

**Record what was done.** A short log of what was updated, when, and why answers the patching questions customers and insurers ask, and keeps decisions visible to leadership.

In TOGAF terms, this is the work of Architecture Change Management, Phase H: changes to the systems in production assessed against the architecture and carried out deliberately, rather than whenever something breaks.

## The signal leadership should watch

Leadership doesn't need to read dependency reports. It needs one view per capability: are its components on supported versions, how far behind are they, and is any end-of-support date inside the next year? A component that is both important and approaching the end of support is a decision that needs making now, while it is still cheap.

That view is part of what a [software portfolio audit](/portfolio-audit/) produces for every system, and it keeps the conversation about modernization tied to the business instead of the technology.

## The AI dimension

AI changes this work in two ways.

First, AI coding tools write a growing share of new code, and they pull in dependencies freely. An application assembled quickly with AI assistance can arrive with more third-party components than a hand-built one, some chosen for convenience rather than support or security. The same discipline applies, from day one: a dependency list, vulnerability alerts, and someone accountable for keeping it current. [Production readiness](/production-ready/) covers what AI-built products usually skip.

Second, AI models are themselves dependencies with support windows. Providers publish retirement dates for model versions, and a workflow that calls a retired model either breaks or is moved to a newer model whose behavior may differ. Track model versions alongside runtimes and frameworks, test workflows against new models before the old ones are retired, and treat a model change as a change to the application, assessed and recorded like any other.

## Where we come in

Keeping applications current is steady work that rewards ownership and punishes neglect, which is why it sits at the center of what my team does.

We provide after-build ownership of the applications behind your capabilities, with dependencies and runtimes kept current on a schedule matched to each component's lifecycle state, vulnerability alerts watched and acted on, and support dates tracked well ahead of time. We run change management so every update is tested, released, and recorded, and so larger framework upgrades are planned as governed changes rather than emergencies. And when an outdated application has already broken, or a forced upgrade has gone wrong, our break-fix engagement stabilizes it and leaves it on a supportable footing.

If you don't know how far behind the applications your business runs on have fallen, [book a 20-minute call](/contact/#book).
