"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Workflow, Ship, Users, Handshake, Radar, PhoneCall, Check, Search, FileUp } from "lucide-react";

/* Five products, dealt as a deck.
 *
 * The other service pages already use the obvious scroll mechanics — a pinned horizontal rail on
 * web development, a pinned conversation on chatbot, the filmstrip at home — so this one stacks.
 * Each card sticks under the nav and the next one slides up over it, a little lower and a little
 * smaller, until the five sit as a pile you can see the edges of. It suits the content: these are
 * five separate things we sell, not five steps of one thing.
 *
 * The stacking itself is `position: sticky`, so it costs nothing and it still works with the
 * script off. gsap only adds the scale and dim of the cards underneath, and it writes those to an
 * inner wrapper — a transform on the sticky element itself makes it a containing block, which is
 * how you lose the stick.
 *
 * Each card carries one real piece of that product's interface rather than a screenshot: the job
 * board assigning itself, the bot reading an invoice off a PDF, a payroll total, a lead with its
 * next follow-up already set, a site being read for leads. Built in markup, so it stays sharp and
 * never goes out of date.
 */
const PRODUCTS = [
  {
    key: "leadrabbit",
    Icon: Radar,
    name: "Lead Rabbit",
    tag: "Paste your website. Get leads.",
    p: "Lead Rabbit starts by reading your own site — what you actually sell, the keywords you rank for, how the site is built, and who you are up against. Then it goes looking, scores what it finds, and hands over the businesses worth calling rather than a list of thousands.",
    modules: [
      "Reads your site: what you sell, keywords, SEO and design",
      "Works out who your competitors are and where they win",
      "Finds matching businesses and scores every one",
      "Quality over volume — the ones worth a call",
      "Handed straight to the CRM, deduped",
      "Re-run it as your market moves",
    ],
  },
  {
    key: "callagent",
    Icon: PhoneCall,
    name: "LazyRabbit CallAgent",
    tag: "Calls made and answered, both ways",
    p: "The step between a lead and a customer. Voice agents ring the people Lead Rabbit found and pick up the ones who ring you — understanding what they want, answering what they ask, qualifying them and putting the appointment in the diary, in their own language and at any hour.",
    modules: [
      "Outbound calls to new leads, inbound calls answered",
      "Understands the requirement and qualifies the lead",
      "Answers questions from your own prices and policies",
      "Books appointments and demos into a real calendar",
      "74+ languages, including the half-English people speak",
      "Every call transcribed and written to the CRM",
    ],
  },
  {
    key: "crm",
    Icon: Handshake,
    name: "LazyRabbit CRM",
    tag: "Every lead worked, nothing dropped",
    p: "Where an enquiry goes after it arrives. Leads are captured, given an owner, chased on a schedule and moved through your stages — with the follow-ups, the campaigns and the record of every conversation handled by the system instead of by somebody's memory.",
    modules: [
      "Every enquiry captured, whatever channel it came in on",
      "Assigned automatically, with an owner and a deadline",
      "Follow-ups scheduled and chased on their own",
      "Stages from new to won, with nothing stuck in between",
      "Marketing campaigns out to the right segment",
      "The whole conversation history on the customer record",
    ],
  },
  {
    key: "connect",
    Icon: Workflow,
    name: "LazyRabbit Connect",
    tag: "Your whole workflow, automated",
    p: "Every business runs on the same handful of decisions, made over and over: who takes this job, what happens when it is finished, who needs telling. Connect is where we build those into a system of your own — complete automation shaped around how your business already works, not a template you bend to fit.",
    modules: [
      "Jobs assigned to the right person by skill, area or workload",
      "Work moves itself along — raised, assigned, done, billed",
      "Approvals routed and chased without anyone remembering",
      "Alerts when something stalls, before a customer notices",
      "Your existing tools wired in, so nothing is typed twice",
      "Built around your workflow, whatever shape it is",
    ],
  },
  {
    key: "erp",
    Icon: Users,
    name: "LazyRabbit ERP",
    tag: "Every employee, in one system",
    p: "The people side of the business, handled end to end. Who works for you, what they are paid, what they are owed and what they have signed — attendance through payroll through paperwork, so none of it lives in a spreadsheet on somebody's laptop.",
    modules: [
      "Every employee's record, documents and history in one place",
      "Attendance and leave, requested and approved in the system",
      "Payroll runs with your own earning and deduction components",
      "Payslips, ID cards and offer letters generated as PDFs",
      "Expenses and reimbursements routed for approval",
      "Multi-company from the start",
    ],
  },
  {
    key: "export",
    Icon: Ship,
    name: "Export Connect",
    tag: "Run the whole export desk from a chat",
    p: "Buyers and sellers, invoices, shipments, GST and payments all in one place — with a bot sitting across the lot. Send it a PDF invoice and it reads the details, files them against the right buyer and tells them it is on the way. Ask it a question instead of opening a dashboard to find out.",
    modules: [
      "Buyers, sellers and the whole history of each in one place",
      "Invoices, packing lists and shipping documents",
      "Shipments tracked from booking through to delivery",
      "GST, tax and payments followed to settlement",
      "Send a PDF invoice — the bot reads it, files it, tells the buyer",
      "Ask the bot rather than checking the dashboard yourself",
    ],
  },
];

