"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/Logo";

const links = [
  { href: "/#cara-kerja", label: "Cara kerja" },
  { href: "/#kenangan", label: "Kenangan" },
  { href: "/#untuk-siapa", label: "Untuk siapa" },
];

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ease-smooth ${
          scrolled ? "border-b border-white/[0.07] bg-ink-950/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="container-page flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative rounded-full px-4 py-2 text-[13.5px] font-medium text-white/62 transition-colors duration-300 hover:text-white"
              >
                {l.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-transparent via-brand-300 to-transparent transition-transform duration-500 ease-smooth group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link href="/signin" className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-white/80 backdrop-blur transition-colors hover:border-white/25 hover:text-white">
              Masuk
            </Link>
            <Link href="/signup" className="btn btn-primary shine !py-2.5 !text-[13.5px]">
              Mulai gratis
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
                <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
          >
            <div className="relative h-3.5 w-5">
              <motion.span
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="absolute left-0 top-0 h-[1.7px] w-full rounded bg-white"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="absolute left-0 top-[6.5px] h-[1.7px] w-full rounded bg-white"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="absolute left-0 top-[13px] h-[1.7px] w-full rounded bg-white"
              />
            </div>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="container-page md:hidden"
          >
            <div className="glass-strong mt-2 rounded-4xl p-5">
              <div className="flex flex-col">
                {links.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-white/[0.06] py-3.5 font-display text-lg text-white/85"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <Link href="/signin" onClick={() => setOpen(false)} className="btn btn-ghost !py-3">
                  Masuk
                </Link>
                <Link href="/signup" onClick={() => setOpen(false)} className="btn btn-primary !py-3">
                  Mulai
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
