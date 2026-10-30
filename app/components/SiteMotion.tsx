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

    const onPointer = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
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
    const ctx = gsap.context(() => {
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
    return () => { clearTimeout(refresh); ctx.revert(); splits.forEach((s) => s.revert()); };
  }, [pathname]);

  return <>{children}</>;
}
