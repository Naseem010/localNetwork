export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  author: string;
  authorRole: string;
  publishedAt: string;
  readingTime: string;
  category: "Essay" | "Recap" | "Field Notes" | "Interview";
  tags: string[];
};

export const articles: Article[] = [
  {
    slug: "the-myth-of-the-startup-city",
    title: "The myth of the startup city",
    excerpt:
      "Why we stopped believing that Indian tech needed a single capital — and what we found when we looked beyond it.",
    body: [
      "For most of the last decade, Indian tech writing has carried an unstated assumption: that one of our cities was supposed to become *the* city. The Indian San Francisco. The Indian Shenzhen. The single magnetic centre toward which every founder, every engineer, every investor would inevitably gravitate.",
      "It hasn't happened. And not because anyone failed.",
      "What's actually happening is more interesting. Pune is full of robotics teams nobody's writing about. Hyderabad's deep-tech scene is quietly five years ahead. Indore has its own micro-network of bootstrapped SaaS companies that have never raised. Chennai builds chips. Delhi NCR ships consumer products at a velocity Bengaluru can't match because Bengaluru is too distracted being Bengaluru.",
      "The story isn't that one city won. The story is that the centre of gravity dispersed — and we've been so busy trying to write the wrong narrative that we missed it happening.",
      "LocalNetwork exists because we think the most interesting question in Indian tech right now isn't \"which city is winning.\" It's \"how do we connect the cities that have already started winning at different things, in their own ways, on their own timelines.\"",
      "That's a network problem, not a real-estate problem. And networks are built by people, not by press releases.",
    ],
    author: "Editorial",
    authorRole: "LocalNetwork",
    publishedAt: "2026-04-30",
    readingTime: "5 min",
    category: "Essay",
    tags: ["India", "Cities", "Network"],
  },
  {
    slug: "cognition-08-recap",
    title: "Cognition 08 · Hyderabad — what we heard",
    excerpt:
      "Notes from a conversation about Indian open source that turned out to be about something else entirely.",
    body: [
      "We went into Cognition 08 expecting a panel on funding and burnout. We got something stranger and better.",
      "The conversation that emerged — somewhere around Vivek's third answer — was actually about *legitimacy*. Why does Indian open source still feel like it's apologising for itself? Why do maintainers default to deferring to American consensus on governance? Why is the bar for what counts as \"a serious project\" still calibrated to what Y Combinator companies are doing?",
      "Asma cut to it: \"We have the users. We have the code. What we don't have is the language to talk about ourselves without flinching.\"",
      "Three things stuck with us:",
      "**One** — the funding question is downstream of the language question. You can't pitch what you can't describe.",
      "**Two** — the maintainer-burnout problem looks different in India because the family-and-job-security context is different. The American playbook of \"quit your job and live off Patreon\" doesn't translate cleanly.",
      "**Three** — there's an entire generation of OSS maintainers under 25 who don't know that they're supposed to feel small. They just ship. We should be paying attention to them.",
      "Recordings up next week. Photos in the gallery.",
    ],
    author: "Editorial",
    authorRole: "LocalNetwork",
    publishedAt: "2026-04-15",
    readingTime: "4 min",
    category: "Recap",
    tags: ["Cognition", "OSS", "Hyderabad"],
  },
  {
    slug: "field-notes-pune",
    title: "Field notes — three days in Pune",
    excerpt:
      "What you find when you spend a long weekend in a city the press has stopped covering.",
    body: [
      "Pune wasn't on the schedule. We went because someone at a Build Night mentioned a robotics lab off Baner that we should see, and the rabbit hole opened from there.",
      "Three days. Eleven meetings. Two warehouses, one university lab, one apartment that doubles as a manufacturing line for a hardware startup that grossed eight crore last year and has never been profiled anywhere.",
      "What's striking about Pune isn't that the work is interesting — it's that the work is *quiet*. Nobody we met was tweeting. Nobody was writing essays. Nobody was on a podcast circuit. They were just working on hard things, with people who knew what they were doing, in a city where the rent lets you take ten-year bets without going broke.",
      "It made me think about how much of the visible startup ecosystem is just performance, and how much of the actual building happens in cities that don't bother performing.",
      "Pune doesn't bother. That might be its competitive advantage.",
    ],
    author: "Editorial",
    authorRole: "LocalNetwork",
    publishedAt: "2026-03-22",
    readingTime: "6 min",
    category: "Field Notes",
    tags: ["Pune", "Hardware", "Cities"],
  },
  {
    slug: "talking-with-imani-johar",
    title: "Talking with Imani Johar",
    excerpt:
      "An hour with Fold's lead designer on Indian taste, the trap of \"world-class,\" and design that doesn't apologise.",
    body: [
      "Imani Johar joined Fold three years ago when the team was four people. She's now the design lead and one of the more thoughtful voices on Indian product taste. We sat down to talk about what it means to design without looking over your shoulder.",
      "**LN:** When did Indian product design stop looking over its shoulder at San Francisco?",
      "**IJ:** I don't know if it has, fully. But there's a generation of designers now — younger than me, mostly — who never had the reflex in the first place. They grew up using CRED and Notion and Linear in the same week, and decided which they liked on the merits, not by the accent of the founder.",
      "**LN:** Is that a generational thing or a confidence thing?",
      "**IJ:** Both. But I think mostly it's that the work got better. You can't gaslight people into thinking Indian design is bad when they're using ten apps a day that prove otherwise.",
      "Full conversation in Episode 10. Subscribe wherever.",
    ],
    author: "Editorial",
    authorRole: "LocalNetwork",
    publishedAt: "2026-03-30",
    readingTime: "5 min",
    category: "Interview",
    tags: ["Design", "Imani Johar", "Fold"],
  },
  {
    slug: "why-we-built-this",
    title: "Why we built this",
    excerpt: "A short letter from the people behind LocalNetwork.",
    body: [
      "If you're reading this, you probably attended one of our events. Or you read an episode recap. Or someone forwarded you a link.",
      "We started LocalNetwork because we got tired of waiting for someone else to.",
      "There are versions of this community in every other major tech ecosystem. South Park Commons in San Francisco. Newcomer dinners in New York. The TLDR network in Berlin. India had pieces of it — Devfolio, Antler, the Indian Hackers — but nobody had stitched it together.",
      "So we did. Slowly. With our own money. Without sponsors, without an agency, without a press strategy.",
      "What we have now is small. A few hundred people across six cities. A handful of recurring events. An archive that's growing. A waiting list we keep apologising about.",
      "If you want to be part of it, the door's open. If you want to start a chapter in your city, write to us. If you just want to lurk and read essays — that's fine too. The network gets stronger every time someone shows up.",
    ],
    author: "Editorial",
    authorRole: "LocalNetwork",
    publishedAt: "2026-02-14",
    readingTime: "3 min",
    category: "Essay",
    tags: ["Community", "Letters"],
  },
];
