"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/* The mascot watches the cursor by turning its head.
 *
 * Three attempts got here. A sprite stack read as pictures being swapped. Scrubbing the supplied
 * clip read as the wrong direction, because that performance swayed and tilted its head but never
 * turned it, and the measurement the mapping was built on — head centroid against body centroid —
 * tracks the sway, which counterposed the gaze. Rotating a cut-out head in 3D was smooth but did
 * not read as looking at all: a flat plane tipping is not a face turning, least of all behind
 * sunglasses that never move.
 *
 * So the turn is a real one, generated from the artwork's own two poses as the first and last
 * frame. 122 frames across about fifty degrees is under half a degree a frame — far below what
 * anyone can see stepping — and the direction is fixed by which pose starts the clip rather than
 * inferred from the footage afterwards.
 *
 * Two things drive it off one spring. The playhead picks the frame, which is where the gaze comes
 * from; the transform leans the whole figure, which is continuous and so fills the gaps between
 * frames. Neither alone was enough: frames alone step, transforms alone do not look.
 *
 * Motion values live outside React, so a fast mouse costs no renders, and the spring is what gives
 * the follow its weight — a plain lerp arrives dead.
 *
 * The clip is encoded all-intra so a seek decodes exactly one frame, and it is 740px wide because
 * the element is at most 366 CSS px, which is 732 device pixels on a 2x display — anything beyond
 * that is bytes nobody can see. Measured on a constant-velocity sweep it presents about 31 new
 * pictures a second, flat at every cursor speed, so that is the decoder and not the demand. The
 * same frames without an alpha plane run at 59, so alpha is the whole of the cost: it decodes as
 * a second full-size plane per seek. Raising the frame count does not move that number, only the
 * file size, which is why the clip keeps 61 of the 122 frames generated — 0.8 degrees a step,
 * already under what anyone can see. The lean runs at the full 60 on the compositor regardless.
 */
// Stiffer and lighter than it was: what reads as lag here is the settle time, not the frame
// rate — the clip only presents about 36 new pictures a second and no spring changes that, but
// how long the head takes to arrive after the hand stops is entirely this. Not stiffer still,
// because past roughly 240 the head outruns the decoder and the steps between frames show.
const SPRING = { stiffness: 220, damping: 24, mass: 0.5 };

