import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArticleBody, ArticleHeader, ArticleHero, KeepReading } from "@/components/insights/ArticleSections";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleToc } from "@/components/insights/ArticleToc";
import { Newsletter } from "@/components/insights/Newsletter";
import { hasPage, related, tocItems } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";
import { getArticles, getInsightsPage, getSiteContent } from "@/lib/strapi/client";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = (await getArticles()).find((a) => a.slug === slug);
  if (!article || !hasPage(article)) return { title: "Page not found" };
  return buildMetadata(
    { metaTitle: `${article.title} | IntelliSOFT`, metaDescription: (article.excerpt ?? article.title).slice(0, 170) },
    `/insights/${slug}`,
  );
}

export default async function ArticleRoute({ params }: Params) {
  const { slug } = await params;
  const [{ settings }, page, articles] = await Promise.all([getSiteContent(), getInsightsPage(), getArticles()]);
  const article = articles.find((a) => a.slug === slug);
  if (!article || !hasPage(article)) notFound();
  const toc = tocItems(article.body);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="solpage">
        <ArticleHeader article={article} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} />
        <ArticleHero article={article} />
        <div className={toc.length ? "artbody" : "artbody artbody--solo"}>
          <ArticleToc items={toc} />
          <ArticleBody article={article} />
        </div>
        <KeepReading articles={related(articles, article)} />
        <Newsletter eyebrow={page.articleNewsletterEyebrow} heading={page.articleNewsletterHeading} formId="article_newsletter" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
