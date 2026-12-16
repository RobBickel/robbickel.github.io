---
layout: landing
permalink: /data-platforms/
persona: data
service: "Data platform ownership"
title: "Your reports run on pipelines. Someone has to own them."
description: "After-build ownership for data platforms: Apache Airflow, ELT and integration pipelines, Databricks, and Palantir Foundry, as well as Snowflake and Microsoft Fabric. Monitored, tested, upgraded, documented, and kept within budget."
eyebrow: "Data platform ownership"
lede: "The platform got built. Now the numbers leadership relies on depend on pipelines, schedules, connectors, and definitions that have to be right every morning. We take after-build ownership of your data platform, so failures are caught before the business notices, upgrades happen on schedule, and the bill stays under control."
cta: "Tell us about your data platform"
pains_title: "What an unowned data platform looks like"
pains:
  - title: "The morning numbers are wrong"
    text: "A source system changed a field overnight, a load failed quietly, and the 9 a.m. meeting found out first."
  - title: "The orchestrator nobody upgrades"
    text: "Airflow 2 reached end of life in April 2026, and the DAGs that run the business are still on it."
  - title: "Connectors that drift"
    text: "ELT syncs fail, or silently drop columns, when a source API or schema changes, and nobody is watching."
  - title: "A bill that only goes up"
    text: "Consumption on Databricks, Snowflake, or Fabric grows every month, and nobody can say which workloads drive it."
  - title: "Two reports, two answers"
    text: "Revenue, margin, and active customer mean different things in different places, and leadership stops trusting both."
  - title: "Built by someone who has moved on"
    text: "The engineer or consultant who designed the platform is gone, and the documentation is a handful of diagrams."
approach_title: "Baseline. Stabilize. Own."
steps:
  - name: "Baseline"
    text: "Map every source, pipeline, schedule, and report to the business capabilities that depend on them, and record who owns each one, what it costs to run, and where it fails."
  - name: "Stabilize"
    text: "Move pipeline and orchestration code into your repositories with tests, put monitoring and data-quality checks on the critical paths, bring access and keys into your company's custody, and clear the overdue upgrades."
  - name: "Own"
    text: "After-build ownership at a service level matched to each capability's importance: monitoring and response, upgrades, cost control, access reviews, documentation, and change management for every pipeline and definition."
platforms_eyebrow: "Platform by platform"
platforms_title: "The ownership is the same. What it touches depends on the platform."
platforms_intro: "A managed service runs the infrastructure. The pipelines, schedules, models, and definitions your business depends on are still yours to own. Here is what that covers on four common platforms."
platforms:
  - name: "Apache Airflow"
    text: "Self-hosted, or managed on Amazon MWAA, Google Cloud Composer, Astronomer, or inside Microsoft Fabric. A managed offering takes on the servers. The DAGs, and everything they run, stay with you."
    items:
      - "DAGs in your repository, tested and deployed through a pipeline, never edited on a server"
      - "The Airflow 2 to 3 migration, planned and run as a governed change"
      - "Provider packages and Python dependencies kept current"
      - "Connections and variables in a secrets backend, not scattered through the metadata database"
      - "Failure alerting, retries, and a runbook for every critical DAG"
      - "Scheduler, worker, and metadata database health on self-hosted deployments"
  - name: "Integration and ELT pipelines"
    text: "Managed connectors such as Fivetran and Airbyte, Azure Data Factory and Fabric pipelines, AWS Glue, dbt transformations in the warehouse, and the custom integrations that move data between your CRM, ERP, and billing systems."
    items:
      - "Schema and API changes in source systems caught before they break reports"
      - "Failed and late syncs alerted on, with freshness checks on the sources that matter"
      - "dbt models in version control, with tests on the models leadership's numbers come from"
      - "Connector usage watched against pricing, and syncs nobody reads retired"
      - "System-to-system integrations monitored end to end, not just at each end"
      - "Self-hosted connector platforms upgraded on schedule"
  - name: "Databricks"
    text: "Workspaces, jobs, and pipelines on AWS, Azure, or Google Cloud. Databricks gives you the most control over compute, and the most ownership that comes with it."
    items:
      - "Jobs and pipelines deployed as code with Databricks Asset Bundles and CI"
      - "Unity Catalog permissions and lineage, including the move off the legacy Hive metastore"
      - "Cluster policies, and Databricks Runtime upgrades ahead of end of support"
      - "DBU spend tracked by workload from the billing system tables, with budgets and alerts"
      - "Delta table maintenance: optimization, vacuum, and retention"
      - "Notebook code moved into tested, reviewable repositories"
  - name: "Palantir Foundry"
    text: "Pipelines, the Ontology, and the applications built on it. Palantir runs the platform. The transforms, object types, and apps your teams built on it are yours to own."
    items:
      - "Pipeline Builder pipelines and Code Repositories transforms reviewed, owned, and kept on supported library versions"
      - "Schedules and data health checks on the datasets operations depends on"
      - "Ontology object types, links, and actions changed under review, with the Workshop apps that use them tested"
      - "Data Connection sources and on-premises agents monitored and kept current"
      - "Permissions, markings, and project access reviewed on a schedule"
      - "AIP logic and other AI-driven workflows documented, versioned, and evaluated"
