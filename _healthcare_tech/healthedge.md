---
name: "HealthEdge"
category: "Payer platforms"
summary: "Integrations and data flows around HealthRules Payer and the HealthEdge platform."
title: "HealthEdge HealthRules Payer integration and data"
description: "HealthEdge engineering for health plans: integrations and data extracts around HealthRules Payer and related HealthEdge products, interoperability API connections, migrations, and data quality, under your license."
lede: "HealthEdge's HealthRules Payer is a core administration platform many health plans have moved to in recent years. We build the integrations, data flows, and interoperability connections around it, and support migrations from older platforms."
builds:
  - "Integrations between HealthRules Payer and portals, CRM, partners, and vendors"
  - "Claims, member, and provider data extracts into your data platform"
  - "Connections from core administration data to the CMS-0057-F FHIR APIs"
  - "Data migration and reconciliation when moving from another core platform"
  - "Integrations with related HealthEdge products for payment integrity and care management"
  - "Monitoring and data quality checks on the flows finance and operations rely on"
watch:
  - title: "Migration reconciliation"
    text: "Moving from another core platform means proving members, claims, and balances match. Reconciliation needs to be designed up front."
  - title: "Configuration as logic"
    text: "Benefit and pricing configuration drives outcomes. Integrations must not assume behavior that configuration changes."
  - title: "Vendor release cadence"
    text: "Platform releases change interfaces. Regression testing has to keep pace."
  - title: "Many products, many interfaces"
    text: "Related products add their own integrations. An inventory keeps the estate understandable."
docs:
  - label: "HealthEdge"
    url: "https://healthedge.com/"
  - label: "CMS Interoperability and Prior Authorization final rule"
    url: "https://www.cms.gov/priorities/key-initiatives/burden-reduction/interoperability/policies-and-regulations/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f"
  - label: "X12 technical reports"
    url: "https://x12.org/products/technical-reports"
related: ["trizetto-facets-qnxt", "hedis", "ncpdp"]
access: "client"
access_note: "HealthEdge provides product and integration documentation to its customers. We work under your license, environments, and access, alongside your configuration team and HealthEdge."
---

HealthEdge provides core administration and related software for health plans. Its HealthRules Payer platform handles membership, benefits, provider data, and claims, and the company's broader portfolio includes products for payment integrity and care management. Many health plans have adopted it as a replacement for older core systems.

The engineering work is around the core: integrations with portals, CRM, partners, and other HealthEdge products, extracts into the data platform, connections to the federally required FHIR APIs, and, for plans moving onto HealthRules, the migration and reconciliation that prove nothing was lost.
