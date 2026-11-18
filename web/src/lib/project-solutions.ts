import type { SolutionPage } from "@/types/content";

export interface ProjectSolution {
  title: string;
  url: string;
}

/** The solution pages that list a project, so the project page can link back to them. */
export function solutionsForProject(slug: string, pages: SolutionPage[]): ProjectSolution[] {
  return pages
    .filter((page) => page.projects?.some((card) => card.url === `/work/${slug}`))
    .map((page) => ({ title: page.title, url: `/solutions/${page.slug}` }));
}
