import type { Article, InsightsPage, Media } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

/**
 * News, articles and event recaps, used until entries are published in Strapi ("Article"). The titles, summaries and
 * the full "Offline first" article are from the page masters "12 Insights: News & Articles" and "13 Article (single)".
 * Only articles with a `body` get a page; the rest show in the list without a link until their text is supplied.
 * The design shows only a month or a year for most items, so their ISO `date` (used for sorting) is a best guess.
 * Pictures are left out where the design says "real photo needed"; the three that reuse a homepage photo match the
 * homepage news strip.
 */
export const fallbackArticles: Article[] = [
  {
    slug: "open-health-stack-software-foundation",
    featuredRank: 1,
    title: "IntelliSOFT backs the launch of the Open Health Stack Software Foundation",
    category: "News",
    topic: "Open source",
    country: "Global",
    date: "2026-07-01",
    dateLabel: "July 2026",
    readMinutes: 3,
    excerpt:
      "The Linux Foundation announced a community-governed home for open-source digital health, with an AI Commons pillar co-developed with WHO. IntelliSOFT is a supporting organisation and a contributing implementer of the OHS Player.",
    linkLabel: "Read the story",
  },
  {
    slug: "nphiis-mpox-response",
    featuredRank: 2,
    title: "NPHIIS goes live in Kenya's Mpox response, supporting 216+ surveillance officers",
    category: "News",
    topic: "Surveillance",
    country: "Kenya",
    date: "2025-09-01",
    dateLabel: "September 2025",
    readMinutes: 2,
  },
  {
    slug: "digital-public-goods",
    featuredRank: 3,
    title: "Two apps we built are now recognised Digital Public Goods",
    category: "News",
    topic: "Standards",
    country: "Global",
    date: "2023-01-12",
    dateLabel: "January 2023",
    readMinutes: 2,
    excerpt: "PvERS II and the Newborn Nutrition Reference Application meet the DPG standard.",
    image: photo("dashboard-laptop", "A laptop showing a health information dashboard"),
  },
  {
    slug: "cervical-cancer-ai-compendium",
    featuredRank: 4,
    title: "Our cervical cancer AI work features in a global compendium of real-world health AI",
    category: "News",
    topic: "AI in health",
    country: "Global",
    date: "2026-03-01",
    dateLabel: "2026",
    readMinutes: 2,
  },
  {
    slug: "principles-for-digital-development-endorser",
    featuredRank: 5,
    title: "IntelliSOFT named a Gold-Level Endorser of the Principles for Digital Development",
    category: "News",
    tagLabel: "Recognition",
    topic: "Standards",
    country: "Global",
    date: "2025-06-01",
    readMinutes: 2,
  },
  {
    slug: "redefining-transfusion-medicine",
    title: "Redefining transfusion medicine: the case for Patient Blood Management",
    category: "Article",
    topic: "Blood safety",
    country: "Kenya",
    date: "2026-06-14",
    dateLabel: "2026",
    author: "Abigael Gichana",
    excerpt: "World Blood Donor Day 2026 is a chance to move from managing donor supply to managing each patient's own blood.",
    image: photo("blood-pressure", "A health worker taking a patient's blood pressure"),
  },
  {
    slug: "future-hospital-in-africa-is-digital",
    title: "The future hospital in Africa is digital",
    category: "Article",
    topic: "Hospital systems",
    country: "Kenya",
    date: "2022-11-01",
    dateLabel: "November 2022",
    readMinutes: 4,
    excerpt: "How eHospital brings medical records, laboratory and ERP into one system built for African facilities.",
  },
  {
    slug: "designing-with-the-user",
    title: "Designing with the user: empowering healthcare through digital solutions",
    category: "Article",
    topic: "Design",
    country: "Global",
    date: "2022-12-01",
    author: "Mercy Wanjama",
    readMinutes: 4,
    excerpt:
      "What building AMR and hospital-infection surveillance tools with FIND taught us about starting from the user's pain points.",
    image: photo("working-records", "Colleagues reviewing patient records together"),
  },
  {
    slug: "award-to-expand-community-health-solutions",
    title: "IntelliSOFT receives award to expand digital health solutions for community health",
    category: "News",
    topic: "Community health",
    country: "Global",
    date: "2023-01-05",
    dateLabel: "January 2023",
    readMinutes: 2,
    excerpt: "PATH funded four Africa-based organisations to extend tools for community health workers. We are one of them.",
  },
  {
    slug: "tanzania-health-informatics-association-launch",
    title: "Digital Health Convergence and the launch of the Tanzania Health Informatics Association",
    category: "Event",
    topic: "Community",
    country: "Tanzania",
    date: "2023-08-01",
    dateLabel: "August 2023",
    meta: "Event recap",
    excerpt:
      "Our team joined Tanzania's Ministry of Health and partners in Dar es Salaam for the launch of TAHIA.",
  },
  {
    slug: "global-goods-innovators-summit-2023",
    title: "Global Goods Innovators Summit 2023",
    category: "Event",
    topic: "Community",
    country: "Tanzania",
    date: "2023-06-01",
    dateLabel: "June 2023",
    meta: "Event recap",
    linkLabel: "Read the recap",
    excerpt: "Digital health builders from across Africa met in Tanzania to discuss how to sustain global goods. Here is what we took away.",
  },
  {
    slug: "offline-first-emr-south-sudan",
    title: "Offline first: five lessons from deploying an EMR on 2G in South Sudan",
    category: "Article",
    topic: "Hospital systems",
    country: "South Sudan",
    date: "2026-10-14",
    dateLabel: "14 October 2026",
    readMinutes: 7,
    updated: "October 2026",
    author: "Mercy Wanjama",
    excerpt: "Five lessons from adapting eHospital into the South Sudan EMR, for any team planning a facility system where connectivity is poor.",
    imageCaption:
      "Health workers at Juba Teaching and Referral Hospital train on the South Sudan EMR, built on eHospital. The system keeps working when the network drops.",
    tags: [{ text: "eHospital" }, { text: "Offline-first" }, { text: "DHIS2" }, { text: "HIV care" }, { text: "South Sudan" }],
    body: [
      {
        type: "text",
        text:
          "In June 2018, health workers in South Sudan tracked 25,821 people on antiretroviral therapy with paper cards, registers and monthly forms. Following one patient from diagnosis to viral suppression meant searching through stacks of paper. In 2019 we worked with the Ministry of Health and IntraHealth International to replace that paper at two busy pilot sites: Juba Teaching and Referral Hospital and Nimule Hospital.\n\nWe adapted eHospital, our Bahmni-based hospital system, into the South Sudan EMR. Five lessons from that work apply to any team planning a facility system in a low-connectivity setting.",
      },
      { type: "heading", text: "1. Assess readiness before you build" },
      {
        type: "text",
        text:
          "We visited both facilities before design started and checked power, network, hardware and staff workload. The visits showed unreliable electricity, unstable internet and stretched teams. Each finding became a requirement: offline capture, a hardware list for procurement, and a phased rollout that kept training away from the busiest clinics.",
      },
      { type: "heading", text: "2. Design for offline from day one" },
      {
        type: "text",
        text:
          "Juba and Nimule run on 2G when they have a connection at all. We switched on Bahmni Connect so clinicians keep recording care offline, on desktops or tablets, and sync when the network returns. Community health workers use the same feature to trace patients lost to follow-up in areas with no signal.",
      },
      { type: "quote", text: "It made work easier in data collection.", caption: "Clinician feedback, SSEMR pilot facilities" },
      { type: "heading", text: "3. Let staff enter data after the visit" },
      {
        type: "text",
        text:
          "Understaffed clinics can't always type during a consultation. The EMR accepts entry at the point of care and from the day's paper card later on. That choice kept people using it through the busiest weeks. Our team also reconstructed legacy records, so staff didn't start from an empty system.",
      },
      {
        type: "stat",
        value: "25,821",
        text: "people on antiretroviral therapy in South Sudan tracked on paper in June 2018, before the EMR pilot.",
      },
      { type: "heading", text: "4. Connect to the national system early" },
      {
        type: "text",
        text:
          "The EMR sends aggregate data to South Sudan's national HMIS, which runs on DHIS2. Facility teams now produce monthly ART, PMTCT, ANC and TB/HIV reports from the system instead of tallying registers by hand.",
      },
      { type: "image", caption: "Monthly ART reports come straight from the EMR and flow into the national DHIS2." },
      { type: "heading", text: "5. Leave support on site" },
      {
        type: "text",
        text:
          "We trained a system champion at each site and connected them to the Bahmni and DHIS2 communities of practice. A helpdesk link sits inside the EMR. When a question comes up at 7am, the answer is down the corridor.",
      },
      { type: "subheading", text: "Planning a system for a similar setting?" },
      {
        type: "text",
        text: "We have run this playbook in Kenya and South Sudan. Our implementation team can walk you through what it would take at your facilities.",
      },
      { type: "cta", cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "article_offline_first_talk" } },
    ],
  },
];

