"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Search } from "lucide-react";

/* Four kinds of site, as a rail you scroll sideways through.
 *
 * This is the fourth attempt and the first that works. Grey wireframe blocks read as unfinished.
 * Generated mock-ups fall apart up close — warped type, invented logos, the near-miss that makes a
 * page feel cheap. Whole fake sites built in markup were worse again: at 590px a page is neither a
 * thumbnail nor a page, and half the frame sits empty.
 *
 * So nothing here pretends to be a whole site. Each panel carries two or three real interface
 * pieces at the size they are actually used — a nav, an enquiry form, a cart line, a stat tile with
 * its sparkline — overlapping like things on a desk. Real scale is why they read as real, and it is
 * also why there is no empty space left over.
 *
 * Where a real page would carry a photograph, so does this: a licensed packshot in the product
 * card and the cart line, a licensed building shot in the hero band. A tinted rectangle in a
 * product card is the one thing that gives a mock-up away at any size.
 *
 * The rail is driven by one transform per frame off a pinned ScrollTrigger. The per-panel drift is
 * seven more transforms, all compositor-only, so a scrub frame costs no layout and no React render.
 */
const KINDS = [
  {
    key: "site",
    n: "01",
    h: "Marketing sites",
    p: "The site that has to explain the business and bring the enquiry in. Written properly, fast on a phone on mobile data, and built so you can see which page did the work.",
    weeks: "3–5 weeks",
    has: ["CMS", "SEO & schema", "Analytics", "Forms to your inbox"],
  },
  {
    key: "shop",
    n: "02",
    h: "Online stores",
    p: "Catalogue, cart and checkout with the offers, wishlists and order tracking people now expect — and stock kept in step with your marketplace listings instead of beside them.",
    weeks: "5–8 weeks",
    has: ["Payments", "Inventory sync", "Offers & coupons", "Order tracking"],
  },
  {
    key: "folio",
    n: "03",
    h: "Practice and portfolio sites",
    p: "For firms whose credibility is the product: services, case work and insights, with booking wired to a real calendar and a CMS your team publishes from without us.",
    weeks: "3–5 weeks",
    has: ["CMS", "Insights", "Case work", "Booking"],
  },
  {
    key: "app",
    n: "04",
    h: "Web apps and dashboards",
    p: "When it stops being a website: logins, roles, live data and the screens your team sits in all day — built on the same stack, so it stays fast as the data grows.",
    weeks: "5–8 weeks",
    has: ["Auth & roles", "Live data", "Reports", "Admin"],
  },
];

