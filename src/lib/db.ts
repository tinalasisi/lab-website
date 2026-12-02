// Reads the records in src/content and answers the questions pages ask of them.
import { getCollection, type CollectionEntry } from "astro:content";

export type Person = CollectionEntry<"people">;
export type Paper = CollectionEntry<"papers">;
export type Poster = CollectionEntry<"posters">;
export type Topic = CollectionEntry<"topics">;
export type Project = CollectionEntry<"projects">;

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function loadAll() {
  // The news folder starts empty; only ask for it once it has records.
  const hasNews = Object.keys(import.meta.glob("../content/news/*.yaml")).length > 0;
  const [people, papers, posters, topics, projects, news] = await Promise.all([
    getCollection("people"),
    getCollection("papers"),
    getCollection("posters"),
    getCollection("topics"),
    getCollection("projects"),
    hasNews ? getCollection("news") : Promise.resolve([] as CollectionEntry<"news">[]),
  ]);
  people.sort(byOrder);
  papers.sort((a, b) => b.data.year - a.data.year || byOrder(a, b));
  posters.sort((a, b) => b.data.year - a.data.year || byOrder(a, b));
  topics.sort(byOrder);
  projects.sort(byOrder);
  news.sort((a, b) => b.data.date.localeCompare(a.data.date));
  return { people, papers, posters, topics, projects, news };
}

// Lab members are everyone except outside collaborators.
export const isMember = (p: Person) => p.data.group !== "collaborator";
export const isCurrent = (p: Person) => p.data.status === "current";
export const isActive = (p: Project) => p.data.status === "active";

// A preprint is posted but not yet published in a journal.
export const isPreprint = (p: Paper) => p.data.kind === "preprint";

export const papersBy = (person: Person, papers: Paper[]) =>
  person.data.cite_as ? papers.filter((p) => p.data.authors.includes(person.data.cite_as!)) : [];

// A person's topics: the ones on their record plus the ones on their papers.
// The PI is on nearly every paper, so only her own record counts for her.
export function topicsOf(person: Person, papers: Paper[]): string[] {
  const own = person.data.topics;
  if (person.data.group === "pi") return own;
  const fromPapers = papersBy(person, papers).flatMap((p) => p.data.topics);
  return [...new Set([...own, ...fromPapers])];
}

// Author names ("Pryor, Y.") that belong to lab members (current or former) and collaborators,
// so author lists can set them in bold.
export const labAuthors = (people: Person[]) =>
  new Set(people.filter((p) => p.data.cite_as).map((p) => p.data.cite_as!));

// Everything the Research page shows under one topic.
export function underTopic(topicId: string, all: { people: Person[]; papers: Paper[]; posters: Poster[]; projects: Project[] }) {
  const tagged = all.people.filter((p) => isMember(p) && p.data.group !== "pi" && topicsOf(p, all.papers).includes(topicId));
  return {
    papers: all.papers.filter((p) => p.data.topics.includes(topicId)),
    posters: all.posters.filter((p) => p.data.topics.includes(topicId)),
    // A project is listed once, under its first topic.
    projects: all.projects.filter((p) => isActive(p) && p.data.topics[0] === topicId),
    current: tagged.filter(isCurrent),
    alumni: tagged.filter((p) => !isCurrent(p)),
  };
}

// What the home page surfaces: featured papers, or the three most recent if none are marked.
export function homePapers(papers: Paper[]) {
  const featured = papers.filter((p) => p.data.featured);
  return (featured.length ? featured : papers.filter((p) => !isPreprint(p))).slice(0, 3);
}

// One line per grant: "Leakey Foundation, 2026–2028". Empty for a project without a grant.
export const support = (p: Project): string[] =>
  p.data.grants.map((g) => `${g.funder}, ${g.start}–${g.end}`);

// Where on the Research page a project sits.
export const projectHref = (p: Project) => `/research/#project-${p.id}`;
