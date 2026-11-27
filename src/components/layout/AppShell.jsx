"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoMark } from "@/components/ui/Logo";
import { logout } from "@/actions/auth";
import { initialsOf } from "@/lib/format";
import { mediaUrl } from "@/lib/images";

/* Minimal inline icon set (stroke based, currentColor) */
const I = {
  home: <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19v-8.5Z" />,
  grid: <><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  user: <><circle cx="12" cy="9" r="3.4" /><path d="M5 19.5c1.3-3.2 3.9-4.8 7-4.8s5.7 1.6 7 4.8" /></>,
  logout: <><path d="M15 12H4m0 0 3.5-3.5M4 12l3.5 3.5" /><path d="M10 5.5h6A2.5 2.5 0 0 1 18.5 8v8a2.5 2.5 0 0 1-2.5 2.5h-6" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  sparkle: <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />,
};

function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {I[name]}
    </svg>
  );
}

const navItems = [
  { href: "/accounts", label: "Dashboard", icon: "home", match: (p) => p === "/accounts" },
  { href: "/accounts/timeline/new", label: "Tahun baru", icon: "plus", match: (p) => p.startsWith("/accounts/timeline/new") },
  { href: "/accounts/profile", label: "Profil", icon: "user", match: (p) => p.startsWith("/accounts/profile") },
];

/**
 * Desktop rail + mobile bottom bar. Both surfaces share one active state so
 * navigation always reads the same on any breakpoint.
 */
