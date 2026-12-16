---
name: "X12 EDI"
category: "Payer interoperability"
summary: "837, 835, 270/271, 276/277, 278, and 834 transactions: built, validated, reconciled, and monitored."
title: "X12 EDI that reconciles, from claim to remittance"
description: "X12 EDI engineering for health systems and payers: 837 claims, 835 remittance, 270/271 eligibility, 276/277 claim status, 278 authorizations, and 834 enrollment."
lede: "Claims, payments, eligibility, and authorizations still move as X12 transactions mandated under HIPAA. We build and fix EDI flows, validate them against the implementation guides and trading partner companion guides, and reconcile them end to end."
builds:
  - "837 professional, institutional, and dental claim generation and ingestion"
  - "835 remittance processing and reconciliation against claims and posting"
  - "270/271 eligibility and 276/277 claim status integrations"
  - "278 authorization transactions alongside the new FHIR prior authorization APIs"
  - "834 enrollment and 820 premium payment flows for health plans"
  - "Validation, acknowledgement (999, 277CA) handling, and monitoring per trading partner"
watch:
  - title: "Companion guides differ"
    text: "Every payer and clearinghouse adds its own rules on top of the standard. Validation has to use both."
  - title: "Acknowledgements hide rejections"
    text: "A 999 accepted file can still carry rejected claims. We track 277CA and remittance outcomes, not just receipt."
  - title: "Reconciliation gaps"
    text: "Claims that never receive a remittance are lost revenue. End-to-end matching finds them."
  - title: "Licensing the guides"
    text: "The full X12 implementation guides are licensed from X12. We account for that in every engagement."
docs:
  - label: "X12 technical reports (implementation guides)"
    url: "https://x12.org/products/technical-reports"
  - label: "X12 requests for interpretation"
    url: "https://x12.org/resources/requests-for-interpretation"
  - label: "CAQH CORE operating rules"
    url: "https://www.caqh.org/core/operating-rules"
related: ["cms-0057-f", "risk-adjustment-encounter-data", "mulesoft"]
---

HIPAA mandates X12 transactions for the core administrative exchanges in US healthcare: 837 claims, 835 payments and remittance advice, 270/271 eligibility, 276/277 claim status, 278 authorizations, and 834 enrollment. Health systems, health plans, clearinghouses, and pharmacy and dental partners all exchange them, usually at high volume and on tight timelines.

The standard is stable, but the work rarely is. Each trading partner publishes a companion guide with its own rules, acknowledgements can mask rejections, and claims, remittances, and postings drift out of reconciliation unless someone owns the full loop. X12 also sits next to the new FHIR prior authorization APIs, so authorization flows increasingly span both.
