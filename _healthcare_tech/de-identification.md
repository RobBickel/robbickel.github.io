---
name: "De-identification and tokenization"
category: "Privacy and compliance"
summary: "HIPAA Safe Harbor and Expert Determination de-identification, and tokenization for record linkage."
title: "De-identification you can defend, and linkage that still works"
description: "Healthcare de-identification engineering: HIPAA Safe Harbor and Expert Determination support, free-text and imaging de-identification, and tokenization for privacy-preserving record linkage."
lede: "Research, analytics, AI training, and data partnerships all need health data without the identities. We build de-identification pipelines for structured data, clinical text, and images, and tokenization that lets you link records without exposing who they belong to."
builds:
  - "Safe Harbor de-identification of structured data, with the 18 identifiers handled systematically"
  - "Data preparation and documentation to support an Expert Determination"
  - "Clinical note de-identification, with measured accuracy"
  - "DICOM header and pixel de-identification for imaging"
  - "Tokenization for linking records across sources without identifiers"
  - "Release controls: who received which data set, under which agreement"
watch:
  - title: "Free text leaks"
    text: "Names and dates hide in notes and comments. Text needs its own approach and measurement."
  - title: "Dates and small cells"
    text: "Exact dates and rare combinations re-identify people. Generalization has to be deliberate."
  - title: "Linkage versus privacy"
    text: "Tokens that link too easily become identifiers. Token design needs review."
  - title: "Releases without records"
    text: "Data shared without a record of what, to whom, and why cannot be governed later."
docs:
  - label: "HHS guidance on de-identification of PHI"
    url: "https://www.hhs.gov/hipaa/for-professionals/privacy/special-topics/de-identification/index.html"
  - label: "DICOM standard (current edition)"
    url: "https://www.dicomstandard.org/current"
  - label: "Google Cloud Healthcare API de-identification"
    url: "https://cloud.google.com/healthcare-api/docs/concepts/de-identification"
related: ["omop", "dicom", "generative-ai"]
---

The HIPAA Privacy Rule recognizes two ways to de-identify health information: Safe Harbor, which removes 18 specified identifiers, and Expert Determination, in which a qualified expert documents that the risk of re-identification is very small. De-identified data can support research, analytics, product development, and AI training outside the constraints that apply to PHI.

In practice, de-identification is harder than removing columns. Identifiers hide in clinical text and in medical images, dates and rare combinations can re-identify people, and many uses need records linked across sources without revealing identity. Tokenization addresses linkage, and careful release records keep every shared data set accountable.
