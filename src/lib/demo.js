/**
 * Demo dataset.
 *
 * Dipakai untuk dua hal:
 * 1. `NEXT_PUBLIC_DEMO_MODE=1` -> seluruh halaman langsung memakai data contoh
 *    (berguna untuk presentasi / screenshot / review desain tanpa database).
 * 2. Fallback otomatis: kalau Supabase tidak bisa dihubungi (project paused,
 *    offline, env belum diisi), layer data mengembalikan data contoh ini supaya
 *    UI tidak tampil kosong.
 *
 * Hapus file ini + semua referensinya kalau tidak diperlukan lagi.
 */

export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

export const demoUser = {
  id: "demo-user",
  username: "rinjani",
  name: "Rinjani Ayu",
  email: "rinjani@cilukba.demo",
  bio: "Collecting sunsets, small ceremonies, and the people who made them loud.",
  picture: null,
};

const img = (n) => `/demo/memory-${n}.jpg`;

export const demoTimelines = [
  {
    id: "tl-2015",
    user_id: "demo-user",
    year: "2015",
    image_1: img(1),
    image_2: img(5),
    image_3: img(3),
    caption: "Where it all started",
  },
  {
    id: "tl-2017",
    user_id: "demo-user",
    year: "2017",
    image_1: img(2),
    image_2: img(4),
    image_3: img(1),
    caption: "Salt in everything",
  },
  {
    id: "tl-2018",
    user_id: "demo-user",
    year: "2018",
    image_1: img(3),
    image_2: img(6),
    image_3: img(2),
    caption: "Caps in the air",
  },
  {
    id: "tl-2020",
    user_id: "demo-user",
    year: "2020",
    image_1: img(6),
    image_2: img(1),
    image_3: img(5),
    caption: "Slow days, long tables",
  },
  {
    id: "tl-2022",
    user_id: "demo-user",
    year: "2022",
    image_1: img(4),
    image_2: img(2),
    image_3: img(6),
    caption: "Loudest night of the year",
  },
  {
    id: "tl-2024",
    user_id: "demo-user",
    year: "2024",
    image_1: img(5),
    image_2: img(3),
    image_3: img(4),
    caption: "Rain, neon, and 2 a.m.",
  },
];

export const demoPosts = [
  {
    id: "p-2015-a",
    timeline_id: "tl-2015",
    url: "demo-2015-a",
    image: img(1),
    event_date: "2015-03-14",
    description:
      "A cake that was too small for eleven people, twenty-two candles because someone insisted we double them, and a kitchen that smelled like vanilla for a week. We were nineteen and absolutely certain this was the beginning of everything.",
  },
  {
    id: "p-2015-b",
    timeline_id: "tl-2015",
    url: "demo-2015-b",
    image: img(5),
    event_date: "2015-11-02",
    description:
      "We missed the last bus and walked four kilometres under a drizzle, sharing one umbrella that only really covered the camera bag. Somewhere on that street I decided this city could keep me.",
  },
  {
    id: "p-2017-a",
    timeline_id: "tl-2017",
    url: "demo-2017-a",
    image: img(2),
    event_date: "2017-06-21",
    description:
      "Three days with no reception on a beach that was mostly ours. We ate grilled fish with sand still on our hands and watched the sky do its purple thing at 6:14 p.m. exactly.",
  },
  {
    id: "p-2017-b",
    timeline_id: "tl-2017",
    url: "demo-2017-b",
    image: img(4),
    event_date: "2017-12-31",
    description:
      "Front row of a show we almost couldn't afford. My ears rang until Tuesday. Worth it.",
  },
  {
    id: "p-2018-a",
    timeline_id: "tl-2018",
    url: "demo-2018-a",
    image: img(3),
    event_date: "2018-09-08",
    description:
      "Four years of deadlines, cheap coffee, and one shared charger between the seven of us — and then, for exactly one second, everyone looked up at the sky at the same time.",
  },
  {
    id: "p-2020-a",
    timeline_id: "tl-2020",
    url: "demo-2020-a",
    image: img(6),
    event_date: "2020-08-17",
    description:
      "Nothing happened this year, and yet everything did. We learned to celebrate with the people who were already in the room — and honestly, that table was never empty.",
  },
  {
    id: "p-2022-a",
    timeline_id: "tl-2022",
    url: "demo-2022-a",
    image: img(4),
    event_date: "2022-02-19",
    description:
      "The night the haze finally cleared and everyone remembered how to scream the lyrics together. My voice was gone for two days. I still have the recording.",
  },
  {
    id: "p-2024-a",
    timeline_id: "tl-2024",
    url: "demo-2024-a",
    image: img(5),
    event_date: "2024-01-27",
    description:
      "We walked home through neon puddles at 2 a.m., arguing about whether this counted as a good year yet. It did. It does.",
  },
];

export function demoPostsFor(yearOrId) {
  const timeline =
    demoTimelines.find((t) => String(t.year) === String(yearOrId)) ??
    demoTimelines.find((t) => String(t.id) === String(yearOrId));
  if (!timeline) return [];
  return demoPosts.filter((p) => p.timeline_id === timeline.id);
}

export function demoTimelineByYear(year) {
  return demoTimelines.find((t) => String(t.year) === String(year)) ?? null;
}
