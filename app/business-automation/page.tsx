import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { servicePage } from "../lib/schema";
import { pageMeta } from "../lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AutoHero from "./AutoHero";
import ProductDeck from "./ProductDeck";
import GlueSpine from "./GlueSpine";
import FinalCta from "../components/home/FinalCta";

const DESCRIPTION =
  "Our own products — LazyRabbit Connect, Export Connect, the LazyRabbit ERP and CRM, and Lead Rabbit — plus custom automation that wires your existing tools together.";

export const metadata: Metadata = pageMeta({
  title: "Business Automation",
  description: DESCRIPTION,
  path: "/business-automation",
  social: "Business automation built on our own products",
});

/* Five products we build and run ourselves, then the custom glue work.
 *
 * This page used to be the shared ServicePage template, then the shared PageHero over a feature
 * grid — the same shape as the other three service pages, and saying nothing about what we
 * actually sell. The products are the business, so they get the page: a hero that clears a queue
 * while you read it, the five products dealt as a sticky deck, and the custom work drawn as a
 * line rather than listed as cards.
 */
export default function Page() {
  return (
    <main>
      <JsonLd data={servicePage({ name: "Business Automation", description: DESCRIPTION, path: "/business-automation", serviceType: "Business process automation" })} />
      <AutoHero />

      <section className="sec-cream band">
        <div className="wrap">
          <span className="eyebrow reveal">Our products</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch" }}>One ecosystem, in the order a business uses it.</h2>
          <p className="lead muted-l reveal" style={{ marginTop: 20, maxWidth: "62ch" }}>
            Not resold licences, and not six separate tools. Each of these started as a problem a
            client of ours had, each is still maintained by the people who wrote it, and they are
            laid out here the way the work actually flows — from finding a customer to getting
            paid.
          </p>
        </div>
        <div className="wrap">
          <ProductDeck />
        </div>
      </section>

      <section className="sec-light band">
        <div className="wrap">
          <span className="eyebrow reveal">Custom automation</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch" }}>And when the answer isn’t a product, it’s plumbing.</h2>
          <p className="lead muted-l reveal" style={{ marginTop: 20, maxWidth: "62ch" }}>
            Most businesses do not need new software. They need the software they already pay for
            to stop needing a person in the middle.
          </p>

          <GlueSpine />

          <div className="work-more" style={{ marginTop: 48 }}>
            <Link className="btn btn-ghost" href="/work">See what we’ve shipped <ArrowRight size={17} strokeWidth={2.2} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
