import { SITE_URL } from "./seo";
import { FAQ } from "./faq";

/* What each page is, in the vocabulary a search engine and an answer engine both read.
 *
 * The layout already declares the business once — Organization, WebSite and ProfessionalService —
 * and that is site-wide and correct. What was missing is anything saying what the page in front of
 * you is: every page claimed to be the same four things and nothing else, so a crawler had no way
 * to tell the work index from a service page, and no trail to draw under a result.
 */
const ORG = { "@id": `${SITE_URL}/#organization` };

/** The trail under a search result, instead of a bare URL. Home is always the first crumb. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? SITE_URL : `${SITE_URL}${c.path}`,
    })),
  };
}

/** A service page: what is sold, by whom, to where. */
export function servicePage({
  name, description, path, serviceType,
}: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name,
        description,
        serviceType,
        provider: ORG,
        areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Country", name: "Australia" }],
        url: `${SITE_URL}${path}`,
      },
      breadcrumbs([{ name, path }]),
    ],
  };
}

/** A page that is mostly a list of things — the work index. */
export function collectionPage({
  name, description, path, items,
}: {
  name: string; description: string; path: string;
  items: { name: string; description: string; url?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}${path}#page`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: ORG,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "CreativeWork",
              name: it.name,
              description: it.description,
              ...(it.url ? { url: it.url } : {}),
              creator: ORG,
            },
          })),
        },
      },
      breadcrumbs([{ name, path }]),
    ],
  };
}

/** A plain page that still deserves a type and a trail: about, contact, the legal pages. */
export function simplePage({
  type, name, description, path,
}: { type: "AboutPage" | "ContactPage" | "WebPage"; name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${SITE_URL}${path}#page`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: ORG,
      },
      breadcrumbs([{ name, path }]),
    ],
  };
}

/** The home page's FAQ, built from the answers the accordion actually shows. */
export function faqPage() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