function Vig({ k }: { k: string }) {
  if (k === "callagent") {
    return (
      <div className="vig">
        <div className="vig-bar"><b>CallAgent</b><span className="vig-live"><i />on a call · 00:48</span></div>
        <div className="vig-chat">
          <div className="vig-b in">Hi, is the 2BHK in Velachery still available?</div>
          <div className="vig-b out">Yes — ₹28,000 a month. Shall I book you a visit on Saturday?</div>
          <div className="vig-b in">Saturday at 11 works.</div>
        </div>
        <span className="vig-ok vig-ok-row"><Check size={12} strokeWidth={3} aria-hidden />Visit booked, and written to the CRM</span>
      </div>
    );
  }

  if (k === "export") {
    return (
      <div className="vig">
        <div className="vig-bar"><b>Export bot</b><span className="vig-live"><i />online</span></div>
        <div className="vig-chat">
          <div className="vig-b out"><FileUp size={13} strokeWidth={2.2} aria-hidden />INV-118.pdf</div>
          <div className="vig-b in">
            Read <b>INV/24-25/118</b> — 42 bales, $20,140. Filed to Al Mansoor Trading, and I’ve told them it ships Friday.
          </div>
          <div className="vig-b out">What’s pending from Dubai?</div>
          <div className="vig-b in">3 shipments, $54,200 outstanding. GST filed to March.</div>
        </div>
      </div>
    );
  }

  if (k === "erp") {
    return (
      <div className="vig">
        <div className="vig-bar"><b>March payroll</b><span>24 staff</span></div>
        <div className="vig-pad">
          <div className="vig-line"><span>Gross</span><b>₹18,40,000</b></div>
          <div className="vig-line"><span>Deductions</span><b>₹2,16,400</b></div>
          <div className="vig-tot"><span>Net payable</span><b>₹16,23,600</b></div>
          <div className="vig-btns">
            <span className="vig-btn">Run payroll</span>
            <span className="vig-ok"><Check size={12} strokeWidth={3} aria-hidden />24 payslips</span>
          </div>
        </div>
      </div>
    );
  }

  if (k === "crm") {
    return (
      <div className="vig">
        <div className="vig-bar"><b>Nandi Foods</b><span className="vig-tagp">Qualified</span></div>
        <div className="vig-pad">
          <div className="vig-line"><span>Owner</span><b>Priya R.</b></div>
          <div className="vig-line"><span>Source</span><b>Website enquiry</b></div>
          <div className="vig-line"><span>Next follow-up</span><b>Tomorrow, 10:30</b></div>
          <span className="vig-ok"><Check size={12} strokeWidth={3} aria-hidden />Reminder and message scheduled</span>
          <div className="vig-track">
            <i className="done">New</i><i className="done">Contacted</i><i className="on">Qualified</i><i>Won</i>
          </div>
        </div>
      </div>
    );
  }

  if (k === "leadrabbit") {
    return (
      <div className="vig">
        <div className="vig-bar"><b>Lead Rabbit</b><span>Reading your site</span></div>
        <div className="vig-pad">
          <span className="vig-url"><Search size={12} strokeWidth={2.4} aria-hidden />yourbusiness.in</span>
          <div className="vig-stats">
            <div><b>42</b><span>keywords</span></div>
            <div><b>78</b><span>SEO score</span></div>
            <div><b>6</b><span>competitors</span></div>
          </div>
          <div className="vig-tot"><span>Qualified leads</span><b>128</b></div>
          <span className="vig-ok"><Check size={12} strokeWidth={3} aria-hidden />Scored and sent to your CRM</span>
        </div>
      </div>
    );
  }

  return (
    <div className="vig">
      <div className="vig-bar"><b>Today’s jobs</b><span>9 open</span></div>
      <div className="vig-jobs">
        <div className="vig-job">
          <span className="vig-av">KM</span>
          <div><b>Site survey — Adyar</b><em>Karthik M. · nearest, free until 2</em></div>
          <span className="vig-auto">auto</span>
        </div>
        <div className="vig-job">
          <span className="vig-av alt">DS</span>
          <div><b>AMC service — T. Nagar</b><em>Divya S. · holds the AMC contract</em></div>
          <span className="vig-auto">auto</span>
        </div>
        <div className="vig-job">
          <span className="vig-av done"><Check size={13} strokeWidth={3} aria-hidden /></span>
          <div><b>Install — Velachery</b><em>Closed, invoice raised</em></div>
          <span className="vig-auto ok">done</span>
        </div>
      </div>
    </div>
  );
}

