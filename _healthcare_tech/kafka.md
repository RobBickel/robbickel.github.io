---
name: "Kafka and Confluent"
category: "Integration platforms"
summary: "Event streaming for clinical, claims, and operational events, with schemas, governance, and monitoring."
title: "Event streaming for healthcare on Kafka and Confluent"
description: "Apache Kafka and Confluent engineering for healthcare: streaming ADT and clinical events, claims and authorization events, change data capture, schema governance, and PHI controls."
lede: "Real-time operations, from bed management to prior authorization status, depend on events moving as they happen. We build event streaming on Apache Kafka and Confluent, with schemas, access controls, and monitoring suited to PHI."
builds:
  - "Streaming of ADT, order, and result events from HL7 v2 and FHIR sources"
  - "Claims, authorization, and eligibility event streams for health plans"
  - "Change data capture from operational databases with Kafka Connect"
  - "Schema Registry governance for event contracts"
  - "Topic-level access control, encryption, and retention suited to PHI"
  - "Consumer lag, throughput, and failure monitoring with runbooks"
watch:
  - title: "Events without contracts"
    text: "Without schemas, every producer change breaks consumers. Schema governance comes first."
  - title: "PHI retention"
    text: "Topics retain data by default. Retention and compaction have to match your policies."
  - title: "Ordering and duplicates"
    text: "Clinical events need ordering guarantees and idempotent consumers. Design for redelivery."
  - title: "Operational load"
    text: "Self-managed clusters need capacity, upgrades, and on-call. Managed services trade cost for that work."
docs:
  - label: "Apache Kafka documentation"
    url: "https://kafka.apache.org/documentation/"
  - label: "Confluent documentation"
    url: "https://docs.confluent.io/"
  - label: "HL7 FHIR R4 specification"
    url: "https://hl7.org/fhir/R4/"
related: ["hl7-v2", "databricks", "observability"]
---

Apache Kafka is a distributed event streaming platform; Confluent offers a managed service and tooling around it, including Schema Registry and connectors. Instead of point-to-point messages, systems publish events to topics, and any number of consumers can read them in order, in real time or later.

In healthcare, streaming turns operational data into something many systems can use at once: admissions and transfers for capacity management, results for clinical alerts, claims and authorization events for member and provider portals, and change data capture into analytics. Because the events often carry PHI, schema contracts, access control, and retention need as much attention as throughput.
