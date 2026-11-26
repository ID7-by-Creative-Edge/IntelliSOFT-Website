import type { AiProject, Media, SolutionPage } from "@/types/content";
import { fallbackCaseStudies } from "./case-studies.ts";
import { fallbackSolutionsPage } from "./solutions.ts";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

/**
 * The six layers on /solutions. Each has a category page at /solutions/<slug> (the slug is the layer's anchor on
 * /solutions) and a photo that its solution pages share. A category page lists its solutions; the projects are shown
 * on the solution pages.
 */
const LAYERS = {
  community: { slug: "community-health", name: "Community health", image: photo("blood-pressure", "A health worker checking a patient's blood pressure") },
  facility: { slug: "facility-systems", name: "Facility systems", image: photo("clinic-computer", "A clinician using an electronic medical record on a computer") },
  exchange: { slug: "health-information-exchange", name: "Health information exchange", image: photo("dashboard-laptop", "A laptop showing a health information dashboard") },
  national: { slug: "national-systems", name: "National health systems", image: photo("working-records", "Two colleagues reviewing records together") },
  surveillance: { slug: "surveillance", name: "Disease surveillance", image: photo("dashboard-laptop", "A laptop showing a health information dashboard") },
  policy: { slug: "policy-advisory", name: "Policy, advisory and capacity building", image: photo("working-meeting", "Three colleagues around a table with a laptop and printed documents") },
} as const;
type Layer = keyof typeof LAYERS;

/** A project card for a case study, so a solution page shows the work we have done in that area. It links to the story only when the project has one (the others have no page yet). */
export function project(slug: string): AiProject {
  const c = fallbackCaseStudies.find((s) => s.slug === slug);
  if (!c) throw new Error(`solution-catalog: no case study "${slug}"`);
  return { tag: c.category ?? "Project", client: c.region ?? c.country ?? "", title: c.title, text: c.cardText ?? c.summary, url: c.story?.length ? `/work/${c.slug}` : null };
}

interface Entry {
  slug: string;
  title: string;
  layer: Layer;
  heading: string;
  intro: string;
  /** What we deliver: a title and a line each. */
  deliver: [title: string, text: string][];
  /** Slugs of the case studies to show as projects. A page with none leaves the section out. */
  projects?: string[];
}

/** One solution page, in the same shape as the eHospital page: hero, what we deliver, projects, then a call to action. */
function page({ slug, title, layer, heading, intro, deliver, projects = [] }: Entry): SolutionPage {
  const { name, image, slug: layerSlug } = LAYERS[layer];
  const id = `solution_${slug.replace(/-/g, "_")}`;
  return {
    slug,
    title,
    seo: { metaTitle: `${title} | IntelliSOFT Consulting`, metaDescription: intro.length > 170 ? `${intro.slice(0, 167)}...` : intro },
    eyebrow: `${name} · ${title}`,
    parentTitle: name,
    parentUrl: `/solutions/${layerSlug}`,
    heading,
    intro,
    cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: `${id}_talk` },
    image,
    deliverEyebrow: "What we deliver",
    deliverHeading: `What ${title} includes`,
    deliver: deliver.map(([t, text]) => ({ title: t, text })),
    projectsEyebrow: "Our work",
    projectsHeading: `Where we have delivered ${title}`,
    projectsCta: { label: "See all our work", url: "/work", variant: "outline", trackingId: `${id}_work` },
    projectLinkLabel: "Read the project",
    projects: projects.map(project),
    closeHeading: `Planning ${title}? Tell us where you are starting from.`,
    closeText: "Share your setting and what you need to record or report. We respond within 24 hours.",
    closeCta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: `${id}_close_talk` },
    closeCtaSecondary: { label: "Submit an RFP", url: "/contact", variant: "outline", trackingId: `${id}_close_rfp` },
  };
}

/**
 * The solution pages linked from /solutions, other than community health and eHospital (which have their own, fuller
 * pages in solution-pages.ts). They use the same template: the words are a first draft written from what the site
 * already says about each area, to be reviewed by the team. Projects come from the case studies.
 */