export default function ProductDeck() {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const allowed =
      document.documentElement.classList.contains("motion") &&
      window.matchMedia("(min-width: 901px)").matches;
    if (!allowed) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context((self) => {
      const q = self.selector as (s: string) => HTMLElement[];
      const cards = q(".deck-card");
      const inners = q(".deck-in");
      const dims = q(".deck-dim");

      // Each card settles back as the next one comes up over it: it shrinks a little and darkens.
      //
      // The darkening is a scrim INSIDE the card, not opacity on the card. Fading the card itself
      // made it translucent, and a translucent card in a stack shows the one underneath straight
      // through it — two products' worth of text on top of each other.
      //
      // The run is the next card travelling from near the bottom of the window to its own resting
      // place, which is the stretch of scroll where this one is actually being covered.
      cards.slice(0, -1).forEach((_, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top 78%",
            // where the next card comes to rest — read from its own sticky offset
            end: () => "top top+=" + (parseFloat(getComputedStyle(cards[i + 1]).top) || 120),
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });
        tl.to(inners[i], { scale: 0.945, ease: "none" }, 0)
          .to(dims[i], { opacity: 0.55, ease: "none" }, 0);
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ol className="deck" ref={ref}>
      {PRODUCTS.map((pr, i) => (
        <li className="deck-card" key={pr.key} style={{ ["--i" as string]: i }}>
          <article className="deck-in">
            <header className="deck-head">
              <span className="deck-ic"><pr.Icon size={20} strokeWidth={1.9} aria-hidden /></span>
              <div className="deck-name">
                <h3>{pr.name}</h3>
                <p>{pr.tag}</p>
              </div>
              <span className="deck-n">{String(i + 1).padStart(2, "0")}</span>
            </header>

            <div className="deck-body">
              <div className="deck-say">
                <p>{pr.p}</p>
                <ul className="deck-mods">
                  {pr.modules.map((m) => (
                    <li key={m}><Check size={13} strokeWidth={3} aria-hidden />{m}</li>
                  ))}
                </ul>
              </div>
              <div className="deck-vig" aria-hidden="true"><Vig k={pr.key} /></div>
            </div>
            <span className="deck-dim" aria-hidden="true" />
          </article>
        </li>
      ))}
    </ol>
  );
}
