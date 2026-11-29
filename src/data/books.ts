/**
 * Book list copied from https://www.brian.eng.br/books (audited 29 Nov 2026).
 * Affiliate short links are kept verbatim.
 *
 * Title change: "The 7 habits of HEP" is shown as "The 7 Habits of Highly Effective People"
 * after confirming the linked Amazon product
 * (amzn.to/4cNLc05 → amazon.com/Habits-Highly-Effective-People-Powerful-ebook).
 * Other titles are left as they appear on the live site.
 */
export type Book = {
  title: string;
  blurb: string;
  href: string;
  titleNote?: string;
};

export const books: Book[] = [
  {
    title: "Skin in the Game",
    blurb: "A must-read on risk, accountability, and decision-making in complex systems.",
    href: "https://amzn.to/3VWTzzR",
  },
  {
    title: "Black Swan",
    blurb: "Essential insight into rare, unpredictable events shaping our world.",
    href: "https://amzn.to/3W89pc5",
  },
  {
    title: "AntiFragile",
    blurb: "Learn to thrive and grow stronger from disorder and challenges.",
    href: "https://amzn.to/3YbwY5t",
  },
  {
    title: "Principles",
    blurb: "Insights on achieving success through radical transparency and systematic principles.",
    href: "https://amzn.to/3VVMvTR",
  },
  {
    title: "Decisive",
    blurb: "Strategies for making better decisions by overcoming common cognitive biases.",
    href: "https://amzn.to/4eLEaLr",
  },
  {
    title: "How to read any body",
    blurb: "Unlock the secrets of nonverbal communication for better understanding in interactions.",
    href: "https://amzn.to/3VWUFvt",
  },
  {
    title: "How to talk to anybody",
    blurb: "Master effective communication skills for connecting with anyone effortlessly.",
    href: "https://amzn.to/3XUbDNI",
  },
  {
    title: "The 7 Habits of Highly Effective People",
    blurb: "Timeless principles for personal and professional effectiveness and growth.",
    href: "https://amzn.to/4cNLc05",
    titleNote: "Shown on the live site as “The 7 habits of HEP”.",
  },
  {
    title: "Meditations",
    blurb: "Timeless wisdom on stoicism, resilience, and self-reflection for modern readers.",
    href: "https://amzn.to/4bsEawQ",
  },
  {
    title: "The Psychology of Money",
    blurb: "Insightful perspectives on money management and financial decision-making strategies",
    href: "https://amzn.to/3WcrNk8",
  },
  {
    title: "Start with Why",
    blurb: "Discover the power of purpose-driven leadership and meaningful organizational success.",
    href: "https://amzn.to/3zuxiBZ",
  },
  {
    title: "Thinking Strategically",
    blurb: "Essential strategies for strategic thinking and decision-making from Harvard Business Review.",
    href: "https://amzn.to/3zyfupz",
  },
];
