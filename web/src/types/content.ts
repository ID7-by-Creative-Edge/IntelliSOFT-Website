/** Shapes mirror the Strapi v5 REST response (flattened, no `attributes`). */

export interface Media {
  url: string;
  alternativeText?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface Cta {
  label: string;
  url: string;
  variant?: "primary" | "outline" | "dark" | "light" | "white";
  trackingId?: string;
}

export interface Seo {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string | null;
  noIndex?: boolean | null;
  shareImage?: Media | null;
}

export interface NavLink {
  label: string;
  url: string;
  /** Pages listed in a drop-down under this link (the link itself still goes to `url`). */
  children?: NavLink[] | null;
}

/** A header item. A heading with a drop-down and no `url` is only a label: it opens its list and goes nowhere. */
export interface HeaderNavLink {
  label: string;
  url?: string | null;
  children?: NavLink[] | null;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  address: string;
  summary: string;
  copyright: string;
  ownership: string;
  logo?: Media | null;
  headerCtas: Cta[];
  navigation: HeaderNavLink[];
  footerColumns: { title: string; links: NavLink[] }[];
  /** The social accounts shown as icons in the footer. */
  socialLinks?: SocialLink[] | null;
}

export type SocialPlatform = "linkedin" | "x" | "facebook" | "instagram" | "youtube";
export interface SocialLink {
  platform: SocialPlatform;
  url: string;
}

export type IconName = "hospital" | "globe" | "records" | "handshake" | "ai";

export interface HeroSlide {
  heading: string;
  body: string;
  image: Media;
}
export interface HeroSliderSection {
  __component: "sections.hero-slider";
  slides: HeroSlide[];
}

export interface Stat {
  value: number;
  suffix?: string | null;
  label: string;
  caption: string;
}
export interface StatsSection {
  __component: "sections.stats";
  heading: string;
  stats: Stat[];
}

/** One country with an active project: a dot on the map. `code` is the ISO 3166-1 alpha-2 code (KE, BW, ...). */
export interface LocationItem {
  name: string;
  code: string;
  headquarters?: boolean | null;
  /** Groups the country list in the panel (e.g. "East Africa"). The headquarters country has none: it is shown on its own. */
  region?: string | null;
  eyebrow?: string | null;
  text?: string | null;
  address?: string | null;
  linkLabel?: string | null;
  linkUrl?: string | null;
}
export interface LocationsSection {
  __component: "sections.locations";
  heading: string;
  legend?: string | null;
  statValue?: string | null;
  statLabel?: string | null;
  statCaption?: string | null;
  locations: LocationItem[];
}

export interface ProblemCard {
  caption: string;
  image: Media;
}
export interface ProblemCardsSection {
  __component: "sections.problem-cards";
  heading: string;
  intro: string;
  cards: ProblemCard[];
}

export interface SolutionItem {
  title: string;
  summary: string;
  description: string;
  link?: Cta | null;
  image: Media;
}
export interface SolutionsSection {
  __component: "sections.solutions";
  heading: string;
  intro: string;
  items: SolutionItem[];
}

export interface AudienceItem {
  title: string;
  description: string;
  icon: IconName;
  /** The page this card opens, e.g. "/who-we-work-with/hospitals-healthcare-providers". */
  url?: string | null;
}
export interface AudiencesSection {
  __component: "sections.audiences";
  heading: string;
  items: AudienceItem[];
  collage: Media;
}

export interface Partner {
  name: string;
  logo?: Media | null;
  url?: string | null;
}
export interface LogoStripSection {
  __component: "sections.logo-strip";
  heading: string;
  partners: Partner[];
}

/** One slide of the feature banner. */
export interface FeatureSlide {
  heading: string;
  body: string;
  icon: IconName;
  cta: Cta;
  poster: Media;
  videoUrl?: string | null;
}

/** The first slide is the section itself; `moreSlides` are the other projects shown after it. */
export interface FeatureBannerSection extends FeatureSlide {
  __component: "sections.feature-banner";
  moreSlides?: FeatureSlide[] | null;
  /** When set, the banner is the home page "Our Work" section: this heading, intro and button frame the slides. */
  sectionHeading?: string | null;
  sectionIntro?: string | null;
  sectionCta?: Cta | null;
}

/** Which small drawn graphic a case-study card shows (see components/work/CaseIllustration.tsx). */
export type IllustrationKind = "connected-information" | "medical-records" | "registry" | "continuity";

export type AudienceSectionKey = "challenge" | "lens" | "help" | "outcomes" | "cases" | "working" | "faq" | "conversation" | "product" | "logos";
/** The little line drawings used on the "Who we work with" pages (see components/audience/AudienceIcon.tsx). */
export type AudienceIconName = "documents" | "workflow" | "network" | "sliders" | "exchange" | "clipboard" | "chart" | "bank" | "target";

export interface InfoCard {
  eyebrow?: string | null;
  title: string;
  text: string;
  icon?: AudienceIconName | null;
}
export interface ConnectionNode {
  title: string;
  subtitle?: string | null;
  highlighted?: boolean | null;
}

/** The sections a case-study story is built from (a Strapi dynamic zone). */
export type StoryBlock =
  | {
      __component: "story.text-block";
      anchor: string;
      navLabel?: string | null;
      eyebrow?: string | null;
      heading: string;
      body: string;
      lead?: boolean | null;
      ruleBelow?: boolean | null;
    }
  | { __component: "story.cards-pair"; cards: InfoCard[] }
  | { __component: "story.connection"; eyebrow?: string | null; nodes: ConnectionNode[]; note?: string | null }
  | {
      __component: "story.bullet-list";
      anchor: string;
      navLabel?: string | null;
      eyebrow?: string | null;
      heading: string;
      intro?: string | null;
      items: { text: string }[];
      footnote?: string | null;
    }
  | { __component: "story.pull-quote"; heading: string; text?: string | null };

/** A link to a long-form article about a project (on another site, or one of ours). */
export interface ArticleLink {
  title: string;
  url: string;
  /** Where it is published, e.g. "Google Developers Blog". */
  source?: string | null;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  ctaLabel: string;
  /** Tag line on cards, e.g. "Kenya · Immunisation & Interoperability". */
  eyebrow?: string | null;
  /** Filter chip this project belongs to, e.g. "Immunisation". */
  category?: string | null;
  country?: string | null;
  featured?: boolean | null;
  /** A project the client has a full written case study for: it also shows under "Case studies" on /work. */
  isCaseStudy?: boolean | null;
  order?: number | null;
  illustration?: IllustrationKind | null;
  cover?: Media | null;
  coverCaption?: string | null;
  gallery?: Media[] | null;
  galleryCaption?: string | null;
  spotlightTitle?: string | null;
  spotlightText?: string | null;
  /** Short text for the card on /work (the design's wording), when the full summary is longer. */
  cardText?: string | null;
  /** Where it happened, as the card shows it: "Kenya", "Six African countries", "7 IGAD member states". */
  region?: string | null;
  /** ISO code of a single country (KE, BW, SS) to show its flag; anything else shows a globe. */
  regionCode?: string | null;
  /** The note on the grey picture block while there is no photo. */
  photoNote?: string | null;
  /** Values the filters on /work match against. */
  filterCountry?: string | null;
  filterSolution?: string | null;
  filterArea?: string | null;
  filterPartner?: string | null;
  /** "Project at a glance" rows. */
  facts?: ContactDetail[] | null;
  story?: StoryBlock[] | null;
  /** A YouTube link; the project page embeds it under the story. */
  videoUrl?: string | null;
  videoTitle?: string | null;
  articleLinks?: ArticleLink[] | null;
  sidebarHeading?: string | null;
  sidebarText?: string | null;
  seo?: Seo | null;
}

/** The teal panel at the top of a "Who we work with" page. `variant` picks the layout: a photo, a network diagram, or a photo + flow. */
export interface AudienceHero {
  variant: "photo" | "network" | "flow";
  eyebrow?: string | null;
  heading: string;
  intro: string;
  ctaLabel?: string | null;
  ctaStyle?: "button" | "link" | null;
  secondaryLabel?: string | null;
  secondaryUrl?: string | null;
  image?: Media | null;
  imageCaption?: string | null;
  chips?: { text: string }[] | null;
  panelEyebrow?: string | null;
  panelHeading?: string | null;
  panelNodes?: ConnectionNode[] | null;
  panelNote?: string | null;
  calloutText?: string | null;
}
export interface AudienceBlock {
  eyebrow?: string | null;
  heading: string;
  text?: string | null;
  note?: string | null;
  ctaLabel?: string | null;
  image?: Media | null;
  imageCaption?: string | null;
  items?: InfoCard[] | null;
}
export interface AudienceLens extends Omit<AudienceBlock, "note" | "ctaLabel" | "image" | "imageCaption"> {
  journeyEyebrow?: string | null;
  journeySteps: { text: string }[];
  journeyNote?: string | null;
}
export interface RelatedCase {
  caseStudy?: CaseStudy | null;
  /** The "why this is relevant" line shown on the card (left empty, the box is not shown). */
  relevance?: string | null;
  /** Text for the card in place of the project's own summary. */
  blurb?: string | null;
  linkLabel?: string | null;
}
export interface AudiencePage {
  slug: string;
  title: string;
  order?: number | null;
  seo?: Seo | null;
  hero: AudienceHero;
  challenge: AudienceBlock;
  lens: AudienceLens;
  help: AudienceBlock;
  outcomes: AudienceBlock;
  cases: AudienceBlock;
  relatedCases?: RelatedCase[] | null;
  working: AudienceBlock;
  faq: AudienceBlock;
  conversation: AudienceBlock;
  /** Order of the sections under the hero, for pages whose design differs from the usual order. */
  sectionOrder?: AudienceSectionKey[] | null;
  /** "Product in use": a heading and a pair of pictures (used by the Development partners page). */
  showcase?: AudienceShowcase | null;
  /** A grid of partner logos, picked by name from the home page's logo strip. */
  logos?: AudienceLogos | null;
  /** Label of the big message box in the form. */
  messageLabel?: string | null;
  formNote?: string | null;
}

/** Copy for the /work page (the list of case studies). */
export interface CaseStudiesPage {
  seo: Seo;
  eyebrow?: string | null;
  heading: string;
  intro: string;
  listEyebrow?: string | null;
  listHeading: string;
  bandEyebrow?: string | null;
  bandHeading: string;
  bandText?: string | null;
  bandCta?: Cta | null;
  /** label = title, value = text */
  bandItems?: ContactDetail[] | null;
  ctaEyebrow?: string | null;
  ctaHeading: string;
  ctaText?: string | null;
  cta: Cta;
  /** The second button next to the call to action ("Submit RFP"). */
  ctaSecondary?: Cta | null;
  filterLabel?: string | null;
  selectionNote?: string | null;
  /** "50+" in "Showing 1-12 of 50+ projects". */
  totalLabel?: string | null;
}
export interface CaseStudiesSection {
  __component: "sections.case-studies";
  heading: string;
  intro: string;
  caseStudies: CaseStudy[];
  cta: Cta;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  organisation: string;
  avatar?: Media | null;
}
export interface TestimonialsSection {
  __component: "sections.testimonials";
  heading: string;
  items: Testimonial[];
}

export interface RecognitionItem {
  title: string;
  detail?: string | null;
  url?: string | null;
}
export interface RecognitionSection {
  __component: "sections.recognition";
  eyebrow?: string | null;
  heading: string;
  items: RecognitionItem[];
}

export interface NewsItem {
  title: string;
  category: "News" | "Article" | "Event";
  meta?: string | null;
  excerpt?: string | null;
  url: string;
  image?: Media | null;
}
/** The first item is the large one on the left; the rest form the list beside it. */
export interface NewsSection {
  __component: "sections.news";
  eyebrow?: string | null;
  heading: string;
  intro?: string | null;
  cta: Cta;
  items: NewsItem[];
}

export interface ClosingCtaSection {
  __component: "sections.closing-cta";
  eyebrow?: string | null;
  heading: string;
  text?: string | null;
  cta: Cta;
}

export type Section =
  | HeroSliderSection
  | StatsSection
  | LocationsSection
  | ProblemCardsSection
  | SolutionsSection
  | AudiencesSection
  | LogoStripSection
  | FeatureBannerSection
  | CaseStudiesSection
  | TestimonialsSection
  | RecognitionSection
  | NewsSection
  | ClosingCtaSection;

export interface Homepage {
  seo: Seo;
  sections: Section[];
}

export interface ContactDetail {
  label: string;
  value: string;
}
export type FormFieldKey = "name" | "phone" | "email" | "organisation" | "role" | "country" | "source" | "message";

export interface FormField {
  key: FormFieldKey;
  label: string;
  placeholder?: string | null;
  hidden?: boolean | null;
  options?: { label: string }[] | null;
}

export interface ContactPage {
  seo: Seo;
  heading: string;
  intro: string;
  /** What the map searches for, e.g. "IntelliSOFT Consulting, One Padmore Place, Nairobi". */
  mapQuery: string;
  details: ContactDetail[];
  submitLabel: string;
  footnote?: string | null;
  /** The optional blocks below fall back to the bundled copy when left empty in the CMS. */
  locationHeading?: string | null;
  formHeading?: string | null;
  formIntro?: string | null;
  rfpBadge?: string | null;
  rfpHeading?: string | null;
  rfpIntro?: string | null;
  rfpItems?: { text: string }[] | null;
  rfpNote?: string | null;
  rfpEmailHeading?: string | null;
  rfpEmailText?: string | null;
  rfpEmail?: string | null;
  rfpEmailFoot?: string | null;
  faqHeading?: string | null;
  /** label = question, value = answer */
  faqs?: ContactDetail[] | null;
  /** CMS-managed form field definitions; falls back to hardcoded config when empty. */
  formFields?: FormField[] | null;
}

export interface SiteContent {
  settings: SiteSettings;
  homepage: Homepage;
}

/** The /solutions page: five layers, each with what we do and a piece of featured work, then "Find the right solution". */
export type SolutionIconName = "home" | "facility" | "network" | "trend" | "shield" | "bank" | "globe" | "hospital" | "pulse";

export interface SolutionLayer {
  /** Anchor on the page (/solutions#national-systems). */
  slug: string;
  name: string;
  icon: SolutionIconName;
  heading: string;
  intro: string;
  /** The solutions in this layer, each linking to its own page (/solutions/[slug]), where its projects are shown. */
  whatWeDo: { text: string; url?: string | null }[];
  /** Where the "Learn More" button goes (the solution's own page). The button is hidden while this is empty. */
  learnMoreUrl?: string | null;
  /** One line per project (separate lines with a line break). */
  featuredTitle: string;
  featuredCategory?: string | null;
  featuredCaption?: string | null;
  featuredUrl?: string | null;
  featuredLabel?: string | null;
  /** A photo, or (when empty) the dark "conceptual flow" card built from `flowSteps`. */
  featuredImage?: Media | null;
  flowSteps?: { text: string }[] | null;
  flowCaption?: string | null;
}

export interface SolutionContextCard {
  icon: SolutionIconName;
  title: string;
  text: string;
  linkLabel?: string | null;
  linkUrl?: string | null;
}

export interface SolutionsPage {
  seo: Seo;
  eyebrow?: string | null;
  heading: string;
  intro: string;
  layersLabel?: string | null;
  layers: SolutionLayer[];
  findEyebrow?: string | null;
  findHeading: string;
  findText?: string | null;
  findCta?: Cta | null;
  findCards?: SolutionContextCard[] | null;
}

/** The /about page. Text fields marked "paragraphs" use a blank line between paragraphs. */
export type AboutIconName = "check" | "plus" | "sprout" | "stethoscope" | "people" | "refresh";

export interface AboutValue {
  icon: AboutIconName;
  title: string;
  text: string;
  practice?: string | null;
}
export interface AboutPerson {
  name: string;
  title?: string | null;
  bio?: string | null;
  photo?: Media | null;
  /** Wording on the grey placeholder shown while there is no photo. */
  slotText?: string | null;
  slotNote?: string | null;
}
export interface AboutAward {
  /** The short label in the list. */
  name: string;
  /** The year, shown above the heading. */
  year?: string | null;
  /** The heading over the text when it differs from `name`. */
  heading?: string | null;
  /** The client's text; blank lines split paragraphs and [words](url) is a link. */
  text?: string | null;
  image?: Media | null;
  /** The wide card at the start of the row. */
  featured?: boolean | null;
}

export interface AboutPage {
  seo: Seo;
  heroEyebrow?: string | null;
  heroHeading: string;
  heroIntro: string;
  heroCtaLabel?: string | null;
  heroCtaUrl?: string | null;
  heroImage?: Media | null;
  heroCaption?: string | null;
  storyEyebrow?: string | null;
  storyHeading: string;
  storyStat?: string | null;
  storyStatText?: string | null;
  /** paragraphs */
  storyText?: string | null;
  missionLabel?: string | null;
  missionText?: string | null;
  visionLabel?: string | null;
  visionText?: string | null;
  valuesEyebrow?: string | null;
  valuesHeading?: string | null;
  valuesNote?: string | null;
  values?: AboutValue[] | null;
  whyEyebrow?: string | null;
  whyHeading?: string | null;
  whyText?: string | null;
  whyPoints?: { title: string; text?: string | null }[] | null;
  teamEyebrow?: string | null;
  teamHeading?: string | null;
  founderLabel?: string | null;
  founderName?: string | null;
  founderIntro?: string | null;
  founderText?: string | null;
  founderNote?: string | null;
  founderPhoto?: Media | null;
  founderSlotText?: string | null;
  founderSlotNote?: string | null;
  leadershipHeading?: string | null;
  leadershipNote?: string | null;
  leaders?: AboutPerson[] | null;
  disciplinesHeading?: string | null;
  disciplinesText?: string | null;
  disciplinesNote?: string | null;
  disciplinesCta?: Cta | null;
  awardsEyebrow?: string | null;
  awardsHeading?: string | null;
  awards?: AboutAward[] | null;
  awardsNote?: string | null;
  partnersEyebrow?: string | null;
  partnersHeading?: string | null;
  ctaEyebrow?: string | null;
  ctaHeading: string;
  ctaText?: string | null;
  cta: Cta;
}

/** The /careers page. */
export interface CareersCard {
  icon: "pulse" | "globe" | "code";
  title: string;
  text: string;
}
/** A short card on the AI in Health page ("How we build AI responsibly"). */
export interface AiCard {
  title: string;
  text: string;
}

/** One AI project on the AI in Health page. The link is left out until the project has a page of its own. */
export interface AiProject {
  tag: string;
  client: string;
  title: string;
  text: string;
  image?: Media | null;
  url?: string | null;
}

/** /ai-in-health: the hero with a demo video, how we build AI, the projects running today, questions and a call to action. */
export interface AiHealthPage {
  seo: Seo;
  eyebrow?: string | null;
  heading: string;
  intro?: string | null;
  cta: Cta;
  /** The demo video: a YouTube link or a video file. Without it the poster and the demo button are hidden. */
  videoUrl?: string | null;
  videoButtonLabel?: string | null;
  poster?: Media | null;
  posterCaption?: string | null;
  approachEyebrow?: string | null;
  approachHeading: string;
  approachCards: AiCard[];
  workEyebrow?: string | null;
  workHeading: string;
  workCta?: Cta | null;
  projects: AiProject[];
  faqEyebrow?: string | null;
  faqHeading: string;
  faqs: ContactDetail[];
  ctaEyebrow?: string | null;
  ctaHeading: string;
  ctaPrimary: Cta;
  ctaSecondary?: Cta | null;
}

/** A heading and an optional line under it: a "what we deliver" card or one step of an implementation. */
export interface SolutionLink {
  title: string;
  text?: string | null;
  url: string;
}

export interface SolutionCard {
  title: string;
  text?: string | null;
}

export interface SolutionQuote {
  quote: string;
  name: string;
  role: string;
}

/**
 * One page under /solutions/[slug] (Community Health, eHospital...). Every section after the hero is optional and
 * shows only when it has content, always in this order: problem, deliver, steps, projects, quotes, questions.
 */
export interface SolutionPage {
  slug: string;
  /** The page name used in the breadcrumb and the tab title, e.g. "Community health systems". */
  title: string;
  seo?: Seo | null;
  eyebrow?: string | null;
  /** The category this solution belongs to, shown in the breadcrumb ("Solutions / Facility systems / eHospital"). */
  parentTitle?: string | null;
  parentUrl?: string | null;
  heading: string;
  intro?: string | null;
  cta: Cta;
  ctaSecondary?: Cta | null;
  /** Short facts under the buttons, e.g. "Powered by Bahmni". */
  badges?: { text: string }[] | null;
  image?: Media | null;
  problemEyebrow?: string | null;
  problemHeading?: string | null;
  problemText?: string | null;
  /** On a category page: the solutions in the category, each linking to its own page. */
  solutionsEyebrow?: string | null;
  solutionsHeading?: string | null;
  solutions?: SolutionLink[] | null;
  deliverEyebrow?: string | null;
  deliverHeading?: string | null;
  /** Cards. With a line of text each they show as full cards, without as plain labels. */
  deliver?: SolutionCard[] | null;
  stepsEyebrow?: string | null;
  stepsHeading?: string | null;
  steps?: SolutionCard[] | null;
  projectsEyebrow?: string | null;
  projectsHeading?: string | null;
  projectsCta?: Cta | null;
  projectLinkLabel?: string | null;
  projects?: AiProject[] | null;
  quotes?: SolutionQuote[] | null;
  faqEyebrow?: string | null;
  faqHeading?: string | null;
  faqs?: ContactDetail[] | null;
  closeEyebrow?: string | null;
  closeHeading: string;
  closeText?: string | null;
  closeCta: Cta;
  closeCtaSecondary?: Cta | null;
}

export type ArticleCategory = "News" | "Article" | "Event";

/** One piece of an article's body. Which fields apply depends on `type`; the rest are left empty. */
export interface ArticleBlock {
  type: "heading" | "subheading" | "text" | "list" | "quote" | "stat" | "image" | "cta";
  /** heading: a section heading (it also appears in "On this page"). subheading: a heading that does not. text: paragraphs (a blank line starts a new one). list: a bulleted list, one item per line. quote: the quote. stat: the line beside the number. */
  text?: string | null;
  /** quote: who said it. image: the caption. */
  caption?: string | null;
  /** stat: the big number, e.g. "25,821". */
  value?: string | null;
  image?: Media | null;
  cta?: Cta | null;
}

/** A news item, article or event recap, listed on /insights. It gets its own page at /insights/[slug] once it has a body. */
export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  /** Replaces the category in the little tag, e.g. "Recognition" on a news item. */
  tagLabel?: string | null;
  topic?: string | null;
  country?: string | null;
  /** ISO date (2026-07-01): what the list sorts by. */
  date: string;
  /** What shows instead of the full date, e.g. "July 2026" or "2026". */
  dateLabel?: string | null;
  readMinutes?: number | null;
  /** Puts the item in the featured block at the top of /insights: 1 is the large story, 2 to 5 the "Latest" list, in that order. */
  featuredRank?: number | null;
  /** Extra words on the card's meta line, e.g. "Event recap". */
  meta?: string | null;
  excerpt?: string | null;
  /** The card's link text. Defaults to "Read more". */
  linkLabel?: string | null;
  image?: Media | null;
  imageCaption?: string | null;
  author?: string | null;
  updated?: string | null;
  tags?: { text: string }[] | null;
  /** Without a body the item shows in the list but has no page of its own. */
  body?: ArticleBlock[] | null;
  /** For a news item about one of our projects that has no story page: the slug of its case study under /work. The card links there. */
  caseStudySlug?: string | null;
}

