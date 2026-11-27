"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Hero 3D centrepiece: a glass orb wrapped by tilted orbital rings carrying
 * memory thumbnails. Everything is CSS 3D (no WebGL) so it stays light on
 * mobile, but it reacts to the pointer with real perspective.
 */
const ORBITS = [
  {
    radius: 1.12,
    tilt: 58,
    spin: 34,
    duration: 46,
    reverse: false,
    ring: "rgba(181,147,255,0.42)",
    dashed: false,
    photos: [
      { src: "/demo/memory-1.jpg", angle: 18, size: 68 },
      { src: "/demo/memory-4.jpg", angle: 198, size: 58 },
    ],
  },
  {
    radius: 1.46,
    tilt: 48,
    spin: -22,
    duration: 68,
    reverse: true,
    ring: "rgba(251,113,133,0.28)",
    dashed: true,
    photos: [{ src: "/demo/memory-2.jpg", angle: 128, size: 74 }],
  },
  {
    radius: 1.8,
    tilt: 66,
    spin: 12,
    duration: 92,
    reverse: false,
    ring: "rgba(255,255,255,0.14)",
    dashed: false,
    photos: [
      { src: "/demo/memory-3.jpg", angle: 300, size: 54 },
      { src: "/demo/memory-6.jpg", angle: 62, size: 62 },
    ],
  },
];

export function OrbScene({ className = "" }) {
  const wrap = useRef(null);
  const reduce = useReducedMotion();
  const [touched, setTouched] = useState(false);

  const { scrollY } = useScroll();
  const yRaw = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);
  const y = useSpring(yRaw, { stiffness: 90, damping: 22, mass: 0.4 });
  const scaleRaw = useTransform(scrollY, [0, 700], [1, reduce ? 1 : 0.88]);
  const scale = useSpring(scaleRaw, { stiffness: 90, damping: 22 });

  const rotateX = useSpring(0, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (reduce) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rotateY.set(nx * 16);
      rotateX.set(-ny * 12);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rotateX, rotateY]);

  return (
    <div
      ref={wrap}
      className={`relative mx-auto flex items-center justify-center ${className}`}
      style={{ perspective: 1400 }}
      onPointerDown={() => setTouched(true)}
      aria-hidden
    >
      <motion.div
        style={{ y, scale, rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-square w-[min(92vw,560px)]"
      >
        {/* halo */}
        <div className="absolute inset-[-28%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.34),rgba(83,32,158,0.12)_45%,transparent_70%)] blur-2xl" />
        <div className="absolute inset-[-8%] rounded-full border border-white/[0.06]" />

        {/* rings */}
        {ORBITS.map((o, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: `rotateX(${o.tilt}deg) rotateZ(${o.spin}deg)`, transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute rounded-full"
              style={{
                width: `${o.radius * 100}%`,
                height: `${o.radius * 100}%`,
                border: `1px ${o.dashed ? "dashed" : "solid"} ${o.ring}`,
                transformStyle: "preserve-3d",
                animation: reduce ? undefined : `orbit-spin ${o.duration}s linear infinite ${o.reverse ? "reverse" : "normal"}`,
              }}
            >
              {o.photos.map((p, j) => (
                <div
                  key={j}
                  className="absolute"
                  style={{
                    left: `${50 + 50 * Math.cos((p.angle * Math.PI) / 180)}%`,
                    top: `${50 + 50 * Math.sin((p.angle * Math.PI) / 180)}%`,
                    transform: `translate(-50%, -50%) rotateX(${-o.tilt * 0.82}deg) rotateY(${-o.spin * 0.6}deg)`,
                  }}
                >
                  <div className="group relative" style={{ width: p.size * 1.3, height: p.size * 1.55 }}>
                    <div className="h-full w-full overflow-hidden rounded-[16px] border border-white/25 bg-ink-800 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.src}
                        alt=""
                        loading="lazy"
                        className="h-full w-full scale-105 object-cover opacity-90 saturate-[0.85]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/10" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* glass sphere */}
        <div className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2" style={{ transformStyle: "preserve-3d" }}>
          <div className="relative h-full w-full animate-float rounded-full bg-[radial-gradient(circle_at_30%_24%,#ffffff_0%,#e3d4ff_16%,#a678ff_42%,#5a22be_68%,#1b0736_100%)] shadow-[inset_-18px_-24px_60px_rgba(10,2,30,0.85),inset_18px_16px_50px_rgba(255,255,255,0.4),0_50px_120px_-30px_rgba(139,92,246,0.85)]">
            <div className="absolute left-[16%] top-[12%] h-[26%] w-[34%] rounded-full bg-white/70 blur-md" />
            <div className="absolute right-[12%] top-[30%] h-[14%] w-[14%] rounded-full bg-glow-amber/70 blur-[10px]" />
            <div className="absolute bottom-[14%] left-[24%] h-[10%] w-[38%] rounded-full bg-glow-rose/45 blur-[12px]" />
          </div>
        </div>

        {/* travelling sparkle */}
        <div className="absolute inset-0" style={{ transform: "rotateX(72deg)" }}>
          <div
            className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2"
            style={{ animation: reduce ? undefined : "orbit-spin 26s linear infinite" }}
          >
            <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_6px_rgba(181,147,255,0.75)]" />
          </div>
        </div>
      </motion.div>

      <style jsx global>{`
        @keyframes orbit-spin {
          from {
            transform: rotateZ(0deg);
          }
          to {
            transform: rotateZ(360deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes orbit-spin {
            from,
            to {
              transform: rotateZ(0deg);
            }
          }
        }
      `}</style>
    </div>
  );
}
