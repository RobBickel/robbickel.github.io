---
name: "Mirth Connect and Open Integration Engine"
category: "Integration platforms"
summary: "Mirth channel engineering, licensing decisions after 4.6, and migrations to the Open Integration Engine."
title: "Mirth Connect after the license change: decide, migrate, and own it"
description: "Mirth Connect engineering: channel development, the version 4.6 commercial license decision, migration to the open-source Open Integration Engine fork or another engine, and monitoring."
lede: "Mirth Connect moved to a commercial-only license with version 4.6 in March 2025, leaving many hospitals on an unpatched open-source release. We help you decide between licensing, the open-source Open Integration Engine fork, or another engine, then migrate and own the channels."
builds:
  - "An inventory of every Mirth channel, its purpose, volume, and dependencies"
  - "A license decision: commercial Mirth, the Open Integration Engine, or another engine"
  - "Channel migrations with parallel runs and message-level comparison"
  - "Channel development: HL7 v2, FHIR, X12, database, and file integrations"
  - "Transformers and filters rewritten for clarity, with tests"
  - "Monitoring, alerting, and runbooks for every critical channel"
watch:
  - title: "Running unpatched"
    text: "Version 4.5.2 is the last open-source release. Staying on it indefinitely accumulates security risk."
  - title: "JavaScript sprawl"
    text: "Channel transformers often hold large amounts of undocumented script. Migrations surface it."
  - title: "Licensing costs at scale"
    text: "Commercial pricing depends on volume and deployment. The decision needs real numbers on both sides."
  - title: "Big-bang migrations"
    text: "Moving every channel at once concentrates risk. Phased migration with parallel runs is safer."
docs:
  - label: "NextGen: Mirth Connect licensing change"
    url: "https://www.nextgen.com/blog/industry-news/a-new-era-for-mirth-connect-by-nextgen-healthcare"
  - label: "Mirth Connect open-source repository (through 4.5.2)"
    url: "https://github.com/nextgenhealthcare/connect"
  - label: "HL7 International standards library"
    url: "https://www.hl7.org/implement/standards/"
related: ["hl7-v2", "intersystems-iris-for-health", "kafka"]
---

Mirth Connect has long been one of the most widely used integration engines in healthcare, especially for HL7 v2 channels between EHRs and departmental systems. With version 4.6, released in March 2025, NextGen moved it from a dual open-source and commercial model to a commercial-only license. Version 4.5.2 remains the last open-source release, and community forks, including the Open Integration Engine, continue from it.

That leaves many organizations with a decision they did not plan for: license the commercial product, move to a fork, or migrate to another engine. Whichever path you choose, the work starts with an honest inventory of the channels, because most Mirth estates have grown well beyond what anyone has documented.
