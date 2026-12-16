---
name: "Kubernetes"
category: "Engineering"
summary: "AKS, EKS, and GKE for healthcare workloads: FHIR servers, integration engines, and services."
title: "Kubernetes for healthcare workloads on AKS, EKS, and GKE"
description: "Kubernetes engineering for healthcare: AKS, EKS, and GKE clusters for FHIR servers, integration engines, and application services, with security controls, upgrades, and monitoring suited to PHI."
lede: "Kubernetes runs more healthcare software every year, from FHIR servers to containerized integration engines. We build and operate clusters on AKS, EKS, and GKE with the security controls PHI needs, and keep them upgraded."
builds:
  - "Cluster design on AKS, EKS, or GKE, built from code"
  - "Network policies, workload identity, and pod security standards"
  - "Secrets from a vault through the CSI driver, not in manifests"
  - "Image scanning and admission policies in the deployment pipeline"
  - "Version upgrades on a schedule, tested before production"
  - "Monitoring, logging, and runbooks for workloads and the cluster itself"
watch:
  - title: "Upgrade debt"
    text: "Kubernetes versions reach end of support quickly. Deferred upgrades become forced ones."
  - title: "Flat networks"
    text: "Without network policies, any compromised workload can reach PHI services."
  - title: "Secrets in manifests"
    text: "Credentials in configuration files end up in repositories. A vault keeps them out."
  - title: "Stateful workloads"
    text: "Databases and queues on Kubernetes need backup and recovery designed in."
docs:
  - label: "Kubernetes documentation"
    url: "https://kubernetes.io/docs/"
  - label: "Azure Kubernetes Service documentation"
    url: "https://learn.microsoft.com/azure/aks/"
  - label: "Amazon EKS documentation"
    url: "https://docs.aws.amazon.com/eks/"
  - label: "Google Kubernetes Engine documentation"
    url: "https://cloud.google.com/kubernetes-engine/docs"
related: ["hipaa-cloud", "terraform", "observability"]
---

Kubernetes is the standard platform for running containerized applications, available as managed services on Azure (AKS), AWS (EKS), and Google Cloud (GKE). Healthcare organizations increasingly run FHIR servers, integration engines, APIs, and internal applications on it.

Managed Kubernetes takes care of the control plane, not of how clusters are secured and run. PHI workloads need network isolation, workload identity, secrets from a vault, scanned images, and backups for anything stateful, and the clusters themselves need regular upgrades as versions reach end of support.
