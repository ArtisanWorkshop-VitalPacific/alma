/**
 * All site copy and settings that are likely to change live here.
 *
 * Voice rules for this file:
 * - Full, measured sentences in the institutional "we". No slogans and no
 *   paired fragments.
 * - The work is described without naming a journalist. Tom Pfingsten is named
 *   in one place only: the "Our story" section.
 * - The subject of a profile is a person's career and contribution. The site
 *   never asks "where are they now".
 * - "Story library", not "repository". In a university that word already
 *   means the library's archive of scholarly work.
 * - Never give a count of the stories written for Biola University (Matt,
 *   2026-11-26).
 * - Say "alumni engagement", never "alumni relations" (Matt, 2026-11-26).
 * - Say "adjuncts and professors", never "faculty" (Matt, 2026-11-26). In a
 *   running list: "alumni, adjuncts, professors, staff and friends". As a
 *   label: "Adjuncts and professors". Tags in the interface examples are short:
 *   "Adjuncts", "Professors".
 * - No em dashes.
 *
 * The page's look follows the design system recorded from sectionai.com. The
 * voice does not: Alma's copy stays in full, measured sentences.
 */

import type { PhotoName } from "./images";

export const site = {
  name: "Alma",
  tagline: "An editorial studio and story library for universities",
  title: "Alma | Editorial studio and story library for universities",
  description:
    "Alma’s journalists document the careers and contributions of a university’s alumni, adjuncts, professors, staff and friends in reported profiles, and build a searchable story library for each institution.",
  /**
   * Where the contact form sends its email.
   * Set NEXT_PUBLIC_CONTACT_EMAIL in the Vercel project settings.
   * While it is empty the form opens an email with no recipient filled in.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
};

export const nav = [
  { href: "#subjects", label: "Who we write about" },
  { href: "#story", label: "Our story" },
  { href: "#library", label: "Library" },
  { href: "#approach", label: "Approach" },
  { href: "#standards", label: "Standards" },
  { href: "#fees", label: "Fees" },
];

/**
 * Harvey-style dropdown panels. The live nav stays a row of anchor links
 * while `enabled` is false. Set it to true to show chevrons and panels.
 * Panel links use labels already on the page.
 */
export const navDropdowns = {
  enabled: false,
  panels: {
    "#library": [
      { href: "#library", label: "Story library" },
      { href: "#search", label: "How the search works" },
    ],
    "#story": [
      { href: "#story", label: "Our story" },
      { href: "#questions", label: "Questions" },
    ],
  } as Record<string, { href: string; label: string }[]>,
};

/** The one call to action. It opens an email, so it says so. */
export const cta = { href: "#contact", label: "Write to us" };

export const hero = {
  heading: "A university is best understood through the lives of its people.",
  /** Two sentences under the hero headline. */
  body: [
    "Alma’s journalists document the careers and contributions of your alumni, adjuncts, professors, staff and friends in reported profiles.",
    "We build a searchable story library for your institution, so that your staff can find the right story for a publication or a campaign.",
  ],
};

/**
 * The case-study strip directly under the hero, and the logo on the
 * "Our story" card.
 *
 * logo.show: set to false to show the university's name in text instead of
 * its logo. Biola restricts the use of its logo by outside parties to approved
 * partners, so its approval is needed before the site is public.
 * See src/content/partner-logo.ts.
 */
export const caseStudy = {
  label: "Case study",
  name: "Biola University",
  body: "Since 2024 we have written alumni profiles for the university, among them cover stories in Biola Magazine.",
  link: { href: "#story", label: "Our work with Biola" },
  logo: { show: true, alt: "Biola University" },
};

export const subjects = {
  label: "Subjects",
  heading: "We write about the people who make up a university.",
  lead: "Each profile is a reported account of one person’s work and of the part the university has played in it.",
  people: [
    {
      title: "Alumni",
      body: "Graduates whose careers and contributions show what the university’s education makes possible.",
      photo: "portrait1",
      alt: "A young alumna in a white blouse, smiling over her shoulder on a sunlit campus path.",
    },
    {
      title: "Adjuncts and professors",
      body: "Scholars and teachers, and the research and mentoring for which they are known.",
      photo: "portrait2",
      alt: "A professor in a navy blazer and open-collar shirt, smiling outdoors among trees.",
    },
    {
      title: "Staff",
      body: "The people whose daily work students and colleagues rely on.",
      photo: "portrait3",
      alt: "A staff member in a light blazer, smiling on a sunlit campus lawn among autumn trees.",
    },
    {
      title: "Friends of the university",
      body: "Donors, parents, trustees and volunteers who empower the university’s mission.",
      photo: "portrait4",
      alt: "Two people shaking hands, a gesture of friendship and support for the university.",
    },
  ] satisfies { title: string; body: string; photo: PhotoName; alt: string }[],
};

export const purpose = {
  label: "Purpose",
  heading: "Why universities commission this work",
  /** The words of the heading set in the accent colour. */
  accent: "Why universities",
  lead: "What a university’s people go on to do is the strongest evidence of its work. Alma works alongside your team.",
  reasons: [
    {
      title: "Editorial capacity on demand",
      body: "We accept profiles one at a time, so an office can flex for a single issue or for a whole year.",
      photo: "purposeEditorial",
      alt: "An editor marking a printed manuscript at a wooden desk.",
      tone: "slate",
    },
    {
      title: "Work that meets your standards and values",
      body: "We write to the standard of your own publications. Your office decides what is published and where.",
      photo: "purposeInterview",
      alt: "Two people in conversation at a sunlit table, with notebooks open between them.",
      tone: "umber",
    },
    {
      title: "Lasting contact with alumni",
      body: "An extended interview gives alumni engagement a reason to be in touch that is not a request for a gift.",
      photo: "purposeAlumni",
      alt: "A young alumna smiling over her shoulder on a sunlit campus lawn.",
      tone: "wine",
    },
    {
      title: "A library of the university’s stories",
      body: "Staff can return to the library whenever an issue, an appeal or a campaign calls for a particular kind of story.",
      photo: "purposeArchive",
      alt: "Wooden library shelves filled with books, lit by warm daylight.",
      tone: "charcoal",
    },
  ] satisfies {
    title: string;
    body: string;
    photo: PhotoName;
    alt: string;
    tone: "slate" | "umber" | "wine" | "charcoal";
  }[],
  /** Shorter notes that keep the rest of the original argument. */
  notes: [
    {
      title: "Evidence of what graduates accomplish",
      body: "A reported profile answers with a named person and a documented account of a career.",
    },
    {
      title: "One interview, several offices",
      body: "A person is interviewed once. Several offices can draw on the same profile.",
    },
    {
      title: "The questions of an outside reporter",
      body: "A journalist from outside the institution asks what a reader would ask.",
    },
    {
      title: "Continuity from year to year",
      body: "An editorial team that knows your institution carries the record forward.",
    },
  ],
};

export const audiences = {
  label: "Who we work with",
  heading: "Written for the offices that tell a university’s story.",
  cards: [
    {
      title: "For Advancement",
      body: "Profiles give alumni engagement a reason to be in touch, and a library staff can return to for reunions, appeals and campaigns.",
      href: "#library",
      cta: "See the story library",
      tone: "slate",
    },
    {
      title: "For Marketing and Communications",
      body: "Reported profiles for the magazine, the website and enrollment materials, written to the standard of your own publications.",
      href: "#approach",
      cta: "How a profile is made",
      tone: "umber",
    },
  ],
};

export const pullQuote = {
  text: "What a university’s people go on to do is the strongest evidence of its work.",
};

export const library = {
  label: "The story library",
  heading: "We build a story library for your institution.",
  lead: "The library is private to your institution. Every profile we write for you is kept in it, so your staff can find the right story for a publication or a campaign.",
  portraits: [
    { photo: "portrait5", alt: "A smiling woman outdoors in natural light.", label: "Alumni" },
    { photo: "portrait6", alt: "A woman in professional attire, smiling outdoors.", label: "Adjuncts and professors" },
    { photo: "portrait7", alt: "A man standing outdoors in summer light.", label: "Alumni" },
    { photo: "portrait4", alt: "Two people shaking hands, a gesture of friendship and support for the university.", label: "Friends of the university" },
  ] satisfies { photo: PhotoName; alt: string; label: string }[],
  offices: [
    {
      title: "Advancement and alumni engagement",
      body: "Find profiles for the magazine and for reunions. Each interview also renews the university’s contact with the person profiled.",
    },
    {
      title: "Donor relations",
      body: "Find stories that show what a gift made possible, for stewardship reports and proposals.",
    },
    {
      title: "Marketing and enrollment",
      body: "Find graduates by program and career, so prospective students can see where a degree has led.",
    },
    {
      title: "The president’s office",
      body: "Find a named person and a specific account for remarks, annual reports and letters to trustees.",
    },
  ],
  method: {
    heading: "How the search works",
    body: "Staff can look a person up by name, filter by class year, college, career or theme, or ask a question in plain language. Each answer is drawn from your own stories and cites the profiles it uses.",
    note: "The search uses retrieval-augmented generation. The model is given only passages from your library. It does not write or alter the profiles.",
  },
  /**
   * How the library reaches other systems. The product names are the vendors'
   * own and are set in text only: no logos, and no claim of partnership.
   * None of this is built yet (2026-11-26): see README, "Before launch".
   */
  connections: {
    heading: "The library can sit beside the systems your offices already use.",
    body: "Each library has an API and a Model Context Protocol server, and we connect it to the system your offices work in, such as Blackbaud Raiser’s Edge NXT, Blackbaud CRM, Salesforce or Slate. Your administrator authorizes the connection.",
  },
};

export const approach = {
  label: "Approach",
  heading: "How a profile is made",
  lead: "The work asks little of your office. You make one introduction, and we see the profile through to a finished manuscript and a place in your library.",
  stages: [
    {
      title: "An introduction",
      body: "You tell us whose story you would like told and put us in touch. The person may be a graduate, an adjunct, a professor, a member of staff or a friend of the university.",
    },
    {
      title: "The interview",
      body: "An experienced journalist prepares with your university’s mission in mind and conducts a long-form interview over Zoom, wherever the person lives.",
    },
    {
      title: "The profile",
      body: "Within two to three weeks you receive a finished profile, ready for publication. The university owns it outright and may publish it with or without attribution.",
    },
    {
      title: "The library",
      body: "The profile is added to your story library, where it is indexed and described so that your staff can find it when a later issue or campaign calls for it.",
    },
  ],
};

export const standards = {
  label: "Standards",
  heading: "Every profile is reported and written by a journalist.",
  lead: "The interview, the reporting and the writing are the work of people. Software is used for three supporting tasks, none of which is writing.",
  journalists: {
    title: "Done by journalists",
    items: [
      "Preparation and research",
      "The interview",
      "Every sentence of the profile",
    ],
  },
  software: {
    title: "Done by software",
    items: [
      "Scheduling",
      "Transcription of interviews",
      "Search within the story library",
    ],
  },
  note: "No part of a profile is drafted by a language model. The library’s search retrieves and summarizes what our journalists have already written.",
  photoAlt:
    "Printed manuscript pages marked up by hand in red pencil, with reading glasses resting on top.",
};

export const story = {
  label: "Our story",
  heading: "Alma grew out of Tom Pfingsten’s reporting for Biola University.",
  lead: "Tom Pfingsten is Alma’s founder and lead journalist. He has more than two decades of reporting experience, and he spent five years leading communications at Palomar College.",
  body: [
    "Alma’s partnership with Biola University began in 2024. Some of those profiles have run as cover stories in Biola Magazine, and together they have helped Biola build a library of its graduates’ stories.",
    "Alma now offers the same work to other institutions. Tom is also a pastor at Emmanuel Baptist Church in Fallbrook, California, and we are comfortable writing about faith where it is part of a person’s story.",
  ],
  founder: {
    name: "Tom Pfingsten",
    title: "Founder and Lead Journalist",
    ledger: [
      { label: "Reporting experience", value: "More than twenty years" },
      { label: "Palomar College", value: "Five years leading communications" },
      { label: "Emmanuel Baptist Church, Fallbrook", value: "Pastor" },
    ],
  },
  partner: {
    name: "Biola University",
    title: "Inaugural partner, 2024 to present",
    ledger: [
      { label: "The work", value: "Profiles of alumni" },
      { label: "In print", value: "Cover stories in Biola Magazine" },
    ],
  },
  photos: {
    bellTower: {
      photo: "biolaBellTower",
      alt: "The bell tower at Biola University at sunrise: an angled steel frame holding bells above a brick plaza.",
    },
    library: {
      photo: "biolaLibrary",
      alt: "The Biola University library at dusk, seen across a lawn, with a glass rotunda on its roof.",
    },
  } satisfies Record<string, { photo: PhotoName; alt: string }>,
};

export const fees = {
  label: "Fees",
  heading: "A partnership begins with one profile, written without charge.",
  lead: "After that first profile, the arrangement has two parts. Profiles are commissioned one at a time, at a single fee for each, with no retainer and no minimum. The story library is a monthly subscription.",
  rows: [
    {
      item: "First profile",
      detail:
        "A complete profile for a new partner, so that you can judge the work before you commit to it.",
      fee: "No charge",
    },
    {
      item: "Each profile",
      detail:
        "Preparation, a long-form interview over Zoom and a finished profile within two to three weeks. The university owns it outright.",
      fee: "$2,000",
    },
    {
      item: "Story library",
      detail:
        "A private, searchable library built for your institution, with plain-language search and cited answers.",
      fee: "$125 per month",
    },
    {
      item: "Short-form addition",
      detail:
        "Optional. A short-form version of the profile, five alternative headlines and five social media captions.",
      fee: "$500 per profile",
    },
    {
      item: "Documentary film",
      detail:
        "For notable stories, such as the founding of a university or the work of its missionaries. Produced with Emmy Award-winning documentary producers.",
      fee: "Priced separately",
    },
  ],
};

export const questions = {
  label: "Questions",
  heading: "Common questions",
  items: [
    {
      q: "What do you need from our office?",
      a: "One introduction to a person whose story you would like told. We arrange the interview, write the profile and add it to your library.",
    },
    {
      q: "Whose stories do you write?",
      a: "Alumni, adjuncts, professors, staff and friends of the university. Friends include donors, parents, trustees and volunteers.",
    },
    {
      q: "How are interviews conducted?",
      a: "Over Zoom, which allows us to interview people wherever they live.",
    },
    {
      q: "How long does a profile take?",
      a: "Two to three weeks from the introduction to a finished profile that is ready for publication.",
    },
    {
      q: "Who owns the finished profile?",
      a: "The university does. You may publish it in any channel, with or without attribution.",
    },
    {
      q: "What is the story library?",
      a: "A private, searchable collection of profiles that we build for your institution. Staff can search it by keyword or ask a question in plain language, and each answer cites the profiles it draws on.",
    },
    {
      q: "How does the library’s search work?",
      a: "It uses retrieval-augmented generation, often shortened to RAG. The system retrieves the passages in your library that are most relevant to a query, and a language model composes an answer from those passages with citations.",
    },
    {
      q: "Does the library connect to our CRM?",
      a: "Yes. Each library has an API and a Model Context Protocol (MCP) server, and we connect it to the system your offices use, such as Blackbaud Raiser’s Edge NXT, Blackbaud CRM, Salesforce or Slate. Your administrator authorizes the connection.",
    },
    {
      q: "Do you use artificial intelligence?",
      a: "We do not use it to write. Every interview is conducted by a journalist and every profile is written by one. Software is used for scheduling, for transcription and for search within the story library.",
    },
    {
      q: "What does it cost?",
      a: "The first profile for a new partner is written without charge. After that, each profile is $2,000 and the story library is $125 per month. An optional short-form addition is $500 per profile.",
    },
    {
      q: "Do you produce films?",
      a: "We do, for notable stories such as the founding of a university, its first board or the work of its missionaries. These documentary films are produced with Emmy Award-winning documentary producers and are priced separately.",
    },
    {
      q: "Do you work only with Christian universities?",
      a: "No. Our work began in Christian higher education, and we welcome inquiries from any college or university.",
    },
  ],
};

export const contact = {
  label: "Contact",
  heading: "We would be glad to write a first profile for your university.",
  /** The words of the heading set in the accent colour. */
  accent: "a first profile for your university.",
  body: "Tell us a little about your institution and the person whose story you have in mind. The first profile is written without charge.",
};

export const footer = {
  copyright: "© 2026 Alma",
  columns: [
    {
      label: "The work",
      links: [
        { href: "#purpose", label: "Purpose" },
        { href: "#approach", label: "Approach" },
        { href: "#standards", label: "Standards" },
        { href: "#fees", label: "Fees" },
      ],
    },
    {
      label: "The library",
      links: [
        { href: "#library", label: "Story library" },
        { href: "#search", label: "How the search works" },
      ],
    },
    {
      label: "Alma",
      links: [
        { href: "#story", label: "Our story" },
        { href: "#questions", label: "Questions" },
        { href: "#contact", label: "Write to us" },
      ],
    },
  ],
};
