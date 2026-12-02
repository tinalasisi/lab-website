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
export const themes: { key: ThemeKey; name: string; line: string; image?: string; alt?: string; position?: string }[] = [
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
    name: "Evolution and genetics of hair and skin",
    line: "The genes behind hair form and skin pigmentation, how these traits evolved, and what they do in heat and sunlight.",
    image: "/assets/research/hair-heat.jpg",
    alt: "A thermal manikin wearing a tightly curled wig and a straight wig",
  },
  {
    key: "health",
    name: "Hair and health",
    line: "Hair as a biological record: what it can tell us about stress and health.",
    image: "/assets/research/hair-samples.jpg",
    alt: "Gloved hands holding a sample tube at a lab bench",
  },
  {
    key: "society",
    name: "Science and society",
    line: "How knowledge of human variation is used in forensics and technology, and who it affects.",
    image: "/assets/research/forensic-maps.png",
    alt: "Maps of United States forensic DNA database policies by state",
  },
];

// Who the lab is for. Tina's own words (Dec 2026), lightly tidied; she edits these.
export const whoFits =
  "Our work is in evolution and genetics. You can work with us if you come from anthropology, from bioinformatics and the computational side, or from informatics.";

// Ways to work with the lab. The PhD, medical student and committee notes are Tina's own words, lightly
// tidied. The undergraduate and postdoc notes are drafts for her to edit (Dec 2026).
export const paths: { who: string; text: string }[] = [
  {
    who: "Prospective PhD students",
    text: "I am not currently taking new students through the Department of Anthropology. I am available to co-advise students through Ecology and Evolutionary Biology: if you would like to work with me, apply to the PhD program in Ecology and Evolutionary Biology at the University of Michigan.",
  },
  {
    who: "Postdoctoral researchers",
    text: "If you would like to do a postdoc with the lab, including on a fellowship with the lab as your host, email me your CV and a short note on what you want to work on.",
  },
  {
    who: "Medical students",
    text: "If you are a medical student who wants to do research with me, that is possible. Email me and tell me what you would like to work on.",
  },
  {
    who: "Undergraduates",
    text: "Undergraduates at the University of Michigan join the lab through the Undergraduate Research Opportunity Program, or when a project has room for a student. Fill out the research interest form below and tell us what you would like to work on.",
  },
  {
    who: "Students who need a committee member or a project",
    text: "I am available to serve on committees, and to talk with students who are looking for a project. Email me.",
  },
];

// The lab's standing research interest form: the same one the lab's reply to inquiries points to.
// The wording follows that reply.
export const interestForm = {
  url: "https://forms.gle/tN8Zq8QCrLAtJipCA",
  label: "Research interest form",
  text: "If you would like to be considered for future openings or projects, fill out the lab's research interest form with your background and, in your own words, what you would like to work on. We review submissions regularly and reach out when an opportunity matches.",
};

export const groupLabels: Record<string, string> = {
  pi: "Principal investigator",
  postdoc: "Postdoctoral researcher",
  staff: "Research staff",
  grad: "Graduate students",
  undergrad: "Undergraduate students",
  collaborator: "Collaborators",
};
