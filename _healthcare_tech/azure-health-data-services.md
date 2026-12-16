---
name: "Azure Health Data Services"
category: "Data platforms"
summary: "Azure's FHIR and DICOM services, integrated, secured, and monitored."
title: "Azure Health Data Services, from FHIR and DICOM to analytics"
description: "Azure Health Data Services engineering: FHIR service and DICOM service implementations, data conversion, SMART and API security, and analytics integration."
lede: "Azure Health Data Services provides managed FHIR and DICOM services on Azure. We implement them, convert source data into them, secure access, and connect them to analytics, so they become dependable parts of your platform."
builds:
  - "FHIR service implementations with profiles and validation"
  - "Conversion of HL7 v2 and C-CDA data into FHIR"
  - "DICOM service integration with imaging workflows"
  - "API security with Microsoft Entra ID and API Management"
  - "Export to analytics platforms, including Fabric and Databricks"
  - "Infrastructure as code, monitoring, and diagnostic logging designed around PHI"
watch:
  - title: "Conversion quality"
    text: "Converted data is only as good as the mappings. Templates need testing against real messages."
  - title: "Profiles and validation"
    text: "Without profile validation, non-conformant data accumulates and breaks consumers later."
  - title: "Network exposure"
    text: "Managed services still need private networking and access design. Defaults are not enough for PHI."
  - title: "Cost at volume"
    text: "Storage, requests, and exports scale with use. Forecasting avoids surprises."
docs:
  - label: "Azure Health Data Services documentation"
    url: "https://learn.microsoft.com/azure/healthcare-apis/"
  - label: "HL7 FHIR R4 specification"
    url: "https://hl7.org/fhir/R4/"
  - label: "DICOMweb"
    url: "https://www.dicomstandard.org/using/dicomweb"
related: ["fhir", "microsoft-fabric", "azure-api-management"]
---

Azure Health Data Services is Microsoft's managed platform for health data standards on Azure. It includes a FHIR service for storing and exposing FHIR R4 resources and a DICOM service for medical imaging, with tooling for converting legacy formats such as HL7 v2 and C-CDA into FHIR.

It removes the work of running FHIR and DICOM servers yourself, but not the work of getting good data into them and using it well. The engineering is in conversion and validation, secure access for apps and partners, and the flows that carry data on to analytics and AI.
