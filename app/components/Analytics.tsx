"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getConsent, setConsent, initAnalytics } from "../lib/track";

// EEA + UK (+ Switzerland) — where non-essential/analytics cookies legally need prior opt-in.
const OPT_IN_COUNTRIES = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",   // EU
  "IS", "LI", "NO",                                                          // rest of EEA
  "GB", "CH",                                                                // UK, Switzerland
]);

type Mode = "deciding" | "optin" | "info" | "hidden";

// Cookie-consent banner. In EU/UK it asks (opt-in — nothing set until Accept); elsewhere it grants
// privacy-friendly analytics by default and simply informs (dismissible). Mounted once in the layout.
export default function Analytics() {
  const [mode, setMode] = useState<Mode>("deciding");

  useEffect(() => {
    initAnalytics();                                   // resume if consent was granted before
    const prior = getConsent();
    if (prior === "granted" || prior === "denied") { setMode("hidden"); return; }

    let alive = true;
    (async () => {
      let optIn = true;                                // if geo is unknown, use the stricter opt-in
      try {
        const r = await fetch("/api/geo", { cache: "no-store" });
        const cc = ((await r.json())?.country || "").toUpperCase();
        optIn = cc ? OPT_IN_COUNTRIES.has(cc) : true;
      } catch { optIn = true; }
      if (!alive) return;
      if (optIn) {
        setMode("optin");
      } else {
        setConsent("granted");                         // info-only regions: analytics on by default
        setMode("info");
      }
    })();
    return () => { alive = false; };
  }, []);

  function decide(v: "granted" | "denied") { setConsent(v); setMode("hidden"); }

  if (mode === "deciding" || mode === "hidden") return null;

  return (
    <div role="dialog" aria-live="polite" aria-label="Cookie notice" style={S.wrap}>
      <div style={S.card}>
        <div style={S.text}>
          <strong style={S.title}>We use cookies</strong>
          <p style={S.body}>
            {mode === "optin"
              ? "We use privacy-friendly analytics cookies to understand how visitors use this site and improve it. No ads, no selling your data."
              : "We use privacy-friendly analytics cookies to improve this site. No ads, no selling your data."}{" "}
            See our <Link href="/privacy" style={S.link}>Privacy Policy</Link>.
          </p>
        </div>
        <div style={S.actions}>
          {mode === "optin" ? (
            <>
              <button type="button" onClick={() => decide("denied")} style={S.decline}>Decline</button>
              <button type="button" onClick={() => decide("granted")} style={S.accept}>Accept</button>
            </>
          ) : (
            <button type="button" onClick={() => setMode("hidden")} style={S.accept}>Got it</button>
          )}
        </div>
      </div>
    </div>
  );
}

const S: Record<string, React.CSSProperties> = {
  // A compact card in the corner, so it covers as little of the page as possible until answered.
  wrap: {
    // bottom-right: the page's headings and text hang from the left margin
    position: "fixed", right: 0, bottom: 0, zIndex: 300,
    padding: "0 max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px))", pointerEvents: "none",
  },
  card: {
    pointerEvents: "auto", display: "grid", gap: 14,
    width: "min(400px, calc(100vw - 32px))", padding: "18px 20px",
    borderRadius: 16, background: "#141416", color: "#f5f5f4",
    boxShadow: "0 20px 50px rgba(0,0,0,.45)", // taste-skill-ignore: it floats over the page
  },
  text: { minWidth: 0 },
  title: { display: "block", fontSize: 15, fontWeight: 700, marginBottom: 4 },
  body: { color: "#a9a9b0", fontSize: 15, lineHeight: 1.5, margin: 0 },
  link: { color: "#f5f5f4", textDecoration: "underline", textUnderlineOffset: 2 },
  actions: { display: "flex", gap: 10 },
  // Declining is as easy as accepting: same size, same weight.
  decline: {
    flex: 1, minHeight: 44, padding: "0 18px", borderRadius: 999, cursor: "pointer", border: 0,
    background: "#1c1c1f", color: "#f5f5f4", fontWeight: 600, fontSize: 15, fontFamily: "inherit",
  },
  accept: {
    flex: 1, minHeight: 44, padding: "0 18px", borderRadius: 999, cursor: "pointer", border: 0,
    background: "#F93C02", color: "#0a0a0b", fontWeight: 600, fontSize: 15, fontFamily: "inherit",
  },
};
