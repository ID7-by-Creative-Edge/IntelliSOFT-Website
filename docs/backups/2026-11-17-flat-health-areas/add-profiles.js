// One-off: append the ten projects that are in the client's Project Profiles doc but had no page.
// Usage: node add-profiles.js <path to project-profiles.ts>
const fs = require("fs");

const SIDEBAR = { sidebarHeading: "Connecting health information?", sidebarText: "Let's talk about your system and its context." };

const block = (anchor, navLabel, heading, body, extra = {}) => ({
  __component: "story.text-block",
  anchor,
  navLabel,
  eyebrow: navLabel,
  heading,
  body,
  ...extra,
});
const overview = (body) => block("overview", "Project overview", "About the project", body, { lead: true, ruleBelow: true });
const role = (body) => block("role", "Our role", "What we did", body);
const impact = (body) => block("impact", "Impact", "The impact", body);

const projects = [
  {
    slug: "digital-facility-inspection-tool",
    title: "Digital Facility Inspection Tool",
    country: "Kenya",
    regionCode: "KE",
    category: "Cancer",
    solution: "Facility systems",
    partner: "National Cancer Institute of Kenya (NCI-K)",
    technologies: "ODK-X (Survey, Tables, Services), open-source",
    role: "Development of the digital tool",
    summary: "IntelliSOFT digitized the National Cancer Institute of Kenya's paper inspection checklist into an Android tool for accrediting cancer facilities.",
    story: [
      overview("The National Cancer Institute of Kenya (NCI-K) inspects cancer facilities against a set of criteria before they are approved and accredited. IntelliSOFT digitized NCI-K's paper-based scoring checklist into an Android tool built with ODK-X Survey, Tables and Services. It supports inspection data collection, automated scoring, report generation and secure data storage, and can only be accessed by authorized personnel."),
      role("Development of the digital tool: digitizing the inspection checklist, with automated scoring and reporting."),
      impact("More transparent, efficient and quality-assured cancer facility accreditation."),
    ],
  },
  {
    slug: "electronic-kenya-quality-model-for-health-ekqmh",
    title: "Electronic Kenya Quality Model for Health (eKQMH) e-tool",
    country: "Kenya",
    regionCode: "KE",
    category: "Health system strengthening",
    solution: "Facility systems",
    partner: "University of Nairobi",
    technologies: "DHIS2",
    period: "December 2017 to November 2018 (completed)",
    role: "Development of the mobile and web tool",
    summary: "With the University of Nairobi, IntelliSOFT developed the Kenya Quality Model for Health eTool, a mobile and web application for continuous quality improvement in health facilities.",
    story: [
      overview("In collaboration with the University of Nairobi, IntelliSOFT developed the Kenya Quality Model for Health eTool, a mobile and web application that supports continuous quality improvement in health facilities."),
      role("Development of the mobile and web tool."),
      impact("Facilities using the tool can identify areas for improvement in service delivery and the infrastructure they need."),
    ],
  },
  {
    slug: "nextgen-ehospital",
    title: "Nextgen eHospital",
    country: "Kenya",
    regionCode: "KE",
    category: "Electronic medical records",
    solution: "Facility systems",
    partner: "Nextgen Clinic",
    technologies: "eHospital (Bahmni), HL7 FHIR, JSON, CIEL, ICD-10, ATNA, open-source",
    role: "Lead organisation and implementer",
    summary: "IntelliSOFT customised eHospital, its Bahmni-powered hospital information system, for Nextgen Clinic in Nairobi, with provider-facing and patient-facing apps.",
    story: [
      overview("IntelliSOFT customised eHospital, its Bahmni-powered hospital information system, for Nextgen Clinic in Nairobi."),
      block(
        "features",
        "Key features",
        "What the system does",
        "It has separate interfaces for gym, academy and clinical users, and both a provider-facing and a patient-facing app. It manages patient information, visits and treatments, tracks student sports activity (attendance, assessments, coaching plans and schedules), and supports gym management (enrolling subscribers, sharing training material, enrolling for sessions and programmes). Patients also get telemedicine, prescription tracking and peer groups.",
      ),
      role("Lead organisation and implementer: eHospital customization and the patient- and provider-facing apps."),
      impact("Addresses lack of access to information and low patient engagement in adolescent and youth health, diabetes, hypertension, nutrition and metabolic conditions, wellness, mental health and physical activity."),
    ],
  },
  {
    slug: "ugandaemr",
    title: "UgandaEMR",
    country: "Uganda",
    regionCode: "UG",
    category: "Electronic medical records",
    solution: "National health systems",
    partner: "University of California San Francisco (UCSF), through Makerere University School of Public Health",
    role: "Development and enhancement of UgandaEMR",
    summary: "In 2017, UCSF, through Makerere University, contracted IntelliSOFT to develop and enhance UgandaEMR, a national EMR that captures and reports HIV programme data.",
    story: [
      overview("In 2017, the University of California San Francisco (UCSF), through Makerere University, contracted IntelliSOFT to develop and enhance UgandaEMR, a national electronic medical records system that captures and reports HIV and HIV-related programme data."),
      role("Development and enhancement of UgandaEMR."),
      impact("Aimed to improve monitoring and surveillance of HIV-related programmes through timely and precise data gathering."),
    ],
  },
  {
    slug: "i-tech-haiti-isanteplus",
    title: "I-TECH Haiti iSantéPlus",
    country: "Haiti",
    category: "Electronic medical records",
    solution: "Facility systems",
    partner: "I-TECH Haiti (client), US CDC (funder)",
    technologies: "OpenMRS (iSantéPlus v1.0)",
    code: "github.com/IsantePlus",
    role: "Reporting for PEPFAR and the Haiti Ministry of Health in iSantéPlus v1.0",
    summary: "IntelliSOFT built PEPFAR and Haiti Ministry of Health reports for iSantéPlus v1.0, the OpenMRS-based system used in more than 100 clinics.",
    story: [
      overview("IntelliSOFT supported the US CDC-funded health information system in Haiti, iSantéPlus, which is built on OpenMRS. The work produced PEPFAR and Haiti Ministry of Health reports for iSantéPlus version 1.0, which was used in more than 100 clinics."),
      role("Reporting for PEPFAR and the Haiti Ministry of Health in iSantéPlus v1.0: report development."),
    ],
  },
  {
    slug: "bethany-kids-kijabe-hospital",
    title: "Bethany Kids Kijabe Hospital",
    country: "Kenya",
    regionCode: "KE",
    category: "Electronic medical records",
    solution: "Facility systems",
    partner: "Bethany Kids",
    technologies: "OpenMRS",
    role: "Database migration and system upgrade to OpenMRS",
    summary: "Bethany Kids contracted IntelliSOFT to upgrade an existing database to run on the OpenMRS platform, improving patient data capture and reporting.",
    story: [
      overview("Bethany Kids contracted IntelliSOFT to upgrade an existing database to run on the OpenMRS platform, to improve patient data capture and reporting."),
      role("Upgrade of the database to OpenMRS: database migration and system upgrade."),
      impact("Better mechanisms for capturing data and better reporting functionality."),
    ],
  },
  {
    slug: "bahmni-snomed",
    title: "Bahmni-SNOMED",
    country: "Multi-country",
    region: "International",
    category: "Interoperability",
    solution: "Health information exchange",
    partner: "OpenMRS (investment partner and lead); implementing partners IntelliSOFT, Beehyv, Thoughtworks, SNOMED",
    partnerFilter: "OpenMRS",
    technologies: "Bahmni, OpenMRS, SNOMED CT, FHIR terminology service, open-source",
    role: "Implementation partner: terminology integration and analytics enhancement",
    summary: "IntelliSOFT worked with OpenMRS, Beehyv, Thoughtworks and SNOMED to integrate SNOMED CT with Bahmni as an implementation showcase of good practice.",
    story: [
      overview("IntelliSOFT worked with OpenMRS, Beehyv, Thoughtworks and SNOMED to integrate SNOMED CT with Bahmni, to reduce barriers to using SNOMED CT and to create an implementation showcase of good practice for data capture and use."),
      block(
        "scope",
        "Scope",
        "What the work covered",
        "Creating SNOMED terms in the local OpenMRS concept dictionary; extending Bahmni-mart for analysis using SNOMED coding; importing SNOMED package updates; setting up a SNOMED CT FHIR terminology service for online use and a local terminology server for offline use; and building every SNOMED integration as an on-demand add-on.",
      ),
      role("Implementation partner."),
      impact("Users can search and record diagnoses and conditions by classification and hierarchy, sync lab value sets in advance, and run reports based on SNOMED codes. The project included one clinical decision support use case in the Bahmni interface."),
    ],
  },
  {
    slug: "bahmni-support-for-indicator-level-reporting",
    title: "Bahmni Support for Indicator Level Reporting",
    country: "Multi-country",
    region: "International",
    category: "Interoperability",
    solution: "Health information exchange",
    technologies: "Bahmni, HL7 FHIR, FHIR terminology service",
    role: "Development of the approach and the exchange",
    summary: "IntelliSOFT developed an approach to patient-level monitoring through a health information exchange that onboards multiple digital health systems using HL7 FHIR.",
    videoUrl: "https://youtu.be/005DTIdXFp8",
    videoTitle: "Bahmni indicator-level reporting demo",
    story: [
      overview("IntelliSOFT developed an approach to patient-level monitoring through a health information exchange that onboards multiple digital health systems using HL7 FHIR-based interfaces and an FHIR-based terminology services layer."),
      role("Development of the approach and the exchange: health information exchange design and terminology service integration."),
      impact("Strengthened case management, patient-level reporting and data sharing."),
    ],
  },
  {
    slug: "kenya-digital-health-policy-and-legal-frameworks",
    title: "Kenya Digital Health Policy and Legal Frameworks",
    country: "Kenya",
    regionCode: "KE",
    category: "Guidelines and toolkits",
    solution: "Policy & advisory",
    partner: "Ministry of Health, Kenya; Pharmacy and Poisons Board",
    partnerFilter: "Ministry of Health, Kenya",
    role: "Co-authoring policy and legal documents; advising on standards and policy",
    summary: "IntelliSOFT's CEO co-authored the Kenya Digital Health Bill (2023), the eHealth Bill and the National Health Data Governance Framework (2023) for the Ministry of Health.",
    story: [
      overview("For Kenya's Ministry of Health, IntelliSOFT, through its CEO, co-authored the Kenya Digital Health Bill (2023), the eHealth Bill and the National Health Data Governance Framework (2023). IntelliSOFT also continues to advise the Pharmacy and Poisons Board on standards, policies and digital systems for pharmacovigilance and product traceability."),
      role("Co-authoring policy and legal documents; advising on standards and policy. Services delivered: policy and legislative drafting, and advisory."),
    ],
  },
  {
    slug: "covid-19-digital-square-openhie-data-exchange",
    title: "COVID-19: Digital Square – OpenHIE Data Exchange",
    country: "Multi-country",
    region: "International",
    category: "Interoperability",
    solution: "Health information exchange",
    partner: "Jembi Health Systems",
    technologies: "OpenHIM, OpenHIE",
    role: "Adapting and applying OpenHIM in the exchange",
    summary: "With Jembi Health Systems, IntelliSOFT adapted OpenHIM to exchange COVID-19 case-management data and lab results within an OpenHIE-based health information exchange.",
    story: [
      overview("A collaboration between Jembi Health Systems and IntelliSOFT to adapt and use the open-source interoperability layer OpenHIM to exchange COVID-19 case-management data and lab results within a health information exchange built on the OpenHIE framework."),
      role("Adapting and applying OpenHIM in the exchange: interoperability layer adaptation."),
      impact("Promoted open-source software and standards to support countries' digital health ecosystems in their COVID-19 response."),
    ],
  },
];