function Stage({ kind }: { kind: string }) {
  if (kind === "shop") {
    return (
      <>
        <div className="frag frag-a f-prod">
          <span className="f-img f-ph"><Image src="/ui/shop-shirt.webp" alt="" fill sizes="88px" /></span>
          <div className="f-prod-in">
            <b>Linen shirt</b>
            <span className="f-sub">Oat · relaxed fit</span>
            <strong className="f-price">₹1,890</strong>
            <div className="f-sizes"><i>S</i><i className="on">M</i><i>L</i><i>XL</i></div>
            <span className="f-btn wide">Add to bag</span>
          </div>
        </div>

        <div className="frag frag-b f-cart">
          <strong className="f-cap">Your bag</strong>
          <div className="f-line">
            <span className="f-img f-thumb"><Image src="/ui/shop-jacket.webp" alt="" fill sizes="32px" /></span>
            <b>Fleece overshirt</b>
            <span className="f-qty"><i>−</i><u>2</u><i>+</i></span>
            <span className="f-amt">₹6,900</span>
          </div>
          <div className="f-tot"><span>Subtotal</span><b>₹8,790</b></div>
          <span className="f-btn wide">Checkout</span>
        </div>

        <div className="frag frag-c f-pay">
          <span className="f-chip on">UPI</span>
          <span className="f-chip">Card</span>
          <span className="f-chip">Netbanking</span>
          <span className="f-note">Free delivery over ₹999</span>
        </div>
      </>
    );
  }

  if (kind === "folio") {
    return (
      <>
        <div className="frag frag-a f-svc">
          <strong className="f-cap">What we do</strong>
          <ul>
            <li><Check size={13} strokeWidth={3} aria-hidden />Statutory and internal audit</li>
            <li><Check size={13} strokeWidth={3} aria-hidden />Direct and indirect tax</li>
            <li><Check size={13} strokeWidth={3} aria-hidden />ROC and secretarial</li>
          </ul>
        </div>

        <div className="frag frag-b f-quote">
          <p>“They found fourteen lakh of input credit we had already written off.”</p>
          <div className="f-by"><span className="f-av">RK</span><b>Ravi Kumar</b><span className="f-sub">Director, Nandi Foods</span></div>
        </div>

        <div className="frag frag-c f-book">
          <strong className="f-cap">Book a call</strong>
          <div className="f-days"><i>Tue 12</i><i className="on">Wed 13</i><i>Thu 14</i></div>
          <div className="f-times"><i className="on">10:30</i><i>11:15</i><i>4:00</i></div>
        </div>
      </>
    );
  }

  if (kind === "app") {
    return (
      <>
        <div className="frag frag-a f-stat">
          <span className="f-cap">Revenue · this month</span>
          <div className="f-big">₹8.4L<span className="f-up">+12.4%</span></div>
          <svg className="f-spark" viewBox="0 0 220 52" fill="none" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="fgFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--accent)" stopOpacity=".26" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M3 41 L34 36 L65 38 L96 25 L127 29 L158 16 L189 12 L217 5 L217 50 L3 50 Z" fill="url(#fgFill)" />
            <path d="M3 41 L34 36 L65 38 L96 25 L127 29 L158 16 L189 12 L217 5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="frag frag-b f-table">
          <div className="f-th"><span>Order</span><span>Customer</span><span>Status</span></div>
          <div className="f-tr"><span>#4821</span><span>Priya R.</span><i className="ok">Paid</i></div>
          <div className="f-tr"><span>#4820</span><span>Arun M.</span><i className="warn">Packing</i></div>
          <div className="f-tr"><span>#4819</span><span>Nisha T.</span><i className="ok">Paid</i></div>
        </div>

        <div className="frag frag-c f-ctl">
          <span className="f-seg"><i>Today</i><i className="on">Week</i><i>Month</i></span>
          <span className="f-search"><Search size={12} strokeWidth={2.4} aria-hidden />Search orders</span>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="frag frag-a f-nav">
        <b>Meridian</b>
        <span className="f-links"><i>Work</i><i>About</i><i>Pricing</i></span>
        <span className="f-btn">Book a demo</span>
      </div>

      <div className="frag frag-b f-hero">
        <span className="f-img f-shot"><Image src="/ui/site-ops.webp" alt="" fill sizes="400px" /></span>
        <div className="f-hero-in">
          <span className="f-cap">For operations teams</span>
          <h4>Grow without hiring.</h4>
          <p>Automation that quietly runs the repetitive half of your week.</p>
          <div className="f-row"><span className="f-btn">Book a demo</span><span className="f-btn ghost">How it works</span></div>
        </div>
      </div>

      <div className="frag frag-c f-form">
        <strong className="f-cap">Tell us about the work</strong>
        <div className="f-two">
          <label><span>Name</span><u>Priya Raman</u></label>
          <label><span>Work email</span><u>priya@meridian.in<em /></u></label>
        </div>
        <span className="f-btn wide">Send enquiry</span>
        <span className="f-note">Usually answered the same day.</span>
      </div>
    </>
  );
}

export default function BuildKinds() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const allowed =
      document.documentElement.classList.contains("motion") &&
      window.matchMedia("(min-width: 901px)").matches;
    if (!allowed) return;

    gsap.registerPlugin(ScrollTrigger);
    el.classList.add("is-rail");

    const ctx = gsap.context((self) => {
      const q = self.selector as (s: string) => HTMLElement[];
      const track = q(".kinds-track")[0];
      const rail = q(".kinds-rail")[0];
      const panels = q(".kind");
      const stages = q(".kind-stage");
      const bar = q(".kinds-bar i")[0];
      if (!track || !rail) return;

      const last = KINDS.length - 1;
      const near = panels.map(() => false);
      let shown = -1;

      // The section is one viewport tall, so on a short window the pieces have to come down to
      // fit. On a 700px-tall window the enquiry form was hanging out through the bottom of its
      // panel and over the footer.
      //
      // This has to go through gsap rather than the CSS `scale` property. The moment gsap takes
      // over an element's transform it writes `scale: none` inline to stop the independent
      // property compounding with its matrix — which silently wiped both an inline scale set
      // here and the `max-height` fallbacks in the stylesheet, so those media queries had never
      // once applied while the rail was pinned. That is why the notched version still spilled.
      //
      // offsetHeight is layout, so a transform does not disturb it and there is nothing to reset
      // before measuring. Reads first, then writes, and only on refresh — never in a scrub frame.
      const fitK = KINDS.map(() => 1);
      const fit = () => {
        const want = panels.map((p, i) => {
          const cs = getComputedStyle(p);
          const room = p.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 1;
          // floored, not rounded: rounding up left the tallest panel a pixel proud of the edge
          return Math.max(0.6, Math.min(1, Math.floor((room / stages[i].offsetHeight) * 1000) / 1000));
        });
        want.forEach((k, i) => { fitK[i] = k; gsap.set(stages[i], { scale: k }); });
      };
      fit();

      // onUpdate only runs once the pin starts, and the section is on screen before that — so the
      // first panel's pieces are in place from the beginning rather than fading in late.
      if (panels[0]) { panels[0].dataset.near = "1"; near[0] = true; }

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => "+=" + Math.max(1, track.scrollWidth - rail.clientWidth) * 1.25,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: fit,
        onUpdate: (s) => {
          const travel = Math.max(0, track.scrollWidth - rail.clientWidth);
          gsap.set(track, { x: -travel * s.progress });

          // each stage drifts against the rail, so the pieces have their own depth going past
          const pos = s.progress * last;
          stages.forEach((stage, i) => {
            const raw = pos - i;
            const d = Math.max(-1, Math.min(1, raw));
            // the fit scale rides along: gsap owns the whole transform on this element
            gsap.set(stage, { x: d * -46, rotate: d * -1.1, scale: fitK[i] });

            // the pieces land as their panel arrives; the flag only flips, so no write per frame
            const isNear = Math.abs(raw) < 0.92;
            if (isNear !== near[i]) { near[i] = isNear; panels[i].dataset.near = isNear ? "1" : "0"; }
          });

          if (bar) gsap.set(bar, { scaleX: 0.04 + s.progress * 0.96 });

          const on = Math.round(pos);
          if (on !== shown) { shown = on; el.dataset.on = String(on); }
        },
      });

      return () => st.kill();
    }, el);

    return () => { ctx.revert(); el.classList.remove("is-rail"); };
  }, []);

  return (
    <section className="kinds sec-cream" ref={ref} data-on="0" aria-labelledby="kinds-title">
      <div className="wrap kinds-head">
        <div>
          <span className="eyebrow">What we build</span>
          <h2 className="kicker" id="kinds-title">Four kinds of site,<br />one standard.</h2>
        </div>
        <p className="kinds-lede">
          Different jobs, different shapes — and the same build underneath. Here is the sort of
          thing that ends up on each one.
        </p>
      </div>

      <div className="kinds-rail">
        <div className="kinds-track">
          {KINDS.map((k, i) => (
            <article className="kind" key={k.key} data-i={i}>
              <div className="kind-say">
                <span className="kind-n">{k.n}</span>
                <h3>{k.h}</h3>
                <p>{k.p}</p>
                <ul className="kind-has">
                  {k.has.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="kind-meta"><b>{k.weeks}</b><span>typical build</span></div>
              </div>
              <div className="kind-stage" aria-hidden="true">
                <Stage kind={k.key} />
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="wrap kinds-foot">
        <ol className="kinds-dots" aria-hidden="true">
          {KINDS.map((k, i) => <li key={k.key} data-i={i}>{k.h}</li>)}
        </ol>
        <span className="kinds-bar" aria-hidden="true"><i /></span>
      </div>
    </section>
  );
}
