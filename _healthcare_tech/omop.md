---
name: "OMOP Common Data Model"
category: "Data platforms"
summary: "Clinical data in the OMOP CDM for research, real-world evidence, and OHDSI tools."
title: "OMOP Common Data Model for research and real-world evidence"
description: "OMOP CDM engineering for academic health systems and research: ETL from EHR and claims data, vocabulary mapping, data quality with OHDSI tools, and research-ready refreshes."
lede: "Academic health systems and research programs use the OMOP Common Data Model to make clinical data comparable across institutions. We build and maintain OMOP ETL from EHR and claims sources, map vocabularies, and measure data quality with OHDSI tools."
builds:
  - "ETL from EHR and claims data into the OMOP CDM"
  - "Vocabulary mapping of local codes to standard concepts"
  - "Data quality assessment with OHDSI tools such as the Data Quality Dashboard and Achilles"
  - "Scheduled refreshes with versioned, reproducible releases"
  - "De-identified research extracts and limited data sets"
  - "Documentation of mapping decisions for researchers"
watch:
  - title: "Unmapped local codes"
    text: "Local codes left unmapped disappear from analyses. Mapping coverage needs measuring."
  - title: "Licensed vocabularies"
    text: "Some vocabularies, such as CPT, require separate licensing. Plan for it."
  - title: "Refreshes that change results"
    text: "Reruns with new mappings change study results. Releases need versioning."
  - title: "Research PHI boundaries"
    text: "Identified, limited, and de-identified data sets carry different rules. Access must match."
docs:
  - label: "OMOP Common Data Model"
    url: "https://ohdsi.github.io/CommonDataModel/"
  - label: "The Book of OHDSI"
    url: "https://ohdsi.github.io/TheBookOfOhdsi/"
  - label: "OHDSI"
    url: "https://www.ohdsi.org/"
related: ["de-identification", "databricks", "microsoft-fabric"]
---

The Observational Medical Outcomes Partnership (OMOP) Common Data Model, maintained by the OHDSI community, is a standard structure and vocabulary for observational health data. Converting EHR and claims data into OMOP lets researchers run the same analysis across institutions and use OHDSI's open-source tools for cohort definition, characterization, and data quality.

For academic health systems, OMOP is often the bridge between clinical operations and research. The engineering is an ongoing commitment: ETL that keeps pace with source system changes, vocabulary mapping that keeps local codes in view, measured data quality, and versioned releases so studies can be reproduced.
