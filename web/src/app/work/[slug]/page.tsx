import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CaseMedia } from "@/components/work/CaseMedia";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CaseAside, type TocItem } from "@/components/work/CaseAside";
import { CaseGallery } from "@/components/work/CaseGallery";
import { CaseHero } from "@/components/work/CaseHero";
import { ClosingCta } from "@/components/work/ClosingCta";
import { MoreWork } from "@/components/work/MoreWork";
import { ProjectRecognition } from "@/components/work/ProjectRecognition";
import { StoryBlocks } from "@/components/work/StoryBlocks";
import { recognitionsForProject } from "@/content/recognitions";
import { solutionsForProject } from "@/lib/project-solutions";
import { getAboutPage, getCaseStudies, getCaseStudiesPage, getSiteContent, getSolutionPages } from "@/lib/strapi/client";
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
  const [{ settings }, page, studies, about, solutionPages] = await Promise.all([
    getSiteContent(),
    getCaseStudiesPage(),
    getCaseStudies(),
    getAboutPage(),
    getSolutionPages(),
  ]);
  const study = studies.find((c) => c.slug === slug);
  // projects that only appear in the /work list (no story yet) have no page of their own
  if (!study?.story?.length) notFound();

  const story = study.story ?? [];
  // the design has no "In this story" menu beside the story, so the aside only shows the project facts and the call to action
  const toc: TocItem[] = [];
  const images = study.gallery?.length ? study.gallery : study.cover ? [study.cover] : [];
  const others = studies.filter((c) => c.slug !== slug && c.story?.length).slice(0, 3);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="casepage">
        <CaseHero study={study} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Our Work", href: "/work" }, { label: study.title }]} />
        {images.length > 0 && <CaseGallery images={images} caption={study.galleryCaption} slug={study.slug} />}

        <div className="slayout">
          <CaseAside
            facts={study.facts ?? []}
            solutions={solutionsForProject(slug, solutionPages)}
            toc={toc}
            ctaHeading={study.sidebarHeading ?? "Connecting health information?"}
            ctaText={study.sidebarText ?? "Let's talk about your system and its context."}
          />
          <StoryBlocks blocks={story} />
        </div>

        <CaseMedia study={study} />
        <ProjectRecognition items={recognitionsForProject(slug, about.awards ?? [])} />
        <MoreWork studies={others} />
        <ClosingCta eyebrow={page.ctaEyebrow} heading={page.ctaHeading} text={page.ctaText} cta={page.cta} location="case_closing" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
