"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { mediaUrl } from "@/lib/images";
import { initialsOf } from "@/lib/format";

/**
 * The signature screen: a scroll-driven orbit journey through someone's years.
 * One sticky stage, one year per viewport, everything rendered with CSS 3D.
 */
export function TimelineJourney({ timelines, username, owner }) {
  const years = timelines?.length ? timelines : [];
  const count = years.length;
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.35 });

  const [index, setIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (count === 0) return;
    const next = Math.min(count - 1, Math.max(0, Math.floor(v * count + 0.0001)));
    setIndex(next);
  });

  const jumpTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const top = track.offsetTop + (i / count) * (track.offsetHeight - window.innerHeight) + 4;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    },
    [count, reduce]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (index < count - 1) {
          e.preventDefault();
          jumpTo(index + 1);
        }
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (index > 0) {
          e.preventDefault();
          jumpTo(index - 1);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, jumpTo]);

  // Pointer parallax on the stage (desktop only)
  const rotX = useSpring(0, { stiffness: 90, damping: 20 });
  const rotY = useSpring(0, { stiffness: 90, damping: 20 });
  useEffect(() => {
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e) => {
      rotY.set((e.clientX / window.innerWidth - 0.5) * 12);
      rotX.set(-(e.clientY / window.innerHeight - 0.5) * 9);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rotX, rotY]);

  const current = years[index] ?? null;
  const photos = useMemo(() => {
    if (!current) return [];
    return [
      { src: mediaUrl(current.image_1), slot: "a" },
      { src: mediaUrl(current.image_2), slot: "b" },
      { src: mediaUrl(current.image_3), slot: "c" },
    ].filter((p) => p.src);
  }, [current]);

  const ringSpin = useTransform(progress, [0, 1], [0, reduce ? 0 : 220]);

  if (count === 0) return <EmptyJourney username={username} />;

  return (
    <>
      <div ref={trackRef} style={{ height: `${count * 100}svh` }} className="relative">
        <div ref={stageRef} className="sticky top-0 h-[100svh] w-full overflow-hidden">
          {/* stage rings */}
          <motion.div
            aria-hidden
            style={{ rotate: ringSpin, transformStyle: "preserve-3d" }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center [perspective:1200px]"
          >
            <div className="absolute h-[64vmin] w-[64vmin] rounded-full border border-white/[0.09]" style={{ transform: "rotateX(74deg)" }} />
            <div className="absolute h-[92vmin] w-[92vmin] rounded-full border border-dashed border-white/[0.07]" style={{ transform: "rotateX(74deg)" }} />
            <div className="absolute h-[124vmin] w-[124vmin] rounded-full border border-white/[0.045]" style={{ transform: "rotateX(74deg)" }} />
            <div className="absolute h-[64vmin] w-[64vmin] rounded-full border border-brand-400/20" style={{ transform: "rotateX(64deg) rotateY(18deg)" }} />
          </motion.div>

          {/* ambient glow that shifts hue per year */}
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              animate={{ opacity: [0.65, 0.9, 0.65] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.34),transparent_66%)] blur-2xl"
            />
          </div>

          {/* top bar */}
          <div className="absolute inset-x-0 top-0 z-30">
            <div className="container-page flex items-center justify-between gap-4 py-4">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[12.5px] text-white/70 backdrop-blur transition-colors hover:text-white"
              >
                <span className="transition-transform duration-300 group-hover:-translate-x-0.5">←</span>
                Beranda
              </Link>

              <div className="flex items-center gap-2.5">
                {owner && (
                  <Link href="/accounts" className="btn btn-ghost !px-3.5 !py-2 !text-[12.5px]">
                    Dashboard
                  </Link>
                )}
                <Link
                  href={`/posts/${username}/${current?.year}`}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-[12.5px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/[0.14]"
                >
                  Buka cerita
                </Link>
              </div>
            </div>
            <div className="h-[2px] w-full bg-white/[0.06]">
              <motion.div
                style={{ scaleX: progress, transformOrigin: "0% 50%" }}
                className="h-full bg-gradient-to-r from-brand-400 via-brand-200 to-glow-rose"
              />
            </div>
          </div>

          {/* centre stage */}
          <div className="relative z-20 flex h-full items-center justify-center px-5">
            <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative w-full max-w-[900px]">
              {/* year counter */}
              <div className="mb-6 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/35">
                <span>{username ? `@${username}` : "timeline"}</span>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="text-brand-200/80">
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>

              {/* photo constellation */}
              <div className="pointer-events-none relative mx-auto h-[38vmin] w-full max-w-[560px] sm:h-[42vmin]">
                <AnimatePresence mode="popLayout">
                  {photos.map((p, i) => (
                    <motion.div
                      key={`${current?.year}-${i}`}
                      initial={{ opacity: 0, scale: 0.6, rotate: -14, y: 40, filter: "blur(8px)" }}
                      animate={{ opacity: 1, scale: 1, rotate: 0, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.7, rotate: 10, y: -30, filter: "blur(6px)" }}
                      transition={{ duration: 0.85, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={[
                        "absolute overflow-hidden rounded-[20px] border border-white/20 bg-ink-800 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)]",
                        "h-[26vmin] w-[19vmin] sm:h-[30vmin] sm:w-[22vmin]",
                        i === 0 ? "left-[2%] top-[8%] -rotate-[7deg]" : "",
                        i === 1 ? "left-1/2 top-0 -translate-x-1/2 rotate-[2deg] z-10" : "",
                        i === 2 ? "right-[2%] top-[12%] rotate-[8deg]" : "",
                      ].join(" ")}
                      style={{ animation: reduce ? undefined : `floatSoft ${7 + i}s ease-in-out infinite`, animationDelay: `${i * 0.6}s` }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.src} alt="" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/10" />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* year */}
              <div className="relative -mt-[6vmin] text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current?.year}
                    initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h2 className="font-display font-semibold leading-none tracking-[-0.05em] text-white [text-shadow:0_30px_80px_rgba(120,60,220,0.55)]"
                      style={{ fontSize: "clamp(4.2rem, 17vw, 12rem)" }}
                    >
                      {current?.year}
                    </h2>
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={`cap-${current?.year}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mx-auto mt-3 max-w-[30ch] text-balance text-[13px] leading-relaxed text-white/45 sm:text-sm"
                  >
                    {current?.caption ?? "Ketuk untuk membaca cerita di tahun ini."}
                  </motion.p>
                </AnimatePresence>

                <Link
                  href={`/posts/${username}/${current?.year}`}
                  className="btn btn-ghost mt-6 !border-brand-300/35 !bg-brand-500/15 !px-5 !py-2.5 !text-[13px] !text-white hover:!bg-brand-500/25"
                >
                  Baca momen {current?.year}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* year rail (desktop, right) */}
          <div className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1.5 sm:flex lg:right-8">
            {years.map((t, i) => {
              const active = i === index;
              return (
                <button
                  key={t.id ?? t.year}
                  type="button"
                  onClick={() => jumpTo(i)}
                  className="group flex items-center gap-2.5 py-1"
                  aria-label={`Ke tahun ${t.year}`}
                  aria-current={active}
                >
                  <span
                    className={`font-mono text-[11px] tracking-widest transition-all duration-300 ${
                      active ? "text-white" : "text-white/25 group-hover:text-white/60"
                    }`}
                  >
                    {t.year}
                  </span>
                  <span
                    className={`h-[2px] rounded-full transition-all duration-500 ${
                      active ? "w-8 bg-gradient-to-r from-brand-300 to-glow-rose" : "w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* bottom hint */}
          <div className="absolute inset-x-0 bottom-5 z-30 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.28em] text-white/25">
              <motion.span
                animate={reduce ? {} : { y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
              scroll untuk tahun berikutnya
            </div>
            {/* mobile dots */}
            <div className="flex items-center gap-1.5 sm:hidden">
              {years.map((t, i) => (
                <button
                  key={t.id ?? t.year}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-label={`Ke tahun ${t.year}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-brand-300" : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes floatSoft {
          0%,
          100% {
            transform: translate3d(0, 0, 0) rotate(var(--r, 0deg));
          }
          50% {
            transform: translate3d(0, -12px, 0) rotate(var(--r, 0deg));
          }
        }
      `}</style>
    </>
  );
}

function EmptyJourney({ username }) {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-brand-200">
        {initialsOf(username ?? "CB")}
      </div>
      <h1 className="display-md mt-6 max-w-lg text-balance">
        Halaman ini masih kosong
      </h1>
      <p className="lede mt-3 max-w-sm">
        @{username} belum menyimpan tahun apa pun. Kalau ini halamanmu, mulai dari tahun yang paling kamu ingat.
      </p>
      <div className="mt-7 flex gap-2.5">
        <Link href="/accounts/timeline/new" className="btn btn-primary">
          Tambah tahun
        </Link>
        <Link href="/" className="btn btn-ghost">
          Beranda
        </Link>
      </div>
    </div>
  );
}