export interface Publication {
  title: string;
  text: string;
  fileType?: string | null;
  /** The document to download. The card shows no download arrow until this is set. */
  url?: string | null;
}

/** /insights: the words around the list. The articles themselves are separate entries. */
export interface InsightsPage {
  seo: Seo;
  eyebrow?: string | null;
  heading: string;
  intro?: string | null;
  latestLabel?: string | null;
  allHeading?: string | null;
  publicationsEyebrow?: string | null;
  publicationsText?: string | null;
  publications?: Publication[] | null;
  newsletterEyebrow?: string | null;
  newsletterHeading: string;
  /** The band at the foot of each article. */
  articleNewsletterEyebrow?: string | null;
  articleNewsletterHeading: string;
}

export interface CareersPage {
  seo: Seo;
  eyebrow?: string | null;
  heading: string;
  intro?: string | null;
  /** The button to the external careers portal; without a link, no button is shown. */
  ctaLabel?: string | null;
  ctaUrl?: string | null;
  whyEyebrow?: string | null;
  whyHeading?: string | null;
  whyText?: string | null;
  whyCards?: CareersCard[] | null;
  rolesEyebrow?: string | null;
  rolesHeading?: string | null;
  rolesText?: string | null;
  /** Small heading on the card that holds the portal button. */
  rolesCardHeading?: string | null;
}

