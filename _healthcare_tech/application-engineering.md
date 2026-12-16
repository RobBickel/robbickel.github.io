---
name: ".NET, Java, and Python engineering"
category: "Engineering"
summary: "Healthcare applications and services in .NET, Java, and Python, built on open FHIR libraries."
title: "Healthcare application engineering in .NET, Java, and Python"
description: "Healthcare software engineering in .NET, Java, and Python: services and applications around the EHR, FHIR development with HAPI FHIR and Firely, modernization of departmental applications, and secure delivery."
lede: "Around every EHR sits a layer of departmental applications, portals, and services that someone has to build and maintain. We engineer them in .NET, Java, and Python, using the open FHIR libraries the industry relies on, and modernize or retire the ones that have aged."
builds:
  - "Services and applications in .NET, Java, and Python"
  - "FHIR development with HAPI FHIR (Java) and the Firely SDK (.NET)"
  - "SMART on FHIR applications launched from the EHR"
  - "Modernization of departmental and research applications, or their retirement"
  - "Automated tests, code review, and CI/CD with security scanning"
  - "Documentation and runbooks for every service we deliver"
watch:
  - title: "Departmental apps nobody owns"
    text: "Small applications built for one department often hold PHI and lack an owner."
  - title: "Framework end of support"
    text: "Runtimes and frameworks reach end of support on fixed dates. Upgrades belong on the roadmap."
  - title: "Hand-rolled FHIR"
    text: "Writing FHIR parsing by hand invites errors. Mature open libraries exist and should be used."
  - title: "PHI in test data"
    text: "Copies of production data in test environments are a common exposure. Synthetic data is safer."
docs:
  - label: "HAPI FHIR"
    url: "https://hapifhir.io/"
  - label: "Firely .NET SDK documentation"
    url: "https://docs.fire.ly/"
  - label: ".NET documentation"
    url: "https://learn.microsoft.com/dotnet/"
  - label: "SMART App Launch"
    url: "https://hl7.org/fhir/smart-app-launch/"
related: ["fhir", "kubernetes", "epic"]
---

Health systems, health plans, and pharmacy benefit managers run far more software than their core platforms. Portals, scheduling tools, research applications, internal services, and integrations are usually built in .NET, Java, or Python, often by different teams at different times.

For FHIR work, mature open-source libraries do much of the heavy lifting: HAPI FHIR in Java and the Firely SDK in .NET implement the specification, validation, and client and server behavior. The engineering that matters most is the discipline around the code: tests, review, scanning, upgrades ahead of end of support, and a clear owner for every application.
