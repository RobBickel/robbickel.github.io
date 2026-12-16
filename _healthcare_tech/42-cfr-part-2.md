---
name: "42 CFR Part 2"
category: "Privacy and compliance"
summary: "Data segmentation, consent, and labeling for substance use disorder records under the updated Part 2 rule."
title: "42 CFR Part 2 segmentation and consent, built into the systems"
description: "42 CFR Part 2 engineering: segmentation and labeling of substance use disorder records, consent capture and enforcement, data flows under the 2024 final rule, and FHIR security labels."
lede: "Substance use disorder treatment records carry protections beyond HIPAA under 42 CFR Part 2. The 2024 final rule aligned Part 2 more closely with HIPAA, with a compliance date of February 16, 2026. We build the segmentation, labeling, and consent handling that make those rules work in real data flows."
builds:
  - "Identification and labeling of Part 2 records across source systems"
  - "Consent capture and enforcement in integrations and data platforms"
  - "Segmentation so Part 2 data reaches only permitted recipients and uses"
  - "FHIR security labels and data segmentation for privacy patterns"
  - "Redisclosure notices and audit trails in data exchange"
  - "Data platform controls so Part 2 data stays out of general analytics"
watch:
  - title: "Labels lost in transit"
    text: "Records that lose their Part 2 label in an interface or pipeline lose their protection."
  - title: "Consent that systems ignore"
    text: "Consent captured in one system means little if downstream systems cannot read it."
  - title: "Analytics copies"
    text: "Copies made for analytics are a common path for Part 2 data to spread."
  - title: "Program boundaries"
    text: "Which records are Part 2 depends on the program that created them. That mapping needs documenting."
docs:
  - label: "42 CFR Part 2 (eCFR)"
    url: "https://www.ecfr.gov/current/title-42/chapter-I/subchapter-A/part-2"
  - label: "HHS fact sheet: 42 CFR Part 2 final rule"
    url: "https://www.hhs.gov/hipaa/for-professionals/regulatory-initiatives/fact-sheet-42-cfr-part-2-final-rule/index.html"
  - label: "HL7 FHIR security labels"
    url: "https://hl7.org/fhir/R4/security-labels.html"
related: ["fhir", "de-identification", "hl7-v2"]
---

42 CFR Part 2 protects the confidentiality of substance use disorder treatment records from federally assisted programs, with rules that have historically been stricter than HIPAA. The final rule published in 2024 aligned Part 2 more closely with HIPAA, including allowing a single patient consent for treatment, payment, and health care operations, with a compliance date of February 16, 2026.

The policy changes only work if systems can carry them. Part 2 records need to be identified and labeled at the source, keep their labels through interfaces and pipelines, and reach only the recipients and uses the patient's consent allows. That makes Part 2 an engineering problem as much as a legal one.
