import type { ContactPage, NewsItem, SiteContent } from "@/types/content";
import { fallbackArticles } from "./articles.ts";
import { recognitions } from "./recognitions.ts";

/** Temporary placeholder art (SVG) for images the client has not supplied yet. */
const img = (name: string, alt = "") => ({ url: `/placeholders/${name}.svg`, alternativeText: alt });
/** Real photography. Rule: every image is a small, high-quality WebP (see `web/scripts/optimize-images.mjs`). */
const photo = (name: string, alternativeText: string) => ({ url: `/images/${name}.webp`, alternativeText });
/** Partner logo (lossless WebP). Width/height are the file's real size so the layout does not jump. */
const partnerLogo = (file: string, alternativeText: string, width: number, height: number) => ({
  url: `/images/partners/${file}.webp`,
  alternativeText,
  width,
  height,
});

/**
 * The home page news strip: the stories ranked as featured on /insights, in that order, then the newest of the rest, so
 * the list beside the large story is as tall as the story. A story with no picture of its own borrows one of the site's
 * photos until it has one.
 */
const NEWS_COUNT = 6;
const standInPhotos = [
  photo("dashboard-laptop", "A laptop showing a health information dashboard"),
  photo("working-records", "Colleagues reviewing patient records together"),
  photo("clinic-desk", "A clinic consultation room with a laptop on the desk"),
  photo("office-reports", "Documents and reports on an office desk"),
  photo("clinic-computer", "A doctor at her desk with a patient list on the computer screen beside her"),
];
const newest = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);
const homeNews: NewsItem[] = [
  ...fallbackArticles.filter((a) => a.featuredRank).sort((a, b) => a.featuredRank! - b.featuredRank!),
  ...fallbackArticles.filter((a) => !a.featuredRank).sort(newest),
]
  .slice(0, NEWS_COUNT)
  .map((a, i) => ({
    title: a.title,
    category: a.category,
    meta: [a.dateLabel, a.readMinutes ? `${a.readMinutes} min read` : null].filter(Boolean).join(" · "),
    excerpt: a.excerpt,
    url: a.body?.length ? `/insights/${a.slug}` : "/insights",
    image: a.image ?? standInPhotos[i % standInPhotos.length],
  }));

