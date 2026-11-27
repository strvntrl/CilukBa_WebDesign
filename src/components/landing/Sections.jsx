"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, staggerItem } from "@/components/fx/Reveal";
import { TiltCard } from "@/components/fx/TiltCard";

/* ------------------------------------------------------------------ marquee */
export function Marquee() {
  const words = ["2015", "birthday", "2017", "sunset", "2018", "graduation", "2020", "family", "2022", "concert", "2024", "rain"];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] py-4">
      <div className="flex w-max animate-marquee items-center gap-8 pr-8">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8">
            {words.map((w, i) => (
              <span
                key={`${dup}-${w}-${i}`}
                className={
                  i % 2 === 0
                    ? "font-display text-sm tracking-[0.3em] text-white/25"
                    : "font-display text-sm font-semibold tracking-[0.14em] text-brand-300/70"
                }
              >
                {w}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </div>
  );
}

/* ------------------------------------------------------------- how it works */
const steps = [
  {
    n: "01",
    title: "Pilih tahun",
    body: "Setiap tahun adalah bab. Tambahkan tahun-tahun penting dalam hidupmu, dari 2015 sampai tahun ini.",
    accent: "from-brand-400/25 to-brand-700/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" className="h-6 w-6">
        <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" />
        <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Upload tiga foto",
    body: "Tiga foto ikonik sudah cukup untuk membuat satu tahun terasa kembali. Bisa diganti kapan pun.",
    accent: "from-glow-rose/25 to-brand-700/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" className="h-6 w-6">
        <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" />
        <circle cx="9" cy="10" r="1.8" stroke="currentColor" />
        <path d="m4 18 5.5-5 4 3.5L17 13l3 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Tulis ceritanya",
    body: "Satu paragraf per momen. Tanggal, perasaan, siapa yang ada di sana — lalu bagikan halamannya.",
    accent: "from-glow-mint/20 to-brand-700/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" className="h-6 w-6">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" strokeLinecap="round" />
        <path d="M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3Z" stroke="currentColor" />
        <path d="M9 7.5h7M9 11h5" stroke="currentColor" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <span className="eyebrow">Cara kerja</span>
            <h2 className="display-lg mt-5 text-balance">
              Tiga langkah, <span className="text-gradient-soft">satu kenangan utuh.</span>
            </h2>
          </Reveal>
          <Reveal from="left" delay={0.1} className="max-w-sm">
            <p className="lede">
              Tidak ada kanvas kosong yang bikin bingung. Struktur tahun dan kartu sudah disiapkan — kamu tinggal isi
              bagian yang penting.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.1}>
          {steps.map((s) => (
            <motion.div key={s.n} variants={staggerItem}>
              <TiltCard className="h-full" intensity={7} lift={10}>
                <div className="card card-hover group h-full p-7">
                  <div className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.accent} text-white ring-1 ring-inset ring-white/12`}>
                    {s.icon}
                  </div>
                  <div className="font-mono text-[11px] tracking-[0.3em] text-white/30">{s.n}</div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/50">{s.body}</p>
                  <div className="mt-6 h-px w-full bg-gradient-to-r from-brand-400/40 via-white/10 to-transparent transition-all duration-500 group-hover:from-glow-rose/50" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ gallery */
const memories = [
  { src: "/demo/memory-1.jpg", year: "2015", title: "Cake, candles, chaos", span: "sm:col-span-3 sm:row-span-2", h: "h-[300px] sm:h-full" },
  { src: "/demo/memory-2.jpg", year: "2017", title: "Salt in everything", span: "sm:col-span-3", h: "h-[220px]" },
  { src: "/demo/memory-4.jpg", year: "2022", title: "Loudest night", span: "sm:col-span-2", h: "h-[220px]" },
  { src: "/demo/memory-6.jpg", year: "2020", title: "Long table", span: "sm:col-span-1", h: "h-[220px]" },
];

export function Gallery() {
  const reduce = useReducedMotion();
  return (
    <section id="kenangan" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Kenangan</span>
          <h2 className="display-lg mt-5 text-balance">
            Tahun-tahun yang <span className="text-gradient">layak dikenang</span>
          </h2>
          <p className="lede mt-4 text-pretty">
            Bukan sekadar album. Setiap tahun punya komposisi sendiri — besar untuk yang paling berkesan, kecil untuk
            yang cuma ingin kamu ingat sendiri.
          </p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-6">
          {memories.map((m, i) => (
            <Reveal
              key={m.src}
              delay={i * 0.07}
              className={`group relative overflow-hidden rounded-[26px] border border-white/10 ${m.span} ${m.h}`}
            >
              <motion.div
                className="absolute inset-0"
                whileHover={reduce ? undefined : { scale: 1.06 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.src} alt={`${m.title} — ${m.year}`} className="h-full w-full object-cover" loading="lazy" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.25em] text-brand-200/80">{m.year}</div>
                  <div className="mt-1 font-display text-lg font-medium text-white">{m.title}</div>
                </div>
                <span className="translate-y-2 rounded-full border border-white/20 bg-white/10 p-2 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17 17 7M17 7H9m8 0v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/0 transition-all duration-500 group-hover:ring-brand-300/40" />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10 flex justify-center">
          <Link href="/timelines/rinjani" className="btn btn-ghost">
            Jelajahi timeline contoh
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- audience */
const audiences = [
  {
    title: "Untuk diri sendiri",
    body: "Ruang privat untuk mengingat versi dirimu di setiap tahun. Tidak untuk algoritma, hanya untukmu.",
    tint: "from-brand-500/50",
  },
  {
    title: "Untuk keluarga",
    body: "Kumpulkan momen ulang tahun, liburan, dan hari biasa yang ternyata jadi favorit semua orang.",
    tint: "from-glow-amber/50",
  },
  {
    title: "Untuk yang jauh",
    body: "Bagikan satu tautan. Mereka bisa berjalan dari 2015 ke 2024 tanpa perlu akun.",
    tint: "from-glow-rose/50",
  },
];

export function Audience() {
  return (
    <section id="untuk-siapa" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">Untuk siapa</span>
            <h2 className="display-lg mt-5 text-balance">
              Karena kenangan <br className="hidden sm:block" />
              <span className="text-gradient-soft">jarang rapi.</span>
            </h2>
            <p className="lede mt-5 max-w-md">
              CilukBa dibuat untuk orang yang menyimpan terlalu banyak foto dan terlalu sedikit cerita. Rapiin pelan-pelan
              — mulai dari satu tahun saja.
            </p>
            <Link href="/signup" className="btn btn-primary shine mt-7">
              Buat halaman pertamamu
            </Link>
          </Reveal>

          <div className="space-y-3.5">
            {audiences.map((a, i) => (
              <Reveal key={a.title} from="left" delay={i * 0.08}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-500 ease-smooth hover:border-brand-300/30 hover:bg-white/[0.05]">
                  <div className={`absolute -left-16 top-0 h-full w-32 bg-gradient-to-r ${a.tint} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60`} />
                  <div className="relative flex items-start gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-[11px] text-white/50">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{a.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/50">{a.body}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
