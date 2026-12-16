---
name: "Risk adjustment and encounter data"
category: "Payer interoperability"
summary: "Medicare Advantage encounter data, CMS-HCC risk adjustment, and ACA EDGE submissions, complete and reconciled."
title: "Encounter data and risk adjustment submissions that hold up"
description: "Risk adjustment and encounter data engineering for health plans: Medicare Advantage Encounter Data System submissions, CMS-HCC models, ACA EDGE server data, and reconciliation."
lede: "Risk adjustment payments depend on complete, accurate encounter data reaching CMS. We build and reconcile the submission pipelines, from claims and clinical sources to the Encounter Data System and EDGE servers, and the analytics that show what is missing."
builds:
  - "Medicare Advantage encounter data submissions to the CMS Encounter Data System"
  - "Response file processing and reconciliation of accepted and rejected encounters"
  - "CMS-HCC model mapping and risk score analytics, including model version transitions"
  - "ACA risk adjustment EDGE server data preparation for commercial plans"
  - "Gap analysis between clinical records, claims, and submitted diagnoses"
  - "Audit-ready lineage from each submitted diagnosis back to its source record"
watch:
  - title: "Rejected encounters are lost revenue"
    text: "Every rejection that is not corrected and resubmitted is a diagnosis that never counts."
  - title: "Model transitions shift scores"
    text: "CMS-HCC model changes move risk scores. Analytics have to model both versions during transitions."
  - title: "Audit exposure"
    text: "Risk adjustment data validation audits look for support in the medical record. Lineage has to be provable."
  - title: "Vendor submissions"
    text: "Delegated vendors and provider groups submit data too. Their files need the same reconciliation."
docs:
  - label: "CMS risk adjustment"
    url: "https://www.cms.gov/medicare/payment/medicare-advantage-rates-statistics/risk-adjustment"
  - label: "CSSC Operations (encounter data submissions)"
    url: "https://www.csscoperations.com/"
  - label: "X12 technical reports"
    url: "https://x12.org/products/technical-reports"
related: ["x12-edi", "digital-quality-measures", "snowflake"]
---

Medicare Advantage and ACA marketplace plans are paid in part on the health status of their members, measured through diagnoses that reach CMS. For Medicare Advantage, that means encounter data submitted to the CMS Encounter Data System and scored with the CMS-HCC risk adjustment model. For ACA commercial plans, it means data prepared for the EDGE server.

The engineering is a pipeline problem with financial consequences: assembling encounters from claims and clinical sources, submitting them in the required formats, processing responses, correcting and resubmitting rejections, and keeping a defensible trail from every diagnosis back to the medical record for audit.
