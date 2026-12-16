---
name: "Digital quality measures"
category: "Payer interoperability"
summary: "eCQMs and FHIR-based digital quality measures in CQL, built from the public CMS measure specifications."
title: "Digital quality measures from clinical data you can trust"
description: "Digital quality measure engineering: CMS eCQMs, FHIR-based dQMs, CQL, QI-Core, and the clinical data pipelines quality programs depend on."
lede: "Quality programs are moving from chart abstraction and claims to digital measures calculated from clinical data. We build the pipelines and CQL logic for CMS electronic and FHIR-based measures, so quality results are reproducible and traceable to source."
builds:
  - "Clinical data pipelines that feed eCQM and dQM calculation"
  - "CQL measure logic and testing against CMS measure specifications"
  - "QI-Core and US Core mapping of EHR and claims data"
  - "Measure result validation against expected outcomes and test patients"
  - "Dashboards that trace each result back to the underlying records"
  - "Data quality checks on the elements measures depend on most"
watch:
  - title: "Data completeness beats logic"
    text: "Most measure gaps come from missing or unmapped data, not the measure logic."
  - title: "Value set versions"
    text: "Measures depend on specific value set versions. Mismatches change results silently."
  - title: "Annual specification updates"
    text: "CMS updates measure specifications every year. Pipelines need a change process."
  - title: "Licensed measure sets"
    text: "Some measure programs are licensed by their stewards. We build on the public CMS specifications and work through your licenses for the rest."
docs:
  - label: "eCQI Resource Center"
    url: "https://ecqi.healthit.gov/"
  - label: "Clinical Quality Language (CQL)"
    url: "https://cql.hl7.org/"
  - label: "QI-Core implementation guide"
    url: "https://hl7.org/fhir/us/qicore/"
related: ["fhir", "databricks", "risk-adjustment-encounter-data"]
---

Digital quality measures calculate quality results directly from electronic clinical data rather than manual chart abstraction. CMS publishes its electronic clinical quality measures (eCQMs), with their logic in Clinical Quality Language (CQL) and their data requirements expressed against FHIR through QI-Core, and has been moving its quality programs toward FHIR-based digital measures.

For health systems and health plans the hard part is upstream of the measure: getting complete, correctly coded clinical data into a form the logic can use, keeping value sets current, and being able to explain any result back to the records behind it.
