import type { AboutAward } from "@/types/content";

/**
 * The client's recognitions, from their recognitions document, word for word. This one list feeds the About page
 * (name, year, heading, text) and the home page strip (name, year), so the two cannot drift apart.
 * `name` is the short label for the list; everything in `text` and `heading` is the client's own wording.
 * `[words](url)` in a text is a link the client's document carries on those words.
 * Left out on purpose: the "Read the press release" and "Read more" links (intellisoftkenya.com does not answer)
 * and the Compendium and Grand Challenges "Read More" links (files that are not public).
 */
export const recognitions: AboutAward[] = [
  {
    name: "Compendium on Real World Impact of AI in Health",
    year: "2026",
    text: "IntelliSOFT's work on AI-enabled cervical cancer surveillance and clinical decision support platform, developed in collaboration with the National Cancer Institute of Kenya, is featured as a use case in the Compendium on Real World Impact of AI in Health 2026, attached for reference. The platform combines a FHIR-compliant mobile application for structured clinical data capture, a public health analytics dashboard for equity-focused programme monitoring, and a retrieval-augmented generation interface for evidence-informed enquiry. It is built on WHO SMART Guidelines, operating under formal ethical approval, and designed for national scale. This work places IntelliSOFT among a select group of African organisations contributing credible, evidence-based and governance-first AI innovation to global health.",
  },
  {
    name: "Open Health Stack Software Foundation",
    year: "2026",
    heading: "Democratizing Interoperable Health App Development -Open Health Stack (OHS) Player",
    text: "As ministries of health and global partners invest in Digital Public Infrastructure (DPI), they face the challenge of fragmented systems and repeated, high-effort customization of foundational app components. The OHS Player is a cross-stack reference toolkit built on Kotlin Multiplatform (KMP) to make it easier to build, deploy, and maintain FHIR-native health applications across Android, iOS, and web. IntelliSOFT is one of several implementers contributing to the OHS Player's development, alongside ONA and NAWI, as part of the [OHS Software Foundation](https://ohs.foundation/) community. In July 2026, IntelliSOFT was one of the organizations supporting [the intent to launch](https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-launch-open-health-stack-software-foundation-to-advance-open-source-digital-health-innovation) the Open Health Stack Software Foundation to advance open source digital health innovation.",
  },
  {
    name: "Principles for Digital Development, Gold-Level Endorser",
    text: "IntelliSOFT is recognized as a Gold-Level Endorser of the Principles for Digital Development. The Principles for Digital Development are a living set of guidelines that assist donors and implementing partners in incorporating digital technology into development and humanitarian assistance initiatives. They are endorsed by more than 250 organizations. [https://digitalprinciples.org/endorsers/](https://digitalprinciples.org/endorsers/)\n\n“Your participation [In the 2021 Digital Principles Organizational-Self Assessment] helped the Digital Principles team understand community priorities, needs, and engagement approaches.…..I’m extending sincere congratulations on IntelliSOFT’s result as a Gold-Level Endorser! Your organization is indicated as such on the Digital Principles endorsers page.”\n\n~ Claudine Lim | Manager, Principles for Digital Development, Digital Impact Alliance at the United Nations Foundation ~",
  },
  {
    name: "Digital Public Goods Registry",
    year: "2023",
    text: "The [Newborn Nutrition Reference Application](https://app.digitalpublicgoods.net/a/10287) and [PvERS II](https://app.digitalpublicgoods.net/a/10222), both applications that we have developed, have received recognition from the [Digital Public Goods Alliance(DPG)](http://digitalpublicgoods.net/registry/) and are now listed on the DPG Registry as Digital Public Goods (DPGs). Both the Pharmacy Poisons Board of Kenya-owned PvERS II and the PATH and Philips Foundation-owned Newborn Nutrition Reference App adhere to the DPG standard and have met all requirements to be listed on the DPG registry as digital public goods. DPGs are defined as open source software, open data, open AI models, open standards, and open content that adhere to privacy and other applicable laws and best practices, do no harm, and help attain the Sustainable Development Goals (SDGs).",
  },
  {
    name: "PATH and Medic, Digital Health Ecosystem project",
    year: "2023",
    text: "IntelliSOFT is pleased to be among the Africa-based digital health entrepreneurs listed by PATH that are building tools to support community health workers. We are one of four organizations that PATH, in partnership with Medic, have awarded funding to expand their digital health solutions for community health using the [Community Health Toolkit](https://communityhealthtoolkit.org/) (CHT). The award is part of the [Digital Health Ecosystem](https://www.path.org/media-center/catalytic-funding-bayer-foundation-accelerate-digital-health-entrepreneurship-lmics/) (DHE) project, funded by the Bayer Foundation. Through the DHE project, we will further develop Mama’s Hub, (a Maternal Health Information System implemented by Kabarak University, through funding from the National Research Fund of Kenya). Additionally, we will develop a pharmacovigilance module for CHT and prepare a scaling and sustainability plan for IntelliSOFT as a whole.",
  },
  {
    name: "Grand Challenges grant winner",
    text: "IntelliSOFT is excited to be one of nearly 50 [Grand Challenges](https://gcgh.grandchallenges.org/about) grant winners announced by the Bill & Melinda Gates Foundation to support low- and middle-income countries LMICs  in harnessing AI’s power for good. IntelliSOFT will join a team of global health researchers to harness the power of artificial intelligence for educating and empowering Kenyan youth in health.",
  },
];

/** Which project pages carry which recognition (by the recognition's `name`). Principles for Digital Development is the whole organisation's, so no project has it. */
export const recognitionProjects: Record<string, string[]> = {
  "ai-for-cervical-cancer-surveillance-and-decision": ["Compendium on Real World Impact of AI in Health"],
  "ai-powered-cdss-and-cervical-cancer-population": ["Compendium on Real World Impact of AI in Health"],
  "ohs-player": ["Open Health Stack Software Foundation"],
  "pharmacovigilance-electronic-reporting-system": ["Digital Public Goods Registry"],
  "newborn-nutrition-digital-adaptation-kit": ["Digital Public Goods Registry"],
  "digital-health-ecosystem-project": ["PATH and Medic, Digital Health Ecosystem project"],
  "mamas-hub": ["PATH and Medic, Digital Health Ecosystem project"],
  afyaai: ["Grand Challenges grant winner"],
};

/** The recognitions a project page shows, taken from `awards` (the CMS list) so edits there reach the project pages. */
export function recognitionsForProject(slug: string, awards: AboutAward[]): AboutAward[] {
  const names = recognitionProjects[slug] ?? [];
  return awards.filter((a) => names.includes(a.name));
}
