---
name: "Rhapsody"
category: "Integration engines"
summary: "Rhapsody routes, communication points, and filters, built, documented, upgraded, and monitored."
title: "Rhapsody integration, built and kept supportable"
description: "Rhapsody integration engine engineering: route and communication point development, JavaScript and mapping filters, upgrades, interface inventories, and monitoring, under your Rhapsody license."
lede: "Rhapsody runs integration for hospitals, health information exchanges, and labs. We build routes and communication points, document the filters and mappings behind them, keep the engine current, and make sure failures reach a person."
builds:
  - "New routes and communication points for HL7 v2, FHIR, X12, and file integrations"
  - "Mapping and JavaScript filters, tested and documented"
  - "Configuration documentation generated and kept with the work"
  - "Upgrades planned and regression tested against every route"
  - "An interface inventory with partners, volumes, and dependencies"
  - "Monitoring, alerting, and runbooks for critical routes"
watch:
  - title: "Script inside filters"
    text: "Business logic hidden in JavaScript filters is easy to break. We test it before changing it."
  - title: "Routes nobody owns"
    text: "Routes built for past projects keep running unattended. Each needs an owner or a retirement date."
  - title: "Engine consolidation"
    text: "Organizations often run Rhapsody next to another engine after an acquisition. Consolidation needs a plan."
  - title: "Upgrade regression"
    text: "Upgrades change behavior in subtle ways. Every critical route needs a regression test."
docs:
  - label: "Rhapsody Integration Engine"
    url: "https://rhapsody.health/solutions/integration/rhapsody/"
  - label: "Rhapsody support"
    url: "https://rhapsody.health/support/"
  - label: "HL7 FHIR R4 specification"
    url: "https://hl7.org/fhir/R4/"
related: ["infor-cloverleaf", "epic-bridges", "meditech"]
access: "client"
access_note: "Rhapsody provides product documentation to customers through its support site. We work in your Rhapsody environment under your license, access, and change control."
---

Rhapsody is a healthcare integration engine used by hospitals, health information exchanges, laboratories, and health IT vendors. Messages flow through routes made of communication points and filters, with mapping and JavaScript filters handling transformation, and a development kit for custom connectivity. Rhapsody Health also owns the Corepoint engine.

As with any engine, the risk sits in what has accumulated: routes built for past projects, logic hidden in filters, and upgrades put off. We take on new integration work and the upkeep together, documenting each route and keeping the engine on a supported version.
