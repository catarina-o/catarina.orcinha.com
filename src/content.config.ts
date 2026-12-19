import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const stage = z.enum(['seedling', 'budding', 'evergreen']);

const essays = defineCollection({
  loader: glob({ base: './src/content/essays', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    stage,
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    stage: stage.default('seedling'),
    draft: z.boolean().default(false),
  }),
});

const photographs = defineCollection({
  loader: glob({ base: './src/content/photographs', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      place: z.string(),
      date: z.coerce.date(),
      // Background tint shown until a cover photo is added.
      tint: z.string().default('#E3DCC6'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      photos: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number(),
    stage,
    url: z.url().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { essays, notes, photographs, projects };
