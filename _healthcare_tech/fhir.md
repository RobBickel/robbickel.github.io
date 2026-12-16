---
name: "FHIR"
category: "Clinical interoperability"
summary: "FHIR R4 and US Core APIs, SMART on FHIR apps, CDS Hooks, and Bulk Data, built to the published guides."
title: "FHIR APIs, apps, and data flows built to the published implementation guides"
description: "FHIR R4 engineering for health systems and payers: US Core APIs, SMART on FHIR apps, CDS Hooks services, Bulk Data export, and FHIR-based data pipelines."
lede: "FHIR is now the required API layer for certified EHRs and for payer interoperability. We build FHIR integrations, SMART on FHIR apps, CDS Hooks services, and Bulk Data pipelines, tested against the implementation guides and the EHR vendors' public sandboxes."
builds:
  - "Integrations against EHR FHIR R4 APIs conforming to US Core"
  - "SMART on FHIR apps, including EHR launch and backend services authorization"
  - "CDS Hooks services that return guidance inside clinician workflows"
  - "FHIR Bulk Data ($export) pipelines into your data platform"
  - "FHIR servers and facades over existing systems, on HAPI FHIR, Azure, AWS, or Google Cloud"
  - "Conformance testing against implementation guides, with validation in CI"
watch:
  - title: "Profiles, not just resources"
    text: "US Core and payer guides constrain FHIR heavily. Validating against the base spec alone passes data the receiver will reject."
  - title: "Authorization is the hard part"
    text: "Scopes, backend services keys, and launch contexts cause more delays than the resources themselves. We plan registration and approval early."
  - title: "Sandbox is not production"
    text: "Each EHR customer enables APIs and scopes differently. We test against the real tenant before go-live."
  - title: "Bulk export at scale"
    text: "Large $export jobs need paging, retries, and incremental strategies, or they fail at the worst time."
docs:
  - label: "HL7 FHIR R4 specification"
    url: "https://hl7.org/fhir/R4/"
  - label: "US Core implementation guide"
    url: "https://hl7.org/fhir/us/core/"
  - label: "SMART App Launch"
    url: "https://hl7.org/fhir/smart-app-launch/"
  - label: "FHIR Bulk Data Access"
    url: "https://hl7.org/fhir/uv/bulkdata/"
  - label: "CDS Hooks"
    url: "https://cds-hooks.hl7.org/"
related: ["epic", "oracle-health", "cms-0057-f"]
---

FHIR (Fast Healthcare Interoperability Resources) is HL7's API standard: clinical and administrative data as RESTful resources such as Patient, Encounter, Observation, and Claim. Federal certification requires EHRs to expose standardized FHIR R4 APIs conforming to US Core, and federal payer rules require health plans to stand up FHIR APIs of their own. That has turned FHIR from an experiment into infrastructure.

Around the core standard sits a family of specifications that matter in practice. SMART App Launch defines how apps authorize and launch inside an EHR. CDS Hooks lets an external service return guidance at the moment a clinician opens a chart or signs an order. Bulk Data defines how to export whole populations for analytics. Most real programs use several of them together, and most of the effort goes into profiles, authorization, and the differences between vendors' implementations.
