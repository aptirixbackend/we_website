"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// A glowing voice orb: a sphere whose surface is pushed in and out by 3D simplex noise, with an
// amplitude that rises and falls like speech. Colours are the brand oranges; the rim lights up.

const NOISE = /* glsl */ `
// 3D simplex noise, Ian McEwan and Ashima Arts (MIT licence).
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}`;

const VERTEX = /* glsl */ `
uniform float uTime;
uniform float uAmp;
varying float vNoise;
varying vec3 vNormal;
varying vec3 vView;
${NOISE}
float field(vec3 p) {
  return snoise(p * 0.95 + vec3(uTime * 0.22)) * 0.8 + snoise(p * 1.9 - vec3(uTime * 0.38)) * 0.2;
}
void main() {
  float n = field(normal);
  vNoise = n;
  vec3 pos = position + normal * n * uAmp;
  // normal of the displaced surface, by finite differences along two tangents
  vec3 t = normalize(cross(normal, abs(normal.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(normal, t);
  float e = 0.02;
  vec3 n1 = normalize(normal + t * e); vec3 n2 = normalize(normal + b * e);
  vec3 p1 = n1 * (1.0 + field(n1) * uAmp);
  vec3 p2 = n2 * (1.0 + field(n2) * uAmp);
  vec3 dn = normalize(cross(p1 - pos, p2 - pos));
  if (dot(dn, normal) < 0.0) dn = -dn;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vNormal = normalize(normalMatrix * dn);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = /* glsl */ `
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uHot;
uniform vec3 uLight;
varying float vNoise;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float facing = max(dot(vNormal, vView), 0.0);
  float fres = pow(1.0 - facing, 2.4);
  float t = clamp(vNoise * 0.55 + 0.5, 0.0, 1.0);
  vec3 col = mix(uDeep, uMid, smoothstep(0.05, 0.75, t));
  col = mix(col, uHot, smoothstep(0.6, 1.0, t) * 0.75);
  vec3 L = normalize(uLight);
  float key = max(dot(vNormal, L), 0.0);
  col *= 0.5 + 0.62 * key;
  float spec = pow(max(dot(vNormal, normalize(L + vView)), 0.0), 48.0);
  col += vec3(1.0, 0.86, 0.74) * spec * 0.55;
  col += vec3(1.0, 0.62, 0.42) * fres * 0.8;
  gl_FragColor = vec4(col, 1.0);
}`;

export default function VoiceOrb({ onReady }: { onReady?: () => void }) {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      // antialias off: MSAA costs a multisampled buffer and a resolve on every draw, and the orb is
      // a soft shaded blob sitting inside its own glow — there is no hard edge for it to clean up.
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the CSS orb behind stays
    }
    // 1.35, not 1.75: on a 2x display the stage is ~570px square, so 1.75 renders a deforming
    // shader into a million pixels every frame while four backdrop-blurred cards composite on top
    // of it. The orb is a soft blurred shape — the extra resolution is not visible, the cost is.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    camera.position.z = 4.8;
    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.16 },
      uDeep: { value: new THREE.Color(0.32, 0.06, 0.0) },
      uMid: { value: new THREE.Color(0.976, 0.235, 0.008) },  // #F93C02
      uHot: { value: new THREE.Color(1.0, 0.62, 0.38) },
      uLight: { value: new THREE.Vector3(-0.6, 0.8, 0.9) },
    };
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT });
    // Detail 14, down from 56. The vertex shader calls field() three times per vertex — once for
    // the position and twice more for the finite-difference normal — and each field() is two snoise
    // calls, so every vertex costs six 3D simplex evaluations. At 56 that was ~195k vertices, about
    // 1.2 million noise evaluations per frame; at 14 it is ~13.5k vertices, roughly a fourteenth of
    // the work. The shape survives it because the displacement is low frequency (p * 0.95 and
    // p * 1.9, so one to two humps across the whole sphere) — there was never any detail up there
    // for the tessellation to carry, and the shading does not depend on it either: the normals come
    // from the noise field analytically, not from the mesh.
    const geometry = new THREE.IcosahedronGeometry(1, 14);
    const orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (window.matchMedia("(pointer: fine)").matches) window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let raf = 0, ready = false, drawn = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if ((!visible || document.hidden) && ready) return;
      // ~30fps, not every frame. The blob deforms over whole seconds, so half the redraws are
      // indistinguishable — and each one it skips is a full canvas repaint that the blurred cards
      // sitting on top would otherwise have to re-sample.
      if (ready && now - drawn < 32) return;
      drawn = now;
      const t = still ? 2 : clock.getElapsedTime();
      // a speech-like envelope: syllables riding on slower phrases
      const talk = Math.abs(Math.sin(t * 3.3)) * (0.5 + 0.5 * Math.sin(t * 0.9 + 1.2));
      uniforms.uTime.value = t;
      uniforms.uAmp.value = 0.09 + 0.1 * talk;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      orb.rotation.y = t * 0.15 + pointer.x * 0.35;
      orb.rotation.x = pointer.y * 0.25;
      renderer.render(scene, camera);
      if (!ready) { ready = true; onReady?.(); }
      if (still) cancelAnimationFrame(raf);
    };
    frame(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={holder} className="orb-canvas" />;
}
