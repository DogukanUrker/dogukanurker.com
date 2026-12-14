import type { Metadata } from "next";
import { shareMeta } from "@/lib/site";

const TITLE = "Doğukan Ürker — cv";
const DESCRIPTION =
  "full-stack engineer at Sensity AI: experience, selected projects, and skills.";

const share = shareMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/cv",
});

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { ...share.openGraph, type: "profile" },
  twitter: share.twitter,
};

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
