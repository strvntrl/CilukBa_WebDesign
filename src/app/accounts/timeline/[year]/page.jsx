/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { fetchProfile } from "@/lib/data/profile";
import { fetchTimeline, fetchTimelines } from "@/lib/data/timelines";
import { fetchPosts } from "@/lib/data/posts";
import { mediaUrl } from "@/lib/images";
import { formatDateID, excerpt } from "@/lib/format";
import { Reveal } from "@/components/fx/Reveal";
import { TiltCard } from "@/components/fx/TiltCard";

export async function generateMetadata({ params }) {
  return { title: `Kelola ${params.year}` };
}
export const dynamic = "force-dynamic";

export default async function Page({ params }) {
  const [profile, timeline, timelines] = await Promise.all([
    fetchProfile(),
    fetchTimeline(undefined, params.year),
    fetchTimelines(),
  ]);
  const posts = timeline?.id ? await fetchPosts(timeline.id) : [];
  const year = params.year;
  const covers = [timeline?.image_1, timeline?.image_2, timeline?.image_3].map((p) => mediaUrl(p)).filter(Boolean);
  const index = timelines.findIndex((t) => String(t.year) === String(year));
  const prev = timelines[index - 1];
  const next = timelines[index + 1];

  return (
    <AppShell user={profile}>
      <div className="container-page pb-16 pt-8 sm:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/accounts"
            className="group inline-flex items-center gap-2 text-[12.5px] font-medium text-white/45 transition-colors hover:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 transition-transform duration-300 group-hover:-translate-x-0.5">
              ←
            </span>
            Dashboard
          </Link>

          <div className="flex items-center gap-2">
            <Link href={`/accounts/timeline/edit/${year}`} className="btn btn-ghost !px-4 !py-2 !text-[12.5px]">
              Edit tahun
            </Link>
            <Link href={`/posts/${profile?.username}/${year}`} className="btn btn-primary shine !px-4 !py-2 !text-[12.5px]">
              Lihat publik ↗
            </Link>
          </div>
        </div>

        {/* header */}
        <div className="mt-6 overflow-hidden rounded-[30px] border border-white/[0.08] bg-[linear-gradient(160deg,rgba(35,24,64,0.9),rgba(10,7,20,0.94))] p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-300/70">Bab tahun</div>
              <h1 className="mt-1 font-display text-6xl font-semibold leading-none tracking-[-0.04em] text-white sm:text-7xl">
                {year}
              </h1>
              <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-white/45">
                {posts.length > 0
                  ? `${posts.length} momen tersimpan di tahun ini. Klik momen untuk mengeditnya.`
                  : "Belum ada momen. Mulai dengan menambahkan foto dan cerita pertama."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {covers.map((src, i) => (
                <div
                  key={src + i}
                  className={`overflow-hidden rounded-2xl border border-white/15 ${i === 0 ? "h-24 w-20" : "h-20 w-16"}`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover opacity-90" />
                </div>
              ))}
              {covers.length === 0 && (
                <div className="flex h-20 w-24 items-center justify-center rounded-2xl border border-dashed border-white/15 text-[11px] text-white/30">
                  no foto
                </div>
              )}
            </div>
          </div>
        </div>

        {/* add + list */}
        <div className="mt-8 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-white">
            Momen
            <span className="ml-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 align-middle text-[11px] text-white/50">
              {posts.length}
            </span>
          </h2>
          <Link href={`/accounts/post/new/${year}`} className="btn btn-primary !px-4 !py-2 !text-[12.5px]">
            + Momen baru
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.id ?? i} delay={i * 0.04}>
              <TiltCard intensity={6} lift={10} className="h-full">
                <Link
                  href={`/accounts/post/edit/${year}/${post.url}`}
                  className="card card-hover group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {mediaUrl(post.image) ? (
                      <img
                        src={mediaUrl(post.image)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-white/[0.03] text-[11px] text-white/30">
                        tanpa foto
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" />
                    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between">
                      <span className="rounded-full bg-ink-950/70 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/80 backdrop-blur">
                        {formatDateID(post.event_date)}
                      </span>
                      <span className="translate-y-1 rounded-full border border-white/20 bg-white/10 p-1.5 text-white opacity-0 backdrop-blur transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                          <path d="M4 20h4l10-10-4-4L4 16v4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <p className="text-[12.5px] leading-relaxed text-white/45">{excerpt(post.description ?? "", 110)}</p>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}

          <Reveal delay={posts.length * 0.04}>
            <Link
              href={`/accounts/post/new/${year}`}
              className="group flex h-full min-h-[180px] flex-col items-center justify-center gap-2 rounded-[26px] border border-dashed border-white/15 bg-white/[0.02] p-6 text-center transition-all duration-500 hover:border-brand-300/50 hover:bg-brand-500/[0.06]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/60 transition-transform duration-500 group-hover:scale-110 group-hover:text-brand-200">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-[13px] font-medium text-white/70">Tambah momen</span>
            </Link>
          </Reveal>
        </div>

        {/* year paging */}
        <div className="mt-12 flex items-center justify-between border-t border-white/[0.07] pt-6">
          {prev ? (
            <Link href={`/accounts/timeline/${prev.year}`} className="group inline-flex items-center gap-2 text-[13px] text-white/45 transition-colors hover:text-white">
              <span className="transition-transform group-hover:-translate-x-1">←</span> {prev.year}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/accounts/timeline/${next.year}`} className="group inline-flex items-center gap-2 text-[13px] text-white/45 transition-colors hover:text-white">
              {next.year} <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </AppShell>
  );
}
