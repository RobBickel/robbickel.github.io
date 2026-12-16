---
title: "Answering Security Questionnaires With Confidence, Even for Software You Didn't Build"
date: 2026-08-28 09:00:00 -0500
description: "Customer security reviews decide contracts and renewals. How to answer them accurately for inherited software, build the evidence once, and turn the next questionnaire into a formality."
image: /assets/img/blog/answering-security-questionnaires-software-you-didnt-build.png
---

A large customer is ready to sign, and procurement sends a spreadsheet. Two hundred rows on access control, patching, encryption, backups, incident response, and vendors. A renewal comes with a cyber insurance application asking the same questions. An enterprise prospect wants it all before the second meeting.

For a company that built and actively runs its own software, these are routine. For a company whose customer portal was built by a contractor in 2019 and whose integrations have been nobody's job since, they are a problem, because the honest answer to many rows is "we're not sure." That answer slows deals, raises premiums, and occasionally loses the customer.

Treated well, the same questionnaire becomes an advantage. A company that can answer quickly, accurately, and with evidence looks like a safer supplier than larger competitors that can't. Getting there is less about security tooling than about ownership.

## What they are really asking

The formats vary. Some customers send their own spreadsheet. Others use a standard set: the Shared Assessments SIG questionnaire, the Cloud Security Alliance's CAIQ, or a request for a SOC 2 report or ISO/IEC 27001 certificate. [Which framework applies](/blog/soc-2-vs-iso-27001-vs-iso-42001-vs-nist-ai-rmf/) depends on who is asking.

Underneath, nearly every questionnaire circles the same areas:

1. **Access control.** Who can reach production systems and data, and how is access granted and removed?
2. **Authentication.** Is multi-factor authentication enforced for administrative access?
3. **Patching.** How often are applications and their dependencies updated?
4. **Secrets.** Where are passwords, API keys, and certificates stored?
5. **Backups and recovery.** Are backups separated, monitored, and tested?
6. **Monitoring and incident response.** How would you detect an incident, and who responds?
7. **Vendors.** Which third parties process the data, AI services included?
8. **Data protection.** Is data encrypted in transit and at rest?

Every one of those is a question about whether someone owns the systems. That is why software nobody owns produces uncomfortable answers, and why the fix lasts longer when it starts with ownership rather than with the spreadsheet.

## Step 1: Put the systems in scope on a map

You can't answer for systems you haven't identified. List every application, integration, and data store that touches customer data, where it is hosted, and who maintains it. Then put them against the [capabilities](/blog/own-the-capability-not-the-application/) they realize. The questionnaire is really asking about the capabilities your customer depends on, such as order handling, support, and billing, and the map shows exactly which components sit behind each.

This step usually surfaces the systems nobody mentioned: the reporting database copied from production, the automation that emails invoices, the AI tool someone connected to the support inbox.

## Step 2: Close the quick gaps first

Several common gaps close in days:

- Move administrative accounts to company-owned logins with multi-factor authentication.
- Remove access for people who have left.
- Put credentials in a secrets manager and rotate anything a departed person could reach. ([Credential custody](/blog/secrets-in-code-how-api-keys-leak/) covers this in detail.)
- Confirm backups are running, then test one restore and record how long it took.

Each turns a "no" into a "yes" you can stand behind.

## Step 3: Answer the harder gaps with a plan

Some gaps take longer: an outdated framework, missing logging, an application that can't support single sign-on. "In progress, with a target completion date" is an acceptable answer, as long as it is true and the work is under way. Customers expect gaps. What they look for is a credible plan with an owner and a date.

## Step 4: Build the evidence once

Most questionnaires ask for evidence or policies, and the same documents answer almost all of them. Keep a short evidence pack, current and dated:

| Evidence | What it shows |
|---|---|
| System inventory mapped to capabilities | What is in scope and who owns it |
| Access review record | Who can reach what, reviewed on a schedule |
| Patching log | What was updated, when, and why |
| Backup and restore record | Last test restore per critical system, and its duration |
| Monitoring and incident process | Who is alerted, how they respond, and recent incidents |
| Vendor list | Which third parties process data, including AI services |
| Remediation plan | Open gaps, owners, and target dates |

With that pack in place, the next questionnaire takes hours instead of weeks, and answers stay consistent from one customer to the next. Inconsistent answers across customers are a risk of their own.

## Step 5: Never guess

The worst answer isn't "no." It is a confident "yes" that turns out to be false. Questionnaire answers often become contractual representations, and inaccurate answers on an insurance application can affect a claim. If you don't know, find out. If the answer is "not yet," say so and attach the plan.

## Make it a property of how the software is run

Questionnaires are becoming more frequent and more detailed, and AI has added a new section to most of them. A company can keep answering each one as a project, or it can run its software in a way that makes the answers true by default: access in custody, patching on a schedule, recovery tested, monitoring with a named responder, and records kept as the work happens.

Only the second approach scales as the questionnaires multiply. It also changes how the company shows up in procurement. Customers notice the supplier that returns a complete, consistent questionnaire in days with evidence attached.

## The AI section

Most questionnaires now include questions about AI, and many companies find these the hardest to answer, because nobody has a complete picture of where AI is used.

The common questions are predictable: which AI services process customer data, whether customer data is used to train models, how AI output is reviewed before it reaches customers, who is accountable for each AI system, and whether the company follows a recognized framework such as the NIST AI Risk Management Framework or ISO/IEC 42001.

The foundation for every answer is an AI register: each AI tool, agent, and integration in use, the capability it supports, the provider and model, the data it touches, the contract terms on training and retention, and a named owner. With that register in place, the AI section becomes a matter of looking things up. Without it, the honest answer is "we're not sure," which is the answer that slows deals. [AI sprawl](/blog/ai-sprawl-governing-ai-experiments/) covers how to build the register and keep it current.

## Where we come in

My team owns the software behind the answers. After-build ownership runs your applications to the controls customers ask about: named owners, access reviews, patching on a schedule, tested recovery, monitoring with a responder, and an evidence pack kept current as the work is done. Change management means every change to production is assessed, tested, and recorded, which is the record auditors want to see. And when a questionnaire exposes a gap in a system nobody understands, our break-fix and urgent consulting work closes it and leaves it documented.

A fixed-scope [security scan](/services/security-scanning/) is often the fastest first step, and a [software portfolio audit](/portfolio-audit/) produces the system inventory and capability map that every answer starts from. If a questionnaire is sitting in your inbox now, [book a 20-minute call](/contact/#book).
