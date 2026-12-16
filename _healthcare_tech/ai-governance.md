---
name: "AI governance: NIST AI RMF, ISO/IEC 42001, and HTI-1"
category: "AI"
summary: "AI inventories, evaluation, and transparency for health AI under NIST AI RMF, ISO/IEC 42001, and HTI-1."
title: "AI governance for healthcare that engineering can actually run"
description: "Healthcare AI governance engineering: AI registers, evaluation and monitoring, NIST AI RMF and ISO/IEC 42001 alignment, ONC HTI-1 decision support transparency, and Section 1557 decision support tool obligations."
lede: "Health AI now carries specific obligations: transparency for decision support in certified health IT, nondiscrimination duties for patient care decision support tools, and frameworks customers and boards ask about. We build the registers, evaluation, and monitoring that turn those obligations into routine engineering."
builds:
  - "An AI register across vendors and internal tools: model, data, owner, and use"
  - "Risk assessment aligned to the NIST AI RMF functions: Govern, Map, Measure, and Manage"
  - "Evaluation and bias testing before release, and monitoring after"
  - "Source attribute documentation for decision support interventions under HTI-1"
  - "Evidence for ISO/IEC 42001 management system requirements"
  - "Change control for model, prompt, and data updates"
watch:
  - title: "Governance on paper"
    text: "Policies without inventories and monitoring do not hold up. Governance has to be measurable."
  - title: "Vendor AI is still your AI"
    text: "AI embedded in purchased systems carries obligations too. The register covers it."
  - title: "Bias found after deployment"
    text: "Testing after harm occurs is too late. Evaluation belongs in release criteria."
  - title: "Undocumented changes"
    text: "Model and prompt updates change behavior. They need the same change control as code."
docs:
  - label: "NIST AI Risk Management Framework"
    url: "https://www.nist.gov/itl/ai-risk-management-framework"
  - label: "ISO/IEC 42001:2023"
    url: "https://www.iso.org/standard/81230.html"
  - label: "ASTP/ONC HTI-1 final rule"
    url: "https://www.healthit.gov/topic/laws-regulation-and-policy/health-data-technology-and-interoperability-certification-program"
  - label: "45 CFR 92.210: patient care decision support tools (Section 1557)"
    url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-92/subpart-C/section-92.210"
related: ["generative-ai", "de-identification", "observability"]
---

Healthcare AI governance now rests on more than good intentions. The NIST AI Risk Management Framework organizes AI risk work into four functions: Govern, Map, Measure, and Manage. ISO/IEC 42001 defines a certifiable management system for AI. In certified health IT, ONC's HTI-1 rule requires transparency about decision support interventions, including source attributes for predictive tools, and the HHS Section 1557 rule requires covered entities to make reasonable efforts to identify and mitigate discrimination risks in patient care decision support tools.

All of these depend on the same engineering foundation: knowing which AI is in use, what data and models it relies on, who owns it, how well it performs, and how it changes over time. Building that foundation is what lets governance keep pace with adoption.
