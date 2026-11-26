import type { Media, SolutionsPage } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });
const CAPTION = "Illustrative image · Not project documentation.";
const list = (...items: string[]) => items.map((text) => ({ text }));
const solution = (text: string, slug: string) => ({ text, url: `/solutions/${slug}` });

/**
 * The /solutions page, used until the "Solutions Page" entry is published in Strapi.
 * The layer copy, tools and featured work are from the design. The photos are stand-ins (labelled "Illustrative image")
 * until the client supplies theirs, and the closing call to action is draft copy.
 */
export const fallbackSolutionsPage: SolutionsPage = {
  seo: {
    metaTitle: "Our Solutions | IntelliSOFT Consulting",
    metaDescription:
      "One health system, six connected layers: community, facility, information exchange, national, disease surveillance, and policy work across Africa.",
  },
  eyebrow: "Solutions",
  heading: "One health system, every level connected.",
  intro: "One health system, six connected layers. Start with where your challenge sits.",
  layersLabel: "Six layers",
  layers: [
    {
      slug: "community-health",
      learnMoreUrl: "/solutions/community-health",
      name: "Community Health",
      icon: "home",
      heading: "Health starts at home, not at the hospital.",
      intro: "Put practical information in the hands of community health workers — and connect their work to supervisors and the wider health system.",
      whatWeDo: [
        solution("Community Health Information Systems", "community-health-information-systems"),
        solution("Community Health Toolkit integrations", "cht-integrations"),
        solution("mHealth tools for CHWs", "mhealth-tools-for-chws"),
        solution("Offline-first mobile tools", "offline-first-mobile-tools"),
        solution("Supervisor applications", "supervisor-applications"),
        solution("CHW registry systems", "chw-registry-systems"),
      ],
      featuredTitle: "eCHIS V3.0\nNext Generation Supervisor App (NGSA)",
      featuredCategory: "Community care & supervision",
      featuredCaption: CAPTION,
      featuredUrl: "/work/echis-v3",
      featuredLabel: "Read the case study",
      featuredImage: photo("blood-pressure", "A community health worker taking a patient's blood pressure"),
    },
    {
      slug: "facility-systems",
      learnMoreUrl: "/solutions/facility-systems",
      name: "Facility Systems",
      icon: "facility",
      heading: "Running a hospital on data, not paper.",
      intro: "Connect patient records and operational workflows around the way teams deliver care, including environments where connectivity is limited.",
      whatWeDo: [
        solution("eHospital (Bahmni-powered)", "ehospital"),
        solution("OpenMRS deployments", "openmrs-deployments"),
        solution("Lab systems (OpenELIS)", "lab-systems-openelis"),
        solution("Pharmacy management", "pharmacy-management"),
        solution("Billing", "billing"),
        solution("Offline EMR for low-connectivity environments", "offline-emr"),
      ],
      featuredTitle: "Botswana National EMR\nSouth Sudan EMR",
      featuredCategory: "Electronic medical records",
      featuredCaption: CAPTION,
      featuredUrl: "/work/botswana-emr",
      featuredLabel: "Read the case study",
      featuredImage: photo("clinic-computer", "A clinician using an electronic medical record on a computer"),
    },
    {
      slug: "health-information-exchange",
      name: "Health Information Exchange",
      icon: "network",
      heading: "Making data flow between systems, between facilities, between countries.",
      intro: "Design the connections that let information travel with care. Standards and governance belong in the architecture from the beginning.",
      whatWeDo: [
        solution("HIE design and implementation", "hie-design-and-implementation"),
        solution("Shared Health Records", "shared-health-records"),
        solution("FHIR interoperability", "fhir-interoperability"),
        solution("OpenHIM deployments", "openhim-deployments"),
        solution("Digital Health Passports", "digital-health-passports"),
        solution("Cross-border data exchange", "cross-border-data-exchange"),
      ],
      featuredTitle: "Kisumu HIE Safe Mama Tech\nKenya Digital Health Superhighway",
      featuredCategory: "Connected health information",
      featuredUrl: "/work/kisumu-hie-safe-mama-tech",
      featuredLabel: "Read the case study",
      flowSteps: list("Records", "Exchange", "Care"),
      flowCaption: "Conceptual information flow",
    },
    {
      slug: "national-systems",
      name: "National Health Systems",
      icon: "trend",
      heading: "When a country needs to see the full picture.",
      intro: "Bring clinical and programme information into a coordinated national view for reporting, monitoring and public-health decision-making.",
      whatWeDo: [
        solution("National immunization registries", "immunization-registries"),
        // Will move to the Disease Surveillance layer.
        solution("Disease surveillance", "disease-surveillance"),
        solution("Cancer registries", "cancer-registries"),
        // Will move to the Disease Surveillance layer.
        solution("Pharmacovigilance systems", "pharmacovigilance-systems"),
        solution("DHIS2 & aggregate reporting", "dhis2-reporting"),
        // Will move to the Disease Surveillance layer.
        solution("National clinical trial registries", "clinical-trial-registries"),
        solution("SDG monitoring", "sdg-monitoring"),
      ],
      featuredTitle: "OpenCHANJO\nNaCaRe-KE",
      featuredCategory: "National registries & surveillance",
      featuredCaption: CAPTION,
      featuredUrl: "/work/chanjoke",
      featuredLabel: "Read the case study",
      featuredImage: photo("working-records", "Two colleagues reviewing records together"),
    },
    {
      slug: "surveillance",
      name: "Disease Surveillance",
      icon: "pulse",
      heading: "Spot outbreaks early and respond with data.",
      intro: "Tools for detecting outbreaks, reporting cases, tracing contacts and monitoring drug safety, so public-health teams can act while it still matters.",
      whatWeDo: [
        solution("Outbreak detection and case reporting", "disease-surveillance"),
        solution("Digital contact tracing", "contact-tracing"),
        solution("AMR and hospital-acquired infection surveillance", "amr-hai-surveillance"),
        solution("Pharmacovigilance reporting", "pharmacovigilance-systems"),
        solution("Clinical trial registries", "clinical-trial-registries"),
      ],
      featuredTitle: "NPHIIS\nCommtact GOAL\nPvERS",
      featuredCategory: "Surveillance & response",
      featuredCaption: CAPTION,
      featuredUrl: "/work/nphiis",
      featuredLabel: "Read the case study",
      featuredImage: photo("dashboard-laptop", "A laptop showing a health information dashboard"),
    },
    {
      slug: "policy-advisory",
      name: "Policy, Advisory & Capacity Building",
      icon: "shield",
      heading: "The rules that govern how systems are built, governed, and sustained.",
      intro: "Make the technical work sustainable through policy, shared standards, institutional capability and realistic ownership frameworks.",
      whatWeDo: [
        solution("WHO cybersecurity guidelines", "who-cybersecurity-guidelines"),
        solution("Cross-border data governance (IGAD)", "igad-data-governance"),
        solution("FHIR and SMART Guidelines capacity building", "fhir-smart-capacity-building"),
        solution("Digital health policy domestication", "policy-domestication"),
        solution("Africa on FHIR", "africa-on-fhir"),
        solution("DHPNS training", "dhpns-training"),
        solution("Total Cost of Ownership frameworks", "total-cost-of-ownership"),
        solution("AfCFTA pharma initiative", "afcfta-pharma-initiative"),
      ],
      featuredTitle: "WHO Cybersecurity Guidelines\nIGAD Cross-Border Framework",
      featuredCategory: "Policy & institutional capability",
      featuredUrl: "/work/who-cybersecurity-guidelines",
      featuredLabel: "Read the case study",
      flowSteps: list("Policy", "Standards", "Practice"),
      flowCaption: "Conceptual information flow",
    },
  ],
  findEyebrow: "Choose your path",
  findHeading: "Find the Right Solution",
  findText: "Pick the pathway that matches your team and goals.",
  findCta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "solutions_find_talk" },
  findCards: [
    {
      icon: "bank",
      title: "Ministries of Health and Public Agencies",
      text: "Build systems that support national priorities, connect institutions, and improve planning oversight.",
      linkUrl: "/who-we-work-with/ministries-of-health",
    },
    {
      icon: "globe",
      title: "Development Partners and Programme Teams",
      text: "Turn programme objectives into practical digital systems, integration, and reporting.",
      linkUrl: "/who-we-work-with/development-partners",
    },
    {
      icon: "hospital",
      title: "Hospitals and Healthcare Providers",
      text: "Connect patient records, clinical teams, and day-to-day facility operations.",
      linkUrl: "/who-we-work-with/hospitals-and-healthcare-providers",
    },
    {
      icon: "globe",
      title: "Researchers and Global Health Institutions",
      text: "Build structured systems for data collection, research coordination, and governance.",
      linkUrl: "/who-we-work-with/researchers-and-global-health-institutions",
    },
  ],
};
