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
  "Our work is in evolution and genetics. You can work with us if you come from anthropology, from bioinformatics and the computational side, or from science and technology studies (STS) and other work on science and society.";

// Ways to work with the lab, written in the third person at Tina's request (Dec 2026). Everyone is sent to
// the research interest form; only postdocs and collaborators are also invited to email.
export const paths: { who: string; text: string }[] = [
  {
    who: "Prospective PhD students",
    text: "Dr. Lasisi is not currently taking new students through the Department of Anthropology. She is available to co-advise students through Ecology and Evolutionary Biology: if you would like to work with her, apply to the PhD program in Ecology and Evolutionary Biology at the University of Michigan, and fill out the form.",
  },
  {
    who: "Postdoctoral researchers",
    text: "If you would like to do a postdoc with the lab, including on a fellowship with the lab as your host, fill out the form. You are also welcome to email Dr. Lasisi.",
  },
  {
    who: "Medical students",
    text: "Medical students can do research with Dr. Lasisi. Fill out the form and say what you would like to work on.",
  },
  {
    who: "Undergraduates",
    text: "Undergraduates at the University of Michigan join the lab through the Undergraduate Research Opportunity Program, or when a project has room for a student. Please fill out the form rather than emailing.",
  },
  {
    who: "High school students",
    text: "The lab does not have a program for high school students right now. Please fill out the form rather than emailing, and we will let you know if that changes.",
  },
  {
    who: "Students who need a committee member or a project",
    text: "Dr. Lasisi is available to serve on committees, and to talk with students who are looking for a project. Fill out the form and say what you need.",
  },
  {
    who: "Collaborators",
    text: "If you are interested in collaborating on something related to hair, please reach out to Dr. Lasisi by email.",
  },
];

// The lab's standing research interest form: the one first step for anyone who wants to join.
export const interestForm = {
  url: "https://forms.gle/tN8Zq8QCrLAtJipCA",
  label: "Research interest form",
  text: "If you would like to work with the lab, the first step is the research interest form. Tell us your background and, in your own words, what you would like to work on. Please use the form rather than email. We review submissions regularly and reach out when an opportunity matches.",
};

// "Take part in our research": a sign-up list for people who want to hear about studies they could join.
// The form and its list live in the Lasisi Labs Google Workspace. Kept general on purpose: U-M guidance says text
// about one specific study (eligibility, procedures, payment) needs IRB approval before it is posted.
export const takePart = {
  title: "Take part in our research",
  lead: "The Lasisi Lab studies human biological variation, mostly the genetics of hair and skin. Some of our studies need volunteers. If you would like to hear when there is a study you could take part in, join the sign-up list.",
  privacy: "We use your email only to tell you about research opportunities in the lab. We do not share it or use it for anything else. Signing up does not commit you to taking part, and you can ask to be removed from the list at any time.",
  form: {
    // Leave url empty to hide the button. Publish the form before this goes live.
    url: "https://docs.google.com/forms/d/1A6rQ305XRMPZW1kUvg4f6S4a1cGOONmpSxEAKaDPcPg/viewform",
    label: "Join the sign-up list",
  },
};

export const groupLabels: Record<string, string> = {
  pi: "Principal investigator",
  postdoc: "Postdoctoral researcher",
  staff: "Research staff",
  grad: "Graduate students",
  undergrad: "Undergraduate students",
  collaborator: "Collaborators",
};
