---
name: "C-CDA"
category: "Clinical interoperability"
summary: "Clinical document exchange: CCDs, discharge summaries, and referral notes, generated, parsed, and reconciled."
title: "C-CDA document exchange that clinicians and systems can rely on"
description: "C-CDA engineering: generating and parsing CCDs, discharge summaries, and referral notes, document exchange through national networks, and clinical reconciliation."
lede: "Clinical documents still carry most care-transition data between organizations. We generate, parse, validate, and route C-CDA documents, and turn what arrives into data your systems can use."
builds:
  - "Parsing incoming CCDs and clinical notes into structured data for your platform"
  - "Generating C-CDA documents from non-EHR systems that need to share clinical summaries"
  - "Validation against the C-CDA templates before documents leave your systems"
  - "Document exchange workflows through Carequality, CommonWell, and Direct messaging"
  - "Reconciliation of medications, allergies, and problems from outside documents"
  - "Archiving legacy EHR records as standards-based documents after a conversion"
watch:
  - title: "Valid but empty"
    text: "Documents can pass schema checks and still carry little usable data. We check content, not just structure."
  - title: "Duplicate floods"
    text: "Network exchange returns many overlapping documents per patient. Deduplication and provenance matter."
  - title: "Narrative versus coded data"
    text: "Much of the value sits in narrative sections. Parsing strategy has to account for both."
  - title: "Template versions"
    text: "Senders use different C-CDA releases. Parsers need to handle the versions you actually receive."
docs:
  - label: "HL7 C-CDA implementation guide"
    url: "https://hl7.org/cda/us/ccda/"
  - label: "HL7 International standards library"
    url: "https://www.hl7.org/implement/standards/"
  - label: "Carequality"
    url: "https://carequality.org/"
related: ["tefca", "fhir", "patient-identity-empi"]
---

Consolidated Clinical Document Architecture (C-CDA) is the HL7 standard for clinical documents: continuity of care documents, discharge summaries, referral notes, and similar summaries. It is what most national document exchange carries today, so when a health system queries outside records for a new patient, the answer usually arrives as a set of C-CDA documents.

The practical challenges are on both ends. Outgoing documents need to be valid and complete. Incoming documents arrive in volume, in different template versions, with overlapping content, and need to be deduplicated, matched to the right patient, and reconciled into something a clinician or a data platform can use. Conversions add a third use: archiving the legacy record in a standard form once the old system is switched off.
