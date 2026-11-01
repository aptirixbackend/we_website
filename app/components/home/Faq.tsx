import { Plus } from "lucide-react";
import { CONTACT } from "../../lib/site";

// Kept in step with the FAQ in the JSON-LD (layout.tsx): search engines want it visible on the page.
const FAQ = [
  ["What does LazyRabbit do?", "We build AI voice agents, AI chatbots, business automation, and web and mobile apps that handle repetitive work, so your team can focus on higher-value tasks."],
  ["Which languages do the AI agents speak?", "74 and counting, on calls and in chat — English, Tamil, Hindi, Telugu, Malayalam and Kannada among them, including the half-English most people actually speak."],
  ["What happens when the AI can’t help?", "It transfers the call or chat to a person on your team whenever one is needed."],
  ["How long does it take to go live?", "Usually two to three weeks: a working prototype in the first, then launch on your number, website and tools."],
  ["Will it work with the tools we already use?", "Yes. We connect it to your phone line, WhatsApp, calendar, CRM and spreadsheets, so it works inside your existing workflow."],
  ["Where is LazyRabbit based?", `${CONTACT.address}. We work with businesses across India and beyond.`],
];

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
