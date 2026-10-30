import Image from "next/image";
import Link from "next/link";
import BookDemo from "../BookDemo";

// The close: the one place the mascot appears, on a call, lit by the brand's orange.
export default function FinalCta() {
  return (
    <section className="section dark" aria-labelledby="cta-title" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="cta-panel" data-reveal>
          <div className="cta-copy">
            <span className="pill">Let’s talk</span>
            <h2 className="h2" id="cta-title">Ready to put your busywork on <span className="accent-text">autopilot?</span></h2>
            <p className="lead">Book a free 20-minute call. We’ll show you exactly what we’d automate first: no slides, just a live demo.</p>
            <div className="btns">
              <BookDemo className="btn btn-primary btn-lg" label="Book a free call" />
              <Link className="btn btn-ghost btn-lg" href="/contact">Talk to the team</Link>
            </div>
          </div>
          <div className="cta-art" aria-hidden="true">
            <Image src="/call_rabbit.png" alt="" fill sizes="(max-width: 860px) 100vw, 520px" />
          </div>
        </div>
      </div>
    </section>
  );
}
