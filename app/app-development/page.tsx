import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { servicePage } from "../lib/schema";
import { pageMeta } from "../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Apple, Play, ArrowRight } from "lucide-react";
import AppHero from "./AppHero";
import AppAnatomy from "./AppAnatomy";
import FinalCta from "../components/home/FinalCta";
import { WORK } from "../lib/work";

// Under 160 characters, because past that Google truncates mid-sentence in the result.
const DESCRIPTION =
  "iOS and Android apps from one codebase — stores, dating, finance, delivery, bookings — shipped to both stores with payments, notifications and support.";

export const metadata: Metadata = pageMeta({
  title: "App Development",
  description: DESCRIPTION,
  path: "/app-development",
  social: "iOS and Android apps, shipped to both stores",
});

/* The app page is built around apps we have actually put on both stores, and the part nobody
   mentions in a pitch: what happens after launch. A fourth shape again — the shipped apps as
   phone cards, then the route to the store as a numbered track. */
const APPS = ["mim", "stranger", "pys"]
  .map((k) => WORK.find((w) => w.key === k))
  .filter((w): w is NonNullable<typeof w> => Boolean(w));

const STEPS = [
  { n: "01", h: "Scope that survives contact", p: "We cut the first release down to the thing people will actually open it for. Everything else becomes version two, written down rather than argued about later." },
  { n: "02", h: "Design, then a build you can hold", p: "Screens first, then a real build on your own phone inside a few weeks — not a slide deck and an invoice." },
  { n: "03", h: "One codebase, both stores", p: "React Native, so iOS and Android stay in step and a fix lands on both at once instead of twice." },
  { n: "04", h: "Through review, onto the stores", p: "Store listings, screenshots, privacy declarations and the review back-and-forth — the part that quietly eats a fortnight if nobody has done it before." },
  { n: "05", h: "The month after launch", p: "Crash reporting, the first round of real feedback, and the fixes that only ever show up once strangers are using it." },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={servicePage({ name: "App Development", description: DESCRIPTION, path: "/app-development", serviceType: "Mobile app development" })} />
      <AppHero />

      <section className="sec-light band">
        <div className="wrap">
          <span className="eyebrow reveal">Shipped</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "18ch" }}>Three products, live on both stores.</h2>
          <div className="apps">
            {APPS.map((a) => (
              <article className="appc reveal" key={a.key}>
                <div className="appc-shot">
                  <Image src={a.img} alt={`${a.name} app`} fill sizes="(max-width: 900px) 100vw, 360px" />
                </div>
                <div className="appc-meta">
                  <h3>{a.name}</h3>
                  <p className="wk-tag">{a.tag}</p>
                  <p>{a.blurb}</p>
                  <span className="appc-stores"><Apple size={14} strokeWidth={2} aria-hidden /> iOS <Play size={13} strokeWidth={2} aria-hidden /> Android</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* the route to the store, as a track rather than cards */}
      <section className="sec-dark band spec-band">
        <div className="wrap">
          <span className="eyebrow reveal">How it goes</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "19ch", color: "#fff" }}>From idea to the App Store, without the usual year.</h2>
          <ol className="track">
            {STEPS.map((s) => (
              <li className="track-step reveal" key={s.n}>
                <span className="track-n">{s.n}</span>
                <div>
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec-cream band">
        <div className="wrap">
          <span className="eyebrow reveal">What comes as standard</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch" }}>The parts every app needs and nobody quotes for.</h2>
          <p className="lead muted-l reveal" style={{ marginTop: 20, maxWidth: "60ch" }}>
            And because it is built on the same stack as the rest of your business, the app is not
            an island — it reads and writes the CRM, the ERP and whatever Connect automates.
          </p>

          <AppAnatomy />

          <div className="work-more" style={{ marginTop: 52 }}>
            <Link className="btn btn-ghost" href="/work">See all our work <ArrowRight size={17} strokeWidth={2.2} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