export default function Mascot() {
  const root = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [useVideo, setUseVideo] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, SPRING);
  const sy = useSpring(my, SPRING);

  // less lean down than up: the hero ends just under the character
  const x = useTransform(sx, (v) => v * 12);
  const y = useTransform(sy, (v) => (v < 0 ? v * 13 : v * 7));
  const rotate = useTransform(sx, (v) => v * 1.6);

  // The clip is only fetched where the tracking is usable. Scheduled rather than set in the
  // effect body: a setState there is a cascading render.
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const canAlpha = !!document.createElement("video").canPlayType('video/webm; codecs="vp9"');
    const moving = document.documentElement.classList.contains("motion");
    if (!(fine && canAlpha && moving)) return;
    const id = requestAnimationFrame(() => setUseVideo(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Playhead follows the spring. The clip runs face-left to face-right, so cursor left is t=0.
  //
  // One seek at a time, and only ever to a frame boundary. Three things were throwing frames away.
  // The spring reports every frame, so writing currentTime on each report cancelled the seek
  // already in flight and started another, and the decoder kept binning work it was most of the
  // way through. Most of those reports also asked for a time inside the frame already on screen,
  // which is a seek that costs a decode and changes nothing. And when such a seek did land on the
  // same frame, Chrome did not always fire `seeked` — so the in-flight flag stuck and the head
  // froze. On a real machine under load that measured 13.6 changes a second with freezes up to
  // 600ms, against 43 on an idle one, which is the gap between the two that gave it away.
  //
  // So: quantise to the frame grid, skip anything that asks for the frame already showing, and
  // keep a watchdog so a missing `seeked` costs one frame rather than the rest of the session.
  // A full sweep went from 241 decodes to 55 — one per frame, none wasted — and that headroom
  // is what paid for doubling the clip to 122 frames rather than spending it on nothing.
  useEffect(() => {
    if (!useVideo) return;
    const v = vid.current;
    if (!v) return;
    const FRAME = 1 / 60;   // the clip is 122 frames at 60, so this is its own time grid
    let inFlight = false;
    let issued = -1;
    let wanted: number | null = null;
    let watchdog = 0;

    const pump = () => {
      if (inFlight || wanted === null || !(v.duration > 0)) return;
      const q = Math.round(wanted / FRAME) * FRAME;
      wanted = null;
      if (q === issued) return;
      issued = q;
      inFlight = true;
      window.clearTimeout(watchdog);
      watchdog = window.setTimeout(() => { inFlight = false; pump(); }, 180);
      v.currentTime = Math.max(0.001, Math.min(v.duration - 0.001, q));
    };
    const done = () => { window.clearTimeout(watchdog); inFlight = false; pump(); };
    v.addEventListener("seeked", done);

    const park = () => { if (v.duration > 0) v.currentTime = v.duration / 2; };
    if (v.readyState >= 1) park(); else v.addEventListener("loadedmetadata", park, { once: true });

    const off = sx.on("change", (val) => {
      if (!(v.duration > 0)) return;
      const t = (val * 0.5 + 0.5) * v.duration;
      wanted = Math.max(0.001, Math.min(v.duration - 0.001, t));
      pump();
    });
    return () => { off(); window.clearTimeout(watchdog); v.removeEventListener("seeked", done); };
  }, [useVideo, sx]);

  // pointer, and the idle gaze that visits each card
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("motion")) return;
    const hero = el.closest(".hero") as HTMLElement | null;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let idleTimer = 0;
    let tour: ReturnType<typeof animate> | null = null;
    const stopTour = () => { tour?.stop(); tour = null; };
    // Left, centre, right are where the three cards sit, so an idle rabbit looks at each of them
    // in turn rather than staring through the visitor.
    const startTour = () => {
      stopTour();
      tour = animate(mx, [-0.85, 0.1, 0.85, 0.1, -0.85], {
        duration: 14, repeat: Infinity, ease: "easeInOut",
      });
    };
    const bumpIdle = () => {
      stopTour();
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(startTour, 3800);
    };

    const detach: Array<() => void> = [];

    if (fine && hero) {
      // Read the box in the frame, not the handler: measuring inside pointermove forces a layout
      // on every report the mouse makes.
      let px = 0, py = 0, queued = false;
      const place = () => {
        queued = false;
        const r = hero.getBoundingClientRect();
        mx.set(Math.max(-1, Math.min(1, ((px - r.left) / r.width - 0.5) * 2)));
        my.set(Math.max(-1, Math.min(1, ((py - r.top) / r.height - 0.5) * 2)));
      };
      const onMove = (e: PointerEvent) => {
        px = e.clientX; py = e.clientY;
        bumpIdle();
        if (!queued) { queued = true; requestAnimationFrame(place); }
      };
      const onLeave = () => { mx.set(0); my.set(0); bumpIdle(); };
      hero.addEventListener("pointermove", onMove, { passive: true });
      hero.addEventListener("pointerleave", onLeave, { passive: true });
      detach.push(() => { hero.removeEventListener("pointermove", onMove); hero.removeEventListener("pointerleave", onLeave); });

      const ctas = Array.from(hero.querySelectorAll<HTMLElement>(".hero-ctas a, .hero-ctas button"));
      const enter = () => { stopTour(); window.clearTimeout(idleTimer); mx.set(-0.55); my.set(0.35); };
      ctas.forEach((c) => c.addEventListener("pointerenter", enter));
      detach.push(() => ctas.forEach((c) => c.removeEventListener("pointerenter", enter)));
      bumpIdle();
    } else {
      startTour();
      const onTouch = (e: TouchEvent) => {
        const t = e.touches[0];
        if (!t || !hero) return;
        stopTour();
        const r = hero.getBoundingClientRect();
        mx.set(Math.max(-1, Math.min(1, ((t.clientX - r.left) / r.width - 0.5) * 2)));
        my.set(Math.max(-1, Math.min(1, ((t.clientY - r.top) / r.height - 0.5) * 2)));
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(startTour, 4200);
      };
      hero?.addEventListener("touchstart", onTouch, { passive: true });
      detach.push(() => hero?.removeEventListener("touchstart", onTouch));
    }

    // nothing off screen is worth a frame
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) { stopTour(); window.clearTimeout(idleTimer); } else bumpIdle(); });
    io.observe(el);
    detach.push(() => io.disconnect());

    return () => { stopTour(); window.clearTimeout(idleTimer); detach.forEach((f) => f()); };
  }, [mx, my]);

  return (
    <div className="mv" ref={root}>
      <div className="mv-breathe">
        <motion.div className="mv-lean" style={{ x, y, rotate }}>
          {useVideo ? (
            <video
              ref={vid}
              className="mv-vid"
              src="/mascot/turn-v4.webm"
              poster="/mascot/poster-v4.webp"
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          ) : (
            /* no pointer, no alpha support, or reduced motion: the still carries it */
            <div className="mv-still" aria-hidden="true" />
          )}
        </motion.div>
      </div>
    </div>
  );
}
