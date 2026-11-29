import { getCollection, type CollectionEntry } from "astro:content";
import { noindex } from "./site";
import { reservedEssaySlugs } from "./writing";

export type BlogPost = CollectionEntry<"blog">;

export function postSlug(post: BlogPost): string {
  return post.id.replace(/\.md$/, "");
}

export function postPath(post: BlogPost): string {
  return `/mentoring/${postSlug(post)}`;
}

/**
 * Future-dated posts are visible on staging so Brian can preview them, and
 * hidden from production until their calendar date (America/New_York).
 *
 * SHOW_FUTURE_POSTS=true|false overrides the default, which is true when
 * SITE_NOINDEX=true and false otherwise.
 */
export function showFuturePosts(): boolean {
  const raw = envFlag("SHOW_FUTURE_POSTS").toLowerCase();
  if (raw === "true") return true;
  if (raw === "false") return false;
  return noindex();
}

function envFlag(name: string): string {
  try {
    const fromImport = (import.meta.env as Record<string, unknown>)[name];
    if (fromImport !== undefined && fromImport !== "") return String(fromImport);
  } catch {
    /* ignore */
  }
  try {
    return String((process.env[name] as string | undefined) ?? "");
  } catch {
    return "";
  }
}

/** Calendar date in America/New_York as YYYY-MM-DD. */
export function todayStamp(now = new Date(), timeZone = "America/New_York"): string {
  return now.toLocaleDateString("en-CA", { timeZone });
}

export function isPostLive(date: Date, now = new Date()): boolean {
  if (showFuturePosts()) return true;
  return toIsoDate(date) <= todayStamp(now);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const reserved = new Set(reservedEssaySlugs);
  const posts = await getCollection("blog");
  const usable = posts.filter((post) => {
    const slug = postSlug(post);
    if (reserved.has(slug)) {
      throw new Error(`Blog post slug "${slug}" conflicts with an existing essay URL.`);
    }
    return isPostLive(post.data.date);
  });
  return usable.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Format a date-only frontmatter value without timezone shift. */
export function formatPostDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
