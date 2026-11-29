import type { APIRoute } from "astro";
import { CANONICAL_ORIGIN, canonicalUrl } from "../data/site";
import { getBlogPosts, postPath } from "../data/blog";

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = await getBlogPosts();
  const items = posts
    .map((post) => {
      const link = canonicalUrl(postPath(post));
      const pubDate = post.data.date.toUTCString();
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
    </item>`;
    })
    .join("\n");

  const self = `${CANONICAL_ORIGIN}/rss.xml`;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Writing · Brian Silva, PMP</title>
    <link>${escapeXml(canonicalUrl("/mentoring"))}</link>
    <description>Essays and notes by Brian Silva, PMP, on behavioral interviews, strategic thinking, cloud basics, and infrastructure program leadership.</description>
    <language>en-US</language>
    <atom:link href="${escapeXml(self)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
