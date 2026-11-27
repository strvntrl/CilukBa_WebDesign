"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/fx/Reveal";

const faqs = [
  {
    q: "Apakah orang lain bisa melihat timeline saya?",
    a: "Bisa, jika kamu membagikan tautan halamanmu. Halaman publik hanya menampilkan tahun, foto, dan cerita yang kamu isi — tidak pernah email atau data akunmu.",
  },
  {
    q: "Berapa banyak tahun dan foto yang bisa saya simpan?",
    a: "Tidak dibatasi jumlah tahun. Setiap tahun menyimpan tiga foto utama, dan setiap tahun bisa berisi banyak momen dengan satu foto serta satu cerita per momen.",
  },
  {
    q: "Bagaimana kalau saya ingin mengganti foto lama?",
    a: "Semua bisa diedit kapan saja dari dashboard. Foto lama tetap bisa diganti tanpa menghapus cerita yang sudah kamu tulis.",
  },
  {
    q: "Apakah CilukBa butuh aplikasi tambahan?",
    a: "Tidak. CilukBa berjalan di browser — di laptop, tablet, maupun HP. Cukup masuk dan mulai dari mana saja.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2 className="display-md mt-5 text-balance">
              Pertanyaan yang <span className="text-gradient-soft">sering muncul</span>
            </h2>
            <p className="lede mt-4 max-w-sm">
              Masih bingung? Semua jawaban di bawah ini berlaku untuk akun gratis.
            </p>
          </Reveal>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((f, i) => {
              const active = open === i;
              return (
                <Reveal key={f.q} delay={i * 0.05}>
                  <button
                    type="button"
                    onClick={() => setOpen(active ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={active}
                  >
                    <span className={`font-display text-[15px] font-medium transition-colors sm:text-base ${active ? "text-white" : "text-white/70 group-hover:text-white"}`}>
                      {f.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        active ? "rotate-45 border-brand-300/60 bg-brand-500/20 text-brand-200" : "border-white/15 text-white/50"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pr-10 text-sm leading-relaxed text-white/50">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="container-page">
        <Reveal from="scale" distance={0}>
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 p-10 text-center sm:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(120%_140%_at_50%_-20%,rgba(139,92,246,0.55),rgba(90,34,190,0.18)_45%,transparent_75%)]" />
            <div className="absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" />
            <div className="relative">
              <span className="eyebrow">Gratis selamanya untuk mulai</span>
              <h2 className="display-md mx-auto mt-6 max-w-2xl text-balance text-white">
                Tahun ini akan jadi kenangan juga. Mulai simpan sebelum ia kabur.
              </h2>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/signup" className="btn btn-primary shine w-full sm:w-auto">
                  Buat akun gratis
                </Link>
                <Link href="/timelines/rinjani" className="btn btn-ghost w-full sm:w-auto">
                  Lihat dulu contohnya
                </Link>
              </div>
              <p className="mt-6 text-[12px] text-white/35">Tanpa kartu kredit · 2 menit untuk halaman pertama</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
