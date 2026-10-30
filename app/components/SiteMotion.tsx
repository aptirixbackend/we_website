"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** The site-wide motion layer. GSAP is the only timeline authority; Lenis smooths the wheel on
 *  desktop pointers (touch keeps native scrolling). Scroll motion only runs when the boot script in
 *  layout.tsx set the "motion" class, so reduced motion and failed scripts show a complete page. */
export default function SiteMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // ---- once: Lenis, nav state, and the cursor spotlight on cards ----
  useEffect(() => {
    (window as Window & { __lrMotion?: boolean }).__lrMotion = true;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const nav = document.querySelector<HTMLElement>(".nav");
    const onScroll = () => nav?.classList.toggle("is-scrolled", window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Batched into a frame, not run per event. This used to measure the card and write two custom
    // properties inside the pointermove handler itself — a forced synchronous layout on every
    // event, and a gaming mouse reports hundreds of those a second, each one invalidating the
    // layout the next one then has to rebuild. Now the event only records where the pointer is and
    // the measuring happens once, in the frame that is about to paint anyway.
    let hover: { card: HTMLElement; x: number; y: number } | null = null;
    let spotQueued = false;
    const flushSpot = () => {
      spotQueued = false;
      if (!hover) return;
      const { card, x, y } = hover;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${x - r.left}px`);
      card.style.setProperty("--my", `${y - r.top}px`);
    };
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".card");
      if (!card) return;
      hover = { card, x: e.clientX, y: e.clientY };
      if (!spotQueued) { spotQueued = true; requestAnimationFrame(flushSpot); }
    };
    document.addEventListener("pointermove", onPointer, { passive: true });

    let tick: ((t: number) => void) | null = null;
    if (document.documentElement.classList.contains("motion") && window.matchMedia("(pointer: fine)").matches) {
      const lenis = new Lenis({
        lerp: 0.1,
        anchors: { offset: -90 },
        prevent: (node) => !!(node as HTMLElement).closest?.("[data-lenis-prevent], .modal-backdrop, .mobile-menu"),
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onPointer);
      if (tick) gsap.ticker.remove(tick);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // ---- per page: start at the top, then headings and blocks arrive as they scroll in ----
  useEffect(() => {
    if (!window.location.hash) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }
    if (!document.documentElement.classList.contains("motion")) return;

    const splits: SplitText[] = [];
    const detach: (() => void)[] = [];
    const ctx = gsap.context(() => {
      // Hero buttons lean toward the pointer as it crosses them — a few pixels, enough that the
      // call to action feels approached rather than clicked. The lift is in here rather than left
      // to .btn-primary:hover because this writes an inline transform, which that rule cannot beat;
      // every other button on the site still gets its hover lift from CSS.
      if (window.matchMedia("(pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>(".hero-ctas .btn").forEach((btn) => {
          const toX = gsap.quickTo(btn, "x", { duration: 0.45, ease: "power3.out" });
          const toY = gsap.quickTo(btn, "y", { duration: 0.45, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            toX(((e.clientX - r.left) / r.width - 0.5) * 14);
            toY(((e.clientY - r.top) / r.height - 0.5) * 8 - 2);
          };
          const out = () => { toX(0); toY(0); };
          btn.addEventListener("pointermove", move, { passive: true });
          btn.addEventListener("pointerleave", out, { passive: true });
          detach.push(() => {
            btn.removeEventListener("pointermove", move);
            btn.removeEventListener("pointerleave", out);
          });
        });
      }

      // Section headings rise word by word from behind a mask.
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "sw" });
        splits.push(split);
        gsap.from(split.words, {
          yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      ScrollTrigger.batch("[data-reveal], .reveal", {
        start: "top 92%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.07, overwrite: true }),
      });
    });

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 150);
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    return () => { clearTimeout(refresh); detach.forEach((off) => off()); ctx.revert(); splits.forEach((s) => s.revert()); };
  }, [pathname]);

  return <>{children}</>;
}
