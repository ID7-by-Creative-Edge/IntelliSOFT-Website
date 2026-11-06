import type { AboutPage, AboutPerson, Media } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

/** Everyone with a portrait in public/images/team. The About page shows only the leaders listed in LEADERS; a Team page will show the rest. */
const TEAM_PHOTOS: AboutPerson[] = [
  { name: "Abigael Gichana", photo: photo("team/abigael-gichana", "Abigael Gichana") },
  { name: "Bonface Nzomo", photo: photo("team/bonface-nzomo", "Bonface Nzomo") },
  { name: "Brian Amolo", photo: photo("team/brian-amolo", "Brian Amolo") },
  { name: "Chelsea Kariuki", photo: photo("team/chelsea-kariuki", "Chelsea Kariuki") },
  { name: "Davidi Njau", photo: photo("team/davidi-njau", "Davidi Njau") },
  { name: "Esther Njoroge", photo: photo("team/esther-njoroge", "Esther Njoroge") },
  { name: "Faith Wachira", photo: photo("team/faith-wachira", "Faith Wachira") },
  { name: "Flora Alindi", photo: photo("team/flora-alindi", "Flora Alindi") },
  { name: "Japheth Kiprotich", photo: photo("team/japheth-kiprotich", "Japheth Kiprotich") },
  { name: "Jean Kasudi", photo: photo("team/jean-kasudi", "Jean Kasudi") },
  { name: "Kathrine Ganda", photo: photo("team/kathrine-ganda", "Kathrine Ganda") },
  { name: "Kenneth Ochieng", photo: photo("team/kenneth-ochieng", "Kenneth Ochieng") },
  { name: "Kiragu Ngunya", photo: photo("team/kiragu-ngunya", "Kiragu Ngunya") },
  { name: "Lynette Awino", photo: photo("team/lynette-awino", "Lynette Awino") },
  { name: "Mark Wandera", photo: photo("team/mark-wandera", "Mark Wandera") },
  { name: "Mathew Wahome", photo: photo("team/mathew-wahome", "Mathew Wahome") },
  { name: "Mercy Kamau", photo: photo("team/mercy-kamau", "Mercy Kamau") },
  { name: "Mercy Wanjama", photo: photo("team/mercy-wanjama", "Mercy Wanjama") },
  { name: "Natalie Wanjiru", photo: photo("team/natalie-wanjiru", "Natalie Wanjiru") },
  { name: "Steve Ochieng", photo: photo("team/steve-ochieng", "Steve Ochieng") },
  { name: "Terry Mochire", photo: photo("team/terry-mochire", "Terry Mochire") },
  { name: "Virginia Gathigia", photo: photo("team/virginia-gathigia", "Virginia Gathigia") },
  { name: "Willie Kimani", photo: photo("team/willie-kimani", "Willie Kimani") },
];

