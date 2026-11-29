// Words and settings that are not records in a database.

export const site = {
  name: "Lasisi Lab",
  departments: "Anthropology · Ecology and Evolutionary Biology · University of Michigan",
  intro:
    "We are a research group studying biological variation: how to measure it, how it evolves, and how that knowledge gets used. Much of our work starts with hair and skin pigmentation, in people and in other animals, and it reaches into genetics, health and forensic science.",
  email: "tlasisi@umich.edu",
  links: {
    github: "https://github.com/lasisilab",
    scholar: "https://scholar.google.com/citations?hl=en&user=mRU9Fu4AAAAJ",
    orcid: "https://orcid.org/0000-0002-7546-6724",
    bluesky: "https://bsky.app/profile/tinalasisi.bsky.social",
  },
};

export type ThemeKey = "tools" | "evolution" | "health" | "society";

// The four research themes shown on the home page. Topics sit under them.
export const themes: { key: ThemeKey; name: string; line: string; image: string; alt: string; position?: string }[] = [
  {
    key: "tools",
    name: "Methods and tools",
    line: "New ways to measure hair and skin, open-source software, and AI tools for analyzing research data.",
    image: "/assets/research/skin-spectra.png",
    alt: "Reflectance spectra of skin at five levels of melanin",
    position: "left center",
  },
  {
    key: "evolution",
    name: "Evolution and genetics",
    line: "How hair form and pigmentation changed across human populations and other species.",
    image: "/assets/research/primate-tree.png",
    alt: "Primate family tree showing how hair development changed across lineages",
  },
  {
    key: "health",
    name: "Hair, skin and health",
    line: "What these traits do for the body, from heat and sunlight to stress recorded in hair.",
    image: "/assets/research/hair-heat.jpg",
    alt: "A thermal manikin wearing a tightly curled wig and a straight wig",
  },
  {
    key: "society",
    name: "Science and society",
    line: "How knowledge of human variation is used in forensics and technology, and who it affects.",
    image: "/assets/research/forensic-maps.png",
    alt: "Maps of United States forensic DNA database policies by state",
  },
];

// Ways to work with the lab. Tina's own words, lightly tidied; she edits these.
export const paths: { who: string; text: string }[] = [
  {
    who: "Prospective PhD students",
    text: "I am not currently taking students directly into my lab. I can co-advise: if you would like to work with me, apply to the PhD program in Ecology and Evolutionary Biology at the University of Michigan.",
  },
  {
    who: "Medical students",
    text: "If you are a medical student who wants to do research with me, that is possible. Email me and tell me what you would like to work on.",
  },
  {
    who: "Students who need a committee member or a project",
    text: "I am available to serve on committees, and to talk with students who are looking for a project. Email me.",
  },
];

export const groupLabels: Record<string, string> = {
  pi: "Principal investigator",
  postdoc: "Postdoctoral researcher",
  staff: "Research staff",
  grad: "Graduate students",
  undergrad: "Undergraduate students",
  collaborator: "Collaborators",
};