/** Used when Strapi is unreachable or empty. Same shape as the CMS response. Copy is placeholder until the client supplies final content. */
export const fallbackContent: SiteContent = {
  settings: {
    siteName: "IntelliSOFT Consulting",
    tagline: "Health IT Systems for Africa",
    address: "Nairobi, Kenya\nWorking in 25+ countries",
    summary:
      "For over 15 years, IntelliSOFT, a Kenyan digital health company, has designed, developed, implemented and maintained digital health solutions that solve problems across Africa's health systems. In that time, IntelliSOFT has grown into a deeply trusted technical partner to governments, regional health bodies and global health partners.",
    copyright: "© 2026 IntelliSOFT Consulting Ltd - All rights reserved",
    ownership: "Wholly Kenyan-owned",
    logo: { url: "/images/intellisoft-logo.webp", alternativeText: "IntelliSOFT Consulting", width: 640, height: 394 },
    headerCtas: [
      { label: "Talk to Us", url: "/contact", variant: "outline", trackingId: "header_talk" },
      { label: "Schedule a Demo", url: "/book-a-demo", variant: "dark", trackingId: "header_demo" },
    ],
    // "/#..." (not "#...") so these links also work from other pages such as /contact
    navigation: [
      { label: "Solutions", url: "/solutions" },
      {
        label: "Who we work with",
        children: [
          { label: "Ministries of Health", url: "/who-we-work-with/ministries-of-health" },
          { label: "Development Partners", url: "/who-we-work-with/development-partners" },
          { label: "Hospitals and Healthcare Providers", url: "/who-we-work-with/hospitals-and-healthcare-providers" },
          { label: "Researchers and Global Health Institutions", url: "/who-we-work-with/researchers-and-global-health-institutions" },
        ],
      },
      { label: "Our Work", url: "/work" },
      { label: "AI in Health", url: "/ai-in-health" },
      {
        label: "About",
        url: "/about",
        children: [
          { label: "About us", url: "/about" },
          { label: "Our team", url: "/team" },
          { label: "Careers", url: "/careers" },
        ],
      },
      { label: "Insights", url: "/insights" },
    ],
    footerColumns: [
      { title: "IntelliSOFT", links: [{ label: "About us", url: "/about" }, { label: "Careers", url: "/careers" }, { label: "Contact us", url: "/contact" }] },
      { title: "Solutions", links: [{ label: "eHospital", url: "/solutions/ehospital" }, { label: "Community Health", url: "/solutions#community-health" }, { label: "National Systems", url: "/solutions#national-systems" }] },
      { title: "Our Work", links: [{ label: "AI in Health", url: "/ai-in-health" }, { label: "Mama's Hub", url: "/work/mamas-hub" }, { label: "NPHIIS", url: "/work/nphiis" }] },
      { title: "Resources", links: [{ label: "Work", url: "/work" }, { label: "News & Articles", url: "/insights" }] },
      { title: "Legals", links: [{ label: "Privacy Policy", url: "/privacy-policy" }, { label: "Terms of Use", url: "/terms-of-use" }] },
    ],
    // official accounts (Instagram: none found for IntelliSOFT Consulting, so it is not listed)
    socialLinks: [
      { platform: "linkedin", url: "https://www.linkedin.com/company/intellisoft-consulting-ltd" },
      { platform: "x", url: "https://x.com/IntelliSOFTLtd" },
      { platform: "youtube", url: "https://www.youtube.com/@intellisoftconsultinglimit5450" },
      { platform: "facebook", url: "https://www.facebook.com/intelliSOFTConsulting/" },
    ],
  },
  homepage: {
    seo: {
      metaTitle: "IntelliSOFT Consulting | Digital Health Solutions Partner for Africa",
      metaDescription:
        "We design and implement digital health systems for ministries of health, development partners, healthcare providers and research institutions across Africa.",
    },
    sections: [
      {
        __component: "sections.hero-slider",
        slides: [
          {
            heading: "Your Digital Healthcare Solutions Partner",
            body:
              "We design and implement digital health systems for ministries of health, development partners, healthcare providers, and research institutions.\n\nFrom community health programmes to national information systems, we help organisations collect, connect, and use the data their work depends on.",
            image: photo("hero-doctor-consultation-lagos", "A doctor talking with a colleague at a desk in a medical office in Lagos"),
          },
          {
            heading: "Interoperable by design",
            body: "We build integrations and shared records on open standards such as HL7 FHIR, so information moves safely between systems.",
            image: photo("hero-interoperable-network", "A web of intersecting black lines forming a network, photographed from below"),
          },
          {
            heading: "Built for facility-level reality",
            body: "Our applications account for limited connectivity and frontline workflows, from community health workers to national reporting.",
            image: photo("hero-facility-outreach-kaduna", "Two health workers in white coats attending to an older man at a community outreach clinic in Kaduna, Nigeria"),
          },
        ],
      },
      {
        __component: "sections.stats",
        heading: "Our Numbers",
        stats: [
          { value: 15, suffix: "+", label: "Years", caption: "Building health systems in Africa" },
          { value: 25, suffix: "+", label: "Countries", caption: "From Kenya to Botswana to Haiti" },
          { value: 70, suffix: "+", label: "Projects", caption: "Across governments, donors, and facilities" },
          { value: 1, suffix: "", label: "Goal", caption: "Leaving no patient data behind" },
        ],
      },
      {
        __component: "sections.locations",
        heading: "Where We Work",
        legend: "Active project countries",
        statValue: "25+",
        statLabel: "Countries",
        statCaption: "15+ Years",
        // Every country in the Project Profiles doc's country table. ISO alpha-2 codes.
        locations: [
          {
            name: "Nairobi, Kenya",
            code: "KE",
            headquarters: true,
            eyebrow: "East Africa · HQ",
            text: "Our headquarters. From here, we design and deliver digital health systems across Africa — supporting governments, development partners, hospitals, and research institutions.",
            address: "One Padmore Place, George Padmore Road\n+254 770 221 007",
            linkLabel: "See our work",
            linkUrl: "/work",
          },
          { name: "Ethiopia", code: "ET", region: "East Africa" },
          { name: "South Sudan", code: "SS", region: "East Africa", eyebrow: "Active project country", linkLabel: "Read the case study", linkUrl: "/work/south-sudan-emr" },
          { name: "Uganda", code: "UG", region: "East Africa" },
          { name: "Rwanda", code: "RW", region: "East Africa" },
          { name: "Tanzania", code: "TZ", region: "East Africa" },
          { name: "Somalia", code: "SO", region: "East Africa" },
          { name: "Djibouti", code: "DJ", region: "East Africa" },
          { name: "Eritrea", code: "ER", region: "East Africa" },
          { name: "Sudan", code: "SD", region: "East Africa" },
          { name: "Botswana", code: "BW", region: "Southern Africa", eyebrow: "Active project country", linkLabel: "Read the case study", linkUrl: "/work/botswana-emr" },
          { name: "Mozambique", code: "MZ", region: "Southern Africa" },
          { name: "Zimbabwe", code: "ZW", region: "Southern Africa" },
          { name: "Nigeria", code: "NG", region: "West Africa" },
          { name: "Liberia", code: "LR", region: "West Africa" },
          { name: "Sierra Leone", code: "SL", region: "West Africa" },
          { name: "Niger", code: "NE", region: "West Africa" },
          { name: "Côte d'Ivoire", code: "CI", region: "West Africa" },
          { name: "Benin", code: "BJ", region: "West Africa" },
          { name: "Libya", code: "LY", region: "North Africa" },
          { name: "Madagascar", code: "MG", region: "Indian Ocean" },
          { name: "Comoros", code: "KM", region: "Indian Ocean" },
          { name: "Mauritius", code: "MU", region: "Indian Ocean" },
          { name: "Seychelles", code: "SC", region: "Indian Ocean" },
          { name: "Haiti", code: "HT", region: "Beyond Africa" },
          { name: "Colombia", code: "CO", region: "Beyond Africa" },
          { name: "Nepal", code: "NP", region: "Beyond Africa" },
          { name: "Bangladesh", code: "BD", region: "Beyond Africa" },
        ],
      },
      {
        __component: "sections.problem-cards",
        heading: "The Challenge",
        intro:
          "Better decisions start with connected information.\nInformation gaps affect how care is delivered, programmes are managed and resources are allocated.",
        cards: [
          { caption: "A referral arrives without a patient's history.", image: photo("challenge-nurse-tablet", "A nurse in scrubs and gloves reviewing a patient's information on a tablet") },
          { caption: "A programme team reconciles reports from separate systems.", image: photo("challenge-medical-forms", "A doctor filling in paper medical forms at a table") },
          { caption: "A researcher needs reliable data held across multiple institutions.", image: photo("challenge-doctor-nurse-folder", "A doctor and a nurse reviewing a folder of patient records in a hospital") },
        ],
      },
      {
        __component: "sections.solutions",
        heading: "Where We Come In",
        intro: "We provide digital health expertise, from community to national level",
        items: [
          {
            title: "Digital Health Strategy",
            summary: "Guiding decisions about digital health investments, policy, data governance and architecture.",
            description: "Guiding decisions about investments and implementation. We support policy, data governance, enterprise architecture and implementation planning.",
            image: photo("wwci-office-meeting", "Three colleagues in a meeting at a table with a laptop and documents"),
          },
          {
            title: "Hospital Information Systems",
            summary: "Connect clinical and administrative workflows through eHospital, our hospital information system powered by Bahmni. Bring patient records, laboratory processes, and facility operations into a coordinated system.",
            description: "Connect clinical and administrative workflows through eHospital, our hospital information system powered by Bahmni.",
            image: photo("wwci-doctor-laptop", "A doctor in a white coat typing on a laptop"),
          },
          {
            title: "Community Health Systems",
            summary: "Equipping community health programmes with digital tools for data collection, referrals, and follow-up.",
            description: "Equipping community health programmes with digital tools for data collection, referrals, and follow-up. We develop applications that reflect frontline workflows and account for limited connectivity.",
            link: { label: "Explore eHospital", url: "/solutions/ehospital", trackingId: "solutions_ehospital" },
            image: photo("wwci-community-outreach", "A nurse taking an older woman's blood pressure at a community health outreach in Kaduna, Nigeria"),
          },
          {
            title: "National Health Information Systems",
            summary: "Building the information infrastructure behind public health programmes. Our work includes electronic medical records, immunisation registries, disease surveillance, and national reporting systems.",
            description: "Building the information infrastructure behind public health programmes.",
            image: photo("wwci-conference-room", "A man smiling at the camera in a conference room while colleagues meet behind him"),
          },
          {
            title: "Integrating Different Health Systems Together",
            summary: "Enabling information to move between health systems. We develop integrations, shared health records, and health information exchange infrastructure using standards such as HL7 FHIR.",
            description: "Enabling information to move between health systems using standards such as HL7 FHIR.",
            image: photo("wwci-software-team", "Two software developers working together at a laptop in an African tech workspace"),
          },
        ],
      },
      {
        __component: "sections.audiences",
        heading: "Who We Work With",
        collage: photo("audience-collage-tech-team", "Two colleagues looking at code on a laptop and monitor in an African tech workspace, others working behind them"),
        items: [
          { icon: "hospital", title: "Ministries of Health and Public Agencies", url: "/who-we-work-with/ministries-of-health", description: "Developing coordinated digital health infrastructure that supports national priorities, connects institutions, and improves access to information for planning and oversight." },
          { icon: "globe", title: "Development Partners and Programme Teams", url: "/who-we-work-with/development-partners", description: "Translating programme objectives into practical digital systems. We bring technical expertise to implementation, integration, and reporting across diverse delivery settings." },
          { icon: "records", title: "Hospitals and Healthcare Providers", url: "/who-we-work-with/hospitals-and-healthcare-providers", description: "Improving how information moves through your facility. We help connect patient records and operational workflows around the needs of your teams." },
          { icon: "handshake", title: "Researchers and Global Health Institutions", url: "/who-we-work-with/researchers-and-global-health-institutions", description: "Building systems that support structured data collection, research coordination, and analysis, with information governance considered from the outset." },
        ],
      },
      {
        __component: "sections.logo-strip",
        heading: "We are Trusted By",
        partners: [
          { name: "Ministry of Health", logo: partnerLogo("ministry-of-health", "Ministry of Health, Republic of Kenya", 340, 64) },
          { name: "World Health Organization", logo: { url: "/images/partners/who.webp", alternativeText: "World Health Organization", width: 581, height: 178 } },
          { name: "CDC", logo: { url: "/images/partners/cdc.svg", alternativeText: "Centers for Disease Control and Prevention", width: 827, height: 193 } },
          { name: "GIZ", logo: partnerLogo("giz", "Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)", 340, 90) },
          { name: "PATH", logo: partnerLogo("path", "PATH", 272, 104) },
          { name: "IGAD", logo: partnerLogo("igad", "Intergovernmental Authority on Development (IGAD)", 104, 104) },
          { name: "National Cancer Institute of Kenya", logo: partnerLogo("nci-kenya", "National Cancer Institute of Kenya", 339, 104) },
          { name: "Google Health", logo: partnerLogo("google-health", "Google Health", 340, 58) },
          { name: "Safaricom", logo: partnerLogo("safaricom", "Safaricom", 340, 75) },
          { name: "Stanford Medicine", logo: partnerLogo("stanford-medicine", "Stanford Medicine School of Medicine", 215, 104) },
          { name: "University of Nairobi", logo: partnerLogo("university-of-nairobi", "University of Nairobi", 228, 104) },
          { name: "Kabarak University", logo: partnerLogo("kabarak-university", "Kabarak University", 329, 104) },
          { name: "Management Sciences for Health", logo: partnerLogo("msh", "Management Sciences for Health (MSH)", 246, 104) },
          { name: "IntraHealth International", logo: partnerLogo("intrahealth", "IntraHealth International", 135, 104) },
          { name: "I-TECH", logo: partnerLogo("i-tech", "I-TECH, International Training and Education Center for Health", 245, 104) },
          { name: "PharmAccess Foundation", logo: partnerLogo("pharmaccess", "PharmAccess Foundation", 340, 92) },
          { name: "Medic", logo: partnerLogo("medic", "Medic", 234, 104) },
          { name: "Carepay", logo: partnerLogo("carepay", "Carepay", 340, 75) },
          { name: "Children's National", logo: partnerLogo("childrens-national", "Children's National", 269, 104) },
          { name: "Kenya Health Informatics Association", logo: partnerLogo("khia", "Kenya Health Informatics Association", 323, 104) },
          { name: "Pharmacy and Poisons Board", logo: partnerLogo("pharmacy-and-poisons-board", "Pharmacy and Poisons Board, Kenya", 498, 196) },
          { name: "Savannah Informatics", logo: partnerLogo("savannah-informatics", "Savannah Informatics", 272, 104) },
          // The names below are the ones the "Who we work with" pages list, so each page can pick its logos by name.
          { name: "Ministry of Health & Wellness, Botswana", logo: partnerLogo("moh-botswana", "Ministry of Health & Wellness, Botswana", 134, 104) },
          { name: "BITRI, Botswana", logo: partnerLogo("bitri", "Botswana Institute for Technology Research and Innovation (BITRI)", 183, 104) },
          { name: "Ministry of Health, Liberia", logo: partnerLogo("moh-liberia", "Ministry of Health, Republic of Liberia", 101, 104) },
          { name: "Ministry of Health, Mozambique", logo: partnerLogo("moh-mozambique", "Ministry of Health, Republic of Mozambique", 97, 104) },
          { name: "Ministry of Health, Uganda", logo: partnerLogo("moh-uganda", "Ministry of Health, Uganda", 104, 104) },
          { name: "Ministry of Health, Nigeria", logo: partnerLogo("moh-nigeria", "Federal Ministry of Health and Social Welfare, Nigeria", 340, 101) },
          { name: "Science for Africa Foundation", logo: partnerLogo("science-for-africa", "Science for Africa Foundation", 278, 104) },
          { name: "Gates Foundation", logo: partnerLogo("gates-foundation", "Gates Foundation", 340, 38) },
          { name: "Center for Medical Mobilization Board (CMMB), Kenya", logo: partnerLogo("cmmb", "CMMB", 95, 104) },
          { name: "Population Services International (PSI)", logo: partnerLogo("psi", "Population Services International (PSI)", 111, 104) },
        ],
      },
      {
        // The home page "Our Work" section: the heading and button frame the slides. The first slide is the AI story.
        __component: "sections.feature-banner",
        sectionHeading: "Our Work",
        sectionIntro: "Since 2009, we have worked with institutions to develop and implement digital health solutions. These projects illustrate the range of challenges we help address.",
        sectionCta: { label: "Learn More About Our Work", url: "/work", variant: "outline", trackingId: "work_all" },
        heading: "AI in healthcare",
        body: "We develop and evaluate AI applications for clinical decision support, public health analysis, and access to health information. Each application starts with a specific use case and the evidence needed to assess its value.",
        icon: "ai",
        cta: { label: "Explore Our AI Work", url: "/ai-in-health", variant: "light", trackingId: "ai_explore" },
        poster: photo("clinic-desk", "A clinic consultation room with a laptop on the desk"),
        videoUrl: "https://youtu.be/vU99AcqG8b8", // the AI in Health video
        moreSlides: [
          {
            heading: "Open Health Stack",
            body: "Open Health Stack is Google's open-source toolkit for FHIR-based health apps that work offline. We build on it for five projects: Mama's Hub, OpenCHANJO, the Newborn Nutrition Digital Adaptation Kit (NNDAK), NPHIIS and the OHS Player.",
            icon: "records",
            cta: { label: "See Mama's Hub", url: "/work/mamas-hub", variant: "light", trackingId: "feature_ohs" },
            poster: photo("working-meeting", "Three colleagues around a table with a laptop and printed documents"),
            videoUrl: "https://youtu.be/rHWFDxl27d0", // Google for Health: Open Health Stack in Kenya
          },
          {
            heading: "Disease surveillance",
            body: "NPHIIS was built on Open Health Stack with an MVP in 5 business days. It was deployed in the September 2025 Mpox response with 216+ surveillance officers.",
            icon: "globe",
            cta: { label: "See NPHIIS", url: "/work/nphiis", variant: "light", trackingId: "feature_nphiis" },
            poster: photo("work-disease-surveillance-outreach", "A doctor in a face mask addressing a seated group of women at a community health outreach"),
            videoUrl: "https://youtu.be/pPBoEFZY8Tw", // GOAL video for the disease surveillance slide
          },
        ],
      },
      {
        __component: "sections.testimonials",
        heading: "What health workers say",
        items: [
          { name: "Ted Okatch", role: "Radiologist", organisation: "AIC-Cure International Hospital, Kijabe", quote: "The system allows me to view the radiology patient queue and upload X-rays directly to the patient dashboard. I am happy we are now turning into a digital hospital." },
          { name: "Regina Muthoni", role: "Clinical Officer", organisation: "AIC-Cure International Hospital, Kijabe", quote: "The system has reduced the amount of paperwork and allows for easier patient record retrieval. The system is a positive addition to the hospital." },
          { name: "Dr. Edwin", role: "Clinician", organisation: "St. Joseph Health Centre, Nairobi", quote: "The system is a lovely one to view the patient queue and access past patient records, which helps with diagnosis for patients who lose their books." },
          // Placeholders so the carousel has the five pages shown in the design; replace with approved quotes.
          { name: "Name Surname", role: "Role, Organisation", organisation: "Organisation", quote: "Placeholder testimonial. Replace with a client-approved quote about working with IntelliSOFT." },
          { name: "Name Surname", role: "Role, Organisation", organisation: "Organisation", quote: "Placeholder testimonial. Replace with a client-approved quote about working with IntelliSOFT." },
        ],
      },
      {
        __component: "sections.recognition",
        heading: "Awards & Recognition",
        items: recognitions.map((r) => ({ title: r.name, detail: r.year })),
      },
      {
        __component: "sections.news",
        eyebrow: "Latest from IntelliSOFT",
        heading: "News and insights",
        intro: "What we're building, what we're learning, and where you can meet our team.",
        cta: { label: "View all insights", url: "/insights", variant: "outline", trackingId: "news_all" },
        items: homeNews, // the first is the large one
      },
      {
        __component: "sections.closing-cta",
        eyebrow: "Let's have a conversation",
        heading: "Working on a digital health project?",
        text: "Tell us what you're trying to solve. We'll respond within 24 hours.",
        cta: { label: "Talk to us", url: "/contact", variant: "dark", trackingId: "home_closing" },
      },
    ],
  },
};

