import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS')!,
  },
  // Production behind a reverse proxy (Caddy) on a real domain. Both are off unless set, so a laptop / plain Docker run
  // is unchanged. See docs/PROJECT-HANDBOOK.md, "Strapi production settings".
  //   PUBLIC_URL  the address editors and the website use, e.g. https://cms.example.com (no trailing slash).
  //               Strapi builds the admin and absolute links from it.
  //   PROXY=true  trust the proxy's X-Forwarded-* headers, so Strapi knows the visitor arrived over HTTPS.
  ...(env('PUBLIC_URL') ? { url: env('PUBLIC_URL') } : {}),
  proxy: { koa: env.bool('PROXY', false) },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});

export default config;
