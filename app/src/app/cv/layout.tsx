import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Doğukan Ürker — cv",
  description:
    "full-stack engineer at Sensity AI: experience, selected projects, and skills.",
  openGraph: {
    title: "Doğukan Ürker — cv",
    description:
      "full-stack engineer at Sensity AI: experience, selected projects, and skills.",
    url: `${SITE_URL}/cv`,
    type: "profile",
  },
};

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
