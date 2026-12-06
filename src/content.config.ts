import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { topicSlugs } from "./data/topics";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    topics: z.array(z.enum(topicSlugs)).default([]),
  }),
});

export const collections = { blog };
