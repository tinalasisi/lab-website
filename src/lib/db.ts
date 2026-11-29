// Reads the databases and answers the questions pages ask of them.
import { getCollection, type CollectionEntry } from "astro:content";

export type Person = CollectionEntry<"people">;
export type Paper = CollectionEntry<"papers">;
export type Topic = CollectionEntry<"topics">;
export type Project = CollectionEntry<"projects">;

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function loadAll() {
  // The news database starts empty; only ask for it once it has records.
  const hasNews = Object.keys(import.meta.glob("../content/news/*.yaml")).length > 0;
  const [people, papers, topics, projects, news] = await Promise.all([
    getCollection("people"),
    getCollection("papers"),
    getCollection("topics"),
    getCollection("projects"),
    hasNews ? getCollection("news") : Promise.resolve([] as CollectionEntry<"news">[]),
  ]);
  people.sort(byOrder);
  papers.sort((a, b) => b.data.year - a.data.year || byOrder(a, b));
  topics.sort(byOrder);
  projects.sort(byOrder);
  news.sort((a, b) => b.data.date.localeCompare(a.data.date));
  return { people, papers, topics, projects, news };
}

// Lab members are everyone except outside collaborators.
export const isMember = (p: Person) => p.data.group !== "collaborator";
export const isCurrent = (p: Person) => p.data.status === "current";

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

// People get their own page if they are a current lab member, or if they wrote a paper with the lab.
// Outside collaborators without a lab paper do not; they can link out instead.
export const hasPage = (person: Person, papers: Paper[]) =>
  (isCurrent(person) && isMember(person)) || papersBy(person, papers).length > 0;

// Where a person's name should link: their page here, their outside page, or nowhere.
export const personHref = (person: Person, papers: Paper[]) =>
  hasPage(person, papers) ? `/people/${person.id}/` : person.data.url;

// Author name -> person, for linking author lists.
export function authorIndex(people: Person[], papers: Paper[]) {
  const idx = new Map<string, Person>();
  for (const p of people) if (p.data.cite_as && hasPage(p, papers)) idx.set(p.data.cite_as, p);
  return idx;
}

// What the home page surfaces: featured papers, or the three most recent if none are marked.
export function homePapers(papers: Paper[]) {
  const featured = papers.filter((p) => p.data.featured);
  return (featured.length ? featured : papers).slice(0, 3);
}

export const isActive = (p: Project) => p.data.status === "active";

// "Leakey Foundation, 2026–2028", or nothing for a project without a grant.
export function support(p: Project): string | undefined {
  if (!p.data.funder) return undefined;
  const span = p.data.start && p.data.end ? `, ${p.data.start}–${p.data.end}` : "";
  return `${p.data.funder}${span}`;
}
