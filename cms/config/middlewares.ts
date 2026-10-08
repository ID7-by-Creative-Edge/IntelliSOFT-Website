import type { Core } from '@strapi/strapi';

// Which websites' browsers may call the API. The public website reads content from its own server, so it does not
// need this; it matters for the admin panel and draft previews. Unset = Strapi's default (any origin), fine locally.
// In production set CORS_ORIGINS to the website address(es), comma separated, e.g. https://www.example.com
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
