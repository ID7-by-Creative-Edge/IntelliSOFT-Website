import type { CaseStudiesPage, CaseStudy, Media } from "@/types/content";

/** Real photography (small, high-quality WebP: see web/scripts/optimize-images.mjs). */
const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

// Stand-in photos until the client supplies project images. The pages label them "Illustrative image".
const meeting = photo("clinic-computer", "A clinician at a computer showing a patient list, talking with a patient");
const dashboard = photo("dashboard-laptop", "A laptop showing a health dashboard on a desk");
const waiting = photo("clinic-waiting-room", "Mothers and children waiting in a health clinic while health workers prepare to see them");
const records = photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records");
const desk = photo("clinic-desk", "A clinic consultation room with a laptop on the desk");

const PLACEHOLDER = "Placeholder: replace with the client-approved description of this project.";

/**
 * Used until the case studies are published in Strapi. Same shape as the CMS response.
 * ChanjoKE is the full story from the design. The other three use what we know about them plus clearly marked
 * placeholder text for the client to replace.
 */
export const fallbackCaseStudies: CaseStudy[] = [
  {
    slug: "chanjoke",
    title: "Strengthening Immunisation Information in Kenya",
    summary:
      "Working with PATH Digital Square and Kenya's Ministry of Health, we contributed to enhancing ChanjoKE for routine immunisation, using FHIR and WHO SMART Guidelines to support interoperability.",
    ctaLabel: "View the ChanjoKE Project",
    eyebrow: "Kenya · Immunisation & Interoperability",
    category: "Immunisation",
    country: "Kenya",
    featured: true,
    order: 1,
    illustration: "connected-information",
    cover: meeting,
    coverCaption: "Illustrative image · Digital health delivery in context",
    gallery: [meeting, dashboard, waiting, records],
    galleryCaption: "Illustrative image · Health information teams working with digital and paper records. Not project documentation.",
    spotlightTitle: "ChanjoKE",
    spotlightText: "Routine immunisation information",
    facts: [
      { label: "Country", value: "Kenya" },
      { label: "Platform", value: "ChanjoKE" },
      { label: "Focus", value: "Routine immunisation" },
      { label: "Working with", value: "PATH Digital Square and Kenya's Ministry of Health" },
      { label: "Standards", value: "FHIR · WHO SMART Guidelines" },
    ],
    sidebarHeading: "Connecting health information?",
    sidebarText: "Let's talk about your system and its context.",
    seo: {
      metaTitle: "ChanjoKE: Strengthening Immunisation Information in Kenya",
      metaDescription:
        "How IntelliSOFT, with PATH Digital Square and Kenya's Ministry of Health, helped enhance ChanjoKE for routine immunisation using FHIR and WHO SMART Guidelines.",
    },
    story: [
      {
        __component: "story.text-block",
        anchor: "overview",
        navLabel: "Project overview",
        eyebrow: "Project overview",
        heading: "A standards-led contribution to routine immunisation.",
        body: "Working with PATH Digital Square and Kenya's Ministry of Health, we contributed to enhancing ChanjoKE for routine immunisation, using FHIR and WHO SMART Guidelines to support interoperability.",
        lead: true,
        ruleBelow: true,
      },
      {
        __component: "story.text-block",
        anchor: "challenge",
        navLabel: "The challenge",
        eyebrow: "The challenge",
        heading: "Health information needs to connect.",
        body: "Routine immunisation relies on information that can support both care delivery and programme management. When information is held in separate systems, it can be harder to use it across those different needs. The focus of this work was enhancing ChanjoKE for routine immunisation, with interoperability at the centre.",
      },
      {
        __component: "story.text-block",
        anchor: "approach",
        navLabel: "Our approach",
        eyebrow: "Our approach",
        heading: "Build on the platform. Align with standards.",
        body: "Working with PATH Digital Square and Kenya's Ministry of Health, IntelliSOFT contributed to enhancements to ChanjoKE. The work used FHIR and WHO SMART Guidelines to support interoperability rather than treating the platform as an isolated information system.",
      },
      {
        __component: "story.cards-pair",
        cards: [
          {
            eyebrow: "Information exchange",
            title: "FHIR",
            text: "A standard for representing and exchanging health information between digital systems.",
          },
          {
            eyebrow: "Digital health guidance",
            title: "WHO SMART Guidelines",
            text: "A structured approach to translating health recommendations into digital systems.",
          },
        ],
      },
      {
        __component: "story.text-block",
        anchor: "solution",
        navLabel: "The solution",
        eyebrow: "The solution",
        heading: "Enhancing ChanjoKE for routine immunisation.",
        body: "The contribution brought together platform enhancement and standards alignment. FHIR and WHO SMART Guidelines provided the basis for supporting interoperability within the routine immunisation context.",
      },
      {
        __component: "story.connection",
        eyebrow: "The standards-led connection",
        nodes: [
          { title: "Routine immunisation", subtitle: "Programme context" },
          { title: "ChanjoKE", subtitle: "Platform enhancements", highlighted: true },
          { title: "Interoperability", subtitle: "FHIR + WHO SMART" },
        ],
        note: "Conceptual illustration of the project focus, not a technical architecture.",
      },
      {
        __component: "story.bullet-list",
        anchor: "outcomes",
        navLabel: "What the work supports",
        eyebrow: "Outcomes & contribution",
        heading: "What the work supports.",
        intro:
          "The documented contribution is the enhancement of ChanjoKE for routine immunisation, using FHIR and WHO SMART Guidelines to support interoperability.",
        items: [
          { text: "An existing immunisation platform enhanced for routine use." },
          { text: "Standards-informed work that supports interoperability." },
          { text: "Collaboration in Kenya's national health information context." },
        ],
        footnote: "This story describes the scope of our contribution; no quantified impact results are reported here.",
      },
      {
        __component: "story.pull-quote",
        heading: "Better decisions start with connected information.",
        text: "Information gaps affect how care is delivered, programmes are managed and resources are allocated.",
      },
    ],
  },
  {
    slug: "botswana-emr",
    title: "Supporting National EMR Implementation in Botswana",
    summary:
      "Through a government-funded programme implemented by BITRI, our role spans development, deployment, support, and maintenance of a centralised electronic medical records system.",
    ctaLabel: "View the Project",
    eyebrow: "Botswana · Electronic Medical Records",
    category: "Electronic medical records",
    country: "Botswana",
    order: 2,
    illustration: "medical-records",
    cover: dashboard,
    coverCaption: "Illustrative image · Digital health delivery in context",
    gallery: [dashboard],
    galleryCaption: "Illustrative image · Not project documentation.",
    spotlightTitle: "National EMR",
    spotlightText: "Centralised electronic medical records",
    facts: [
      { label: "Country", value: "Botswana" },
      { label: "Focus", value: "Electronic medical records" },
      { label: "Programme", value: "Government-funded, implemented by BITRI" },
      { label: "Our role", value: "Development, deployment, support and maintenance" },
    ],
    sidebarHeading: "Connecting health information?",
    sidebarText: "Let's talk about your system and its context.",
    story: [
      {
        __component: "story.text-block",
        anchor: "overview",
        navLabel: "Project overview",
        eyebrow: "Project overview",
        heading: "A national EMR, from build to maintenance.",
        body: "Through a government-funded programme implemented by BITRI, our role spans development, deployment, support, and maintenance of a centralised electronic medical records system.",
        lead: true,
        ruleBelow: true,
      },
      {
        __component: "story.text-block",
        anchor: "story",
        navLabel: "The story so far",
        eyebrow: "The story",
        heading: "More of this story is on its way.",
        body: PLACEHOLDER,
      },
    ],
  },
  {
    slug: "registry-assessment",
    title: "Registry Assessment Project",
    summary:
      "In a UNICEF-funded project, we are conducting an assessment of community health worker registries across six African countries to generate strategic insights for future planning and monitoring.",
    ctaLabel: "View the Project",
    eyebrow: "Six African countries · Registry Assessment",
    category: "Registry assessment",
    country: "Six African countries",
    order: 3,
    illustration: "registry",
    cover: desk,
    coverCaption: "Illustrative image · Digital health delivery in context",
    gallery: [desk],
    galleryCaption: "Illustrative image · Not project documentation.",
    spotlightTitle: "Registry assessment",
    spotlightText: "Community health worker registries",
    facts: [
      { label: "Scope", value: "Six African countries" },
      { label: "Focus", value: "Community health worker registries" },
      { label: "Funded by", value: "UNICEF" },
      { label: "Purpose", value: "Strategic insights for future planning and monitoring" },
    ],
    sidebarHeading: "Connecting health information?",
    sidebarText: "Let's talk about your system and its context.",
    story: [
      {
        __component: "story.text-block",
        anchor: "overview",
        navLabel: "Project overview",
        eyebrow: "Project overview",
        heading: "Understanding the registry landscape.",
        body: "In a UNICEF-funded project, we are conducting an assessment of community health worker registries across six African countries to generate strategic insights for future planning and monitoring.",
        lead: true,
        ruleBelow: true,
      },
      {
        __component: "story.text-block",
        anchor: "story",
        navLabel: "The story so far",
        eyebrow: "The story",
        heading: "More of this story is on its way.",
        body: PLACEHOLDER,
      },
    ],
  },
  {
    slug: "south-sudan-emr",
    title: "The South Sudan EMR",
    summary:
      "In collaboration with IntraHealth, we developed and implemented the first EMR in South Sudan, an adaptation of eHospital built on Bahmni, strengthening HIV patient management and care continuity at high-volume facilities.",
    ctaLabel: "View the Project",
    eyebrow: "South Sudan · Electronic Medical Records",
    category: "Electronic medical records",
    country: "South Sudan",
    order: 4,
    illustration: "continuity",
    cover: waiting,
    coverCaption: "Illustrative image · Digital health delivery in context",
    gallery: [waiting],
    galleryCaption: "Illustrative image · Not project documentation.",
    spotlightTitle: "South Sudan EMR",
    spotlightText: "HIV patient management and care continuity",
    facts: [
      { label: "Country", value: "South Sudan" },
      { label: "Platform", value: "eHospital, built on Bahmni" },
      { label: "Focus", value: "HIV patient management and care continuity" },
      { label: "Working with", value: "IntraHealth" },
    ],
    sidebarHeading: "Connecting health information?",
    sidebarText: "Let's talk about your system and its context.",
    story: [
      {
        __component: "story.text-block",
        anchor: "overview",
        navLabel: "Project overview",
        eyebrow: "Project overview",
        heading: "The first EMR in South Sudan.",
        body: "In collaboration with IntraHealth, we developed and implemented the first EMR in South Sudan, an adaptation of eHospital built on Bahmni, strengthening HIV patient management and care continuity at high-volume facilities.",
        lead: true,
        ruleBelow: true,
      },
      {
        __component: "story.text-block",
        anchor: "story",
        navLabel: "The story so far",
        eyebrow: "The story",
        heading: "More of this story is on its way.",
        body: PLACEHOLDER,
      },
    ],
  },
];

