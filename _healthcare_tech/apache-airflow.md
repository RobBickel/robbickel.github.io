---
name: "Apache Airflow"
category: "Data platforms"
summary: "Orchestration for healthcare data pipelines, including the Airflow 2 to 3 migration."
title: "Apache Airflow orchestration for healthcare data, upgraded and owned"
description: "Apache Airflow engineering for healthcare: DAGs for clinical and claims pipelines, the Airflow 2 to 3 migration, managed Airflow on MWAA, Cloud Composer, and Astronomer, and monitoring."
lede: "Airflow schedules the pipelines that feed quality reporting, risk adjustment, and operational dashboards. We build and maintain DAGs as tested code, run the Airflow 2 to 3 migration, and make sure a failed run reaches a person before it reaches a report."
builds:
  - "DAGs for clinical, claims, and pharmacy pipelines, in your repository with tests"
  - "The Airflow 2 to 3 migration, planned and run as a governed change"
  - "Managed deployments on Amazon MWAA, Google Cloud Composer, or Astronomer"
  - "Connections and secrets in a secrets backend"
  - "Data-aware scheduling between pipelines"
  - "Failure alerting and runbooks for every critical DAG"
watch:
  - title: "Airflow 2 is end of life"
    text: "Deployments still on Airflow 2 need the migration planned, not deferred."
  - title: "Business logic in DAGs"
    text: "Transformation code inside DAG files is hard to test. Orchestration and logic belong apart."
  - title: "Credentials in the metadata database"
    text: "Connections stored in Airflow itself spread secrets. A secrets backend keeps them controlled."
  - title: "Silent partial failures"
    text: "A DAG that succeeds with missing data is worse than one that fails. Data checks belong in the run."
docs:
  - label: "Apache Airflow documentation"
    url: "https://airflow.apache.org/docs/"
  - label: "Amazon MWAA documentation"
    url: "https://docs.aws.amazon.com/mwaa/"
  - label: "Google Cloud Composer documentation"
    url: "https://cloud.google.com/composer/docs"
related: ["dbt", "databricks", "fivetran"]
---

Apache Airflow is the most widely used open-source workflow orchestrator for data pipelines. Pipelines are defined as Python DAGs, and Airflow schedules, retries, and records each run. It runs self-hosted or as a managed service on Amazon MWAA, Google Cloud Composer, or Astronomer.

Airflow 2 has reached end of life, so many healthcare data teams face a major-version migration on top of their day-to-day pipeline work. The deeper issue is ownership: DAGs written by one engineer, secrets stored inside Airflow, and failures that surface as wrong numbers in a meeting rather than as alerts.
