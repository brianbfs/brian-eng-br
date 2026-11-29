/** Facts on this object are taken from the live site at www.brian.eng.br (audited 29 Nov 2026), with later copy updates from approved drafts. */

export const CANONICAL_ORIGIN = "https://www.brian.eng.br";

export const site = {
  name: "Brian Silva, PMP",
  shortName: "Brian Silva",
  jobTitle: "Senior Infrastructure Technical Program Manager",
  employer: "Amazon Web Services",
  tenure: "2015–present",
  linkedin: "https://www.linkedin.com/in/brianbfs",
  disclaimer: "Opinions are my own and do not represent my employer.",
  // Tagline option A, unchanged from the staging headline Brian kept.
  headline:
    "Infrastructure program leader for large-scale data center delivery.",
  associatesDisclosure:
    "Disclosure: If you buy through the links below, I may earn an Amazon Associates fee, typically 4% to 8% of the purchase price. You are welcome to buy the book another way.",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/mentoring", label: "Writing" },
  { href: "/books", label: "Books" },
  { href: "/contact", label: "Contact" },
] as const;

/** Prefix an internal path with the build base (staging may be /<repo>/). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  if (!path || path === "/") {
    return base.endsWith("/") ? base : `${base}/`;
  }
  const b = base.endsWith("/") ? base.slice(0, -1) : base;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${b}${p}`;
}

/** Production canonical URL, always on the custom domain, ignoring staging base. */
export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${CANONICAL_ORIGIN}/`;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${CANONICAL_ORIGIN}${p}`;
}

export function noindex(): boolean {
  const v = (import.meta.env.SITE_NOINDEX ?? processEnvNoindex()) ?? "";
  return String(v).toLowerCase() === "true";
}

function processEnvNoindex(): string {
  try {
    return (process.env.SITE_NOINDEX as string | undefined) ?? "";
  } catch {
    return "";
  }
}

export function ogImageUrl(): string {
  // OG image is always referenced on the production host in tags.
  // The file is also emitted to the staging preview at /og-default.png (plus base).
  return `${CANONICAL_ORIGIN}/og-default.png`;
}
