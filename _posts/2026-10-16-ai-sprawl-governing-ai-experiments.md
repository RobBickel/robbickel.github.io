---
title: "AI Sprawl: Governing AI Experiments Before They Become Infrastructure"
date: 2026-10-16 09:00:00 -0500
description: "Teams everywhere are building with AI tools, scripts, and agents. Without light governance, today's experiments become tomorrow's unowned infrastructure. How to keep experimentation fast and still own what it produces."
image: /assets/img/blog/ai-sprawl-governing-ai-experiments.png
---

Every team is experimenting with AI, and that is a good thing. Marketing has a content workflow calling a language model. Operations has a script summarizing support tickets. Someone in finance connected a spreadsheet to an AI API. Sales is trying three different assistants, and an engineer built an agent that files purchase orders over a weekend.

Each experiment is small. Together they are the beginning of AI sprawl: the same accumulation of unowned tools, scattered credentials, and undocumented integrations that created [software sprawl](/blog/software-sprawl-signs-costs-fixes/) a decade ago, moving much faster.

The goal is not to slow any of this down. The companies that get the most from AI will be the ones that experiment freely and can still say, at any moment, what AI is running in the business, who owns it, and what it touches. That is a governance question, and it has a light answer.

## How experiments become infrastructure

The pattern is familiar:

1. Someone builds a quick automation to save time.
2. It works, so others start relying on it.
3. It quietly becomes part of how a business capability is delivered.
4. The person who built it changes roles, and nobody knows how it works, what it costs, or what data it sends where.

The difference with AI is speed. These tools take an afternoon to start, so a cycle that used to take years can run in months. And AI components have dependencies that traditional software doesn't: a model version that the provider will retire, prompts that encode business rules, and output quality that can degrade without anything visibly breaking.

## The specific risks

- **Data exposure.** Customer, employee, or financial data sent to third-party services without review.
- **Scattered keys.** Credentials for AI services embedded in scripts, spreadsheets, and personal accounts. ([Credential custody](/blog/secrets-in-code-how-api-keys-leak/) covers the fix.)
- **Uncontrolled cost.** Usage-based billing growing unnoticed across many accounts.
- **Duplicate tools.** Several teams paying for overlapping AI products.
- **Fragile workflows.** Business processes depending on prompts and scripts nobody documented, and on one person who understands them.
- **Model change.** Providers update and retire models, and workflows break, or worse, keep running with quietly worse results.

## Put AI on the capability map

The architecture move that makes AI governable is the same one that makes any software governable: stop tracking tools and start tracking [capabilities](/blog/own-the-capability-not-the-application/). An AI agent that drafts customer replies is part of how Customer Service is realized. A model that classifies invoices is part of Accounts Payable. Put each AI component on the capability map next to the applications it works with, and the usual questions apply: how important is the capability, how well is it realized, and who owns it?

The two frameworks most customers and boards now reference both start here. The NIST AI Risk Management Framework places accountability in its Govern function and asks organizations to understand the context and dependencies of each AI system in its Map function. ISO/IEC 42001 builds a management system around knowing which AI systems you run and who is responsible for them. [SOC 2 vs ISO 27001 vs ISO 42001 vs NIST AI RMF](/blog/soc-2-vs-iso-27001-vs-iso-42001-vs-nist-ai-rmf/) covers which applies when.

## Governance that doesn't kill experimentation

Light governance works because it focuses on the moment an experiment becomes something people depend on, not on stopping experiments from starting.

**Keep an AI register.** A simple list of AI tools, agents, and integrations in use: what each does, which capability it supports, who owns it, which model and provider it uses, what data it touches, and what it costs. It belongs alongside your [software inventory](/blog/how-to-inventory-company-software/).

**Set a few clear data rules.** Decide which categories of data can go to which kinds of service, and keep the rules short enough to remember.

**Centralize accounts, keys, and billing.** Company-owned accounts, keys in the company vault, and one view of AI spend.

**Promote experiments deliberately.** When an experiment becomes something a team depends on, treat it as a decision point. Give it a technical owner other than its builder, put it in a repository, document its prompts and model version, add basic monitoring of its output, and review the data flow. Then it is a component like any other, with a [lifecycle state](/blog/lifecycle-decisions-on-a-capability-map/).

**Review quarterly.** Look at what is in use, what overlaps, which models are approaching retirement, and what can be consolidated or retired.

## The opportunity

Companies that put this in place now will be able to scale what works with confidence, answer customer and board questions about AI quickly, and replace a model or provider without a scramble. Companies that don't will spend the next few years untangling tools nobody can account for. The governance itself is light.

## A first-month plan

Getting started takes about a month of part-time effort for a mid-sized company:

- **Week one: find what is there.** Pull AI subscriptions from card statements and accounts payable, ask each department head which AI tools their team depends on, and list API keys connected to company systems. Put everything in the register.
- **Week two: set the rules.** Agree a short data policy for AI services, decide which accounts and providers are approved, and move keys for anything in use into the company vault.
- **Week three: promote what matters.** Pick the three AI workflows the business depends on most. Give each an owner other than its builder, put its prompts and configuration in a repository, and add basic output and cost monitoring.
- **Week four: decide the rest.** Classify every other entry as keep, consolidate, or retire, cancel what nobody needs, and schedule the first quarterly review.

At the end of the month the company can answer the questions customers and boards are starting to ask, and experimentation can carry on with a clear path from idea to owned component.

## Where we come in

Our [AI sprawl cleanup](/ai-sprawl/) deals with what has already accumulated: we find the AI tools, agents, and automations in use, triage them against the capabilities they support, harden what is worth keeping, and retire the rest. A [software portfolio audit](/portfolio-audit/) includes an AI register as one of its standard artifacts.

From there, my team owns what you keep. After-build ownership covers AI components like any other software: model versions tracked, prompts and configuration in your repositories, output monitored, keys in custody, and documentation current. Change management tests model and workflow updates before they reach production. And when an AI workflow the business depends on fails and its builder has moved on, our break-fix engagement stabilizes it. For AI products already in front of customers, [production readiness](/production-ready/) adds the monitoring, tests, and deployment pipeline they skipped.

If AI tools are spreading across your teams faster than anyone can track, [book a 20-minute call](/contact/#book).
