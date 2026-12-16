---
name: "Epic integration"
category: "Clinical interoperability"
summary: "Integrations built on Epic's published open.epic interfaces: FHIR, HL7 v2, and web services."
title: "Integrations with Epic, built on its published interfaces"
description: "Epic integration engineering on open.epic: FHIR R4 APIs, SMART on FHIR apps, backend services, HL7 v2 interfaces, and published web services, coordinated with your Epic team."
lede: "Epic publishes its integration interfaces through open.epic: FHIR APIs, HL7 v2 interface specifications, and web services. We build the systems that connect to Epic through those interfaces, and work with your certified Epic analysts on everything configured inside the record."
builds:
  - "Applications and services using Epic's FHIR R4 APIs, including backend services and SMART on FHIR launch"
  - "HL7 v2 integrations designed against Epic's published interface specifications"
  - "Integrations using Epic's published web services, registered through your organization"
  - "Data feeds from Epic into your cloud data platform using Bulk FHIR and published interfaces"
  - "Testing in Epic's public sandbox, then in your environments with your Epic team"
  - "Documentation and runbooks your Epic and integration teams can operate"
watch:
  - title: "Build inside Epic is your team's"
    text: "Certified Epic analysts own configuration inside the record. We design so the hand-offs are clear and the build requests are specific."
  - title: "Registration and approvals take time"
    text: "Client IDs, scopes, and web service activation go through your organization. We start that process on day one."
  - title: "Version differences"
    text: "Organizations on different Epic versions expose different capabilities. We confirm against each environment."
  - title: "Throughput limits"
    text: "APIs have rate and volume limits. Designs that poll heavily get throttled; we design around events and bulk export."
docs:
  - label: "open.epic"
    url: "https://open.epic.com/"
  - label: "Epic on FHIR documentation"
    url: "https://fhir.epic.com/Documentation"
  - label: "open.epic web services"
    url: "https://open.epic.com/Interface/WebServices"
  - label: "open.epic HL7 v2 interfaces"
    url: "https://open.epic.com/Clinical/HL7v2"
related: ["fhir", "hl7-v2", "oracle-health"]
---

Epic is the most widely used electronic health record in US hospitals, and every large Epic organization has a long list of systems that need to talk to it: departmental applications, research tools, patient-facing apps, payers, data platforms, and the systems of acquired organizations. Epic's open.epic program publishes the interfaces for that work, including FHIR R4 APIs, HL7 v2 interface specifications, and a catalog of web services, along with a public sandbox for development.

Our role sits outside the record. Certified Epic analysts configure Epic itself. We build and own the integrations, applications, and data flows that connect to it through the published interfaces, and we coordinate closely with the Epic team so that what each side builds fits together.
