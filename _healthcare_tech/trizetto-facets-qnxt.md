---
name: "TriZetto Facets and QNXT"
category: "Payer platforms"
summary: "Integrations, extracts, and interoperability around Facets and QNXT core administration."
title: "Facets and QNXT integration, extracts, and interoperability"
description: "TriZetto Facets and QNXT engineering for health plans: Open Access web services and APIs, claims and member data extracts, CMS-0057-F interoperability integration, upgrades, and data quality, under your license."
lede: "Facets and QNXT sit at the center of many health plans: members, providers, benefits, authorizations, and claims. We build the integrations and data flows around them, from Open Access APIs to warehouse extracts to the FHIR APIs interoperability rules now require."
builds:
  - "Integrations using Facets Open Access web services and QNXT APIs and SDK"
  - "Claims, member, provider, and authorization extracts into your data platform"
  - "Connections from core administration to the CMS-0057-F FHIR APIs"
  - "Portal, CRM, and partner integrations backed by core administration data"
  - "Regression testing of integrations and extracts through upgrades"
  - "Data quality checks on the tables finance, risk adjustment, and quality rely on"
watch:
  - title: "Custom code at the edges"
    text: "Years of customizations and extensions sit around the core. Each needs an inventory and an owner."
  - title: "Upgrades break integrations"
    text: "Version upgrades change APIs and tables. Integrations need regression suites before the upgrade, not after."
  - title: "Batch windows"
    text: "Nightly cycles feed finance, payments, and reporting. New integrations must fit within them."
  - title: "Interoperability data quality"
    text: "The FHIR APIs are only as good as the core data mapped into them. Mapping needs testing against real members."
docs:
  - label: "Facets Open Access Solution"
    url: "https://www.cognizant.com/us/en/trizetto/core-administration/facets/open-access-solution"
  - label: "QNXT Open Access"
    url: "https://www.cognizant.com/trizetto/core-administration/qnxt/open-access"
  - label: "CMS Interoperability and Prior Authorization final rule"
    url: "https://www.cms.gov/priorities/key-initiatives/burden-reduction/interoperability/policies-and-regulations/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f"
related: ["healthedge", "hedis", "ncpdp"]
access: "client"
access_note: "Cognizant documents the Facets and QNXT APIs, SDKs, and data models for licensed customers. We work under your license, environments, and access, alongside your configuration team and Cognizant."
---

Facets and QNXT, both from Cognizant's TriZetto business, are among the most widely used core administration platforms for health plans, covering membership, provider data, benefits, utilization management, and claims. Both expose APIs for licensed customers: Facets through its Open Access web services, and QNXT through API packages and an SDK.

Around the core sits most of a health plan's integration estate: portals, CRM, partners, data warehouses, and now the FHIR APIs that federal interoperability rules require. That is where we work, building integrations and extracts under your license and making sure they survive each upgrade.
