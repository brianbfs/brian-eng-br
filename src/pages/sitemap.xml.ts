import type { APIRoute } from "astro";
import { getBlogPosts, postPath } from "../data/blog";
import { canonicalUrl } from "../data/site";

export const prerender = true;

const staticPaths = [
  "/",
  "/about",
  "/bio",
  "/mentoring",
  "/mentoring/amazon-interview",
  "/mentoring/thinking-strategically",
  "/mentoring/cloud-computing",
  "/books",
  "/contact",
];

export const GET: APIRoute = async () => {
  const posts = await getBlogPosts();
  const paths = [...staticPaths, ...posts.map((post) => postPath(post))];
  const urls = paths
    .map(
      (path) =>
        `  <url>\n    <loc>${escapeXml(canonicalUrl(path))}</loc>\n  </url>`,
    )
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
