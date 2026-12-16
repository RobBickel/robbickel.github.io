---
name: "DICOM"
category: "Clinical interoperability"
summary: "Imaging integration: DICOMweb, worklists, archives, and de-identified imaging for research and AI."
title: "DICOM and imaging integration across PACS, archives, and the cloud"
description: "DICOM engineering for health systems: DICOMweb integration, modality worklists, PACS and vendor-neutral archive migrations, and de-identified imaging pipelines."
lede: "Imaging is one of the largest and hardest data flows in a health system. We integrate DICOM and DICOMweb across modalities, PACS, archives, and cloud imaging services, and build de-identified imaging pipelines for research and AI."
builds:
  - "DICOMweb integrations (QIDO-RS, WADO-RS, STOW-RS) between viewers, archives, and applications"
  - "Modality worklist and order-to-image workflows tied to HL7 orders"
  - "Imaging migrations between PACS and vendor-neutral archives during consolidation"
  - "Cloud imaging stores on Azure, AWS, or Google Cloud"
  - "De-identification of DICOM headers and pixel data for research and model training"
  - "Monitoring of study routing and storage, with runbooks for failed transfers"
watch:
  - title: "Burned-in identifiers"
    text: "Some images carry patient details in the pixels, not the headers. Header-only de-identification is not enough."
  - title: "Migration volume"
    text: "Imaging archives are measured in hundreds of terabytes. Migrations need throughput planning and verification."
  - title: "Private tags"
    text: "Vendors store important data in private tags. Mappings must preserve what downstream systems need."
  - title: "Accession and order matching"
    text: "Images that lose their link to the order become orphans. We reconcile against the RIS and EHR."
docs:
  - label: "DICOM standard (current edition)"
    url: "https://www.dicomstandard.org/current"
  - label: "DICOMweb"
    url: "https://www.dicomstandard.org/using/dicomweb"
  - label: "Azure Health Data Services DICOM service"
    url: "https://learn.microsoft.com/azure/healthcare-apis/dicom/"
related: ["de-identification", "azure-health-data-services", "google-cloud-healthcare-api"]
---

DICOM is the standard for medical images and the workflows around them: how modalities, picture archiving and communication systems (PACS), viewers, and archives store and exchange studies. DICOMweb adds RESTful services for querying, retrieving, and storing images over HTTP, which is what most modern applications and cloud services use.

Imaging integration matters most when organizations combine. Acquired hospitals bring their own PACS and archives, and consolidation means moving very large volumes without losing the link between each study and its order. Research and AI programs add another demand: imaging that is properly de-identified, including identifiers burned into the pixels, before it leaves the clinical environment.
