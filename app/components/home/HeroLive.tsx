"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { PhoneCall, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const VoiceOrb = dynamic(() => import("./VoiceOrb"), { ssr: false });

// An example call, as the agent would handle it: a renter asking about a flat in Chennai.
const SCRIPT = [
  { who: "Caller", text: "Hi, is the 2BHK in Velachery still available?" },
  { who: "Agent", text: "Yes! It’s ₹28,000 a month. Shall I book a visit for Saturday?" },
  { who: "Caller", text: "Saturday at 11 works." },
  { who: "Agent", text: "Done. I’ve sent the location on WhatsApp." },
];

// Each card leans a different way as it arrives and drifts on its own period afterwards. The CSS
// this replaced ran one `bob` on all four with staggered delays, which reads as four things on the
// same machine; nothing in the stage should look like it shares a clock with anything else.
const LEAN = [-1.6, 1.4, -1.1, 1.8];

// The stage runs before paint rather than after it. Waiting on a state flip set in a rAF put the
// right-hand side a couple of frames behind the headline, which starts from CSS at first paint —
// enough of a gap to read as the stage lagging the copy.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function useTick(ms: number, enabled: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(id);
  }, [ms, enabled]);
  return n;
}

export default function HeroLive() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [orbOn, setOrbOn] = useState(false);
  const [moving, setMoving] = useState(false);

  // The orb waits for the main thread to be free before it mounts. Downloading three.js, building
  // the geometry and compiling the shader is a few hundred milliseconds of blocking work, and it
  // used to land in the middle of the entrance — the cards were animating while the thread was busy
  // doing that, which is the stutter you get on a refresh. The soft fallback glow holds its place
  // until it is in, so nothing waits on it visually.
  useEffect(() => {
    const idle = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const start = () => setOrbOn(true);
    if (idle.requestIdleCallback) {
      const id = idle.requestIdleCallback(start, { timeout: 2000 });
      return () => idle.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(start, 1400);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMoving(document.documentElement.classList.contains("motion")));
    return () => cancelAnimationFrame(id);
  }, []);

  const seconds = useTick(1000, moving);
  const step = useTick(2600, moving);
  // Lines appear one at a time and the conversation loops; without motion the whole call shows.
  const shown = moving ? (step % (SCRIPT.length + 2)) + 1 : SCRIPT.length;
  const lines = SCRIPT.slice(0, Math.min(shown, SCRIPT.length)).slice(-3);
  const booked = shown >= SCRIPT.length;
  const time = 42 + seconds;
  const onReady = useCallback(() => setReady(true), []);

  // ---- the stage: arrival, then four independent drifts, then it answers the pointer ----
  useIsoLayoutEffect(() => {
    const scope = root.current;
    if (!scope || !document.documentElement.classList.contains("motion")) return;
    // TEMPORARY, with PerfProbe.tsx: ?perf=nomotion takes the stage out of the frame budget. Read
    // from the URL, not the class PerfProbe sets — its effect runs after this layout effect.
    if (new URLSearchParams(window.location.search).get("perf")?.includes("nomotion")) return;
    let detach: (() => void) | undefined;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context((self) => {
      const q = self.selector as (s: string) => HTMLElement[];
      const cards = q(".float");

      gsap.set(q(".hero-cards"), { transformPerspective: 900 });
      const idles: gsap.core.Tween[] = [];

      // No delay, and power3 rather than expo: expo covers most of its distance in the first few
      // frames and then crawls, which is what made the arrival feel like it was catching up.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(q(".orb-glow"), { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: "power2.out" }, 0)
        // The cards arrive in the order the work happens, not all at once — but close behind it.
        .fromTo(
          cards,
          { opacity: 0, y: 18, scale: 0.96, rotate: (i: number) => (LEAN[i] ?? 0) * 0.6 },
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.85, stagger: 0.1 },
          0.1
        )
        .call(() => {
          // Opacity only on the glow. It carries a 30px blur, and scaling a blurred element makes
          // the browser re-rasterize the blur every frame for a change nobody can see through it.
          idles.push(gsap.to(q(".orb-glow"), { opacity: 0.82, duration: 4.2, ease: "sine.inOut", yoyo: true, repeat: -1 }));
          cards.forEach((el, i) => {
            idles.push(gsap.to(el, { y: -9 - i, duration: 5.2 + i * 1.1, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.5 }));
            idles.push(gsap.to(el, { rotate: (LEAN[i] ?? 0) * 0.3, duration: 7.5 + i * 1.3, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.35 }));
          });
        });

      // Nothing here is worth a frame once the hero is off screen. The orb already parks itself on
      // an IntersectionObserver; this is the same deal for the drift.
      const hold = (play: boolean) => idles.forEach((t) => (play ? t.play() : t.pause()));
      ScrollTrigger.create({
        trigger: ".hero", start: "top bottom", end: "bottom top",
        onEnter: () => hold(true), onEnterBack: () => hold(true),
        onLeave: () => hold(false), onLeaveBack: () => hold(false),
      });

      // The stage sinks a little as the page leaves it, so the hero does not feel pinned to the top.
      gsap.to(scope, {
        y: -54, opacity: 0.8, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });

      // ---- pointer: the stage leans, the cards tilt against it ----
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const hero = scope.closest(".hero") as HTMLElement | null;
      if (!hero) return;

      // The pointer moves .hero-cards, never .hero-layers: .hero-layers holds the WebGL canvas, and
      // transforming the element a canvas lives in makes the compositor push that whole texture
      // again on every frame. The tilt is one transform on the group rather than four on the cards
      // for the same reason — each card carries a backdrop blur, and a blur over a canvas that is
      // already redrawing is the most expensive thing in the stage.
      const groupX = gsap.quickTo(q(".hero-cards"), "x", { duration: 1, ease: "power2.out" });
      const groupY = gsap.quickTo(q(".hero-cards"), "y", { duration: 1, ease: "power2.out" });
      const groupRX = gsap.quickTo(q(".hero-cards"), "rotationX", { duration: 0.9, ease: "power2.out" });
      const groupRY = gsap.quickTo(q(".hero-cards"), "rotationY", { duration: 0.9, ease: "power2.out" });

      // Same as the card spotlight in SiteMotion: measure once per frame, not once per event.
      // Reading the hero's box inside pointermove forced a layout on every report the mouse made.
      let px = 0, py = 0, queued = false;
      const apply = () => {
        queued = false;
        const r = hero.getBoundingClientRect();
        const x = (px - r.left) / r.width - 0.5;
        const y = (py - r.top) / r.height - 0.5;
        groupX(x * 22); groupY(y * 14);
        groupRY(x * 5); groupRX(y * -3.5);
      };
      const onMove = (e: PointerEvent) => {
        px = e.clientX; py = e.clientY;
        if (!queued) { queued = true; requestAnimationFrame(apply); }
      };
      const onLeave = () => { groupX(0); groupY(0); groupRX(0); groupRY(0); };
      hero.addEventListener("pointermove", onMove, { passive: true });
      hero.addEventListener("pointerleave", onLeave, { passive: true });
      detach = () => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
      };
    }, scope);

    return () => { detach?.(); ctx.revert(); };
  }, []);

  // The booking is the payoff of the call, so it lands rather than fades. Scale is free here: the
  // idle drift holds y and rotation.
  useEffect(() => {
    if (!moving || !booked || !root.current) return;
    const card = root.current.querySelector(".float-ok");
    if (!card) return;
    const pop = gsap.fromTo(card, { scale: 1 }, { scale: 1.05, duration: 0.17, ease: "power2.out", yoyo: true, repeat: 1 });
    return () => { pop.kill(); gsap.set(card, { scale: 1 }); };
  }, [booked, moving]);

  return (
    <div className="hero-visual" ref={root} aria-hidden="true">
      <div className="hero-layers">
        <div className="orb-glow" />
        {orbOn && <VoiceOrb onReady={onReady} />}
        <div className={`orb-fallback${ready ? " is-hidden" : ""}`} />
      </div>

      <div className="hero-cards">
        <div className="float float-call">
          <div className="row">
            <span className="av"><PhoneCall size={17} strokeWidth={2} /></span>
            <div>
              <b>Incoming call · Tamil</b>
              <small>+91 98400 ••••• · {String(Math.floor(time / 60)).padStart(2, "0")}:{String(time % 60).padStart(2, "0")}</small>
            </div>
          </div>
          <div className="bars">
            {/* 14 bars, not 22: each one is a separate element animating scaleY every frame, and at
                this width nobody counts them. */}
            {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 137) % 1200) / 1000}s` }} />)}
          </div>
        </div>

        <div className="float float-tx">
          <div className="tx-head"><span className="live">Live transcript</span><span>AI agent</span></div>
          {lines.map((l, i) => (
            <p className={`tx-line${l.who === "Agent" ? " agent" : ""}`} key={l.text}>
              <b>{l.who}</b>{l.text}{moving && i === lines.length - 1 && !booked && <span className="tx-caret" />}
            </p>
          ))}
        </div>

        <div className={`float float-ok${booked ? "" : " is-pending"}`}>
          <span className="ok"><Check size={16} strokeWidth={2.5} /></span>
          <div><b>Site visit booked</b><small>Sat, 11:00 · added to your CRM</small></div>
        </div>

        <div className="float float-lang"><span className="on">Tamil</span><span>Hindi</span><span>English</span><span>+3</span></div>
      </div>
    </div>
  );
}
