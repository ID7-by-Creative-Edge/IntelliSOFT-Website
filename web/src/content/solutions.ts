import type { Media, SolutionsPage } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });
const CAPTION = "Illustrative image · Not project documentation.";
const list = (...items: string[]) => items.map((text) => ({ text }));

/**
 * The /solutions page, used until the "Solutions Page" entry is published in Strapi.
 * The layer copy, tools and featured work are from the design. The photos are stand-ins (labelled "Illustrative image")
 * until the client supplies theirs, and the closing call to action is draft copy.
 */
export const fallbackSolutionsPage: SolutionsPage = {
  seo: {
    metaTitle: "Our Solutions | IntelliSOFT Consulting",
    metaDescription:
      "One health system, five connected layers: community health, facility systems, health information exchange, national systems, and policy and advisory work across Africa.",
  },
  eyebrow: "Solutions",
  heading: "One health system, every level connected.",
  intro: "One health system, five connected layers. Start with where your challenge sits.",
  layersLabel: "Five layers",
  layers: [
    {
      slug: "community-health",
      learnMoreUrl: "/solutions/community-health",
      name: "Community Health",
      icon: "home",
      heading: "Health starts at home, not at the hospital.",
      intro: "Put practical information in the hands of community health workers — and connect their work to supervisors and the wider health system.",
      whatWeDo: list(
        "Community Health Information Systems",
        "Community Health Toolkit integrations",
        "mHealth tools for CHWs",
        "Offline-first mobile tools",
        "Supervisor applications",
        "CHW registry systems",
      ),
      featuredTitle: "eCHIS V3.0\nLiving Goods NGSA",
      featuredCategory: "Community care & supervision",
      featuredCaption: CAPTION,
      featuredUrl: "/work",
      featuredImage: photo("blood-pressure", "A community health worker taking a patient's blood pressure"),
    },
    {
      slug: "facility-systems",
      learnMoreUrl: "/solutions/ehospital",
      name: "Facility Systems",
      icon: "facility",
      heading: "Running a hospital on data, not paper.",
      intro: "Connect patient records and operational workflows around the way teams deliver care, including environments where connectivity is limited.",
      whatWeDo: list(
        "eHospital (Bahmni-powered)",
        "OpenMRS deployments",
        "Lab systems (OpenELIS)",
        "Pharmacy management",
        "Billing",
        "Offline EMR for low-connectivity environments",
      ),
      featuredTitle: "Botswana National EMR\nSouth Sudan EMR",
      featuredCategory: "Electronic medical records",
      featuredCaption: CAPTION,
      featuredUrl: "/work",
      featuredImage: photo("clinic-computer", "A clinician using an electronic medical record on a computer"),
    },
    {
      slug: "health-information-exchange",
      name: "Health Information Exchange",
      icon: "network",
      heading: "Making data flow between systems, between facilities, between countries.",
      intro: "Design the connections that let information travel with care. Standards and governance belong in the architecture from the beginning.",
      whatWeDo: list(
        "HIE design and implementation",
        "Shared Health Records",
        "FHIR interoperability",
        "OpenHIM deployments",
        "Digital Health Passports",
        "Cross-border data exchange",
      ),
      featuredTitle: "Kisumu HIE Safe Mama Tech\nKenya Digital Health Superhighway",
      featuredCategory: "Connected health information",
      featuredUrl: "/work",
      flowSteps: list("Records", "Exchange", "Care"),
      flowCaption: "Conceptual information flow",
    },
    {
      slug: "national-systems",
      name: "National Health Systems",
      icon: "trend",
      heading: "When a country needs to see the full picture.",
      intro: "Bring clinical and programme information into a coordinated national view for reporting, monitoring and public-health decision-making.",
      whatWeDo: list(
        "National immunization registries",
        "Disease surveillance",
        "Cancer registries",
        "Pharmacovigilance systems",
        "DHIS2 & aggregate reporting",
        "National clinical trial registries",
        "SDG monitoring",
      ),
      featuredTitle: "ChanjoKE\nNaCaRe-KE\nNPHIIS",
      featuredCategory: "National registries & surveillance",
      featuredCaption: CAPTION,
      featuredUrl: "/work/chanjoke",
      featuredImage: photo("working-records", "Two colleagues reviewing records together"),
    },
    {
      slug: "policy-advisory",
      name: "Policy, Advisory & Capacity Building",
      icon: "shield",
      heading: "The rules that govern how systems are built, governed, and sustained.",
      intro: "Make the technical work sustainable through policy, shared standards, institutional capability and realistic ownership frameworks.",
      whatWeDo: list(
        "WHO cybersecurity guidelines",
        "Cross-border data governance (IGAD)",
        "FHIR and SMART Guidelines capacity building",
        "Digital health policy domestication",
        "Africa on FHIR",
        "DHPNS training",
        "Total Cost of Ownership frameworks",
        "AfCFTA pharma initiative",
      ),
      featuredTitle: "WHO Cybersecurity Guidelines\nIGAD Cross-Border Framework",
      featuredCategory: "Policy & institutional capability",
      featuredUrl: "/work",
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
