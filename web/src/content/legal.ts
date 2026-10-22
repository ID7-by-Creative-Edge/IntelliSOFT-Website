import type { LegalPage } from "@/types/content";

/**
 * Legal pages, used until they are published in Strapi ("Legal Page"). One entry per page; the Privacy Policy will be
 * added here when its design arrives.
 *
 * The Terms of Use and Privacy Policy text is the client's DRAFT from the design (it says so itself: "these draft terms", "no
 * publication or effective date has been assigned"). It needs legal review before launch.
 */
export const fallbackLegalPages: LegalPage[] = [
  {
    slug: "terms-of-use",
    title: "Terms of Use",
    eyebrow: "IntelliSOFT / Legal",
    intro:
      "Clear expectations for using IntelliSOFT's public website and the information it contains. Read alongside the Privacy Policy.",
    seo: {
      metaTitle: "Terms of Use | IntelliSOFT Consulting",
      metaDescription: "Draft terms for using the IntelliSOFT Consulting public website and the information it contains.",
    },
    questionsLabel: "Questions?",
    questionsEmail: "info@intellisoftkenya.com",
    sections: [
      {
        title: "Acceptance and scope",
        body: "These draft terms concern use of IntelliSOFT's public website. The published terms should explain the conditions on which you may browse the site and use its content. If you do not agree to those conditions, do not use the site. Project delivery, paid services and client systems are governed by their own agreements, not by these website terms.",
      },
      {
        title: "Information, not clinical advice",
        body: "Website content describes IntelliSOFT's work, capabilities and areas of interest. It is general information, not medical advice, a diagnosis or a treatment recommendation. It does not replace professional clinical judgement. Seek advice from a qualified healthcare professional for a medical concern. Information on the site should not be relied on as a commitment about a particular project or service.",
      },
      {
        title: "Acceptable use",
        body: "Use the website lawfully and with respect for other people. Do not attempt unauthorised access, interfere with its operation, introduce malware, impersonate another person or submit unlawful, abusive or misleading material. Do not use the site to infringe privacy or intellectual-property rights. Security research or testing requires prior agreement; the public site is not an invitation to test client health systems.",
      },
      {
        title: "Website content and open source",
        body: "Unless otherwise stated, website text, design and brand materials belong to IntelliSOFT or their respective rights holders. Any reuse must respect applicable law and permissions. Open-source software is different: a repository or product is governed by its own published licence, including its permissions, conditions and disclaimers. Mentioning an open-source project on this website does not change that licence or grant rights to another organisation's trademarks.",
      },
      {
        title: "Messages, CVs and RFPs",
        body: "Only submit information you are entitled to share. Keep it relevant and accurate, and do not include patient data or confidential third-party material. A website message or RFP does not create a contract, a duty to bid or an employment relationship. Do not assume that sending information creates a confidentiality agreement. Where a project needs confidential material, agree an appropriate route and terms before sharing it. Personal information is addressed in the Privacy Policy.",
      },
      {
        title: "External links",
        body: "The website may refer to other organisations, communities and resources. Their sites and services are controlled by their own operators and may have different terms, licences and privacy practices. A link or reference does not by itself constitute an endorsement or a guarantee of that content. Review the relevant terms before using an external service.",
      },
      {
        title: "Availability and accuracy",
        body: "We aim to keep website information useful, but content may change and may contain errors or omissions. Availability may be interrupted for maintenance, technical problems or other reasons. To the extent permitted by law, the website is provided without a guarantee of uninterrupted access, complete accuracy or fitness for a particular purpose. Confirm important information directly before making a decision.",
      },
      {
        title: "Responsibility and liability",
        body: "Any exclusions or limits of liability must be interpreted subject to applicable law. These terms must not exclude responsibility that cannot lawfully be excluded, or remove mandatory rights available to you. The final legal wording should reflect the public website's scope and the parties involved. No arbitrary monetary liability cap is proposed in this draft.",
      },
      {
        title: "Changes to the site and terms",
        body: "The website and its content may be updated. When the terms are revised, the published version should show an accurate revision date and explain significant changes appropriately. Review the current version when using the site. No publication or effective date has been assigned to this draft.",
      },
      {
        title: "Governing law and jurisdiction",
        body: "Kenyan law and the jurisdiction of the Kenyan courts are proposed for these public website terms, subject to legal approval. This proposal should not override any mandatory protections or jurisdiction rights that apply to a visitor under applicable law.",
      },
      {
        title: "Contact us",
        body: "For questions about the website or these terms, email info@intellisoftkenya.com. You may also contact us by phone on +254 711 466 263 / +254 113 891 261, or write to One Padmore Place, George Padmore Road, Kilimani, Nairobi. Privacy questions and rights requests should use the route described in the Privacy Policy.",
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    eyebrow: "IntelliSOFT / Legal",
    intro:
      "A guide to personal information shared through our website, enquiries and submissions. Read alongside the Terms of Use.",
    seo: {
      metaTitle: "Privacy Policy | IntelliSOFT Consulting",
      metaDescription:
        "Draft privacy policy: how IntelliSOFT Consulting would handle personal information shared through its website, enquiries, CVs and RFPs.",
    },
    questionsLabel: "Questions?",
    questionsEmail: "info@intellisoftkenya.com",
    sections: [
      {
        title: "Who this policy applies to",
        body: "This draft describes how IntelliSOFT would handle personal information from visitors to its public website and people who contact us, send a CV or register career interest, or submit a request for proposals (RFP). It does not describe the processing of patient data within health systems delivered for clients; that work needs its own agreements and notices.",
      },
      {
        title: "Information we collect",
        body: "Depending on what you choose to submit, information may include your name, email, phone number, organisation, role, country, professional interests, CV and message. An RFP may contain contact details and project information. Technical information such as IP address, browser details and access logs may also be processed when you use the site.",
      },
      {
        title: "Why we use it and our legal bases",
        body: "Information may be used to answer enquiries, discuss a potential project, review career interest, assess an RFP, protect the website and meet legal obligations. Where applicable, the basis may be steps requested before entering a contract, a legal obligation, a legitimate interest that does not override your rights, or consent. Consent must be specific and may be withdrawn without affecting earlier lawful processing.",
      },
      {
        title: "Please do not send sensitive health data",
        body: "The public website and general email are not intended for patient records, identifiable health information or other sensitive personal data. Please do not include these in contact messages, CVs or RFPs. If a project requires sensitive information, first contact us to agree an appropriate, secure route and the necessary legal and contractual safeguards.",
      },
      {
        title: "Sharing and service providers",
        body: "Information should be available only to people who need it for the stated purpose. Service providers supporting the website, communications or submission handling may process information under appropriate instructions and contractual protections. Information may also need to be disclosed where the law requires it. Any other sharing must have a lawful basis and be explained.",
      },
      {
        title: "International transfers",
        body: "If personal information is accessed or transferred outside Kenya or, where relevant, outside the European Economic Area, the transfer must meet applicable legal requirements. Depending on the circumstances, safeguards may include approved contractual protections or another legally recognised transfer mechanism. People should be told about the relevant safeguards and how to request further information.",
      },
      {
        title: "How long we keep information",
        body: "Keep personal information only as long as needed for the purpose for which it was collected, including necessary follow-up, legal duties and the establishment or defence of legal claims. When it is no longer needed, delete it securely or anonymise it appropriately. Career-interest information and unsuccessful submissions need a documented review and deletion process.",
      },
      {
        title: "Keeping information secure",
        body: "Appropriate technical and organisational measures should protect personal information against unauthorised access, loss, alteration and disclosure. Measures should reflect the type of information and the risks involved. No website, email channel or storage system can be guaranteed completely secure. Please contact us if you believe information sent to us has been compromised.",
      },
      {
        title: "Your rights",
        body: "Subject to applicable law, you may request access to your information, correction of inaccurate information, deletion, restriction of processing or a copy in a portable format. You may also object to certain processing and withdraw consent where it is the basis used. Rights under the GDPR and Kenya's Data Protection Act apply according to the circumstances and may have lawful limits. We may need to verify your identity before acting on a request.",
      },
      {
        title: "Cookies and analytics",
        body: "The site's actual cookie and analytics configuration must be confirmed before publication. Necessary technologies may support basic website operation. Optional analytics or other non-essential technologies should be explained clearly and, where required, used only after a valid choice or consent. Visitors should be able to change their preferences.",
      },
      {
        title: "Contact and complaints",
        body: "For privacy questions or rights requests, contact info@intellisoftkenya.com. This is IntelliSOFT's general contact, not a designated DPO address. You can also write to One Padmore Place, George Padmore Road, Kilimani, Nairobi. Where applicable, you may complain to Kenya's Office of the Data Protection Commissioner or the relevant European data protection supervisory authority. You do not have to contact us first to exercise a lawful complaint right.",
      },
      {
        title: "Changes to this policy",
        body: "When this policy changes, the published version should explain the update and show an accurate revision date. Material changes should be communicated in an appropriate way. Review the policy periodically to understand how information is handled. This version remains a draft until legal review and operational confirmation are complete.",
      },
    ],
  },
];
