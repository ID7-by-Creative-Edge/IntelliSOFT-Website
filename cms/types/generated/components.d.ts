import type { Schema, Struct } from '@strapi/strapi';

export interface AboutAward extends Struct.ComponentSchema {
  collectionName: 'components_about_awards';
  info: {
    displayName: 'Award';
    icon: 'crown';
  };
  attributes: {
    featured: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.String;
  };
}

export interface AboutPerson extends Struct.ComponentSchema {
  collectionName: 'components_about_people';
  info: {
    displayName: 'Person';
    icon: 'user';
  };
  attributes: {
    bio: Schema.Attribute.Text;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Media<'images'>;
    slotNote: Schema.Attribute.String;
    slotText: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutPoint extends Struct.ComponentSchema {
  collectionName: 'components_about_points';
  info: {
    displayName: 'Point';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutValue extends Struct.ComponentSchema {
  collectionName: 'components_about_values';
  info: {
    displayName: 'Value';
    icon: 'heart';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      ['check', 'plus', 'sprout', 'stethoscope', 'people', 'refresh']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'check'>;
    practice: Schema.Attribute.Text;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AiCard extends Struct.ComponentSchema {
  collectionName: 'components_ai_cards';
  info: {
    displayName: 'AI card';
    icon: 'shield';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AiProject extends Struct.ComponentSchema {
  collectionName: 'components_ai_projects';
  info: {
    displayName: 'AI project';
    icon: 'bulb';
  };
  attributes: {
    client: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    tag: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ArticleBlock extends Struct.ComponentSchema {
  collectionName: 'components_article_blocks';
  info: {
    description: 'One piece of an article. Pick the type, then fill the fields that type uses.';
    displayName: 'Article block';
    icon: 'align-left';
  };
  attributes: {
    caption: Schema.Attribute.String;
    cta: Schema.Attribute.Component<'shared.cta', false>;
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
    type: Schema.Attribute.Enumeration<
      ['heading', 'subheading', 'text', 'list', 'quote', 'stat', 'image', 'cta']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'text'>;
    value: Schema.Attribute.String;
  };
}

export interface ArticlePublication extends Struct.ComponentSchema {
  collectionName: 'components_article_publications';
  info: {
    displayName: 'Publication';
    icon: 'file';
  };
  attributes: {
    fileType: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface AudienceBlock extends Struct.ComponentSchema {
  collectionName: 'components_audience_blocks';
  info: {
    description: 'An eyebrow, heading and intro text, plus a list of cards. Used for most sections of the page.';
    displayName: 'Page section';
    icon: 'align-left';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    imageCaption: Schema.Attribute.String;
    items: Schema.Attribute.Component<'items.info-card', true>;
    note: Schema.Attribute.Text;
    text: Schema.Attribute.Text;
  };
}

export interface AudienceHero extends Struct.ComponentSchema {
  collectionName: 'components_audience_heroes';
  info: {
    description: 'The teal panel at the top of the page. The layout decides which of the extra fields are used.';
    displayName: 'Intro (hero)';
    icon: 'layout';
  };
  attributes: {
    calloutText: Schema.Attribute.Text;
    chips: Schema.Attribute.Component<'items.bullet', true>;
    ctaLabel: Schema.Attribute.String;
    ctaStyle: Schema.Attribute.Enumeration<['button', 'link']> &
      Schema.Attribute.DefaultTo<'button'>;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    imageCaption: Schema.Attribute.String;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    panelEyebrow: Schema.Attribute.String;
    panelHeading: Schema.Attribute.String;
    panelNodes: Schema.Attribute.Component<'items.connection-node', true>;
    panelNote: Schema.Attribute.String;
    secondaryLabel: Schema.Attribute.String;
    secondaryUrl: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<['photo', 'network', 'flow']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'photo'>;
  };
}

export interface AudienceLens extends Struct.ComponentSchema {
  collectionName: 'components_audience_lenses';
  info: {
    description: 'A section with the dark "journey" panel (a row of steps with arrows) above three short columns.';
    displayName: 'Solution lens (with journey)';
    icon: 'road';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'items.info-card', true>;
    journeyEyebrow: Schema.Attribute.String;
    journeyNote: Schema.Attribute.String;
    journeySteps: Schema.Attribute.Component<'items.bullet', true> &
      Schema.Attribute.Required;
    text: Schema.Attribute.Text;
  };
}

export interface AudienceLogos extends Struct.ComponentSchema {
  collectionName: 'components_audience_logos';
  info: {
    displayName: 'Partner logos';
    icon: 'grid';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    names: Schema.Attribute.Component<'items.bullet', true>;
  };
}

export interface AudienceShowcase extends Struct.ComponentSchema {
  collectionName: 'components_audience_showcases';
  info: {
    displayName: 'Showcase';
    icon: 'picture';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'items.showcase-item', true>;
    text: Schema.Attribute.Text;
  };
}

export interface CareersCard extends Struct.ComponentSchema {
  collectionName: 'components_careers_cards';
  info: {
    displayName: 'Reason card';
    icon: 'heart';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<['pulse', 'globe', 'code']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'pulse'>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CareersSlot extends Struct.ComponentSchema {
  collectionName: 'components_careers_slots';
  info: {
    displayName: 'Photo slot';
    icon: 'picture';
  };
  attributes: {
    note: Schema.Attribute.String;
    photo: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ItemsArticleLink extends Struct.ComponentSchema {
  collectionName: 'components_items_article_links';
  info: {
    displayName: 'Article link';
    icon: 'link';
  };
  attributes: {
    source: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ItemsAudienceItem extends Struct.ComponentSchema {
  collectionName: 'components_items_audience_items';
  info: {
    displayName: 'Audience item';
    icon: 'user';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      ['hospital', 'globe', 'records', 'handshake', 'ai']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'hospital'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ItemsBullet extends Struct.ComponentSchema {
  collectionName: 'components_items_bullets';
  info: {
    displayName: 'Bullet';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ItemsConnectionNode extends Struct.ComponentSchema {
  collectionName: 'components_items_connection_nodes';
  info: {
    displayName: 'Connection node';
    icon: 'link';
  };
  attributes: {
    highlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ItemsFeatureSlide extends Struct.ComponentSchema {
  collectionName: 'components_items_feature_slides';
  info: {
    displayName: 'Feature slide';
    icon: 'monitor';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    cta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      ['hospital', 'globe', 'records', 'handshake', 'ai']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'records'>;
    poster: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    videoUrl: Schema.Attribute.String;
  };
}

export interface ItemsHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_items_hero_slides';
  info: {
    displayName: 'Hero slide';
    icon: 'picture';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface ItemsInfoCard extends Struct.ComponentSchema {
  collectionName: 'components_items_info_cards';
  info: {
    displayName: 'Info card';
    icon: 'information';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    icon: Schema.Attribute.Enumeration<
      [
        'documents',
        'workflow',
        'network',
        'sliders',
        'exchange',
        'clipboard',
        'chart',
        'bank',
        'target',
      ]
    >;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ItemsLocation extends Struct.ComponentSchema {
  collectionName: 'components_items_locations';
  info: {
    description: 'A country with an active project, shown as a dot on the map';
    displayName: 'Location';
    icon: 'pinMap';
  };
  attributes: {
    address: Schema.Attribute.Text;
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 2;
        minLength: 2;
      }>;
    eyebrow: Schema.Attribute.String;
    headquarters: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    linkLabel: Schema.Attribute.String;
    linkUrl: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    region: Schema.Attribute.String;
    text: Schema.Attribute.Text;
  };
}

export interface ItemsNewsItem extends Struct.ComponentSchema {
  collectionName: 'components_items_news_items';
  info: {
    displayName: 'News item';
    icon: 'newspaper';
  };
  attributes: {
    category: Schema.Attribute.Enumeration<['News', 'Article', 'Event']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'News'>;
    excerpt: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    meta: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ItemsPartner extends Struct.ComponentSchema {
  collectionName: 'components_items_partners';
  info: {
    displayName: 'Partner';
    icon: 'handHeart';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ItemsProblemCard extends Struct.ComponentSchema {
  collectionName: 'components_items_problem_cards';
  info: {
    displayName: 'Problem card';
    icon: 'picture';
  };
  attributes: {
    caption: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface ItemsRecognitionItem extends Struct.ComponentSchema {
  collectionName: 'components_items_recognition_items';
  info: {
    displayName: 'Recognition item';
    icon: 'medal';
  };
  attributes: {
    detail: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ItemsRelatedCase extends Struct.ComponentSchema {
  collectionName: 'components_items_related_cases';
  info: {
    displayName: 'Related case study';
    icon: 'briefcase';
  };
  attributes: {
    blurb: Schema.Attribute.Text;
    caseStudy: Schema.Attribute.Relation<
      'oneToOne',
      'api::case-study.case-study'
    >;
    linkLabel: Schema.Attribute.String;
    relevance: Schema.Attribute.Text;
  };
}

export interface ItemsShowcaseItem extends Struct.ComponentSchema {
  collectionName: 'components_items_showcase_items';
  info: {
    displayName: 'Showcase item';
    icon: 'picture';
  };
  attributes: {
    caption: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface ItemsSolutionItem extends Struct.ComponentSchema {
  collectionName: 'components_items_solution_items';
  info: {
    displayName: 'Solution item';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    link: Schema.Attribute.Component<'shared.cta', false>;
    summary: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ItemsSolutionLink extends Struct.ComponentSchema {
  collectionName: 'components_items_solution_links';
  info: {
    displayName: 'Solution link';
    icon: 'link';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ItemsTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_items_testimonials';
  info: {
    displayName: 'Testimonial';
    icon: 'quote';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    organisation: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LegalSection extends Struct.ComponentSchema {
  collectionName: 'components_legal_sections';
  info: {
    displayName: 'Section';
    icon: 'file';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsAudiences extends Struct.ComponentSchema {
  collectionName: 'components_sections_audiencess';
  info: {
    displayName: 'Audiences';
    icon: 'user';
  };
  attributes: {
    collage: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'items.audience-item', true> &
      Schema.Attribute.Required;
  };
}

export interface SectionsCaseStudies extends Struct.ComponentSchema {
  collectionName: 'components_sections_case_studiess';
  info: {
    displayName: 'Case studies';
    icon: 'briefcase';
  };
  attributes: {
    caseStudies: Schema.Attribute.Relation<
      'manyToMany',
      'api::case-study.case-study'
    >;
    cta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SectionsClosingCta extends Struct.ComponentSchema {
  collectionName: 'components_sections_closing_ctas';
  info: {
    displayName: 'Closing call to action';
    icon: 'cursor';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.String;
  };
}

export interface SectionsFeatureBanner extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_banners';
  info: {
    displayName: 'Feature banner';
    icon: 'monitor';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    cta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      ['hospital', 'globe', 'records', 'handshake', 'ai']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'ai'>;
    moreSlides: Schema.Attribute.Component<'items.feature-slide', true>;
    poster: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    sectionCta: Schema.Attribute.Component<'shared.cta', false>;
    sectionHeading: Schema.Attribute.String;
    sectionIntro: Schema.Attribute.Text;
    videoUrl: Schema.Attribute.String;
  };
}

export interface SectionsHeroSlider extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero_sliders';
  info: {
    displayName: 'Hero slider';
    icon: 'slideshow';
  };
  attributes: {
    slides: Schema.Attribute.Component<'items.hero-slide', true> &
      Schema.Attribute.Required;
  };
}

export interface SectionsLeadForm extends Struct.ComponentSchema {
  collectionName: 'components_sections_lead_forms';
  info: {
    displayName: 'Lead form';
    icon: 'envelop';
  };
  attributes: {
    footnote: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.String & Schema.Attribute.Required;
    submitLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Send a message'>;
  };
}

export interface SectionsLocations extends Struct.ComponentSchema {
  collectionName: 'components_sections_locations';
  info: {
    description: 'The world map: where we work';
    displayName: 'Locations map';
    icon: 'earth';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    legend: Schema.Attribute.String;
    locations: Schema.Attribute.Component<'items.location', true> &
      Schema.Attribute.Required;
    statCaption: Schema.Attribute.String;
    statLabel: Schema.Attribute.String;
    statValue: Schema.Attribute.String;
  };
}

export interface SectionsLogoStrip extends Struct.ComponentSchema {
  collectionName: 'components_sections_logo_strips';
  info: {
    displayName: 'Logo strip';
    icon: 'handHeart';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    partners: Schema.Attribute.Component<'items.partner', true> &
      Schema.Attribute.Required;
  };
}

export interface SectionsNews extends Struct.ComponentSchema {
  collectionName: 'components_sections_news';
  info: {
    displayName: 'News and insights';
    icon: 'newspaper';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.String;
    items: Schema.Attribute.Component<'items.news-item', true> &
      Schema.Attribute.Required;
  };
}

export interface SectionsProblemCards extends Struct.ComponentSchema {
  collectionName: 'components_sections_problem_cardss';
  info: {
    displayName: 'Problem cards';
    icon: 'grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'items.problem-card', true> &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SectionsRecognition extends Struct.ComponentSchema {
  collectionName: 'components_sections_recognitions';
  info: {
    displayName: 'Recognition';
    icon: 'medal';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'items.recognition-item', true> &
      Schema.Attribute.Required;
  };
}

export interface SectionsSolutions extends Struct.ComponentSchema {
  collectionName: 'components_sections_solutionss';
  info: {
    displayName: 'Solutions carousel';
    icon: 'apps';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'items.solution-item', true> &
      Schema.Attribute.Required;
  };
}

export interface SectionsStats extends Struct.ComponentSchema {
  collectionName: 'components_sections_statss';
  info: {
    displayName: 'Stats';
    icon: 'chartPie';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    stats: Schema.Attribute.Component<'shared.stat', true> &
      Schema.Attribute.Required;
  };
}

export interface SectionsTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_sections_testimonialss';
  info: {
    displayName: 'Testimonials';
    icon: 'quote';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'items.testimonial', true> &
      Schema.Attribute.Required;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    displayName: 'CTA';
    icon: 'cursor';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    trackingId: Schema.Attribute.String;
    url: Schema.Attribute.String & Schema.Attribute.Required;
    variant: Schema.Attribute.Enumeration<
      ['primary', 'outline', 'dark', 'light']
    > &
      Schema.Attribute.DefaultTo<'dark'>;
  };
}

export interface SharedDetail extends Struct.ComponentSchema {
  collectionName: 'components_shared_details';
  info: {
    displayName: 'Detail';
    icon: 'information';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_columns';
  info: {
    displayName: 'Footer column';
    icon: 'bulletList';
  };
  attributes: {
    links: Schema.Attribute.Component<'shared.nav-link', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    children: Schema.Attribute.Component<'shared.nav-sublink', true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface SharedNavSublink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_sublinks';
  info: {
    displayName: 'Sub link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 170;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    noIndex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'Social link';
    icon: 'earth';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['linkedin', 'x', 'facebook', 'instagram', 'youtube']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_stats';
  info: {
    displayName: 'Stat';
    icon: 'chartBubble';
  };
  attributes: {
    caption: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    suffix: Schema.Attribute.String;
    value: Schema.Attribute.Integer & Schema.Attribute.Required;
  };
}

export interface SolutionBadge extends Struct.ComponentSchema {
  collectionName: 'components_solution_badges';
  info: {
    displayName: 'Badge';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SolutionItem extends Struct.ComponentSchema {
  collectionName: 'components_solution_items';
  info: {
    description: "A heading with an optional line under it. Used for the 'What we deliver' cards and the implementation steps.";
    displayName: 'Card or step';
    icon: 'layer';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SolutionQuote extends Struct.ComponentSchema {
  collectionName: 'components_solution_quotes';
  info: {
    displayName: 'Quote';
    icon: 'quote';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SolutionRelated extends Struct.ComponentSchema {
  collectionName: 'components_solution_relateds';
  info: {
    description: 'A solution listed on a category page, with a line about it and the link to its page.';
    displayName: 'Related solution';
    icon: 'link';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SolutionsContextCard extends Struct.ComponentSchema {
  collectionName: 'components_solutions_context_cards';
  info: {
    displayName: 'Context card';
    icon: 'user';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'home',
        'facility',
        'network',
        'trend',
        'shield',
        'bank',
        'globe',
        'hospital',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'bank'>;
    linkLabel: Schema.Attribute.String;
    linkUrl: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SolutionsLayer extends Struct.ComponentSchema {
  collectionName: 'components_solutions_layers';
  info: {
    description: 'One of the five solution layers';
    displayName: 'Layer';
    icon: 'layer';
  };
  attributes: {
    featuredCaption: Schema.Attribute.String;
    featuredCategory: Schema.Attribute.String;
    featuredImage: Schema.Attribute.Media<'images'>;
    featuredLabel: Schema.Attribute.String;
    featuredTitle: Schema.Attribute.Text & Schema.Attribute.Required;
    featuredUrl: Schema.Attribute.String;
    flowCaption: Schema.Attribute.String;
    flowSteps: Schema.Attribute.Component<'items.bullet', true>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      [
        'home',
        'facility',
        'network',
        'trend',
        'shield',
        'bank',
        'globe',
        'hospital',
        'pulse',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'home'>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    learnMoreUrl: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    whatWeDo: Schema.Attribute.Component<'items.solution-link', true>;
  };
}

export interface StoryBulletList extends Struct.ComponentSchema {
  collectionName: 'components_story_bullet_lists';
  info: {
    description: 'A heading, an intro line and a short list (for example outcomes).';
    displayName: 'Bullet list section';
    icon: 'bulletList';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    footnote: Schema.Attribute.Text;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'items.bullet', true> &
      Schema.Attribute.Required;
    navLabel: Schema.Attribute.String;
  };
}

export interface StoryCardsPair extends Struct.ComponentSchema {
  collectionName: 'components_story_cards_pairs';
  info: {
    description: 'Two or three short explainer cards side by side (for example the standards used).';
    displayName: 'Info cards';
    icon: 'grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'items.info-card', true> &
      Schema.Attribute.Required;
  };
}

export interface StoryConnection extends Struct.ComponentSchema {
  collectionName: 'components_story_connections';
  info: {
    description: 'The dark panel with three linked boxes. The highlighted one is drawn in teal.';
    displayName: 'Connection diagram';
    icon: 'link';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    nodes: Schema.Attribute.Component<'items.connection-node', true> &
      Schema.Attribute.Required;
    note: Schema.Attribute.String;
  };
}

export interface StoryPullQuote extends Struct.ComponentSchema {
  collectionName: 'components_story_pull_quotes';
  info: {
    description: 'A short highlighted statement with a line of support, shown with a teal rule.';
    displayName: 'Closing statement';
    icon: 'quote';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.Text;
  };
}

export interface StoryTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_story_text_blocks';
  info: {
    description: 'A heading and paragraphs. Give it a menu label to list it under "In this story".';
    displayName: 'Text section';
    icon: 'align-left';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    lead: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    navLabel: Schema.Attribute.String;
    ruleBelow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface TeamGroup extends Struct.ComponentSchema {
  collectionName: 'components_team_groups';
  info: {
    displayName: 'Group';
    icon: 'user';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
    layout: Schema.Attribute.Enumeration<['standard', 'large']> &
      Schema.Attribute.DefaultTo<'standard'>;
    members: Schema.Attribute.Component<'team.member', true>;
    tone: Schema.Attribute.Enumeration<['white', 'mist']> &
      Schema.Attribute.DefaultTo<'white'>;
  };
}

export interface TeamMember extends Struct.ComponentSchema {
  collectionName: 'components_team_members';
  info: {
    displayName: 'Member';
    icon: 'user';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Media<'images'>;
    role: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.award': AboutAward;
      'about.person': AboutPerson;
      'about.point': AboutPoint;
      'about.value': AboutValue;
      'ai.card': AiCard;
      'ai.project': AiProject;
      'article.block': ArticleBlock;
      'article.publication': ArticlePublication;
      'audience.block': AudienceBlock;
      'audience.hero': AudienceHero;
      'audience.lens': AudienceLens;
      'audience.logos': AudienceLogos;
      'audience.showcase': AudienceShowcase;
      'careers.card': CareersCard;
      'careers.slot': CareersSlot;
      'items.article-link': ItemsArticleLink;
      'items.audience-item': ItemsAudienceItem;
      'items.bullet': ItemsBullet;
      'items.connection-node': ItemsConnectionNode;
      'items.feature-slide': ItemsFeatureSlide;
      'items.hero-slide': ItemsHeroSlide;
      'items.info-card': ItemsInfoCard;
      'items.location': ItemsLocation;
      'items.news-item': ItemsNewsItem;
      'items.partner': ItemsPartner;
      'items.problem-card': ItemsProblemCard;
      'items.recognition-item': ItemsRecognitionItem;
      'items.related-case': ItemsRelatedCase;
      'items.showcase-item': ItemsShowcaseItem;
      'items.solution-item': ItemsSolutionItem;
      'items.solution-link': ItemsSolutionLink;
      'items.testimonial': ItemsTestimonial;
      'legal.section': LegalSection;
      'sections.audiences': SectionsAudiences;
      'sections.case-studies': SectionsCaseStudies;
      'sections.closing-cta': SectionsClosingCta;
      'sections.feature-banner': SectionsFeatureBanner;
      'sections.hero-slider': SectionsHeroSlider;
      'sections.lead-form': SectionsLeadForm;
      'sections.locations': SectionsLocations;
      'sections.logo-strip': SectionsLogoStrip;
      'sections.news': SectionsNews;
      'sections.problem-cards': SectionsProblemCards;
      'sections.recognition': SectionsRecognition;
      'sections.solutions': SectionsSolutions;
      'sections.stats': SectionsStats;
      'sections.testimonials': SectionsTestimonials;
      'shared.cta': SharedCta;
      'shared.detail': SharedDetail;
      'shared.footer-column': SharedFooterColumn;
      'shared.nav-link': SharedNavLink;
      'shared.nav-sublink': SharedNavSublink;
      'shared.seo': SharedSeo;
      'shared.social-link': SharedSocialLink;
      'shared.stat': SharedStat;
      'solution.badge': SolutionBadge;
      'solution.item': SolutionItem;
      'solution.quote': SolutionQuote;
      'solution.related': SolutionRelated;
      'solutions.context-card': SolutionsContextCard;
      'solutions.layer': SolutionsLayer;
      'story.bullet-list': StoryBulletList;
      'story.cards-pair': StoryCardsPair;
      'story.connection': StoryConnection;
      'story.pull-quote': StoryPullQuote;
      'story.text-block': StoryTextBlock;
      'team.group': TeamGroup;
      'team.member': TeamMember;
    }
  }
}
