---
name: "Google Cloud Healthcare API"
category: "Data platforms"
summary: "FHIR, HL7 v2, and DICOM stores on Google Cloud, streaming into BigQuery."
title: "Google Cloud Healthcare API, from stores to BigQuery"
description: "Google Cloud Healthcare API engineering: FHIR, HL7 v2, and DICOM stores, de-identification, streaming to BigQuery, and secure access on Google Cloud."
lede: "The Google Cloud Healthcare API provides managed FHIR, HL7 v2, and DICOM stores, with built-in de-identification and streaming into BigQuery. We implement it, connect your sources, and build the analytics and access around it."
builds:
  - "FHIR, HL7 v2, and DICOM store implementation"
  - "HL7 v2 ingestion over MLLP into the HL7 v2 store"
  - "Streaming and export of FHIR data to BigQuery"
  - "De-identification of FHIR, DICOM, and text data for research and AI"
  - "Access control with IAM, VPC Service Controls, and Apigee"
  - "Infrastructure as code and monitoring"
watch:
  - title: "Schema choices in BigQuery"
    text: "FHIR-to-BigQuery schema options shape every query downstream. Choose deliberately."
  - title: "De-identification configuration"
    text: "Default de-identification settings may not match your policy. Configuration needs review."
  - title: "Perimeter design"
    text: "VPC Service Controls protect PHI only if the perimeter is designed around real data flows."
  - title: "Store sprawl"
    text: "Datasets and stores multiply across projects. A structure keeps them governed."
docs:
  - label: "Cloud Healthcare API documentation"
    url: "https://cloud.google.com/healthcare-api/docs"
  - label: "Google Cloud HIPAA compliance"
    url: "https://cloud.google.com/security/compliance/hipaa"
  - label: "DICOMweb"
    url: "https://www.dicomstandard.org/using/dicomweb"
related: ["apigee", "de-identification", "dicom"]
---

The Google Cloud Healthcare API is a managed service for healthcare data standards on Google Cloud. It provides stores for FHIR, HL7 v2, and DICOM data, de-identification operations, and streaming into BigQuery for analytics.

It suits organizations on Google Cloud that want standards-based storage connected directly to analytics and AI. The engineering work is in connecting real sources, choosing how FHIR data lands in BigQuery, configuring de-identification to your policy, and designing access and perimeters so PHI stays where it should.
