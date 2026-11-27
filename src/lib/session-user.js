import { cookies } from "next/headers";

/**
 * Lightweight, never-throwing session probe used by server components for
 * navigational affordances ("Buka dashboard" vs "Mulai"). Any failure simply
 * means "not signed in" as far as the UI is concerned.
 */
export async function getSessionUser() {
  try {
    const cookie = cookies().get("session")?.value;
    if (!cookie) return null;
    const { decrypt } = await import("./session");
    const payload = await decrypt(cookie);
    if (!payload?.userId) return null;
    return { id: payload.userId };
  } catch {
    return null;
  }
}
