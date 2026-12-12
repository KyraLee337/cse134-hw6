import { defineCollection, z } from "astro:content";
import { file } from "astro/loaders";

const projects = defineCollection({
    loader: file('src/data/projects.json'),
    schema: z.object({
        order: z.number(),
        title: z.string(),
        tech: z.string(),
        repo: z.string(),
        summary: z.string(),
        details: z.string(),
    }),
});

export const collections = { projects };