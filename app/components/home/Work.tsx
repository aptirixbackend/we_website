import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GLANCE } from "../../lib/work";

/* A glance, not the whole portfolio.
 *
 * The home page used to lay all eight projects out in one grid, which gave every piece of work the
 * same weight and made the section the tallest thing on the page. Now it leads with Intelox — our
 * own product, white-labelled for Australia, so it is the one piece of work that is also a product
 * someone can buy — shows three more, and sends the rest to /work.
 */
export default function Work() {
  const lead = GLANCE.find((w) => w.lead);
  const rest = GLANCE.filter((w) => !w.lead);

  return (
    <section className="section light" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>Our work</span>
          <h2 className="h2 grad" id="work-title" data-split>Products we’ve shipped.</h2>
          <p className="lead" data-reveal>Our own AI platform, and the apps and websites we’ve built for teams across India and Australia.</p>
        </div>

        {lead && (
          <article className="work-lead" data-reveal>
            <a href={lead.href} target="_blank" rel="noopener noreferrer">
              <div className="work-lead-shot">
                <Image src={lead.img} alt={`${lead.name}: ${lead.tag}`} fill sizes="(max-width: 900px) 100vw, 620px" priority={false} />
              </div>
              <div className="work-lead-copy">
                <span className="work-badge">Our product · Australia</span>
                <h3 className="h3">{lead.name}</h3>
                <p>{lead.blurb}</p>
                <span className="work-visit">intelox.com.au <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden /></span>
              </div>
            </a>
          </article>
        )}

        <div className="work-grid work-glance">
          {rest.map((w) => (
            <article className="card work-card" key={w.key} data-reveal>
              <div className="work-shot">
                <Image src={w.img} alt={`${w.name}: ${w.tag}`} fill
                  sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 380px" />
              </div>
              <div className="work-meta"><b>{w.name}</b><span>{w.tag}</span></div>
            </article>
          ))}
        </div>

        <div className="work-more">
          <Link className="btn btn-ghost" href="/work">See all our work <ArrowRight size={17} strokeWidth={2.2} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
