/**
 * Topics group articles. Posts set `topics:` in frontmatter; evergreen essays set it in src/data/writing.ts.
 * A topic page (/topics/<slug>/) is only built once the topic has MIN_TOPIC_ITEMS live items,
 * so there are no thin pages. Add a slug here, then use it in frontmatter.
 */
export const topicSlugs = [
  "ai-infrastructure",
  "program-leadership",
  "strategy",
  "interviews-careers",
] as const;

export type TopicSlug = (typeof topicSlugs)[number];

export const MIN_TOPIC_ITEMS = 2;

export type Topic = {
  slug: TopicSlug;
  /** Short name used in menus, chips, and breadcrumbs. */
  title: string;
  /** Page <title> (the site name is appended by the layout). */
  metaTitle: string;
  h1: string;
  /** 150-160 characters. */
  description: string;
  intro: string[];
};

export const topics: Record<TopicSlug, Topic> = {
  "ai-infrastructure": {
    slug: "ai-infrastructure",
    title: "AI Infrastructure",
    metaTitle: "AI Infrastructure and Data Center Delivery",
    h1: "AI infrastructure and data center delivery",
    description:
      "Practical writing on AI infrastructure and data center delivery: power, cooling, long-lead equipment, commissioning, and what sets the pace of a build.",
    intro: [
      "AI changes what a data center has to deliver: much more power in less space, liquid cooling, and equipment that can take years to arrive. I write about how that work actually gets done, at an industry level, with public sources for any numbers.",
      "Expect notes on power and the grid, cooling, long-lead equipment, commissioning, risk, and speed to capacity. Opinions are my own and do not represent my employer.",
    ],
  },
  "program-leadership": {
    slug: "program-leadership",
    title: "Program Leadership",
    metaTitle: "Program Leadership on Complex Infrastructure Programs",
    h1: "Program leadership on complex programs",
    description:
      "Notes on leading complex programs: dependencies, decisions, and risk, and how to keep work moving across engineering, construction, and operations teams.",
    intro: [
      "Program leadership is the work that sits across disciplines: seeing dependencies early, keeping decisions honest, and moving without waiting for perfect certainty.",
      "These pieces are about method, not specific projects. Opinions are my own and do not represent my employer.",
    ],
  },
  strategy: {
    slug: "strategy",
    title: "Strategy",
    metaTitle: "Strategic Thinking as a Working Habit",
    h1: "Strategic thinking as a working habit",
    description:
      "Essays on strategic thinking as a working habit: how to weigh options, handle uncertainty, and make decisions that other people can act on and review later.",
    intro: [
      "Strategy is less a personality trait than a regular practice: name the options, look at second-order effects, decide, and review.",
      "These notes come from complex program work and from books worth rereading.",
    ],
  },
  "interviews-careers": {
    slug: "interviews-careers",
    title: "Interviews and Careers",
    metaTitle: "Behavioral Interviews and Infrastructure Careers",
    h1: "Interviews and careers",
    description:
      "Practical notes on behavioral interviews and building a career in infrastructure and program management, from someone who has interviewed many candidates.",
    intro: [
      "Most interviews are lost to answers that are hard to use: repeated stories, vague “we,” and results nobody can see.",
      "These pieces are my own observations from the interviewer’s side of the table. They are not official hiring guidance from my employer.",
    ],
  },
};
