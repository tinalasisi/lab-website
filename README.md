# lab-website

Astro site for the **Lasisi Lab** (Dr. Tina Lasisi, University of Michigan), deployed through Netlify.

Five plain pages: Home, Research, People, Publications, Work with us. There are no separate
pages for each person, topic or project. Everything about the lab's research sits on the one
Research page, and the other pages point into it.

The words on those pages are not typed into the pages. They are read from small files in
`src/content/` (one file per person, paper, topic or project), so adding a lab member or a
paper means adding one short file.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in ./dist
```

## The records (`src/content/`)

One small YAML file per record. The fields are defined and checked in `src/content/config.ts`.

| Folder | One record is | Notes |
|---|---|---|
| `people/` | A lab member, collaborator or alum | `status: current` puts a lab member on the home page; `status: alumni` moves them to the alumni list. `bio` is one or two sentences on their work, shown on the People page. `cite_as` ("Pryor, Y.") ties their papers to them. |
| `papers/` | A publication | `featured: true` surfaces it on the home page. |
| `posters/` | A conference poster | `event` is the meeting, `place` its location. Listed on Publications and under its topics on Research. |
| `topics/` | A research topic, which is also a tag | Each belongs to one of four themes. A topic is one entry on the Research page. |
| `projects/` | A specific effort with a team, in plain words | Grants are details on the project (`grants:` list, each with `funder`, official `title`, years); one project can have several. Awarded grants only; no amount field exists, on purpose; nothing pending or in preparation. A project without a grant is fine. |
| `news/` | A dated one-line item | Empty for now. Home shows news once there is any. |

Words that are not records (the intro, the four themes, the "Work with us" text) live in
`src/data/site.ts`.

## What each page shows

| Page | Rule |
|---|---|
| Home | The four themes; active projects; featured papers (or the three most recent); current lab members; the latest news once there is some |
| Research | Each theme, then its topics. Under a topic: its one-line summary, any active project (listed once, under its first topic) with who supports it, the papers tagged with it, and the people tagged with it |
| People | Current members in order of seniority, then collaborators, then alumni as a list. Someone without a photo yet gets the lab mark |
| Publications | Every paper, then every poster, by year. Names of lab members and collaborators are in bold |
| Work with us | The ways in, plus the active projects |

Links between pages go to a place on a page, for example `/research/#forensic-dna` or
`/people/#yemko-pryor`. The rules live in `src/lib/db.ts`.

## Common changes

- **Someone leaves:** set `status: alumni` in their file (and add `detail`, e.g. `graduated 2027`).
- **New member:** add a file in `people/`; put their photo in `public/assets/team/` and set `photo`.
- **New paper:** add a file in `papers/` with its topics. It appears on Publications and under those topics on Research.

## Rules for content

- Public text names the research topic, never an internal project name.
- Facts come from the CV and the papers themselves, not from Notion.

## Look

Brand colors and fonts come from `src/styles/tokens.css`. Page styles, including the light and
dark values, are in `src/styles/site.css`. The toggle in the header cycles system, light and dark.

Topics and projects are different things: a topic is a lasting area of research; a project is
something happening now. If a project would have the same title as a topic, it is not a project.
