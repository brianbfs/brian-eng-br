import { getCollection, type CollectionEntry } from "astro:content";
import { reservedEssaySlugs } from "./writing";

export type BlogPost = CollectionEntry<"blog">;

export function postSlug(post: BlogPost): string {
  return post.id.replace(/\.md$/, "");
}

export function postPath(post: BlogPost): string {
  return `/mentoring/${postSlug(post)}`;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const reserved = new Set(reservedEssaySlugs);
  const posts = await getCollection("blog");
  const usable = posts.filter((post) => {
    const slug = postSlug(post);
    if (reserved.has(slug)) {
      throw new Error(`Blog post slug "${slug}" conflicts with an existing essay URL.`);
    }
    return true;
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
