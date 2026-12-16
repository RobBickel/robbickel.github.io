---
name: "Microsoft Fabric healthcare data solutions"
category: "Data platforms"
summary: "Fabric's healthcare data solutions for FHIR, DICOM, and OMOP data, with Power BI on top."
title: "Microsoft Fabric healthcare data solutions, built and owned"
description: "Microsoft Fabric engineering for healthcare: healthcare data solutions for FHIR, DICOM, and OMOP data, OneLake, Power BI, capacity management, and governance."
lede: "Microsoft Fabric's healthcare data solutions bring FHIR, imaging, and OMOP data into OneLake for analytics and Power BI. We implement and run them, manage capacity, and govern access, so the platform serves clinicians and analysts rather than surprising finance."
builds:
  - "Healthcare data solutions setup for FHIR and clinical data ingestion"
  - "DICOM imaging metadata and OMOP transformations in OneLake"
  - "Lakehouse and warehouse layers that Power BI reports can rely on"
  - "Capacity sizing, monitoring, and workload separation"
  - "Workspace, item, and data access governance for PHI"
  - "Pipelines and notebooks under source control with deployment pipelines"
watch:
  - title: "Shared capacity contention"
    text: "Every Fabric workload shares capacity. Heavy engineering jobs can slow executive reports."
  - title: "Licensing thresholds"
    text: "Power BI viewer licensing changes at larger capacities. The choice affects total cost."
  - title: "Workspace sprawl"
    text: "Self-service creates workspaces faster than governance. A structure prevents PHI from spreading."
  - title: "Preview features in production"
    text: "New capabilities arrive in preview. Production designs should rely on generally available features."
docs:
  - label: "Healthcare data solutions in Microsoft Fabric"
    url: "https://learn.microsoft.com/industry/healthcare/healthcare-data-solutions/overview"
  - label: "Microsoft Fabric documentation"
    url: "https://learn.microsoft.com/fabric/"
  - label: "OMOP Common Data Model"
    url: "https://ohdsi.github.io/CommonDataModel/"
related: ["azure-health-data-services", "omop", "databricks"]
---

Microsoft Fabric is an analytics platform that brings data engineering, warehousing, real-time analytics, and Power BI together on OneLake, billed through shared capacity. Its healthcare data solutions add prebuilt capabilities for healthcare data, including ingesting FHIR data, imaging metadata from DICOM, and transforming clinical data into the OMOP Common Data Model.

For organizations already invested in Microsoft and Power BI, Fabric can shorten the path from clinical data to reporting. The ownership questions are familiar ones: capacity shared by every workload, governance that keeps PHI where it belongs, and source control and deployment discipline for pipelines that started as self-service.
