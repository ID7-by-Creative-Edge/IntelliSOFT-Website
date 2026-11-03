import type { ContactPage, SiteContent } from "@/types/content";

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

/** Used when Strapi is unreachable or empty. Same shape as the CMS response. Copy is placeholder until the client supplies final content. */
export const fallbackContent: SiteContent = {
  settings: {
    siteName: "IntelliSOFT Consulting",
    tagline: "Health IT Systems for Africa",
    address: "Nairobi, Kenya\nWorking in 20+ countries across Africa",
    summary:
      "For over 15 years, IntelliSOFT, a Kenyan digital health company, has designed, developed, implemented and maintained digital health solutions that solve problems across Africa's health systems. In that time, IntelliSOFT has grown into a deeply trusted technical partner to governments, regional health bodies and global health partners.",
    copyright: "© 2026 IntelliSOFT Consulting Ltd - All rights reserved",
    ownership: "Wholly Kenyan-owned",
    logo: { url: "/images/intellisoft-logo.webp", alternativeText: "IntelliSOFT Consulting", width: 640, height: 394 },
    headerCtas: [
      { label: "Talk to Us", url: "/contact", variant: "outline", trackingId: "header_talk" },
      { label: "Schedule a Demo", url: "/contact", variant: "dark", trackingId: "header_demo" },
    ],
    // "/#..." (not "#...") so these links also work from other pages such as /contact
    navigation: [
      {
        label: "Solutions",
        url: "/solutions",
        children: [
          { label: "All solutions", url: "/solutions" },
          { label: "eHospital", url: "/solutions/ehospital" },
          { label: "Community Health", url: "/solutions/community-health" },
        ],
      },
      {
        label: "Who we work with",
        url: "/#audiences",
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
      { title: "Solutions", links: [{ label: "eHospital", url: "/solutions/ehospital" }, { label: "National Systems", url: "/solutions#national-systems" }] },
      { title: "Our Work", links: [{ label: "AI in Health", url: "/ai-in-health" }, { label: "Consulting", url: "/solutions#policy-advisory" }] },
      { title: "Resources", links: [{ label: "Case Studies", url: "/work" }, { label: "FHIR Standards", url: "#" }, { label: "News & Articles", url: "/insights" }] },
      { title: "Legals", links: [{ label: "Privacy Policy", url: "/privacy-policy" }, { label: "Terms of Use", url: "/terms-of-use" }] },
    ],
    // official accounts (Instagram: none found for IntelliSOFT Consulting, so it is not listed)
    socialLinks: [
      { platform: "linkedin", url: "https://www.linkedin.com/company/intellisoft-consulting-ltd" },
      { platform: "x", url: "https://x.com/intellisoftltd" },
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
            image: photo("dashboard-laptop", "A laptop showing a health dashboard on a desk"),
          },
          {
            heading: "Interoperable by design",
            body: "We build integrations and shared records on open standards such as HL7 FHIR, so information moves safely between systems.",
            image: photo("clinic-computer", "A clinician at a computer showing a patient list, talking with a patient"),
          },
          {
            heading: "Built for facility-level reality",
            body: "Our applications account for limited connectivity and frontline workflows, from community health workers to national reporting.",
            image: photo("clinic-waiting-room", "Mothers and children waiting in a health clinic while health workers prepare to see them"),
          },
        ],
      },
      {
        __component: "sections.stats",
        heading: "Our Numbers",
        stats: [
          { value: 15, suffix: "+", label: "Years", caption: "Building health systems in Africa" },
          { value: 10, suffix: "+", label: "Countries", caption: "From Kenya to Botswana to Haiti" },
          { value: 30, suffix: "+", label: "Projects", caption: "Across governments, donors, and facilities" },
          { value: 1, suffix: "", label: "Goal", caption: "Leaving no patient data behind" },
        ],
      },
      {
        __component: "sections.locations",
        heading: "Where We Work",
        legend: "Active project countries",
        statValue: "10+",
        statLabel: "African Countries",
        statCaption: "15+ Years",
        // Placeholder list: the dots follow the design; confirm the real countries with the client (country codes are ISO alpha-2).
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
          { name: "Ghana", code: "GH" },
          { name: "Nigeria", code: "NG" },
          { name: "Ethiopia", code: "ET" },
          { name: "South Sudan", code: "SS", eyebrow: "Active project country", linkLabel: "Read the case study", linkUrl: "/work/south-sudan-emr" },
          { name: "Uganda", code: "UG" },
          { name: "Tanzania", code: "TZ" },
          { name: "Zambia", code: "ZM" },
          { name: "Malawi", code: "MW" },
          { name: "Botswana", code: "BW", eyebrow: "Active project country", linkLabel: "Read the case study", linkUrl: "/work/botswana-emr" },
          { name: "Haiti", code: "HT" },
          { name: "India", code: "IN" },
          { name: "Indonesia", code: "ID" },
        ],
      },
      {
        __component: "sections.problem-cards",
        heading: "The Challenge",
        intro:
          "Better decisions start with connected information.\nInformation gaps affect how care is delivered, programmes are managed and resources are allocated.",
        cards: [
          { caption: "A referral arrives without a patient's history.", image: photo("hospital-tablet", "A clinician in a busy hospital ward reviewing a patient's information on a tablet") },
          { caption: "A programme team reconciles reports from separate systems.", image: photo("office-reports", "A programme manager at a desk surrounded by printed reports and charts") },
          { caption: "A researcher needs reliable data held across multiple institutions.", image: photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records") },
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
            image: photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records"),
          },
          {
            title: "Hospital Information Systems",
            summary: "Connect clinical and administrative workflows through eHospital, our hospital information system powered by Bahmni. Bring patient records, laboratory processes, and facility operations into a coordinated system.",
            description: "Connect clinical and administrative workflows through eHospital, our hospital information system powered by Bahmni.",
            image: photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records"),
          },
          {
            title: "Community Health Systems",
            summary: "Equipping community health programmes with digital tools for data collection, referrals, and follow-up.",
            description: "Equipping community health programmes with digital tools for data collection, referrals, and follow-up. We develop applications that reflect frontline workflows and account for limited connectivity.",
            link: { label: "Explore eHospital", url: "/solutions/ehospital", trackingId: "solutions_ehospital" },
            image: photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records"),
          },
          {
            title: "National Health Information Systems",
            summary: "Building the information infrastructure behind public health programmes. Our work includes electronic medical records, immunisation registries, disease surveillance, and national reporting systems.",
            description: "Building the information infrastructure behind public health programmes.",
            image: photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records"),
          },
          {
            title: "Integrating Different Health Systems Together",
            summary: "Enabling information to move between health systems. We develop integrations, shared health records, and health information exchange infrastructure using standards such as HL7 FHIR.",
            description: "Enabling information to move between health systems using standards such as HL7 FHIR.",
            image: photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records"),
          },
        ],
      },
      {
        __component: "sections.audiences",
        heading: "Who We Work With",
        collage: photo("clinic-computer", "A doctor at her desk with a patient list on the computer screen beside her"),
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
          { name: "World Health Organization", logo: partnerLogo("who", "World Health Organization", 332, 104) },
          { name: "CDC", logo: partnerLogo("cdc", "Centers for Disease Control and Prevention", 139, 104) },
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
          { name: "Pharmacy and Poisons Board", logo: partnerLogo("pharmacy-and-poisons-board", "Pharmacy and Poisons Board, Kenya", 340, 91) },
          { name: "Savannah Informatics", logo: partnerLogo("savannah-informatics", "Savannah Informatics", 272, 104) },
        ],
      },
      {
        __component: "sections.feature-banner",
        heading: "AI in healthcare",
        body: "We develop and evaluate AI applications for clinical decision support, public health analysis, and access to health information. Each application starts with a specific use case and the evidence needed to assess its value.",
        icon: "ai",
        cta: { label: "Explore Our AI Work", url: "#", variant: "light", trackingId: "ai_explore" },
        poster: photo("clinic-desk", "A clinic consultation room with a laptop on the desk"),
        videoUrl: "https://www.youtube.com/watch?v=rHWFDxl27d0", // placeholder: the only video on intellisoftkenya.com (community health volunteers); swap for the AI video when it exists
        // placeholder projects, taken from the case studies below: replace with the two projects to lead with
        moreSlides: [
          {
            heading: "ChanjoKE",
            body: "Working with PATH Digital Square and Kenya's Ministry of Health, we contributed to enhancing ChanjoKE for routine immunisation, using FHIR and WHO SMART Guidelines to support interoperability.",
            icon: "records",
            cta: { label: "View the ChanjoKE Project", url: "/work/chanjoke", variant: "light", trackingId: "feature_chanjoke" },
            poster: photo("blood-pressure", "A health worker taking a patient's blood pressure"),
          },
          {
            heading: "National EMR in Botswana",
            body: "Through a government-funded programme implemented by BITRI, our role spans development, deployment, support, and maintenance of a centralised electronic medical records system.",
            icon: "hospital",
            cta: { label: "View the Project", url: "/work/botswana-emr", variant: "light", trackingId: "feature_botswana" },
            poster: photo("clinic-waiting-room", "A clinic waiting room"),
          },
        ],
      },
      {
        __component: "sections.case-studies",
        heading: "Our Work",
        intro: "Since 2009, we have worked with institutions to develop and implement digital health solutions. These projects illustrate the range of challenges we help address.",
        caseStudies: [
          { slug: "chanjoke", title: "Strengthening Immunisation Information in Kenya", summary: "Working with PATH Digital Square and Kenya's Ministry of Health, we contributed to enhancing ChanjoKE for routine immunisation, using FHIR and WHO SMART Guidelines to support interoperability.", ctaLabel: "View the ChanjoKE Project" },
          { slug: "botswana-emr", title: "Supporting National EMR Implementation in Botswana", summary: "Through a government-funded programme implemented by BITRI, our role spans development, deployment, support, and maintenance of a centralised electronic medical records system.", ctaLabel: "View the Project" },
          { slug: "registry-assessment", title: "Registry Assessment Project", summary: "In a UNICEF-funded project, we are conducting an assessment of community health worker registries across six African countries to generate strategic insights for future planning and monitoring.", ctaLabel: "View the Project" },
          { slug: "south-sudan-emr", title: "The South Sudan EMR", summary: "In collaboration with IntraHealth, we developed and implemented the first EMR in South Sudan, an adaptation of eHospital built on Bahmni, strengthening HIV patient management and care continuity at high-volume facilities.", ctaLabel: "View the Project" },
        ],
        cta: { label: "Learn More About Our Work", url: "/work", variant: "outline", trackingId: "work_all" },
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
        eyebrow: "Recognition",
        heading: "Recognised for open, standards-based work",
        items: [
          { title: "Principles for Digital Development", detail: "Gold-Level Endorser" },
          { title: "Digital Public Goods Alliance", detail: "2 apps on the DPG Registry" },
          { title: "Gates Foundation", detail: "Grand Challenges grantee, AI" },
          { title: "PATH and Medic", detail: "1 of 4 organisations funded" },
          { title: "WHO and IndiaAI", detail: "AI Compendium 2026" },
        ],
      },
      {
        __component: "sections.news",
        eyebrow: "Latest from IntelliSOFT",
        heading: "News and insights",
        intro: "What we're building, what we're learning, and where you can meet our team.",
        cta: { label: "View all insights", url: "/insights", variant: "outline", trackingId: "news_all" },
        items: [
          // The first item is the large one. The pictures are stand-ins from the site's own photos until each story has its own.
          { title: "IntelliSOFT Projects Earn Recognition as Digital Public Goods from the Digital Public Goods Alliance", category: "News", meta: "January 12, 2023 · 3 min read", excerpt: "The Digital Public Goods Alliance Honors Two Applications Developed by IntelliSOFT…", url: "#", image: photo("dashboard-laptop", "A laptop showing a health information dashboard") },
          { title: "Celebrating World Blood Donor Day: Improving Accessibility and Safety of Blood in Resource-Constrained Countries", category: "News", meta: "2026 · 2 min read", url: "#", image: photo("blood-pressure", "A health worker taking a patient's blood pressure") },
          { title: "Designing with the User: Empowering Healthcare through Digital Solutions", category: "Article", meta: "7 min read", url: "#", image: photo("working-records", "Colleagues reviewing patient records together") },
          { title: "World Hemophilia Day 2026", category: "Event", meta: "2024 · Recap", url: "#", image: photo("clinic-desk", "A clinic consultation room with a laptop on the desk") },
        ],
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

/** Contact page copy, used until the "Contact Page" entry is published in Strapi. Opening hours are a placeholder to confirm. */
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
    { label: "Email", value: "info@intellisoftkenya.com" },
    { label: "WhatsApp", value: "+254 711 466 263" },
    { label: "Phone", value: "+254 711 466 263 / +254 113 891 261" },
    { label: "Location", value: "One Padmore Place, George Padmore Road, Kilimani, Nairobi" },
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
  rfpEmail: "info@intellisoftkenya.com",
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
