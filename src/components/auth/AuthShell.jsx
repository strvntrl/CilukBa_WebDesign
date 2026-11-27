"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LogoMark } from "@/components/ui/Logo";

const quotes = [
  "“Aku lupa detailnya, tapi aku ingat rasanya.”",
  "“Ternyata tahun itu jauh lebih ramai dari yang kuingat.”",
  "“Foto ini cuma 2 MB, tapi isinya satu semester penuh.”",
];

export function AuthShell({ eyebrow, title, subtitle, children, footer, aside }) {
  return (
    <div className="relative min-h-[100svh] overflow-hidden">
      <div className="container-page relative flex min-h-[100svh] flex-col py-6">
        <header className="flex items-center justify-between">
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <span className="transition-transform duration-500 ease-smooth group-hover:-rotate-6">
              <LogoMark size={34} />
            </span>
            <span className="font-display text-[17px] font-semibold">
              Ciluk<span className="text-brand-300">Ba</span>
            </span>
          </Link>
          <Link href="/" className="btn btn-ghost !px-4 !py-2 !text-[12.5px]">
            ← Beranda
          </Link>
        </header>

        <div className="my-auto grid w-full items-center gap-12 py-10 lg:grid-cols-[1fr_460px] lg:gap-16">
          {/* Story panel */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">{eyebrow}</span>
              <h1 className="display-lg mt-6 max-w-[13ch] text-balance">
                <span className="text-gradient-soft">Kenangan</span> yang tidak menua.
              </h1>
              <p className="lede mt-5 max-w-sm">
                Satu halaman untuk semua tahun. Foto yang tersusun, cerita yang tersimpan, dan tautan yang bisa dibuka
                siapa pun yang kamu sayang.
              </p>

              <div className="relative mt-12 h-[220px]">
                {aside ?? <FloatingStack />}
              </div>

              <div className="mt-12 flex items-center gap-3 text-[13px] text-white/45">
                <div className="flex -space-x-2">
                  {["/demo/memory-1.jpg", "/demo/memory-2.jpg", "/demo/memory-4.jpg"].map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="h-8 w-8 rounded-full border-2 border-ink-950 object-cover"
                      loading="lazy"
                    />
                  ))}
                </div>
                <span>
                  Bergabung dengan orang-orang yang menyimpan ceritanya, bukan cuma fotonya.
                </span>
              </div>
            </motion.div>
          </div>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="pointer-events-none absolute -inset-6 rounded-[46px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(139,92,246,0.35),transparent_70%)] blur-2xl" />
            <div className="glass-strong relative overflow-hidden rounded-[32px] p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-brand-300/70 to-transparent" />
              <div className="mb-7 lg:hidden">
                <span className="eyebrow">{eyebrow}</span>
              </div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[28px]">{title}</h2>
              {subtitle && <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">{subtitle}</p>}

              <div className="mt-7">{children}</div>

              {footer && <div className="mt-6 border-t border-white/[0.08] pt-5 text-center text-[13px]">{footer}</div>}
            </div>
          </motion.div>
        </div>

        <footer className="flex flex-col items-center justify-between gap-2 pb-2 text-[11px] text-white/30 sm:flex-row">
          <span>© {new Date().getFullYear()} CilukBa</span>
          <span className="font-mono tracking-[0.2em]">LOOKING BACK · CELEBRATING THE PAST</span>
        </footer>
      </div>
    </div>
  );
}

function FloatingStack() {
  return (
    <div className="relative h-full w-full">
      {[
        { src: "/demo/memory-5.jpg", cls: "left-0 top-4 rotate-[-7deg] h-[150px] w-[120px]", z: "z-10" },
        { src: "/demo/memory-3.jpg", cls: "left-[110px] top-0 rotate-[3deg] h-[170px] w-[136px]", z: "z-20" },
        { src: "/demo/memory-6.jpg", cls: "left-[230px] top-10 rotate-[8deg] h-[145px] w-[116px]", z: "z-10" },
      ].map((c, i) => (
        <motion.div
          key={c.src}
          className={`absolute overflow-hidden rounded-2xl border border-white/15 bg-ink-800 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ${c.cls} ${c.z}`}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.src} alt="" className="h-full w-full object-cover opacity-90" loading="lazy" />
        </motion.div>
      ))}
      <div className="glass absolute bottom-0 left-[70px] z-30 max-w-[240px] rounded-2xl px-4 py-3">
        <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">catatan kecil</div>
        <div className="mt-1 text-[13px] leading-snug text-white/85">{quotes[0]}</div>
      </div>
    </div>
  );
}

export function AuthFooterLink({ text, href, label }) {
  return (
    <span className="text-white/45">
      {text}{" "}
      <Link href={href} className="font-semibold text-brand-200 underline-offset-4 transition-colors hover:text-white hover:underline">
        {label}
      </Link>
    </span>
  );
}
