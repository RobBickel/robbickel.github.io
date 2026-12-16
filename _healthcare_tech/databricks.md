---
name: "Databricks"
category: "Data platforms"
summary: "Clinical, claims, and research data on Databricks, governed with Unity Catalog."
title: "Databricks for clinical, claims, and research data"
description: "Databricks engineering for health systems, payers, and PBMs: lakehouse pipelines for clinical and claims data, Unity Catalog governance for PHI, Delta Lake, and cost control."
lede: "Databricks gives healthcare data teams one platform for engineering, analytics, and machine learning, and with it a lot to own. We build and run clinical and claims pipelines on it, govern PHI with Unity Catalog, and keep the bill explainable."
builds:
  - "Ingestion of EHR, claims, pharmacy, and device data into Delta Lake"
  - "Unity Catalog permissions, lineage, and column-level controls for PHI"
  - "Jobs and pipelines deployed as code, with tests and CI"
  - "Curated layers that reporting and quality measures can rely on"
  - "Machine learning data preparation with de-identification where required"
  - "DBU spend tracked by workload, with budgets and alerts"
watch:
  - title: "PHI in the wrong layer"
    text: "Raw data copied into shared workspaces spreads PHI. Access belongs in Unity Catalog, by design."
  - title: "Notebooks in production"
    text: "Production logic in notebooks is hard to review and test. We move it into repositories."
  - title: "Cost without attribution"
    text: "Consumption grows quietly. Workload-level tracking shows which pipelines drive it."
  - title: "Runtime end of support"
    text: "Databricks Runtime versions reach end of support. Upgrades belong on a schedule."
docs:
  - label: "Databricks documentation"
    url: "https://docs.databricks.com/"
  - label: "Unity Catalog"
    url: "https://docs.databricks.com/en/data-governance/unity-catalog/index.html"
  - label: "Delta Lake"
    url: "https://docs.delta.io/"
related: ["snowflake", "omop", "digital-quality-measures"]
---

Databricks is a lakehouse platform built on Apache Spark and Delta Lake, combining data engineering, SQL analytics, and machine learning in one environment, with Unity Catalog providing governance, permissions, and lineage. Health systems, health plans, and pharmacy benefit managers use it to bring clinical, claims, and pharmacy data together at a scale traditional warehouses struggle with.

Its flexibility is also its ownership burden. Clusters, jobs, runtimes, permissions, and notebook code all need care, and PHI makes governance non-negotiable. The engineering that matters most is the unglamorous part: pipelines as tested code, access designed in Unity Catalog, and spend that leadership can trace to the workloads behind it.
