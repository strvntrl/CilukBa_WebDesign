/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { AppShell, PageHead } from "@/components/layout/AppShell";
import { fetchProfile } from "@/lib/data/profile";
import { fetchTimelines } from "@/lib/data/timelines";
import { fetchPosts } from "@/lib/data/posts";
import { mediaUrl } from "@/lib/images";
import { initialsOf } from "@/lib/format";
import { Reveal } from "@/components/fx/Reveal";
import { TiltCard } from "@/components/fx/TiltCard";

export const metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function AccountsPage() {
  const [profile, timelines] = await Promise.all([fetchProfile(), fetchTimelines()]);

  const counts = await Promise.all(
    timelines.map(async (t) => ({ id: t.id, count: (await fetchPosts(t.id)).length }))
  );
  const countMap = Object.fromEntries(counts.map((c) => [c.id, c.count]));

  const years = timelines.map((t) => t.year);
  const firstYear = years.length ? Math.min(...years.map(Number)) : null;
  const lastYear = years.length ? Math.max(...years.map(Number)) : null;
  const totalMemories = counts.reduce((sum, c) => sum + c.count, 0);
  const avatar = mediaUrl(profile?.picture) ?? "/image/profile-picture.png";

  return (
    <AppShell user={profile}>
      <div className="container-page pt-8 sm:pt-12">
        <PageHead
          eyebrow={`Selamat datang${profile?.name ? `, ${profile.name.split(" ")[0]}` : ""}`}
          title="Dashboard kenangan"
          description="Semua tahun yang kamu simpan, dalam satu pandangan."
        >
          <div className="flex items-center gap-2.5">
            <Link href={`/timelines/${profile?.username ?? ""}`} className="btn btn-ghost !py-2.5 !text-[13px]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M2.5 12C3.7 9 7.1 6 12 6s8.3 3 9.5 6c-1.2 3-4.6 6-9.5 6s-8.3-3-9.5-6Z" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              Halaman publik
            </Link>
            <Link href="/accounts/timeline/new" className="btn btn-primary shine !py-2.5 !text-[13px]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              Tahun baru
            </Link>
          </div>
        </PageHead>

        {/* ---------------- profile + stats ---------------- */}
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <div className="card relative h-full p-6 sm:p-7">
              <div className="absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.35),transparent_70%)]" />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-brand-400/70 via-brand-600/30 to-glow-rose/40 blur-[6px]" />
                  <img
                    src={avatar}
                    alt=""
                    className="relative h-[84px] w-[84px] rounded-full border-2 border-white/20 object-cover"
                  />
                  <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink-950 bg-glow-mint text-[10px] font-bold text-ink-900">
                    ✓
                  </span>
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {profile?.name ?? initialsOf(profile?.username ?? "CilukBa")}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-brand-200/80">
                    @{profile?.username ?? "pengguna"}
                  </p>
                  <p className="mt-2.5 max-w-md text-[13.5px] leading-relaxed text-white/50">
                    {profile?.bio || "Belum ada bio. Tambahkan satu kalimat tentang dirimu di halaman profil."}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href="/accounts/profile" className="btn btn-ghost !px-3.5 !py-2 !text-[12px]">
                      Edit profil
                    </Link>
                    <Link
                      href={`/timelines/${profile?.username ?? ""}`}
                      className="btn btn-ghost !px-3.5 !py-2 !text-[12px]"
                    >
                      Lihat sebagai pengunjung ↗
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid h-full grid-cols-2 gap-4">
              <StatCard label="Tahun tersimpan" value={timelines.length} suffix="tahun" />
              <StatCard label="Total momen" value={totalMemories} suffix="cerita" />
              <StatCard label="Tahun pertama" value={firstYear ?? "—"} accent="from-glow-mint/20" />
              <StatCard label="Terakhir diisi" value={lastYear ?? "—"} accent="from-glow-rose/20" />
            </div>
          </Reveal>
        </div>

        {/* ---------------- timeline grid ---------------- */}
        <div className="mt-12 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-white sm:text-xl">
            Linimasa kamu
            <span className="ml-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 align-middle text-[11px] font-medium text-white/50">
              {timelines.length}
            </span>
          </h2>
          <Link href="/accounts/timeline/new" className="text-[13px] text-brand-200 hover:text-white">
            + Tambah tahun
          </Link>
        </div>

        {timelines.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {timelines.map((timeline, i) => (
              <Reveal key={timeline.id ?? timeline.year} delay={i * 0.05}>
                <TimelineCard timeline={timeline} count={countMap[timeline.id] ?? 0} username={profile?.username} />
              </Reveal>
            ))}

            <Reveal delay={timelines.length * 0.05}>
              <Link
                href="/accounts/timeline/new"
                className="group flex h-full min-h-[240px] flex-col items-center justify-center gap-3 rounded-[26px] border border-dashed border-white/15 bg-white/[0.02] p-6 text-center transition-all duration-500 hover:border-brand-300/50 hover:bg-brand-500/[0.06]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/60 transition-all duration-500 group-hover:scale-110 group-hover:border-brand-300/50 group-hover:text-brand-200">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="font-display text-[15px] font-medium text-white/80">Tambah tahun baru</span>
                <span className="max-w-[22ch] text-[12.5px] leading-snug text-white/35">
                  Setiap tahun punya panggungnya sendiri
                </span>
              </Link>
            </Reveal>
          </div>
        )}
      </div>
    </AppShell>
  );
}

