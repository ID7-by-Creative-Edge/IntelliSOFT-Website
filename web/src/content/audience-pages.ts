import type { AudiencePage, CaseStudy, Media, RelatedCase } from "@/types/content";
import { fallbackCaseStudies } from "./case-studies.ts";

/** Stand-in photography until the client supplies images. The pages label it "Illustrative image". */
const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

const CAPTION = "Illustrative image · Digital health in context. Not project documentation.";
const FORM_NOTE = "Let's have a conversation. Please do not include patient or participant information.";
const CONTEXT_LINE = "Tell us about your context, the people involved and the information challenge you want to address.";

const study = (slug: string): CaseStudy => {
  const found = fallbackCaseStudies.find((c) => c.slug === slug);
  if (!found) throw new Error(`audience-pages: unknown case study "${slug}"`);
  return found;
};
const related = (slug: string, relevance: string, linkLabel?: string): RelatedCase => ({ caseStudy: study(slug), relevance, linkLabel });

/**
 * Used until the pages are published in Strapi. Same shape as the CMS response.
 *
 * All four pages follow the revised design: hero, challenge, how we help, (product / partner logos), case studies,
 * FAQ and the closing conversation (see each page's `sectionOrder`). The lens, outcomes and working blocks are kept
 * as data from the earlier design but are no longer shown. The FAQ answers that are collapsed in the Researchers
 * design (questions 2 and 3) are drafts written in the same voice, for the client to review.
 */
