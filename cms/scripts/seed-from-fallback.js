'use strict';
/**
 * Fills an EMPTY CMS with the website's built-in placeholder content, so editors start from something real instead of
 * a blank admin. Safe to re-run: existing entries are updated, not duplicated (uploaded images are re-uploaded).
 *
 * It needs two things next to it (see docs/DOCKER.md, "Fill the CMS with the starting content"):
 *   <dir>/content.json   the content (generated from web/src/content/fallback.ts)
 *   <dir>/images/...     the image files that content points to
 *
 *   node seed-from-fallback.js <dir>        (run inside the cms container, from /app)
 *
 * SVG files are skipped: Strapi's upload security rules refuse SVG, so those images stay empty in the CMS.
 */
const fs = require('fs');
const path = require('path');
const { createStrapi, compileStrapi } = require('@strapi/strapi');

const MIME = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const MEDIA_KEYS = ['url', 'alternativeText', 'width', 'height'];

async function main() {
  const dir = process.argv[2] || '/tmp/seed';
  const data = JSON.parse(fs.readFileSync(path.join(dir, 'content.json'), 'utf8'));

  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'warn';

  // ---- media: upload each distinct file once ----
  const uploaded = new Map();
  let skipped = 0;
  async function upload(media) {
    const ext = path.extname(media.url).toLowerCase();
    if (!MIME[ext]) {
      // SVGs cannot be uploaded through Strapi's upload plugin (security rule).
      // Instead, create a stub media record pointing to the static file path so
      // that partner logos (which reference /images/partners/*.svg) are not null.
      if (ext === '.svg') {
        if (uploaded.has(media.url)) return uploaded.get(media.url);
        const fileName = path.basename(media.url);
        const existing = await app.db.query('plugin::upload.file').findOne({ where: { name: fileName } });
        if (existing) {
          uploaded.set(media.url, existing.id);
          return existing.id;
        }
        const stub = await app.db.query('plugin::upload.file').create({
          data: {
            name: fileName,
            alternativeText: media.alternativeText || '',
            caption: null,
            width: media.width || null,
            height: media.height || null,
            formats: null,
            hash: path.basename(fileName, '.svg'),
            ext: '.svg',
            mime: 'image/svg+xml',
            size: 0,
            url: media.url,
            provider: 'local',
            provider_metadata: null,
            folder_path: '/',
          },
        });
        uploaded.set(media.url, stub.id);
        return stub.id;
      }
      skipped += 1;
      return null;
    }
    if (uploaded.has(media.url)) return uploaded.get(media.url);
    const file = path.join(dir, media.url);
    // already in the media library (from an earlier run)? reuse it instead of uploading a duplicate,
    // unless the picture on disk has changed since (Strapi stores the size in KB), then replace it
    const existing = await app.db.query('plugin::upload.file').findOne({ where: { name: path.basename(file) } });
    if (existing && Math.abs(existing.size - fs.statSync(file).size / 1024) < 0.5) {
      uploaded.set(media.url, existing.id);
      return existing.id;
    }
    if (existing) await app.plugin('upload').service('upload').remove(existing);
    const [saved] = await app.plugin('upload').service('upload').upload({
      data: { fileInfo: { name: path.basename(file), alternativeText: media.alternativeText || '' } },
      files: { filepath: file, originalFilename: path.basename(file), mimetype: MIME[ext], size: fs.statSync(file).size },
    });
    uploaded.set(media.url, saved.id);
    return saved.id;
  }
  const isMedia = (n) => typeof n.url === 'string' && Object.keys(n).every((k) => MEDIA_KEYS.includes(k));
  async function withMediaIds(node) {
    if (Array.isArray(node)) return Promise.all(node.map(withMediaIds));
    if (node && typeof node === 'object') {
      if (isMedia(node)) return upload(node);
      const out = {};
      for (const [key, value] of Object.entries(node)) out[key] = await withMediaIds(value);
      return out;
    }
    return node;
  }

  // ---- entries ----
  async function saveSingle(uid, payload) {
    const docs = app.documents(uid);
    const existing = await docs.findFirst();
    const doc = existing
      ? await docs.update({ documentId: existing.documentId, data: payload })
      : await docs.create({ data: payload });
    await docs.publish({ documentId: doc.documentId });
    console.log('  published', uid);
  }

  // case studies are their own entries (full stories, with their images) that the homepage links to
  const caseDocs = app.documents('api::case-study.case-study');
  const documentIdBySlug = new Map();
  for (const cs of data.caseStudies) {
    const payload = await withMediaIds(cs);
    const found = await caseDocs.findFirst({ filters: { slug: cs.slug } });
    const doc = found
      ? await caseDocs.update({ documentId: found.documentId, data: payload })
      : await caseDocs.create({ data: payload });
    await caseDocs.publish({ documentId: doc.documentId });
    documentIdBySlug.set(cs.slug, doc.documentId);
  }
  console.log(`  published ${documentIdBySlug.size} case studies`);

  // the 'Who we work with' pages: each lists related case studies, linked to the entries above by slug
  const audienceDocs = app.documents('api::audience-page.audience-page');
  let audienceCount = 0;
  for (const page of data.audiencePages || []) {
    const related = (page.relatedCases || []).map((r) => ({
      relevance: r.relevance,
      linkLabel: r.linkLabel,
      blurb: r.blurb,
      caseStudy: documentIdBySlug.has(r.caseStudy && r.caseStudy.slug) ? { connect: [{ documentId: documentIdBySlug.get(r.caseStudy.slug) }] } : undefined,
    }));
    const payload = await withMediaIds({ ...page, relatedCases: related });
    const found = await audienceDocs.findFirst({ filters: { slug: page.slug } });
    const doc = found
      ? await audienceDocs.update({ documentId: found.documentId, data: payload })
      : await audienceDocs.create({ data: payload });
    await audienceDocs.publish({ documentId: doc.documentId });
    audienceCount += 1;
  }
  console.log('  published ' + audienceCount + ' audience pages');

  // the /solutions/[slug] pages (Community Health, eHospital)
  const solutionDocs = app.documents('api::solution-page.solution-page');
  for (const page of data.solutionPages || []) {
    const payload = await withMediaIds(page);
    const found = await solutionDocs.findFirst({ filters: { slug: page.slug } });
    const doc = found
      ? await solutionDocs.update({ documentId: found.documentId, data: payload })
      : await solutionDocs.create({ data: payload });
    await solutionDocs.publish({ documentId: doc.documentId });
  }
  console.log('  published ' + (data.solutionPages || []).length + ' solution pages');

  // the /insights articles (listed newest first on the page)
  const articleDocs = app.documents('api::article.article');
  for (const article of data.articles || []) {
    const payload = await withMediaIds(article);
    const found = await articleDocs.findFirst({ filters: { slug: article.slug } });
    const doc = found
      ? await articleDocs.update({ documentId: found.documentId, data: payload })
      : await articleDocs.create({ data: payload });
    await articleDocs.publish({ documentId: doc.documentId });
  }
  console.log('  published ' + (data.articles || []).length + ' articles');

  // the homepage "Our Work" section picks four of them by slug
  const caseStudySection = data.homepage.sections.find((s) => s.__component === 'sections.case-studies');
  if (caseStudySection) {
    const connect = caseStudySection.caseStudies.filter((c) => documentIdBySlug.has(c.slug)).map((c) => ({ documentId: documentIdBySlug.get(c.slug) }));
    caseStudySection.caseStudies = { connect };
  }

  await saveSingle('api::site-setting.site-setting', await withMediaIds(data.settings));
  await saveSingle('api::homepage.homepage', await withMediaIds(data.homepage));
  await saveSingle('api::contact-page.contact-page', await withMediaIds(data.contact));
  await saveSingle('api::case-studies-page.case-studies-page', await withMediaIds(data.casePage));
  const legalDocs = app.documents('api::legal-page.legal-page');
  for (const page of data.legalPages || []) {
    const found = await legalDocs.findFirst({ filters: { slug: page.slug } });
    const doc = found ? await legalDocs.update({ documentId: found.documentId, data: page }) : await legalDocs.create({ data: page });
    await legalDocs.publish({ documentId: doc.documentId });
  }
  console.log('  published ' + (data.legalPages || []).length + ' legal pages');
  if (data.teamPage) await saveSingle('api::team-page.team-page', await withMediaIds(data.teamPage));
  if (data.aiHealthPage) await saveSingle('api::ai-health-page.ai-health-page', await withMediaIds(data.aiHealthPage));
  if (data.careersPage) await saveSingle('api::careers-page.careers-page', await withMediaIds(data.careersPage));
  if (data.aboutPage) await saveSingle('api::about-page.about-page', await withMediaIds(data.aboutPage));
  if (data.insightsPage) await saveSingle('api::insights-page.insights-page', await withMediaIds(data.insightsPage));
  if (data.solutionsPage) await saveSingle('api::solutions-page.solutions-page', await withMediaIds(data.solutionsPage));

  console.log(`done: ${uploaded.size} images uploaded, ${skipped} svg placeholders skipped`);
  await app.destroy();
  process.exit(0);
}

main().catch((err) => {
  console.error('SEED FAILED:', err && err.details ? JSON.stringify(err.details) : '', err && err.message ? err.message : err);
  process.exit(1);
});
