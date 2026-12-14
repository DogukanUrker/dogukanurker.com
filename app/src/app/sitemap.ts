import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/article";
import { fetchRepos } from "@/lib/fetchRepos";
import { FIXED_PATHS, SITE_URL } from "@/lib/site";

// rebuilt once an hour, the same pace the repo list is refetched at.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed: MetadataRoute.Sitemap = FIXED_PATHS.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
  }));

  const posts = await getAllPosts();
  const articles: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/article/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  // a github outage must not take the whole sitemap down with it.
  let projects: MetadataRoute.Sitemap = [];
  try {
    const repos = await fetchRepos(
      "dogukanurker",
      process.env.GITHUB_API_KEY ?? "",
    );
    projects = repos.map((repo) => ({
      // lowercase, the same address the projects page links to.
      url: `${SITE_URL}/${repo.name.toLowerCase()}`,
      lastModified: new Date(repo.updated_at),
    }));
  } catch (error) {
    console.error("Error fetching repos for the sitemap:", error);
  }

  return [...fixed, ...articles, ...projects];
}
