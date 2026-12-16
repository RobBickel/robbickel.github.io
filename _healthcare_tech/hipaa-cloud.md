---
name: "HIPAA-aligned cloud on Azure, AWS, and Google Cloud"
category: "Engineering"
summary: "Landing zones, guardrails, and evidence for PHI workloads on Azure, AWS, and Google Cloud."
title: "Cloud foundations for PHI on Azure, AWS, and Google Cloud"
description: "HIPAA-aligned cloud engineering: landing zones, guardrails, encryption, logging, and evidence for PHI workloads on Azure, AWS, and Google Cloud, aligned to HITRUST controls."
lede: "Every cloud provider offers a business associate agreement and a list of eligible services, and leaves the rest to you. We build the landing zones, guardrails, and evidence that make PHI workloads defensible on Azure, AWS, and Google Cloud."
builds:
  - "Landing zones with account, subscription, or project structure for PHI"
  - "Guardrails with Azure Policy, AWS Organizations controls, and Google Cloud organization policies"
  - "Encryption, key management, and private networking by default"
  - "Centralized logging and audit trails with retention matched to policy"
  - "Evidence for HIPAA, HITRUST, and SOC 2 reviews generated from the platform"
  - "Infrastructure as code for everything above"
watch:
  - title: "Eligible is not compliant"
    text: "A HIPAA-eligible service still needs correct configuration. The shared responsibility is yours."
  - title: "Shadow accounts"
    text: "Teams create accounts outside the landing zone. Guardrails need to cover how accounts are created."
  - title: "Logs as a PHI store"
    text: "Logs can capture PHI. They need the same protection as the data."
  - title: "Evidence by screenshot"
    text: "Audits run on evidence. Generating it from the platform beats assembling it by hand."
docs:
  - label: "Microsoft HIPAA and HITECH offering"
    url: "https://learn.microsoft.com/azure/compliance/offerings/offering-hipaa-us"
  - label: "AWS HIPAA compliance"
    url: "https://aws.amazon.com/compliance/hipaa-compliance/"
  - label: "Google Cloud HIPAA compliance"
    url: "https://cloud.google.com/security/compliance/hipaa"
  - label: "HHS guidance on HIPAA and cloud computing"
    url: "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html"
related: ["kubernetes", "terraform", "observability"]
---

Microsoft, Amazon, and Google all sign business associate agreements and publish the services eligible for PHI. That is where their responsibility largely ends. Under the shared responsibility model, the customer configures identity, networking, encryption, logging, and access, and has to be able to show that it did.

For a health system or health plan, the foundation matters more than any single workload. A landing zone with guardrails, private networking, encryption by default, centralized logging, and evidence generated from the platform makes every later project faster and every audit easier, and it aligns naturally with HITRUST and SOC 2 control sets.
