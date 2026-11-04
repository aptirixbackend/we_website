import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SiteMotion from "./components/SiteMotion";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Analytics from "./components/Analytics";
import WelcomeBack from "./components/WelcomeBack";
import { SITE_URL } from "./lib/seo";

// Runs before first paint: "js" means scripts run, "motion" means scroll motion is on (no reduced-motion
// preference). If the motion layer hasn't started after 4s (blocked or failed script), motion is switched
// off again so nothing waiting to animate in stays hidden.
const MOTION_BOOT = `(function(){var d=document.documentElement;d.classList.add("js");
if(!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))d.classList.add("motion");
setTimeout(function(){if(!window.__lrMotion){d.classList.remove("motion");d.classList.add("motion-failed")}},4000)})();`;

// Structured data (JSON-LD) — rendered server-side so search engines and AI answer engines
// (ChatGPT, Gemini, Perplexity, etc.) can read exactly what LazyRabbit is, where it operates and
// which services it offers.
//
// This is the site-wide half only. What each page IS — a service, the work index, the about page
// — is declared by that page through app/lib/schema.ts. A FAQPage node used to sit in this graph,
// which shipped four answers on all ten pages while none of them had those answers on screen;
// FAQPage markup is only valid where a reader can see the answer, so it now ships on the home
// page alone and is built from the accordion's own list.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "LazyRabbit",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 1254, height: 1254 },
      description:
        "AI automation agency in India building AI voice agents, AI chatbots, business automation, and web & mobile apps.",
      email: "info@lazyrabbit.in",
      telephone: "+91-90947-70827",
      address: {
        "@type": "PostalAddress",
        streetAddress: "715-A, 7th Floor, Spencer Plaza, Mount Road (Anna Salai)",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600002",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
      slogan: "We automate. You elevate.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "LazyRabbit",
      description:
        "AI automation agency — AI voice agents, chatbots, business automation, and web & app development.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "LazyRabbit — AI Automation Agency",
      image: `${SITE_URL}/logo.png`,
      url: SITE_URL,
      telephone: "+91-90947-70827",
      email: "info@lazyrabbit.in",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "715-A, 7th Floor, Spencer Plaza, Mount Road (Anna Salai)",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600002",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI & software services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Voice Agents", url: "https://callagent.lazyrabbit.in" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Chatbots", url: `${SITE_URL}/chatbot` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Automation", url: `${SITE_URL}/business-automation` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development", url: `${SITE_URL}/web-development` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "App Development", url: `${SITE_URL}/app-development` } },
        ],
      },
    },
  ],
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

// SEO — kept identical to the existing lazyrabbit.in so current rankings/indexing are preserved.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LazyRabbit — AI Automation Agency",
    template: "%s | LazyRabbit",
  },
  description:
    "We build AI that works while you chill. AI voice agents, chatbots, business automation, web & mobile app development — built to scale your business.",
  keywords: [
    "AI automation agency",
    "AI voice agents",
    "AI chatbots",
    "business automation",
    "web development",
    "mobile app development",
    "LazyRabbit",
  ],
  authors: [{ name: "LazyRabbit" }],
  creator: "LazyRabbit",
  // Plain files in public/, not app/icon.png: Next serves file-convention icons as
  // /icon.png?icon.<hash>.png and the hash moves whenever the image does, while Google asks for a
  // favicon URL that stays put. callagent.lazyrabbit.in links a bare /logo.png and has its favicon
  // in Google; this site linked the hashed one and, from the November 2026 re-crawl, had none.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "LazyRabbit",
    title: "LazyRabbit — AI Automation Agency",
    description:
      "We build AI that works while you chill. AI voice agents, chatbots, automation, and web & app development.",
    // 1200x630, not the 1254-square logo: every network that honours summary_large_image was
    // letterboxing a square and cropping the wordmark out of it.
    images: [{
      url: "/og.png", width: 1200, height: 630,
      alt: "LazyRabbit — we automate, you elevate. AI voice agents, chatbots and business automation.",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LazyRabbit — AI Automation Agency",
    description:
      "We build AI that works while you chill. AI voice agents, chatbots, automation, and web & app development.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteMotion>
          <Nav />
          {children}
          <Footer />
        </SiteMotion>
        <Analytics />
        <WelcomeBack />
      </body>
    </html>
  );
}
