import type { Media, SolutionPage } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

/**
 * The pages under /solutions/[slug], used until entries are published in Strapi ("Solution Page").
 * Words are from the page masters "03 Solution template (Community Health)" and "04 eHospital" in the design.
 * Left out on purpose until the client supplies them: the eHospital product sheet (the "Download the product sheet"
 * buttons), real project photos (the design marks these "real photo needed"), and a project link for cards that have
 * no case study yet.
 */
export const fallbackSolutionPages: SolutionPage[] = [
  {
    slug: "community-health",
    title: "Community health systems",
    seo: {
      metaTitle: "Community Health Systems | IntelliSOFT Consulting",
      metaDescription:
        "Apps for household visits, referrals and supervision that work offline and report into your national system. See the community health projects IntelliSOFT has delivered.",
    },
    eyebrow: "Community health systems",
    heading: "Tools community health workers use on the doorstep",
    intro: "Apps for household visits, referrals and supervision that work offline and report into your national system.",
    cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "solution_community_talk" },
    ctaSecondary: { label: "See community health projects", url: "/work", variant: "outline", trackingId: "solution_community_work" },
    image: photo("blood-pressure", "A health worker checking a patient's blood pressure"),
    problemEyebrow: "The problem",
    problemHeading: "A community health promoter can carry three apps that don't talk to each other",
    deliverHeading: "What we deliver",
    deliver: [
      { title: "Household and client apps" },
      { title: "Referrals and follow-up" },
      { title: "Supervision tools" },
      { title: "Registries and master lists" },
    ],
    projectsEyebrow: "Featured work",
    projectsHeading: "Community health projects we've delivered",
    projectsCta: { label: "View all projects", url: "/work", variant: "outline", trackingId: "solution_community_all" },
    projectLinkLabel: "Read the project",
    projects: [
      {
        tag: "National",
        client: "Kenya · Ministry of Health",
        title: "eCHIS V3.0, Kenya's next community health information system",
        text: "We are designing and building a single, standards-based care engine for Kenya's Community Health Promoters, linked to the Digital Health Superhighway.",
        url: "/work/echis-v3",
      },
      {
        tag: "Supervision",
        client: "Living Goods",
        title: "Next Generation Supervisor App",
        text: "A supervisor app and web portal that turn field data into a ranked task list, with SMS checks that confirm visits took place.",
        url: "/work/living-goods-ngsa",
      },
      {
        tag: "Assessment",
        client: "UNICEF · six countries",
        title: "Community health worker registry assessment",
        text: "A review of CHW registries in Uganda, Rwanda, Liberia, Libya, Zimbabwe and Côte d'Ivoire, with priorities for each country.",
        url: "/work/registry-assessment",
      },
      {
        tag: "Maternal health",
        client: "National Research Fund · Kabarak University",
        title: "Mama's Hub: the Mother–Child Health Handbook, digitised",
        text: "Built on Google's Open Health Stack in 3 months instead of an estimated 9. Piloted in 3 Nakuru County facilities with 50+ nurses and community health workers trained.",
      },
    ],
    faqEyebrow: "FAQs",
    faqHeading: "Planning a community health system",
    faqs: [
      {
        label: "Will the apps work where there is no network?",
        value:
          "Yes. We build offline-first on the Android FHIR SDK and the Community Health Toolkit. Promoters work through a full day of visits and the app syncs when it finds a connection.",
      },
      {
        label: "Can you build on the tools we already use?",
        value:
          "Usually. We extend the Community Health Toolkit, connect to KHIS and DHIS2, and use HL7 FHIR so your data moves into national systems without re-entry.",
      },
      {
        label: "Who owns the system when the project ends?",
        value:
          "The ministry or programme owner. We build on open-source software, train your team, and hand over documentation so the system outlives the project.",
      },
    ],
    closeEyebrow: "Start with your programme",
    closeHeading: "Planning a community health rollout?",
    closeText: "Tell us how many workers, which counties and what they need to record. We'll respond within 24 hours.",
    closeCta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "solution_community_close_talk" },
    closeCtaSecondary: { label: "Submit an RFP", url: "/contact", variant: "outline", trackingId: "solution_community_close_rfp" },
  },
  {
    slug: "ehospital",
    title: "eHospital",
    seo: {
      metaTitle: "eHospital: Hospital Information System | IntelliSOFT Consulting",
      metaDescription:
        "One open-source patient record for registration, lab, pharmacy, billing and stock, online or offline. eHospital runs in Kenya, South Sudan, Ethiopia and Nigeria.",
    },
    eyebrow: "eHospital · Hospital information system",
    heading: "One patient record for the whole hospital, online or offline",
    intro: "Registration, lab, pharmacy, billing and stock in one open-source system, running in Kenya, South Sudan, Ethiopia and Nigeria.",
    cta: { label: "Schedule a Demo", url: "/contact", variant: "primary", trackingId: "solution_ehospital_demo" },
    badges: [{ text: "Powered by Bahmni" }, { text: "Works offline and on 2G" }, { text: "Bahmni Coalition member" }],
    image: photo("hospital-tablet", "eHospital on a laptop and a tablet"),
    deliverEyebrow: "What's inside",
    deliverHeading: "Every department, one system",
    deliver: [
      {
        title: "Registration & records",
        text: "Unique patient IDs, fast search and one record that follows the patient across departments.",
      },
      {
        title: "Outpatient & inpatient",
        text: "Consultation notes, vitals, orders and ward rounds in the clinician's workflow.",
      },
      {
        title: "Laboratory",
        text: "Orders arrive from the consultation room. Results go back to the patient dashboard.",
      },
      {
        title: "Pharmacy",
        text: "Prescriptions reach the pharmacy counter without a paper slip, with stock deducted as you dispense.",
      },
      {
        title: "Radiology",
        text: "View the imaging queue and upload X-rays to the patient dashboard.",
      },
      {
        title: "Billing & finance",
        text: "Billing sits in the same system as care, so finance and clinical records match.",
      },
      {
        title: "Stores & inventory",
        text: "Track stock across stores and dispensing points, in the same system as care.",
      },
      {
        title: "Reports & appointments",
        text: "Facility and MoH reports, forms configurable to national requirements, DHIS2 export, and missed-appointment lists for follow-up.",
      },
    ],
    stepsEyebrow: "How we implement",
    stepsHeading: "From paper registers to a digital hospital in five steps",
    steps: [
      { title: "Check readiness", text: "We assess power, network, hardware and staff confidence before anything is installed." },
      { title: "Start with few departments", text: "Registration, outpatient and pharmacy go live first, alongside the paper you already use." },
      { title: "Train by department", text: "Sessions start from computer basics when staff need them, then move to live workflows." },
      { title: "Train your champion", text: "One of your staff learns admin, networking and troubleshooting, so support lives in-house." },
      { title: "Add departments in phases", text: "Lab, radiology, inpatient and maternal health follow when your teams are ready." },
    ],
    projectsEyebrow: "Where it runs",
    projectsHeading: "Where eHospital currently runs",
    projectsCta: { label: "See all hospital projects", url: "/work", variant: "outline", trackingId: "solution_ehospital_all" },
    projectLinkLabel: "Read the case study",
    projects: [
      {
        tag: "Kenya",
        client: "Since 2016",
        title: "St. Joseph Health Centre, Nairobi",
        text: "Kenya's first eHospital site. A fully paper-based facility serving about 32,000 people moved to electronic records.",
      },
      {
        tag: "Kenya",
        client: "Since 2018",
        title: "AIC-Cure International Hospital, Kijabe",
        text: "A paediatric orthopaedic teaching hospital replaced four systems and paper consultations with one record.",
      },
      {
        tag: "South Sudan",
        client: "Since 2019 · with IntraHealth",
        title: "Juba Teaching and Referral Hospital and Nimule Hospital",
        text: "eHospital adapted as the South Sudan EMR to track HIV care, viral load and missed appointments, online or off.",
        url: "/work/south-sudan-emr",
      },
    ],
    quotes: [
      {
        quote:
          "The system allows me to view the radiology patient queue and upload X-rays directly to the patient dashboard. I am happy we are now turning into a digital hospital.",
        name: "Ted Okatch",
        role: "Radiologist, AIC-Cure International Hospital, Kijabe",
      },
      {
        quote:
          "The system has reduced my amount of paperwork and allows for patient record retrieval. The system is a positive addition to the hospital and will be of great help moving forward.",
        name: "Sr. Jane Francis",
        role: "St. Joseph Health Centre, Nairobi",
      },
    ],
    faqEyebrow: "FAQs",
    faqHeading: "Before you switch systems",
    faqs: [
      {
        label: "Do we pay licence fees for eHospital?",
        value:
          "eHospital builds on Bahmni, which is free and open-source software, so there is no licence fee for the software itself. You pay for implementation, training, hosting and support, and you keep full ownership of your data.",
      },
      {
        label: "Can eHospital connect to our other systems?",
        value: "Yes. eHospital exports to DHIS2 for national reporting and supports HL7 FHIR. We have connected it to payment platforms such as M-TIBA.",
      },
      {
        label: "Our staff are new to computers. Will this work?",
        value:
          "Yes. At St. Joseph Health Centre, training started with computer basics and typing games before moving to eHospital, department by department.",
      },
    ],
    closeHeading: "Bring your registers. We'll show you where each one lives in eHospital.",
    closeCta: { label: "Schedule a Demo", url: "/contact", variant: "primary", trackingId: "solution_ehospital_close_demo" },
  },
];