/** A legal page such as the Terms of Use: numbered sections with a table of contents. */
export interface LegalSection {
  title: string;
  body: string;
}
export interface LegalPage {
  slug: string;
  title: string;
  eyebrow?: string | null;
  intro?: string | null;
  seo?: Seo | null;
  sections: LegalSection[];
  questionsLabel?: string | null;
  questionsEmail?: string | null;
}

/** The /team page: people in groups. A member without a photo shows their initials. */
export interface TeamMember {
  name: string;
  role?: string | null;
  photo?: Media | null;
}
export interface TeamGroup {
  eyebrow?: string | null;
  heading: string;
  intro?: string | null;
  tone?: "white" | "mist" | null;
  layout?: "standard" | "large" | null;
  members: TeamMember[];
}
export interface TeamPage {
  seo: Seo;
  eyebrow?: string | null;
  heading: string;
  groups: TeamGroup[];
  ctaEyebrow?: string | null;
  ctaHeading?: string | null;
  cta?: Cta | null;
}

export interface AudienceShowcase {
  eyebrow?: string | null;
  heading: string;
  text?: string | null;
  items?: { image?: Media | null; title?: string | null; caption?: string | null }[] | null;
}
export interface AudienceLogos {
  eyebrow?: string | null;
  heading: string;
  names?: { text: string }[] | null;
}
