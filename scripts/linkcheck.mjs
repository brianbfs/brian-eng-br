#!/usr/bin/env node
/**
 * Checks internal links in the built preview/ directory.
 * Usage: node scripts/linkcheck.mjs [preview-dir]
 *
 * The site uses trailingSlash: "always", so page URLs end in "/" and relative
 * links resolve from that directory. Also checks that every canonical URL and
 * every sitemap <loc> for a page ends in "/" (files such as /rss.xml excepted).
 */
import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || "preview");
if (!existsSync(root)) {
  console.error("No preview directory at", root);
  process.exit(1);
}

async function walk(dir, acc = []) {
  for (const name of await readdir(dir)) {
    const full = path.join(dir, name);
    const s = await stat(full);
    if (s.isDirectory()) await walk(full, acc);
    else if (name.endsWith(".html")) acc.push(full);
  }
  return acc;
}

const files = await walk(root);
const hrefRe = /(?:href|src)="([^"]+)"/g;
let errors = 0;
const checked = new Set();

function pageUrlPath(fromFile) {
  const rel = path.relative(root, fromFile).split(path.sep).join("/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"index.html".length)}`;
  if (rel.endsWith(".html")) return `/${rel.slice(0, -".html".length)}`;
  return `/${rel}`;
}

function resolveLocal(fromFile, href) {
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("data:") ||
    href.startsWith("#")
  ) {
    return null;
  }
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return null;
  let pathname;
  if (clean.startsWith("/")) {
    pathname = clean;
  } else {
    pathname = new URL(clean, `https://example.com${pageUrlPath(fromFile)}`).pathname;
  }
  return path.join(root, pathname.replace(/^\//, ""));
}

function existsAsPage(target) {
  if (existsSync(target) && !target.endsWith("/")) return true;
  if (existsSync(target + ".html")) return true;
  if (existsSync(path.join(target, "index.html"))) return true;
  if (existsSync(target.replace(/\/$/, "") + "/index.html")) return true;
  return false;
}

for (const file of files) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(hrefRe)) {
    const href = match[1];
    const target = resolveLocal(file, href);
    if (!target) continue;
    const key = `${file} -> ${href}`;
    if (checked.has(key)) continue;
    checked.add(key);
    if (!existsAsPage(target)) {
      console.error("BROKEN", path.relative(root, file), "->", href);
      errors += 1;
    }
  }
}

const isFile = (u) => /\.[A-Za-z0-9]+$/.test(new URL(u).pathname.split("/").pop() || "");
for (const file of files) {
  const html = await readFile(file, "utf8");
  const m = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (m && !isFile(m[1]) && !m[1].endsWith("/")) {
    console.error("CANONICAL without trailing slash", path.relative(root, file), "->", m[1]);
    errors += 1;
  }
}
const sitemapFile = path.join(root, "sitemap.xml");
if (existsSync(sitemapFile)) {
  const xml = await readFile(sitemapFile, "utf8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (!isFile(m[1]) && !m[1].endsWith("/")) {
      console.error("SITEMAP loc without trailing slash ->", m[1]);
      errors += 1;
    }
  }
}

if (errors) {
  console.error(`Failed: ${errors} broken internal link(s).`);
  process.exit(1);
}
console.log(`OK: ${files.length} HTML files, no broken internal links.`);
