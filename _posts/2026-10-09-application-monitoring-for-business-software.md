---
title: "Service Levels for the Software Your Business Runs On: What to Monitor, and Who Answers"
date: 2026-10-09 09:00:00 -0500
description: "How to set service levels for business applications by capability, what to monitor to know you are meeting them, and why a named responder matters more than any dashboard."
image: /assets/img/blog/application-monitoring-for-business-software.png
---

Every company already has service levels for its software. Most just haven't written them down.

The unwritten version goes something like this: the ordering system should always work, the reporting tool can be slow on Mondays, and the nightly inventory sync matters only when it doesn't run. Everyone knows roughly what to expect until something fails, at which point it turns out nobody agreed what "working" meant, nobody was watching, and nobody was expected to answer.

Writing those expectations down, matching them to what each capability is worth, and putting a named person behind them is the difference between software the business can rely on and software it hopes will keep running. Monitoring is how you know whether the expectation is being met. It is a means, not the goal.

## Start with the capability, not the tool

On a [capability map](/blog/own-the-capability-not-the-application/), each Level 2 capability carries a rating for its importance to the business. That rating should set the service level for every component that realizes it. Revenue-bearing capabilities such as Quote to Order and Customer Onboarding get tight targets, fast response, and round-the-clock alerting. An internal reporting tool gets a next-business-day response, deliberately.

ITIL 4 calls this practice service level management: agreeing targets with the business, measuring against them, and reviewing the results. Site reliability engineering gives the measurement a useful vocabulary. A service level indicator is what you measure, such as the share of checkout requests that succeed. A service level objective is the target for it, such as 99.5 percent over a month. The point of both is the same: replace "it should always work" with a number someone agreed to.

A practical service level for each capability covers four things:

| Element | Example for a critical capability |
|---|---|
| What "working" means | Customers can log in, place an order, and receive a confirmation |
| Availability target | Measured monthly, set by the business owner |
| Response target | A named engineer acknowledges a critical alert within a set time, at any hour |
| Recovery target | Back to working within the capability's [recovery time objective](/blog/untested-backups-are-not-backups/) |

Lower-importance capabilities get the same four elements with looser numbers. The discipline is in making the difference a decision instead of an accident.

## What to monitor to know you are meeting it

Once the service level is defined, monitoring follows from it. Six signals cover most business applications, roughly in order of value:

**1. Availability.** An external service checks the pages and endpoints that matter every minute or so: login, checkout, the API, not just the home page. It checks from outside your network and confirms the response is correct, since an error page is still a response.

**2. Errors.** An application can be up and still failing: a form that errors on submit, an integration silently rejecting records. Error tracking captures exceptions and groups them, so new errors after a release, and errors in critical workflows, stand out.

**3. Scheduled work.** Nightly imports, invoice runs, data syncs, and backups fail quietly. Heartbeat monitoring has each job report in when it finishes, and alerts someone when the report doesn't arrive on time.

**4. Expirations.** Certificates and domain registrations cause sudden, total outages that are entirely preventable. Alert weeks in advance.

**5. Capacity.** Disk, memory, database connections, and API rate limits build up slowly and then fail abruptly. Alert at a threshold well below the limit.

**6. Dependencies.** If a capability depends on a payment processor, a shipping provider, or a partner API, watch those calls too, so a failure can be traced to you or to them in minutes.

ISO/IEC 27001 asks for the same in its controls on monitoring activities (Annex A 8.16): networks, systems, and applications watched for anomalous behavior, with action taken. For a customer reviewing your controls, the evidence is the service level, the monitoring behind it, and a record of how alerts were handled.

## Who answers matters more than what alerts

Monitoring only works if a real person receives the alert and knows what to do. This is where most setups fail, because the tooling is easy and the accountability is not.

- **Route alerts to a named person or rotation,** never a shared inbox nobody reads.
- **Tie urgency to the service level.** Critical capabilities wake someone up. Everything else waits for the morning, deliberately.
- **Link every alert to a runbook,** so the person who responds at 2 a.m. doesn't need the original developer. [Runbooks](/blog/runbooks-documentation-that-gets-used/) are what make response independent of one person's memory.
- **Review every significant incident,** check whether the service level was met, and fix the cause rather than the symptom.

## Avoid alert fatigue

Too many alerts are as bad as none, because people learn to ignore them. Start with a small set of checks tied directly to the service levels, tune thresholds until every alert is worth acting on, and remove any alert nobody acts on. If an alert fires and the right response is "do nothing," it shouldn't be an alert.

## Reporting to leadership

Leadership needs one view, not a dashboard: for each critical capability, was the service level met last month, what incidents affected it, and what is being done about the causes. That review fits naturally into the quarterly look at the capability map, and it is the clearest early signal that a component's [lifecycle state](/blog/lifecycle-decisions-on-a-capability-map/) needs to change. A system that keeps missing its target is telling you something about whether to invest in it, migrate it, or retire it.

In TOGAF terms, this is implementation governance and change management, Phases G and H, applied to the systems in production: the architecture's requirements, measured against what is actually running.

## Monitoring AI components

AI workflows fail differently from conventional software, and the six signals above miss some of it. An AI component can be available, error-free, and on time, and still be producing worse output than it did last month.

Three additions cover most of the gap:

- **Output quality.** Sample outputs on a schedule and check them against the standard the business expects, using simple evaluations or human review for important workflows. Watch for drift after model or prompt changes.
- **Cost.** Usage-based billing can rise sharply when a workflow loops, a prompt grows, or volume increases. Alert on spend per workflow, not just on the monthly bill.
- **Provider change.** Track the model version each workflow uses and the provider's retirement dates, so a forced change is planned rather than discovered.

The service level for an AI-supported capability should say what acceptable output looks like, not just whether the system responded. That is the part most companies leave out, and it is what tells you whether the capability is actually working.

## Where we come in

Service levels are only as good as the team that stands behind them. We provide after-build ownership of the applications behind your capabilities, with monitoring and a named engineer who responds, at a service level matched to each capability's importance, and a monthly record of how each target was met. We run change management so releases are checked against the service levels before they ship, which is where most incidents start. And when something critical fails and nobody on staff can fix it, our break-fix engagement stabilizes it, finds the real cause, and leaves it monitored.

If your most important system has no written service level and no named person behind it, [book a 20-minute call](/contact/#book). Monitoring with a named responder is also one of the items on the free [Software Estate Risk Scorecard](/assets/pdf/software-estate-risk-scorecard.pdf).
