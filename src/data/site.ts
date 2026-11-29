/** Facts on this object are taken from the live site at www.brian.eng.br (audited 29 Nov 2026). */

export const CANONICAL_ORIGIN = "https://www.brian.eng.br";

export const site = {
  name: "Brian Silva, PMP",
  shortName: "Brian Silva",
  jobTitle: "Senior Infrastructure Technical Program Manager",
  employer: "Amazon Web Services",
  tenure: "2015-present",
  linkedin: "https://www.linkedin.com/in/brianbfs",
  disclaimer:
    "Opinions expressed are solely my own and do not express the views or opinions of my employer.",
  // Hero headline is a tight restatement of the existing About Me paragraph
  // on the live site (data-center build projects, program management).
  headline:
    "Infrastructure program leader for large-scale data center delivery.",
  associatesDisclosure:
    "Transparency Note: Purchasing these books through the provided links earns me an Amazon Associates fee, typically 4% to 8% of the purchase price. If this arrangement concerns you, feel free to acquire them through alternative means.",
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

export const aboutParagraphs: string[] = [
  "With over a decade of experience in technical infrastructure program management, I specialize in steering data center build projects from conceptual design feasibility to implementation, testing, and deployment. Throughout my professional journey, I have honed my ability to lead highly technical, cross-functional teams, manage capital budgets, design innovative solutions, and expedite project delivery on a global scale.",
  "I thrive in fast-paced environments, embracing the challenges that come with deploying complex and cutting-edge projects. My leadership style focuses on fostering collaboration, empowering team members, and driving excellence. As a detail-oriented communicator, I navigate ambiguity and competing priorities with ease, leveraging my analytical acumen and technical expertise.",
  "My deep understanding of mechanical and electrical engineering concepts, coupled with core project management disciplines, enables me to drive successful outcomes. Proficiency in MS Office, MS Project, and MS SharePoint, along with my skills in Tableau, KanBan, Playbook, and SQL, enhances my competence and effectiveness in managing complex projects. I am committed to continuous learning and improvement, staying ahead of industry trends and best practices.",
  "Additionally, I have extensive experience in talent acquisition and team building. I have reviewed over a thousand resumes, interviewed more than 200 candidates, and hired 100 people, ensuring that we bring the best talent onboard to meet our goals.",
];
