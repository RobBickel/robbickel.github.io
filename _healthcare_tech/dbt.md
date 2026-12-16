---
name: "dbt"
category: "Data platforms"
summary: "Clinical and claims transformations as tested, documented dbt models."
title: "dbt for clinical and claims transformations"
description: "dbt engineering for healthcare data: tested, documented transformations for clinical, claims, and pharmacy data, source freshness checks, lineage, and CI."
lede: "Most healthcare data errors happen in transformation: a join that drops members, a code mapping that drifts. We build clinical and claims transformations as dbt models, with tests, documentation, and lineage, so the numbers leadership sees are traceable."
builds:
  - "dbt models for clinical, claims, eligibility, and pharmacy data"
  - "Tests on keys, relationships, accepted values, and business rules"
  - "Source freshness checks on feeds that reporting depends on"
  - "Documentation and lineage generated from the project"
  - "CI that runs models and tests before changes reach production"
  - "Standard definitions for metrics such as members, encounters, and utilization"
watch:
  - title: "Tests that never fail"
    text: "Tests written to pass prove nothing. We test the rules that actually matter to the business."
  - title: "Model sprawl"
    text: "Projects grow into hundreds of overlapping models. Layering and naming conventions keep them navigable."
  - title: "Definitions in many places"
    text: "The same metric defined in several models produces different answers. One definition, reused."
  - title: "Slow builds"
    text: "Full rebuilds on large claims tables get expensive. Incremental models need careful design."
docs:
  - label: "dbt documentation"
    url: "https://docs.getdbt.com/"
  - label: "dbt Core (open source)"
    url: "https://github.com/dbt-labs/dbt-core"
  - label: "OMOP Common Data Model"
    url: "https://ohdsi.github.io/CommonDataModel/"
related: ["snowflake", "databricks", "apache-airflow"]
---

dbt is a transformation framework that turns SQL into version-controlled, tested, and documented models, running inside platforms such as Snowflake, Databricks, and Fabric. It brings software engineering practice, including code review, testing, and CI, to the transformations that turn raw data into reporting tables.

In healthcare those transformations carry real consequences: member counts, utilization, quality measures, and risk adjustment all depend on them. dbt makes the logic visible and testable, and its lineage lets anyone trace a number back to its sources, which is often the question that matters most when results are challenged.
