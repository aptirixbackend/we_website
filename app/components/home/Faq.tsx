import { Plus } from "lucide-react";
import { CONTACT } from "../../lib/site";
// The same list the home page emits as FAQPage markup, so the answers on screen and the answers
// in the structured data cannot drift apart.
import { FAQ } from "../../lib/faq";

export default function Faq() {
  return (
    <section className="section light" id="questions" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <span className="pill" data-reveal>FAQ</span>
          <h2 className="h2 grad" id="faq-title" data-split>Questions, answered.</h2>
          <p className="lead" data-reveal>Can’t find what you’re looking for? Talk to the team directly.</p>
          <div className="card contact-card" data-reveal>
            <small>Email us</small><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <small style={{ marginTop: 10 }}>Call us</small><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          </div>
        </div>
        <div data-reveal>
          {FAQ.map(([q, a], i) => (
            <details className="qa" key={q} open={i === 0}>
              <summary>{q}<i aria-hidden="true"><Plus size={16} strokeWidth={2.2} /></i></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