function toEntry(p, order) {
  const region = p.region ?? p.country;
  const facts = [
    { label: "Country", value: region },
    { label: "Focus", value: p.category },
    p.partner && { label: "Partners", value: p.partner },
    p.technologies && { label: "Technologies", value: p.technologies },
    p.code && { label: "Source code", value: p.code },
    p.period && { label: "Period", value: p.period },
    { label: "Our role", value: p.role },
  ].filter(Boolean);
  return {
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    ctaLabel: "View the Project",
    eyebrow: `${region} · ${p.category}`,
    category: p.category,
    country: p.country,
    order,
    cardText: p.summary,
    region,
    photoNote: `Project screenshot to come: ${p.title}.`,
    filterCountry: p.country,
    filterSolution: p.solution,
    filterArea: p.category,
    facts,
    ...SIDEBAR,
    story: p.story,
    ...(p.partner && { filterPartner: p.partnerFilter ?? p.partner }),
    ...(p.regionCode && { regionCode: p.regionCode }),
    ...(p.videoUrl && { videoUrl: p.videoUrl, videoTitle: p.videoTitle }),
  };
}

const file = process.argv[2];
const text = fs.readFileSync(file, "utf8");
const FIRST_ORDER = 68;
const known = projects.filter((p) => text.includes(`"slug": "${p.slug}"`));
if (known.length) throw new Error("already present: " + known.map((p) => p.slug).join(", "));
const body = projects.map((p, i) => JSON.stringify(toEntry(p, FIRST_ORDER + i), null, 2).replace(/^/gm, "  ")).join(",\n");
const end = text.lastIndexOf("\n];");
if (end < 0) throw new Error("array end not found");
fs.writeFileSync(file, text.slice(0, end) + ",\n" + body + text.slice(end));
console.log("added", projects.length);
