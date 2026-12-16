---
title: "Who Holds the Keys: Credential Custody as Part of Owning Your Software"
date: 2026-09-04 09:00:00 -0500
description: "Whoever holds the credentials controls the software. Why credential custody belongs with the company, how keys end up in code and personal accounts, and how to bring them back."
image: /assets/img/blog/secrets-in-code-how-api-keys-leak.png
---

There is a simple test of whether a company owns its software: could it change, move, or shut down every system it depends on without asking anyone outside the company for a password?

For most mid-sized companies the honest answer is no. The domain is registered to a former contractor's account. The cloud subscription was opened on an employee's personal card. The payment provider's API key lives in the source code of the customer portal, and the database password is in a file that has been copied to more laptops than anyone can list.

None of this was done carelessly. Each shortcut made sense on the day someone needed something working. Together they mean that control of the business's systems sits with whoever happens to hold the credentials, and that is a governance question before it is a security one.

## Custody is part of ownership

When ownership is assigned at the level of the [business capability](/blog/own-the-capability-not-the-application/), the technical owner is accountable for every component that realizes it. Credentials are part of that realization. A capability whose components can only be reached through one person's accounts has, in practice, been handed to that person.

Custody means three things:

1. **The company is the account holder.** Domains, DNS, hosting, cloud subscriptions, code repositories, and third-party services are registered to company accounts and company email addresses, not individuals.
2. **Secrets live in one controlled place.** Passwords, API keys, tokens, and certificates are kept in a secrets manager or vault, with access granted by role and recorded.
3. **More than one person can act.** At least two people can reach every critical credential, and access is removed promptly when someone leaves.

ISO/IEC 27001 covers this ground in Annex A: 5.17 on the allocation and management of authentication information, and 5.18 on granting, reviewing, and removing access rights. Customers who ask about either in a [security questionnaire](/blog/answering-security-questionnaires-software-you-didnt-build/) are really asking one thing: does the company control its own keys?

## How credentials drift out of custody

Credentials escape the company in a few predictable ways:

- **Hardcoded in source code.** A developer needs a connection working, writes the key into a configuration file "for now," and moves on. The weakness has its own entry in the Common Weakness Enumeration, CWE-798, Use of Hard-coded Credentials.
- **Committed by accident.** Environment files and test configuration end up in the repository, often with production values in them.
- **Kept in history.** A key removed from the current code still exists in every earlier commit. Version control keeps everything, and anyone who has ever cloned the repository has a copy.
- **Registered personally.** Services signed up for with a personal email, or paid for on a personal card, stay with that person when they leave.
- **Shared informally.** Passwords sent in chat or email, then forwarded, then forgotten.
- **Created by experiments.** AI tools and automations add new API keys every month, usually in the account of whoever built them. This is one of the fastest-growing sources of drift, and part of what [AI sprawl](/blog/ai-sprawl-governing-ai-experiments/) describes.

If a repository has ever been public, even briefly, assume any secrets in it were found. Automated tools scan public code for credentials continuously.

## Bringing custody back

The recovery work is straightforward, and it follows the order of what would be hardest to replace.

**Recover the accounts first.** Domain registrar, DNS, hosting and cloud, and the code repository organization. Losing any of these can take a business offline, and recovering them through a provider's support process can take weeks. Transfer each to a company account and confirm two people can log in.

**Find what is exposed.** Scan every repository the company owns, including full history, with a secret scanner. Open-source and commercial tools search every commit for patterns that look like keys and passwords. Review the findings to separate real credentials from false positives.

**Rotate, don't delete.** The only real fix for an exposed secret is to generate a new credential and revoke the old one. Deleting the line from the code leaves the old key valid and still sitting in history. Start with the most powerful credentials: cloud administration, database, and payment provider keys.

**Move secrets into the vault.** Replace hardcoded values with references to the secrets manager or the hosting platform's environment configuration, so the next developer never needs to see a production key to do their work.

**Check for use.** Where providers keep access logs, look for activity on the old credentials before they were rotated.

**Record what you hold.** An inventory of every credential, the system it belongs to, the capability that system realizes, who can access it, and when it was last rotated. This is a short list for most companies, and it answers most of what an auditor will ask.

## Keeping custody

Custody erodes the same way it was lost, one shortcut at a time, so it needs a few standing controls:

- **Scanning in the pipeline.** Pre-commit hooks and repository scanning catch new secrets before they are merged.
- **Least privilege.** Each key can do only what its system needs, so one leaked credential doesn't open everything.
- **Rotation on departure.** When a developer, contractor, or agency leaves, every credential they could reach is rotated, as part of the [handover](/blog/software-handover-checklist-departing-contractor/).
- **Periodic access review.** A quarterly look at who can reach what, with anything unexplained removed.
- **A gate on new services.** No new tool, integration, or AI service goes into use on a personal account.

These are habits more than projects. They hold up when someone owns them and fall away when nobody does.

## What leadership should see

Leadership doesn't need to see credentials. It needs a short custody report, reviewed quarterly:

- **Critical accounts in company custody:** for each important capability, are its domain, hosting, repository, and service accounts registered to the company, and can at least two people reach them?
- **Exposed secrets:** how many real credentials the last scan found in code or history, and whether each has been rotated.
- **Departures processed:** for everyone who left in the quarter, confirmation that their access was removed and the credentials they could reach were rotated.
- **Last access review:** when it happened, and what was removed.
- **New services:** any new tools or AI services adopted, and confirmation they are on company accounts.

That report takes minutes to read and answers the question that matters: does the company control its own software? When the answer drifts toward no, it is visible early, when fixing it is cheap.

## Where we come in

Credential custody is one of the first things my team takes on when we start owning a company's software, because nothing else can be governed until the company controls its own access. A fixed-scope [security scan](/services/security-scanning/) is often the fastest first step: every repository and its history checked, real findings separated from noise, and a rotation plan in days.

From there, after-build ownership keeps access and keys in custody as part of running the application: credentials inventoried and held in your company's name, rotated when people leave, and reviewed on a schedule. Change management makes sure no change introduces a new hardcoded secret. And when a key has already leaked or an account is locked to someone who has gone, our break-fix engagement recovers access, rotates what is exposed, and leaves the system documented.

If you aren't certain your company holds every key to the software it runs on, [book a 20-minute call](/contact/#book).
