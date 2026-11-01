import Image from "next/image";
import Link from "next/link";
import { Clock, Video, IndianRupee } from "lucide-react";
import BookDemo from "../BookDemo";

// What the call actually costs you, under the buttons. The panel had a column of empty space
// below the copy and a rabbit sitting in a visible rectangle beside it; these fill the first and
// answer the three things anyone hesitates over before booking.
const REASSURE = [
  { Icon: Clock, t: "20 minutes" },
  { Icon: Video, t: "A live demo, not slides" },
  { Icon: IndianRupee, t: "Free, no commitment" },
];

// The close: the one place the mascot appears, on a call, lit by the brand's orange.
export default function FinalCta() {
  return (
    <section className="section dark" aria-labelledby="cta-title" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="cta-panel" data-reveal>
          <span className="cta-glow" aria-hidden="true" />
          <div className="cta-copy">
            {/* the motto closes the page as well as opening it */}
            <span className="pill">We automate. You elevate.</span>
            <h2 className="h2" id="cta-title">Ready to stop running the <span className="accent-text">busywork?</span></h2>
            <p className="lead">Book a free 20-minute call. We’ll map your business end to end and show you exactly what we’d automate first: no slides, just a live demo.</p>
            <div className="btns">
              <BookDemo className="btn btn-primary btn-lg" label="Book a free call" />
              <Link className="btn btn-ghost btn-lg" href="/contact">Talk to the team</Link>
            </div>
            <ul className="cta-reassure">
              {REASSURE.map((r) => (
                <li key={r.t}><r.Icon size={15} strokeWidth={2.2} aria-hidden />{r.t}</li>
              ))}
            </ul>
          </div>
          <div className="cta-art" aria-hidden="true">
            <Image src="/call_rabbit.png" alt="" fill sizes="(max-width: 860px) 100vw, 560px" />
          </div>
        </div>
      </div>
    </section>
  );
}
