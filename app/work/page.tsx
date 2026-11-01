import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import JsonLd from "../components/JsonLd";
import { collectionPage } from "../lib/schema";
import { pageMeta } from "../lib/seo";
import { WORK } from "../lib/work";

const DESCRIPTION =
  "Products we have shipped: Intelox, our white-labelled AI call agent platform for Australia, and the apps, platforms and websites we have built for teams across India.";

export const metadata: Metadata = pageMeta({
  title: "Our work",
  description: DESCRIPTION,
  path: "/work",
  social: "The work LazyRabbit has shipped",
});

export default function Page() {
  return (
    <main>
      {/* the nine shipped products as an ItemList, so the page reads as a catalogue and not
          as nine unrelated headings */}
      <JsonLd data={collectionPage({
        name: "Our work", description: DESCRIPTION, path: "/work",
        items: WORK.map((w) => ({ name: w.name, description: w.blurb || w.tag, url: w.href })),
      })} />
      <PageHero
        eyebrow="Our work"
        title={<>Products we’ve <em className="serif it" style={{ color: "var(--accent)", fontWeight: 400 }}>shipped.</em></>}
        sub="Our own AI call agent platform, white-labelled for Australia, and the apps, platforms and websites we’ve built for teams across India and beyond."
        secondary="Start a project"
        secondaryHref="/contact"
      />

      <section className="section light">
        <div className="wrap">
          <ul className="wk-list">
            {WORK.map((w, i) => (
              <li className={`wk-item${w.lead ? " is-lead" : ""}`} key={w.key} data-reveal>
                <div className="wk-shot">
                  <Image src={w.img} alt={`${w.name}: ${w.tag}`} fill
                    sizes="(max-width: 900px) 100vw, 560px" priority={i === 0} />
                </div>
                <div className="wk-copy">
                  <span className="wk-n">{String(i + 1).padStart(2, "0")}</span>
                  {w.lead && <span className="work-badge">Our product · Australia</span>}
                  <h2 className="h3">{w.name}</h2>
                  <p className="wk-tag">{w.tag}</p>
                  {w.blurb && <p className="wk-blurb">{w.blurb}</p>}
                  {w.href && (
                    <a className="work-visit" href={w.href} target="_blank" rel="noopener noreferrer">
                      {w.href.replace(/^https?:\/\/(www\.)?/, "")} <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
