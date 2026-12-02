// The site's five databases. One small YAML file per record.
// Pages never hard-code people, papers, topics or projects: they read these.
import { defineCollection, z } from "astro:content";

const people = defineCollection({
  type: "data",
  schema: z.object({
    name: z.string(),
    // Earned degrees shown after the name, e.g. "PhD" or "MD, PhD". Leave out for a degree in progress.
    degrees: z.string().optional(),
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
    // "preprint" is a manuscript posted on a preprint server and not yet published in a journal. Preprints get
    // their own list on the Publications page; when the paper comes out, change the record to the journal version.
    kind: z.enum(["article", "commentary", "chapter", "statement", "preprint"]).default("article"),
    topics: z.array(z.string()).default([]),
    // Featured papers are the ones surfaced on the home page.
    featured: z.boolean().default(false),
  }),
});

// Conference posters. Same shape as a paper, with the meeting in place of the journal and no link.
const posters = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    year: z.number(),
    order: z.number().default(999),
    event: z.string(),
    place: z.string().optional(),
    topics: z.array(z.string()).default([]),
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

// Current and past projects: specific efforts with a team and usually a funder.
// A project names what is being done in plain words. The grant is a detail on it:
// awarded grants only, no amount field on purpose, and nothing pending or in preparation.
const projects = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    order: z.number().default(999),
    status: z.enum(["active", "completed"]),
    summary: z.string(),
    topics: z.array(z.string()).default([]),
    people: z.array(z.string()).default([]),
    // One project can be supported by several grants. `title` is the grant's official title.
    grants: z
      .array(
        z.object({
          funder: z.string(),
          title: z.string().optional(),
          start: z.number(),
          end: z.number(),
          role: z.string().optional(),
        })
      )
      .default([]),
    url: z.string().optional(),
    url_label: z.string().optional(),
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

export const collections = { people, papers, posters, topics, projects, news };
