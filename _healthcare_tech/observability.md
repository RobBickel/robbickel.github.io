---
name: "Observability: Datadog, Splunk, and Dynatrace"
category: "Engineering"
summary: "Monitoring, logging, and tracing for clinical and payer systems, without leaking PHI."
title: "Observability for clinical and payer systems, without leaking PHI"
description: "Observability engineering for healthcare: Datadog, Splunk, Dynatrace, and OpenTelemetry for applications, interfaces, and data pipelines, with alerting tied to service levels and PHI kept out of telemetry."
lede: "When an interface or pipeline fails, the question is who knows first. We instrument applications, integrations, and data pipelines with Datadog, Splunk, Dynatrace, or OpenTelemetry, tie alerts to service levels, and keep PHI out of the telemetry."
builds:
  - "Instrumentation with OpenTelemetry and your observability platform"
  - "Interface and pipeline monitoring: volumes, latency, errors, and silent stops"
  - "Alerts tied to service levels, routed to named responders"
  - "Dashboards for operations and for leadership"
  - "Log scrubbing and field controls so PHI stays out of telemetry"
  - "Runbooks linked from every critical alert"
watch:
  - title: "PHI in logs"
    text: "Application logs and traces can capture patient data. Scrubbing and field controls belong in the design."
  - title: "Alert fatigue"
    text: "Too many alerts train people to ignore them. Every alert should demand an action."
  - title: "Monitoring the platform, not the flow"
    text: "Healthy servers can still carry a stalled interface. Monitor the business flow too."
  - title: "Cost by volume"
    text: "Ingestion-priced platforms get expensive. Sampling and retention need tuning."
docs:
  - label: "OpenTelemetry documentation"
    url: "https://opentelemetry.io/docs/"
  - label: "Datadog documentation"
    url: "https://docs.datadoghq.com/"
  - label: "Splunk documentation"
    url: "https://help.splunk.com/"
  - label: "Dynatrace documentation"
    url: "https://docs.dynatrace.com/"
related: ["kafka", "hipaa-cloud", "hl7-v2"]
---

Observability platforms such as Datadog, Splunk, and Dynatrace collect metrics, logs, and traces from applications and infrastructure, and OpenTelemetry provides an open standard for instrumenting them. In healthcare they are how operations teams find out that an interface has stopped, a pipeline is late, or an API is failing.

Two things make healthcare observability different. The signals that matter are often business flows, such as results not arriving or claims not posting, rather than server health. And telemetry can easily capture PHI, so scrubbing, field controls, and access to the observability platform itself need the same care as the systems being watched.
