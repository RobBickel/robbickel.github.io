---
name: "HEDIS"
category: "Pharmacy and quality standards"
summary: "The data pipelines, supplemental data, and ECDS readiness behind HEDIS reporting."
title: "HEDIS data that holds up, from source to submission"
description: "HEDIS data engineering for health plans and health systems: data pipelines into certified measure engines, supplemental data, ECDS readiness, gap reporting, and audit support, under your NCQA license."
lede: "HEDIS results drive Star Ratings, accreditation, and quality incentives, and they are only as good as the data behind them. We build the pipelines that feed your certified measure engine, bring in supplemental and clinical data, and make every result traceable for audit."
builds:
  - "Data pipelines from claims, clinical, pharmacy, and lab sources into your certified measure engine"
  - "Supplemental data feeds from EHRs, registries, and provider partners"
  - "Readiness for Electronic Clinical Data Systems (ECDS) reporting"
  - "Care gap lists delivered to care management and provider partners"
  - "Lineage from each measure result back to its source records for audit"
  - "Data quality checks on the elements measures depend on most"
watch:
  - title: "Licensed specifications"
    text: "HEDIS specifications are licensed by NCQA, and results may need certified software. We work within your license and vendor."
  - title: "Supplemental data validation"
    text: "Supplemental sources face audit scrutiny. Each needs documented validation."
  - title: "Late data, lost credit"
    text: "Clinical data that arrives after the measurement deadline does not count. Pipelines need to run ahead of it."
  - title: "The move to digital measures"
    text: "NCQA is moving HEDIS toward digital measures built on FHIR and CQL. Data platforms need to be ready for it."
docs:
  - label: "NCQA HEDIS"
    url: "https://www.ncqa.org/hedis/"
  - label: "Using HEDIS measure specifications"
    url: "https://ncqa.org/hedis/using-hedis-measures"
  - label: "HEDIS licensing tool"
    url: "https://www.ncqa.org/hedis/using-hedis-measures/licensing-tool/"
related: ["epic-clarity-caboodle", "trizetto-facets-qnxt", "ncpdp"]
access: "client"
access_note: "HEDIS measure specifications are licensed by NCQA, and calculating results may require certified measure software. We work under your NCQA license and alongside your certified measure vendor."
---

HEDIS, the Healthcare Effectiveness Data and Information Set maintained by NCQA, is the most widely used set of performance measures in US health plans. Results feed Medicare Star Ratings, health plan accreditation, and quality incentive programs, so small data gaps translate directly into revenue and reputation. The specifications are licensed by NCQA, and calculating results generally runs through certified measure software.

Our role is the data, not the measure engine. We build the pipelines that deliver claims, clinical, pharmacy, and lab data to your certified engine, bring in supplemental data from providers and EHRs, prepare for electronic clinical data reporting, and keep a lineage from every result back to its source so audits go smoothly.
