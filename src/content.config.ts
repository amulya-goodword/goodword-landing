import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A guide is one Markdown file in src/content/guides. The file name becomes the address.
// Every field below is required, so a guide with a missing date or answer fails the build instead of going live broken.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    /** The answer to the guide's question, shown first on the page. */
    answer: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    author: z.string(),
    /** Who the guide is written for. It decides the header and the closing ask. */
    audience: z.enum(['companies', 'job-seekers']).default('job-seekers'),
    /** The group it is listed in on the Guides page. */
    topic: z.enum(['hiring', 'job', 'references', 'letters']),
    /** Place in its group on the Guides page and on the company home page, lowest first. */
    order: z.number(),
    /** File names of other guides to link at the end. */
    related: z.array(z.string()).default([]),
  }),
});

// A use case is one kind of hiring, written for companies. One Markdown file each in src/content/use-cases.
const useCases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/use-cases' }),
  schema: z.object({
    /** The short name, for example "Campus hiring" */
    name: z.string(),
    /** The one line beside the name on the home page */
    line: z.string().max(70),
    title: z.string(),
    description: z.string().max(170),
    answer: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    author: z.string(),
    order: z.number(),
    /** File names of other use cases or guides to link at the end. */
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { guides, 'use-cases': useCases };
