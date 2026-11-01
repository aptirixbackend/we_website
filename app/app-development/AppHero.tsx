"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Apple, Play, Heart, X, Bike, ShoppingBag, Clock, Star } from "lucide-react";

/* The hero plays the apps rather than describing them.
 *
 * Five screens from five different kinds of product — a store, a dating app, a finance app, a
 * food and grocery order, a booking — cycling through one phone. One flow through one app made
 * the page read as though booking were all we build, which is the opposite of the point.
 *
 * A timer and not scroll, like the chatbot and automation heroes: this sits above the fold and
 * there is no scroll to drive it yet. Under reduced motion it rests on the first screen. The
 * slide is one transform on the track, so moving between screens costs a single composited move.
 */
const CAPS = ["Online stores", "Dating", "Banking & finance", "Food & grocery", "Bookings"];

export default function AppHero() {
  const [i, setI] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    timer.current = window.setInterval(() => setI((n) => (n + 1) % CAPS.length), 3000);
    return () => window.clearInterval(timer.current);
  }, []);

  return (
    <section className="page-hero sec-dark app-hero">
      <div className="wrap app-hero-in">
        <div className="app-say">
          <span className="eyebrow reveal">App Development</span>
          <h1 className="reveal">
            Apps that make it to the <em className="serif it">store.</em>
          </h1>
          <p className="sub reveal">
            iOS and Android from one codebase — stores, dating, finance, food and grocery delivery,
            bookings — shipped end to end and wired into the systems that run the rest of the
            business.
          </p>
          <div className="reveal app-btns">
            <Link href="/contact" className="btn btn-primary btn-lg">Book a free demo</Link>
            <Link href="/work" className="btn btn-ghost btn-lg">See all our work</Link>
          </div>
          <ul className="app-stores reveal">
            <li><Apple size={15} strokeWidth={2} aria-hidden />App Store</li>
            <li><Play size={14} strokeWidth={2} aria-hidden />Google Play</li>
            <li className="app-stores-n">3 products live</li>
          </ul>
        </div>

        <div className="app-phone-wrap reveal" aria-hidden="true">
          <div className="ph">
            <span className="ph-notch" />
            <div className="ph-screen">
              <div className="ph-track" style={{ transform: `translateX(${-i * 100}%)` }}>
                {/* 1 — an online store */}
                <div className="ph-pane">
                  <div className="ph-bar"><b>New in</b><span className="ph-pin"><ShoppingBag size={11} strokeWidth={2.4} />2</span></div>
                  <div className="ph-grid">
                    <div className="ph-prod"><span className="ph-ph"><Image src="/ui/app-shirt.webp" alt="" fill sizes="120px" /></span><b>Linen shirt</b><em>₹1,890</em></div>
                    <div className="ph-prod"><span className="ph-ph"><Image src="/ui/app-jacket.webp" alt="" fill sizes="120px" /></span><b>Fleece overshirt</b><em>₹6,900</em></div>
                    <div className="ph-prod"><span className="ph-ph"><Image src="/ui/app-trouser.webp" alt="" fill sizes="120px" /></span><b>Wide trouser</b><em>₹2,450</em></div>
                    <div className="ph-prod"><span className="ph-ph"><Image src="/ui/app-knit.webp" alt="" fill sizes="120px" /></span><b>Chunky knit</b><em>₹4,200</em></div>
                  </div>
                  <div className="ph-sum"><span>Bag · 2 items</span><b>₹8,790</b></div>
                  <span className="ph-cta">Checkout</span>
                </div>

                {/* 2 — dating */}
                <div className="ph-pane">
                  <div className="ph-bar"><b>Discover</b><span className="ph-pin"><Heart size={11} strokeWidth={2.4} />12</span></div>
                  <div className="ph-card">
                    <span className="ph-big"><Image src="/ui/app-person.webp" alt="" fill sizes="300px" /></span>
                    <div className="ph-card-in">
                      <b>Ananya, 26</b>
                      <em>Chennai · 3 km away</em>
                      <div className="ph-amen"><i>Coffee</i><i>Travel</i><i>Dogs</i></div>
                    </div>
                  </div>
                  <div className="ph-acts">
                    <span className="ph-act"><X size={19} strokeWidth={2.6} /></span>
                    <span className="ph-act like"><Heart size={19} strokeWidth={2.6} /></span>
                  </div>
                </div>

                {/* 3 — banking and finance */}
                <div className="ph-pane">
                  <div className="ph-bar"><b>Balance</b><span className="ph-pin">••4821</span></div>
                  <div className="ph-bal">₹1,24,580<em>Available</em></div>
                  <div className="ph-quick"><i>Send</i><i>Request</i><i>Pay bill</i></div>
                  <span className="ph-cap">Recent</span>
                  <div className="ph-tx"><span>Salary · Oct</span><b className="up">+₹85,000</b></div>
                  <div className="ph-tx"><span>Electricity board</span><b>−₹2,140</b></div>
                  <div className="ph-tx"><span>Grocery order</span><b>−₹1,480</b></div>
                  <div className="ph-tx"><span>Rent · November</span><b>−₹28,000</b></div>
                  <div className="ph-sum"><span>Spent this month</span><b>₹41,280</b></div>
                </div>

                {/* 4 — food and grocery delivery */}
                <div className="ph-pane">
                  <div className="ph-bar"><b>Order #4821</b><span className="ph-star"><Clock size={11} strokeWidth={2.4} />12 min</span></div>
                  <div className="ph-prog"><i className="done" /><i className="done" /><i className="on" /><i /></div>
                  <span className="ph-cap">On the way</span>
                  <div className="ph-row">
                    <span className="ph-thumb t2"><Bike size={16} strokeWidth={2.2} /></span>
                    <div><b>Arun is riding over</b><em>1.4 km away · Anna Nagar</em></div>
                  </div>
                  <div className="ph-row">
                    <span className="ph-thumb"><Image src="/ui/app-food1.webp" alt="" fill sizes="38px" /></span>
                    <div><b>Paneer butter masala</b><em>2 × regular</em></div>
                    <span className="ph-price">₹340</span>
                  </div>
                  <div className="ph-row">
                    <span className="ph-thumb"><Image src="/ui/app-food2.webp" alt="" fill sizes="38px" /></span>
                    <div><b>Chicken biryani</b><em>1 × family</em></div>
                    <span className="ph-price">₹290</span>
                  </div>
                  <div className="ph-tx"><span>Delivery</span><b>₹35</b></div>
                  <div className="ph-sum"><span>Total paid</span><b>₹665</b></div>
                  <span className="ph-cta">Track on map</span>
                </div>

                {/* 5 — bookings */}
                <div className="ph-pane">
                  <div className="ph-bar"><b>Smash Arena</b><span className="ph-star"><Star size={11} strokeWidth={2.4} />4.8</span></div>
                  <span className="ph-ph wide"><Image src="/ui/app-court.webp" alt="" fill sizes="300px" /></span>
                  <div className="ph-amen"><i>Indoor</i><i>Floodlit</i><i>Parking</i></div>
                  <div className="ph-days"><i>Fri</i><i className="on">Sat</i><i>Sun</i><i>Mon</i></div>
                  <div className="ph-slots"><i>5:00</i><i>6:00</i><i className="on">7:00</i><i className="gone">8:00</i></div>
                  <div className="ph-sum"><span>Court 2 · 1 hour</span><b>₹600</b></div>
                  <span className="ph-cta">Pay ₹600</span>
                </div>
              </div>
            </div>
          </div>
          <div className="app-caps">
            {CAPS.map((c, n) => (
              <span key={c} data-on={n === i ? "1" : "0"}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