export const catalogSolutionPages: SolutionPage[] = [
  // ---- community health
  page({
    slug: "community-health-information-systems",
    title: "Community Health Information Systems",
    layer: "community",
    heading: "Tools community health workers use on the doorstep",
    intro: "Apps for household visits, referrals and supervision that work offline and report into your national system.",
    deliver: [
      ["Household and client apps", "Registration, assessments and follow-up in one app on the worker's phone."],
      ["Referrals and follow-up", "A referral made in the field reaches the facility, and the outcome comes back."],
      ["Supervision tools", "Supervisors see the work being done and where help is needed."],
      ["Registries and master lists", "One reliable list of workers, households and facilities."],
    ],
    projects: ["echis-v3", "living-goods-ngsa", "registry-assessment", "digital-health-ecosystem-project"],
  }),
  page({
    slug: "cht-integrations",
    title: "Community Health Toolkit integrations",
    layer: "community",
    heading: "Connect the Community Health Toolkit to the systems around it",
    intro: "We extend the Community Health Toolkit and link it to national reporting and patient systems, so community data is not re-entered by hand.",
    deliver: [
      ["App configuration and extension", "Forms, workflows and reports built on the Community Health Toolkit and adapted to your programme."],
      ["Links to national systems", "Connections to KHIS and DHIS2, and to standards-based records using HL7 FHIR."],
      ["Handover to your team", "Documentation and training so your own staff can maintain what we build."],
    ],
    projects: ["echis-v3", "living-goods-ngsa", "digital-health-ecosystem-project"],
  }),
  page({
    slug: "mhealth-tools-for-chws",
    title: "mHealth tools for CHWs",
    layer: "community",
    heading: "Phone-based tools that fit a community health worker's day",
    intro: "Apps that guide household visits, support decisions in the home and send what was recorded to the wider health system.",
    deliver: [
      ["Visit and client apps", "Registration, assessments, follow-up and referrals in one app."],
      ["Built for the field", "Designed for low-cost Android phones, short sessions and users who are not technical."],
      ["Reporting that works upward", "What a worker records reaches supervisors and national systems without a second entry."],
    ],
    projects: ["echis-v3", "living-goods-ngsa", "mamas-hub", "digital-health-ecosystem-project"],
  }),
  page({
    slug: "offline-first-mobile-tools",
    title: "Offline-first mobile tools",
    layer: "community",
    heading: "Apps that keep working when the network does not",
    intro: "We build mobile tools on the Android FHIR SDK that work through a full day without a connection and sync when one is found.",
    deliver: [
      ["Full function offline", "Workers can register, assess and refer with no signal, with nothing lost."],
      ["Reliable sync", "Data syncs when a connection returns, with conflicts handled so records stay correct."],
      ["Standards-based data", "Records stored in HL7 FHIR, so they can move into other systems later."],
    ],
    projects: ["echis-v3", "south-sudan-emr", "chanjoke", "ai-powered-cdss-and-cervical-cancer-population", "liberia-electronic-medical-record-system"],
  }),
  page({
    slug: "supervisor-applications",
    title: "Supervisor applications",
    layer: "community",
    heading: "Give supervisors a clear view of the work in the field",
    intro: "A supervisor app and web portal that turn field data into a ranked task list, with checks that confirm visits took place.",
    deliver: [
      ["Prioritised task lists", "Field data turned into the households and workers that need attention first."],
      ["Visit verification", "SMS checks that confirm a household visit happened."],
      ["Web portal", "Programme managers see performance across areas without waiting for reports."],
    ],
    projects: ["living-goods-ngsa"],
  }),
  page({
    slug: "chw-registry-systems",
    title: "CHW registry systems",
    layer: "community",
    heading: "Know who your community health workers are and where they work",
    intro: "Registries and assessments that give ministries a reliable list of community health workers to plan, pay and supervise against.",
    deliver: [
      ["Registry design and build", "A single master list of workers, their training and the areas they serve."],
      ["Registry assessments", "A review of existing registries, with priorities for improving them."],
      ["Connection to other systems", "Links to the apps and national systems that depend on the list."],
    ],
    projects: ["registry-assessment"],
  }),

  // ---- facility systems
  page({
    slug: "openmrs-deployments",
    title: "OpenMRS deployments",
    layer: "facility",
    heading: "An open-source medical record, set up for your facility",
    intro: "We install, configure and support OpenMRS, and train your staff to use it in the way your teams deliver care.",
    deliver: [
      ["Setup and configuration", "Forms, concepts and workflows adapted to your services and national requirements."],
      ["Migration from paper and older systems", "Existing registers and records moved into one patient record."],
      ["Training and support", "Training by role, then support after go-live."],
    ],
    projects: ["i-tech-haiti-isanteplus", "bethany-kids-kijabe-hospital", "openmrs-and-bahmni-powered-electronic-patient", "llm-powered-patient-summaries-st-joseph-health"],
  }),
  page({
    slug: "lab-systems-openelis",
    title: "Lab systems (OpenELIS)",
    layer: "facility",
    heading: "Laboratory orders and results that stay with the patient",
    intro: "OpenELIS laboratory systems that receive orders from the consultation room and return results to the patient record.",
    deliver: [
      ["Orders and results", "Tests ordered in the clinic, results returned to the patient's record."],
      ["Connected to the EMR", "Works alongside the electronic medical record, so lab data is not copied by hand."],
      ["Reports", "Lab workload and turnaround reports for managers."],
    ],
  }),
  page({
    slug: "pharmacy-management",
    title: "Pharmacy management",
    layer: "facility",
    heading: "Prescriptions that reach the pharmacy, and stock that stays accurate",
    intro: "Pharmacy tools in the same system as care, so prescriptions arrive without a paper slip and stock is deducted as you dispense.",
    deliver: [
      ["Electronic prescriptions", "Orders go from the clinician to the pharmacy counter."],
      ["Dispensing and stock", "Stock is deducted at dispensing and tracked across stores."],
      ["Reports", "Stock and consumption reports for managers and ministries."],
    ],
    projects: ["liberia-electronic-medical-record-system"],
  }),
  page({
    slug: "billing",
    title: "Billing",
    layer: "facility",
    heading: "Billing in the same system as care",
    intro: "Billing built into the patient record, so finance and clinical records match.",
    deliver: [
      ["Charges from care", "Services ordered and delivered are billed from the same record."],
      ["Payment options", "Cash and insurance payments, and links to payment platforms such as M-TIBA."],
      ["Finance reports", "Revenue and outstanding balances by department."],
    ],
    projects: ["ehospital-m-tiba-integration", "bahir-dar-specialty-eye-center-project", "liberia-electronic-medical-record-system"],
  }),
  page({
    slug: "offline-emr",
    title: "Offline EMR for low-connectivity environments",
    layer: "facility",
    heading: "An electronic medical record that works on 2G or none at all",
    intro: "We have deployed electronic medical records in facilities with little or no connectivity, with data that syncs when a connection is available.",
    deliver: [
      ["Local-first design", "The record works on site, with no dependence on a live connection."],
      ["Sync when connected", "Data moves to a central system when a link is found, even a slow one."],
      ["Low-resource hardware", "Set up for the power and equipment that facilities actually have."],
    ],
    projects: ["south-sudan-emr", "liberia-electronic-medical-record-system"],
  }),

  // ---- health information exchange
  page({
    slug: "hie-design-and-implementation",
    title: "HIE design and implementation",
    layer: "exchange",
    heading: "Design the connections before you build the systems",
    intro: "We design and implement health information exchanges, with standards and governance part of the architecture from the start.",
    deliver: [
      ["Architecture and blueprint", "How systems, registries and services connect, and who owns what."],
      ["Implementation", "Exchange components built and deployed with your team."],
      ["Standards and governance", "Shared standards and data-sharing rules agreed early."],
    ],
    projects: ["kisumu-hie-safe-mama-tech", "kenya-digital-health-superhighway", "mozambique-health-information-exchange", "bahmni-support-for-indicator-level-reporting", "covid-19-digital-square-openhie-data-exchange", "openhie-specification-technical-contribution"],
  }),
  page({
    slug: "shared-health-records",
    title: "Shared Health Records",
    layer: "exchange",
    heading: "One record that follows the patient between facilities",
    intro: "Shared health records that let authorised clinicians see a patient's history wherever they are treated.",
    deliver: [
      ["Record design", "What goes in the shared record and in what form."],
      ["Patient matching", "Linking records that belong to the same person across systems."],
      ["Access and consent", "Rules for who can see what, and an audit of who did."],
    ],
    projects: ["kenya-digital-health-superhighway", "kisumu-hie-safe-mama-tech"],
  }),
  page({
    slug: "fhir-interoperability",
    title: "FHIR interoperability",
    layer: "exchange",
    heading: "Systems that exchange data in a common language",
    intro: "We build integrations on HL7 FHIR, so information moves safely between systems without re-entry.",
    deliver: [
      ["FHIR implementation guides", "National and programme profiles that systems agree to follow."],
      ["Integrations", "Connections between EMRs, registries and reporting systems."],
      ["Testing", "Checks that systems exchange data correctly before go-live."],
    ],
    projects: ["kenya-digital-health-superhighway", "chanjoke", "kisumu-hie-safe-mama-tech", "mozambique-health-information-exchange", "psi-fhir-implementation-for-remote-stewardship", "smart-applications-dha-certification-and-fhir", "bahmni-snomed"],
  }),
  page({
    slug: "openhim-deployments",
    title: "OpenHIM deployments",
    layer: "exchange",
    heading: "An interoperability layer that routes and secures exchange",
    intro: "We deploy OpenHIM as the layer that connects point-of-care systems, registries and national platforms.",
    deliver: [
      ["Setup and configuration", "Channels, routing and security set up for your systems."],
      ["Monitoring", "Visibility into what was exchanged and what failed."],
      ["Support", "Maintenance and handover to your own team."],
    ],
    projects: ["kisumu-hie-safe-mama-tech", "mozambique-health-information-exchange", "covid-19-digital-square-openhie-data-exchange"],
  }),
  page({
    slug: "digital-health-passports",
    title: "Digital Health Passports",
    layer: "exchange",
    heading: "Verifiable health records a person can carry",
    intro: "Digital health passports that let a person show a trusted record, such as a vaccination, across facilities and borders.",
    deliver: [
      ["Verifiable records", "Records that can be checked without calling the issuing system."],
      ["Standards-based", "Built on open standards so other countries and systems can accept them."],
      ["Privacy by design", "Only what is needed is shown, with the person's consent."],
    ],
    projects: ["afyamoja"],
  }),
  page({
    slug: "cross-border-data-exchange",
    title: "Cross-border data exchange",
    layer: "exchange",
    heading: "Health data that can travel with a patient across a border",
    intro: "Technical and governance work that lets countries share health data for continuity of care and epidemic control.",
    deliver: [
      ["Exchange design", "How data moves between national systems, and what is shared."],
      ["Governance", "Agreements and rules that protect data on both sides of the border."],
      ["Regional alignment", "Work with regional bodies so countries follow the same approach."],
    ],
    projects: ["igad-cross-border-framework", "local-health-system-sustainability-strengthening"],
  }),

  // ---- disease surveillance (disease-surveillance, pharmacovigilance-systems and clinical-trial-registries are still filed under national)
  page({
    slug: "contact-tracing",
    title: "Digital contact tracing",
    layer: "surveillance",
    heading: "Trace contacts quickly, wherever the case is found",
    intro: "Digital contact tracing that lets teams list, follow up and monitor contacts of confirmed cases, in one place.",
    deliver: [
      ["Contact listing", "Record contacts of a case and follow each one up."],
      ["Mobile follow-up", "Tracers record daily checks on a phone, including offline."],
      ["Shared view", "Response teams see who has been reached and who has not."],
    ],
    projects: ["commtact-goal-global-digital-contact-tracing"],
  }),
  page({
    slug: "amr-hai-surveillance",
    title: "AMR and HAI surveillance",
    layer: "surveillance",
    heading: "Track resistant and hospital-acquired infections",
    intro: "Digital tools for recording and analysing antimicrobial resistance and hospital-acquired infections, so facilities and ministries can see patterns.",
    deliver: [
      ["Case and lab capture", "Structured records of infections and test results."],
      ["Shared definitions", "Standard case definitions so facilities report the same way."],
      ["Analysis", "Dashboards that show trends across facilities."],
    ],
    projects: ["antimicrobial-resistance-and-hospital-acquired"],
  }),

  // ---- national health systems
  page({
    slug: "immunization-registries",
    title: "National immunization registries",
    layer: "national",
    heading: "Know who is vaccinated, and who is not",
    intro: "National immunisation registries that record each dose and give programmes the information to reach every child.",
    deliver: [
      ["Individual-level records", "Each child and each dose recorded once."],
      ["Standards-based exchange", "FHIR and WHO SMART Guidelines for interoperability with other systems."],
      ["Programme reports", "Coverage and stock information for planning."],
    ],
    projects: ["chanjoke", "who-smart-guidelines-for-immunization-nigeria", "immunization-registry-digital-adaptation-kit-and"],
  }),
  // Will move to the Disease Surveillance layer (layer: "surveillance").
  page({
    slug: "disease-surveillance",
    title: "Disease surveillance",
    layer: "national",
    heading: "Detect and respond to outbreaks with data from the field",
    intro: "Surveillance systems that let officers report cases from the field and give public-health teams a live view.",
    deliver: [
      ["Field reporting", "Mobile tools for surveillance officers, working offline."],
      ["Fast deployment", "Built on Open Health Stack so a first version can be in use within days."],
      ["Dashboards", "A live view of cases for response teams."],
    ],
    projects: [
      "nphiis",
      "commtact-goal-global-digital-contact-tracing",
      "antimicrobial-resistance-and-hospital-acquired",
      "ai-for-cervical-cancer-surveillance-and-decision",
      "ohs-player",
    ],
  }),
  page({
    slug: "cancer-registries",
    title: "Cancer registries",
    layer: "national",
    heading: "A national picture of cancer, built from facility data",
    intro: "Digital cancer registries that collect, check and report cancer data to guide planning and research.",
    deliver: [
      ["Registry system", "Case collection, quality checks and follow-up."],
      ["Reporting", "Data for national cancer reports."],
      ["Governance", "Access rules and data protection."],
    ],
    projects: ["nacare-ke", "ai-powered-cdss-and-cervical-cancer-population"],
  }),
  // Will move to the Disease Surveillance layer (layer: "surveillance").
  page({
    slug: "pharmacovigilance-systems",
    title: "Pharmacovigilance systems",
    layer: "national",
    heading: "Report and track adverse reactions to medicines and vaccines",
    intro: "Pharmacovigilance systems that make it easy to report a suspected reaction and help regulators act on the data.",
    deliver: [
      ["Reporting tools", "Simple forms for health workers and the public."],
      ["Case review", "Workflows for regulators to review and classify reports."],
      ["Digital public good", "Our PvERS II application is recognised as a Digital Public Good."],
    ],
    projects: ["pharmacovigilance-electronic-reporting-system", "mcaz-adr-e-reporting-and-e-clinical-trials"],
  }),
  page({
    slug: "dhis2-reporting",
    title: "DHIS2 & aggregate reporting",
    layer: "national",
    heading: "Reporting that reaches DHIS2 without re-entry",
    intro: "We configure DHIS2 and connect source systems to it, so aggregate reports are accurate and on time.",
    deliver: [
      ["Configuration", "Data sets, indicators and dashboards set up for your programme."],
      ["Integration", "Data from EMRs and registries flows into DHIS2."],
      ["Training", "Training for the people who enter, check and use the data."],
    ],
    projects: ["electronic-kenya-quality-model-for-health-ekqmh", "determining-the-total-cost-of-ownership-of", "liberia-electronic-medical-record-system"],
  }),
  // Will move to the Disease Surveillance layer (layer: "surveillance").
  page({
    slug: "clinical-trial-registries",
    title: "National clinical trial registries",
    layer: "national",
    heading: "A national record of the clinical trials taking place",
    intro: "Registries that list clinical trials in a country, so regulators, researchers and the public can see them.",
    deliver: [
      ["Registry system", "Submission, review and publication of trial records."],
      ["Standards alignment", "Records that follow international trial-registry practice."],
      ["Public access", "A searchable public list."],
    ],
    projects: ["ppb-ctr", "mcaz-adr-e-reporting-and-e-clinical-trials"],
  }),
  page({
    slug: "sdg-monitoring",
    title: "SDG monitoring",
    layer: "national",
    heading: "Track progress on health goals with data you trust",
    intro: "Systems that bring health indicators together so countries can monitor progress against the Sustainable Development Goals.",
    deliver: [
      ["Indicator tracking", "Health indicators defined once and calculated the same way each time."],
      ["Data from many sources", "Facility, programme and survey data brought together."],
      ["Dashboards", "Views for ministries, partners and the public."],
    ],
    projects: ["sustainable-development-goals-monitoring-and"],
  }),

  // ---- policy, advisory and capacity building
  page({
    slug: "who-cybersecurity-guidelines",
    title: "WHO cybersecurity guidelines",
    layer: "policy",
    heading: "Keep patient-level health systems secure, confidential and private",
    intro: "Guidance and toolkits that help countries protect health data and the systems that hold it.",
    deliver: [
      ["Guidelines", "Practical guidance for institutions on securing health information systems."],
      ["Toolkits", "Checklists and templates teams can apply straight away."],
      ["Adoption support", "Help to apply the guidance in a national setting."],
    ],
    projects: ["who-cybersecurity-guidelines", "openmrs-global-goods-rapid-project", "the-karen-hospital-data-protection-and"],
  }),
  page({
    slug: "igad-data-governance",
    title: "Cross-border data governance (IGAD)",
    layer: "policy",
    heading: "Rules for sharing health data across member states",
    intro: "A framework for health data protection and sharing across borders, supporting continuity of care and epidemic control.",
    deliver: [
      ["Framework", "Principles and rules agreed by member states."],
      ["Consultation", "Work with ministries and regional bodies to reach agreement."],
      ["Putting it into practice", "Guidance for applying the framework in national systems."],
    ],
    projects: ["igad-cross-border-framework", "kenya-digital-health-policy-and-legal-frameworks", "technical-assistance-platform-uganda-hie-data"],
  }),
  page({
    slug: "fhir-smart-capacity-building",
    title: "FHIR and SMART Guidelines capacity building",
    layer: "policy",
    heading: "Build the skills to use FHIR and SMART Guidelines in your own systems",
    intro: "Training and mentoring that help teams apply HL7 FHIR and WHO SMART Guidelines to real projects.",
    deliver: [
      ["Hands-on training", "Courses that work on your own systems and data."],
      ["Mentoring", "Support while your team builds its first implementations."],
      ["Materials", "Guides and examples your team can keep using."],
    ],
    projects: ["practical-application-of-who-smart-guidelines", "technical-assistance-platform-smart-guidelines"],
  }),
  page({
    slug: "policy-domestication",
    title: "Digital health policy domestication",
    layer: "policy",
    heading: "Turn regional and global digital health policy into national practice",
    intro: "We help governments adapt digital health policies and strategies to their own laws, systems and priorities.",
    deliver: [
      ["Policy review", "How a regional or global policy fits your national context."],
      ["Drafting", "National policy and implementation plans, written with your teams."],
      ["Stakeholder engagement", "Workshops that bring ministries and partners to the same plan."],
    ],
    projects: ["kenya-digital-health-policy-and-legal-frameworks", "technical-assistance-platform-uganda-hie-data"],
  }),
  page({
    slug: "africa-on-fhir",
    title: "Africa on FHIR",
    layer: "policy",
    heading: "Grow FHIR skills and adoption across Africa",
    intro: "We take part in Africa on FHIR, building the skills and shared practice that help countries adopt HL7 FHIR.",
    deliver: [
      ["Community of practice", "A place for implementers to share what works."],
      ["Training", "Learning for developers and informaticians."],
      ["Shared resources", "Guides and examples that countries can reuse."],
    ],
    projects: ["africa-on-fhir"],
  }),
  page({
    slug: "dhpns-training",
    title: "DHPNS training",
    layer: "policy",
    heading: "Training that prepares your teams to adopt DHPNS",
    intro: "Training for ministries and partner teams, so they can understand, plan for and use DHPNS in their work.",
    deliver: [
      ["Role-based sessions", "Content pitched at policy makers, managers and technical staff."],
      ["Practical exercises", "Work on your own context and systems."],
      ["Follow-up support", "Help after the training as teams put it into practice."],
    ],
    projects: ["digital-health-planning-national-systems"],
  }),
  page({
    slug: "total-cost-of-ownership",
    title: "Total Cost of Ownership frameworks",
    layer: "policy",
    heading: "Know what a digital health system will cost to run, not only to build",
    intro: "Frameworks that help governments and partners plan realistic ownership of a system over its life.",
    deliver: [
      ["Cost model", "Build, hosting, support, training and replacement costs, set out together."],
      ["Ownership planning", "Who pays for what, and when, after the project ends."],
      ["Options compared", "Different approaches compared on the cost of running them."],
    ],
    projects: ["determining-the-total-cost-of-ownership-of"],
  }),
  page({
    slug: "afcfta-pharma-initiative",
    title: "AfCFTA pharma initiative",
    layer: "policy",
    heading: "Digital support for pharmaceutical trade across the African continent",
    intro: "We support the African Continental Free Trade Area's pharmaceutical work with digital systems and data standards.",
    deliver: [
      ["Data standards", "Shared product and supply data that countries can exchange."],
      ["Digital platforms", "Systems that support regional pharmaceutical trade."],
      ["Advisory", "Support to institutions working on the initiative."],
    ],
    projects: ["afcfta-anchored-pharma-initiative"],
  }),
];

