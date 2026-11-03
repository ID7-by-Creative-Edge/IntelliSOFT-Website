import type { CareersPage } from "@/types/content";

/**
 * The /careers page, used until the "Careers Page" entry is published in Strapi.
 * Copy is from the design, except the "Open roles" wording, which is a draft. Vacancies are not listed here: the buttons
 * link to the external careers portal.
 */
export const fallbackCareersPage: CareersPage = {
  seo: {
    metaTitle: "Careers at IntelliSOFT Consulting | Build Health Systems That Matter",
    metaDescription:
      "Work on real African health systems with an open source, globally connected team. See why people join IntelliSOFT and find our open roles.",
  },
  eyebrow: "Careers",
  heading: "Build health systems that actually matter.",
  // the external careers portal (can be changed in the CMS "Careers Page"; the buttons are hidden if the link is empty)
  ctaLabel: "View open roles",
  ctaUrl: "https://careers.intellisoftkenya.com/",
  whyEyebrow: "Why work here",
  whyHeading: "Three reasons.",
  whyText:
    "We're looking for people who care about the craft and the context. Here is what connects our technical work to our mission.",
  whyCards: [
    { icon: "pulse", title: "Meaningful work", text: "Build technology with a purpose beyond the screen: better information, more connected care and health systems people can use." },
    { icon: "globe", title: "Real African health system impact", text: "Work on the realities of delivery: offline environments, frontline workflows, institutional ownership and national-scale systems." },
    { icon: "code", title: "Open source. Globally connected.", text: "Practice engineering within a global ecosystem of public goods, open standards and shared technical knowledge." },
  ],

  // draft wording: not visible in the design
  rolesEyebrow: "Open roles",
  rolesHeading: "See where you could fit.",
  rolesText: "Every current vacancy is listed on our careers portal, where you can read the role and apply. Recent graduates and early-career engineers are welcome too.",
  rolesCardHeading: "Apply on our careers portal",
};