export function AppShell({ children, user, actions = null }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    const handler = (e) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [searchOpen]);

  useEffect(() => {
    let alive = true;
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const { fetchUserDirectory } = await import("@/lib/data/profile");
        const data = await fetchUserDirectory(query.trim());
        if (alive) setResults(Array.isArray(data) ? data.slice(0, 6) : []);
      } finally {
        if (alive) setLoading(false);
      }
    }, 260);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [query]);

  const avatar = mediaUrl(user?.picture) ?? "/image/profile-picture.png";

  return (
    <div className="relative min-h-[100svh] pb-24 lg:pb-0 lg:pl-[92px]">
      {/* ---------------- desktop rail ---------------- */}
      <aside className="fixed left-0 top-0 z-40 hidden h-[100svh] w-[92px] flex-col items-center justify-between py-6 lg:flex">
        <div className="flex flex-col items-center gap-8">
          <Link href="/" aria-label="CilukBa" className="transition-transform duration-500 hover:-rotate-6">
            <LogoMark size={38} />
          </Link>

          <nav className="flex flex-col items-center gap-1.5">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <RailLink key={item.href} href={item.href} label={item.label} active={active} icon={item.icon} />
              );
            })}
            <RailButton label="Cari pengguna" icon="search" onClick={() => setSearchOpen(true)} />
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3">
          {actions}
          <Link href="/accounts/profile" className="group relative" aria-label="Profil saya">
            <span className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-400/60 to-glow-rose/40 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatar}
              alt=""
              className="relative h-10 w-10 rounded-full border border-white/25 object-cover"
            />
          </Link>
          <form action={logout}>
            <LogoutButton />
          </form>
        </div>
      </aside>

      {/* ---------------- mobile top bar ---------------- */}
      <div className="sticky top-0 z-40 lg:hidden">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-ink-950/80 px-4 py-3 backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-2">
            <LogoMark size={30} />
            <span className="font-display text-[15px] font-semibold">
              Ciluk<span className="text-brand-300">Ba</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari pengguna"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70"
            >
              <Icon name="search" size={17} />
            </button>
            <Link
              href="/accounts/profile"
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/15"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={avatar} alt="" className="h-full w-full object-cover" />
            </Link>
          </div>
        </div>
      </div>

      <main className="relative">{children}</main>

      {/* ---------------- mobile bottom bar ---------------- */}
      <nav className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div className="mx-3 mb-3 flex items-center justify-around rounded-[22px] border border-white/10 bg-ink-900/85 px-2 py-2 backdrop-blur-2xl">
          {navItems.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[10.5px] font-medium transition-colors ${
                  active ? "text-white" : "text-white/45"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-500/35 to-brand-700/15 ring-1 ring-inset ring-brand-300/30"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">
                  <Icon name={item.icon} size={19} />
                </span>
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ---------------- search overlay ---------------- */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center bg-ink-950/70 p-4 backdrop-blur-md sm:pt-[12vh]"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong w-full max-w-lg overflow-hidden rounded-3xl"
            >
              <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
                <span className="text-white/40">
                  <Icon name="search" size={18} />
                </span>
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari username…"
                  className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-white/30"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-wider text-white/40"
                >
                  Esc
                </button>
              </div>
              <div className="max-h-[46vh] overflow-auto p-2">
                {loading && <div className="px-3 py-4 text-[13px] text-white/40">Mencari…</div>}
                {!loading && query.trim().length >= 2 && results.length === 0 && (
                  <div className="px-3 py-6 text-center text-[13px] text-white/40">
                    Tidak ada pengguna dengan username “{query}”.
                  </div>
                )}
                {!loading && query.trim().length < 2 && (
                  <div className="px-3 py-5 text-[13px] text-white/35">
                    Ketik minimal 2 huruf untuk mencari halaman kenangan orang lain.
                  </div>
                )}
                {results.map((u) => (
                  <Link
                    key={u.id ?? u.username}
                    href={`/timelines/${u.username}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.07]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500/25 text-[12px] font-semibold text-brand-100">
                      {initialsOf(u.name ?? u.username)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13.5px] font-medium text-white">{u.name ?? u.username}</span>
                      <span className="block truncate text-[11.5px] text-white/40">@{u.username}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RailLink({ href, label, active, icon, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group relative flex h-14 w-14 flex-col items-center justify-center rounded-2xl"
      aria-label={label}
    >
      {active && (
        <motion.span
          layoutId="rail-active"
          className="absolute inset-0 rounded-2xl border border-brand-300/30 bg-gradient-to-b from-brand-500/30 to-brand-900/20"
          transition={{ type: "spring", stiffness: 340, damping: 30 }}
        />
      )}
      <span
        className={`relative transition-all duration-300 ${
          active ? "text-white" : "text-white/40 group-hover:-translate-y-0.5 group-hover:text-white"
        }`}
      >
        <Icon name={icon} size={21} />
      </span>
      <span className="pointer-events-none absolute left-[64px] whitespace-nowrap rounded-lg border border-white/10 bg-ink-800 px-2.5 py-1 text-[11.5px] text-white/85 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1">
        {label}
      </span>
    </Link>
  );
}

function RailButton({ label, icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex h-14 w-14 items-center justify-center rounded-2xl"
      aria-label={label}
    >
      <span className="relative text-white/40 transition-all duration-300 group-hover:text-white">
        <Icon name={icon} size={21} />
      </span>
      <span className="pointer-events-none absolute left-[64px] whitespace-nowrap rounded-lg border border-white/10 bg-ink-800 px-2.5 py-1 text-[11.5px] text-white/85 opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0">
        {label}
      </span>
    </button>
  );
}

function LogoutButton() {
  return (
    <button
      type="submit"
      className="group relative flex h-11 w-11 items-center justify-center rounded-2xl text-white/35 transition-colors hover:text-glow-rose"
      aria-label="Keluar"
    >
      <Icon name="logout" size={19} />
    </button>
  );
}

/** Page heading block reused by every dashboard screen. */
export function PageHead({ eyebrow, title, description, children }) {
  return (
    <div className="flex flex-col gap-6 border-b border-white/[0.07] pb-7 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-300/70">{eyebrow}</div>}
        <h1 className="display-md mt-2 text-white">{title}</h1>
        {description && <p className="lede mt-2 max-w-xl text-[14.5px]">{description}</p>}
      </div>
      {children}
    </div>
  );
}
