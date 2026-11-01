import { CONTACT } from "./site";

/* The FAQ, in one place, because the page and the structured data had drifted.
 *
 * The accordion on the home page asked six questions; the FAQPage markup in the layout answered a
 * different four, in different words, on every page of the site. Google's rule for FAQPage is that
 * the question and answer are visible on the page carrying the markup, so four invisible answers
 * repeated across ten pages was the worst of both: nothing to show for the markup, and a
 * discrepancy to be penalised for.
 *
 * Now the accordion renders this and the home page emits this, so they cannot disagree, and the
 * markup ships only on the page where the answers are on screen.
 */
export const FAQ: [question: string, answer: string][] = [
  ["What does LazyRabbit do?", "We build AI voice agents, AI chatbots, business automation, and web and mobile apps that handle repetitive work, so your team can focus on higher-value tasks."],
  ["Which languages do the AI agents speak?", "74 and counting, on calls and in chat — English, Tamil, Hindi, Telugu, Malayalam and Kannada among them, including the half-English most people actually speak."],
  ["What happens when the AI can’t help?", "It transfers the call or chat to a person on your team whenever one is needed."],
  ["How long does it take to go live?", "Usually two to three weeks: a working prototype in the first, then launch on your number, website and tools."],
  ["Will it work with the tools we already use?", "Yes. We connect it to your phone line, WhatsApp, calendar, CRM and spreadsheets, so it works inside your existing workflow."],
  ["Where is LazyRabbit based?", `${CONTACT.address}. We work with businesses across India and beyond.`],
];
