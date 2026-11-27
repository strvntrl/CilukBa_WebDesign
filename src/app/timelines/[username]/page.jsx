import Link from "next/link";
import { TimelineJourney } from "@/components/journey/TimelineJourney";
import { fetchTimelines } from "@/lib/data/timelines";
import { fetchProfile } from "@/lib/data/profile";
import { getSessionUser } from "@/lib/session-user";
import { mediaUrl } from "@/lib/images";
import { initialsOf } from "@/lib/format";

export const revalidate = 30;

export async function generateMetadata({ params }) {
  return {
    title: `Kenangan ${params.username}`,
    description: `Timeline kenangan dari @${params.username} — dijelajahi tahun demi tahun di CilukBa.`,
  };
}

export default async function Page({ params }) {
  const [timelines, profile, session] = await Promise.all([
    fetchTimelines(params.username),
    fetchProfile(params.username),
    getSessionUser(),
  ]);

  const owner = Boolean(session && profile && session.id === profile.id);
  const avatar = mediaUrl(profile?.picture) ?? "/image/profile-picture.png";
  const totalYears = timelines.length;
  const span =
    totalYears > 0
      ? `${timelines[0].year} — ${timelines[totalYears - 1].year}`
      : "belum ada tahun";

  return (
    <main className="relative">
      <TimelineJourney timelines={timelines} username={params.username} owner={owner} />

      {/* below the journey: a quiet closing panel */}
      <section className="relative border-t border-white/[0.07] py-16">
        <div className="container-page">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avatar}
                alt=""
                className="h-14 w-14 rounded-full border border-white/20 object-cover"
              />
              <div>
                <div className="font-display text-lg font-semibold text-white">
                  {profile?.name ?? initialsOf(params.username)}
                </div>
                <div className="text-[13px] text-brand-200/70">@{params.username}</div>
                <div className="mt-1 text-[12px] text-white/35">
                  {totalYears} tahun tersimpan · {span}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link href="/" className="btn btn-ghost !py-2.5 !text-[13px]">
                Jelajahi CilukBa
              </Link>
              <Link href="/signup" className="btn btn-primary shine !py-2.5 !text-[13px]">
                Buat timeline sendiri
              </Link>
            </div>
          </div>

          <p className="mt-10 max-w-xl text-[12.5px] leading-relaxed text-white/30">
            Halaman ini adalah kenangan pribadi yang dibagikan lewat tautan. Semua foto dan cerita di dalamnya milik{" "}
            {profile?.name ?? `@${params.username}`}.
          </p>
        </div>
      </section>
    </main>
  );
}
