import type { AiHealthPage, Media } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

/**
 * AI in Health page copy, used until the "AI Health Page" entry is published in Strapi. The words come from the page
 * master in the design. The project photos are stand-ins from the site's own pictures, and the project links are left
 * out until each project has a page.
 */
export const fallbackAiHealthPage: AiHealthPage = {
  seo: {
    metaTitle: "AI in Health | IntelliSOFT Consulting",
    metaDescription:
      "Clinical decision support built on WHO guidelines, with a clinician making every call. See how IntelliSOFT builds health AI responsibly and where it runs in Kenyan health facilities today.",
  },
  eyebrow: "AI in Health",
  heading: "AI that clinicians can check",
  intro: "Decision support built on WHO guidelines, with a clinician making every call.",
  cta: { label: "Talk to Us about AI", url: "/contact", variant: "primary", trackingId: "ai_page_talk" },
  videoUrl: "https://youtu.be/f2ptdueeP-o", // the AfyaAI demo on the IntelliSOFT YouTube channel
  videoButtonLabel: "Watch the AfyaAI demo",
  poster: photo("clinic-computer", "A clinician reviewing a patient list on a computer screen"),
  posterCaption: "AfyaAI demo",
  approachEyebrow: "Our approach",
  approachHeading: "How we build AI responsibly",
  approachCards: [
    {
      title: "Evidence, not guesswork",
      text: "Every recommendation traces back to a verifiable source: WHO SMART Guidelines, national protocols or peer-reviewed evidence.",
    },
    {
      title: "Deterministic where it matters",
      text: "Most decision logic runs on transparent rule engines built from WHO SMART Guidelines (L1/L2). Language models explain. They do not decide.",
    },
    {
      title: "Decision support, never autonomy",
      text: "Clinicians review, override or escalate every suggestion. Uncertainty flags and audit trails are built in.",
    },
    {
      title: "Data protection at the core",
      text: "IntelliSOFT is a registered data controller and processor with Kenya's Office of the Data Protection Commissioner. We pseudonymise and encrypt by design.",
    },
  ],
  workEyebrow: "Featured work",
  workHeading: "AI projects running in Kenyan health facilities today",
  workCta: { label: "See all AI projects", url: "/work", variant: "outline", trackingId: "ai_page_all_projects" },
  projects: [
    {
      tag: "Cancer care",
      client: "Grand Challenges Africa \u00b7 National Cancer Institute of Kenya",
      title: "AI for cancer surveillance and registries",
      text: "Machine learning on cervical and breast cancer registry data, a risk model that flags patients for earlier referral, and an assistant that answers questions from registry data and published evidence.",
      image: photo("dashboard-laptop", "A laptop showing a health information dashboard"),
    },
    {
      tag: "Decision support",
      client: "CMMB Kenya \u00b7 Kitui and Kwale",
      title: "Clinical decision support that works offline",
      text: "A FHIR-native Android app for a 30-facility county programme pairs automated visual evaluation of VIA/VILI images with clinical risk models, then reports straight into KHIS.",
      image: photo("hospital-tablet", "A health worker using a tablet in a clinic"),
    },
    {
      tag: "Patient communication",
      client: "St. Joseph Health Centre, Nairobi",
      title: "Plain-language visit summaries, approved by clinicians",
      text: "A language model inside OpenMRS drafts each visit summary. A clinician reviews it, then the patient receives it by SMS or WhatsApp.",
      image: photo("clinic-desk", "A clinic consultation room with a laptop on the desk"),
    },
  ],
  faqEyebrow: "Questions partners ask",
  faqHeading: "Before you fund or deploy health AI",
  faqs: [
    {
      label: "Does the AI replace clinicians?",
      value:
        "No. Our tools suggest, summarise and flag risk. Clinicians review, override or escalate each suggestion, and the system keeps an audit trail of what was accepted.",
    },
    {
      label: "Will it work without internet?",
      value:
        "Yes, where the use case needs it. The Kitui and Kwale decision support app runs fully offline on Android and syncs when a connection returns.",
    },
    {
      label: "Where does patient data go?",
      value:
        "We design to the Kenya Data Protection Act (2019), pseudonymise and encrypt data, and store it in HL7 FHIR so you can move it. IntelliSOFT is a registered data controller and processor in Kenya.",
    },
    {
      label: "How do you prove it works?",
      value:
        "We agree success measures with you at the start, run under ethical approval when patients are involved, and report results against those measures.",
    },
  ],
  ctaEyebrow: "Bring us the use case",
  ctaHeading: "Have a health problem AI could help with?",
  ctaPrimary: { label: "Talk to Us", url: "/contact", variant: "dark", trackingId: "ai_page_cta_talk" },
  ctaSecondary: { label: "Submit an RFP", url: "/contact", variant: "outline", trackingId: "ai_page_cta_rfp" },
};