deliverables_title: "A platform the business can rely on"
deliverables:
  - {icon: "sitemap", title: "Data platform map", text: "Every source, pipeline, schedule, and report, mapped to the business capabilities that depend on them."}
  - {icon: "heartbeat", title: "Monitoring that reaches a person", text: "Failed loads, late data, and broken schedules alerted to a named engineer, with a runbook for each."}
  - {icon: "check-square-o", title: "Data quality checks", text: "Freshness, volume, and validity tests on the pipelines leadership's numbers come from."}
  - {icon: "code-fork", title: "Pipelines as code", text: "Transformations and orchestration in your repositories, reviewed, tested, and deployed through a pipeline."}
  - {icon: "wrench", title: "Upgrades on schedule", text: "Airflow, runtimes, connectors, and libraries kept current, with migrations planned rather than forced."}
  - {icon: "line-chart", title: "Cost under control", text: "Consumption tracked by workload, with budgets, alerts, and a monthly review of what drives the bill."}
  - {icon: "key", title: "Access in your custody", text: "Service accounts, tokens, and permissions held in your company's name and reviewed on a schedule."}
  - {icon: "book", title: "One meaning per metric", text: "Agreed definitions for the numbers that matter, and documentation that lets anyone operate the platform."}
fit:
  - "Leadership reviews numbers every week that come out of a data platform"
  - "It runs on Airflow, ELT connectors, Databricks, Palantir Foundry, Snowflake, or Microsoft Fabric"
  - "The person or firm that built it has moved on, or is about to"
  - "Failures, upgrades, or the bill are arriving faster than anyone can deal with them"
reading_title: "How we think about data platform costs and ownership"
reading:
  - title: "The Real Cost of a Data Platform"
    url: "/blog/data-platform-costs-level-1-vs-level-2/"
    text: "The vendor bill and the fully loaded cost of the team that runs it, worked through with two examples."
  - title: "Snowflake vs Databricks vs Microsoft Fabric, and Where Airflow Fits"
    url: "/blog/snowflake-vs-databricks-vs-microsoft-fabric-vs-airflow/"
    text: "Three platforms and an orchestrator, compared on who runs them, what they cost to run, and what it takes to leave."
  - title: "Is Your Reporting Querying the Wrong Layer?"
    url: "/blog/is-your-reporting-querying-the-wrong-layer/"
    text: "Why reports that query the wrong layer get slower and more expensive, and how a serving layer fixes both."
faq:
  - q: "Who actually does the work?"
    a: "I lead every engagement personally and I'm responsible for the outcome: direction, priorities, and hands-on work on architecture and the riskiest changes. You're consulted on decisions and informed at every step. Our onshore and nearshore engineers are accountable for supporting you, handling implementation and day-to-day coverage in U.S.-aligned time zones, with knowledge shared so nothing depends on one person."
  - q: "Do you only work with these platforms?"
    a: "No. Airflow, ELT pipelines, Databricks, and Palantir Foundry are covered in the most detail here. The same ownership model applies to Snowflake, Microsoft Fabric, and the custom integrations between your business systems."
  - q: "Will you rebuild our platform?"
    a: "Rarely. Most platforms need ownership, tests, and a cleanup of pipelines nobody reads, not a new engine. If a platform is oversized for your data, we'll say so plainly, and show you the numbers."
  - q: "Can we start with an assessment?"
    a: "Yes. A fixed-scope baseline maps the platform, its pipelines, and what depends on them, and ranks what to fix first. It can run on its own or as part of a software portfolio audit."
  - q: "How is it structured?"
    a: "Under one enterprise service agreement, with a statement of work for ongoing ownership and separate ones for migrations such as Airflow 2 to 3 or a Unity Catalog move, invoiced monthly."
---
