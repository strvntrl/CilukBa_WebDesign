"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { mediaUrl } from "@/lib/images";
import { formatDateID, readingTime } from "@/lib/format";
import { Reveal } from "@/components/fx/Reveal";

export function YearReader({ year, username, owner, posts, prev, next, timeline }) {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();

  return (
    <div className="paper min-h-[100svh]">
      {/* top bar */}
      <div className="sticky top-0 z-40 border-b border-black/[0.07] bg-[#f7f3ed]/85 backdrop-blur-xl">
        <div className="container-page flex h-[64px] items-center justify-between gap-4">
          <Link
            href={`/timelines/${username}`}
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#17131f]/60 transition-colors hover:text-[#17131f]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-0.5">←</span>
            Timeline {owner ? "saya" : `@${username}`}
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-[11px] uppercase tracking-[0.24em] text-[#17131f]/35 sm:inline">
              {posts.length} momen
            </span>
            <span className="rounded-full bg-[#17131f] px-3.5 py-1.5 font-display text-[13px] font-semibold text-[#f7f3ed]">
              {year}
            </span>
          </div>
        </div>
        <motion.div
          style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
          className="h-[2px] bg-gradient-to-r from-[#7335e8] via-[#9c6bff] to-[#fb7185]"
        />
      </div>

      {/* hero */}
      <header ref={heroRef} className="relative overflow-hidden">
        <div className="container-page pb-10 pt-16 sm:pb-14 sm:pt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-[#17131f]/40">
              <span className="h-px w-10 bg-[#17131f]/25" />
              {owner ? "Kenangan saya" : `Kenangan @${username}`}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1
              className="mt-6 font-display font-semibold leading-[0.82] tracking-[-0.05em] text-[#17131f]"
              style={{ fontSize: "clamp(4.5rem, 22vw, 17rem)" }}
            >
              {year}
            </h1>
          </Reveal>

          <div className="mt-6 grid gap-8 border-t border-[#17131f]/10 pt-6 sm:grid-cols-[1.1fr_0.9fr] sm:items-start">
            <Reveal delay={0.12}>
              <p className="max-w-xl text-[15px] leading-relaxed text-[#17131f]/60 sm:text-base">
                {timeline?.caption ??
                  `Bab ${year}: ${posts.length} momen yang kamu pilih untuk disimpan. Gulir untuk membaca satu per satu.`}
              </p>
            </Reveal>
            <Reveal delay={0.18} className="flex flex-wrap items-center gap-2 sm:justify-end">
              <span className="rounded-full border border-[#17131f]/12 px-3 py-1.5 text-[11.5px] font-medium text-[#17131f]/55">
                {posts.length} cerita
              </span>
              <span className="rounded-full border border-[#17131f]/12 px-3 py-1.5 text-[11.5px] font-medium text-[#17131f]/55">
                ±{posts.reduce((s, p) => s + readingTime(p.description ?? ""), 0)} menit baca
              </span>
            </Reveal>
          </div>
        </div>
      </header>

      {/* stories */}
      <div className="container-page space-y-16 pb-8 sm:space-y-24">
        {posts.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#17131f]/15 bg-white/40 px-6 py-16 text-center">
            <p className="font-display text-xl font-semibold text-[#17131f]">Belum ada cerita di tahun ini</p>
            <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-[#17131f]/50">
              Tambahkan momen pertama — satu foto dan satu paragraf sudah cukup untuk membuat tahun ini hidup.
            </p>
            {owner && (
              <Link href={`/accounts/post/new/${year}`} className="btn btn-paper mt-6">
                Tambah momen
              </Link>
            )}
          </div>
        )}

        {posts.map((post, i) => (
          <StoryBlock key={post.id ?? i} post={post} index={i} flip={i % 2 === 1} reduce={reduce} />
        ))}
      </div>

      {/* year navigation */}
      <nav className="border-t border-[#17131f]/10">
        <div className="container-page grid gap-4 py-10 sm:grid-cols-3 sm:items-center">
          <div>
            {prev ? (
              <Link href={`/posts/${username}/${prev.year}`} className="group inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#17131f]/15 text-[#17131f]/60 transition-all duration-300 group-hover:-translate-x-1 group-hover:border-[#7335e8]/50 group-hover:text-[#7335e8]">
                  ←
                </span>
                <span>
                  <span className="block text-[10.5px] uppercase tracking-[0.22em] text-[#17131f]/35">Sebelumnya</span>
                  <span className="font-display text-lg font-semibold text-[#17131f]">{prev.year}</span>
                </span>
              </Link>
            ) : (
              <span className="text-[12px] text-[#17131f]/30">Ini tahun paling awal</span>
            )}
          </div>

          <div className="sm:text-center">
            <Link href={`/timelines/${username}`} className="btn btn-paper !py-3">
              Kembali ke timeline
            </Link>
          </div>

          <div className="sm:text-right">
            {next ? (
              <Link href={`/posts/${username}/${next.year}`} className="group inline-flex items-center gap-3 sm:flex-row-reverse">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#17131f]/15 text-[#17131f]/60 transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#7335e8]/50 group-hover:text-[#7335e8]">
                  →
                </span>
                <span className="sm:text-right">
                  <span className="block text-[10.5px] uppercase tracking-[0.22em] text-[#17131f]/35">Selanjutnya</span>
                  <span className="font-display text-lg font-semibold text-[#17131f]">{next.year}</span>
                </span>
              </Link>
            ) : (
              <span className="text-[12px] text-[#17131f]/30">Tahun terakhir</span>
            )}
          </div>
        </div>
      </nav>

      {owner && (
        <div className="container-page pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#17131f]/10 bg-white/50 px-6 py-5">
            <div>
              <div className="font-display text-[15px] font-semibold text-[#17131f]">Ini halamanmu</div>
              <p className="text-[12.5px] text-[#17131f]/50">Tambahkan momen baru atau edit yang sudah ada.</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/accounts/post/new/${year}`} className="btn btn-paper !py-2.5 !text-[12.5px]">
                + Momen
              </Link>
              <Link
                href={`/accounts/timeline/${year}`}
                className="rounded-full border border-[#17131f]/15 px-4 py-2.5 text-[12.5px] font-semibold text-[#17131f]/70 transition-colors hover:border-[#17131f]/35 hover:text-[#17131f]"
              >
                Kelola tahun
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StoryBlock({ post, index, flip, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.08, 1.16]);

  const src = mediaUrl(post.image);

  return (
    <article ref={ref} className="grid items-center gap-8 sm:grid-cols-2 sm:gap-12">
      {/* image */}
      <Reveal from={flip ? "left" : "right"} className={flip ? "sm:order-2" : ""}>
        <figure className="group relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#e6dfd4] shadow-[0_40px_80px_-50px_rgba(23,19,31,0.7)]">
            {src ? (
              <motion.img
                src={src}
                alt={post.description?.slice(0, 80) ?? ""}
                style={{ y, scale }}
                className="h-full w-full object-cover"
                loading={index > 1 ? "lazy" : "eager"}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[12px] text-[#17131f]/40">Tanpa foto</div>
            )}
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10" />
            <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-white/80 px-4 py-2.5 backdrop-blur-md">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#17131f]/70">
                {formatDateID(post.event_date)}
              </span>
              <span className="font-mono text-[11px] text-[#17131f]/40">
                {String(index + 1).padStart(2, "0")}
              </span>
            </figcaption>
          </div>
        </figure>
      </Reveal>

      {/* copy */}
      <Reveal from={flip ? "right" : "left"} delay={0.08} className={flip ? "sm:order-1" : ""}>
        <div className="max-w-lg">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#7335e8]/40" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#7335e8]/80">
              Momen {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-[#17131f] sm:text-[30px]">
            {formatDateID(post.event_date, { withDay: true })}
          </h2>
          <p className="mt-4 whitespace-pre-line text-[15px] leading-[1.75] text-[#17131f]/70 sm:text-[16px]">
            {post.description}
          </p>
          <div className="mt-6 flex items-center gap-2 text-[11.5px] text-[#17131f]/40">
            <span>± {readingTime(post.description ?? "")} menit baca</span>
            <span className="h-1 w-1 rounded-full bg-[#17131f]/25" />
            <span>{new Date(post.event_date).getFullYear()}</span>
          </div>
        </div>
      </Reveal>
    </article>
  );
}
