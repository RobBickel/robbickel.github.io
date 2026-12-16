---
title: "Recovery You Can Stand Behind: Backups as a Business Continuity Decision"
date: 2026-08-21 09:00:00 -0500
description: "How long the business can be without a system, and how much data it can lose, are leadership decisions. How to set them per capability, and how to prove recovery meets them."
image: /assets/img/blog/untested-backups-are-not-backups.png
---

A customer's due diligence team, a cyber insurer, or a board member eventually asks the same question in different words: if this system failed tonight, how long would the business be without it, and what would be lost?

Most mid-sized companies can answer for their laptops and email. Few can answer for the custom applications, integrations, and data stores the business actually runs on. They have backups. What they don't have is a decision about what recovery needs to look like for each system, and evidence that it does.

That makes recovery a business continuity question, not a storage question. The useful starting point is not the backup tool. It is the capability.

## Recovery is decided per capability

ISO 22301, the international standard for business continuity management, frames recovery around three figures, and they are worth using even if you never certify against it:

- **Recovery time objective (RTO):** the target time within which a product, service, or activity has to be running again after a disruption.
- **Recovery point objective (RPO):** the point the data has to be restored to, which sets how much the business can afford to lose.
- **Maximum tolerable period of disruption:** the time after which not resuming would cause unacceptable harm to the business. Every RTO has to sit inside it.

These are leadership decisions. An engineer can tell you what a four-hour recovery costs to build. Only the business can say whether Quote to Order can be down for four hours in the last week of the quarter.

On a [capability map](/blog/own-the-capability-not-the-application/), the decision belongs to the Level 2 capability, not to the server. Revenue Recognition, Customer Onboarding, and Field Scheduling each get an RTO and RPO set by their business owner. Every component that realizes the capability then inherits them: the application, its database, the integration that feeds it, and the file store behind it. A capability can only recover as fast as its slowest component, which is why mapping components to capabilities matters before any backup is configured.

Most companies find that only a handful of capabilities need tight objectives. The rest can tolerate a day or more. Setting that difference deliberately is what keeps recovery affordable.

## What a recoverable system actually needs

Once the objectives are set, the engineering follows from them. A system can meet its objectives only if all of these are true:

- **Everything needed to rebuild is captured.** Not just the database: uploaded files, configuration, environment settings, secrets held in a vault, and the code and deployment steps to bring the application back. A database copy with no way to redeploy the application around it does not meet any RTO.
- **Copies are separated from the original.** At least one copy lives outside the system's primary account or provider, so a compromised account, a deleted subscription, or a provider failure doesn't take the backups with it. Ransomware has made this the most important property of all.
- **Backups are watched.** A backup job reports success and failure to a named person. Silence is not treated as success. Jobs that stopped months ago are the most common way companies discover, during an outage, that they had nothing.
- **Access survives people.** The accounts that hold backups are owned by the company, with credentials in custody, and at least two people can reach them. Backups stored in an account tied to a former contractor are, in practice, not backups.
- **Restores are rehearsed.** A copy is restored into a separate environment on a schedule, the application is run against it, and the time it took is recorded.

ISO/IEC 27001 makes the same point in its controls: Annex A 8.13 calls for backup copies to be maintained and regularly tested in line with an agreed backup policy, and 5.30 asks that ICT readiness for business continuity be planned and tested against continuity objectives. The NIST Cybersecurity Framework 2.0 gives Recover its own function. Whatever framework your customers reference, the common thread is evidence.

## Evidence is the deliverable

The output of a recovery program is not a backup. It is a short record you can show anyone who asks:

| For each critical capability | Evidence |
|---|---|
| Recovery objectives | RTO and RPO, set by the business owner, with the date agreed |
| Components covered | Every application, database, file store, and integration that realizes the capability |
| Last test restore | Date, what was restored, where, and how long it took |
| Result against objectives | Met, or not met with a remediation date |
| Runbook | Step-by-step restore instructions, stored where you can reach them during an outage |

That table turns a vague "yes, we have backups" into an answer a customer or insurer can rely on. It is also the fastest way to find out where the business is exposed: any capability whose last test restore took longer than its RTO is a decision waiting to be made, either to invest in faster recovery or to accept the risk explicitly.

A useful rule is that a restore which has never been timed does not count toward the objective. Until it has been rehearsed, recovery time is an estimate.

## Rehearsal, sized to importance

Testing every system monthly is expensive and unnecessary. A proportionate cadence works better:

- **Capabilities with tight objectives:** a full restore and application test at least twice a year, and after any significant change to the system's architecture or hosting.
- **Everything else:** a restore test once a year, or when the system changes hands.
- **Any capability after an incident:** a post-incident review that checks whether recovery met the objective, and updates the runbook if it didn't.

Each rehearsal should be run by someone other than the person who set up the backups. That is the only way to know the runbook works without one person's memory filling the gaps, and it is the same test that matters for [runbooks generally](/blog/runbooks-documentation-that-gets-used/).

## Where this sits in the architecture

In TOGAF terms, recovery objectives are requirements on the architecture, traced to the business stakeholders who set them, and recovery capability is part of the baseline you measure against. A [software portfolio audit](/portfolio-audit/) records them on the heat map alongside importance and performance, so the capabilities with the largest gap between what the business needs and what recovery can actually deliver stand out.

From there it becomes ordinary [lifecycle work](/blog/lifecycle-decisions-on-a-capability-map/): some components need better recovery, some need to move to a platform that provides it, and some are being tolerated until they are retired and should be given just enough protection to get there.

## SaaS and AI components need recovery plans too

Many capabilities now depend partly on software-as-a-service platforms and AI services, and those are easy to leave out of recovery planning on the assumption that the vendor handles it.

Vendors protect their platforms. Most do not promise to restore your data to a point you choose after an employee deletes records, an integration corrupts them, or an account is compromised. The service terms usually describe a shared responsibility, and the customer's share is larger than most companies assume. For each SaaS platform behind a critical capability, check what the vendor will and won't restore, and decide whether you need your own exports or a third-party backup.

AI components bring their own recovery questions. If a workflow depends on prompts, configuration, fine-tuned models, or a vector store of company documents, those need to be captured and restorable like any other part of the system. And because providers retire models on their own schedule, recovery planning should include what happens when the model a workflow depends on is no longer available.

## Where we come in

Recovery is one of the clearest places where ownership shows. It needs someone who sets up the backups correctly, watches them every day, rehearses restores on schedule, keeps the runbooks current, and holds the access in your company's name.

We provide after-build ownership of the applications behind your capabilities, with tested recovery at a service level matched to each capability's importance, and the evidence table above kept current. We run change management so a change to hosting or architecture is checked against the recovery objectives before it ships. And when a critical system has already failed and the people who built it are gone, our break-fix engagement stabilizes it, restores what can be restored, and leaves recovery documented.

If you can't say with confidence how long your most important system would take to recover, [book a 20-minute call](/contact/#book). The free [Software Estate Risk Scorecard](/assets/pdf/software-estate-risk-scorecard.pdf) includes a tested restore as one of its four critical items.