export const fallbackCaseStudiesPage: CaseStudiesPage = {
  seo: {
    metaTitle: "Case Studies | IntelliSOFT Consulting",
    metaDescription:
      "Digital health projects across Africa, from immunisation information and electronic medical records to registry assessment. See how IntelliSOFT connects information.",
  },
  eyebrow: "Our Work / Case Studies",
  heading: "Connected information.\nBetter health systems.",
  intro:
    "Since 2009, we have worked with institutions to develop and implement digital health solutions. These projects illustrate the range of challenges we help address.",
  listEyebrow: "From community to national level",
  listHeading: "Explore our projects",
  bandEyebrow: "Built for real health systems",
  bandHeading: "Digital health expertise, grounded in context.",
  bandText:
    "We work with ministries of health, public agencies, development partners, programme teams, healthcare providers and research institutions.",
  bandCta: { label: "Explore our solutions", url: "/#solutions", variant: "primary", trackingId: "work_solutions" },
  bandItems: [
    { label: "Systems that connect", value: "Interoperability and standards help health information move between systems and support better decisions." },
    { label: "From design to delivery", value: "Development, implementation, support and maintenance bring digital health work into everyday practice." },
    { label: "Evidence for planning", value: "Registry assessment helps programme teams understand their information landscape and plan what comes next." },
  ],
  ctaEyebrow: "Let's have a conversation",
  ctaHeading: "Working on a digital health project?",
  ctaText: "Tell us what you're trying to solve. Let's explore the way forward.",
  cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "work_talk" },
};
