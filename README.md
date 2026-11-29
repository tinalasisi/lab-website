# lab-website

Astro site for the **Lasisi Lab** (Dr. Tina Lasisi, University of Michigan), deployed through Netlify.

The site is a small set of **databases** plus **pages that surface records from them**. Nobody
links things together by hand: a paper, person or grant is tagged with a topic, and the site
connects them.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in ./dist
```

## The databases (`src/content/`)

One small YAML file per record. The fields are defined and checked in `src/content/config.ts`.

| Folder | One record is | Notes |
|---|---|---|
| `people/` | A lab member, collaborator or alum | `status: current` puts a lab member on the home page; `status: alumni` moves them to the alumni list. `cite_as` ("Pryor, Y.") links their papers to them. |
| `papers/` | A publication | `featured: true` surfaces it on the home page. |
| `topics/` | A research topic, which is also a tag | Each belongs to one of four themes. |
| `projects/` | A specific effort with a team, in plain words | Grants are details on the project (`grants:` list, each with `funder`, official `title`, years); one project can have several. Awarded grants only; no amount field exists, on purpose; nothing pending or in preparation. A project without a grant is fine. |
| `news/` | A dated one-line item | Empty for now. Home shows news once there is any. |

Words that are not records (the intro, the four themes, the "Work with us" text) live in
`src/data/site.ts`.

## What each page surfaces

| Page | Rule |
|---|---|
| Home | Current lab members; featured papers (or the three most recent); active projects, or the latest news once there is some |
| People | Current members in order of seniority, then collaborators, then alumni as a list |
| A person | Current members, plus anyone who wrote a paper with the lab, get their own page |
| Publications | Every paper, by year |
| Research and topic pages | Everything carrying that topic's tag, including its projects |
| A project | Its own short page; there is no Projects item in the menu, on purpose |
| Work with us | The ways in, plus the active projects |

The rules live in `src/lib/db.ts`.

## Common changes

- **Someone leaves:** set `status: alumni` in their file (and add `detail`, e.g. `graduated 2027`).
- **New member:** add a file in `people/`; put their photo in `public/assets/team/` and set `photo`.
- **New paper:** add a file in `papers/` with its topics. Authors who have `cite_as` set are linked automatically.

## Rules for content

- Public text names the research topic, never an internal project name.
- Facts come from the CV and the papers themselves, not from Notion.

## Look

Brand colors and fonts come from `src/styles/tokens.css`. Page styles, including the light and
dark values, are in `src/styles/site.css`. The toggle in the header cycles system, light and dark.

Topics and projects are different things: a topic is a lasting area of research; a project is
something happening now. If a project would have the same title as a topic, it is not a project.
