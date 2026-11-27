"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * 3D tilt card: the surface rotates toward the pointer, a light sheen follows
 * the cursor and content is lifted on the Z axis for real depth.
 */
export function TiltCard({
  children,
  className = "",
  intensity = 10,
  glare = true,
  lift = 16,
  scale = 1.015,
  ...rest
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const rx = useSpring(0, { stiffness: 180, damping: 18, mass: 0.4 });
  const ry = useSpring(0, { stiffness: 180, damping: 18, mass: 0.4 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const glareBg = useMotionTemplate`radial-gradient(340px circle at ${gx}% ${gy}%, rgba(255,255,255,0.16), transparent 62%)`;

  function onPointerMove(e) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * intensity * 2);
    rx.set(-(py - 0.5) * intensity * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  }

  function onPointerLeave() {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  }

  if (reduce) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      whileHover={{ scale }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", transformPerspective: 1200 }}
      className={`relative ${className}`}
      {...rest}
    >
      <div style={{ transform: `translateZ(${lift}px)`, transformStyle: "preserve-3d" }} className="h-full w-full">
        {children}
      </div>
      {glare && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 hover:opacity-100"
          style={{ background: glareBg, opacity: 1 }}
        />
      )}
    </motion.div>
  );
}

/** Pointer-following spotlight border for dark cards. */
export function SpotlightCard({ children, className = "", ...rest }) {
  const ref = useRef(null);
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  function onMove(e) {
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`group/spot relative overflow-hidden ${className}`}
      {...rest}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(181,147,255,0.28), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
