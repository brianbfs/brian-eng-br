/** Evergreen essays listed on home and the writing index. New dated posts live in the blog collection. */

import type { TopicSlug } from "./topics";

export const mentoringIntro =
  "Notes from the work: how to interview without repeating yourself, how to think strategically when the path is unclear, and the basic ideas behind cloud and data center delivery.";

export const mentoringPersonalNote =
  "This is personal writing. It is not official guidance from my employer.";

export type Essay = {
  href: string;
  title: string;
  blurb: string;
  topics: TopicSlug[];
};

export const writing: Essay[] = [
  {
    href: "/mentoring/amazon-interview",
    title: "The Amazon Interview: Stand Out with Unique Contributions and Leadership Principles",
    blurb:
      "How to bring distinct examples, clear personal actions, and a tight STAR structure to a behavioral interview.",
    topics: ["interviews-careers"],
  },
  {
    href: "/mentoring/thinking-strategically",
    title: "Thinking Strategically",
    blurb:
      "What I took from Harvard Business Review’s Thinking Strategically, and how I use it as a working habit.",
    topics: ["strategy"],
  },
  {
    href: "/mentoring/cloud-computing",
    title: "Basic Cloud Computing Concepts",
    blurb:
      "A short, plain-language guide to cloud service and deployment models, with a downloadable PDF.",
    topics: ["ai-infrastructure"],
  },
];

/** Essay slugs that must not be overwritten by the blog collection. */
export const reservedEssaySlugs = writing.map((item) => item.href.replace("/mentoring/", ""));
