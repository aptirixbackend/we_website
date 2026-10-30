// Shared site data: service links (nav, menu, footer) and contact details.

export const VOICE_AGENT_URL = "https://callagent.lazyrabbit.in";

export const SERVICES = [
  { key: "voice", href: VOICE_AGENT_URL, label: "AI Voice Agents", note: "Calls answered and placed for you", ext: true },
  { key: "chat", href: "/chatbot", label: "AI Chatbots", note: "Your website and WhatsApp, always replying" },
  { key: "auto", href: "/business-automation", label: "Business Automation", note: "Data that moves itself between tools" },
  { key: "web", href: "/web-development", label: "Web Development", note: "Fast sites with AI built in" },
  { key: "app", href: "/app-development", label: "App Development", note: "iOS, Android and web apps" },
] as const;

export const CONTACT = {
  email: "info@lazyrabbit.in",
  phone: "+91 90947 70827",
  tel: "+919094770827",
  address: "715-A, 7th Floor, Spencer Plaza, Mount Road (Anna Salai), Chennai 600002",
};

/** Languages the call-agent backend accepts for a demo call (call_agent api.py LANGUAGES). */
export const CALL_LANGUAGES = [
  { code: "tamil", label: "Tamil" },
  { code: "hindi", label: "Hindi" },
  { code: "telugu", label: "Telugu" },
  { code: "malayalam", label: "Malayalam" },
  { code: "kannada", label: "Kannada" },
  { code: "english", label: "English" },
] as const;

/** Normalise a typed phone number to E.164, assuming India for bare 10-digit numbers. */
export function normPhone(v: string): string {
  const s = v.replace(/[^\d+]/g, "");
  if (s.startsWith("+")) return s;
  if (/^\d{10}$/.test(s)) return "+91" + s;
  if (/^91\d{10}$/.test(s)) return "+" + s;
  if (/^0\d{10}$/.test(s)) return "+91" + s.slice(1);
  return s ? "+" + s : s;
}
