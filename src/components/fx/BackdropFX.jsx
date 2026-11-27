"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient background: slow aurora blobs, grid lines, film grain and a subtle
 * pointer-reactive spotlight. Pure CSS transform animations (GPU friendly),
 * disabled on touch devices for the spotlight to save battery.
 */
export function BackdropFX() {
  const spot = useRef(null);

  useEffect(() => {
    const el = spot.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.3;
    let cx = tx;
    let cy = ty;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `translate3d(${cx - 320}px, ${cy - 320}px, 0)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.4 ? requestAnimationFrame(tick) : 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[#050409]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-20%,rgba(84,36,168,0.42),transparent_60%)]" />

      {/* aurora blobs */}
      <div className="absolute -left-[18%] top-[-10%] h-[70vmax] w-[70vmax] animate-aurora rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.35),transparent_62%)] blur-[40px]" />
      <div
        className="absolute -right-[22%] top-[18%] h-[62vmax] w-[62vmax] animate-aurora rounded-full bg-[radial-gradient(circle_at_center,rgba(251,113,133,0.22),transparent_62%)] blur-[50px]"
        style={{ animationDelay: "-7s", animationDuration: "28s" }}
      />
      <div
        className="absolute bottom-[-25%] left-[20%] h-[58vmax] w-[58vmax] animate-aurora rounded-full bg-[radial-gradient(circle_at_center,rgba(94,234,212,0.14),transparent_62%)] blur-[60px]"
        style={{ animationDelay: "-14s", animationDuration: "34s" }}
      />

      {/* structure */}
      <div className="absolute inset-0 grid-lines opacity-[0.5]" />

      {/* pointer spotlight */}
      <div
        ref={spot}
        className="hidden h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgba(181,147,255,0.13),transparent_62%)] blur-2xl md:block"
      />

      {/* grain + vignette */}
      <div className="grain absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_50%,transparent_45%,rgba(0,0,0,0.62))]" />
    </div>
  );
}
