/* The shipped work, in one place.
 *
 * Both the home glance and /work read this list, so the two cannot drift apart: the home page
 * shows the entries marked `glance` and the full page shows all of them.
 */
export type WorkItem = {
  key: string;
  name: string;
  tag: string;
  blurb: string;
  img: string;
  href?: string;
  /** shown on the home page as well as /work */
  glance?: boolean;
  /** the one the home page leads with */
  lead?: boolean;
  /** spans two columns on /work */
  wide?: boolean;
};

export const WORK: WorkItem[] = [
  {
    key: "intelox",
    name: "Intelox",
    tag: "Our white-labelled product · Australia",
    blurb:
      "Our AI call agent platform, running as its own brand for the Australian market: AI call agents, workplace automation and cybersecurity, billed in AUD and built to Australian privacy and telemarketing rules.",
    img: "/work/intelox-site.jpg",
    href: "https://www.intelox.com.au",
    glance: true,
    lead: true,
    wide: true,
  },
  {
    key: "rlk",
    name: "R L Karthik & Associates",
    tag: "Chartered accountants · Website and CMS",
    blurb:
      "A practice website for a chartered accountancy firm, with a Supabase-backed CMS behind it so the team publishes their own services and insights without coming back to us.",
    img: "/work/rlk-site.jpg",
    href: "https://www.rlkca.com",
    glance: true,
    wide: true,
  },
  {
    key: "indoorworks",
    name: "The IndoorWorks",
    tag: "Interior design · Website and shop",
    blurb:
      "A site for a Chennai interior design studio: services, a before-and-after portfolio and a furniture shop, built to bring in consultation enquiries.",
    img: "/work/indoor-site.jpg",
    href: "https://theindoorworks.com",
    glance: true,
    wide: true,
  },
  {
    key: "lilsproutz",
    name: "Lil Sproutz",
    tag: "Kidswear · Online store",
    blurb:
      "An online kidswear store: shop by age and category, wishlists, offers and order tracking, alongside the brand’s listings on Myntra.",
    img: "/work/sproutz-site.jpg",
    href: "https://lilsproutz.com",
    glance: true,
    wide: true,
  },
  {
    key: "mim",
    name: "MIM",
    tag: "Dating platform · Web and mobile",
    blurb: "A dating product with matching, chat and moderation, on the web and on both app stores.",
    img: "/work/mim-card.jpg",
    wide: true,
  },
  {
    key: "stranger",
    name: "Stranger Meet",
    tag: "Events and social · Mobile app",
    blurb: "An events and meet-ups app: discovery, booking and a social feed around each event.",
    img: "/work/stranger-card.jpg",
  },
  {
    key: "pys",
    name: "PYS",
    tag: "Sports venue booking · Mobile app",
    blurb: "Court and turf booking for sports venues, with slots, payments and owner tools.",
    img: "/work/pys-card.jpg",
  },
  {
    key: "mlv",
    name: "MLV Enterprises",
    tag: "Smart locks and security · Website",
    blurb: "A product and dealer site for a smart-lock and security business.",
    img: "/work/mlv-card.jpg",
    wide: true,
  },
  {
    key: "green-access",
    name: "Green Access",
    tag: "Tax and registrations · Website",
    blurb: "A services site for a tax and company-registrations practice.",
    img: "/work/green-card.jpg",
    wide: true,
  },
];

export const GLANCE = WORK.filter((w) => w.glance);
