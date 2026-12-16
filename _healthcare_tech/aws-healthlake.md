---
name: "AWS HealthLake"
category: "Data platforms"
summary: "FHIR data stores on AWS, integrated with analytics, SMART apps, and your data platform."
title: "AWS HealthLake, integrated and governed"
description: "AWS HealthLake engineering: FHIR R4 data stores, data ingestion and normalization, SMART on FHIR access, export to S3 and analytics, and HIPAA-aligned architecture on AWS."
lede: "AWS HealthLake is a managed FHIR R4 data store on AWS. We load and normalize data into it, connect applications through SMART on FHIR, and export it into your analytics platform, inside a HIPAA-aligned AWS architecture."
builds:
  - "FHIR R4 data store design and data ingestion from clinical sources"
  - "Normalization and validation of incoming FHIR data"
  - "SMART on FHIR application access"
  - "Export to S3 and analytics with Athena, Redshift, Databricks, or Snowflake"
  - "IAM, encryption, and network design for PHI"
  - "Infrastructure as code and monitoring"
watch:
  - title: "Garbage in, FHIR out"
    text: "A FHIR store does not fix source data quality. Normalization has to happen on the way in."
  - title: "Export strategy"
    text: "Analytics needs regular, incremental exports. One-off dumps go stale quickly."
  - title: "Account boundaries"
    text: "PHI workloads belong in governed accounts with guardrails, not shared sandboxes."
  - title: "Service fit"
    text: "Some use cases fit a FHIR store; others fit a warehouse. We match the service to the need."
docs:
  - label: "AWS HealthLake documentation"
    url: "https://docs.aws.amazon.com/healthlake/"
  - label: "AWS HIPAA compliance"
    url: "https://aws.amazon.com/compliance/hipaa-compliance/"
  - label: "HL7 FHIR R4 specification"
    url: "https://hl7.org/fhir/R4/"
related: ["fhir", "hipaa-cloud", "snowflake"]
---

AWS HealthLake is Amazon's managed service for storing, transforming, and querying health data in FHIR R4 format. It supports SMART on FHIR access for applications and exports data to Amazon S3 for analytics with services such as Athena, or onward into a data platform.

It suits organizations building on AWS that want a standards-based clinical data store without running their own FHIR server. The engineering work is around it: ingesting and normalizing data from real sources, controlling access across accounts, and making sure analytics receives current, incremental data rather than stale exports.
