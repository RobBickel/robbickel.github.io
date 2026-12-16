---
name: "Terraform"
category: "Engineering"
summary: "Infrastructure as code for healthcare cloud environments, with policy checks and drift control."
title: "Terraform infrastructure as code for regulated cloud"
description: "Terraform engineering for healthcare: infrastructure as code for Azure, AWS, and Google Cloud, reusable modules, policy as code, state management, and drift detection."
lede: "In a regulated environment, infrastructure built by hand is infrastructure you cannot prove. We build cloud environments with Terraform, as reviewed code with policy checks, so every change is recorded and every environment can be rebuilt."
builds:
  - "Reusable modules for landing zones, networks, data platforms, and workloads"
  - "Plans reviewed in pull requests and applied from a pipeline"
  - "Policy as code that blocks non-compliant changes before they apply"
  - "Remote state with locking and access control"
  - "Drift detection and reconciliation"
  - "A licensing decision between Terraform and the OpenTofu fork"
watch:
  - title: "Changes outside code"
    text: "Console changes drift from the code and get overwritten later. Detection keeps both honest."
  - title: "State holds secrets"
    text: "State files can contain sensitive values. Storage and access need protection."
  - title: "Module sprawl"
    text: "Copied modules diverge. Versioned shared modules keep environments consistent."
  - title: "Licensing"
    text: "Terraform moved to the Business Source License in 2023, and OpenTofu continued as an open fork. The choice is worth making deliberately."
docs:
  - label: "Terraform documentation"
    url: "https://developer.hashicorp.com/terraform/docs"
  - label: "OpenTofu documentation"
    url: "https://opentofu.org/docs/"
  - label: "Microsoft HIPAA and HITECH offering"
    url: "https://learn.microsoft.com/azure/compliance/offerings/offering-hipaa-us"
related: ["hipaa-cloud", "kubernetes", "observability"]
---

Terraform defines cloud infrastructure as code: networks, accounts, databases, clusters, and permissions described in configuration files and applied through a plan that shows exactly what will change. It works across Azure, AWS, Google Cloud, and hundreds of other services.

For healthcare organizations, infrastructure as code is as much a compliance tool as an engineering one. Every change is reviewed, recorded, and repeatable, policy checks can stop a non-compliant change before it happens, and environments can be rebuilt from source after an incident.
