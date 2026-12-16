---
name: "TEFCA, Carequality, and CommonWell"
category: "Clinical interoperability"
summary: "National network exchange: TEFCA through QHINs, Carequality, and CommonWell, connected and governed."
title: "National network exchange through TEFCA, Carequality, and CommonWell"
description: "Connecting to national health information networks: TEFCA exchange through a QHIN, Carequality, CommonWell, document query and retrieval, and the workflows around them."
lede: "Outside records now arrive through national networks: TEFCA, Carequality, and CommonWell. We connect systems to them through your participation, handle query, retrieval, and patient matching, and turn what comes back into data clinicians and analysts can use."
builds:
  - "Connectivity to TEFCA through your Qualified Health Information Network"
  - "Carequality and CommonWell query, retrieve, and record-locator workflows"
  - "Patient matching and consent handling for network queries"
  - "Processing of retrieved documents and FHIR data into your platforms"
  - "Exchange purpose and policy handling, documented for compliance review"
  - "Monitoring of query volumes, failures, and response times"
watch:
  - title: "Exchange purpose matters"
    text: "TEFCA defines specific exchange purposes, each with its own rules. Requests have to carry the right one."
  - title: "Matching drives everything"
    text: "A query only returns records the networks can match to your patient. Demographic quality decides the result."
  - title: "Volume without value"
    text: "Networks can return large volumes of overlapping documents. Downstream processing needs deduplication."
  - title: "Participation comes first"
    text: "Connecting requires participation through a QHIN or network member, with its own agreements and onboarding."
docs:
  - label: "TEFCA overview (ASTP/ONC)"
    url: "https://www.healthit.gov/topic/interoperability/policy/trusted-exchange-framework-and-common-agreement-tefca"
  - label: "TEFCA RCE (Sequoia Project)"
    url: "https://rce.sequoiaproject.org/"
  - label: "Carequality"
    url: "https://carequality.org/"
  - label: "CommonWell specification"
    url: "https://www.commonwellalliance.org/specification"
related: ["c-cda", "patient-identity-empi", "fhir"]
---

Health information increasingly moves through national networks rather than point-to-point connections. Carequality and CommonWell connect most US EHRs for document query and retrieval. TEFCA, the Trusted Exchange Framework and Common Agreement, adds a federally backed layer: organizations exchange through Qualified Health Information Networks (QHINs) under common rules for specific exchange purposes such as treatment, payment, and individual access.

The specifications are public, and participation runs through a network member or QHIN. The engineering work is in what surrounds the connection: matching patients reliably, attaching the right exchange purpose and consent, processing what comes back, and monitoring volume and failures so the exchange stays useful rather than noisy.
