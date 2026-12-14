// the one host every absolute address on the site uses: the sitemap,
// robots.txt, canonical links and og:url. the site answers on www (the bare
// domain redirects there), so this is the www one.
export const SITE_URL = "https://www.dogukanurker.com";

// pages that always exist. project and article pages are added from their
// own data in app/sitemap.ts.
export const FIXED_PATHS = ["/", "/projects", "/article", "/cv", "/donate"];

// the share image drawn by app/opengraph-image.tsx.
const SHARE_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "Doğukan Ürker",
};

// og:* and twitter:* for one page. a page that sets only a title would
// inherit both blocks whole from the root layout, and its link preview would
// then show the home page's title and address. a page that sets its own
// openGraph block loses the root's share image, so it is named here.
export function shareMeta(page: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    openGraph: {
      title: page.title,
      description: page.description,
      url: `${SITE_URL}${page.path}`,
      siteName: "Doğukan Ürker Portfolio",
      type: "website" as const,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      site: "@dogukanurker",
      title: page.title,
      description: page.description,
      images: [SHARE_IMAGE.url],
    },
  };
}
