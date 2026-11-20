import type { Article } from "@/types/content";

/**
 * The news, articles and event recaps from the previous website (intellisoftkenya.com), with their pictures
 * (public/images/news). Generated once from that site; edit the text here or, once published, in Strapi ("Article").
 */
export const siteArticles: Article[] = [
  {
    "slug": "afya-nyumbani-echis3-open-health-stack",
    "title": "Afya Nyumbani: Reimagining frontline healthcare with eCHIS3 and Open Health Stack",
    "category": "Article",
    "topic": "Community health",
    "country": "Kenya",
    "date": "2026-11-11",
    "readMinutes": 5,
    "featuredRank": 1,
    "excerpt": "eCHIS3 is not another app for community health promoters. It is one care engine, built on open standards, that works offline and links to Kenya's national health systems.",
    "image": {
      "url": "/images/news/echis3-afya-nyumbani.webp",
      "alternativeText": "Add New Household screens from the eCHIS3 community health app"
    },
    "body": [
      {
        "type": "text",
        "text": "In Kenya, the first person a mother often meets in her health journey is usually a Community Health Promoter walking to her door."
      },
      {
        "type": "text",
        "text": "Kenya calls this model of care Afya Nyumbani, health at home. It is built on the idea that primary healthcare starts at the household. Community Health Promoters (CHPs) serve as the first (official) point of contact within the country’s healthcare system and are considered the backbone and an essential pillar of primary healthcare. For many families across the country, a CHP is the first person to make the house visit, track a pregnancy, offer nutrition and breastfeeding advice, screen for health risks, among other things. Essentially, they connect people to the formal health system. However, it is also a job done, often, in areas with low network coverage. They bear the responsibility of remembering each household’s health history off their memory alone or using paper-based forms and records."
      },
      {
        "type": "text",
        "text": "eCHIS V3.0 (eCHIS3) is Kenya’s next step in fixing that but not by adding another app to the pile."
      },
      {
        "type": "heading",
        "text": "The problem with more apps"
      },
      {
        "type": "text",
        "text": "As far as digital health goes, there exists an app for just about everything. Digital health in community settings has a pattern where every new health priority gets its own tool. Maternal health apps, immunisation trackers, disease surveillance tools that all exist to solve unique health challenges. Each one solves its own problem well, but a new challenge is introduced when none of them talk to each other. A CHP ends up having several logins, data entry flows and several disconnected pictures of the same household."
      },
      {
        "type": "text",
        "text": "eCHIS3 takes a different approach where rather than building another standalone application to be added to the CHP’s arsenal, it is designed as a single unified care engine. It becomes one platform where different health programmes run as configurable content within the same system instead of as separate apps that compete for a CHP’s attention. eCHIS3 is built natively on HL7 FHIR, the global data standard for health data exchange. It is also a working piece of what Kenya calls its Digital Health Superhighway, which is infrastructure designed to connect."
      },
      {
        "type": "heading",
        "text": "The building blocks"
      },
      {
        "type": "text",
        "text": "eCHIS3 is built using Open Health Stack (OHS), a suite of open-source, standards-based tools originally introduced by Google Health, now stewarded by the Linux Foundation as part of a growing global effort to make health app development faster and more interoperable. IntelliSOFT has used the same toolkit to develop other systems in Kenya, experiencing the perks of building with OHS. Some of them include reduced development time by months, offline data capture, secure local storage and standards-compliant sync. This ensures that teams can start from a proven foundation and focus their time on other development work such as clinical logic that aligns with Kenya’s health priorities. Android FHIR SDK anchors that foundation, and keeps a CHP’s data secure on their device and usable without a connection, syncing once one becomes available. The CHP can in turn focus on carrying out their work anywhere."
      },
      {
        "type": "text",
        "text": "eCHIS3 is also built around the WHO SMART Guidelines framework, specifically the Digital Adaptation Kits (DAKs) that translate international and national clinical protocols into structured, machine-readable formats. In practice, this translates to the guidance the CHP sees on their screen being built directly from the same clinical standards used to train health workers as opposed to a generic checklist. This is embedded in the eCHIS3 care engine so that scheduling, risk screening and decision support can happen in real time and at the point of contact. A mother visited by a CHP in a remote village is meant to receive the same standard of care as a patient at a major urban facility."
      },
      {
        "type": "text",
        "text": "To meet the CHPs where they are at, eCHIS3 is built offline-first. Client registration, assessment and care protocol run fully offline and write securely to the CHP’s device first, then reconciling with the national FHIR server the moment a connection is available, thus ensuring care isn’t paused or delayed."
      },
      {
        "type": "heading",
        "text": "The bigger vision behind eCHIS3"
      },
      {
        "type": "text",
        "text": "The platform is designed to link directly into Kenya’s national health infrastructure through the Kenya Health Interoperability Services Layer (KHISL), connecting community-level care to facility records, national registries and shared health records so that a person’s health journey doesn’t start over every time they move between a CHP visit and a hospital or hospital bed. There is a distinct, deliberate separation between live operational data and analytics. The information that CHPs and clinicians rely on day-to-day stays secure and up-to-date while a read-only data warehouse powers the dashboards counties and national decision-makers use to understand what’s happening across the system without those two layers mixing up."
      },
      {
        "type": "text",
        "text": "eCHIS3 is part of a broader coalition effort, Community Health Units for Universal Health Coverage (CHU4UHC), a partnership of over 26 organisations working alongside Kenya’s Ministry of Health to strengthen community health systems nationally. Digitisation is one piece of a much larger strategy (one of six strategic pillars) that includes CHP training, supervision, supply chains and financing. Systems like eCHIS3 only work effectively if those using them are well-supported, trained and paid, and if the government owns, supports and sustains the platform and programme even long after the project ends. The ambition behind eCHIS3 is the foundation that Kenya’s health system can carry forward; a foundation built on open standards so that the future of the community’s health data is not beholden to vendors or grant cycles."
      },
      {
        "type": "text",
        "text": "IntelliSOFT Consulting Limited is a Health IT systems provider based in Kenya and an active contributor to the global Open Health Stack community."
      }
    ],
    "dateLabel": "11 November 2026"
  },
  {
    "slug": "grand-challenges-ai-grant",
    "title": "IntelliSOFT receives Grand Challenges grant to revolutionise AI-powered health informatics",
    "category": "News",
    "topic": "AI in health",
    "country": "Kenya",
    "date": "2023-08-22",
    "readMinutes": 3,
    "excerpt": "IntelliSOFT is one of nearly 50 Grand Challenges winners, chosen from more than 1,300 proposals, to use AI to empower Kenyan youth on non-communicable diseases.",
    "image": {
      "url": "/images/news/grand-challenges-ai-grant.webp",
      "alternativeText": "IntelliSOFT receives Grand Challenges grant to revolutionise AI-powered health informatics"
    },
    "body": [
      {
        "type": "text",
        "text": "In an era driven by artificial intelligence (AI), the potential for transformative change is boundless. AI holds immense potential to address some of the world’s most complex challenges when harnessed equitably and responsibly. We are excited to announce that IntelliSOFT is one of nearly 50 Grand Challenges grant winners announced by the Bill & Melinda Gates Foundation to support low- and middle-income countries (LMICs) in harnessing AI’s power for good. The initiative is designed to foster innovation in tackling pressing global health and development challenges, and it strives to bridge the gap in accessing vital health information by using AI technology."
      },
      {
        "type": "heading",
        "text": "Empowering Kenyan youth for health and beyond"
      },
      {
        "type": "text",
        "text": "Dr. Nelly Nyaga, Health, Data Science, Research and Innovation Lead, will join a team of global health researchers in using Large Language Models (LLMs) to educate and empower Kenyan youth in health, particularly in preventing non-communicable diseases (NCDs) like cancer and diabetes. The project not only empowers youth but also contributes to building an evidence-based foundation for future AI applications that prioritise equitable access. Kenya, a dynamic country poised for innovation, offers fertile ground for launching such initiatives given its position as a leader in tech innovation."
      },
      {
        "type": "text",
        "text": "Supporting AI research in LMICs ensures AI technology that resonates with local contexts, including health, education and agriculture, and that uplifts the most vulnerable populations. Each of these grants is an opportunity to solve or mitigate a real challenge experienced by communities, researchers and governments in low- and middle-income countries."
      },
      {
        "type": "text",
        "text": "To receive funding, Grand Challenges winners submitted concepts outlining their bold idea in response to the Catalyzing Equitable Artificial Intelligence (AI) Use request for proposals. This project was selected from more than 1,300 proposals submitted from around the world. Through this grant, IntelliSOFT intends to drive equitable access to AI solutions that cater to the specific needs of LMICs, empowering communities and enhancing healthcare decision-making."
      },
      {
        "type": "heading",
        "text": "About Grand Challenges"
      },
      {
        "type": "text",
        "text": "Grand Challenges stem from the idea, more than a century old, that crowdsourcing a defined set of unsolved problems can spark innovation and accelerate progress. The Bill & Melinda Gates Foundation and its Grand Challenges funding partners use challenges, launched in 2003 as open requests for grant proposals, to focus attention and effort on solving pressing global health and development problems for those most in need. Together they have awarded over 3,600 grants, engaging a diverse pool of problem solvers in over 100 countries and fostering a global innovation ecosystem where it will have the most impact. To learn more, visit grandchallenges.org."
      }
    ],
    "dateLabel": "22 August 2023"
  },
  {
    "slug": "redefining-transfusion-medicine",
    "title": "Redefining transfusion medicine: the case for Patient Blood Management",
    "category": "Article",
    "topic": "Blood safety",
    "country": "Kenya",
    "date": "2026-06-15",
    "readMinutes": 3,
    "excerpt": "World Blood Donor Day 2026 is a chance to move from managing donor supply to managing each patient's own blood.",
    "image": {
      "url": "/images/news/redefining-transfusion-medicine.webp",
      "alternativeText": "Redefining transfusion medicine: the case for Patient Blood Management"
    },
    "body": [
      {
        "type": "text",
        "text": "As the global healthcare community observes World Blood Donor Day 2026, the spotlight is shifting from the supply chain of donor blood to how it is managed clinically. Leading institutions are now championing Patient Blood Management (PBM)."
      },
      {
        "type": "text",
        "text": "For the past four decades, global health initiatives spearheaded by the World Health Organization (WHO) have focused intensely on improving the safety of donor (allogeneic) blood components. The work has been significant and necessary but a crucial realization has emerged from that progress: focusing solely on product safety is not enough. The quality of clinical decision-making around transfusion matters just as much as the safety of the blood itself. This has sparked a paradigm shift away from default transfusions and toward what the medical community now calls optimal blood use. Today, modern medicine embraces a fundamental truth: Our own blood is still the best thing to have in our veins."
      },
      {
        "type": "heading",
        "text": "Patient Blood Management (PBM)"
      },
      {
        "type": "text",
        "text": "Historically, blood transfusions were often a default reflex based strictly on a patient’s hemoglobin numbers. The practice of modern medicine now emphasizes the judicious use of blood, reserving transfusion for only when clinically indicated. This has given rise to Patient Blood Management (PBM), a patient-centered, evidence-based approach that treats a patient’s own blood as a valuable, finite resource."
      },
      {
        "type": "text",
        "text": "Rather than waiting for a patient to deteriorate to the point where a transfusion becomes unavoidable, Patient Blood Management works upstream. PBM proactively diagnoses and treats the root causes of blood loss before a patient ever reaches a critical point by addressing (diagnosing and treating) anaemia and iron deficiency before surgery, controlling acute blood loss through advanced clinical techniques such as blood salvage, and managing coagulopathy with targeted therapies designed to stop bleeding at its source. The World Health Organization formally endorsed Patient Blood Management in 2010 through Resolution WHA63.12, calling on member states to promote its adoption as a standard of care."
      },
      {
        "type": "heading",
        "text": "Better Outcomes, Lower Costs"
      },
      {
        "type": "text",
        "text": "The implementation of PBM drastically reduces a healthcare system’s reliance on red blood cells, fresh frozen plasma, and platelets. The data shows that minimizing transfusion dependency saves resources and ultimately, lives; there are significant reductions in major morbidity and mortality when transfusion dependency is reduced. Patients recover faster, spend less time in hospital wards and intensive care units, and face a lower risk of transfusion-related adverse events including infection, immune reactions and fluid overload."
      },
      {
        "type": "text",
        "text": "For healthcare systems, PBM improves resource management, greatly reducing the demand for allogeneic blood components and easing national transfusion dependency, and dramatically lowers the direct and indirect costs associated with transfusion administration and prolonged hospital stays."
      },
      {
        "type": "heading",
        "text": "The Right to Optimal Care"
      },
      {
        "type": "text",
        "text": "The conversation around PBM goes beyond clinical protocol. It touches on fundamental human rights. Under Article 43 of the Constitution, every individual is guaranteed the right to the highest attainable standard of health. Patient Blood Management is a direct expression of that right. It directly allows patients to receive this highest attainable standard of health by replacing default practices with safer, advanced, and personalized clinical care."
      },
      {
        "type": "text",
        "text": "When patients and medical providers advocate for PBM and blood conservation techniques, they are not rejecting medical intervention. They are exercising their constitutional right to seek a highly sophisticated, scientifically supported alternative that aligns with global best practices and honors patient autonomy."
      },
      {
        "type": "text",
        "text": "Ultimately, Patient Blood Management saves lives, preserves vital healthcare resources, and helps patients heal better all while avoiding the potential complications of traditional blood transfusions. While the science supporting Patient Blood Management is undeniable, global adoption still lags behind, calling for more focused action to bridge the gap in global awareness."
      },
      {
        "type": "text",
        "text": "Through advanced interoperable health information systems and flagship platforms like eHospital, IntelliSOFT empowers clinical teams with longitudinal patient data and standardized laboratory workflows. This digital infrastructure moves healthcare away from fragmented, episodic treatments and ensures that clinicians have the high-quality, actionable data needed to safely conserve and manage a patient’s own blood. Such digital infrastructure is what makes Patient Blood Management scalable."
      }
    ],
    "author": "Abigael Gichana",
    "dateLabel": "15 June 2026"
  },
  {
    "slug": "world-hemophilia-day-2026",
    "title": "World Hemophilia Day 2026",
    "category": "Article",
    "topic": "Blood safety",
    "country": "Kenya",
    "date": "2026-04-17",
    "readMinutes": 8,
    "excerpt": "On World Hemophilia Day 2026, under the theme “Diagnosis: First step to care,” we are reminded that for many, life with Hemophilia begins not with treatment.",
    "image": {
      "url": "/images/news/world-hemophilia-day-2026.webp",
      "alternativeText": "World Hemophilia Day 2026"
    },
    "body": [
      {
        "type": "text",
        "text": "Theme: “Diagnosis: First step to care”"
      },
      {
        "type": "text",
        "text": "On World Hemophilia Day 2026, under the theme “Diagnosis: First step to care,” we are reminded that for many, life with Hemophilia begins not with treatment, but with years of uncertainty—unexplained bleeding, recurring pain, and countless hospital visits without answers. In under-resourced settings, this silence around diagnosis often drives families into cycles of frustration, financial strain, and even reliance on ineffective traditional remedies, deepening both emotional and economic burdens. Hemophilia, a condition where the blood lacks the ability to clot properly, can be managed with timely diagnosis through regular factor replacement therapy, proper nutrition, and injury prevention; yet without that crucial first step, much is lost—missed school days, limited opportunities, chronic joint damage, and preventable lifelong disability. Bridging the gap between symptoms and diagnosis is not just a medical necessity; it is the difference between a life defined by struggle and one sustained with dignity and care."
      },
      {
        "type": "heading",
        "text": "About World Hemophilia Day"
      },
      {
        "type": "text",
        "text": "World Hemophilia Day, led by the World Federation of Hemophilia, is observed every year on April 17 to raise awareness of hemophilia and other inherited bleeding disorders, and to advocate for improved access to care worldwide. Established in 1989, the day brings together patients, caregivers, clinicians, and policymakers in a shared call to improve diagnosis, treatment and quality of life for affected individuals."
      },
      {
        "type": "text",
        "text": "In 2026, the theme “Diagnosis: First step to care” highlights a critical global gap: millions of people living with bleeding disorders remain undiagnosed, with estimates suggesting that more than three-quarters of individuals with hemophilia worldwide have not been identified. Diagnosis is therefore framed as the most essential entry point into care. Without it, patients cannot access lifesaving treatments, appropriate management, or even basic awareness of their condition. Early and accurate diagnosis not only prevents avoidable complications and deaths but also opens the door to comprehensive care, including education and support systems."
      },
      {
        "type": "text",
        "text": "For 2026, the global community is calling for strengthened screening systems, improved laboratory capacity, and greater awareness among healthcare providers and the public to close the diagnosis gap. The emphasis is on ensuring that every person with a bleeding disorder, regardless of geography, gender, or socioeconomic status, is identified early and linked to care, advancing the broader vision of “treatment for all.”"
      },
      {
        "type": "heading",
        "text": "Digital Health and Data Enabling Diagnosis"
      },
      {
        "type": "text",
        "text": "Digital health is a powerful enabler of the kind of systematic, data-driven diagnosis envisioned by the World Federation of Hemophilia under the 2026 theme. Through digitizing health records, integrating laboratory systems and enabling real-time data sharing, digital platforms help shift diagnosis from being reactive and fragmented to proactive and coordinated."
      },
      {
        "type": "text",
        "text": "First, digital health systems improve the visibility of rare and chronic conditions like Hemophilia. Because hemophilia is often underreported and misdiagnosed, centralized electronic health records and national registries make it easier to identify patterns such as recurrent unexplained bleeding across populations. This data aggregation helps health systems identify cases that might otherwise go unnoticed, especially in underserved regions."
      },
      {
        "type": "text",
        "text": "Second, structured data collection plays a critical role in earlier detection and referral. When clinicians consistently capture standardized information (bleeding history, family history, and lab results) digital systems can flag high-risk patients for further investigation. Automated alerts and clinical decision-support tools can prompt timely referrals to specialists, reducing delays that often span years, as seen in many late diagnoses."
      },
      {
        "type": "text",
        "text": "Third, digital health connects the dots across a patient’s journey– primary care visits, laboratory testing, specialist consultations and ongoing treatment. Interoperable systems ensure that patient information flows seamlessly. This continuity of care is especially important for chronic conditions, where fragmented records can lead to missed diagnoses, duplicated tests, or suboptimal treatment. Telemedicine and mobile health tools further extend this connectivity, enabling patients in remote areas to access expertise without geographic barriers."
      },
      {
        "type": "image",
        "image": {
          "url": "/images/news/world-hemophilia-day-2026-1.webp",
          "alternativeText": ""
        }
      },
      {
        "type": "text",
        "text": "Currently, very few health facilities are adequately equipped to diagnose and manage hemophilia, and awareness of the condition remains low across many communities. There is an urgent need to both expand the number of specialized treatment centers and strengthen the capacity of existing facilities. At the same time, sustained public and healthcare worker awareness campaigns are essential to promote early recognition of symptoms. For instance, in Kenya, only a few facilities currently provide comprehensive diagnostic services and dedicated care for hemophilia patients, highlighting a significant access gap that must be addressed. Through the Kenya Haemophilia Association and its partners, key centers accessible to the average Kenyan include Kenyatta National Hospital (Nairobi), Moi Teaching and Referral Hospital (Eldoret), Coast General Teaching and Referral Hospital (Mombasa), and Murang’a County Referral Hospital."
      },
      {
        "type": "text",
        "text": "To move forward, a combined approach is needed: investment in digital health infrastructure, expansion of diagnostic and treatment centers, training of healthcare workers, and community-level education. These efforts combined can make diagnosis faster, care more accessible and management more effective, bringing the goal of equitable care closer to reality."
      },
      {
        "type": "heading",
        "text": "Bringing care closer"
      },
      {
        "type": "text",
        "text": "Hemophilia is a condition where time is often lost before the diagnosis is ever made. For many families, like mine, the journey is marked by years of unanswered questions, repeated hospital visits, and missed signs that, in hindsight, were pointing to a deeper underlying disorder. My brother lived with symptoms from birth, yet it took four decades to receive a diagnosis—time that should have been used to manage, treat, and improve his quality of life. His story is not unique; it reflects a broader systemic gap where diagnosis, especially for rare and chronic conditions, remains fragmented and delayed."
      },
      {
        "type": "text",
        "text": "Today, however, there is growing hope in the form of digital health. Work by IntelliSOFT Consulting demonstrates how digital health systems can transform diagnosis through structured, interoperable data. Centralized electronic medical records make it possible to track a patient’s history across multiple facilities, allowing clinicians to identify patterns such as recurrent bleeding episodes that might otherwise go unnoticed. Cross-border and interoperable data-sharing platforms further ensure that critical patient information follows the individual, supporting timely referrals and continuity of care. These tools shift healthcare from isolated encounters to a continuous, data-driven journey—one where early warning signs can be detected sooner and acted upon more effectively."
      },
      {
        "type": "text",
        "text": "For conditions like hemophilia, where early diagnosis can mean the difference between life and loss, digital health offers a powerful opportunity to “connect the dots.” It improves visibility of rare conditions, supports structured data collection, and strengthens clinical decision-making. Yet, gaps remain. Many health facilities are still not equipped to recognize or manage hemophilia, and access to diagnostic tools and specialized care is uneven. To truly change outcomes, digital innovation must be paired with investment in capacity, awareness, and equitable access to care. Only then can we ensure that no one else has to wait decades for a diagnosis that could—and should—have come much earlier."
      },
      {
        "type": "heading",
        "text": "IntelliSOFT’s work at a glance"
      },
      {
        "type": "text",
        "text": "Hemophilia is often missed due to a fragmented patient history. IntelliSOFT’s work, such as the development of Centralized Electronic Medical Records (EMR) Systems, ensures aggregation of patient data from across facilities into a single unified record. These systems improve patient management and data availability, which are critical for identifying patterns in chronic and rare diseases such as Hemophilia through longitudinal tracking of bleeding episodes, visibility across multiple facilities (ensuring continuity of care for hemophilic patients moving between facilities), and earlier recognition of abnormal bleeding patterns. This also prevents loss of clinical history, supports referral and escalation, and helps clinicians recognize recurring symptoms."
      },
      {
        "type": "text",
        "text": "IntelliSOFT’s flagship product, eHospital, integrates registration, consultation, lab orders, and prescriptions into one system. It also ensures end-to-end patient journey visibility using quality data. The system helps clinicians see repeated lab tests, bleeding history and treatment patterns. This system supports systematic, data-driven diagnosis instead of episodic care."
      },
      {
        "type": "text",
        "text": "Blood donor management systems are additionally crucial for ensuring the availability of safe blood for transfusion in situations where those affected require blood transfusions. In order to stop the spread of bloodborne diseases, access to safe blood is crucial. These systems involve screening potential donors for bloodborne infections and ensuring that donated blood is properly tested and processed before being used for transfusion. Blood donation programs must be accessible to all individuals, regardless of their gender, race, or socioeconomic status. For hemophilic patients, this access to safe blood is critical."
      },
      {
        "type": "text",
        "text": "IntelliSOFT designed, developed and implemented a blood donor management mHealth system with the goal of increasing Kenya’s blood donor pool and encouraging donor retention for subsequent repeat donations. The project aimed to support the government’s policy that every person in Kenya who requires blood has access to safe blood at any time. Later, IntelliSOFT also implemented and trained users of the Blood Safety Information System (BSIS), an electronic information management system developed by Jembi Health Systems as part of a larger Blood Safety Strengthening Programme (BSSP). The work aimed at improving the safety and availability of the blood and blood components available for use in resource-constrained settings in Africa and minimizing the risk to the health of patients receiving blood transfusions."
      },
      {
        "type": "heading",
        "text": "About the Blood Safety Strengthening Programme (BSSP)"
      },
      {
        "type": "text",
        "text": "Availability of safe blood for transfusion is a critical aspect of Hemophilia care. This is exactly what the Blood Safety Strengthening Programme aimed to ensure. This multi-country, multi-year programme supported international efforts to improve accessibility and safety of blood in resource-constrained countries by electronically capturing and managing data about blood donors and donations from the point of donation to point of transfusion."
      }
    ],
    "dateLabel": "17 April 2026"
  },
  {
    "slug": "designing-with-the-user",
    "title": "Designing with the user: empowering healthcare through digital solutions",
    "category": "Article",
    "topic": "Design",
    "country": "Global",
    "date": "2023-08-14",
    "readMinutes": 2,
    "excerpt": "What building AMR and hospital-infection surveillance tools with FIND taught us about starting from the user's pain points.",
    "image": {
      "url": "/images/news/designing-with-the-user.webp",
      "alternativeText": "Designing with the user: empowering healthcare through digital solutions"
    },
    "body": [
      {
        "type": "text",
        "text": "In an age where we are developing applications and systems to solve various problems, we sometimes miss out on one very important factor- addressing the end users’ pain point/s- and thus end up developing applications that nobody uses."
      },
      {
        "type": "text",
        "text": "As technology continues to revolutionize the healthcare industry, it is crucial to prioritize the needs and experiences of the users. We understand the significance of user-centered design and its role in creating effective digital health systems. User-centered design involves gaining a deep understanding of the target audience through conversations, observation, and co-creation. By engaging with users directly, developers can gather valuable insights into their preferences, behaviors, and challenges, which in turn informs the design decisions."
      },
      {
        "type": "text",
        "text": "Designing with the user at the core is more than just a phrase; it is a philosophy that drives innovation and enhances the overall user experience. By involving users in the design process, we can gain valuable insights into their characteristics, needs, and challenges. We empower users and develop digital tools that truly address their unique context, culture, behaviors, and expectations."
      },
      {
        "type": "heading",
        "text": "Achieving User-Centered Design: A Case Study"
      },
      {
        "type": "text",
        "text": "One notable project demonstrating our commitment to user-centered design is FIND Antimicrobial Stewardship (AMS) & Hospital Acquired Infection (HAI) Surveillance Systems. IntelliSOFT is working with FIND to develop digital tools for Antimicrobial Resistance (AMR) and Hospital Acquired Infections (HAI) surveillance, expected to improve the collection, availability and sharing of quality AMR and HAI data to improve public health response and inform national efforts in addressing AMR and HAI."
      },
      {
        "type": "text",
        "text": "In order to ensure we develop a system that addresses the end users’ pain points, we adopted the Digital Adaptation Kit (DAK) developed by the World Health Organization WHO, and assimilated it into our processes. The DAK allows the team to focus on the users of the system and their interactions with the system and each other. Furthermore, it helps breakdown every segment of the system contextualization that pours into the system design and technical approach, with its main target being assimilating the digital tool into the daily business processes of the facilities. This has allowed us to view the system functions and operations from the end user lenses, hence avoiding scenarios where the system functionality does not accommodate the facilities/user workflow. We have witnessed great success as we focus more on the user processes rather than being quick to deliver the solution with minimal understanding of the problem."
      }
    ],
    "author": "Mercy Wanjama",
    "dateLabel": "14 August 2023"
  },
  {
    "slug": "tanzania-health-informatics-association-launch",
    "title": "Digital Health Convergence and the launch of the Tanzania Health Informatics Association",
    "category": "Event",
    "topic": "Community",
    "country": "Tanzania",
    "date": "2023-08-14",
    "readMinutes": 2,
    "excerpt": "Our team joined Tanzania's Ministry of Health and partners in Dar es Salaam for the launch of TAHIA.",
    "image": {
      "url": "/images/news/tanzania-health-informatics-association-launch.webp",
      "alternativeText": "Digital Health Convergence and the launch of the Tanzania Health Informatics Association"
    },
    "body": [
      {
        "type": "text",
        "text": "The Tanzania Health Informatics Association (TAHIA) in collaboration with the Ministry of Health, President’s Office Regional Administration and Local Government, the Health Informatics in Africa (HELINA), and other partners came together to organize a Digital Health Convergence Workshop and TAHIA Launching Programme which took place on 31st July – 2nd August 2023 in Dar es Salaam. This event showcased the growing importance of health informatics and digital health systems in enhancing healthcare delivery, decision-making, and outcomes."
      },
      {
        "type": "heading",
        "text": "What is health Informatics?"
      },
      {
        "type": "text",
        "text": "Health Informatics is the intersection of healthcare, information technology, and data management. It leverages technologies to gather, analyze, store, and manage health-related data for improving healthcare delivery and outcomes. Health informatics plays a pivotal role in modern healthcare systems for several reasons. It allows for efficient management and organization of healthcare information, optimizes workflows and communication across different healthcare settings, facilitates evidence-based decision-making, and supports public health interventions. Ultimately, health informatics empowers healthcare providers to make data-driven decisions, enhances patient safety, and supports evidence-based practices in healthcare."
      },
      {
        "type": "text",
        "text": "The Health Informatics in Africa (HELINA) is the Pan African Health Informatics Association and the African regional body of the International Medical Informatics Association (IMIA). HELINA aims to promote education and research in health informatics, the implementation of ethical, modern, and evidence-based health informatics, and to enhance access to quality healthcare in Africa. Through the HELINA platform, healthcare professionals can engage in knowledge sharing, capacity building, and advocacy for the adoption of health informatics solutions throughout Africa."
      },
      {
        "type": "heading",
        "text": "Digitizing Health Data Systems and its Relation to Health Informatics"
      },
      {
        "type": "text",
        "text": "The digitization of health data systems is a fundamental aspect of health informatics. Digital health systems allow healthcare providers to capture, store, and manage patient data electronically. These systems enhance data accuracy, accessibility, and security while streamlining clinical workflows. In addition, digital health systems offer unique opportunities for using emerging technologies such as artificial intelligence, machine learning, and predictive analytics to support clinical decision-making, personalized care, and public health interventions. Digital health companies like IntelliSOFT play a critical role in advancing digital health systems’ adoption and optimization. Such systems enable accurate and efficient data capture, allow for effective management and analysis of health-related data, and support collaborative and coordinated care across healthcare providers."
      },
      {
        "type": "text",
        "text": "The Digital Health Convergence Workshop and TAHIA Launching Programme underscored the immense potential of health informatics and digital health systems in transforming healthcare delivery in Tanzania and beyond. Health informatics supports data-driven decision-making, promotes evidence-based practices, and enhances patient outcomes. Furthermore, the digitization of health data systems enables the adoption of emerging technologies that support clinical decision-making and public health interventions. Health informatics bodies such as HELINA offer critical platforms for promoting knowledge exchange, advocacy, and capacity building around health informatics. With the accelerating pace of technological innovation, health informatics and digital health systems promise to revolutionize healthcare delivery and outcomes in Africa and beyond."
      }
    ],
    "meta": "Event recap",
    "dateLabel": "14 August 2023"
  },
  {
    "slug": "workplace-communication-workshop",
    "title": "Building a stronger team through effective communication",
    "category": "Article",
    "topic": "Our people",
    "country": "Kenya",
    "date": "2023-06-26",
    "readMinutes": 4,
    "excerpt": "Effective communication is the backbone of any successful organization. Whether you’re a small startup or a multinational corporation.",
    "image": {
      "url": "/images/news/workplace-communication-workshop.webp",
      "alternativeText": "Building a stronger team through effective communication"
    },
    "body": [
      {
        "type": "text",
        "text": "Effective communication is the backbone of any successful organization. Whether you’re a small startup or a multinational corporation, clear and efficient communication is essential to achieving your goals. But when it comes to internal communication within an organization, there are unique challenges that require a different approach. From ensuring everyone is on the same page to fostering a culture of collaboration and transparency, internal communication plays a critical role in the success of any team. However, information exchange is only one aspect of communication; other aspects include attentive listening, empathy, emotional intelligence, and personal branding."
      },
      {
        "type": "text",
        "text": "In today’s world, where individuals from various backgrounds come together to work towards a common objective, effective communication is particularly crucial. It ensures individuals are able to express themselves clearly and understand others’ perspectives, leading to better collaboration and increased productivity. It is important that we continuously work on our communication skills and strive to improve them, as it is a crucial component of personal and professional success."
      },
      {
        "type": "text",
        "text": "At the beginning of this year, we held a communication workshop with the clear objective of enhancing communication skills among our team. The sessions, which ranged from internal communication to emotional intelligence and personal branding, were informative and interactive, providing us with useful tips on how to communicate effectively. As a company, we have experienced significant growth and change over the past few months. Our inaugural communication workshop provided the perfect opportunity for the team to bond and learn"
      },
      {
        "type": "heading",
        "text": "Internal Communication at the Workplace"
      },
      {
        "type": "image",
        "image": {
          "url": "/images/news/workplace-communication-workshop-1.webp",
          "alternativeText": ""
        }
      },
      {
        "type": "text",
        "text": "Internal communication at the workplace refers to the exchange of information, ideas, and feedback between members of an organization. It can take various forms, including face-to-face meetings, emails, memos, instant messaging, and intranet platforms. Effective internal communication is crucial for several reasons. Firstly, it ensures that everyone is working towards the same goals and objectives, promoting a sense of unity and collaboration within the team. It also helps to improve employee engagement and job satisfaction by providing a platform for feedback and ideas. Finally, it promotes transparency and accountability, which is essential for building trust and a positive workplace culture. To enhance internal communication at the workplace, organizations can implement strategies such as regular team meetings, open-door policies, and feedback mechanisms. Investing in technology such as collaboration tools and intranet platforms can also help to streamline communication and improve efficiency."
      },
      {
        "type": "text",
        "text": "During this session with Wakanyi Hoffman, we explored the various barriers to effective communication at our organization and how to best improve them. From the various exercises carried out within this session, we also learnt that empathy, respect and active listening all play a key role in effective communication and that choosing the right medium of communication is just as important as the information being relayed."
      },
      {
        "type": "heading",
        "text": "Emotional Intelligence as an Important Part of Communication"
      },
      {
        "type": "text",
        "text": "What is emotional intelligence and why is it an important part of communication? Emotional intelligence is the ability to recognize and manage our own emotions and those of others."
      },
      {
        "type": "text",
        "text": "It allows you to stay in control of your emotions and therefore communicate with others clearly, objectively and effectively."
      },
      {
        "type": "text",
        "text": "This session, facilitated by Steve Richards, a thought leader on personal branding and emotional intelligence, we got in touch with our emotions and learned about emotional intelligence: how to identify and express feelings within ourselves and others and respond to them accordingly."
      },
      {
        "type": "text",
        "text": "The session covered the different components of emotional intelligence and how to develop them. When communicating, it’s important to consider the emotional state of the listener and adjust our language and tone accordingly. Steve emphasized the importance of recognizing and managing emotions in oneself and others, as well as the importance of building healthy relationships in the workplace. By doing so, we can avoid misunderstandings and build stronger relationships based on empathy and understanding. So, next time you’re communicating with someone, remember to not only choose your words carefully but also consider the emotional impact they may have."
      },
      {
        "type": "heading",
        "text": "Personal Branding 101"
      },
      {
        "type": "text",
        "text": "Do you know why organizations invest so much in branding? Branding builds trust and credibility and for organizations, this means that their audience can pick them out in a crowd because they have that ‘special something’ — authenticity. The same is true for individuals. Building a personal brand makes you relatable and commands respect and confidence from your peers and audience."
      },
      {
        "type": "text",
        "text": "In this session, Steve Richards took the team through curating a personal brand that allows you to show up as your authentic self. We discussed how individuals can showcase their strengths and unique abilities to develop a personal brand that distinguishes them from others. Learning to cultivate a personal brand that speaks to your beliefs, experiences and helps you connect with your audience. By developing a strong personal brand, you can differentiate yourself from others in your field, establish yourself as an expert, and build a network of connections."
      },
      {
        "type": "subheading",
        "text": "Personal Branding isn’t something you switch on or off"
      },
      {
        "type": "text",
        "text": "To cultivate a personal brand, it’s important to start by defining your values, strengths, and unique experiences. From there, you can develop a clear and consistent message that resonates with your target audience. This can be done through various channels, including social media, networking events, and public speaking engagements."
      },
      {
        "type": "text",
        "text": "By taking the time to cultivate a strong personal brand, you can enhance your professional reputation and open up new opportunities for career growth and success."
      }
    ],
    "dateLabel": "26 June 2023"
  },
  {
    "slug": "transforming-healthcare-in-africa",
    "title": "IntelliSOFT: Transforming Healthcare in Africa through Digital Innovations",
    "category": "Article",
    "topic": "Digital health",
    "country": "Africa",
    "date": "2023-06-26",
    "readMinutes": 3,
    "excerpt": "IntelliSOFT is a Kenyan software development company with over 12 years’ experience designing, developing, and implementing health information systems in Africa.",
    "image": {
      "url": "/images/news/transforming-healthcare-in-africa.webp",
      "alternativeText": "IntelliSOFT: Transforming Healthcare in Africa through Digital Innovations"
    },
    "body": [
      {
        "type": "text",
        "text": "IntelliSOFT is a Kenyan software development company with over 12 years’ experience designing, developing, and implementing health information systems in Africa. As a smart technology development firm, we are committed to maintaining locally sustainable digital health solutions, particularly for Low to Middle Income Countries (LMICs). We are on a mission to improve and transform people’s lives, health, and well-being through the meaningful use of technology by developing world-class digital health innovations and through these solutions, healthcare providers in LMICs can improve the quality of patient care. Our experience spans a wide range of healthcare settings, including government facilities and community-based projects."
      },
      {
        "type": "heading",
        "text": "What do we do?"
      },
      {
        "type": "text",
        "text": "We are a leading provider of Health Information Systems (HIS) in Africa, with a focus on Low to Middle Income Countries (LMICs), with a proven track record of designing, developing, and implementing innovative digital health solutions that have improved patient care and healthcare service delivery."
      },
      {
        "type": "text",
        "text": "We collaborate with our clients to support the realization and optimization of their business performance and productivity. This is done through development, implementation and supporting meaningful use of information, communication and technology agnostic, web-optimized software particularly for low resourced environments."
      },
      {
        "type": "heading",
        "text": "Our Solutions"
      },
      {
        "type": "text",
        "text": "Our experience spans a wide range of healthcare settings, including government facilities and community-based projects. Our solutions include Electronic Medical Record (EMR) systems, Health Research Systems, and Health Management Information Systems (HMIS) designed to improve patient care by facilitating accurate and comprehensive health records. These systems have been deployed in various healthcare settings, enabling healthcare providers to collect, manage, and analyze health data for improved decision-making."
      },
      {
        "type": "text",
        "text": "Our team of experienced professionals is dedicated to ensuring that our digital health solutions are user-friendly, reliable, and effective and tailored to the unique needs of our clients, designed to support business performance and productivity. Through its innovative solutions, IntelliSOFT is driving the digital transformation of healthcare in Africa, and improving access to quality healthcare services for all."
      },
      {
        "type": "heading",
        "text": "Our Achievements"
      },
      {
        "type": "text",
        "text": "At IntelliSOFT, we take pride in our achievements. These include the two apps we developed, NNDAK and PvERS, being recognized as Digital Public Goods by the Digital Public Goods Alliance. This recognition means that our products meet international standards and improve health outcomes while making work easier for healthcare professionals."
      },
      {
        "type": "text",
        "text": "Additionally, we were among four Africa-based digital health entrepreneurs listed by PATH building tools to support community health workers. The organizations were awarded funding to expand these tools for community health. The award is part of the Digital Health Ecosystem (DHE) project, funded by the Bayer Foundation and designed to spur digital health entrepreneurship in LMICs. In 2021, IntelliSOFT was also recognized as a Gold-Level Endorser for the Principles for Digital Development due to our advocacy and partnership to make the Digital Principles come to life. We use the digital principles in our projects, and this recognition reinforces our commitment to delivering sustainable digital health solutions to LMICs."
      },
      {
        "type": "text",
        "text": "We are committed to transforming healthcare through innovative digital solutions and our achievements reinforce our commitment to delivering sustainable digital health solutions to LMICs. Join us in our mission to improve and transform people’s lives, health, and well-being through the meaningful use of technology."
      },
      {
        "type": "text",
        "text": "Read more about our exciting projects here."
      }
    ],
    "dateLabel": "26 June 2023"
  },
  {
    "slug": "meet-the-team",
    "title": "Meet the team: who are we?",
    "category": "Article",
    "topic": "Our people",
    "country": "Kenya",
    "date": "2023-06-26",
    "readMinutes": 5,
    "excerpt": "Steve has been in the health industry for over 20 years. He is a sought-after digital health specialist and has been a panelist and speaker at major health summits discussing development.",
    "image": {
      "url": "/images/news/meet-the-team.webp",
      "alternativeText": "Meet the team: who are we?"
    },
    "body": [
      {
        "type": "heading",
        "text": "Steven Wanyee Macharia"
      },
      {
        "type": "text",
        "text": "Steve has been in the health industry for over 20 years. He is a sought-after digital health specialist and has been a panelist and speaker at major health summits discussing development, implementation, support, maintenance and use of digital health technology solutions across more than a dozen countries in sub-saharan Africa. In this recent interview with Google Health, Steve shared a particular message with the world:"
      },
      {
        "type": "text",
        "text": "I think a lot about how I can use technology to change people’s lives."
      },
      {
        "type": "subheading",
        "text": "Empowering healthcare workers in Kenya with technology | Open Health Stack | Google Health"
      },
      {
        "type": "text",
        "text": "As a Biomedical Informatics Specialist by profession, Steve has a wealth of training, work experience and an exceptional grasp of the local and international health sectors. He is the face of IntelliSOFT and is a respected liaison between our company and health sector-based clients and all our partners. Steve sits on a number of boards such as the OpenMRS Community. He is also a core Founder and current Secretary General of the Kenya Health Informatics Association (KeHIA), and the Health Informatics In Africa (HELINA)."
      },
      {
        "type": "text",
        "text": "In his free time, he likes to play with his kids, take long walks and exercise. Steve is also a former Kenya Harlequins rugby player."
      },
      {
        "type": "heading",
        "text": "Kenneth Ochieng"
      },
      {
        "type": "text",
        "text": "Ken joined IntelliSOFT five years ago as a Software Engineer. He is our lead software developer and oversees the team of developers who work on various projects, ensuring that our products meet the highest international standards."
      },
      {
        "type": "text",
        "text": "In 10 years’ time, Ken’s work experience in Health Informatics and Open Source Health-related technologies has taken him to Mozambique, Haiti, and Uganda where he has developed the countries’ National OpenMRS-Based Electronic Medical Records System. Closer home, Ken was instrumental in customizing, adapting and scaling the vanilla OpenMRS for use at a large referral hospital in Western Kenya."
      },
      {
        "type": "text",
        "text": "“My motivation as a software engineer in Kenya stems from the transformative power of open-source digital health solutions, which have revolutionised the African health landscape. Witnessing these tools influence policy, save lives, and enhance public health outcomes has reinforced my commitment to this work. I envision a future where digital health in Africa is not just a concept, but a deeply ingrained practice, cascading across the continent and fostering an era of accessible, efficient, and life-changing healthcare.”"
      },
      {
        "type": "text",
        "text": "When he steps away from his professional commitments, he relishes the quality moments spent with his children. Whether they’re sharing the excitement of a football match, losing themselves in the adventure of a movie, or simply indulging in some playful tomfoolery, these moments are precious to him. “A personal passion of mine is board games – chess and Scrabble being my favourites. My most cherished competitor? That would be my youngest daughter, my worthy adversary in chess. These shared moments of joy and friendly competition make my leisure time truly enriching.”"
      },
      {
        "type": "image",
        "image": {
          "url": "/images/news/meet-the-team-1.webp",
          "alternativeText": ""
        }
      },
      {
        "type": "subheading",
        "text": "Chess & strategy"
      },
      {
        "type": "text",
        "text": "“Yes, I am an ardent chess fan,” he says, “not the master per-se. I haven’t been to any tournaments lately. The last tournament I attended was when I was in college. I am hoping my youngest daughter can pick up from where I left from. She is already competing in national tournaments,” he happily responds."
      },
      {
        "type": "heading",
        "text": "Dr. Nelly Nyaga"
      },
      {
        "type": "text",
        "text": "Dr. Nelly joined IntelliSOFT in 2022 as a data scientist and is rapidly emerging as a thought leader on data science in Africa."
      },
      {
        "type": "image",
        "image": {
          "url": "/images/news/meet-the-team-2.webp",
          "alternativeText": ""
        }
      },
      {
        "type": "text",
        "text": "She is a published researcher whose contributions have been featured in international peer-reviewed journals. She is also a board-certified pharmacist and a medical physiologist and combines these skills to influence our company’s strategic thinking, technical writing, data analysis, change management and strategy development."
      },
      {
        "type": "subheading",
        "text": "As a woman in health tech, what drives her?"
      },
      {
        "type": "subheading",
        "text": "Hope"
      },
      {
        "type": "text",
        "text": "I am a dreamer with a wild imagination of infinite possibilities. I am driven by the question, “What if?” What if every hospital had the technology to detect the antimicrobial resistance that caused the 9-year-old kid I encountered as an intern to have diarrhea for 5 months? What if any Kenyan could go to whichever hospital and get quality care because their doctor had complete visibility into their health records from birth? What if I could be one of the change agents that play a part in making this happen in my country and beyond? This last question gets me through the challenging times (which are not a few, ha!)"
      },
      {
        "type": "text",
        "text": "While the health tech field is still very male-dominated, Nelly was introduced to tech by a male mentor who challenged her to learn Python for data analytics. Her first and current boss in health tech is a man who has also been extremely supportive and empowering so she has never really felt “out of place” and that has helped a lot. “I have been in rooms where I was the only female but the confidence in knowing that I am good at what I do and that I can learn what I do not know has helped in making me feel that I am exactly where I belong.”"
      },
      {
        "type": "subheading",
        "text": "How does she balance being female and not compromising on her feminine self?"
      },
      {
        "type": "text",
        "text": "For Nelly, this has been a tough balancing act with the increasing schools of thought contending that embracing femininity, particularly in matters of love, relationships, and marriage, inevitably weighs women down. She was exposed to this school of thought during her formative years, and its influence seeped into the early days of her career. Yet, as time has progressed, she has come to realize that these elements are not mutually exclusive. The realization that we can indeed have it all, albeit to varying degrees and at different points in our lives, has transformed her perspective. “Now, embracing every facet of my identity as a woman in tech striving for excellence in my career, in life, and in love has become my credo,” she says."
      }
    ],
    "dateLabel": "26 June 2023"
  },
  {
    "slug": "world-blood-donor-day",
    "title": "Celebrating World Blood Donor Day: safer blood in resource-constrained countries",
    "category": "Article",
    "topic": "Blood safety",
    "country": "Global",
    "date": "2023-06-12",
    "readMinutes": 2,
    "excerpt": "World Blood Donor Day is celebrated on June 14th every year to raise awareness about the importance of safe blood for transfusion.",
    "image": {
      "url": "/images/news/world-blood-donor-day.webp",
      "alternativeText": "Celebrating World Blood Donor Day: safer blood in resource-constrained countries"
    },
    "body": [
      {
        "type": "text",
        "text": "World Blood Donor Day is celebrated on June 14th every year to raise awareness about the importance of safe blood for transfusion. This day is an opportunity to acknowledge the life-saving contribution of voluntary blood donors and encourage more people to donate blood regularly. Safe blood is essential for medical and surgical procedures, including the treatment of life-threatening conditions such as cancer, anemia, hemophilia and sickle cell disease."
      },
      {
        "type": "text",
        "text": "The World Health Organization (WHO) highlights the importance of ensuring that blood is safe and available for everyone who needs it. Blood transfusion saves millions of lives every year, but many people still die due to the lack of safe blood. According to the WHO, 42% of blood donations are collected in high-income countries, which only represent 16% of the world’s population. In contrast, low- and middle-income countries face the biggest challenges in ensuring that blood is available and safe for patients."
      },
      {
        "type": "text",
        "text": "At IntelliSOFT, we’re committed to improving the accessibility and safety of blood for those in need through our innovative projects. We’re proud to have been involved in two projects that have helped make blood donation more accessible and safer for those in need. In 2012, IntelliSOFT was contracted by the Centers for Disease Control and Prevention Foundation (CDC-Foundation) to design, develop and implement a blood donor management mHealth system with the goal of increasing Kenya’s blood donor pool and encouraging donor retention for subsequent repeat donations. This system has increased efficiency and improved continuity of care for donors, making it easier for them to donate blood regularly."
      },
      {
        "type": "text",
        "text": "In 2021, IntelliSOFT was contracted to implement and train users of the Blood Safety Information System (BSIS), an electronic information management system developed by Jembi Health Systems NPC (Jembi) as part of a larger CDC-funded Blood Safety Strengthening Programme (BSSP). The system has supported international efforts to electronically capture and manage data about blood donors and donations from the point of donation to point of transfusion."
      },
      {
        "type": "text",
        "text": "The Blood Safety Strengthening Programme supports international efforts to improve the accessibility and safety of blood in resource-constrained countries. It electronically captures and manages data about blood donors and donations from the point of donation to point of transfusion. This programme has helped to ensure that blood is available and safe for patients who need it the most."
      },
      {
        "type": "text",
        "text": "World Blood Donor Day is an important reminder of the need for safe blood for transfusion. We encourage everyone to donate blood regularly and help save lives. As we celebrate World Blood Donor Day, let us all take a moment to appreciate the selfless act of blood donation and to recognize the importance of ensuring that blood is safe and available for everyone who needs it. Whether you are a regular blood donor or considering donating blood for the first time, your contribution can make a significant difference in someone’s life. Remember, giving blood is a simple act of kindness that can help keep the world beating."
      }
    ],
    "dateLabel": "12 June 2023"
  },
  {
    "slug": "global-goods-innovators-summit-2023",
    "title": "Global Goods Innovators Summit 2023",
    "category": "Event",
    "topic": "Community",
    "country": "Tanzania",
    "date": "2023-06-12",
    "readMinutes": 2,
    "excerpt": "Digital health builders from across Africa met in Tanzania to discuss how to sustain global goods. Here is what we took away.",
    "image": {
      "url": "/images/news/global-goods-innovators-summit-2023.webp",
      "alternativeText": "Global Goods Innovators Summit 2023"
    },
    "body": [
      {
        "type": "text",
        "text": "This year’s Global Goods Innovators Summit (GGIS2023) was held in Tanzania and team IntelliSOFT joined other stakeholders in digital health in Africa to generate inspiration, new ideas and innovation that will shape the future of the digital health ecosystem."
      },
      {
        "type": "text",
        "text": "Ensuring digital health tools thrive requires ongoing funding for maintenance, growth, tech updates, and staff training. At IntelliSOFT, we are continually gauging hope our products and services can remain sustainable for our stakeholders in the digital health ecosystem."
      },
      {
        "type": "text",
        "text": "During the conference, we explored and engaged with other attendees on topics of standards and interoperability, data privacy, and sustainability — and most importantly, building relationships within the global goods community."
      },
      {
        "type": "text",
        "text": "There were various discussions around critical digital tools development challenges such as how to invest in development, adoption of digital tools and sharing of standards as the key to ensure seamless digital health system integration. On the issue of security and privacy, we learned that the average cost of a security breach in the healthcare industry is a staggering $10.10 million. GGIS was keen to create awareness on the state of data privacy and security in global goods."
      },
      {
        "type": "text",
        "text": "Learn more on how to improve safety protocols: https://www.path.org/articles/to-keep-health-data-secure-start-with-the-basics/"
      },
      {
        "type": "text",
        "text": "As leading experts in the digital health space in Africa, we are determined to see more countries’ health agencies begin to contemplate on data safety and privacy in their digital health systems. Through our systems, we are committed to helping others advance health systems and prioritize health data safety as well, especially with the rapid development and deployment of healthy systems by governments and other stakeholders. It is important that we take a step back and analyze the strength of said systems, review gaps and develop best practices."
      },
      {
        "type": "text",
        "text": "The summit ended on an optimistic note about the future of the digital health ecosystem. For instance one of the highlights was the un-conferencing sessions around sustainability, security and interoperability of the global goods in healthcare, and much more.Conference discussions included ideas about how to build and promote a digital health ecosystem of choice. DigitalSQR partnered with innovators to increase the availability and adaptability of global goods to address country-driven health needs."
      },
      {
        "type": "text",
        "text": "https://www.frontiersin.org/articles/10.3389/fpubh.2023.1106548/full?&field=&journalName=Frontiers_in_Public_Health&id=1106548"
      },
      {
        "type": "text",
        "text": "The newly released fourth edition of the Digital Square Global Goods Guidebook features an overview of 36 software global goods approved through Digital Square’s Notice G0 Open Application Process."
      },
      {
        "type": "text",
        "text": "IntelliSOFT is excited to partner with others to build a stronger, safer network of health systems across Africa to improve lives."
      }
    ],
    "meta": "Event recap",
    "linkLabel": "Read the recap",
    "dateLabel": "12 June 2023"
  },
  {
    "slug": "world-brain-tumor-day",
    "title": "World Brain Tumor Day: Raising Awareness and Hope for Brain Tumor Patients",
    "category": "Article",
    "topic": "Awareness day",
    "country": "Global",
    "date": "2023-06-12",
    "readMinutes": 3,
    "excerpt": "Every year on June 8th, the world comes together to raise awareness about brain tumors and honor those who have been affected by this devastating disease.",
    "image": {
      "url": "/images/news/world-brain-tumor-day.webp",
      "alternativeText": "World Brain Tumor Day: Raising Awareness and Hope for Brain Tumor Patients"
    },
    "body": [
      {
        "type": "text",
        "text": "Every year on June 8th, the world comes together to raise awareness about brain tumors and honor those who have been affected by this devastating disease. Brain tumors can strike anyone, regardless of age, gender, or ethnicity, and they can have a profound impact on the lives of patients and their loved ones. On this day, we stand in solidarity with brain tumor patients and their families, and we work to raise awareness about this disease and the need for better treatments and outcomes."
      },
      {
        "type": "text",
        "text": "According to the International Journal of Surgery: Global Health (2023), The management of neuro-oncological diseases in Africa is hindered by shortages of human and infrastructural resources. These resources, including neurosurgeons, medical oncologists, diagnostic tools, therapeutic facilities, cancer registries, radiation oncologists, and telemedicine, are crucial for patient care, therapy, postoperative intensive care, epidemiological research, and diagnosis, and their scarcity has a significant impact on other oncological diseases in the region. The African continent has an estimated one neurosurgeon per 3.3 million people, according to a 2018 study, and a review of 84 low- and middle-income countries revealed a significant deficit in radiation machines, radiation oncologists, medical physicists, and radiation therapy technologists. Additionally, the lack of radiation therapy in most low- and middle-income countries results in a considerable delay in the detection of brain tumors, with Ethiopia, Uganda, and Madagascar having the lowest access. These factors contribute to the under-diagnosis of pediatric brain tumors due to the lack of resources for diagnosis and treatment."
      },
      {
        "type": "heading",
        "text": "Understanding Brain Tumors"
      },
      {
        "type": "text",
        "text": "Brain tumors are abnormal growths of cells in the brain or spinal cord. They can be either cancerous (malignant) or noncancerous (benign), and they can affect different parts of the brain and nervous system. Symptoms of brain tumors can vary depending on their location and size, but they may include headaches, seizures, changes in vision or hearing, and difficulty with balance or coordination."
      },
      {
        "type": "text",
        "text": "Brain tumors can be treated with a variety of approaches, including surgery, radiation therapy, and chemotherapy. However, the prognosis for brain tumor patients can vary widely depending on the type and stage of the tumor, as well as the patient’s age and overall health. Some patients may experience long-term side effects or complications from treatment, while others may face a recurrence of the tumor."
      },
      {
        "type": "heading",
        "text": "Raising Awareness and Hope"
      },
      {
        "type": "text",
        "text": "On World Brain Tumor Day, we come together to raise awareness about this disease and advocate for better treatments and outcomes for brain tumor patients. This day is an opportunity to educate the public about the signs and symptoms of brain tumors, as well as the importance of early detection and treatment."
      },
      {
        "type": "text",
        "text": "It is also a time to honor the courage and resilience of brain tumor patients and their families, and to offer hope for a brighter future. Advances in research and technology are bringing us closer to more effective treatments and ultimately, a cure for brain tumors. By raising awareness and supporting research efforts, we can give hope to those who are battling this disease and their families."
      },
      {
        "type": "text",
        "text": "World Brain Tumor Day is an important reminder of the urgent need to raise awareness about brain tumors and support those who are affected by this disease. By coming together as a global community, we can advocate for better treatments and outcomes for brain tumor patients, and offer hope for a brighter future. Let us stand together in solidarity with brain tumor patients and their families, and work towards a world where brain tumors are a thing of the past."
      }
    ],
    "dateLabel": "12 June 2023"
  },
  {
    "slug": "award-to-expand-community-health-solutions",
    "title": "IntelliSOFT receives award to expand digital health solutions for community health",
    "category": "News",
    "topic": "Community health",
    "country": "Global",
    "date": "2023-01-25",
    "readMinutes": 2,
    "excerpt": "PATH funded four Africa-based organisations to extend tools for community health workers. We are one of them.",
    "image": {
      "url": "/images/news/award-to-expand-community-health-solutions.webp",
      "alternativeText": "IntelliSOFT receives award to expand digital health solutions for community health"
    },
    "body": [
      {
        "type": "text",
        "text": "IntelliSOFT among four Africa-based digital health entrepreneurs listed by PATH building tools to support community health workers. The organizations have been awarded funding to expand these tools for community health."
      },
      {
        "type": "text",
        "text": "We are proud to announce that IntelliSOFT Consulting Ltd is one of four Africa-based organizations that PATH, in partnership with Medic, recently awarded with funding to expand their digital health solutions for community health. The award is part of the Digital Health Ecosystem (DHE) project, funded by the Bayer Foundation and designed to spur digital health entrepreneurship in low- and middle-income nations (LMICs)."
      },
      {
        "type": "text",
        "text": "PATH and Medic launched the DHE Project to promote the widespread use of common open-source software platforms. The project will aid local entrepreneurs and software developers by enabling faster and wider adoption of new tools, ensuring their sustainability, and making it easier to adapt the tools in response to health system needs."
      },
      {
        "type": "text",
        "text": "The funding will support African digital health entrepreneurs in building solutions using the Community Health Toolkit (CHT), a common open-source platform managed by Medic. The CHT is a scalable digital solution designed specifically for use by community health workers and will ensure they have the tools to improve the quality, speed, and access of equitable care to their communities. It will also provide developers an economically viable digital foundation for their applications."
      },
      {
        "type": "heading",
        "text": "What does this funding mean for IntelliSOFT?"
      },
      {
        "type": "text",
        "text": "IntelliSOFT is a software development company that focuses on designing, developing, implementing, supporting, and maintaining locally sustainable digital health solutions, particularly for LMICs. These solutions will help healthcare providers in LMICs improve the quality of patient care."
      },
      {
        "type": "text",
        "text": "In order to primarily enhance the provision of antenatal care, we have developed Mama’s Hub, a Maternal Health Information System (MHIS) designed for use in low resource healthcare facilities. The system, implemented by Kabarak University, through funding from the National Research Fund of Kenya (NRF), focuses on digitizing Kenya’s Ministry of Health Mother and Child Booklet."
      },
      {
        "type": "text",
        "text": "Mama’s Hub addresses the specific challenge of information management (collection, storage, analysis and dissemination) in the area of maternal health as a means to the provision of better services to mothers and their children."
      },
      {
        "type": "text",
        "text": "Through the DHE project, we will further develop the Mama’s Hub materials and documentation to guide integration into eCHIS. We will also develop a pharmacovigilance module for CHT and prepare a scaling and sustainability plan for IntelliSOFT as a whole."
      }
    ],
    "dateLabel": "25 January 2023"
  },
  {
    "slug": "digital-public-goods",
    "title": "Two apps we built are now recognised Digital Public Goods",
    "category": "News",
    "topic": "Standards",
    "country": "Global",
    "date": "2023-01-12",
    "readMinutes": 3,
    "excerpt": "PvERS II and the Newborn Nutrition Reference Application meet the DPG standard.",
    "image": {
      "url": "/images/news/digital-public-goods.webp",
      "alternativeText": "Two apps we built are now recognised Digital Public Goods"
    },
    "body": [
      {
        "type": "text",
        "text": "IntelliSOFT Consulting Limited is committed to designing, developing and implementing locally sustainable digital health solutions, particularly for Low to Medium Income Countries (LMICs). Through these solutions, healthcare providers in LMICs can improve the quality of patient care."
      },
      {
        "type": "text",
        "text": "The Digital Public Goods Alliance DPG Registry now includes two projects that we have developed; these are"
      },
      {
        "type": "list",
        "text": "The Newborn Nutrition Reference Application, built on the Newborn Nutrition Digital Accelerator Kit (NNDAK) innovation that was developed and is owned by PATH and the Philips Foundation.\nThe Pharmacovigilance Electronic Reporting Tool (PvERS II), owned by the Pharmacy and Poisons Board of Kenya."
      },
      {
        "type": "text",
        "text": "More about the projects is included further along this article."
      },
      {
        "type": "text",
        "text": "Being recognised as a DPG increases the visibility, support for, and prominence of open projects that have the potential to tackle global challenges. To guarantee that projects actually embody open source ideals, all projects must adhere to the DPG Standard in order to be considered a digital public good."
      },
      {
        "type": "text",
        "text": "The goal of the DPGA and its registry is to promote digital public goods in order to create a more equitable world. DPG is defined as open source software, open data, open AI models, open standards, and open content that adhere to privacy and other applicable laws and best practices, do no harm, and help attain the SDGs."
      },
      {
        "type": "text",
        "text": "The DPG standard is a set of specifications and guidelines designed to ensure a digital solution meets the criteria for being a “digital public good” and is highly relevant to achieving the United Nations 2030 Sustainable Development Goals (SDGs). We are pleased to announce that both of our projects met the necessary requirements to be recognized as digital public goods."
      },
      {
        "type": "heading",
        "text": "About our projects"
      },
      {
        "type": "text",
        "text": "The NNDAK reference application tracks, measures, troubleshoots and visualizes feeding of vulnerable infants. It is intended to make data collection more efficient and to create data visualization that aids healthcare professionals in making the best clinical decisions. Through these visualizations, healthcare providers are able to monitor the growth and health of each infant and precisely assess their nutritional needs. To ensure success at sustainable design, development, deployment, use, support, and maintenance, the application complies with the WHO SMART guidelines and fully embraces the Principles for Digital Development."
      },
      {
        "type": "text",
        "text": "The Pharmacovigilance Electronic Reporting Tool (PvERS II) is a web and mobile-based solution that offers reporting and monitoring functions for consumer reporting in pharmacovigilance as well as individual case study reports (ICSR). The PvERS tool is an upgrade of the PvERS application built in 2012 that now supports reporting of adverse events following immunization. The tool allows health care workers and professionals to submit reports, and allows patients or any member of the public to report any cases of adverse drug reactions or incidents involving medical devices."
      },
      {
        "type": "text",
        "text": "Having our projects being recognised as digital public goods means that our products meet international standards and are improving health outcomes and making work easier for healthcare professionals. We are at the forefront of ensuring that there is availability of adaptable and sustainable solutions for implementation and use in low and middle income countries."
      },
      {
        "type": "text",
        "text": "For any inquiries on NNDAK and PvERS II, please reach out to Steven Wanyee (swanyee@intellisoftkenya.com) or Susan Gathu (sgathu@intellisoftkenya.com)"
      },
      {
        "type": "heading",
        "text": "About Digital Public Goods Alliance (DPGA)"
      },
      {
        "type": "text",
        "text": "The Digital Public Goods Alliance is a multi-stakeholder initiative endorsed by the United Nations Secretary-General, working to accelerate the attainment of the Sustainable Development Goals in low- and middle-income countries by facilitating the discovery, development, use of, and investment in digital public goods."
      },
      {
        "type": "text",
        "text": "For more information on the Digital Public Goods Alliance please reach out to hello@digitalpublicgoods.net."
      }
    ],
    "featuredRank": 4,
    "dateLabel": "12 January 2023"
  },
  {
    "slug": "bringing-hiv-care-closer-to-you",
    "title": "Bringing HIV Care closer to you",
    "category": "Article",
    "topic": "HIV care",
    "country": "Kenya",
    "date": "2022-12-01",
    "readMinutes": 3,
    "excerpt": "Since 1988, December 1 has been designated as World AIDS Day, a day set aside to raise awareness of the AIDS pandemic brought on by the spread of HIV infection and to remember those who…",
    "image": {
      "url": "/images/clinic-waiting-room.webp",
      "alternativeText": "Bringing HIV Care closer to you"
    },
    "body": [
      {
        "type": "text",
        "text": "Since 1988, December 1 has been designated as World AIDS Day, a day set aside to raise awareness of the AIDS pandemic brought on by the spread of HIV infection and to remember those who have lost their lives to the disease."
      },
      {
        "type": "text",
        "text": "World AIDS Day is a day of global solidarity with people living with HIV and the communities most impacted by the virus. Additionally, it serves as a chance to raise awareness of the illness and lessen prejudice against those living with HIV, as well as a day to remember the many people who have lost their lives to the disease."
      },
      {
        "type": "text",
        "text": "In August 1987, two public information officers for the Global Programme on AIDS at the World Health Organization in Geneva came up with the idea for World AIDS Day. Since then, the day has been observed globally with gatherings, performances, marches, and educational initiatives designed to spread knowledge of the illness, encourage the use of preventative measures, and lessen stigma associated with HIV."
      },
      {
        "type": "text",
        "text": "At IntelliSOFT, we recognize that the HIV/AIDS pandemic has had a profound impact on the world, particularly in sub-Saharan Africa. The World Health Organization estimates that 38.4 million people have HIV as of 2021. With this year’s theme encouraging equal access to essential HIV treatment, we are committed to doing our part in ending this pandemic. We have partnered with various organizations on initiatives that aim to make HIV care and treatment accessible to everyone."
      },
      {
        "type": "subheading",
        "text": "Kenya Electronic Medical Records System (KenyaEMR)"
      },
      {
        "type": "text",
        "text": "In 2012, I-TECH (University of Washington) subcontracted IntelliSOFT to offer expertise in particular areas of modifying OpenMRS for the Ministry of Health in Kenya including creating suitable user interfaces for the Kenya EMR. This was in line with a fundamental public health approach which includes not only building health systems but also actively looking for tactics to promote long-term health solutions."
      },
      {
        "type": "text",
        "text": "The aim of the project was to improve the monitoring of HIV and TB patients receiving care, tracking medicine inventories, national reports and care and monitoring of HIV patients’ maternal healthcare."
      },
      {
        "type": "subheading",
        "text": "Juba Teaching and Referral Hospital in South Sudan"
      },
      {
        "type": "text",
        "text": "2019 saw strong collaboration between IntelliSOFT and IntraHealth International as they designed, created, and implemented a localized Electronic Medical Records (EMR) System. This partnership with South Sudan EMR (SSEMR) assisted in coordinating and managing the healthcare requirements of HIV-positive patients in South Sudan. The Electronic Medical Record (EMR) of choice was eHospital, powered by Bahmni (an Open-source Hospital System), and it was modified to allow better HIV client management, viral load tracking, and appointment management."
      },
      {
        "type": "subheading",
        "text": "Uganda Electronic Medical Records System (UgandaEMR)"
      },
      {
        "type": "text",
        "text": "IntelliSOFT Consulting was contracted in 2017 by University of California San Francisco (UCSF) through Makerere University of Public Health to develop and enhance UgandaEMR, a national Electronic Medical Records system to capture and report HIV and HIV-related health programme data. Through timely and precise data gathering, the project aimed to improve monitoring and surveillance of HIV-related programs."
      },
      {
        "type": "subheading",
        "text": "United States Centers for Disease Control and Prevention Technical Assistance Project (CDC TAP)"
      },
      {
        "type": "text",
        "text": "Through a CDC-funded project, the Center of Digital and Data Excellence (CoDE), IntelliSOFT is a part of a mechanism to improve the global health information system. CoDE aims to strengthen its work in HIV/AIDS through the creation of an OpenMRS HIV Reference Implementation (OHRI), the centralization of HIV/AIDS data to improve meaningful use of data, and the modernization of digital health solutions through the use of data and digital health standards, training, and capacity building. This project is a step towards creating a digital public that addresses basic concerns in health today and in the future. The creation of the essential frameworks for policy, governance, and standards is projected to have a positive impact on the development of e-Health initiatives, information systems, electronic health information exchanges (HIEs), and human resources for health."
      }
    ],
    "dateLabel": "1 December 2022"
  },
  {
    "slug": "how-safe-is-your-personal-medical-data",
    "title": "How safe is your personal, medical data?",
    "category": "Article",
    "topic": "Data protection",
    "country": "Global",
    "date": "2022-11-22",
    "readMinutes": 3,
    "excerpt": "Privacy is a hot topic that has been gaining momentum for the past few years. With the rise of social media and mobile devices.",
    "image": {
      "url": "/images/news/how-safe-is-your-personal-medical-data.webp",
      "alternativeText": "How safe is your personal, medical data?"
    },
    "body": [
      {
        "type": "text",
        "text": "Privacy is a hot topic that has been gaining momentum for the past few years. With the rise of social media and mobile devices, more and more people are becoming aware of their privacy rights, and how to protect them. The human rights law recognizes the right to privacy as a fundamental human right and is enshrined in the Universal Declaration of Human Rights (UDHR). This right is also recognized in other international and regional human rights instruments."
      },
      {
        "type": "text",
        "text": "It’s typical for new applications to request specific permissions when you first install them. These apps frequently want access to personal data like your contacts, location, or even phone camera. They could require this information to make the app function, but they might also share your personal information with other companies. Health apps, in particular, collect sensitive information such as medical history and other health records."
      },
      {
        "type": "subheading",
        "text": "So how do you know your health data is safe after agreeing to the terms and conditions?"
      },
      {
        "type": "text",
        "text": "Data privacy is commonly understood as the right to control your own personal data, including its collection,use, and storage. You have the right to be informed about how your personal data is processed, and its purpose and intended recipients. In today’s digital world, the concept of data privacy has become more complex due to rapid technological advancements and the evolution of the Internet as an ecosystem. Lawmakers are trying to keep up with these evolving technologies while still protecting their citizens’ right to data privacy. Kenya, for instance, has the Data Protection Act which came into effect on 25 November 2019. This law also outlines the responsibilities of a data controller and processor, as well as penalties for violating its provisions."
      },
      {
        "type": "text",
        "text": "IntelliSOFT Consulting Ltd is a company in the health IT space, collecting health data. Sensitive to how our work impacts an individual’s privacy, we have taken a proactive approach to data privacy, from our bespoke products to the industry. We have put in safeguards to ensure that personal data collected by software we develop is safe. These include having processes to ensure only authorized personnel access our systems. We also have a privacy policy outlining how we use your data."
      },
      {
        "type": "text",
        "text": "A privacy policy is a legal document that provides information about how a technology or other product or service will use your personal information. A privacy policy helps you understand and make informed decisions about what personal data will be collected, for what purposes it will be used, with whom it might be shared, and under what circumstances, if any, it may be disclosed to third parties. It also explains how the data subject can access, correct, or request the deletion of their personal information."
      },
      {
        "type": "text",
        "text": "We also ensure that there is clear consent from our data subjects and frequently sensitize our staff on how to handle sensitive personal data while also ensuring they meet the DPA requirements."
      },
      {
        "type": "text",
        "text": "Data privacy is a right, but it’s also an obligation. It is the responsibility of companies to fully respect the privacy of their customers and users, as well as comply with relevant laws. Data privacy also gives users more control over their data, and requires companies to be accountable and transparent about how they use that data."
      }
    ],
    "dateLabel": "22 November 2022"
  },
  {
    "slug": "non-communicable-diseases-electronic-medical-system",
    "title": "Reducing the burden of non-communicable diseases in Kenya through an electronic medical system",
    "category": "Article",
    "topic": "Chronic care",
    "country": "Kenya",
    "date": "2022-11-14",
    "readMinutes": 3,
    "excerpt": "The prevalence of non-communicable diseases (NCDs) is increasing across sub-Saharan Africa, placing a substantial load on the region’s already inadequate health systems.",
    "image": {
      "url": "/images/news/non-communicable-diseases-electronic-medical-system.webp",
      "alternativeText": "Reducing the burden of non-communicable diseases in Kenya through an electronic medical system"
    },
    "body": [
      {
        "type": "text",
        "text": "The prevalence of non-communicable diseases (NCDs) is increasing across sub-Saharan Africa, placing a substantial load on the region’s already inadequate health systems. The high burden of infectious diseases and the rising burden of non-communicable diseases have significantly strained Kenya’s health system. Given their chronic nature and high cost of care, NCDs have a considerable economic impact on households, communities, and nations in addition to their negative effects on health."
      },
      {
        "type": "text",
        "text": "A non-communicable disease is a chronic, non-infectious medical condition. Cancers, cardiovascular disorders, chronic respiratory illnesses, diabetes, mental health conditions, and other injuries that result in lasting harm are examples of non-communicable diseases. According to WHO, physical inactivity, poor nutrition, tobacco use and harmful use of alcohol are major risk factors for NCDs."
      },
      {
        "type": "text",
        "text": "Approximately 71% of deaths due to NCDs occur in low- and middle-income countries such as Kenya. This is due to the fact that these countries lack adequate infrastructure, financial resources, and skilled human resources to manage their health systems effectively. In Kenya, NCDs are responsible for 39% of the deaths that occur annually. The rising incidence of NCDs has been attributed to changing lifestyles and diets. The Kenyan government has taken a number of steps to address the rising burden of NCDs; in 2021, it launched a five-year National Strategic Plan for the prevention and control of non-communicable diseases. The plan provides an overview of the major causes and risk factors of NCDs in Kenya, as well as their implications for the country’s development. The plan also outlines strategies to address these issues, including setting up surveillance systems and making sure that people have access to health care services."
      },
      {
        "type": "text",
        "text": "The plan is based on key areas that include: the promotion of healthy lifestyles and diets, the reduction of tobacco use, the control of harmful use of alcohol, and the reduction in exposure to environmental risk factors. The program also aims to raise awareness among policymakers and communities about NCDs and outlines the need to improve access to healthcare services and strengthen health systems which can be achieved through implementing new technologies across all levels of the health sector."
      },
      {
        "type": "text",
        "text": "The World Health Organization has also developed a Global Action Plan for the prevention and control of NCDs, which aims to promote healthy lifestyles, reduce risk factors and strengthen health systems."
      },
      {
        "type": "text",
        "text": "The African Institute for Health and Development (AIHD), IntellISOFT Consulting, Malteser International (MI), and the Nairobi City County Health Services Department have collaborated to implement a Non-Communicable Diseases Quality Management Electronic Medical System (Nairobi County NCD QM EMS) technology to increase the ability of healthcare professionals to adhere to clinical guidelines set by the Ministry of Health in the management of hypertension (HTN) and Diabetes Mellitus (DM). It offers clinical decision support to clinicians, helping them adhere to these clinical guidelines."
      },
      {
        "type": "text",
        "text": "Developed from 2018, the system has been launched for use by clinicians in four sub counties in Nairobi County and is in use in 45 healthcare facilities. The system has unique features which include reminding patients about their upcoming appointments and flagging defaulters. It auto-generates real-time reports which are uploaded on the Kenya Health Information System (KHIS). This data informs decision making and commodity purchase at a facility. Additionally, the system ensures security and confidentiality of patient data which is enforced through role-based access. The NCD QM EMS systems can be accessed through an online web-based platform or through an offline application."
      },
      {
        "type": "text",
        "text": "It will be much easier to reduce the burden of noncommunicable diseases if our health systems are strengthened and if we develop strategic measures for the prevention and control of these diseases in order to reduce their prevalence."
      }
    ],
    "dateLabel": "14 November 2022"
  },
  {
    "slug": "world-pneumonia-day-2022",
    "title": "World Pneumonia Day 2022",
    "category": "Article",
    "topic": "Awareness day",
    "country": "Global",
    "date": "2022-11-14",
    "readMinutes": 2,
    "excerpt": "World Pneumonia Day, which is observed on November 12, is dedicated to increasing public awareness about pneumonia and the prevention, treatment, and management of the disease.",
    "image": {
      "url": "/images/news/world-pneumonia-day-2022.webp",
      "alternativeText": "World Pneumonia Day 2022"
    },
    "body": [
      {
        "type": "text",
        "text": "World Pneumonia Day, which is observed on November 12, is dedicated to increasing public awareness about pneumonia and the prevention, treatment, and management of the disease. Most frequently brought on by a number of bacteria and viruses, pneumonia is an infectious respiratory illness that results in the inflammation of the air sacs in one or both lungs. Symptoms include chest pain, coughing, fever, breathlessness, and a high temperature. Even though pneumonia can affect anyone, it can be especially dangerous for infants, older adults (65 years or older), people with other serious medical conditions, and those with compromised immune systems. If not diagnosed and treated promptly, it may be fatal."
      },
      {
        "type": "text",
        "text": "Approximately 50 to 60 percent of pneumonia cases are caused by Streptococcus pneumoniae (pneumococcus), a bacterium that can live in the throat and nose without causing any symptoms but will sometimes invade the lungs and cause an infection."
      },
      {
        "type": "text",
        "text": "During influenza season, acute respiratory illnesses like pneumonia may be hard to differentiate from influenza, leading to delayed diagnosis and treatment, which in cases like pneumonia could be fatal. Diagnostic programmes to detect both pneumonia and other respiratory infections would be useful for public health surveillance, treatment, and prevention."
      },
      {
        "type": "text",
        "text": "At the height of the Covid-19 pandemic, The SMASS (Swiss Medical Assessment System) COVID Guide web application was developed to aid the public in rapid COVID-19 self-assessments and advise the users on the appropriate measures to take based on their responses to the questions posed by the application. In March 2020, IntelliSOFT Consulting Ltd, in collaboration with a consortium of partners consisting of Evaplan, In4medicine, aQua Institute and University of Nairobi adapted the SMASS COVID Guide tool for the Kenyan landscape and dubbed it Afya Guide. The SMASS (Structured Medical Assessment System) Afya Guide is an online symptom-checker whose goal is to assist the public to carry out self-assessment for flu-like symptoms It can be used by both the general public and medical professionals as a rapid screening assessment of flu-like symptoms, thus promoting access to quality and timely healthcare services to users."
      },
      {
        "type": "text",
        "text": "Afya Guide is driven by neural network technology, which allows computers to process data in a way that mimics the human brain, learning from vast amounts of data and making decisions in a human-like manner. The nodes in the neural network have been trained on data from medical studies and evidence covering thousands of diagnoses. By identifying the underlying relationships in the input data, the model can accurately relate the symptoms of an Afya Guide user to the correct diagnosis. For illnesses like pneumonia, such a tool is highly valuable as it allows users to get timely and adequate medical care thus preventing death."
      }
    ],
    "dateLabel": "14 November 2022"
  },
  {
    "slug": "exercise-key-to-beating-chronic-illness",
    "title": "Exercise and outdoor activity key to beating chronic illness, says WHO",
    "category": "Article",
    "topic": "Chronic care",
    "country": "Global",
    "date": "2022-11-13",
    "readMinutes": 3,
    "excerpt": "How much time do you spend outdoors walking, cycling, running or consciously exercising?",
    "image": {
      "url": "/images/news/exercise-key-to-beating-chronic-illness.webp",
      "alternativeText": "Exercise and outdoor activity key to beating chronic illness, says WHO"
    },
    "body": [
      {
        "type": "text",
        "text": "How much time do you spend outdoors walking, cycling, running or consciously exercising?"
      },
      {
        "type": "text",
        "text": "Physical inactivity is the fourth leading risk factor for global mortality, accounting for over 3 million preventable deaths worldwide.It has also been linked to anxiety and depression and is an independent risk factor for noncommunicable diseases (NCDs) such as cardiovascular diseases and type 2 diabetes, which, given their chronic nature and high cost of care, not only have a negative impact on health, but also have a major economic impact on households, communities, and nations."
      },
      {
        "type": "text",
        "text": "According to The World Health Organization (WHO) physical activity is all movements including those undertaken during leisure time, transport or as a part of a person’s work. The recommended intensity and frequency of physical activity varies with age and health status with over 25% of adults globally not meeting the minimum recommendations."
      },
      {
        "type": "text",
        "text": "The extensive urbanization and globalization have led to a rise in sedentary lifestyles across the world owing to the lack of spaces for physical exercise and increased office working hours coupled with the high penetration of television, mobile and video devices. The extent of sedentary lifestyles varies in countries depending on the presence of enabling policies and supporting infrastructure like cycling and walking lanes. The WHO STEPwise approach to Surveillance (STEPS) survey carried out in Kenya in 2015 for instance, showed that Kenya has a slightly higher prevalence of physical inactivity compared to neighboring countries with an estimated 81% of adolescents and 27.5% of adults not getting the recommended amount of physical activity."
      },
      {
        "type": "text",
        "text": "In its efforts to promote health activity in Kenya by leveraging its expertise in health IT systems, IntelliSOFT Consulting Ltd. has partnered with NextGen on a pro bono project to develop an application that allows data sharing between NextGen’s branches which include a gym, clinic and a sports academy. IntelliSOFT has built, adapted, and is implementing eHospital for the management of NextGen’s clinic, gym, and Academy Sports Center to facilitate health data sharing across all the clinical programs."
      },
      {
        "type": "text",
        "text": "Additionally, IntelliSOFT is creating a mobile health and wellness application to assist NextGen’s customers in tracking their physical activity, diet, sleep, medicine schedule, mental health, and general wellness. The solution is anticipated to optimize the management of chronic illnesses, physiotherapy, pain management, cardiac and pulmonary rehabilitation, and mental wellness."
      },
      {
        "type": "text",
        "text": "Extensive studies show that physical activity is one of the most effective ways to promote, improve, restore and maintain health. Clinical recommendations have been made to include physical activity in the management plan for several conditions including diabetes, obesity, hypertension, depression, anxiety, cancer as well for cognitive impairments."
      },
      {
        "type": "text",
        "text": "According to WHO, if governments don’t act quickly to promote more physical activity among their populations, about 500 million people may suffer heart disease, obesity, diabetes, or other noncommunicable diseases (NCDs) between 2020 and 2030, costing US$ 27 billion yearly. The WHO’s Global Action Plan on Physical Activity calls for the adoption of evidence-based, successful policies to promote physical activity in all nations. The Plan includes recommendations on how countries can promote physical activity in their communities, schools, workplaces and homes. It also calls for governments to adopt policies that support physical activity in transport systems, the workplace and public places."
      },
      {
        "type": "text",
        "text": "In Kenya, the National Strategy for the Prevention and Control of NCDs for 2015–2020 promotes physical activity as one of the interventions to prevent and control NCDs. The strategy is supported by a National Action Plan on NCDs for 2015–2020, which includes a focus on physical activity and sport. The strategy aims to increase physical activity among adults, children and adolescents. To realize this goal, stakeholders in both the public and private sector need to work together to accelerate efforts to curb physical inactivity."
      }
    ],
    "dateLabel": "13 November 2022"
  },
  {
    "slug": "future-hospital-in-africa-is-digital",
    "title": "The future hospital in Africa is digital",
    "category": "Article",
    "topic": "Hospital systems",
    "country": "Kenya",
    "date": "2022-11-10",
    "readMinutes": 3,
    "excerpt": "How eHospital brings medical records, laboratory and ERP into one system built for African facilities.",
    "image": {
      "url": "/images/news/future-hospital-in-africa-is-digital.webp",
      "alternativeText": "The future hospital in Africa is digital"
    },
    "body": [
      {
        "type": "text",
        "text": "eHospital is IntelliSOFT’s flagship product, an end-to-end hospital information system trademarked as eHospital. It is a digital hospital system made for the African Landscape. It is easily configured to include forms and reports required by country and national governments that align with Ministry of Health standards."
      },
      {
        "type": "text",
        "text": "eHospital is powered by Bahmni, an open-sourced platform that leverages software excellence and the technical architecture of a globally proven system. Behind the product is a solid and active community continuously developing and strengthening its impact. IntelliSOFT is part of the Bahmni Coalition that is behind the periodic releases of Bahmni while IntelliSOFT’s Founder and CEO, Steven Wanyee, also sits on the Bahmni Governing Committee that is responsible for the strategic direction the coalition takes."
      },
      {
        "type": "text",
        "text": "eHospital comprises three integrated subsystems; medical records system, a laboratory system, and an enterprise resource planning (ERP) system. It is a single entity that supports managing the patient journey from registration through consultation and raising orders, including laboratory, imaging, and prescriptions. Additionally, the ERP has billing, accounting, and warehousing capabilities."
      },
      {
        "type": "heading",
        "text": "How it works"
      },
      {
        "type": "text",
        "text": "eHospital is a fully integrated system through which healthcare providers can get real-time patient information and facility management the business support they need. It transforms health delivery by allowing care providers access to quality data and information. The system provides the foundation for a longitudinal health record, tracking information such as consultation notes, diagnoses, lab orders, drug history, and more. In addition, eHospital is designed to capture all patient touch points from patient registration through care delivery to billing. This level of transparency and accessibility enables efficient data-driven decision-making."
      },
      {
        "type": "heading",
        "text": "Our Vision"
      },
      {
        "type": "text",
        "text": "At IntelliSOFT, we envision a near future where eHospital will become the central health system that positively impacts care delivery through access to and using quality health data across Africa. So far, we have successfully trialed and implemented eHospital at three health facilities in Kenya, namely:"
      },
      {
        "type": "list",
        "text": "St. Joseph’s Health Centre– This community health center was founded in 1993 and managed by the Sisters of St. Joseph of Tarbes. When IntelliSOFT was invited to digitize the database, almost all the facility’s processes were paper-based, causing inefficiencies in care delivery. IntelliSOFT Consulting partnered with St. Joseph’s to define, develop and deploy the inaugural implementation of eHospital. More information on the entire case study can be found here.\nCure International Hospital- AIC-CURE International Hospital in Kijabe, Kenya, was founded in 1998 in collaboration with the African Inland Church of Kenya. It was the first Cure International Hospital in Kenya. Cure Kenya also conducts mobile clinics in remote areas where patients are booked for appointment reviews and surgeries at the main hospital. Read more about the entire case study here.\nJuba Teaching and Referral Hospital in South Sudan – In 2019, IntelliSOFT worked closely with IntraHealth International to design, develop and deploy a localized Electronic Medical Records (EMR) System. This collaboration with South Sudan EMR (SSEMR) helped to support the coordination and management of HIV-positive patients’ healthcare needs in South Sudan. eHospital, powered by Bahmni (an Open-source Hospital System), was the Electronic Medical Record (EMR) of choice and was adapted to support improved HIV client management, viral load tracking, and appointment management. Read more about the entire case study here."
      }
    ],
    "dateLabel": "10 November 2022"
  },
  {
    "slug": "world-blindness-awareness-month",
    "title": "World Blindness Awareness Month: digital inclusion through the UWADI-KE initiative",
    "category": "Article",
    "topic": "Accessibility",
    "country": "Kenya",
    "date": "2022-10-31",
    "readMinutes": 3,
    "excerpt": "According to the World Health Organization (WHO), an estimated 2.2 billion people worldwide suffer from some form of visual impairment, and in nearly half of those.",
    "image": {
      "url": "/images/news/world-blindness-awareness-month.webp",
      "alternativeText": "World Blindness Awareness Month: digital inclusion through the UWADI-KE initiative"
    },
    "body": [
      {
        "type": "text",
        "text": "According to the World Health Organization (WHO), an estimated 2.2 billion people worldwide suffer from some form of visual impairment, and in nearly half of those, vision impairment could have been prevented. The leading causes of vision impairment and blindness worldwide are uncorrected refractive errors and cataracts.With the rising burden of non-communicable diseases like diabetes, blindness due to diabetic neuropathy has been increasing steadily in the last two decades."
      },
      {
        "type": "text",
        "text": "October is the World Blindness Awareness Month, established to highlight the realities of living without sight while pointing out the challenges of visual impairment, approaches to maintaining eye health and actions that can be taken to improve the quality of life for persons with visual impairments and ensure they live to their full potential. October is a good time to reflect on how vision loss affects our lives and those of the people around us and discuss how we can make it better as a society."
      },
      {
        "type": "text",
        "text": "Technological advances continue to be leveraged in many spheres to improve health and the general quality of life. For visually impared persons, these could include assistive technologies and other solutions that are built to serve their needs as well. We must also consider how technology can help those with visual impairments, whether they are partial or total. Technology that ensures inclusivity of people suffering from blindness and other vision impairments will empower people suffering from blindness and low vision with the ability to independently navigate their environment, interact with others, and participate in all aspects of life. The first step towards inclusive technology is to remove the obstacles that make it difficult for people with disabilities to use devices. This includes making sure that our mobile apps are compatible with screen readers, which provide alternative text, and/or convert text on a computer screen into speech or braille."
      },
      {
        "type": "heading",
        "text": "Promoting Inclusion"
      },
      {
        "type": "text",
        "text": "Inclusive and accessible design is an approach that enables people with disabilities to use technology and participate fully in society. It means designing products, services and environments so they are usable by everyone. The Principles for Digital Development (the “Digital Principles”) are a living set of guidelines that assist donors and implementing partners in incorporating digital technology into development and humanitarian assistance initiatives. These principles and approaches to universal and accessible design aim at ‘Leaving No one Behind’ as part of efforts to make the Internet more inclusive."
      },
      {
        "type": "text",
        "text": "The digital principles were stewarded by Digital Impact Alliance (DIAL) and are intended for use by governments, businesses, civil society organizations and others who are designing or implementing policies or programs that promote access to digital technologies for all people. The Principles for Digital Development are now endorsed by more than 250 organizations, and IntelliSOFT is recognized as a Gold endorser of the Digital Principles."
      },
      {
        "type": "text",
        "text": "IntelliSOFT has established a consortium known as the Uwezo wa Dijiti Kenya (UWADI-KE) which is an acronym in Swahili that literally translates to “Capability of digital”. The consortium consists of the University of Nairobi’s Department of Computing and Informatics and AuraSafira."
      },
      {
        "type": "text",
        "text": "Centered on inclusive innovation that aims to leave no one behind, at IntelliSOFT,we are committed to ensuring that our products and services are accessible to people with disabilities (PWDs) including those with impared vision. To improve inclusivity and accessibility for people with disabilities, IntelliSOFT is working with the University of Nairobi and the Kenya Society for the Blind to create a Learning Management System (LMS) that can merge technical solutions, accessibility guidelines, and universal design."
      },
      {
        "type": "text",
        "text": "The UWADI-KE initiative places great emphasis on accessibility and digital inclusion for PWDs, and aims to offer a platform for conversation and co-creation. UWADI-KE encourages the practical application of the digital principles, with particular emphasis on the first principle: Design with the user .This is intended to provide improved project development and implementation information for tools and systems that include PWDs, ultimately promoting inclusion."
      }
    ],
    "dateLabel": "31 October 2022"
  },
  {
    "slug": "world-polio-day-2022",
    "title": "World Polio Day 2022: The Road to Polio Eradication",
    "category": "Article",
    "topic": "Awareness day",
    "country": "Global",
    "date": "2022-10-24",
    "readMinutes": 3,
    "excerpt": "In 1988, the World Health Assembly resolved to eradicate polio worldwide by 2000. However, only 2 of the 3 wild poliovirus (WPV) strains have been eradicated.",
    "image": {
      "url": "/images/news/world-polio-day-2022.webp",
      "alternativeText": "World Polio Day 2022: The Road to Polio Eradication"
    },
    "body": [
      {
        "type": "text",
        "text": "In 1988, the World Health Assembly resolved to eradicate polio worldwide by 2000. However, only 2 of the 3 wild poliovirus (WPV) strains have been eradicated."
      },
      {
        "type": "text",
        "text": "To eradicate polio, every child in every household must be vaccinated against the disease. This requires a high level of political will and commitment, as well as continued support from donors and partners. Prevention of diseases is accomplished by vaccination, and this is especially true for polio, which has no cure. However, eradication can only be achieved with the right approach and necessary resources."
      },
      {
        "type": "text",
        "text": "Polio, a highly infectious viral disease that can result in paralysis, disability and death, mainly affects young children under 5 years old. Currently, polio is endemic in only 2 countries: Afghanistan and Pakistan."
      },
      {
        "type": "text",
        "text": "The Covid-19 pandemic has changed the international environment within which humankind operates, making it possible, now more than ever, to eradicate diseases such as polio. We saw the vigilance of health authorities during the Covid 19 pandemic, which helped prevent outbreaks. This can be replicated for other diseases. The adaptation of digital solutions to tackle Coronavirus was also paramount in curbing misinformation about the virus and the controversial vaccine. These methods have equally been adapted for other communicable diseases such as influenza. We are now able to track the progress of the virus in real time and determine its spread, thus allowing us to better plan vaccination campaigns. In addition, we can monitor the effectiveness of these campaigns by comparing them with each other. This will allow us to determine whether there is a need for additional immunization efforts or if we should focus on other areas."
      },
      {
        "type": "text",
        "text": "One way to eradicate polio would be by tracking routine immunization.The tracking of routine immunization has been a major breakthrough in the fight against polio. In Pakistan, this method was employed to identify areas where children were not receiving their vaccines. This allowed health workers to reach out to these communities and ensure that they were immunized properly."
      },
      {
        "type": "text",
        "text": "At IntelliSOFT, we offer bespoke digital health data tools that can be adapted for tracking polio vaccine records in real time to determine its spread, thus allowing us to better plan vaccination campaigns. In addition, we can monitor the effectiveness of these campaigns by comparing them with other digital vaccine records."
      },
      {
        "type": "text",
        "text": "The second method of eradicating polio is by monitoring the spread of the virus. This method is also essential in eradication efforts because it allows health workers and scientists to identify areas where there are large amounts of people infected with polio. By identifying these areas, they can be targeted for vaccination campaigns that will hopefully eliminate the disease from those regions."
      },
      {
        "type": "text",
        "text": "IntelliSOFT’s digital services can be used in the fight against polio to enable tracking of children who were not present at their vaccination sessions, improving the quality of data to allow for better monitoring and evaluation, and reducing the cost of running campaigns while also providing additional information on where the nearest vaccination centers are located."
      },
      {
        "type": "text",
        "text": "Adaptation of standard-based digital solutions in the fight against polio can have positive impacts such as enabling tracking of children who were not present at their vaccination sessions, improving the quality of data to allow for better monitoring and evaluation, and reducing the cost of running campaigns while also providing additional information on where the nearest vaccination centers are located."
      },
      {
        "type": "text",
        "text": "Adopting immunization registries can refine the quality and reliability of vaccination data, as well as data accessibility and use at all levels of the health system within country governments while also reducing the time spent on data analysis and reporting. They can also help countries to better understand the status of their immunization programs, including identifying gaps and bottlenecks in service delivery, monitoring coverage levels over time, and evaluating program performance against targets. They can also provide a platform for collecting data on vaccination campaigns and other forms of supplementary immunization activities that are not routinely reported through routine systems. Immunization registries are a powerful tool that can be used to improve vaccine delivery and increase immunization coverage and aid in the eradication of polio."
      }
    ],
    "dateLabel": "24 October 2022"
  }
];
