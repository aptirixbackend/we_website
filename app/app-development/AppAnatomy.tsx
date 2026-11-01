"use client";

import { useEffect, useRef } from "react";
import { Boxes, CreditCard, BellRing, RefreshCw, ShieldCheck, Play, Check } from "lucide-react";

/* The parts every app needs, pointed at rather than listed.
 *
 * This was a six-card feature grid — the same grid as three other pages. An app is a thing with
 * parts, so it is drawn as one: a phone in the middle and six labels either side, each on a
 * leader line running to the edge of the device. Those lines are the whole idea, so they are
 * what animates — each draws out from its label as the row arrives, on the site's existing
 * reveal pass rather than a trigger of its own.
 *
 * The leaders are plain horizontal rules in a three-column grid, which means no measuring and
 * nothing to keep in register when the type reflows. Below 900px the columns stack, the leaders
 * are hidden and it falls back to an honest two-column list.
 */
const LEFT = [
  { Icon: Boxes, h: "Accounts and roles", p: "Sign-in, profiles and permissions, with the admin side to manage them." },
  { Icon: CreditCard, h: "Payments", p: "Razorpay or Stripe, subscriptions and one-offs, with receipts and refund paths." },
  { Icon: BellRing, h: "Push notifications", p: "The nudges that bring people back — scheduled, targeted, easy to turn off." },
];

const RIGHT = [
  { Icon: RefreshCw, h: "Offline and sync", p: "Still opens on a bad train connection, and catches up when the signal returns." },
  { Icon: ShieldCheck, h: "Store compliance", p: "Privacy labels, data-deletion routes and the policy pages both stores insist on." },
  { Icon: Play, h: "Releases without drama", p: "Versioned builds, staged rollouts and a way back if a release goes wrong." },
];

export default function AppAnatomy() {
  const ref = useRef<HTMLDivElement>(null);

  // the leaders draw themselves on arrival. Its own observer rather than the site's reveal pass:
  // that pass animates opacity and y, and these need a scale that starts from the label end.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".anat-item"));
    if (!document.documentElement.classList.contains("motion")) {
      items.forEach((i) => i.classList.add("is-on"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-on");
        io.unobserve(e.target);
      }),
      { threshold: 0.45 }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <div className="anat" ref={ref}>
      <ul className="anat-col anat-l">
        {LEFT.map((f) => (
          <li className="anat-item" key={f.h} data-reveal>
            <div className="anat-say">
              <h3><f.Icon size={15} strokeWidth={2} aria-hidden />{f.h}</h3>
              <p>{f.p}</p>
            </div>
            <span className="anat-lead" aria-hidden="true"><i /></span>
          </li>
        ))}
      </ul>

      <div className="anat-mid" aria-hidden="true">
        <div className="ph ph-sm">
          <span className="ph-notch" />
          <div className="ph-screen">
            <div className="ph-pane anat-pane">
              <div className="ph-bar"><span className="anat-av">RK</span><b>Your account</b></div>
              <div className="anat-push"><BellRing size={11} strokeWidth={2.4} />Your order is 12 minutes away</div>
              <div className="anat-card">
                <b>Order #4821</b>
                <em>3 items · Anna Nagar</em>
                <span className="anat-sync"><RefreshCw size={10} strokeWidth={2.6} />Saved offline</span>
              </div>
              <span className="ph-cta">Pay ₹665</span>
              <div className="anat-foot">
                <span><ShieldCheck size={10} strokeWidth={2.4} />Privacy</span>
                <span className="anat-ver"><Check size={10} strokeWidth={3} />v2.4.1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ul className="anat-col anat-r">
        {RIGHT.map((f) => (
          <li className="anat-item" key={f.h} data-reveal>
            <span className="anat-lead" aria-hidden="true"><i /></span>
            <div className="anat-say">
              <h3><f.Icon size={15} strokeWidth={2} aria-hidden />{f.h}</h3>
              <p>{f.p}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
