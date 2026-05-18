import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()).optional(),
    lang: z.string().default('zh'),
    image: z.string().optional(),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.string().default('zh'),
    date: z.date(),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    url: z.string().optional(),
    github: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const gallery = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string(),
    date: z.date().optional(),
    album: z.string().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
  }),
});

export const collections = { blog, projects, gallery };
