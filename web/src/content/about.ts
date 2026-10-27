import type { AboutPage, Media } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

/**
 * The /about page, used until the "About Page" entry is published in Strapi.
 * Copy is from the design. Where the design itself marks something as "to be supplied" (portraits, names, titles,
 * biographies) it stays marked that way here, so nothing invented appears on the page: fill these in the CMS.
 */
export const fallbackAboutPage: AboutPage = {
  seo: {
    metaTitle: "About IntelliSOFT Consulting | Kenyan-owned Digital Health Company",
    metaDescription:
      "IntelliSOFT is a Kenyan-owned digital health company. Since 2008 we have designed, developed, implemented and supported health systems across Africa.",
  },
  heroEyebrow: "About",
  heroHeading: "People first.\nSystems that last.",
  heroIntro:
    "We are a Kenyan-owned digital health company. Behind every system we build is a simple purpose: technology that makes a meaningful difference to people's lives.",
  heroCtaLabel: "Meet our people",
  heroCtaUrl: "#team",
  heroImage: photo("research-laptop", "Two colleagues working together at a table with a laptop and notes"),
  heroCaption: "Illustrative health-system context — not IntelliSOFT personnel or project documentation.",

  storyEyebrow: "Our story / since 2008",
  storyHeading: "We started in 2008 with a single clinical trials registry. We haven't stopped since.",
  storyStat: "2008",
  storyStatText: "One registry. A lasting commitment to meaningful technology.",
  storyText: [
    "IntelliSOFT's story begins with Steven Wanyee Macharia, Biomedical Informatics and KEMRI. In 2008, a first clinical trials registry project became the starting point for the company. It was a focused beginning: organise information in a way that could serve the people who depended on it.",
    "That single registry opened up a wider question: how can technology be made meaningful in health? The work grew beyond one system, while keeping the same concern for usefulness, context and the human lives behind the information.",
    "Today, IntelliSOFT designs, develops, implements and supports digital health systems across community care, facilities, health information exchange and national programmes. Our work also reaches policy and advisory practice. The scale has changed; the purpose has not.",
  ].join("\n\n"),

  missionLabel: "Our mission",
  missionText: "To transform human lives, health and well-being through the meaningful use of technology.",
  visionLabel: "Our vision",
  visionText: "A world where technology improves and transforms people's lives regardless of their socio-economic status.",

  valuesEyebrow: "Our values",
  valuesHeading: "How we choose to work.",
  valuesNote: "Draft wording: explanations await brand-guideline approval. Examples illustrate practice, not past client events.",
  values: [
    { icon: "check", title: "Expertise & Professionalism", text: "Bring rigour, care and accountability to every technical decision.", practice: "In practice: review code and document decisions before release." },
    { icon: "plus", title: "Value Addition", text: "Solve the real problem, not just the specification.", practice: "In practice: simplify a workflow so a health worker can focus on care." },
    { icon: "sprout", title: "Sustainability", text: "Build for ownership, maintenance and long-term usefulness.", practice: "In practice: pair deployment with documentation and skills transfer." },
    { icon: "stethoscope", title: "Intelligent Engineering", text: "Choose practical architecture for the context it must serve.", practice: "In practice: design offline workflows for unreliable connectivity." },
    { icon: "people", title: "Collaboration", text: "Make room for shared knowledge and different perspectives.", practice: "In practice: test a workflow with the people who will use it." },
    { icon: "refresh", title: "Adaptability", text: "Keep learning as needs, evidence and environments change.", practice: "In practice: refine a system after listening to frontline feedback." },
  ],

  whyEyebrow: "Why IntelliSOFT",
  whyHeading: "A partner in the work.\nNot just a vendor.",
  whyText: "Local context, open technology and a commitment that extends beyond launch. These are the foundations we bring to every health system.",
  whyPoints: [
    { title: "Kenyan-owned and Africa-embedded", text: "Not a foreign vendor trying to enter Africa. We build from within the health-system context we serve." },
    { title: "Full lifecycle support" },
    { title: "Open source always" },
    { title: "Standards-compliant" },
    { title: "15+ years of experience" },
  ],

  teamEyebrow: "The team",
  teamHeading: "Meet the people who build, implement, and support the systems.",
  founderLabel: "Founder",
  founderName: "Steven Wanyee Macharia",
  founderIntro:
    "Steven is the founder of IntelliSOFT. The company's beginning is rooted in Biomedical Informatics, KEMRI and a first clinical trials registry project in 2008.",
  founderText:
    "That founding story continues through IntelliSOFT's mission: the meaningful use of technology to transform human lives, health and well-being. It is the purpose connecting the first registry to the systems we build and support today.",
  founderNote: "Founder profile based on supplied facts. Portrait and expanded biography to be supplied.",
  founderPhoto: photo("team/steven-macharia", "Steven Wanyee Macharia, founder of IntelliSOFT"),
  founderSlotText: "Founder photo — to be supplied",
  founderSlotNote: "Real photograph to be supplied",
  leadershipHeading: "Leadership team",
  leadershipNote: "Profile details to be supplied — no identities assigned.",
  leaders: [1, 2, 3, 4].map(() => ({
    name: "Name to be supplied",
    title: "Title to be supplied",
    bio: "Biography to be supplied.\nTwo lines on expertise and contribution.",
    slotText: "Photo to be supplied",
    slotNote: "Senior-team portrait",
  })),
  disciplinesHeading: "Different disciplines. One purpose.",
  disciplinesText:
    "Engineering, interoperability, implementation, policy and lifecycle support all contribute to the work. It takes more than code to build a system that lasts.",
  disciplinesNote: "Draft team summary based on services; team details to be confirmed. No headcount stated.",
  disciplinesCta: { label: "Explore careers", url: "/careers", variant: "primary", trackingId: "about_careers" },

  awardsEyebrow: "Awards & recognitions",
  awardsHeading: "Recognised for work that matters.",
  awards: [
    { name: "Gates Foundation", text: "Grand Challenges winner", featured: true },
    { name: "Digital Public Goods Alliance", text: "Listed: PvERS II and Newborn Nutrition App" },
    { name: "Principles for Digital Development", text: "Gold-Level Endorser" },
    { name: "PATH", text: "Listed Africa-based digital health entrepreneur" },
    { name: "WHO / IndiaAI", text: "Featured in the AI in Health Compendium" },
  ],
  awardsNote: "Recognitions supplied by IntelliSOFT. Typographic marks are used in place of official logos.",

  ctaEyebrow: "Let's have a conversation",
  ctaHeading: "What could we build together?",
  ctaText: "Bring your context. We'll bring the people, practice and long-term perspective.",
  cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "about_closing" },
};
