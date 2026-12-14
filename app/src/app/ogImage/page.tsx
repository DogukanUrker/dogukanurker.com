// Dev-preview page — renders the live opengraph-image.tsx output so you can
// inspect the OG image at /ogImage without leaving the browser.
// This page itself is never indexed or shared; it just mirrors /opengraph-image.
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "opengraph-image preview",
  robots: { index: false, follow: false },
};

export default function OGImagePreview() {
  return (
    <div className="min-h-screen bg-[var(--brand-cream)] flex flex-col items-center justify-center gap-6 p-8">
      <p className="text-[var(--brand-muted)] text-xs font-mono tracking-widest uppercase">
        opengraph-image preview · 1200 × 630
      </p>

      {/* biome-ignore lint/performance/noImgElement: intentional preview <img> */}
      <img
        src="/opengraph-image"
        alt="OG preview"
        width={1200}
        height={630}
        style={{ maxWidth: "100%", height: "auto", display: "block" }}
      />

      <p className="text-[var(--brand-dim)] text-xs font-mono">
        source → app/src/app/opengraph-image.tsx
      </p>
    </div>
  );
}
