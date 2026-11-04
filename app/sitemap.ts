import type { MetadataRoute } from "next";
import { SITE_URL as BASE_URL } from "./lib/seo";

// The routes the site already had indexed, so nothing drops out of Google, plus any added since.
// /voice-agent stays: it is not a page here, it redirects to the call-agent subdomain.
const routes = [
  "",
  "/voice-agent",
  "/chatbot",
  "/business-automation",
  "/web-development",
  "/app-development",
  "/work",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
