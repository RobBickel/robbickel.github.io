---
name: "Oracle Health integration"
category: "Clinical interoperability"
summary: "Integrations with Oracle Health Millennium through its published FHIR R4 APIs and sandboxes."
title: "Integrations with Oracle Health Millennium, built on its published APIs"
description: "Oracle Health (formerly Cerner) Millennium integration: FHIR R4 APIs, SMART apps, Bulk Data, interim interfaces during conversions, and legacy data archiving."
lede: "Oracle Health, formerly Cerner, publishes FHIR R4 APIs for its Millennium platform, with open and secure sandboxes. We build integrations against them, and we support organizations moving off Millennium, from interim interfaces to archiving the legacy record."
builds:
  - "Integrations and SMART apps using Oracle Health Millennium's FHIR R4 APIs"
  - "Bulk Data export from Millennium into your data platform"
  - "Interim interfaces that keep an acquired Oracle Health hospital connected before its conversion"
  - "Data extraction and validation for conversion to another EHR"
  - "Legacy record archiving and read-only access after the system is retired"
  - "Testing in Oracle's public sandboxes, then in your tenant"
watch:
  - title: "DSTU2 is retired"
    text: "Oracle has moved its FHIR APIs to R4. Older integrations built on DSTU2 need upgrading."
  - title: "Conversions need two systems working at once"
    text: "For months, patients and data live in both EHRs. Interim interfaces and identity matching carry the risk."
  - title: "Archive before you retire"
    text: "Legal holds and record retention outlast the system. The archive has to be searchable and defensible."
  - title: "Tenant differences"
    text: "Each organization enables different APIs and scopes. We confirm against your tenant early."
docs:
  - label: "Oracle Health Millennium Platform APIs"
    url: "https://docs.oracle.com/en/industries/health/millennium-platform-apis"
  - label: "Oracle Health developer program"
    url: "https://www.oracle.com/health/developer/program/"
  - label: "HL7 FHIR R4 specification"
    url: "https://hl7.org/fhir/R4/"
related: ["fhir", "patient-identity-empi", "c-cda"]
---

Oracle Health Millennium, the platform formerly known as Cerner, runs many US hospitals, including community hospitals that are often the targets of health system acquisitions. Oracle publishes Millennium's FHIR R4 APIs publicly, with open and secure sandboxes for development, which makes it possible to build integrations without proprietary access.

Two kinds of work come up most. Organizations that stay on Millennium need integrations, apps, and data flows built against those APIs. Organizations being acquired by a health system on a different EHR need a path off it: interim interfaces while both systems run, data extraction and validation for the conversion, patient identity matching, and an archive of the legacy record once Millennium is switched off.
