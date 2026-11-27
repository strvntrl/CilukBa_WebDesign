"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { OrbScene } from "@/components/fx/OrbScene";
import { Reveal } from "@/components/fx/Reveal";

const stats = [
  { value: "1", unit: "halaman", label: "untuk semua tahun" },
  { value: "∞", unit: "cerita", label: "tanpa batas posting" },
  { value: "0", unit: "ribet", label: "tanpa edit layout" },
];

export function Hero({ user }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-[104px] sm:pb-24 sm:pt-[132px]">
      <motion.div style={{ opacity: fade, y: lift }} className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          {/* Copy */}
          <div className="relative z-10 text-center lg:text-left">
            <Reveal from="up" distance={16}>
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-glow-mint" />
                Memory journal · 2015 → sekarang
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="hero-title mt-6 text-balance">
                <span className="text-gradient">Looking back,</span>
                <br />
                <span className="text-white/92">celebrating</span>{" "}
                <span className="relative inline-block">
                  <span className="text-gradient-soft">the past</span>
                  <motion.svg
                    viewBox="0 0 320 18"
                    className="absolute -bottom-1 left-0 h-3 w-full text-brand-400/70"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, delay: 0.7, ease: "easeInOut" }}
                  >
                    <motion.path
                      d="M4 12c56-5 104-5 156 0s106 5 156-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="lede mx-auto mt-6 max-w-[46ch] text-pretty lg:mx-0">
                Foto di galeri HP itu diam. Di CilukBa, setiap tahun punya panggungnya sendiri — foto, tanggal, dan
                cerita yang membuatnya tetap hidup.
              </p>
            </Reveal>

            <Reveal delay={0.24} className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
              <Link href={user ? "/accounts" : "/signup"} className="btn btn-primary shine w-full sm:w-auto">
                {user ? "Buka dashboard" : "Mulai perjalananmu"}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/timelines/rinjani" className="btn btn-ghost w-full sm:w-auto">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glow-mint opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-glow-mint" />
                </span>
                Lihat contoh timeline
              </Link>
            </Reveal>

            <Reveal delay={0.32}>
              <dl className="mt-11 grid max-w-md grid-cols-3 gap-4 border-t border-white/[0.08] pt-6 lg:mx-0">
                {stats.map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <dt className="font-display text-2xl font-semibold text-white sm:text-[28px]">
                      {s.value}
                      <span className="ml-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-300/80">{s.unit}</span>
                    </dt>
                    <dd className="mt-1 text-[11.5px] leading-snug text-white/40">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* 3D scene */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <OrbScene className="mx-auto w-full max-w-[560px]" />
            </motion.div>

            {/* floating captions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="glass absolute -left-1 bottom-8 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex lg:-left-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/25 text-brand-200">◍</span>
              <div>
                <div className="text-[13px] font-semibold text-white">36 foto · 6 tahun</div>
                <div className="text-[11px] text-white/45">tersusun rapi per tahun</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.8 }}
              className="glass absolute right-0 top-10 hidden rounded-2xl px-4 py-3 sm:block lg:-right-4"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">cerita terbaru</div>
              <div className="mt-1 max-w-[150px] text-[13px] font-medium leading-snug text-white/85">
                “Rain, neon, and 2 a.m.”
              </div>
            </motion.div>
          </div>
        </div>

        {/* scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-14 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.28em] text-white/25"
        >
          <span className="h-9 w-[1px] bg-gradient-to-b from-transparent via-brand-300/60 to-transparent" />
          scroll
        </motion.div>
      </motion.div>
    </section>
  );
}