/**
 * The /insights page copy, used until the "Insights Page" entry is published in Strapi. The four publications are listed
 * without download links until the documents are supplied.
 */
export const fallbackInsightsPage: InsightsPage = {
  seo: {
    metaTitle: "Insights: News, Field Notes and Evidence | IntelliSOFT Consulting",
    metaDescription:
      "Project updates, lessons from our implementation teams, and what we're learning about standards, AI and national health systems across Africa.",
  },
  eyebrow: "Insights",
  heading: "News, field notes and evidence from digital health work across Africa",
  intro: "Project updates, lessons from our implementation teams, and what we're learning about standards, AI and national systems.",
  latestLabel: "Latest",
  allHeading: "All insights",
  publicationsEyebrow: "Publications",
  publicationsText: "Kenya's digital health strategy, architecture and standards documents, in one place.",
  publications: [
    {
      title: "Kenya Digital Health Strategy 2025–2030",
      text: "The national five-year roadmap for infrastructure, systems, cloud and connectivity.",
      fileType: "PDF",
    },
    {
      title: "Kenya Health Enterprise Architecture (KHEA) Blueprint",
      text: "The technical blueprint for structuring, integrating and governing Kenya's digital health systems.",
      fileType: "PDF",
    },
    {
      title: "Kenya Health Data Governance Framework",
      text: "How health data is governed across national and county government, with the Digital Health Agency as custodian.",
      fileType: "PDF",
    },
    {
      title: "Digital Health Solutions Standards and Guidelines",
      text: "The technical and quality standards digital health solutions must meet, drawing on ISO, FHIR and NIST.",
      fileType: "PDF",
    },
  ],
  newsletterHeading: "Project news and lessons from the field, for people who run health programmes",
  articleNewsletterEyebrow: "One email a month",
  articleNewsletterHeading: "Get the next field note in your inbox",
};
