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
      heading: "Programme objectives. Practical digital systems.",
      intro:
        "Translating programme objectives into practical digital systems. We bring technical expertise to implementation, integration, and reporting across diverse delivery settings.",
      ctaLabel: "Talk about your programme",
      image: photo("blood-pressure", "A health worker taking a patient's blood pressure beside a clipboard of records"),
      imageCaption: CAPTION,
      chips: [{ text: "Implementation" }, { text: "Integration" }, { text: "Reporting" }],
    },
    challenge: {
      eyebrow: "The information challenge",
      heading: "Programmes need information that works across settings.",
      text: "Programmes operate across facilities, partners and reporting requirements. A useful system connects the objectives of the programme with the information teams actually collect and use.",
      items: [
        { title: "Objectives and data", text: "Programme objectives need to be translated into information that teams can realistically collect and use." },
        { title: "Many partners, many systems", text: "Programmes often involve several organisations and existing systems that need to share information." },
        { title: "Reporting in diverse settings", text: "Reporting needs to work across different delivery settings, levels of connectivity and capacity." },
      ],
    },
    help: {
      eyebrow: "How we can help",
      heading: "Technical expertise from design to reporting.",
      text: "We bring technical expertise to the implementation, integration and reporting needs of programme teams, working alongside the partners involved.",
      items: [
        { icon: "workflow", title: "Implementation planning", text: "Turn programme objectives into a practical system scope with clear responsibilities and delivery context." },
        { icon: "exchange", title: "Integration", text: "Connect programme systems with existing platforms, using standards such as HL7 FHIR where appropriate." },
        { icon: "chart", title: "Reporting", text: "Design reporting around the information programme teams and partners need to see." },
        { icon: "sliders", title: "Delivery support", text: "Include deployment, support and maintenance in planning, so the system keeps working beyond launch." },
      ],
    },
    lens: {
      eyebrow: "The solution lens",
      heading: "Follow the information from objective to report.",
      text: "Map how programme information is created, shared and reported across partners and settings.",
      journeyEyebrow: "A programme information journey",
      journeySteps: [
        { text: "Programme objectives" },
        { text: "Information needs" },
        { text: "System implementation" },
        { text: "Reporting & review" },
      ],
      journeyNote: "Conceptual information flow · The detailed design depends on your programme, teams and context.",
      items: [
        { title: "Clarify the objectives", text: "Describe what the programme needs to know and who needs to see it." },
        { title: "Fit the delivery setting", text: "Consider connectivity, workflows and capacity in the places where the system will be used." },
        { title: "Plan for continuity", text: "Agree how the system will be supported and maintained as the programme evolves." },
      ],
    },
    outcomes: {
      eyebrow: "What a practical system can support",
      heading: "Systems that fit the way programmes work.",
      text: "The aim is to make programme information easier to collect, share and use, within the realities of each delivery setting.",
      note: "These are design aims, not quantified project results.",
      items: [
        { title: "A clearer link to programme objectives", text: "Connect the information collected to the questions the programme needs to answer." },
        { title: "More practical implementation", text: "Shape the system around delivery settings, workflows and the teams who will use it." },
        { title: "Reporting teams can rely on", text: "Make it clearer what is reported, by whom and how it is used by programme teams and partners." },
      ],
    },
    cases: {
      eyebrow: "Our work / Case studies",
      heading: "Programme work in practice.",
      text: "These projects show our work with development partners and programme teams.",
    },
    relatedCases: [
      related("chanjoke", "A contribution made with PATH Digital Square, using FHIR and WHO SMART Guidelines to support interoperability.", "View the ChanjoKE Project"),
      related("registry-assessment", "A UNICEF-funded assessment of community health worker registries, generating insights for planning and monitoring."),
    ],
    working: {
      eyebrow: "Working together",
      heading: "Start with the programme's objectives.",
      text: "A programme conversation should include the people responsible for delivery and reporting, and the owners of the systems already in use.",
      image: photo("dashboard-laptop", "A laptop showing a health dashboard on a desk"),
      imageCaption: CAPTION,
      items: [
        { title: "Understand the programme", text: "Describe the objectives, the partners involved and the settings where the system will be used." },
        { title: "Review existing systems and reporting", text: "Discuss what is already in place and where information is difficult to collect, share or report." },
        { title: "Shape a practical scope", text: "Agree the information needs, roles and connections the system should address." },
        { title: "Plan implementation and support", text: "Consider how the system will be introduced, who will own it and how it will be supported and maintained." },
      ],
    },
    faq: {
      eyebrow: "Before we begin",
      heading: "Questions to settle early.",
      text: "You do not need a complete technical specification to begin. A clear description of the programme and its reporting needs is a useful starting point.",
      ctaLabel: "Talk to Us",
      items: [
        { title: "Can we build on systems already in use?", text: "Yes. Start by describing what is already in place and what needs to connect, then decide whether the next step is assessment, integration or development." },
        { title: "Who should be involved in scoping?", text: "Include programme leads, the teams who collect and use the information, and the technical owners of existing systems." },
        { title: "What should we prepare?", text: "Bring the programme objectives, reporting requirements and a high-level list of existing systems. Avoid sharing identifiable patient data." },
      ],
    },
    conversation: {
      eyebrow: "Let's have a conversation",
      heading: "What does your programme need to connect?",
      text: "Tell us about your objectives, the partners involved and the information you need to report.",
      note: CONTEXT_LINE,
    },
    messageLabel: "Which programme objectives or reporting needs are you working on?",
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
