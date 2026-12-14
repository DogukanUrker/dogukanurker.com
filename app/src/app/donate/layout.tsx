import type { Metadata } from "next";
import { shareMeta } from "@/lib/site";

const TITLE = "donate — Doğukan Ürker";
const DESCRIPTION =
  "support my work on open-source tools, scripts, and applications.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...shareMeta({ title: TITLE, description: DESCRIPTION, path: "/donate" }),
};

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
