---
name: "Apigee"
category: "Integration platforms"
summary: "Google Cloud's API platform for securing and governing healthcare and partner APIs."
title: "Apigee for healthcare APIs"
description: "Apigee engineering for healthcare: API proxies in front of FHIR and partner services, security policies, developer portals, analytics, and governance on Google Cloud."
lede: "Apigee is Google Cloud's API management platform, used by health plans and health systems to publish and protect APIs. We build API proxies, policies, and developer access for FHIR and partner APIs, and keep them governed."
builds:
  - "API proxies in front of FHIR servers, the Cloud Healthcare API, and internal services"
  - "OAuth, SMART, and token validation policies"
  - "Traffic management, quotas, and spike protection"
  - "Developer portals and app registration for partners and third-party apps"
  - "Proxy configuration as code with automated deployment"
  - "Analytics and monitoring designed to keep PHI out of logs"
watch:
  - title: "Policy logic sprawl"
    text: "Shared flows and policies accumulate business logic. Reuse and review keep it manageable."
  - title: "PHI in analytics"
    text: "Captured payloads and debug sessions can expose PHI. Access and retention need controls."
  - title: "Environment drift"
    text: "Proxies changed in the console drift from source. Deployment should come from version control."
  - title: "Third-party access"
    text: "Patient access apps are outside your control. Registration and revocation need a clear process."
docs:
  - label: "Apigee documentation"
    url: "https://cloud.google.com/apigee/docs"
  - label: "Google Cloud Healthcare API documentation"
    url: "https://cloud.google.com/healthcare-api/docs"
  - label: "SMART App Launch"
    url: "https://hl7.org/fhir/smart-app-launch/"
related: ["google-cloud-healthcare-api", "cms-0057-f", "azure-api-management"]
---

Apigee is Google Cloud's platform for designing, securing, and managing APIs. Requests pass through API proxies, where policies handle authentication, quotas, transformation, and routing, and a developer portal manages access for partners and third-party applications.

Healthcare organizations use it to publish FHIR and partner APIs, often alongside the Google Cloud Healthcare API. As with any gateway, the configuration is where security lives, so proxies and policies should be treated as code: version controlled, reviewed, tested, and deployed automatically.
