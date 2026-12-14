import type { Metadata } from "next";
import { shareMeta } from "@/lib/site";

const TITLE = "projects — Doğukan Ürker";
const DESCRIPTION =
  "open-source projects by Doğukan Ürker: tools, apps and experiments, with stars, forks and languages from github.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...shareMeta({ title: TITLE, description: DESCRIPTION, path: "/projects" }),
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
