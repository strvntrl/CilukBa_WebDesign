"use client";

import { motion, useReducedMotion } from "framer-motion";

const variants = {
  up: (d) => ({ y: d, opacity: 0 }),
  down: (d) => ({ y: -d, opacity: 0 }),
  left: (d) => ({ x: d, opacity: 0 }),
  right: (d) => ({ x: -d, opacity: 0 }),
  scale: () => ({ scale: 0.94, opacity: 0 }),
  none: () => ({ opacity: 0 }),
};

/**
 * Scroll-into-view reveal. Wraps children in a motion element and animates the
 * first time it enters the viewport.
 */
export function Reveal({
  children,
  as = "div",
  from = "up",
  distance = 26,
  delay = 0,
  duration = 0.75,
  amount = 0.25,
  className = "",
  once = true,
  ...rest
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as] ?? motion.div;

  if (reduce) {
    const Static = as;
    return (
      <Static className={className} {...rest}>
        {children}
      </Static>
    );
  }

  return (
    <Comp
      className={className}
      initial={variants[from](distance)}
      whileInView={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Stagger helper: put inside a Reveal-less container, children get delay by index. */
export function Stagger({ children, className = "", delayChildren = 0.05, stagger = 0.08, amount = 0.2, as = "div" }) {
  const reduce = useReducedMotion();
  const Comp = motion[as] ?? motion.div;
  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { delayChildren, staggerChildren: stagger } },
      }}
    >
      {children}
    </Comp>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
