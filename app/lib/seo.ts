import type { Metadata } from "next";

/* One place that builds a page's metadata, because three of them were wrong in the same way.
 *
 * Next merges metadata shallowly: a page that declares `openGraph` replaces the parent's object
 * rather than extending it, and a page that declares none inherits the root's verbatim. Every
 * page here declared only a title and a description, so each one shared as "LazyRabbit — AI
 * Automation Agency" pointing at the homepage — the about page, the work page and all four
 * service pages posted the same card. /contact had no description of its own and inherited the
 * root canonical, which told Google it was a duplicate of the homepage.
 *
 * So the card and the canonical are built from the page's own title, description and path, and
 * the only thing a page has to get right is those three.
 */
/** The one host every canonical, sitemap entry, robots line, social card and schema id names —
 *  the layout, robots.ts and sitemap.ts all read it from here. It must be the host Vercel serves
 *  the site on, not one that redirects to it: in November 2026 lazyrabbit.in 308'd to
 *  www.lazyrabbit.in while all of these named lazyrabbit.in, so every canonical pointed Google at
 *  a redirect, and Google's favicon index held nothing for either host. */
export const SITE_URL = "https://lazyrabbit.in";

/** 1200x630, rendered from the site's own type and gradients — a square logo on a
 *  summary_large_image card gets letterboxed by every network that shows it. */
const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "LazyRabbit — we automate, you elevate. AI voice agents, chatbots and business automation.",
};

export function pageMeta({
  title,
  description,
  path,
  /** the headline on the social card, where "| LazyRabbit" is noise next to the site name */
  social = title,
}: {
  title: string;
  description: string;
  path: string;
  social?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: "LazyRabbit",
      title: social,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
