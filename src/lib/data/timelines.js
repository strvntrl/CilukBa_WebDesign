import { DEMO_MODE, demoTimelines, demoTimelineByYear } from "../demo";

const byYear = (a, b) => parseInt(a.year, 10) - parseInt(b.year, 10);

/**
 * Timeline (a single year in someone's memory book) access layer.
 * Falls back to demo fixtures so every screen keeps its shape while the
 * database is unreachable.
 */
export async function fetchTimelines(username = null) {
  if (DEMO_MODE) return demoTimelines;

  try {
    const { getTimelines } = await import("@/actions/timeline");
    const data = await getTimelines(username ?? undefined);
    if (Array.isArray(data)) return [...data].sort(byYear);
    return [];
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[cilukba] timelines fallback to demo data:", error?.message);
    }
    return demoTimelines;
  }
}

export async function fetchTimeline(username, year) {
  if (DEMO_MODE) return demoTimelineByYear(year);

  try {
    const { getTimeline } = await import("@/actions/timeline");
    const data = await getTimeline(username ?? undefined, year);
    return data ?? null;
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[cilukba] timeline fallback to demo data:", error?.message);
    }
    return demoTimelineByYear(year);
  }
}

/** Previous / next year helpers used by the reader navigation. */
export function neighbours(timelines, year) {
  const index = timelines.findIndex((t) => String(t.year) === String(year));
  if (index < 0) return { prev: null, next: null, index: -1 };
  return {
    index,
    prev: timelines[index - 1] ?? null,
    next: timelines[index + 1] ?? null,
  };
}