function StatCard({ label, value, suffix, accent = "from-brand-500/20" }) {
  return (
    <div className="card overflow-hidden p-5">
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${accent} to-transparent opacity-60`} />
      <div className="relative">
        <div className="text-[11px] uppercase tracking-[0.16em] text-white/35">{label}</div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="font-display text-3xl font-semibold text-white">{value}</span>
          {suffix && <span className="text-[11px] text-white/40">{suffix}</span>}
        </div>
      </div>
    </div>
  );
}

function TimelineCard({ timeline, count, username }) {
  const images = [timeline.image_1, timeline.image_2, timeline.image_3].map((p) => mediaUrl(p)).filter(Boolean);

  return (
    <TiltCard intensity={6} lift={12} className="h-full">
      <div className="card card-hover group relative flex h-full flex-col overflow-hidden">
        {/* collage */}
        <div className="relative grid h-[168px] grid-cols-3 gap-[3px]">
          {images.length > 0 ? (
            images.map((src, i) => (
              <div key={src + i} className="relative overflow-hidden">
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85 transition-all duration-700 ease-smooth group-hover:scale-[1.07] group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
              </div>
            ))
          ) : (
            <div className="col-span-3 flex items-center justify-center bg-white/[0.03] text-[12px] text-white/30">
              Belum ada foto
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0716] to-transparent" />
          <div className="absolute bottom-3 left-5 font-display text-[34px] font-semibold leading-none tracking-tight text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.7)]">
            {timeline.year}
          </div>
          <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-ink-950/60 px-2.5 py-1 text-[10.5px] font-medium text-white/80 backdrop-blur">
            {count} momen
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
          <p className="text-[13px] leading-relaxed text-white/45">
            {timeline.caption ?? "Tahun ini belum punya catatan pembuka."}
          </p>
          <div className="flex items-center justify-between">
            <Link
              href={`/accounts/timeline/${timeline.year}`}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-200 transition-colors hover:text-white"
            >
              Kelola
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <div className="flex items-center gap-1">
              <Link
                href={`/posts/${username}/${timeline.year}`}
                aria-label={`Lihat halaman ${timeline.year}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-white/25 hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M2.5 12C3.7 9 7.1 6 12 6s8.3 3 9.5 6c-1.2 3-4.6 6-9.5 6s-8.3-3-9.5-6Z" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </Link>
              <Link
                href={`/accounts/timeline/edit/${timeline.year}`}
                aria-label={`Edit tahun ${timeline.year}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-white/25 hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M4 20h4l10-10-4-4L4 16v4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

function EmptyState() {
  return (
    <div className="mt-5 overflow-hidden rounded-[30px] border border-dashed border-white/12 bg-white/[0.02] p-10 text-center sm:p-16">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-brand-500/10 text-brand-200">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-white">Belum ada tahun tersimpan</h3>
      <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-white/45">
        Mulai dari tahun yang paling kamu ingat — ulang tahun, kelulusan, atau liburan yang tidak pernah selesai
        diceritakan.
      </p>
      <Link href="/accounts/timeline/new" className="btn btn-primary shine mt-6">
        Buat tahun pertamamu
      </Link>
    </div>
  );
}
