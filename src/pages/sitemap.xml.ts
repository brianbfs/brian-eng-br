import type { APIRoute } from "astro";
import { getBlogPosts, postPath, toIsoDate } from "../data/blog";
import { canonicalUrl } from "../data/site";

export const prerender = true;

const staticPaths = [
  "/",
  "/about",
  "/mentoring",
  "/mentoring/amazon-interview",
  "/mentoring/thinking-strategically",
  "/mentoring/cloud-computing",
  "/books",
  "/contact",
];

export const GET: APIRoute = async () => {
  const posts = await getBlogPosts();
  // Home and the writing index change whenever a post goes live, so their lastmod is the newest post date.
  const newest = posts.length ? toIsoDate(posts[0].data.date) : undefined;
  const staticUrls = staticPaths.map((path) => {
    const lastmod = newest && (path === "/" || path === "/mentoring") ? `\n    <lastmod>${newest}</lastmod>` : "";
    return `  <url>\n    <loc>${escapeXml(canonicalUrl(path))}</loc>${lastmod}\n  </url>`;
  });
  const postUrls = posts.map((post) => {
    const loc = escapeXml(canonicalUrl(postPath(post)));
    const lastmod = toIsoDate(post.data.date);
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  });
  const urls = [...staticUrls, ...postUrls].join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
