#!/usr/bin/env node
/**
 * Checks internal links in the built preview/ directory.
 * Usage: node scripts/linkcheck.mjs [preview-dir]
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
  let target;
  if (clean.startsWith("/")) {
    target = path.join(root, clean.replace(/^\//, ""));
  } else {
    target = path.resolve(path.dirname(fromFile), clean);
  }
  return target;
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

if (errors) {
  console.error(`Failed: ${errors} broken internal link(s).`);
  process.exit(1);
}
console.log(`OK: ${files.length} HTML files, no broken internal links.`);
