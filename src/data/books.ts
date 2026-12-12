/**
 * Book list from the approved books draft. Affiliate short links are unchanged
 * from https://www.brian.eng.br/books (audited 29 Nov 2026).
 *
 * The heading "How to read any body" is kept exactly as on the original site
 * (Brian confirmed this wording; do not change it to "How to Read Anyone").
 */
export type Book = {
  title: string;
  blurb: string;
  href: string;
  related?: { href: string; label: string };
};

export const books: Book[] = [
  {
    title: "Skin in the Game",
    blurb: "Risk, accountability, and decision-making in complex systems.",
    href: "https://amzn.to/3VWTzzR",
  },
  {
    title: "The Black Swan",
    blurb: "Rare, unpredictable events, and why they matter more than we pretend.",
    href: "https://amzn.to/3W89pc5",
  },
  {
    title: "Antifragile",
    blurb: "How some systems get stronger under stress.",
    href: "https://amzn.to/3YbwY5t",
  },
  {
    title: "The Bed of Procrustes",
    blurb: "Aphorisms on chance, ethics, and the cost of forcing reality to fit.",
    href: "https://www.amazon.com/dp/0812982401?tag=brianbfs-20",
  },
  {
    title: "Principles",
    blurb: "A systematic, often blunt, approach to work and decisions.",
    href: "https://amzn.to/3VVMvTR",
  },
  {
    title: "Essentialism",
    blurb: "Doing less, but better, by choosing only what truly matters.",
    href: "https://www.amazon.com/dp/0804137382?tag=brianbfs-20",
  },
  {
    title: "Scrum",
    blurb: "Short cycles, clear priorities, and faster delivery through iteration.",
    href: "https://www.amazon.com/dp/038534645X?tag=brianbfs-20",
  },
  {
    title: "Data Center Handbook",
    blurb: "Planning, design, construction, and operations of modern data centers.",
    href: "https://www.amazon.com/dp/1119597501?tag=brianbfs-20",
  },
  {
    title: "Decisive",
    blurb: "Practical ways to make better decisions and avoid the usual traps.",
    href: "https://amzn.to/4eLEaLr",
  },
  {
    title: "How to read any body",
    blurb: "Nonverbal communication.",
    href: "https://amzn.to/3VWUFvt",
  },
  {
    title: "How to Talk to Anybody",
    blurb: "Everyday conversation skills.",
    href: "https://amzn.to/3XUbDNI",
  },
  {
    title: "Crucial Conversations",
    blurb: "How to speak honestly and stay respectful when stakes are high.",
    href: "https://www.amazon.com/dp/1260474186?tag=brianbfs-20",
  },
  {
    title: "On Writing Well",
    blurb: "Clear, concise nonfiction writing, stripped of clutter.",
    href: "https://www.amazon.com/dp/0060891548?tag=brianbfs-20",
  },
  {
    title: "The 7 Habits of Highly Effective People",
    blurb: "A durable set of personal-effectiveness principles.",
    href: "https://amzn.to/4cNLc05",
  },
  {
    title: "Meditations",
    blurb: "Stoic notes on judgment, restraint, and self-review.",
    href: "https://amzn.to/4bsEawQ",
  },
  {
    title: "The Psychology of Money",
    blurb: "Behavior, not formulas, around money and risk.",
    href: "https://amzn.to/3WcrNk8",
  },
  {
    title: "Start with Why",
    blurb: "Purpose as a way to lead, not a slogan.",
    href: "https://amzn.to/3zuxiBZ",
  },
  {
    title: "The Meaning Revolution",
    blurb: "Leadership built on purpose, trust, and conscious communication.",
    href: "https://www.amazon.com/dp/1524760730?tag=brianbfs-20",
  },
  {
    title: "Thinking Strategically",
    blurb: "Harvard Business Review on strategy and interactive decisions.",
    href: "https://amzn.to/3zyfupz",
    related: { href: "/mentoring/thinking-strategically", label: "I wrote about this one here." },
  },
];
