import { YearReader } from "@/components/reader/YearReader";
import { fetchTimelines, fetchTimeline, neighbours } from "@/lib/data/timelines";
import { fetchPosts } from "@/lib/data/posts";
import { fetchProfile } from "@/lib/data/profile";
import { getSessionUser } from "@/lib/session-user";

export async function generateMetadata({ params }) {
  const [username, year] = params.slug ?? [];
  return {
    title: `${year} · kenangan @${username}`,
    description: `Momen-momen di tahun ${year} dari timeline @${username}.`,
  };
}

export default async function Page({ params }) {
  const [username, year] = params.slug ?? [];

  const [timelines, timeline, profile, session] = await Promise.all([
    fetchTimelines(username),
    fetchTimeline(username, year),
    fetchProfile(username),
    getSessionUser(),
  ]);

  const posts = timeline?.id ? await fetchPosts(timeline.id) : [];
  const { prev, next } = neighbours(timelines, year);
  const owner = Boolean(session && profile && session.id === profile.id);

  return (
    <main>
      <YearReader
        year={year}
        username={username}
        owner={owner}
        posts={posts}
        prev={prev}
        next={next}
        timeline={timeline}
      />
    </main>
  );
}
