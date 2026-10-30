import type { CareersPage } from "@/types/content";

/**
 * The /careers page, used until the "Careers Page" entry is published in Strapi.
 * Copy is from the design, except the "Open roles" form: the design shows no form, so its wording and fields are drafts to confirm.
 */
export const fallbackCareersPage: CareersPage = {
  seo: {
    metaTitle: "Careers at IntelliSOFT Consulting | Build Health Systems That Matter",
    metaDescription:
      "Work on real African health systems with an open source, globally connected team. See how to register your interest in joining IntelliSOFT.",
  },
  eyebrow: "Careers",
  heading: "Build health systems that actually matter.",
  ctaLabel: "Register your interest",
  ctaUrl: "#open-roles",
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
  rolesHeading: "Check back soon.",
  rolesText: "We don't always have open vacancies, but we keep every expression of interest on file and contact you when a role fits. Recent graduates and early-career engineers are welcome too.",
  formHeading: "Tell us what you'd like to build.",
  formText: "Share a little about your interests and experience. We read every message.",
  formSubmitLabel: "Send",
  formNote: "Please do not include sensitive personal information.",
};