export const fallbackAudiencePages: AudiencePage[] = [
  /* ------------------------------------------------------------------ Ministries (from the design) */
  {
    slug: "ministries-of-health",
    title: "Ministries of Health and Public Agencies",
    order: 1,
    seo: {
      metaTitle: "Ministries of Health and Public Agencies | IntelliSOFT",
      metaDescription:
        "Coordinated digital health infrastructure that supports national priorities, connects institutions and improves access to information for planning and oversight.",
    },
    hero: {
      variant: "photo",
      eyebrow: "Ministries of Health",
      heading: "Digital health systems for ministries of health",
      intro: "",
      ctaLabel: "Discuss your national priorities",
      secondaryLabel: "Explore our work",
      secondaryUrl: "/work",
      image: photo("audience-ministries", "Officials in a meeting around a table in a government office in Kaduna, Nigeria"),
      imageCaption: CAPTION,
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "Many systems, one national picture",
      items: [
        { title: "Separate systems", text: "Each institution's system works locally but can't feed national planning." },
        { title: "Unclear ownership", text: "Agencies, programmes and facilities need clear roles for sharing data." },
        { title: "Past investments", text: "New systems must work with the platforms you already paid for." },
      ],
    },
    help: {
      heading: "How we help",
      items: [
        { icon: "network", title: "System design", text: "Scope a system that fits the platforms you already run." },
        { icon: "exchange", title: "Standards-based integration", text: "Connect systems with FHIR and WHO SMART Guidelines, as we did for OpenCHANJO." },
        { icon: "sliders", title: "Long-term support", text: "We deploy, support and maintain systems after launch, as in Botswana." },
        { icon: "clipboard", title: "Assessment", text: "Map what exists before deciding what to build next." },
      ],
    },
    lens: {
      eyebrow: "The solution lens",
      heading: "Connect local information to national decisions.",
      text: "A useful national approach starts with the information journey: where data is created, which institutions need to exchange it, and how it will inform planning and oversight.",
      journeyEyebrow: "An institutional information journey",
      journeySteps: [
        { text: "Facility & programme information" },
        { text: "Shared definitions & exchange" },
        { text: "Connected institutional systems" },
        { text: "Planning & oversight" },
      ],
      journeyNote: "Conceptual information flow · The detailed design depends on your systems, teams and context.",
      items: [
        { title: "Understand the landscape", text: "Map existing platforms, information needs and the institutional owners involved in each connection." },
        { title: "Agree the connections", text: "Clarify the information to be exchanged and the standards that are appropriate to the specific health context." },
        { title: "Plan for use", text: "Consider how national and local teams will work with the information, alongside the arrangements for support and maintenance." },
      ],
    },
    outcomes: {
      eyebrow: "What better connection can support",
      heading: "Information that serves the whole system.",
      text: "The aim is not simply to add another platform. It is to make the information landscape more coherent and useful to the institutions responsible for health.",
      note: "These are design aims, not quantified project results.",
      items: [
        { title: "A clearer basis for planning", text: "Connect relevant information to the questions public agencies need to ask about services, programmes and resources." },
        { title: "More coordinated institutions", text: "Make information exchange and responsibilities part of a shared approach, rather than isolated technical decisions." },
        { title: "A foundation for ongoing oversight", text: "Design information flows around how teams review, interpret and use data in their day-to-day responsibilities." },
      ],
    },
    cases: {
      eyebrow: "Our work / Case studies",
      heading: "National systems, grounded in delivery.",
    },
    relatedCases: [
      { ...related("chanjoke", "", "View the OpenCHANJO Project"), blurb: "With PATH Digital Square and Kenya's Ministry of Health, we extended OpenCHANJO from a COVID-19 registry to all routine immunisations, with WHO SMART Guidelines, FHIR, offline use and recognised vaccination certificates." },
      { ...related("botswana-emr", ""), blurb: "Through a government-funded programme implemented by BITRI, our role spans development, deployment, support, and maintenance of a centralised electronic medical records system." },
    ],
    working: {
      eyebrow: "Working together",
      heading: "A technical conversation with institutional context.",
      text: "Bring the people who understand the policy priorities, existing systems and everyday information needs into the same conversation.",
      image: photo("working-meeting", "Three colleagues around a table reviewing a systems map and a laptop"),
      imageCaption: CAPTION,
      items: [
        { title: "Frame the priority", text: "Identify the national planning or service-delivery question the work should support, and the institutions responsible for it." },
        { title: "Review the current environment", text: "Discuss platforms, registries, information flows and the constraints that shape what can be implemented." },
        { title: "Shape a practical scope", text: "Agree what needs to be assessed, developed or integrated, with responsibilities and delivery context made explicit." },
        { title: "Consider what happens next", text: "Include implementation, ownership, support and maintenance in the conversation from the outset." },
      ],
    },
    faq: {
      eyebrow: "Before we begin",
      heading: "Frequently Asked Questions",
      ctaLabel: "Talk to Us",
      items: [
        { title: "Can the conversation start with existing systems?", text: "Yes. Share what is already in place, what works today and where information stops moving. This helps frame whether the next step is assessment, integration or development." },
        { title: "Who should be involved in scoping?", text: "Include the institutional owners of the information, technical teams and the people using it for planning or programme oversight. Their responsibilities shape the scope." },
        { title: "What should we prepare?", text: "Bring relevant priorities, a high-level inventory of platforms or registries, intended information users and any known implementation constraints. Avoid sharing identifiable patient data." },
      ],
    },
    conversation: {
      eyebrow: "Let's have a conversation",
      heading: "What national system are you planning?",
      text: "Tell us about your priorities, the institutions involved and the connections you want to strengthen.",
      note: CONTEXT_LINE,
    },
    logos: {
      eyebrow: "Partners",
      heading: "Public bodies we have worked with",
      names: [
        { text: "Ministry of Health" },
        { text: "National Cancer Institute of Kenya" },
        { text: "Pharmacy and Poisons Board" },
        { text: "IGAD" },
        { text: "Ministry of Health & Wellness, Botswana" },
        { text: "BITRI, Botswana" },
        { text: "Ministry of Health, Liberia" },
        { text: "Ministry of Health, Mozambique" },
        { text: "Ministry of Health, Uganda" },
        { text: "Ministry of Health, Nigeria" },
      ],
    },
    sectionOrder: ["challenge", "help", "logos", "cases", "faq", "conversation"],
    messageLabel: "What national digital health priority are you working on?",
    formNote: FORM_NOTE,
  },

  /* ------------------------------------------------------------------ Development partners (DRAFT: no design yet) */
  {
    slug: "development-partners",
    title: "Development Partners and Programme Teams",
    order: 2,
    seo: {
      metaTitle: "Development Partners and Programme Teams | IntelliSOFT",
      metaDescription:
        "Translating programme objectives into practical digital systems, with technical expertise in implementation, integration and reporting across diverse delivery settings.",
    },
    hero: {
      variant: "photo",
      eyebrow: "Development Partners and Programme Teams",
      heading: "Digital Health systems for development partners",
      intro: "",
      ctaLabel: "Discuss your programme",
      secondaryLabel: "Explore our work",
      secondaryUrl: "/work",
      image: photo("audience-partners", "A programme team meeting around a table in an office in Lagos"),
      imageCaption: CAPTION,
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "The programme is shared. The delivery settings are not.",
      items: [
        { title: "Objectives need translating", text: "Priorities must become clear data needs and a workable scope." },
        { title: "Every site is different", text: "Local platforms and teams shape how a system lands." },
        { title: "Reporting must line up", text: "Cross-country projects need shared definitions from day one." },
      ],
    },
    help: {
      heading: "How we help",
      items: [
        { icon: "target", title: "Scoping", text: "Define what data the programme needs and who uses it." },
        { icon: "workflow", title: "Build and deploy", text: "Turn requirements into a system that fits each setting." },
        { icon: "network", title: "Integration", text: "Connect programme data to national platforms such as DHIS2." },
        { icon: "chart", title: "Reporting and assessment", text: "Shared reporting, plus registry assessments like our UNICEF work in six countries." },
      ],
    },
    lens: {
      eyebrow: "The solution lens",
      heading: "One programme logic. A practical delivery pathway.",
      text: "Start with what the programme needs to know and do. Then work backwards to the information, systems and implementation decisions that support it.",
      journeyEyebrow: "From objectives to information use",
      journeySteps: [
        { text: "Programme objectives" },
        { text: "Information & workflow requirements" },
        { text: "Implementation & integration" },
        { text: "Cross-setting reporting" },
      ],
      journeyNote: "Conceptual information flow. The detailed design depends on your systems, levels and context.",
      items: [
        { title: "Define the use of information", text: "Identify the programme decisions and reporting questions the digital work is intended to support." },
        { title: "Connect the delivery settings", text: "Review differences in platforms, workflows and information responsibilities before choosing a common technical approach." },
        { title: "Keep the scope practical", text: "Make dependencies and delivery constraints visible so the system design remains connected to the programme context." },
      ],
    },
    outcomes: {
      eyebrow: "What better connection can support",
      heading: "A clearer line from objectives to everyday use.",
      text: "A well-framed digital scope helps programme teams connect their ambitions to the information practices and implementation work needed on the ground.",
      note: "These are design aims, not project results.",
      items: [
        { title: "A shared technical direction", text: "Bring programme and technical teams together around the same information needs, workflows and delivery questions." },
        { title: "Better visibility of dependencies", text: "Understand where existing systems, institutional decisions and local practices affect the implementation approach." },
        { title: "Reporting with context", text: "Design information flows with the reporting purpose in mind, while recognising differences between delivery settings." },
      ],
    },
    cases: {
      eyebrow: "Our work / Case studies",
      heading: "Programme work with a clear technical contribution.",
      text: "Our project stories illustrate standards-led enhancement and assessment for planning across different health information contexts.",
    },
    relatedCases: [
      { ...related("chanjoke", "", "View the OpenCHANJO Project"), blurb: "With PATH Digital Square and Kenya's Ministry of Health, we extended OpenCHANJO from a COVID-19 registry to all routine immunisations, with WHO SMART Guidelines, FHIR, offline use and recognised vaccination certificates." },
      { ...related("registry-assessment", "", "Explore the project"), blurb: "In a UNICEF-funded project, we are conducting an assessment of community health worker registries across six African countries to generate strategic insights for future planning and monitoring." },
    ],
    working: {
      eyebrow: "Working together",
      heading: "Work with the programme, not beside it.",
      text: "The technical work should be shaped by programme objectives and the people responsible for delivery. A useful starting point is to review the brief together.",
      image: photo("dashboard-laptop", "A laptop showing a health dashboard on a desk"),
      imageCaption: CAPTION,
      items: [
        { title: "Review the programme brief", text: "Discuss objectives, intended users, information needs and the delivery environments the programme must work across." },
        { title: "Listen to implementation teams", text: "Understand existing workflows and platforms, and the responsibilities that sit with local teams and institutions." },
        { title: "Align scope and dependencies", text: "Clarify what needs to be developed or integrated, who is involved and which decisions must be made before delivery." },
        { title: "Plan for ongoing use", text: "Discuss reporting, support and maintenance needs alongside implementation so the digital work remains connected to programme practice." },
      ],
    },
    faq: {
      eyebrow: "Before we begin",
      heading: "Frequently Asked Questions",
      ctaLabel: "Talk to Us",
      items: [
        { title: "Can we begin before a technical scope is final?", text: "Share the programme objectives, expected information use and the main delivery questions. These can guide a discussion about assessment, requirements and technical scope." },
        { title: "What matters for work across different settings?", text: "Existing platforms, information definitions, team responsibilities and reporting needs all matter. Describe the settings you know and the differences the design must consider." },
        { title: "What should the programme team bring?", text: "A programme brief, intended reporting needs, key workflows and known institutional dependencies are helpful. Bring a high-level view rather than personal or patient-level data." },
      ],
    },
    conversation: {
      eyebrow: "Let's have a conversation",
      heading: "What is your programme trying to make possible?",
      text: "Tell us about the objectives, the delivery settings and the information challenge. Let's explore the way forward.",
      note: CONTEXT_LINE,
    },
    showcase: {
      eyebrow: "Product in use",
      heading: "Contraceptive Innovation Business Intelligence Hub",
      text: "One place to see the contraceptive innovation pipeline, from target persons to product families.",
      items: [
        { image: { url: "/images/work/hub-innovation-framework.webp", alternativeText: "The Hub's innovation to impact structure, a five-level framework", width: 1600, height: 902 }, title: "The innovation framework", caption: "A five-level structure that links user preferences, market realities and the contraceptive innovation pipeline." },
        { image: { url: "/images/work/hub-filters-explorer.webp", alternativeText: "The Hub's explorer with a summary of the filters selected", width: 1600, height: 902 }, title: "The filters explorer", caption: "Filter innovations by target user, product form, level of innovation and product attributes." },
        { image: { url: "/images/work/hub-ai-open-query.webp", alternativeText: "The Hub's AI open query with a question typed in plain language", width: 1600, height: 902 }, title: "The AI open query", caption: "Ask a question in plain language and get a list of matching products." },
        { image: { url: "/images/work/hub-analytics-pipeline.webp", alternativeText: "The Hub's data analytics table of products by pipeline stage", width: 1600, height: 902 }, title: "The data analytics pipeline", caption: "See how many products sit at each pipeline stage, by product form." },
      ],
    },
    logos: {
      eyebrow: "Partners",
      heading: "Development partners we have worked with",
      names: [
        { text: "CDC" },
        { text: "PATH" },
        { text: "GIZ" },
        { text: "Google Health" },
        { text: "IntraHealth International" },
        { text: "I-TECH" },
        { text: "Management Sciences for Health" },
        { text: "PharmAccess Foundation" },
        { text: "Medic" },
        { text: "World Health Organization" },
      ],
    },
    sectionOrder: ["challenge", "help", "product", "logos", "cases", "faq", "conversation"],
    messageLabel: "What programme objectives should the digital system support?",
    formNote: FORM_NOTE,
  },

  /* ------------------------------------------------------------------ Hospitals (from the design) */
  {
    slug: "hospitals-and-healthcare-providers",
    title: "Hospitals and Healthcare Providers",
    order: 3,
    seo: {
      metaTitle: "Hospitals and Healthcare Providers | IntelliSOFT",
      metaDescription:
        "Improving how information moves through your facility. IntelliSOFT helps connect patient records and operational workflows around the needs of your teams.",
    },
    hero: {
      variant: "photo",
      eyebrow: "Hospitals and Clinics",
      heading: "Digital Health systems for hospitals and clinics",
      intro: "",
      ctaLabel: "Talk about your facility",
      image: photo("audience-hospitals", "A mother registering her newborn at a clinic in Eswatini, filling in a form"),
      imageCaption: CAPTION,
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "Information should move with care.",
      items: [
        { title: "Records in different places", text: "Paper files and separate systems hide the patient's full history." },
        { title: "Handoffs between teams", text: "Clinicians, lab, pharmacy and billing each need the record at a different moment." },
        { title: "Change takes support", text: "New systems need training and an in-house champion to stick." },
      ],
    },
    help: {
      heading: "How we help",
      items: [
        { icon: "documents", title: "eHospital", text: "Our open-source hospital system: records, lab, pharmacy, billing and stock." },
        { icon: "workflow", title: "Workflow-led design", text: "We map how your departments work before we configure anything." },
        { icon: "network", title: "Integration", text: "Connect to DHIS2, insurers such as M-TIBA, and national systems." },
        { icon: "sliders", title: "Training and support", text: "Training by department and a champion on your own staff." },
      ],
    },
    lens: {
      eyebrow: "The solution lens",
      heading: "Follow the information through the facility.",
      text: "Map the journey from first contact to later care. Identify what each team needs to know, what it records and where information needs to be available next.",
      journeyEyebrow: "A connected care information journey",
      journeySteps: [
        { text: "Patient registration" },
        { text: "Clinical documentation" },
        { text: "Team & service handoffs" },
        { text: "Follow-up information" },
      ],
      journeyNote: "Conceptual information flow · The detailed design depends on your systems, teams and context.",
      items: [
        { title: "See the real workflow", text: "Start with the tasks, handoffs and records your teams use today, including the points where information is difficult to find." },
        { title: "Connect the record", text: "Consider how patient information relates across those workflows and where existing systems need to exchange information." },
        { title: "Design for everyday use", text: "Review the proposed information flow with the people who will use it, and include implementation and support needs in the scope." },
      ],
    },
    outcomes: {
      eyebrow: "What better connection can support",
      heading: "A clearer information journey for your teams.",
      text: "The goal is to make records and workflows support care in context. Useful information connections begin with an understanding of the people who rely on them.",
      note: "These are design aims, not quantified project results.",
      items: [
        { title: "Information organised around the patient", text: "Connect the relevant records and care context rather than treating each task as an isolated information event." },
        { title: "More coherent team handoffs", text: "Make it clearer what information needs to move between clinical and operational roles, and where it is used next." },
        { title: "A basis for continuity of care", text: "Shape the information flow to support teams as care continues across visits and stages of patient management." },
      ],
    },
    cases: {
      eyebrow: "Our work / Case studies",
      heading: "EMR experience in real health settings.",
    },
    relatedCases: [
      { ...related("south-sudan-emr", ""), blurb: "In collaboration with IntraHealth, we developed and implemented the first EMR in South Sudan, an adaptation of eHospital built on Bahmni, strengthening HIV patient management and care continuity at high-volume facilities." },
      { ...related("botswana-emr", ""), blurb: "Through a government-funded programme implemented by BITRI, our role spans development, deployment, support, and maintenance of a centralised electronic medical records system." },
    ],
    working: {
      eyebrow: "Working together",
      heading: "Start with the people using the records.",
      text: "A facility conversation should include clinical users, operational teams and the people responsible for the existing information environment.",
      image: photo("working-records", "A clinician and a records officer reviewing patient records with a laptop"),
      imageCaption: CAPTION,
      items: [
        { title: "Understand the facility context", text: "Describe the services, teams and patient information journey, and the workflows you want to improve." },
        { title: "Review existing records and systems", text: "Discuss how information is recorded today and where the facility has challenges with access, handoffs or continuity." },
        { title: "Shape a workflow-led scope", text: "Agree the information needs, roles and connections the system should address, with practical implementation considerations included." },
        { title: "Plan the move into practice", text: "Consider how the system will be introduced, who will own it and what support and maintenance arrangements need to be discussed." },
      ],
    },
    faq: {
      eyebrow: "Before we begin",
      heading: "Frequently Asked Questions",
      ctaLabel: "Talk to Us",
      items: [
        { title: "Do we need to replace everything at once?", text: "The scope should follow the information challenge and the systems already in place. Start by describing what works, what needs to connect and which workflows are a priority." },
        { title: "Who should join the discussion?", text: "Include clinical and records teams, operational representatives and your technical or system owners. Each sees a different part of the information journey." },
        { title: "What can we share to explain our needs?", text: "A high-level workflow, a list of existing systems and examples of information handoffs are helpful. Use blank or anonymised examples rather than identifiable patient records." },
      ],
    },
    conversation: {
      eyebrow: "Let's have a conversation",
      heading: "Where does information stop moving in your facility?",
      text: "Tell us about your teams, current records and the workflows you want to connect. Let's explore a practical way forward.",
      note: CONTEXT_LINE,
    },
    showcase: {
      eyebrow: "Product in use",
      heading: "Inside the Liberia EMR",
      text: "Service queues, patient search, billing and maternity records in one system.",
      items: [
        { image: { url: "/images/work/liberia-emr.webp", alternativeText: "The Liberia EMR service queues screen", width: 1400, height: 970 }, title: "Service queues", caption: "Service queues show who is waiting, and for what, across the clinic." },
        { image: { url: "/images/work/liberia-emr-remote-search.webp", alternativeText: "The Liberia EMR remote patient search screen", width: 1341, height: 849 }, title: "Remote patient search", caption: "Find a patient registered at another facility." },
        { image: { url: "/images/work/liberia-emr-partograph.webp", alternativeText: "The Liberia EMR digital partograph with a labour progress alert", width: 1340, height: 849 }, title: "Digital partograph", caption: "Track labour on a digital partograph." },
        { image: { url: "/images/work/liberia-emr-billing.webp", alternativeText: "The Liberia EMR billing screen", width: 1339, height: 851 }, title: "Billing", caption: "Bill, print receipts and handle refunds from the patient's record." },
      ],
    },
    logos: {
      eyebrow: "Partners",
      heading: "Hospitals and Clinics we have worked with",
      names: [
        { text: "CDC" },
        { text: "PATH" },
        { text: "GIZ" },
        { text: "Google Health" },
        { text: "IntraHealth International" },
        { text: "I-TECH" },
        { text: "Management Sciences for Health" },
        { text: "PharmAccess Foundation" },
        { text: "Medic" },
        { text: "World Health Organization" },
      ],
    },
    sectionOrder: ["challenge", "help", "product", "logos", "cases", "faq", "conversation"],
    messageLabel: "Which patient records or facility workflows need to connect?",
    formNote: FORM_NOTE,
  },

  /* ------------------------------------------------------------------ Researchers (intro + challenge from the design; the rest is DRAFT) */
  {
    slug: "researchers-and-global-health-institutions",
    title: "Researchers and Global Health Institutions",
    order: 4,
    seo: {
      metaTitle: "Researchers and Global Health Institutions | IntelliSOFT",
      metaDescription:
        "Systems that support structured data collection, research coordination and analysis, with information governance considered from the outset.",
    },
    hero: {
      variant: "photo",
      eyebrow: "Researchers and Institutions",
      heading: "Digital Health systems for Researchers and Institutions",
      intro: "",
      ctaLabel: "Discuss your research context",
      image: photo("audience-researchers", "Gloved hands holding a blood sample tube in a medical laboratory"),
      imageCaption: CAPTION,
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "Useful analysis begins before a dataset exists.",
      items: [
        { title: "Structure at collection", text: "Plan the analysis before you design the forms." },
        { title: "Many contributors", text: "Sites need shared definitions and clear roles." },
        { title: "Governance first", text: "Agree access and ownership before collection starts." },
      ],
    },
    help: {
      heading: "How we help",
      items: [
        { icon: "clipboard", title: "Registries", text: "Clinical trial and disease registries, from KEMRI and PPB to NaCaRe-KE." },
        { icon: "network", title: "Data collection", text: "Offline-first collection tools built on FHIR and ODK-X." },
        { icon: "chart", title: "Analysis and AI", text: "Dashboards and machine learning on registry data." },
        { icon: "documents", title: "Governance", text: "Designed to the Kenya Data Protection Act and ethics requirements." },
      ],
    },
    lens: {
      eyebrow: "The solution lens",
      heading: "Follow the information from question to analysis.",
      text: "Map the journey from the research question to the analysis. Identify what each contributor needs to collect, how it will be described and who is responsible for it.",
      journeyEyebrow: "A research information journey",
      journeySteps: [
        { text: "Research question" },
        { text: "Collection design" },
        { text: "Coordination & governance" },
        { text: "Analysis & review" },
      ],
      journeyNote: "Conceptual information flow · The detailed design depends on your study, teams and context.",
      items: [
        { title: "Start from the question", text: "Describe the analysis you want to support, then work back to what needs to be collected and how." },
        { title: "Agree shared definitions", text: "Clarify how information is described across contributors so it can be interpreted together." },
        { title: "Plan for review and reuse", text: "Consider how information will be checked, accessed and used by the institutions involved." },
      ],
    },
    outcomes: {
      eyebrow: "What better structure can support",
      heading: "A stronger basis for inquiry.",
      text: "The aim is to make information easier to interpret and use, by connecting collection, coordination and governance decisions to the questions being asked.",
      note: "These are design aims, not quantified project results.",
      items: [
        { title: "Information that can be interpreted together", text: "Align collection practices and definitions so contributions can be understood in the same context." },
        { title: "Clearer coordination", text: "Make roles and responsibilities visible across contributing teams and institutions." },
        { title: "Governance considered from the outset", text: "Build access and responsibility decisions into the design, rather than adding them after collection." },
      ],
    },
    cases: {
      eyebrow: "Our work / Case studies",
      heading: "Research systems we have built and run.",
      text: "From Kenya's first clinical trials registry to AI modelling of national cancer registry data, our research work sits close to regulators, cancer institutes and universities.",
    },
    relatedCases: [
      {
        ...related("nacare-ke", ""),
        blurb: "We designed, built and support Kenya's first national digital cancer registry, launched in 2021. Its data informed the Status of Cancer in Kenya Report 2022/23, and we now model registry data with machine learning to support earlier referral.",
      },
    ],
    working: {
      eyebrow: "Working together",
      heading: "Start with the question you want to answer.",
      text: "A research conversation should include the people designing the study, those collecting information and those responsible for governance.",
      image: photo("dashboard-laptop", "A laptop showing a health dashboard on a desk"),
      imageCaption: CAPTION,
      items: [
        { title: "Understand the research context", text: "Describe the questions, contributors and institutions involved, and the analysis you want to support." },
        { title: "Review how information is collected", text: "Discuss existing tools, definitions and data sources, and where information is difficult to combine." },
        { title: "Shape a structured scope", text: "Agree the information to be collected, how it is described and how teams will coordinate." },
        { title: "Plan governance and support", text: "Consider access, responsibilities, support and maintenance from the outset." },
      ],
    },
    faq: {
      eyebrow: "Before we begin",
      heading: "Frequently Asked Questions",
      ctaLabel: "Talk to Us",
      items: [
        { title: "Can we discuss a system before collection starts?", text: "Yes. Early discussion can connect the collection structure, coordination needs and intended analysis with the scope of the digital work." },
        { title: "How should governance enter the conversation?", text: "Raise access, ownership and institutional responsibilities early, alongside the technical design. Governance choices shape what can be collected and shared." },
        { title: "What is useful to prepare?", text: "Bring the research question, a description of the contributors and any existing tools or data sources. Avoid sharing identifiable participant information." },
      ],
    },
    conversation: {
      eyebrow: "Let's have a conversation",
      heading: "What are you researching?",
      text: "Tell us about the question, the collection context and the coordination or governance considerations. Let's explore the digital work together.",
      note: CONTEXT_LINE,
    },
    logos: {
      eyebrow: "Partners",
      heading: "Research partners and funders we have worked with",
      names: [
        { text: "Stanford Medicine" },
        { text: "Children's National" },
        { text: "National Cancer Institute of Kenya" },
        { text: "University of Nairobi" },
        { text: "Kabarak University" },
        { text: "Science for Africa Foundation" },
        { text: "Gates Foundation" },
        { text: "Center for Medical Mobilization Board (CMMB), Kenya" },
        { text: "Population Services International (PSI)" },
      ],
    },
    sectionOrder: ["challenge", "help", "logos", "cases", "faq", "conversation"],
    messageLabel: "What data collection, coordination or analysis challenge are you addressing?",
    formNote: FORM_NOTE,
  },
];
