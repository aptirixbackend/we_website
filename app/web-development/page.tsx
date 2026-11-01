import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { servicePage } from "../lib/schema";
import { pageMeta } from "../lib/seo";
import Image from "next/image";
import Link from "next/link";
import {
  Gauge, Search, Accessibility, Sparkles, Database, LineChart,
  ArrowRight, ArrowUpRight,
} from "lucide-react";
import WebHero from "./WebHero";
import SiteScroll from "./SiteScroll";
import BuildKinds from "./BuildKinds";
import FinalCta from "../components/home/FinalCta";
import { WORK } from "../lib/work";

const DESCRIPTION =
  "Websites and web apps built to be fast, found and good to look at: marketing sites, online stores, portfolios and CMS-backed sites, with motion that earns its place.";

export const metadata: Metadata = pageMeta({
  title: "Web Development",
  description: DESCRIPTION,
  path: "/web-development",
  social: "Websites and web apps built to be fast and found",
});

/* The web page leads with the work, because websites are the one thing a visitor can judge for
   themselves. Deliberately a different shape from /business-automation: a browser-framed gallery
   and a spec sheet, where that page is product slabs. */
const SHOWCASE = ["indoorworks", "lilsproutz", "mlv", "green-access"]
  .map((k) => WORK.find((w) => w.key === k))
  .filter((w): w is NonNullable<typeof w> => Boolean(w));

const SPEC = [
  { Icon: Gauge, k: "Speed", v: "Built on Next.js and served from the edge. Images sized and converted at build time; nothing ships that we have not measured on a real connection." },
  { Icon: Search, k: "Findable", v: "Real metadata, structured data, sitemaps and canonical URLs — so search engines and AI answer engines can both read what you do." },
  { Icon: Accessibility, k: "Usable by everyone", v: "Keyboard paths, focus states, colour contrast and alt text, because a site that locks people out is losing you customers quietly." },
  { Icon: Sparkles, k: "Motion with a job", v: "Animation that shows state, guides the eye or rewards a scroll — and never animation that costs frames. We profile it, not guess." },
  { Icon: Database, k: "You own the content", v: "A CMS behind the pages that change, so prices, services and posts are yours to edit without a developer in the loop." },
  { Icon: LineChart, k: "You can see it working", v: "First-party analytics and event tracking wired in from day one, so you know which pages actually bring in enquiries." },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={servicePage({ name: "Web Development", description: DESCRIPTION, path: "/web-development", serviceType: "Web development" })} />
      <WebHero />

      <SiteScroll />

      <section className="sec-light band">
        <div className="wrap">
          <span className="eyebrow reveal">Live work</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch" }}>Judge it the way your customers will.</h2>
          <p className="svc-lede reveal" style={{ marginTop: 20 }}>
            No mock-ups and no stock screenshots. These are running sites, captured this week —
            and every one of them is a link you can follow.
          </p>

          <div className="shots">
            {SHOWCASE.map((w, i) => (
              <figure className="shot" key={w.key} data-reveal style={{ ["--i" as string]: i }}>
                <div className="shot-chrome"><i /><i /><i />{w.href && <span>{w.href.replace(/^https?:\/\/(www\.)?/, "")}</span>}</div>
                <div className="shot-img">
                  <Image src={w.img} alt={`${w.name} website`} fill sizes="(max-width: 900px) 100vw, 600px" />
                </div>
                <figcaption>
                  <b>{w.name}</b><span>{w.tag}</span>
                  {w.href && (
                    <a className="work-visit" href={w.href} target="_blank" rel="noopener noreferrer">
                      Visit <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden />
                    </a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <BuildKinds />

      {/* the standard itself, as a spec sheet rather than another card grid */}
      <section className="sec-dark band spec-band">
        <div className="wrap">
          <span className="eyebrow reveal">The standard</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch", color: "#fff" }}>What “built properly” means here.</h2>
          <dl className="spec">
            {SPEC.map((s, i) => (
              <div className="spec-row reveal" key={s.k} style={{ ["--i" as string]: i }}>
                <dt><s.Icon size={18} strokeWidth={2} aria-hidden />{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
          <div className="work-more" style={{ marginTop: 48 }}>
            <Link className="btn btn-ghost" href="/work">See all our work <ArrowRight size={17} strokeWidth={2.2} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
