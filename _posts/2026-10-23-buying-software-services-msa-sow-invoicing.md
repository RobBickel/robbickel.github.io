---
title: "Structuring an Ongoing Software Partnership: Ownership That Outlasts the Project"
date: 2026-10-23 09:00:00 -0500
description: "Software lives for years after the project that built it. How to structure an outside partnership around ownership of capabilities, so scope can follow the business and nothing falls between contracts."
image: /assets/img/blog/buying-software-services-msa-sow-invoicing.png
---

Most companies buy outside software help the way they would buy a renovation: scope a project, sign a contract, pay for the build, and say goodbye at launch. That works for the build. It fails for everything after it, which is most of a system's life.

The pattern is familiar. The project ends, the team moves on, and the application enters years of operation with no one accountable for it. Small changes wait months because each one needs a new contract. Knowledge leaves with the project team. When something breaks, the company has to find someone, explain the system from scratch, and negotiate terms under pressure.

The underlying problem is that the contract was organized around a project, and the business needs something organized around ownership. Getting that structure right is a leadership decision, and it shapes how well the company's software is run for years.

## Organize the relationship around capabilities

The useful unit for an ongoing partnership is not the project and not even the application. It is the [business capability](/blog/own-the-capability-not-the-application/) the software realizes: Quote to Order, Customer Onboarding, Field Scheduling. Capabilities are stable while the applications behind them change. A partnership organized around them can follow the business as systems are consolidated, replaced, or retired, without renegotiating the relationship each time.

That points to a two-layer structure, the one established companies already use for other professional services.

**One agreement for the relationship.** A service agreement, often called a master service agreement, sets the terms that don't change from one piece of work to the next: confidentiality and data protection, security obligations, intellectual property, liability and insurance, payment terms, and how the relationship can be adjusted or ended. It is negotiated once, and vendor onboarding and security review happen once.

**A statement of work for each scope.** Each piece of work has its own statement of work under that agreement, defining what is in scope, the deliverables or service levels, the term, and how it is priced. One might cover ongoing ownership of the applications behind a capability, another a fixed-scope [portfolio audit](/portfolio-audit/), another a migration or retirement. Statements of work can be added, changed, or ended as the portfolio changes, without touching anything else.

In TOGAF terms, each statement of work plays the role of an architecture contract: the agreement, made during implementation governance (Phase G), on what will be delivered, to what quality, and against which part of the architecture. Writing it against the capability map keeps every engagement tied to what the business decided, rather than to whatever was urgent when it was signed.

## What the structure has to protect

A good structure does more than speed up procurement. It protects the company's ownership of its own software:

- **Ownership of the work product.** Code, documentation, infrastructure, and credentials belong to the company, in company-owned accounts, from day one.
- **Continuity.** Knowledge is written down as the work happens, in runbooks and repositories the company controls, so a change of partner, or of people inside the partner, doesn't reset it.
- **Service levels matched to importance.** Each ongoing scope carries a service level set by the capability's importance, not a single blanket promise.
- **A clean exit.** The agreement describes what handover looks like if the relationship ends, so the company is never locked in by its own systems.
- **Visibility of cost per capability.** Billing is itemized by statement of work, so leadership can see what it costs to own each capability, and portfolio decisions get easier.

That last point is underrated. When the cost of keeping each system healthy is visible, decisions about what to consolidate or retire stop being guesses.

## Practicalities finance will ask about

Finance and procurement teams usually care about a few specifics: monthly invoices on standard terms, purchase-order support so each statement of work can map to a PO, itemization by scope, and ongoing services billed consistently rather than as unpredictable hourly totals. These belong in the agreement, and a partner who can't accommodate them will create friction in every month of the relationship.

## Questions to ask any partner

1. Will you work under one agreement with separate statements of work, scoped to our capabilities and applications?
2. Who owns the code, documentation, infrastructure, and credentials you create or manage? (It should be you, held in your accounts.)
3. How is knowledge recorded, and where does it live?
4. How are service levels set, and how are they reported?
5. How do changes get assessed, tested, and recorded?
6. If we end the relationship, what does handover look like, and how long does it take?

A partner who answers these clearly is organized around ownership. One who answers vaguely is organized around projects.

## Where direction fits

Ownership is half of the work. The other half is direction: deciding what the capabilities need, which systems to invest in, and when to retire them. Many mid-sized companies get direction from a fractional CTO or an internal leader, and ownership from a partner. [Direction and Ownership](/blog/direction-and-ownership-fractional-cto-managed-software-services/) covers how the two divide, and why one without the other tends to stall.

## What a statement of work for ownership contains

A statement of work for ongoing ownership is different from a project statement of work, and it is worth knowing what a good one includes:

- **Scope by capability.** The capabilities covered and every component that realizes them: applications, integrations, data stores, automations, and AI tools.
- **Service levels.** For each capability, what "working" means, availability and response targets, and the recovery objectives, set by importance.
- **Included work.** Monitoring and response, keeping dependencies and runtimes current, rehearsed restores, credential custody, documentation and runbooks, and a set allowance for small changes.
- **Change handling.** How larger changes are proposed, assessed, approved, tested, and recorded, and when they need their own statement of work.
- **Reporting.** A monthly record of service levels met, incidents and causes, updates applied, and open risks, plus a quarterly review with leadership.
- **Transition.** How the work starts, including access recovery and knowledge capture, and how it ends, including handover.

Written that way, the statement of work describes ownership, not effort. It tells leadership exactly what is being looked after, to what standard, and how they will know.

## How we work

Every engagement my team takes on runs this way. One enterprise service agreement covers the relationship. Separate statements of work cover after-build ownership of the applications behind your capabilities, change management for consolidations, migrations, and retirements, break-fix and urgent consulting when something critical fails, and fixed-scope work such as the portfolio audit. Billing is monthly and itemized by statement of work. There is no lock-in: your code, infrastructure, documentation, and credentials stay yours, in your accounts.

If you would like to see how that would look for your systems, [book a 20-minute call](/contact/#book).