/** Contact page copy, used until the "Contact Page" entry is published in Strapi. */
export const fallbackContactPage: ContactPage = {
  seo: {
    metaTitle: "Contact IntelliSOFT Consulting | Digital Health Partner in Nairobi",
    metaDescription:
      "Talk to IntelliSOFT Consulting about digital health systems, interoperability and implementation across Africa. We respond within 24 hours.",
  },
  heading: "Talk to us",
  intro: "We respond within 24 hours.",
  mapQuery: "IntelliSOFT Consulting, One Padmore Place, George Padmore Road, Nairobi, Kenya",
  details: [
    { label: "Email", value: "drioba@intellisoftkenya.com, businessdevelopment@intellisoftkenya.com" },
    { label: "WhatsApp", value: "+254 711 466 263" },
    { label: "Phone", value: "+254 711 466 263 / +254 113 891 261" },
    { label: "Location", value: "One Padmore Place, George Padmore Road, Kilimani, Nairobi" },
    { label: "Opening Hours", value: "Monday – Friday, 8 am – 5 pm (EAT)" },
  ],
  submitLabel: "Send a message",
  footnote: "Prefer to call? Reach us on WhatsApp or phone.",
  locationHeading: "Our Location",
  formHeading: "Contact form",
  formIntro: "Required fields help us route your enquiry faster. We'll use your email to respond and coordinate next steps.",
  rfpBadge: "Structured brief",
  rfpHeading: "Submit an RFP",
  rfpIntro: "Have a formal request for proposals? Send your brief with the following details:",
  rfpItems: [
    { text: "Scope of work, geography, and expected timeline" },
    { text: "Technical requirements, integrations, and any existing systems" },
    { text: "Evaluation criteria, budget guidance, and submission deadline" },
  ],
  rfpNote: "We acknowledge all RFPs within 24 hours.",
  rfpEmailHeading: "RFP email route",
  rfpEmailText: "Send your formal request to",
  rfpEmail: "businessdevelopment@intellisoftkenya.com",
  rfpEmailFoot: "We'll confirm receipt and route it to the right team.",
  faqHeading: "Frequently asked questions",
  // The design shows five questions and only the first answer; the other answers are draft copy for the client to confirm.
  faqs: [
    { label: "What types of organisations do you work with?", value: "We partner with government ministries, donor programmes, NGOs, hospitals, facilities, research institutions, and regional health bodies across Africa and beyond." },
    { label: "Which countries are you active in?", value: "We are based in Nairobi and deliver across Africa. Get in touch and we will tell you where we have worked and who we can bring in locally." },
    { label: "Do you work with open source systems only?", value: "No. We favour open standards and open source where it serves the programme, and we also integrate with commercial and legacy systems." },
    { label: "Can you work in low-connectivity environments?", value: "Yes. We design for offline-first use, light data loads and sync when a connection is available, so facilities with limited connectivity can still rely on the system." },
    { label: "Are you available as a subcontractor under a prime implementer?", value: "Yes. We regularly work as a technical partner or subcontractor alongside prime implementers and consortia." },
  ],
};
