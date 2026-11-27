/**
 * Resolve a stored image reference into a renderable URL.
 * Values may be a full URL (external/CDN), a path inside /public,
 * or a storage object name inside the `cilukba` Supabase bucket.
 */
export function mediaUrl(path) {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/")) return path;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return null;
  return `${base}/storage/v1/object/public/cilukba/${path}`;
}

/** Stable placeholder so the grid never collapses while an image loads. */
export const PLACEHOLDER_IMAGE = "/demo/memory-3.jpg";
