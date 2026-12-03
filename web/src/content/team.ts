import type { Media, TeamMember, TeamPage } from "@/types/content";

const photo = (file: string, name: string): Media => ({ url: `/images/team/${file}.webp`, alternativeText: name });
/** A member with a portrait in public/images/team (file name without .webp). */
const person = (name: string, role: string, file: string): TeamMember => ({ name, role, photo: photo(file, name) });

// Fallback for Strapi `team-page`. Names and roles read from the design; check spellings and roles with the client.
export const fallbackTeamPage: TeamPage = {
  seo: {
    metaTitle: "Our Team | IntelliSOFT Consulting",
    metaDescription:
      "Meet the people behind IntelliSOFT's systems: senior management, corporate services, engineering and design, business analysis and project delivery.",
  },
  eyebrow: "Our team",
  heading: "The people behind the systems",
  groups: [
    {
      eyebrow: "Leadership",
      heading: "Senior Management and Leadership",
      intro: "The people who set direction and run the company.",
      tone: "white",
      layout: "large",
      members: [
        person("Steven Wanyee Macharia", "CEO & Founder", "steven-macharia"),
        person("Esther Njoroge", "Head of Corporate Services", "esther-njoroge"),
        person("Kenneth Ochieng'", "Head of Digital Interventions, Services and Applications in Health (DISAH)", "kenneth-ochieng"),
        person("Kiragu Ngunya", "Head of Project Management Office", "kiragu-ngunya"),
        person("Dr. Dorah Rioba", "Business Development, Contracts and Grants Manager", "dorah-rioba"),
        person("Dr. Fred Mutisya", "Chief Health AI Officer", "fred-mutisya"),
      ],
    },
    {
      eyebrow: "Corporate services",
      heading: "Keeping the work running",
      intro: "Finance, people, legal, communications and operations.",
      tone: "mist",
      members: [
        person("Abigael Gichana", "Legal Counsel", "abigael-gichana"),
        person("Mercy Wanjama", "Communications & PR Lead", "mercy-wanjama"),
        person("Lynette Awino", "Grants & Finance Accountant", "lynette-awino"),
        person("Virginia Gathigia", "Human Resource Officer", "virginia-gathigia"),
        person("Florah Alindi", "Operations & Logistics Coordinator", "flora-alindi"),
        person("Mishael Mwangi", "Finance Associate", "mishael-mwangi"),
      ],
    },
    {
      eyebrow: "Engineering and design",
      heading: "Building the systems",
      intro: "Software, data, security, quality and design.",
      tone: "white",
      members: [
        person("David Mukungi", "Deputy Technical Manager DISAH", "david-mukungi"),
        person("Mark Wandera", "UI/UX Designer", "mark-wandera"),
        person("Steven Ochieng'", "Digital Health Software Engineer", "steve-ochieng"),
        person("Brian Amolo", "Software Engineer", "brian-amolo"),
        person("Japheth Kiprotich", "Software Engineer", "japheth-kiprotich"),
        person("David Njau", "Backend and Mobile Developer", "davidi-njau"),
        person("Kathrine Ganda", "Associate Research & Innovation Software Engineer, AI/ML", "kathrine-ganda"),
        person("Faith Wachira", "Associate Software Engineer", "faith-wachira"),
        person("Mathew Wahome", "Associate ERP Software Developer", "mathew-wahome"),
        person("Willie Kimani", "Cyber Security Associate", "willie-kimani"),
        person("Peter Oiko", "Data Engineer", "peter-oiko"),
        person("Austin Munene", "Quality Assurance Engineer", "austin-munene"),
        person("Wilson Mutua", "Quality Assurance Engineer", "wilson-mutua"),
        person("Terry Mochire", "Health AI Technical Delivery Lead", "terry-mochire"),
      ],
    },
    {
      eyebrow: "Business analysis",
      heading: "Turning needs into requirements",
      intro: "They map how work happens today and write down what a system must do.",
      tone: "mist",
      members: [
        person("Mercy Kamau", "Business Analyst", "mercy-kamau"),
        person("Jean Kasudi", "Business Analyst", "jean-kasudi"),
        person("Mellissa Akinyi", "Business Analyst", "mellissa-akinyi"),
      ],
    },
    {
      eyebrow: "Project delivery",
      heading: "Getting systems into use",
      intro: "Planning and delivery, from the first workshop to go-live and support.",
      tone: "white",
      members: [
        person("Natalie Wanjiru", "Technical Project Manager", "natalie-wanjiru"),
        person("Chelsea Kariuki", "Associate Technical Project Manager", "chelsea-kariuki"),
        person("Bonface Nzomo", "Associate Technical Project Manager", "bonface-nzomo"),
        person("Eric Maira", "Senior Technical Project Manager, eCHIS", "eric-maira"),
        person("Caleb Njaramba", "Senior Technical Project Manager", "caleb-njaramba"),
      ],
    },
  ],
  ctaEyebrow: "Careers",
  ctaHeading: "Want to work with us?",
  cta: { label: "See careers", url: "/careers", variant: "primary", trackingId: "team_careers" },
};
