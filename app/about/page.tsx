import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import AboutHero from "./AboutHero";
import Aim from "./Aim";
import StudioClock from "./StudioClock";
import Stats from "../components/home/Stats";
import FinalCta from "../components/home/FinalCta";
import JsonLd from "../components/JsonLd";
import { simplePage } from "../lib/schema";
import { pageMeta } from "../lib/seo";
import { CONTACT } from "../lib/site";

// Under 160 characters, because past that Google truncates mid-sentence in the result.
const DESCRIPTION =
  "LazyRabbit is a product studio in Chennai: AI voice agents, chatbots and business automation. Our own products, run across India and, as Intelox, Australia.";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: DESCRIPTION,
  path: "/about",
  social: "About LazyRabbit — a product studio in Chennai",
});

/* The page was the shared PageHero over a two-column block and a three-card feature grid — the
 * same template the service pages all carried before they were rebuilt one at a time, and the
 * only page left on it. An about page has a job the others do not: convince a stranger that the
 * people behind the work exist, have shipped, and will still be here in month six. So it leads
 * with the evidence rather than a mission statement, and the mission statement gets a shape of
 * its own further down instead of a heading over a paragraph.
 *
 * It carries no illustration of its own. The first build put the mascot in three of the five
 * sections and the page stopped reading as a company; the only picture here now is the shipped
 * work in the hero, which is the one thing a stranger came to see. Everything else is held by
 * type, rules and the surfaces the rest of the site already uses.
 */

/* The symptoms, not as cards. A feature grid here would say "we have three features"; these are
   three descriptions of one bad afternoon, so they read as a sentence across the page. */
const SYMPTOMS = [
  { h: "The same question, again", p: "Answered eleven times before lunch, in three different apps, by somebody who was hired to do something else." },
  { h: "Numbers that live in a person", p: "The one who knows which order is late, which invoice is unpaid and which customer is about to leave — and who cannot take a holiday." },
  { h: "Tools that refuse to talk", p: "A CRM here, a billing system there, a spreadsheet in the middle, and a human being employed to copy between them." },
];

/* Three promises with the small print attached. The claim is the easy half; the line beside it
   is the part that costs us something, which is the only reason to put it in writing. */
const CREED = [
  {
    n: "01",
    h: "Outcomes, not demos",
    p: "We measure the work in calls handled, hours returned and invoices raised without anyone touching them. A build that does not move a number you already watch is a build we talked you out of.",
    means: "So we agree the number before we start, not after.",
  },
  {
    n: "02",
    h: "Weeks, not quarters",
    p: "You get something running on your own data early enough to change your mind about it. A prototype you can break in week three is worth more than a document you have to take on faith until month five.",
    means: "So the first thing we hand over is a thing, not a plan.",
  },
  {
    n: "03",
    h: "Partners, not vendors",
    p: "The system keeps earning after launch, so it keeps needing attention: new edge cases, new volumes, the awkward calls only real customers make. We build what we run, which is why the people who wrote it are the people who answer.",
    means: "So we are still on the thread in month six.",
  },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={simplePage({ type: "AboutPage", name: "About", description: DESCRIPTION, path: "/about" })} />
      <AboutHero />

      <section className="sec-light band">
        <div className="wrap why">
          <div>
            <span className="eyebrow reveal">Why we exist</span>
            <h2 className="kicker reveal" style={{ marginTop: 18 }}>
              Every business we meet has the same bad day.
            </h2>
          </div>
          <div className="why-say">
            <p className="lead muted-l reveal">
              It is never the interesting work that fills it. It is the re-typing, the chasing and
              the explaining — a day spent moving information between people and systems that
              should have been able to move it themselves.
            </p>
            <p className="lead muted-l reveal" style={{ marginTop: 18 }}>
              That is the whole company: not a transformation programme, not a licence to resell.
              Software that does a specific job your team currently does by hand, live before the
              quarter is out.
            </p>
          </div>
        </div>

        <div className="wrap">
          <ul className="symptoms">
            {SYMPTOMS.map((s) => (
              <li className="reveal" key={s.h}>
                <b>{s.h}</b>
                <span>{s.p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec-dark band">
        <div className="wrap">
          <span className="eyebrow reveal">What we’re aiming at</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "20ch", color: "#fff" }}>
            What we are trying to build, and what it is for.
          </h2>
          <Aim />
        </div>
      </section>

      <section className="sec-cream band">
        <div className="wrap">
          <span className="eyebrow reveal">How we work</span>
          <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "18ch" }}>
            Three promises, with the small print attached.
          </h2>
          <ol className="creed">
            {CREED.map((c) => (
              <li className="creed-row reveal" key={c.n}>
                <span className="creed-n">{c.n}</span>
                <div className="creed-say">
                  <h3>{c.h}</h3>
                  <p>{c.p}</p>
                </div>
                <span className="creed-means"><b>What that means</b>{c.means}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec-light band">
        <div className="wrap studio">
          <div>
            <span className="eyebrow reveal">The studio</span>
            <h2 className="kicker reveal" style={{ marginTop: 18, maxWidth: "17ch" }}>
              Built in Chennai. Running in two countries.
            </h2>
            <p className="lead muted-l reveal" style={{ marginTop: 22 }}>
              A small senior team of engineers and designers on Mount Road. The same people scope
              the work, write it and answer the phone afterwards — and the platform they built here
              runs as Intelox for Australian businesses, under Australian privacy and telemarketing
              rules.
            </p>
          </div>

          {/* the practical half, as the one card on the page: where we are, whether anyone is
              awake, and the two ways to reach us */}
          <div className="studio-card reveal">
            <StudioClock />
            <ul className="studio-facts">
              <li><MapPin size={15} strokeWidth={2} aria-hidden />{CONTACT.address}</li>
              <li><Mail size={15} strokeWidth={2} aria-hidden /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><Phone size={15} strokeWidth={2} aria-hidden /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
            </ul>
            <Link className="btn btn-ghost btn-sm studio-go" href="/contact">
              Talk to us <ArrowRight size={16} strokeWidth={2.2} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <Stats />
      <FinalCta />
    </main>
  );
}