/** The line about a solution that has its own hand-written page (the others take their intro from the catalog). */
const HAND_WRITTEN: Record<string, string> = {
  ehospital: "Registration, lab, pharmacy, billing and stock in one open-source system, running in Kenya, South Sudan, Ethiopia and Nigeria.",
};

/** The solutions of a layer as cards: the items listed on /solutions, each with the line from its own page. */
export function solutionLinks(layerSlug: string) {
  const layer = fallbackSolutionsPage.layers.find((l) => l.slug === layerSlug);
  if (!layer) throw new Error(`solution-catalog: no layer "${layerSlug}"`);
  return layer.whatWeDo.map(({ text, url }) => {
    const slug = (url ?? "").replace("/solutions/", "");
    const own = catalogSolutionPages.find((p) => p.slug === slug);
    return { title: text, text: own?.intro ?? HAND_WRITTEN[slug] ?? null, url: url ?? "" };
  });
}

/** The category pages for the five layers other than community health (whose page is written by hand in solution-pages.ts). */
export const categorySolutionPages: SolutionPage[] = (["facility", "exchange", "national", "surveillance", "policy"] as const).map((key) => {
  const { slug, name, image } = LAYERS[key];
  const layer = fallbackSolutionsPage.layers.find((l) => l.slug === slug);
  if (!layer) throw new Error(`solution-catalog: no layer "${slug}"`);
  const id = `solution_${slug.replace(/-/g, "_")}`;
  return {
    slug,
    title: name,
    seo: { metaTitle: `${name} | IntelliSOFT Consulting`, metaDescription: layer.intro.length > 170 ? `${layer.intro.slice(0, 167)}...` : layer.intro },
    eyebrow: `Solutions · ${name}`,
    heading: layer.heading,
    intro: layer.intro,
    cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: `${id}_talk` },
    image,
    solutionsEyebrow: "Our solutions",
    solutionsHeading: `${name} solutions`,
    solutions: solutionLinks(slug),
    projects: [], // the projects are shown on the solution pages
    closeHeading: `Working on ${name.toLowerCase()}? Tell us where you are starting from.`,
    closeText: "Share your setting and what you need to record or report. We respond within 24 hours.",
    closeCta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: `${id}_close_talk` },
    closeCtaSecondary: { label: "Submit an RFP", url: "/contact", variant: "outline", trackingId: `${id}_close_rfp` },
  };
});
