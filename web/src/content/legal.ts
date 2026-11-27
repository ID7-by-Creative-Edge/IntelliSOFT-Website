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
      "How IntelliSOFT collects, uses and protects personal data about visitors, contacts, clients, job applicants and suppliers. Governed by Kenya's Data Protection Act, 2019. Last updated 16 November 2026.",
    seo: {
      metaTitle: "Privacy Policy | IntelliSOFT Consulting",
      metaDescription:
        "How IntelliSOFT Consulting handles personal data under Kenya's Data Protection Act, 2019: what we collect, why, who we share it with and your rights.",
    },
    questionsLabel: "Questions?",
    questionsEmail: "info@intellisoftkenya.com",
    sections: [
      {
        title: "About this policy",
        body: `IntelliSOFT Consulting Limited ("IntelliSOFT") provides technology and consulting services in the health sector. We respect your privacy and are committed to protecting your personal data in line with Article 31 of the Constitution of Kenya, 2010, the Data Protection Act, 2019 (the "Act"), and its regulations.

This policy explains who we are, what personal data we collect, why we collect it, who we share it with, how long we keep it and what rights you have. It applies to personal data we collect through our website www.intellisoftkenya.com and through our dealings with:

* visitors to our website;
* people who contact us or subscribe to our updates;
* prospective and existing clients, partners and consortium members, including people named in requests for proposals (RFPs) and bids;
* job applicants and people who register career interest;
* suppliers, consultants, contractors and subcontractors, and their representatives;
* visitors to our offices; and
* people who raise a concern or complaint with us.

What this policy does not cover:

**(a)** Our own employees and former staff, who are covered by a separate Data Privacy Policy.

**(b)** Personal data, including patient or health data, that we handle on behalf of our clients when we build, host or support their systems or run their projects. In that work the client usually decides why and how the data is used, we act as its processor under a written agreement, and the client's own privacy notice applies. If you think your data is in a client system, please contact that client first.

**(c)** Third-party websites and services we link to (see section 14).`,
      },
      {
        title: "Who is responsible for your personal data",
        body: `For the activities in section 1, IntelliSOFT Consulting Limited is the data controller. Data Protection Officer: info@intellisoftkenya.com

Where we act as a processor for a client, or share responsibility with a partner as a joint controller, we will say so in the relevant agreement or notice.`,
      },
      {
        title: "Key terms",
        body: `* **Personal data** means any information relating to an identified or identifiable person, such as a name, email address, phone number, ID number, location data or online identifier.
* **Sensitive personal data** means data revealing a person's race, health status, ethnic social origin, conscience, belief, genetic data, biometric data, property details, marital status, family details (including names of children, parents, spouse or spouses), sex or sexual orientation.
* **Processing** means anything we do with personal data, including collecting, storing, using, sharing and deleting it.`,
      },
      {
        title: "The principles we follow",
        body: `We process personal data in line with the principles in the Act. We will:

* process it lawfully, fairly and transparently;
* collect it for specified, explicit and legitimate purposes and not use it in ways that are incompatible with them;
* collect only what is adequate, relevant and limited to what we need;
* keep it accurate and up to date, and correct or delete inaccurate data without delay;
* keep it only as long as necessary for the purpose;
* protect it with appropriate security; and
* not transfer it outside Kenya unless there are adequate safeguards or another lawful basis.`,
      },
      {
        title: "What we collect, why, and on what legal basis",
        body: `Below, for each group of people, we set out what we collect, why we use it, our legal basis and how long we keep it. Under the Act we may process personal data where: you have consented; it is necessary for a contract with you or to take steps at your request before a contract; it is necessary to comply with a legal obligation; it is necessary to protect someone's vital interests; or it is necessary for our legitimate interests (or those of a third party), unless these are outweighed by your rights and freedoms.

Providing personal data to us is voluntary. If you choose not to give us information we need, we may not be able to respond to you, consider your application or work with you.

### 5.1 Website visitors

**What we collect:** technical data such as IP address, browser type and version, device type, operating system, pages visited, time and date of visits, referring site and approximate location derived from the IP address; and data collected through cookies and similar technologies (see section 13).

**Why:** to run, secure and troubleshoot the website, prevent misuse and understand how the site is used so we can improve it.

**Legal basis:** our legitimate interest in operating and securing our website; your consent for any non-essential cookies or analytics.

**Kept for:** server and security logs for up to 3 months; backups of our website server for up to 30 days; analytics data for up to 14 months.

### 5.2 People who contact us

**What we collect:** your name, email address, phone number, organisation, the content of your message, and any attachments or other details you choose to send.

**Why:** to respond to your enquiry, discuss possible work with you and keep a record of our communications.

**Legal basis:** our legitimate interest in responding to enquiries and, where you ask about our services, steps taken at your request before entering a contract.

**Kept for:** about 24 months after our last contact, unless the enquiry leads to a business relationship (see 5.4).

### 5.3 Newsletters, events and updates

**What we collect:** your name, email address, organisation, role and your communication preferences, and attendance details if you register for an event or webinar.

**Why:** to send you updates, invitations and publications you have asked for.

**Legal basis:** your consent. We do not use your personal data for direct marketing unless you have consented or the law otherwise allows it, and you can opt out at any time using the link in our messages or by contacting us.

**Kept for:** until you unsubscribe or withdraw consent, after which we keep only a minimal record so that we do not contact you again.

### 5.4 Clients, partners, consortium members and RFPs

**What we collect:** business contact details (name, job title, employer, work email and phone number); information in RFPs, tenders, proposals, bids, consortium and teaming documents, including CVs and credentials of proposed team members; contract, invoicing and payment details; records of meetings and correspondence; and, for individuals and sole proprietors, identification and tax registration details needed for due diligence and contracting.

**Why:** to assess and respond to RFPs, prepare and submit bids, form partnerships, negotiate and perform contracts, manage the relationship, meet financial and legal obligations, and carry out due diligence, conflict-of-interest, anti-bribery, anti-fraud and sanctions checks.

**Legal basis:** steps at your request before a contract and performance of a contract; compliance with legal obligations; our legitimate interests in managing our business and protecting it against fraud and corruption. Where a bid includes the CV or details of a named individual, we rely on that person's agreement to be included, and we ask the person submitting the information to make sure they have it.

**Kept for:** while the relationship or bid is active and then for 7 years after it ends to meet tax, accounting and legal-claims requirements. Unsuccessful bid materials are kept for 2 years unless needed for a continuing relationship.

Sending us information through the website or by email does not create a confidentiality agreement. Please do not send confidential or sensitive material until we have agreed a secure route and the necessary terms with you.

### 5.5 Job applicants and recruitment

**What we collect:** your name, contact details, location, CV and cover letter, education and professional qualifications, work history, skills, professional memberships, interview notes and assessment or test results, salary expectations, referee details and references, and anything else you choose to include in your application. If we make you an offer, we may also collect identity documents and numbers (such as national ID or passport, KRA PIN), certificates and testimonials, bank details and other information we need to complete pre-employment checks and onboard you. Where relevant to the role, and with your agreement, we may carry out academic, professional and reference checks and, for certain roles, a certificate of good conduct.

**Where it comes from:** mostly from you. We may also receive information from referees you name, recruitment agencies or job platforms, professional networking sites and verification bodies. If we collect your data from a source other than you, we will tell you within 14 days.

**Why:** to assess your suitability for a role, communicate with you, carry out checks you have been told about, make hiring decisions, meet employment and equal-opportunity obligations, and, if you are hired, set up your employment record. If you ask us to keep your details for future vacancies, we use them only to contact you about suitable roles.

**Legal basis:** steps at your request before entering a contract of employment or engagement; compliance with legal obligations; our legitimate interests in recruiting suitable people and defending legal claims; and your consent where we keep your details for future vacancies or run optional checks.

**Sensitive data in applications.** Please do not include health information, religion, ethnic origin, marital or family details, or similar sensitive information in your CV or application unless a role specifically requires it. If we need such information we will ask for it separately, explain why, and process it only with your explicit consent or where the law permits.

**Decisions.** Hiring decisions are made by people. We do not use solely automated decision-making that has a legal or similarly significant effect on applicants.

**Kept for:** unsuccessful applications for 12 months after the recruitment decision, so that we can respond to queries and defend any claim; longer, up to 24 months, only if you agree to be kept on our talent pool. If you are hired, your application data becomes part of your staff record and is handled under our Data Privacy Policy.

### 5.6 Suppliers, consultants, contractors and service providers

**What we collect:** the names and business contact details of supplier staff and representatives; for individual consultants, contractors and sole traders, also CVs, qualifications, identification and tax details, bank or mobile money payment details, invoices, timesheets, contracts, references, performance records and declarations of conflict of interest; and due diligence and screening results.

**Why:** to select and onboard suppliers, enter into and perform contracts, pay invoices, manage performance, comply with tax, procurement, anti-corruption, anti-money-laundering and sanctions rules, and protect our legitimate business interests.

**Legal basis:** performance of a contract and steps before a contract; compliance with legal obligations; our legitimate interests in managing our supply chain and preventing fraud and corruption.

**Kept for:** the duration of the contract and then 7 years to meet tax, accounting and legal requirements. Unsuccessful supplier submissions are kept for 2 years.

### 5.8 Concerns, complaints and reports

**What we collect:** your contact details and the information you give us about your concern, together with notes from any review or investigation.

**Why:** to receive, investigate and resolve concerns, including reports under our Whistleblower, Anti-Bribery and Anti-Fraud policies, and to meet our legal duties.

**Legal basis:** compliance with legal obligations and our legitimate interests in handling complaints and preventing wrongdoing.

**Kept for:** as long as needed to handle the matter and then 7 years, or longer if legal proceedings are involved.

### 5.9 Other uses

We may also use personal data to establish, exercise or defend legal claims, to comply with court orders and requests from regulators and law enforcement, to keep our systems and information secure and, where necessary, in connection with a restructuring, merger or sale of our business, in which case the receiving party will be bound to protect your data. We will not use your personal data for a new purpose that is incompatible with the original purpose unless the law allows it or we first obtain your consent.`,
      },
      {
        title: "Sensitive personal data and children",
        body: `**Sensitive personal data.** Our website, general email addresses and application channels are not intended for identifiable health information or other sensitive personal data. Please do not send them. If sensitive data reaches us by mistake, we will take reasonable steps to delete it securely or return it to you. We process sensitive personal data only where the Act allows it, for example with your explicit consent or where it is necessary for a legal obligation or claim.

**Children.** Our website and services are intended for professionals and organisations and are not directed at children.`,
      },
      {
        title: "Who we share personal data with",
        body: `We limit access to personal data to people who need it for the purpose it was collected. We may share personal data with:

* **Service providers** (our processors) who support our website, hosting, email and communications, cloud storage, IT and security, recruitment and applicant management, accounting, payments, document signing and event management. They may act only on our written instructions and must protect the data under a contract. These include Linode (Akamai), which hosts our website; Google, which provides website analytics; and CrowdSec, which provides security monitoring.
* **Clients, partners and consortium members**, where necessary to prepare or deliver a bid or project (for example, sharing a team member's CV with a prospective client). We share only what is needed and, for individuals, we do so on the basis described in section 5.
* **Banking institutions**, to facilitate disbursements and payments to external vendors, contractors, and service providers.
* **Affiliates and partner entities**, where necessary for collaborative business operations or project delivery.
* **Tax and statutory authorities**, including the Kenya Revenue Authority (KRA), to fulfil legal duties regarding withholding tax and VAT compliance.
* **Professional advisers**, including legal counsel, auditors, financial accountants, and insurance providers.
* **Referees and verification bodies**, only as part of recruitment checks you have been told about.
* **Regulators, courts, and law-enforcement authorities**, where the law requires or permits it.

We do not sell personal data, and we do not share it with third parties for their own marketing purposes. We will tell you if we plan to share your data in a way that is not described in this policy.`,
      },
      {
        title: "Transfers outside Kenya",
        body: `Our website is hosted on Linode (Akamai) infrastructure in the United States and is administered and secured by IntelliSOFT Consulting Limited. We use Google Analytics, provided by Google, which may process data in the United States and other countries. Our security tooling (CrowdSec) shares the IP addresses of suspected attackers with its provider in France to help block malicious traffic. We transfer personal data out of Kenya only where the Act allows it: where the destination has adequate data protection safeguards, where we have put in place appropriate safeguards such as binding contractual terms, or, where appropriate, with your consent.`,
      },
      {
        title: "How long we keep personal data",
        body: `We keep personal data only for as long as necessary for the purposes in section 5, including to meet legal, tax, accounting and reporting requirements and to establish, exercise or defend legal claims. The periods shown in section 5 are the maximum we normally keep data; some data is deleted sooner. When we no longer need personal data, we delete or anonymise it securely. Deleted data may remain in our backups for up to 30 days before it is overwritten. If you ask us to delete data earlier, see section 11.`,
      },
      {
        title: "How we protect personal data",
        body: `We use appropriate technical and organisational measures to protect personal data against unauthorised access, loss, alteration, disclosure and destruction. We manage website security internally, apply security patches and maintain live monitoring to detect and respond to security events. These include encryption in transit, access controls limited to authorised personnel, secure storage, staff confidentiality obligations and training, written agreements with service providers, and data protection impact assessments for higher-risk processing. The measures we apply reflect the nature of the data and the risks involved.

No website, email channel or storage system can be guaranteed to be completely secure. Please contact us promptly if you believe information you sent us has been compromised.

If a personal data breach is likely to put your rights and freedoms at risk, we will notify the ODPC within 72 hours of becoming aware of it, and we will inform affected individuals as soon as reasonably practicable, unless the law provides otherwise.`,
      },
      {
        title: "Your rights",
        body: `Under the Act you have the right to:

* be informed of how we use your personal data;
* access your personal data and obtain a copy;
* object to the processing of all or part of your personal data;
* correct inaccurate or incomplete data;
* have your data deleted if it is no longer needed, was obtained unlawfully, or you have withdrawn consent or objected and there is no overriding reason to keep it;
* restrict processing in certain cases, for example while we verify accuracy;
* data portability, meaning to receive your data in a structured, commonly used format or have it sent to another controller where this is technically feasible;
* withdraw consent at any time, without affecting processing done before you withdrew it; and
* not be subject to a decision based solely on automated processing that significantly affects you, in the cases the Act provides.

**How to exercise your rights.** Contact us using the details in section 15. We may need to confirm your identity and, for some requests, ask for supporting information. We will not charge a fee for an access request or for exercising your other rights, unless a request is manifestly unfounded or excessive, and we will tell you if so. We will respond within the periods set by the Data Protection (General) Regulations, 2021: 7 days for access requests; 14 days for requests to correct, delete, restrict or object; and 30 days for portability requests. If we cannot fully comply, we will explain why.`,
      },
      {
        title: "Automated decisions and profiling",
        body: `We do not make decisions about you based solely on automated processing, including profiling, that have legal or similarly significant effects on you.`,
      },
      {
        title: "Cookies and similar technologies",
        body: `Our website uses cookies and similar technologies, which are small files placed on your device. We group them as follows:

* **Strictly necessary:** needed for the site to work and be secure. These do not require consent.
* **Analytics and performance:** help us understand how visitors use the site. We use these only after you consent through our cookie banner. We use Google Analytics for this.
* **Functional and third-party:** for example embedded maps, video or social media content.

You can accept or reject non-essential cookies and change your choice at any time through the Cookie settings link at the bottom of every page, and you can block or delete cookies in your browser settings. Some parts of the site may not work properly without necessary cookies or JavaScript. We use JavaScript to improve how the site works; we do not use it to install software on your device or to collect information beyond what this policy describes.`,
      },
      {
        title: "Links to other websites and services",
        body: `Our website may link to, or embed content from, other organisations and services, such as maps, social media, video or professional networks. These are controlled by third parties whose privacy practices we do not control. Their own terms and privacy policies apply when you use them, and we encourage you to read them. This policy does not apply to information you submit through a third-party service.`,
      },
      {
        title: "Contact us and complaints",
        body: `For questions about this policy or to exercise your rights, contact our Data Protection Officer: info@intellisoftkenya.com

If you are not satisfied with how we have handled your personal data, you have the right to complain to the Office of the Data Protection Commissioner of Kenya. We invite you to contact us first so that we may attempt to address and resolve your concerns directly.`,
      },
      {
        title: "Changes to this policy",
        body: `We may update this policy from time to time to reflect changes in our practices, technology or the law. We will publish the updated version on this page with a new "last updated" date. Please check this page periodically.`,
      },
    ],
  },
];
