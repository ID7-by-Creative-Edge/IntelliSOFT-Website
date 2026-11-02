import type { Core } from '@strapi/strapi';

/** Content types the public website may read. Published content only; drafts need the API token. */
const PUBLIC_READ = [
  'api::homepage.homepage',
  'api::site-setting.site-setting',
  'api::contact-page.contact-page',
  'api::case-studies-page.case-studies-page',
  'api::case-study.case-study',
  'api::audience-page.audience-page',
  'api::solution-page.solution-page',
  'api::article.article',
  'api::insights-page.insights-page',
  'api::solutions-page.solutions-page',
  'api::about-page.about-page',
  'api::careers-page.careers-page',
  'api::ai-health-page.ai-health-page',
  'api::legal-page.legal-page',
  'api::team-page.team-page',
];

/** Of those, the ones that hold many entries (the rest are single pages with only `find`). */
const COLLECTION_TYPES = [
  'api::case-study.case-study',
  'api::audience-page.audience-page',
  'api::legal-page.legal-page',
  'api::solution-page.solution-page',
  'api::article.article',
];

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const role = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
    if (!role) return;

    for (const uid of PUBLIC_READ) {
      for (const action of ['find', 'findOne']) {
        // single types only expose `find`; skip actions the content type does not have
        if (!COLLECTION_TYPES.includes(uid) && action === 'findOne') continue;
        const key = `${uid}.${action}`;
        const exists = await strapi.db.query('plugin::users-permissions.permission').findOne({ where: { action: key, role: role.id } });
        if (!exists) {
          await strapi.db.query('plugin::users-permissions.permission').create({ data: { action: key, role: role.id } });
        }
      }
    }
  },
};
