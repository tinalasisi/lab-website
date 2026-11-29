// The site's five databases. One small YAML file per record.
// Pages never hard-code people, papers, topics or grants: they read these.
import { defineCollection, z } from "astro:content";

const people = defineCollection({
  type: "data",
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(["pi", "postdoc", "staff", "grad", "undergrad", "collaborator"]),
    // "current" puts a lab member on the home page; "alumni" moves them to the alumni list.
    status: z.enum(["current", "alumni"]),
    order: z.number().default(999),
    photo: z.string().optional(),
    // An outside page to link to, for collaborators who have no page on this site.
    url: z.string().optional(),
    // How the person appears in author lists, e.g. "Pryor, Y." Links their papers to them.
    cite_as: z.string().optional(),
    topics: z.array(z.string()).default([]),
    // Alumni only: e.g. "defended 2026".
    detail: z.string().optional(),
    bio: z.string().optional(),
  }),
});

const papers = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    year: z.number(),
    order: z.number().default(999),
    venue: z.string(),
    details: z.string().optional(),
    url: z.string(),
    kind: z.enum(["article", "commentary", "chapter", "statement"]).default("article"),
    topics: z.array(z.string()).default([]),
    // Featured papers are the ones surfaced on the home page.
    featured: z.boolean().default(false),
  }),
});

const topics = defineCollection({
  type: "data",
  schema: z.object({
    name: z.string(),
    theme: z.enum(["tools", "evolution", "health", "society"]),
    order: z.number().default(999),
    summary: z.string(),
  }),
});

// Awarded grants only. There is deliberately no amount field, and pending or
// in-preparation grants never get a record.
const grants = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    funder: z.string(),
    start: z.number(),
    end: z.number(),
    order: z.number().default(999),
    role: z.string(),
    status: z.enum(["active", "ended"]),
    topics: z.array(z.string()).default([]),
    people: z.array(z.string()).default([]),
    summary: z.string().optional(),
  }),
});

const news = defineCollection({
  type: "data",
  schema: z.object({
    date: z.string(),
    text: z.string(),
    link: z.string().optional(),
    topics: z.array(z.string()).default([]),
  }),
});

export const collections = { people, papers, topics, grants, news };
