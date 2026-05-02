export type Episode = {
  slug: string;
  number: string;
  title: string;
  guest: string;
  guestRole: string;
  duration: string;
  publishedAt: string;
  summary: string;
  description: string;
  videoUrl: string;
  topics: string[];
};

export const episodes: Episode[] = [
  {
    slug: "ep-12-aanya-mehra",
    number: "12",
    title: "On selling tools to people who don't want to be sold to",
    guest: "Aanya Mehra",
    guestRole: "Co-founder, Sift AI",
    duration: "47 min",
    publishedAt: "2026-04-28",
    summary:
      "Aanya on building a developer tool in India when most of your customers are abroad, and why she still won't move.",
    description:
      "We talk about pricing in dollars, hiring in rupees, the weird middle-ground of being a Bangalore-based dev tool selling primarily to US teams, and the underrated discipline of saying no to enterprise contracts that would change your roadmap.",
    videoUrl: "",
    topics: ["Developer tools", "Distribution", "Hiring"],
  },
  {
    slug: "ep-11-rohan-iyer",
    number: "11",
    title: "The infrastructure beneath everything",
    guest: "Rohan Iyer",
    guestRole: "Principal Engineer, Razorpay",
    duration: "52 min",
    publishedAt: "2026-04-14",
    summary: "On the boring, load-bearing systems that the entire Indian internet runs on.",
    description:
      "Rohan has been at Razorpay for six years. He's seen UPI go from a curiosity to the most-used payment rail in the world. We talk about what scale actually feels like when you live with it daily.",
    videoUrl: "",
    topics: ["Infrastructure", "Payments", "Scale"],
  },
  {
    slug: "ep-10-imani-johar",
    number: "10",
    title: "Design that doesn't apologise",
    guest: "Imani Johar",
    guestRole: "Designer, Fold",
    duration: "41 min",
    publishedAt: "2026-03-30",
    summary:
      "Imani on Indian design taste, why most fintech apps look the same, and the one thing she'd ban from product reviews.",
    description:
      "A conversation about taste — where it comes from, how to develop it, and why Indian product design has finally stopped looking over its shoulder at San Francisco.",
    videoUrl: "",
    topics: ["Design", "Taste", "Fintech"],
  },
  {
    slug: "ep-09-karthik-b",
    number: "09",
    title: "Founder mode (the unhyped version)",
    guest: "Karthik B.",
    guestRole: "Founder, Floc Labs",
    duration: "55 min",
    publishedAt: "2026-03-12",
    summary:
      "What you actually do as a founder when there's no playbook for what you're building.",
    description:
      "Karthik on his second company — what he kept from the first, what he threw out, and the unglamorous reality of being a founder when LinkedIn isn't watching.",
    videoUrl: "",
    topics: ["Founders", "Strategy", "Resilience"],
  },
  {
    slug: "ep-08-pallavi-n",
    number: "08",
    title: "Why hardware is a different sport",
    guest: "Pallavi N.",
    guestRole: "Founder, Niqo Robotics",
    duration: "49 min",
    publishedAt: "2026-02-26",
    summary: "Building physical things in a country obsessed with software.",
    description:
      "Pallavi on the strange experience of being a hardware founder in an Indian ecosystem that defaults to SaaS — and why the next decade is going to look very different.",
    videoUrl: "",
    topics: ["Hardware", "Manufacturing", "Robotics"],
  },
  {
    slug: "ep-07-vivek-aithal",
    number: "07",
    title: "Open source as a livelihood",
    guest: "Vivek Aithal",
    guestRole: "Founder, FrappeCloud",
    duration: "44 min",
    publishedAt: "2026-02-09",
    summary:
      "On running an open-source company from India, in 2026, when the playbooks are still being written.",
    description:
      "Frappe has been quietly building one of the more interesting OSS-as-a-business stories from India. Vivek on the unglamorous middle of the journey.",
    videoUrl: "",
    topics: ["Open source", "Business model", "Bootstrapping"],
  },
];
