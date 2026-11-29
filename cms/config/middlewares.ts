import type { Core } from '@strapi/strapi';

// CORS only matters for the admin panel and draft previews; the site fetches server-side.
// Unset = Strapi default (any origin), fine locally. Prod: CORS_ORIGINS=https://a.com,https://b.com
const origins = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  origins.length ? { name: 'strapi::cors', config: { origin: origins } } : 'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
