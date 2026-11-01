import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WORK } from "../lib/work";

/* The about hero answers the only question a stranger actually has: have these people shipped
 * anything.
 *
 * It used to be the shared PageHero — an eyebrow, a headline and two buttons over empty space,
 * the same block the service pages had before they were rebuilt. Every other page now earns its
 * hero with something working in it, so this one carries the evidence: the nine products we have
 * put into the world, scrolling past on their own.
 *
 * It is a vertical ticker and not the horizontal client marquee from the home hero, and it is
 * CSS rather than script: the list is rendered twice and the track is translated by half its own
 * height, so there is no measuring, no React state and nothing to resume after a resize. Hover
 * stops it, and the reduced-motion block parks it with the first names showing.
 */
export default function AboutHero() {
  // rendered twice, so the loop has somewhere to come back from
  const reel = [...WORK, ...WORK];

  return (
    <section className="page-hero sec-dark ab-hero">
      <div className="wrap ab-hero-in">
        <div className="ab-say">
          <span className="eyebrow reveal">About us</span>
          <h1 className="reveal">
            Lazy is the<br />
            <em className="serif it">whole point.</em>
          </h1>
          <p className="sub reveal">
            LazyRabbit is a product studio in Chennai, and the name is the argument: nobody should
            do the same job twice. We build the voice agents, chatbots and automation that make
            sure they don’t.
          </p>
          <div className="reveal ab-btns">
            <Link href="/contact" className="btn btn-primary btn-lg">Book a free demo</Link>
            <Link href="/work" className="btn btn-ghost btn-lg">See our work</Link>
          </div>
        </div>

        <div className="ab-reel reveal">
          <div className="ab-reel-top">
            <span className="ab-reel-cap">Shipped</span>
            <Link href="/work" className="ab-reel-all">
              All of it <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden />
            </Link>
          </div>
          <div className="ab-reel-win">
            <ul className="ab-reel-track">
              {reel.map((w, i) => (
                <li key={`${w.key}-${i}`} aria-hidden={i >= WORK.length ? "true" : undefined}>
                  <span className="ab-reel-shot">
                    <Image src={w.img} alt="" fill sizes="52px" />
                  </span>
                  <span className="ab-reel-say">
                    <b>{w.name}</b>
                    <em>{w.tag}</em>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ab-reel-foot">Nine live, including the one we run ourselves.</div>
        </div>
      </div>
    </section>
  );
}
