/**
 * Book list from the approved books draft. Affiliate short links are unchanged
 * from https://www.brian.eng.br/books (audited 29 Nov 2026).
 *
 * "How to read any body" keeps the live heading until Brian confirms the
 * proposed display title "How to Read Anyone" (the Associates link goes to a
 * "Body Language / How to Read" edition). See /workspace/site-revamp/HELD-ITEMS.md.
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
    title: "Principles",
    blurb: "A systematic, often blunt, approach to work and decisions.",
    href: "https://amzn.to/3VVMvTR",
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
    title: "Thinking Strategically",
    blurb: "Harvard Business Review on strategy and interactive decisions.",
    href: "https://amzn.to/3zyfupz",
    related: { href: "/mentoring/thinking-strategically", label: "I wrote about this one here." },
  },
];
