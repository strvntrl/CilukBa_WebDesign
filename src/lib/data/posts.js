import { DEMO_MODE, demoPostsFor } from "../demo";

/**
 * Post access layer (a memory: photo + story + date).
 */
export async function fetchPosts(timelineId) {
  if (DEMO_MODE) return demoPostsFor(timelineId);

  try {
    const { getPosts } = await import("@/actions/post");
    const data = await getPosts(timelineId);
    if (!Array.isArray(data)) return [];
    return [...data].sort((a, b) => new Date(a.event_date) - new Date(b.event_date));
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[cilukba] posts fallback to demo data:", error?.message);
    }
    return [];
  }
}

export async function fetchPostsByYear(year) {
  if (DEMO_MODE) return demoPostsFor(year);
  try {
    const { getTimeline } = await import("@/actions/timeline");
    const timeline = await getTimeline(undefined, year);
    if (!timeline?.id) return [];
    return await fetchPosts(timeline.id);
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[cilukba] posts fallback to demo data:", error?.message);
    }
    return demoPostsFor(year);
  }
}
