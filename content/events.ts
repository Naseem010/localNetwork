export type Event = {
  slug: string;
  title: string;
  date: string;
  time: string;
  city: string;
  venue: string;
  description: string;
  longDescription: string;
  series: "Cognition" | "Build Night" | "Founders Table" | "Workshop";
  status: "upcoming" | "past";
  capacity: number;
  speakers: { name: string; role: string }[];
  agenda: { time: string; item: string }[];
  tags: string[];
};

export const events: Event[] = [
  {
    slug: "cognition-09-bangalore",
    title: "Cognition 09 — The Shape of AI Products",
    date: "2026-05-22",
    time: "18:30 IST",
    city: "Bengaluru",
    venue: "BHIVE Workspace, Indiranagar",
    description:
      "Six speakers, ninety minutes, on what AI products actually look like when they ship.",
    longDescription:
      "The hype cycle has settled. The teams that are still here are the ones that figured out how to put models into real workflows without breaking them. Cognition 09 brings together six of those teams to talk about the shape their products took — what they kept, what they ripped out, and what they wish someone had told them eighteen months ago.",
    series: "Cognition",
    status: "upcoming",
    capacity: 180,
    speakers: [
      { name: "Aanya Mehra", role: "Co-founder, Sift AI" },
      { name: "Rohan Iyer", role: "Principal Eng, Razorpay" },
      { name: "Devika Suresh", role: "PM, Linear (India)" },
      { name: "Karthik B.", role: "Founder, Floc Labs" },
      { name: "Imani Johar", role: "Designer, Fold" },
      { name: "Sahil Kapadia", role: "Researcher, AI4Bharat" },
    ],
    agenda: [
      { time: "18:30", item: "Doors · ambient · coffee" },
      { time: "19:00", item: "Opening — what we got wrong about AI products" },
      { time: "19:15", item: "Six 8-minute talks" },
      { time: "20:30", item: "Panel · open Q&A" },
      { time: "21:15", item: "Drinks · network · close" },
    ],
    tags: ["AI", "Product", "Bengaluru"],
  },
  {
    slug: "build-night-mumbai-04",
    title: "Build Night Mumbai · 04",
    date: "2026-05-31",
    time: "17:00 IST",
    city: "Mumbai",
    venue: "91springboard, Lower Parel",
    description:
      "Five hours. One room. Bring something half-built. Leave with it shipping.",
    longDescription:
      "Build Night isn't a hackathon. There are no judges, no prizes, no theme. You bring something you've been stuck on — a side project, a feature, a prototype — and you ship a piece of it before you go home. We provide the room, the wifi, the dinner, and the people who will look over your shoulder when you ask.",
    series: "Build Night",
    status: "upcoming",
    capacity: 60,
    speakers: [],
    agenda: [
      { time: "17:00", item: "Arrive · intros · stand-up" },
      { time: "17:30", item: "Heads down · build" },
      { time: "20:00", item: "Dinner break" },
      { time: "20:45", item: "Heads down · build" },
      { time: "22:00", item: "Demos · close" },
    ],
    tags: ["Build", "Mumbai", "Hands-on"],
  },
  {
    slug: "founders-table-delhi-02",
    title: "Founders Table · Delhi NCR",
    date: "2026-06-08",
    time: "19:00 IST",
    city: "Delhi NCR",
    venue: "Private — address sent on RSVP",
    description:
      "Twelve early-stage founders. One long table. Off the record.",
    longDescription:
      "A monthly dinner for founders between pre-seed and Series A. No press, no sponsors, no recordings. We pick twelve people, send the address the day-of, and the conversation goes wherever it goes. Application required.",
    series: "Founders Table",
    status: "upcoming",
    capacity: 12,
    speakers: [],
    agenda: [
      { time: "19:00", item: "Aperitif · slow start" },
      { time: "19:45", item: "Dinner · structured topics" },
      { time: "22:00", item: "Open table · close when we close" },
    ],
    tags: ["Founders", "Delhi NCR", "Application only"],
  },
  {
    slug: "workshop-design-systems",
    title: "Design Systems for Two-Person Teams",
    date: "2026-06-15",
    time: "10:00 IST",
    city: "Bengaluru",
    venue: "Atelier, Koramangala",
    description:
      "A day-long workshop on shipping a design system when you don't have a design org.",
    longDescription:
      "Most design system content is written by people on 40-person design teams. This is a workshop for the rest of us — the founder-designer, the early hire, the engineer-with-taste. We'll go from first principles to a deployed token system in one day.",
    series: "Workshop",
    status: "upcoming",
    capacity: 24,
    speakers: [{ name: "Imani Johar", role: "Designer, Fold" }],
    agenda: [
      { time: "10:00", item: "Foundations · why systems fail" },
      { time: "12:00", item: "Tokens · structure · break" },
      { time: "14:00", item: "Components · primitives" },
      { time: "16:30", item: "Deploy · ship · review" },
    ],
    tags: ["Workshop", "Design", "Bengaluru"],
  },
  {
    slug: "cognition-08-hyderabad",
    title: "Cognition 08 — Open Source India",
    date: "2026-04-12",
    time: "18:30 IST",
    city: "Hyderabad",
    venue: "T-Hub, Madhapur",
    description: "What it actually takes to maintain Indian open source at scale.",
    longDescription:
      "Five maintainers of widely-used Indian OSS projects on the unromantic reality of keeping the lights on — funding, burnout, governance, and why the answer isn't 'just charge for support'.",
    series: "Cognition",
    status: "past",
    capacity: 220,
    speakers: [
      { name: "Pranav K.", role: "Maintainer, Ente" },
      { name: "Asma Sheikh", role: "Maintainer, AI4Bharat" },
      { name: "Vivek Aithal", role: "Founder, FrappeCloud" },
    ],
    agenda: [],
    tags: ["AI", "OSS", "Hyderabad"],
  },
  {
    slug: "build-night-pune-03",
    title: "Build Night Pune · 03",
    date: "2026-03-29",
    time: "17:00 IST",
    city: "Pune",
    venue: "The Daftar, Baner",
    description: "Thirty builders. Five hours. One pile of pizza.",
    longDescription:
      "Our Pune chapter's third Build Night. Smaller, scrappier, and somehow louder than the Bengaluru one. Brought a record number of first-time shippers.",
    series: "Build Night",
    status: "past",
    capacity: 40,
    speakers: [],
    agenda: [],
    tags: ["Build", "Pune"],
  },
  {
    slug: "cognition-07-chennai",
    title: "Cognition 07 — Hardware in India",
    date: "2026-02-22",
    time: "18:30 IST",
    city: "Chennai",
    venue: "IIT Madras Research Park",
    description: "A long overdue conversation on Indian hardware.",
    longDescription:
      "Five teams building physical things in India — from semiconductor IP to consumer robotics to defense — on what's actually changed in the last 24 months and what hasn't.",
    series: "Cognition",
    status: "past",
    capacity: 200,
    speakers: [
      { name: "Sundar R.", role: "Co-founder, Mindgrove" },
      { name: "Pallavi N.", role: "Founder, Niqo Robotics" },
    ],
    agenda: [],
    tags: ["Hardware", "Chennai"],
  },
];

export const upcomingEvents = events.filter((e) => e.status === "upcoming");
export const pastEvents = events.filter((e) => e.status === "past");

export const nextEvent = upcomingEvents.sort(
  (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
)[0];
