---
name: "HL7 v2"
category: "Clinical interoperability"
summary: "ADT, orders, results, scheduling, and charge interfaces, built, documented, and monitored."
title: "HL7 v2 interfaces that are documented, monitored, and owned"
description: "HL7 v2 interface engineering for health systems: ADT, ORM, ORU, SIU, MDM, and DFT feeds, conversions, interface inventories, and monitoring."
lede: "Most of a hospital still runs on HL7 v2: admissions, orders, results, schedules, and charges moving between the EHR and dozens of departmental systems. We build and rework those interfaces, document every one, and make sure someone is alerted when a feed stops."
builds:
  - "New interfaces for ADT, orders (ORM/OML), results (ORU), scheduling (SIU), documents (MDM), and charges (DFT)"
  - "Interface specifications written from the sending and receiving systems' published documentation"
  - "Mapping and translation between v2 versions, Z-segments, and local code sets"
  - "Interim feeds that keep labs, imaging, and devices connected during an EHR conversion"
  - "An interface inventory: every feed, its trading partner, volume, owner, and downstream dependencies"
  - "Monitoring for queue depth, NAKs, and silent stops, with a runbook for each critical feed"
watch:
  - title: "Z-segments nobody remembers"
    text: "Local extensions carry business logic that was never written down. We document them before anything is changed."
  - title: "Acknowledgements that hide failures"
    text: "An ACK only says a message arrived. We monitor application-level errors and volumes against normal patterns."
  - title: "Code set drift"
    text: "Order codes, locations, and providers change on one side first. Mapping tables need owners and a change process."
  - title: "Cutovers without a fallback"
    text: "Every interface move during a conversion needs a parallel run and a way back."
docs:
  - label: "HL7 International standards library (HL7 v2.x)"
    url: "https://www.hl7.org/implement/standards/"
  - label: "Epic HL7 v2 interfaces on open.epic"
    url: "https://open.epic.com/Clinical/HL7v2"
  - label: "Oracle Health Millennium Platform APIs"
    url: "https://docs.oracle.com/en/industries/health/millennium-platform-apis"
related: ["fhir", "mirth-connect", "intersystems-iris-for-health"]
---

HL7 v2 is the message standard behind most real-time traffic inside a hospital. When a patient is registered, an ADT message tells the lab, pharmacy, radiology, and bedside systems. Orders flow out as ORM or OML messages, results flow back as ORU, and charges move to billing as DFT. FHIR is growing, but v2 interfaces still carry the operational load, and a large health system runs hundreds of them.

Those interfaces accumulate the same way any software does: built for a project, extended with local segments, and left running long after the people who built them have moved on. Acquisitions multiply them, and EHR conversions put every one of them in play at once. The work is less about the standard itself than about knowing what each feed does, who depends on it, and what happens when it stops.
