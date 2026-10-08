import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CaseAside, type TocItem } from "@/components/work/CaseAside";
import { CaseGallery } from "@/components/work/CaseGallery";
import { CaseHero } from "@/components/work/CaseHero";
import { ClosingCta } from "@/components/work/ClosingCta";
import { MoreWork } from "@/components/work/MoreWork";
import { StoryBlocks } from "@/components/work/StoryBlocks";
import { getCaseStudies, getCaseStudiesPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

const clip = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = (await getCaseStudies()).find((c) => c.slug === slug);
  if (!study) return { title: "Page not found" };
  return buildMetadata(
    study.seo ?? {
      metaTitle: clip(`${study.title} | IntelliSOFT Consulting`, 70),
      metaDescription: clip(study.summary, 170),
    },
    `/work/${slug}`,
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const [{ settings }, page, studies] = await Promise.all([getSiteContent(), getCaseStudiesPage(), getCaseStudies()]);
  const study = studies.find((c) => c.slug === slug);
  if (!study) notFound();

  const story = study.story ?? [];
  // the "In this story" menu lists every section that was given a menu label
  const toc: TocItem[] = story.flatMap((b) =>
    (b.__component === "story.text-block" || b.__component === "story.bullet-list") && b.navLabel
      ? [{ id: b.anchor, label: b.navLabel }]
      : [],
  );
  const images = study.gallery?.length ? study.gallery : study.cover ? [study.cover] : [];
  const others = studies.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="casepage">
        <CaseHero study={study} />
        {images.length > 0 && <CaseGallery images={images} caption={study.galleryCaption} slug={study.slug} />}

        <div className="slayout">
          <CaseAside
            facts={study.facts ?? []}
            toc={toc}
            ctaHeading={study.sidebarHeading ?? "Connecting health information?"}
            ctaText={study.sidebarText ?? "Let's talk about your system and its context."}
          />
          <StoryBlocks blocks={story} />
        </div>

        <MoreWork studies={others} />
        <ClosingCta eyebrow={page.ctaEyebrow} heading={page.ctaHeading} text={page.ctaText} cta={page.cta} location="case_closing" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
