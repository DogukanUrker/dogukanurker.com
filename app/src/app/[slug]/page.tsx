import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchContributors,
  fetchLanguages,
  fetchRepos,
} from "@/lib/fetchRepos";
import { SITE_URL, shareMeta } from "@/lib/site";
import { ProjectDetailsClient } from "./project-details";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  try {
    const token = process.env.GITHUB_API_KEY ?? "";
    const data = await fetchRepos("dogukanurker", token);
    // lowercase, the same address the projects page and the sitemap use.
    return data.map((r) => ({
      slug: r.name.toLowerCase(),
    }));
  } catch (error) {
    console.error("Error generating static params for repos:", error);
    return [];
  }
}

// each project page gets its own title and description from the repo. the
// page matches the repo name in any letter case, so the canonical link points
// every variant at the lowercase address.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.toLowerCase()}`;
  const alternates = { canonical: `${SITE_URL}${path}` };

  let repo = null;
  try {
    const data = await fetchRepos(
      "dogukanurker",
      process.env.GITHUB_API_KEY ?? "",
    );
    repo = data.find((r) => r.name.toLowerCase() === slug.toLowerCase());
  } catch (error) {
    console.error("Error fetching repo for metadata:", error);
  }

  if (!repo) {
    return { alternates };
  }

  const title = `${repo.name} — Doğukan Ürker`;
  const description =
    repo.description ||
    `${repo.name}, an open-source project by Doğukan Ürker.`;

  return {
    title,
    description,
    alternates,
    ...shareMeta({ title, description, path }),
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  if (!slug) {
    notFound();
  }

  let currentRepo = null;
  let languagesData = null;
  let contributorsData = null;

  try {
    const token = process.env.GITHUB_API_KEY ?? "";
    const data = await fetchRepos("dogukanurker", token);
    currentRepo =
      data.find((r) => r.name.toLowerCase() === slug.toLowerCase()) ?? null;

    if (currentRepo) {
      [languagesData, contributorsData] = await Promise.all([
        fetchLanguages(currentRepo.languages_url, token),
        fetchContributors(currentRepo.contributors_url, token),
      ]);
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }

  if (!currentRepo || !languagesData || !contributorsData) {
    notFound();
  }

  return (
    <ProjectDetailsClient
      repo={currentRepo}
      languages={languagesData}
      contributors={contributorsData}
    />
  );
}
