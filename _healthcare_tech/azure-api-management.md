---
name: "Azure API Management"
category: "Integration platforms"
summary: "Securing, publishing, and governing healthcare APIs, including FHIR APIs for interoperability rules."
title: "Azure API Management for healthcare APIs"
description: "Azure API Management engineering for healthcare: publishing and securing FHIR and partner APIs, OAuth and JWT policies, rate limiting, developer portals, and monitoring."
lede: "Interoperability rules and partner integrations mean healthcare organizations now publish APIs to the outside world. We use Azure API Management to secure, publish, and govern them, with policies, developer access, and monitoring that stand up to review."
builds:
  - "API gateways in front of FHIR servers and internal services"
  - "OAuth 2.0, SMART, and JWT validation policies"
  - "Rate limiting, quotas, and protection for public-facing APIs"
  - "Developer portals for third-party app and partner onboarding"
  - "Infrastructure as code for APIM configuration and policies"
  - "Logging and monitoring that keeps PHI out of logs"
watch:
  - title: "Policies as hidden code"
    text: "APIM policies carry security and routing logic. They need version control and review like any code."
  - title: "PHI in diagnostics"
    text: "Request and response logging can capture PHI. Logging has to be designed, not left at defaults."
  - title: "Third-party app onboarding"
    text: "Patient access APIs serve apps you do not control. Registration and vetting need a clear process."
  - title: "Tier and network design"
    text: "Private networking and gateway placement drive both security and cost."
docs:
  - label: "Azure API Management documentation"
    url: "https://learn.microsoft.com/azure/api-management/"
  - label: "Azure Health Data Services documentation"
    url: "https://learn.microsoft.com/azure/healthcare-apis/"
  - label: "SMART App Launch"
    url: "https://hl7.org/fhir/smart-app-launch/"
related: ["cms-0057-f", "azure-health-data-services", "apigee"]
---

Azure API Management is Microsoft's gateway and governance service for publishing APIs: it sits in front of back-end services and handles security policies, throttling, transformation, developer onboarding, and analytics. In healthcare it frequently fronts FHIR servers, including Azure's own FHIR service, and partner-facing integration APIs.

Federal interoperability rules have made public-facing healthcare APIs a requirement rather than an option, with third-party apps connecting on behalf of patients and providers. That puts the gateway in a critical position: it is where authorization is enforced, abuse is contained, and access is recorded, so its configuration deserves the same engineering discipline as the services behind it.
