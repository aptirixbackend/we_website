import { Flag, Telescope } from "lucide-react";

/* Mission and vision, as two panels rather than two paragraphs under two headings.
 *
 * They were built over the mountain and skyline artwork first. The pictures were handsome and
 * they were also the third and fourth illustration on one page, which is how an about page stops
 * reading as a company and starts reading as a mascot. So the panels keep their shape and lose
 * the photographs: the surface, the hairline and the single corner glow are the same furniture
 * the rest of the site is built from, and the words are what is actually being claimed.
 */
const AIMS = [
  {
    k: "Mission",
    Icon: Flag,
    h: "Put one connected system inside businesses that still run on memory.",
    p: "Most of the companies we meet are held together by one person who remembers everything and a WhatsApp group that forgets. We replace that with something that answers the phone, writes the record and chases the follow-up — and we would rather it paid for itself in the first quarter than impress anyone in a slide.",
  },
  {
    k: "Vision",
    Icon: Telescope,
    h: "Small companies competing on judgement, not on how late they stay.",
    p: "A ten-person firm already has better taste and faster decisions than the giant across the road. What it does not have is the back office. When the repetitive half of the work simply runs itself, that gap closes — and the advantage goes back to the people who are actually good at the job.",
  },
];

export default function Aim() {
  return (
    <div className="aims">
      {AIMS.map((a) => (
        <article className="aim reveal" key={a.k}>
          <span className="aim-glow" aria-hidden="true" />
          <span className="aim-ic"><a.Icon size={20} strokeWidth={1.8} aria-hidden /></span>
          <span className="aim-k">{a.k}</span>
          <h3>{a.h}</h3>
          <p>{a.p}</p>
        </article>
      ))}
    </div>
  );
}