/** The people shown under "Leadership team" (names as in TEAM_PHOTOS) and their titles. The rest will be on a Team page. */
const LEADERS: Record<string, string> = {
  "Esther Njoroge": "Head of Corporate Services",
  "Kenneth Ochieng": "Head of DISAH",
  "Kiragu Ngunya": "Head of Project Management Office",
};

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
  storyHeading: "Founded in early 2008. Building health information systems since 2009.",
  storyStat: "2008",
  storyStatText: "One registry. A lasting commitment to meaningful technology.",
  storyText: [
    "IntelliSOFT was founded in early 2008 by Steven Wanyee Macharia, a Biomedical Informatics specialist. Our first project was a Clinical Trials Registry for KEMRI and the Pharmacy and Poisons Board. In 2012 we won our first contracts with I-TECH Kenya, the CDC Foundation and Management Sciences for Health.",
    "That single registry opened up a wider question: how can technology be made meaningful in health? The work grew beyond one system, while keeping the same concern for usefulness, context and the human lives behind the information.",
    "Today we design, build, implement and support digital health systems from community care to national programmes, with 50+ projects delivered in 20+ countries, from Kenya and Botswana to Haiti and Indonesia.",
  ].join("\n\n"),

  missionLabel: "Our mission",
  missionText: "To transform human lives, health and well-being through the meaningful use of technology.",
  visionLabel: "Our vision",
  visionText: "A world where technology improves and transforms people's lives regardless of their socio-economic status.",

  valuesEyebrow: "Our values",
  valuesHeading: "How we choose to work.",
  // valuesNote: "Draft wording: explanations await brand-guideline approval. Examples illustrate practice, not past client events.",
  values: [
    { icon: "check", title: "Expertise & Professionalism", text: "High quality, ethical, top-tier digital health solutions in every engagement." },
    { icon: "plus", title: "Value Addition", text: "Going beyond to deliver well-rounded, sustainable outcomes." },
    { icon: "sprout", title: "Sustainability", text: "Scalable, adaptable solutions and local capacity that outlive the project." },
    { icon: "stethoscope", title: "Intelligent Engineering", text: "Standards-based, evidence-driven solutions that use technical innovation for good." },
    { icon: "people", title: "Collaboration", text: "Working in tandem with clients through open communication toward shared goals." },
    { icon: "refresh", title: "Adaptability", text: "Solutions built to evolve with the changing needs of healthcare and patients." },
  ],

  teamEyebrow: "The team",
  teamHeading: "Our team",
  founderLabel: "Founder",
  founderName: "Steven Wanyee Macharia",
  founderIntro:
    "Steven is IntelliSOFT's founder and CEO, a Biomedical Informatics specialist with more than 20 years in health. He sits on the OpenMRS Community board and the Bahmni Governing Committee, and is a founding member and Secretary General of the Kenya Health Informatics Association (KeHIA).",
  founderText:
    "“I think a lot about how I can use technology to change people's lives.” Steven Wanyee, speaking to Google Health.",
  founderPhoto: photo("team/steven-macharia", "Steven Wanyee Macharia, founder of IntelliSOFT"),
  founderSlotText: "Founder photo — to be supplied",
  // founderSlotNote: "Real photograph to be supplied",
  leadershipHeading: "Leadership team",
  leadershipNote: "The people who lead our operations, delivery and projects, alongside our founder.",
  leaders: TEAM_PHOTOS.filter((p) => p.name in LEADERS).map((p) => ({ ...p, title: LEADERS[p.name], name: p.name === "Kenneth Ochieng" ? "Kenneth Ochieng'" : p.name })),
  disciplinesHeading: "Different disciplines. One purpose.",
  disciplinesText:
    "Engineering, interoperability, implementation, policy and lifecycle support all contribute to the work. It takes more than code to build a system that lasts.",
  disciplinesNote: "Draft team summary based on services; team details to be confirmed. No headcount stated.",
  disciplinesCta: { label: "Meet the whole team", url: "/team", variant: "primary", trackingId: "about_careers" },

  awardsEyebrow: "Recognition",
  awardsHeading: "Recognised for open, standards-based work",
  awards: [
    { name: "Compendium on Real World Impact of AI in Health 2026", text: "Our cervical cancer AI platform is a featured use case" },
    { name: "Principles for Digital Development", text: "Gold-Level Endorser" },
    { name: "DPG Registry, 2023", text: "PvERS II and NNDAK listed as Digital Public Goods" },
    { name: "Digital Health Ecosystem project, 2023", text: "1 of 4 organisations funded by PATH and Medic" },
    { name: "Open Health Stack Software Foundation", text: "Supported the intent to launch, July 2026" },
  ],

  partnersEyebrow: "Partners and clients",
  partnersHeading: "Organisations we have worked with",

  ctaEyebrow: "Let's have a conversation",
  ctaHeading: "What could we build together?",
  ctaText: "Bring your context. We'll bring the people, practice and long-term perspective.",
  cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "about_closing" },
};
