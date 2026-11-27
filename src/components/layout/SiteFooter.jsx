import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";

const columns = [
  {
    title: "Produk",
    items: [
      { label: "Timeline kenangan", href: "/timelines/rinjani" },
      { label: "Buat akun", href: "/signup" },
      { label: "Masuk", href: "/signin" },
    ],
  },
  {
    title: "Jelajahi",
    items: [
      { label: "Cara kerja", href: "/#cara-kerja" },
      { label: "Contoh halaman", href: "/timelines/rinjani" },
      { label: "Untuk siapa", href: "/#untuk-siapa" },
    ],
  },
  {
    title: "Lainnya",
    items: [
      { label: "Bantuan", href: "/#faq" },
      { label: "Privasi", href: "/#privasi" },
      { label: "Kontak", href: "mailto:halo@cilukba.app" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-10 border-t border-white/[0.07] pb-10 pt-16">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark size={36} />
              <span className="font-display text-lg font-semibold">
                Ciluk<span className="text-brand-300">Ba</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
              Rumah digital untuk kenanganmu. Susun tahun, simpan cerita, dan biarkan orang yang kamu sayang ikut
              berjalan di dalamnya.
            </p>
            <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/30">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-glow-mint" />
              Dibuat dengan hati di Indonesia
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/35">{col.title}</div>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {item.label}
                      <span className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-60">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider-glow mt-14" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-white/35 sm:flex-row">
          <span>© {new Date().getFullYear()} CilukBa. Simpan kenanganmu, bukan sekadar fotonya.</span>
          <span className="font-mono text-[11px] tracking-wider text-white/25">LOOKING BACK · CELEBRATING THE PAST</span>
        </div>
      </div>
    </footer>
  );
}
