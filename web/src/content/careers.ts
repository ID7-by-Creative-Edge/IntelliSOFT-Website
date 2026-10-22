import type { CareersPage, Media } from "@/types/content";

const photo = (name: string, alternativeText: string): Media => ({ url: `/images/${name}.webp`, alternativeText });

/**
 * The /careers page, used until the "Careers Page" entry is published in Strapi.
 * Copy is from the design, except the "Open roles" block: the design the client supplied is cut off there, so that
 * wording and the form fields are drafts to confirm. Photo slots stay marked "to be supplied", as in the design.
 */
export const fallbackCareersPage: CareersPage = {
  seo: {
    metaTitle: "Careers at IntelliSOFT Consulting | Build Health Systems That Matter",
    metaDescription:
      "Work on real African health systems with an open source, globally connected team. See how to register your interest in joining IntelliSOFT.",
  },
  eyebrow: "Careers",
  heading: "Build health systems that actually matter.",
  intro:
    "Bring your technical curiosity to work that touches real lives. Help make health information useful — from community care to the systems that connect a country.",
  ctaLabel: "Register your interest",
  ctaUrl: "#open-roles",
  panelHeading: "The code is technical. The reason is human.",
  panelText: "Our mission is to transform human lives, health and well-being through the meaningful use of technology.",
  panelNote: "Kenyan-owned. Working across Africa and beyond.",

  whyEyebrow: "Why work here",
  whyHeading: "Three reasons. No grand promises.",
  whyText:
    "We're looking for people who care about the craft and the context. Here is what connects our technical work to our mission.",
  whyCards: [
    { icon: "pulse", title: "Meaningful work", text: "Build technology with a purpose beyond the screen: better information, more connected care and health systems people can use." },
    { icon: "globe", title: "Real African health system impact", text: "Work on the realities of delivery: offline environments, frontline workflows, institutional ownership and national-scale systems." },
    { icon: "code", title: "Open source. Globally connected.", text: "Practice engineering within a global ecosystem of public goods, open standards and shared technical knowledge." },
  ],

  workEyebrow: "The work behind the mission",
  workHeading: "Real systems.\nReal questions.",
  workText:
    "Our work spans community health, facility systems, health information exchange, national systems, policy and lifecycle support. Standards and low-connectivity realities are part of the engineering, not an afterthought.",
  workImage: photo("research-laptop", "Two colleagues working together at a table with a laptop and notes"),
  workVideoTitle: "Life at IntelliSOFT",

  lifeEyebrow: "Life at IntelliSOFT",
  lifeHeading: "People behind the practice.",
  lifeText:
    "Digital health asks us to listen as carefully as we build. Our values bring expertise, collaboration and adaptability into the same conversation between technical teams, implementers and the people who use health systems.",
  lifeSlots: [
    { title: "Project work — photo to be supplied", note: "IntelliSOFT source image required" },
    { title: "Team moments — photo to be supplied", note: "IntelliSOFT source image required" },
    { title: "Open Digital Health Summit — photo to be supplied", note: "IntelliSOFT source image required" },
  ],
  lifeNote: "Real project, team and summit photos to be supplied. These placeholders do not represent any employee or event.",

  // draft wording: not visible in the design
  rolesEyebrow: "Open roles",
  rolesHeading: "Check back soon.",
  rolesText: "There are no open roles listed right now. Tell us what you would like to build and we will keep your details in mind.",
  formHeading: "Tell us what you'd like to build.",
  formText: "Share a little about your interests and experience. We read every message.",
  formSubmitLabel: "Send",
  formNote: "Please do not include sensitive personal information.",

  ctaEyebrow: "Start with a conversation",
  ctaHeading: "Questions before you share your interest?",
  ctaText: "Reach us at info@intellisoftkenya.com or on WhatsApp: +254 711 466 263.",
  cta: { label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "careers_closing" },
};
