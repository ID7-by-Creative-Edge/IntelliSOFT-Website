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
 * Hospitals and Ministries are the full pages from the design. For Researchers the design shows the intro and the
 * "information challenge"; the rest of that page and all of Development Partners are DRAFTS written in the same
 * voice (process and aims only, no results or numbers) for the client to review and replace.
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
      variant: "network",
      eyebrow: "Ministries of Health and Public Agencies",
      heading: "A connected foundation for national health priorities.",
      intro:
        "Developing coordinated digital health infrastructure that supports national priorities, connects institutions, and improves access to information for planning and oversight.",
      ctaLabel: "Discuss your national priorities",
      secondaryLabel: "Explore our work",
      secondaryUrl: "/work",
      panelEyebrow: "A connected information landscape",
      panelNodes: [
        { title: "Connected national information", highlighted: true },
        { title: "Public agencies" },
        { title: "Health facilities" },
        { title: "Programme teams" },
        { title: "Planning & oversight" },
      ],
      panelNote: "Conceptual illustration · Not a technical architecture.",
      calloutText: "From individual institutions to a shared national view. Start with the information your health system needs to use.",
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "National priorities. Many systems. One information challenge.",
      text: "Health information is created across institutions, facilities and programmes. Coordinating that landscape means considering the systems already in place, the people responsible for them and the decisions information must support.",
      items: [
        { title: "Separate information landscapes", text: "Institutional systems can serve local needs while making it difficult to bring information together for national planning." },
        { title: "Different responsibilities", text: "Public agencies, programme teams and facilities need clear roles in how information is collected, shared and used." },
        { title: "Planning beyond a single platform", text: "Infrastructure choices need to consider national priorities, existing investments and the practical realities of implementation." },
      ],
    },
    help: {
      eyebrow: "How we can help",
      heading: "Build the connections that matter.",
      text: "We bring digital health expertise from community to national level, connecting technical design with the institutional context in which a system will operate.",
      items: [
        { icon: "network", title: "Coordinated system design", text: "Translate national information priorities into a practical system scope that recognises existing platforms and institutional responsibilities." },
        { icon: "exchange", title: "Standards-led integration", text: "Consider how information moves between systems. Our ChanjoKE contribution used FHIR and WHO SMART Guidelines to support interoperability." },
        { icon: "sliders", title: "Implementation & continuity", text: "Bring development, deployment, support and maintenance into the discussion, rather than treating launch as the end of the work." },
        { icon: "clipboard", title: "Assessment for planning", text: "Understand the registry and information landscape before deciding what to strengthen, connect or develop next." },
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
      text: "These projects show how standards alignment and implementation work meet real public-sector information needs.",
    },
    relatedCases: [
      related("chanjoke", "A contribution to an existing national immunisation platform, with interoperability at the centre of the work.", "View the ChanjoKE Project"),
      related("botswana-emr", "A national EMR programme where our role spans the system lifecycle, from development to maintenance."),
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
      heading: "Questions worth bringing to the table.",
      text: "You do not need a complete technical specification to begin. A clear description of the information challenge is a useful starting point.",
      ctaLabel: "Talk to Us",
      items: [
        { title: "Can the conversation start with existing systems?", text: "Yes. Share what is already in place, what works today and where information stops moving. This helps frame whether the next step is assessment, integration or development." },
        { title: "Who should be involved in scoping?", text: "Include the institutional owners of the information, technical teams and the people using it for planning or programme oversight. Their responsibilities shape the scope." },
        { title: "What should we prepare?", text: "Bring relevant priorities, a high-level inventory of platforms or registries, intended information users and any known implementation constraints. Avoid sharing identifiable patient data." },
      ],
    },
    conversation: {
      eyebrow: "Let's have a conversation",
      heading: "What does your national information landscape need next?",
      text: "Tell us about your priorities, the institutions involved and the connections you want to strengthen.",
      note: CONTEXT_LINE,
    },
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
      heading: "Turn programme ambition into practical digital systems.",
      intro:
        "Translating programme objectives into practical digital systems. We bring technical expertise to implementation, integration, and reporting across diverse delivery settings.",
      ctaLabel: "Discuss your programme",
      secondaryLabel: "Explore our work",
      secondaryUrl: "/work",
      image: photo("working-meeting", "Three colleagues around a table with a laptop and printed documents"),
      imageCaption: CAPTION,
      chips: [{ text: "Programme objectives \u2192 Technical scope \u2192 Implementation in context" }],
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "The programme is shared. The delivery settings are not.",
      text: "A digital system must reflect programme objectives without overlooking how teams work in each setting. The challenge is to make implementation, integration and reporting fit together.",
      items: [
        { title: "Objectives need a technical translation", text: "Programme priorities need to become clear information needs, workflows and a manageable development scope before development begins." },
        { title: "Implementation happens in context", text: "Existing platforms, team responsibilities and local information practices shape how a programme system can be introduced." },
        { title: "Reporting needs a shared foundation", text: "Cross-setting reporting depends on understanding definitions, collection practices and the information available in each environment." },
      ],
    },
    help: {
      eyebrow: "How we can help",
      heading: "Technical expertise across the programme journey.",
      text: "Connect the programme brief to the systems and information practices needed to deliver it. We help bring the technical and operational questions into view.",
      items: [
        { icon: "target", title: "Objective-to-system scoping", text: "Define what the programme needs and how it should be collected, connected and used by different teams." },
        { icon: "workflow", title: "Development & implementation", text: "Translate agreed requirements into practical digital systems, with the delivery setting considered alongside the technical work." },
        { icon: "network", title: "Integration in context", text: "Identify where programme information needs to connect with existing health platforms and institutional systems." },
        { icon: "chart", title: "Reporting & assessment", text: "Consider shared reporting needs and use assessment to understand the information landscape that future planning depends on." },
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
      related("chanjoke", "Shows a technical contribution made with a development partner and ministry, enhancing an existing platform rather than creating a separate system.", "View the ChanjoKE Project"),
      related("registry-assessment", "Assessment across six African countries provides strategic insights for future planning and monitoring in a funded programme context.", "Explore the project"),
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
      heading: "Make the first conversation useful.",
      text: "Bring the programme logic and the delivery context. We can explore the technical questions even when the system requirements are still taking shape.",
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
    // the design places "How we can help" and "The solution lens" in this order
    sectionOrder: ["challenge", "help", "lens", "cases", "outcomes", "working", "faq", "conversation"],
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
      eyebrow: "Hospitals and Healthcare Providers",
      heading: "Connected records. Workflows that fit your teams.",
      intro:
        "Improving how information moves through your facility. We help connect patient records and operational workflows around the needs of your teams.",
      ctaLabel: "Talk about your facility",
      image: photo("clinic-computer", "A clinician at a computer showing a patient list, talking with a patient"),
      imageCaption: CAPTION,
      chips: [{ text: "Patient information" }, { text: "Team workflows" }, { text: "Care continuity" }],
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "Information should move with care.",
      text: "Patient information passes through different people and tasks during a visit and across subsequent care. A useful digital system needs to understand those handoffs, not just replace a paper form.",
      items: [
        { title: "Records in different places", text: "When information sits across separate records and systems, teams can find it difficult to build a clear view of the care journey." },
        { title: "Handoffs between teams", text: "Clinical and operational teams need information at different points. The system must reflect how they work together." },
        { title: "Change in everyday practice", text: "Introducing digital workflows is also an operational change. Existing routines and responsibilities need to be understood before design decisions are made." },
      ],
    },
    help: {
      eyebrow: "How we can help",
      heading: "Digital health around the way care is delivered.",
      text: "Bring clinical, operational and technical perspectives into the same scope. Our EMR experience connects system development with practical implementation.",
      items: [
        { icon: "documents", title: "Electronic medical records", text: "Develop and implement systems that organise patient information around the clinical context and intended workflows." },
        { icon: "workflow", title: "Workflow-led design", text: "Understand the responsibilities and information needs of facility teams before shaping the digital approach." },
        { icon: "network", title: "Connected information flows", text: "Consider where records and operational information need to move between teams and existing systems." },
        { icon: "sliders", title: "Implementation & support", text: "Include deployment, support and maintenance in planning for a system that becomes part of everyday facility practice." },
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
      text: "These stories describe our contribution to electronic medical records implementation and the information needs it supports.",
    },
    relatedCases: [
      related("south-sudan-emr", "An eHospital adaptation built on Bahmni, with HIV patient management and care continuity at high-volume facilities as its focus."),
      related("botswana-emr", "Centralised electronic records work spanning development, deployment, support and maintenance within a national programme."),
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
      heading: "Practical questions before changing a workflow.",
      text: "A clear picture of your facility is more useful than a long feature wishlist. Begin with the information your teams need and the tasks they carry out.",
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
      variant: "flow",
      eyebrow: "Researchers and Global Health Institutions",
      heading: "Structured information.\nA stronger basis for inquiry.",
      intro:
        "Building systems that support structured data collection, research coordination, and analysis, with information governance considered from the outset.",
      ctaLabel: "Discuss your research context",
      ctaStyle: "link",
      image: photo("research-laptop", "Two colleagues at a table with a laptop and paperwork"),
      imageCaption: CAPTION,
      panelEyebrow: "From a question to usable information",
      panelHeading: "Design the information journey before the collection begins.",
      panelNodes: [{ title: "Collect" }, { title: "Coordinate" }, { title: "Analyse" }],
      panelNote: "Conceptual research information flow · Not a product interface.",
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "Useful analysis begins before a dataset exists.",
      text: "Collection practices, shared definitions and governance decisions shape what information can be used later. Research systems need to connect those choices with the people coordinating the work.",
      items: [
        { title: "Structure at the point of collection", text: "Information collected in different ways can be harder to interpret together. The intended analysis should help shape the collection design." },
        { title: "Coordination across teams", text: "Different contributors need a shared understanding of what to collect, how to describe it and who is responsible for each step." },
        { title: "Governance from the outset", text: "Information use, access and institutional responsibilities should be considered early, rather than added after collection has begun." },
      ],
    },
    help: {
      eyebrow: "How we can help",
      heading: "Systems that support the research process.",
      text: "We help research teams and institutions design information systems around the questions they want to answer, the people coordinating the work and the way information will be governed.",
      items: [
        { icon: "clipboard", title: "Structured data collection", text: "Design collection tools and data structures around the analysis the research needs to support." },
        { icon: "network", title: "Research coordination", text: "Connect the people, sites and institutions involved so contributors share the same definitions and responsibilities." },
        { icon: "chart", title: "Analysis-ready information", text: "Organise information so it can be reviewed, linked and analysed with a clear view of how it was collected." },
        { icon: "documents", title: "Information governance", text: "Consider access, ownership and institutional responsibilities early, alongside the technical design." },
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
      heading: "Standards and structure in real programmes.",
      text: "These projects show how structured information and agreed standards support coordination across institutions.",
    },
    relatedCases: [
      related("registry-assessment", "An assessment of community health worker registries across six African countries, generating insights for planning and monitoring."),
      related("chanjoke", "Standards-led work, using FHIR and WHO SMART Guidelines, to support interoperability.", "View the ChanjoKE Project"),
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
      heading: "Questions worth settling before collection begins.",
      text: "You do not need a finished protocol to begin. A clear description of the question and the people involved is a useful starting point.",
      ctaLabel: "Talk to Us",
      items: [
        { title: "Can we start before the study design is final?", text: "Yes. Early conversations can shape how information will be collected and described, which is easier than changing it later." },
        { title: "Who should be involved?", text: "Include the people designing the study, those collecting and coordinating information, and the institutions responsible for governance." },
        { title: "What should we prepare?", text: "Bring the research questions, a description of the contributors and any existing tools or data sources. Avoid sharing identifiable participant information." },
      ],
    },
    conversation: {
      eyebrow: "Let's have a conversation",
      heading: "What does your research need to connect?",
      text: "Tell us about your research question, the teams involved and the information you want to bring together.",
      note: CONTEXT_LINE,
    },
    messageLabel: "What research question or information challenge are you working on?",
    formNote: FORM_NOTE,
  },
];
