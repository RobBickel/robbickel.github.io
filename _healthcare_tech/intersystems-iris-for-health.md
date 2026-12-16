---
name: "InterSystems IRIS for Health"
category: "Integration platforms"
summary: "Interoperability productions, FHIR servers, and HealthShare integrations on InterSystems."
title: "InterSystems IRIS for Health and HealthShare, built and kept current"
description: "InterSystems engineering for healthcare: IRIS for Health interoperability productions, FHIR server, HL7 v2 and X12 routing, HealthShare Health Connect, upgrades, and monitoring."
lede: "InterSystems IRIS for Health and HealthShare sit at the center of many health systems' integration estates. We build and maintain interoperability productions, FHIR services, and message routing on them, and keep the platform current."
builds:
  - "Interoperability productions for HL7 v2, FHIR, X12, and file-based integrations"
  - "FHIR server implementations and FHIR facades over existing data on IRIS for Health"
  - "Message transformations, routing rules, and lookup tables, documented and version controlled"
  - "HealthShare Health Connect integrations and migrations"
  - "Platform upgrades planned and tested against every production"
  - "Monitoring, alerting, and runbooks for production queues and error states"
watch:
  - title: "Productions as tribal knowledge"
    text: "Business rules live in routing and transformation classes that few people can read. We document and test them."
  - title: "Upgrades deferred too long"
    text: "Skipping versions makes upgrades risky. A regular cadence keeps them routine."
  - title: "Source control discipline"
    text: "Changes made directly in production drift from what is recorded. We bring productions under version control."
  - title: "Queue backlogs"
    text: "Stalled queues during downtime can flood downstream systems on recovery. Recovery needs a plan."
docs:
  - label: "InterSystems documentation"
    url: "https://docs.intersystems.com/"
  - label: "InterSystems Developer Community"
    url: "https://community.intersystems.com/"
  - label: "HL7 FHIR R4 specification"
    url: "https://hl7.org/fhir/R4/"
related: ["hl7-v2", "fhir", "mirth-connect"]
---

InterSystems IRIS for Health is a data platform with built-in healthcare interoperability: productions that route and transform HL7 v2, FHIR, X12, and other formats, and a native FHIR server. HealthShare builds on it with integration and record products such as Health Connect. InterSystems publishes its documentation openly and offers a community edition for development.

Many health systems and health information exchanges run critical integration on InterSystems, often built up over years. The work we take on is the ongoing engineering: new productions, FHIR services, transformations brought under source control, upgrades done on schedule, and monitoring that catches stalled queues before the clinical systems notice.
