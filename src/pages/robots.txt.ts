import type { APIRoute } from "astro";
import { CANONICAL_ORIGIN } from "../data/site";

export const prerender = true;

export const GET: APIRoute = () => {
  const staging = String(import.meta.env.SITE_NOINDEX || "").toLowerCase() === "true";
  const body = staging
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\nSitemap: ${CANONICAL_ORIGIN}/sitemap.xml\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
