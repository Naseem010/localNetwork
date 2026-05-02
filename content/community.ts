export type Archetype = {
  label: string;
  description: string;
};

export type Member = {
  handle: string;
  name: string;
  role: string;
  city: string;
  bio: string;
};

export type Partner = {
  name: string;
  category: string;
};

export const archetypes: Archetype[] = [
  { label: "Builders", description: "Engineers shipping at scale or solo." },
  { label: "Designers", description: "Product, brand, type, motion." },
  { label: "Founders", description: "Pre-seed to Series B, mostly." },
  { label: "Researchers", description: "Universities, labs, AI residencies." },
  { label: "Operators", description: "Heads of growth, ops, finance." },
  { label: "Students", description: "Undergrads who already ship." },
  { label: "Writers", description: "Essayists, journalists, doc-makers." },
  { label: "Investors", description: "Angel, scout, fund — the curious ones." },
];

export const featuredMembers: Member[] = [
  {
    handle: "@aanya",
    name: "Aanya Mehra",
    role: "Co-founder, Sift AI",
    city: "Bengaluru",
    bio: "Building developer tools that don't get in the way. Three exits, one current company.",
  },
  {
    handle: "@rohan_i",
    name: "Rohan Iyer",
    role: "Principal Eng, Razorpay",
    city: "Bengaluru",
    bio: "Distributed systems, payment rails, and the unglamorous infrastructure most of India runs on.",
  },
  {
    handle: "@imani",
    name: "Imani Johar",
    role: "Designer, Fold",
    city: "Mumbai",
    bio: "Design without apology. Spent five years convincing founders that taste compounds.",
  },
  {
    handle: "@karthik",
    name: "Karthik B.",
    role: "Founder, Floc Labs",
    city: "Bengaluru",
    bio: "Second-time founder. First company sold to a name you'd recognise; he doesn't bring it up.",
  },
  {
    handle: "@devika",
    name: "Devika Suresh",
    role: "PM, Linear (India)",
    city: "Hyderabad",
    bio: "One of the first PMs Linear hired in India. Quietly opinionated about product writing.",
  },
  {
    handle: "@pallavi",
    name: "Pallavi N.",
    role: "Founder, Niqo Robotics",
    city: "Pune",
    bio: "Hardware founder in a SaaS-default ecosystem. Building robotics for Indian agriculture.",
  },
  {
    handle: "@vivek",
    name: "Vivek Aithal",
    role: "Founder, FrappeCloud",
    city: "Mumbai",
    bio: "Running an OSS company from India, profitably, since 2018. Still surprised it works.",
  },
  {
    handle: "@sahil",
    name: "Sahil Kapadia",
    role: "Researcher, AI4Bharat",
    city: "Chennai",
    bio: "Indic-language NLP, multilingual evals, and the politics of building AI for non-English India.",
  },
];

export const partners: Partner[] = [
  { name: "BHIVE Workspace", category: "Venue partner" },
  { name: "91springboard", category: "Venue partner" },
  { name: "T-Hub", category: "Venue partner" },
  { name: "Cars24 Engineering", category: "Community partner" },
  { name: "Razorpay", category: "Community partner" },
  { name: "Antler India", category: "Community partner" },
  { name: "AI4Bharat", category: "Research partner" },
  { name: "FoundersClub", category: "Community partner" },
];
