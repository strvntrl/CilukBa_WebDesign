import { DEMO_MODE, demoUser } from "../demo";

/**
 * Profile data access with graceful degradation:
 * demo mode -> fixture, Supabase unavailable -> fixture, otherwise the real row.
 */
export async function fetchProfile(username = null) {
  if (DEMO_MODE) return demoUser;

  try {
    const { getUser, getId } = await import("@/actions/profile");
    const user = username ? null : await getUser();
    if (user) return user;

    if (username) {
      const supabase = (await import("@/supabase/client")).default;
      const client = supabase();
      const id = await getId(username);
      const { data } = await client.from("Users").select().eq("id", id);
      return data?.[0] ?? null;
    }
    return null;
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[cilukba] profile fallback to demo data:", error?.message);
    }
    return demoUser;
  }
}

export async function fetchUserDirectory(term) {
  if (DEMO_MODE) {
    return [demoUser].filter((u) => u.username.toLowerCase().includes(term.toLowerCase()));
  }
  try {
    const { searchUser } = await import("@/actions/profile");
    return (await searchUser(term)) ?? [];
  } catch (error) {
    return [];
  }
}
