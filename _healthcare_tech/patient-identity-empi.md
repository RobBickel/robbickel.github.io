---
name: "Patient identity and EMPI"
category: "Clinical interoperability"
summary: "Enterprise master patient index and identity matching across merged organizations and networks."
title: "Patient identity that holds together across merged organizations"
description: "Enterprise master patient index (EMPI) and patient matching engineering: identity resolution across merged health systems, IHE PIX/PDQ, FHIR $match, merges, and duplicate cleanup."
lede: "Every acquisition adds a second set of medical record numbers. We design and run patient matching across organizations, clean up duplicates, and make sure merges and links flow correctly to every downstream system."
builds:
  - "Identity matching across EHRs, registration systems, and acquired organizations"
  - "Duplicate record detection and remediation workflows with human review"
  - "Merge, unmerge, and link messages propagated to downstream systems"
  - "IHE PIX/PDQ and FHIR $match integrations"
  - "Demographic data quality checks at registration"
  - "Matching performance monitoring: false merges, missed matches, and review queues"
watch:
  - title: "False merges are dangerous"
    text: "Combining two patients' records is a patient safety event. Matching thresholds need clinical review."
  - title: "Downstream systems lag"
    text: "A merge in the EHR is not a merge everywhere. Every subscribing system has to process it."
  - title: "Conversions multiply duplicates"
    text: "Loading an acquired organization's patients creates duplicates unless matching runs first."
  - title: "Network queries depend on it"
    text: "Outside record retrieval only works as well as the demographics behind it."
docs:
  - label: "IHE IT Infrastructure profiles (PIX, PDQ)"
    url: "https://profiles.ihe.net/ITI/"
  - label: "FHIR Patient $match operation"
    url: "https://hl7.org/fhir/R4/patient-operation-match.html"
  - label: "HL7 v2 (ADT merge events)"
    url: "https://www.hl7.org/implement/standards/"
related: ["oracle-health", "tefca", "hl7-v2"]
---

An enterprise master patient index (EMPI) links the identifiers different systems use for the same person. In a single hospital the EHR often handles this. Across a merged health system, with several EHRs, registration systems, labs, and imaging archives, and with national network queries on top, patient identity becomes its own discipline.

The work is a mix of matching logic, data quality, and propagation: finding probable duplicates, reviewing them safely, merging or linking them, and making sure every downstream system receives and applies the change. Acquisitions and EHR conversions are when it matters most, because that is when two populations of records meet for the first time.
