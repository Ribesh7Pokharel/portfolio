// All personal content lives here. Edit this file to update the site and the chatbot.

export const profile = {
  name: "Ribesh Pokharel",
  firstName: "Ribesh",
  role: "App & Web Developer",
  location: "Kathmandu, Nepal",
  email: "ribeshpokharel@gmail.com",
  github: "https://github.com/Ribesh7Pokharel",
  githubUsername: "Ribesh7Pokharel",
  linkedin: "https://www.linkedin.com/in/ribesh-pokharel-866757181/",
  resume: "/Ribesh_Pokharel_Resume.pdf",
  // The live site. NEXT_PUBLIC_SITE_URL overrides it (e.g. for a custom domain).
  site: "https://ribeshportfolio.vercel.app",
  openTo: ["Flutter Developer", "Frontend Developer", "Software Developer"],
  // Freelance availability, shown in the hero, the contact section and the chatbot.
  freelance: {
    available: true,
    services: ["Flutter mobile apps", "Next.js and React websites", "Landing pages", "SEO and performance fixes"],
  },
  tagline:
    "I build mobile and web products: Flutter apps people tap through every day, and fast, search-friendly websites in Next.js.",
  about: [
    "I'm a junior developer working across mobile and web. At Zum Private Ltd I build features for the ZumRides ride-sharing app in Flutter and contribute to the company website in Next.js.",
    "I studied IT at Deakin University in Melbourne. Before moving into development I worked in retail, fulfilment and operations, where I kept finding ways to fix everyday problems with technology: digital SOPs, smoother order flows, better tooling. I still build that way: start from the real problem, then ship something clean that people can use.",
    "I'm looking for a Flutter, frontend or software developer role on a collaborative team.",
  ],
  stats: [
    { value: "Flutter + Next.js", label: "Mobile & web, day to day" },
    { value: "BIT", label: "Deakin University, 2025" },
    { value: "2", label: "Developer roles" },
  ],
};

export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  tech?: string[];
  points: string[];
};

export const experience: Experience[] = [
  {
    title: "App & Web Developer",
    company: "Zum Private Ltd",
    location: "Nepal",
    period: "Apr 2026 – Present",
    current: true,
    tech: ["Flutter 3", "Dart", "BLoC", "Next.js", "TypeScript", "Tailwind CSS"],
    points: [
      "Develop and maintain features for the ZumRides mobile app using Flutter 3 and the BLoC state management pattern.",
      "Build and improve UI screens including auth flows, settings, payment options and onboarding, following the team's component patterns.",
      "Contribute to the company website frontend built with Next.js, TypeScript and Tailwind CSS.",
      "Implement SEO improvements: structured data, Open Graph tags, metadata, sitemap, and new content pages (FAQ, Pricing, How It Works).",
      "Raise pull requests against the dev branch and work with teammates through code review.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company: "Vision Verse",
    location: "Sydney",
    period: "Jul 2025 – Dec 2025",
    tech: ["Node.js", "JavaScript", "Agile"],
    points: [
      "Contributed to a custom survey and quiz creation platform using Node.js and internal frontend tooling.",
      "Developed dynamic components for user input, logic validation and result processing.",
      "Worked in an agile team to ship production-ready, user-facing features on schedule.",
    ],
  },
];

export const earlierRoles: Experience[] = [
  {
    title: "Team Member",
    company: "JT Laundry",
    location: "Sunshine VIC",
    period: "Feb 2024 – Jul 2025",
    points: [
      "Created digital Standard Operating Procedures (SOPs) to improve task clarity and reduce bottlenecks.",
      "Produced internal documentation using layout and formatting best practices.",
    ],
  },
  {
    title: "Online Fulfilment",
    company: "MYER",
    location: "Northland VIC",
    period: "Nov 2023 – Feb 2024",
    points: [
      "Managed digital order systems and coordinated inventory across teams.",
      "Suggested improvements to the user flow of warehouse UI tooling.",
    ],
  },
  {
    title: "Team Member",
    company: "Subway",
    location: "Melbourne",
    period: "Nov 2022 – Nov 2023",
    points: [
      "Managed stock orders and improved daily operating processes.",
      "Delivered consistent customer service and handled frontline POS troubleshooting.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Dart", "TypeScript", "JavaScript", "Python", "C#", "SQL", "HTML/CSS"] },
  {
    group: "Frameworks",
    items: ["Flutter", "BLoC", "Next.js", "React.js", "Vue.js", "Node.js", "Tailwind CSS", "Unity"],
  },
  { group: "Tools", items: ["Git", "GitHub", "Figma", "Firebase", "MySQL", "draw.io"] },
  { group: "Systems & networking", items: ["Windows", "macOS", "Linux", "LAN/WAN setup", "TCP/IP", "Router configuration"] },
  { group: "Ways of working", items: ["Code review", "Agile", "Clear communication", "Problem solving", "Team collaboration"] },
];

export const education = [
  {
    degree: "Bachelor of Information Technology",
    school: "Deakin University",
    location: "Burwood VIC",
    period: "Oct 2023 – Dec 2025",
    subjects: ["Web Development", "Object-Oriented Programming", "Mobile Applications", "UI/UX Design"],
  },
  {
    degree: "Diploma of Information Technology",
    school: "Deakin College",
    location: "Burwood VIC",
    period: "Oct 2022 – Sep 2023",
    subjects: ["Programming", "Cyber Security", "Responsive Web Applications"],
  },
];

export const volunteer = {
  org: "Girls in Tech",
  period: "Feb 2024",
  text: "Supported a community initiative promoting women in technology.",
};

// Repos left off the site: course practicals, empty repos and the portfolio itself.
// Everything else shows automatically, including new repos. Names are as on GitHub.
export const hiddenRepos = [
  "portfolio",
  "Ribesh7Pokharel", // GitHub profile README
  "Final",
  "sit323-737-2024-t1-prac7p",
  "sit323-2025-prac4p-",
  "sit323-2025-prac2p",
  "Space",
  "Email-Signup",
  "PostPage",
  "PortfolioTask1.1P",
  "VR-AR-Development",
  "PersonalizedExperienceApp",
  "ChatBot",
  "Quiz",
  "Workout_Timer",
  "Weight_Conversion",
  "html-css-and-javascript-building-the-web-4479542", // LinkedIn Learning course repo
];

// Shown first on the home page, in this order. The remaining home spots go to the
// most recently updated projects, so new work still appears there on its own.
export const featuredRepos = ["northern-lights", "dwar", "marriage-card-game", "Digital-Chautari", "realty-portal"];

// Playable builds, shown as a "Play now" button on the project card and page.
export const playLinks: Record<string, string> = {
  "marriage-card-game": "https://duplicate-6919.itch.io/marriage-card-game",
};
const plays = new Map(Object.entries(playLinks).map(([k, v]) => [k.toLowerCase(), v]));
export const playUrl = (name: string) => plays.get(name.toLowerCase()) ?? null;

// Live sites, shown as a "Visit site" button in the same style, in place of the small live demo link.
export const siteLinks: Record<string, string> = {
  "northern-lights": "https://northern-lights-azure-tau.vercel.app/",
};
const sites = new Map(Object.entries(siteLinks).map(([k, v]) => [k.toLowerCase(), v]));
export const visitUrl = (name: string) => sites.get(name.toLowerCase()) ?? null;

const hidden = new Set(hiddenRepos.map((n) => n.toLowerCase()));
export const isHiddenRepo = (name: string) => hidden.has(name.toLowerCase());

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || profile.site).replace(/\/$/, "");

// Section ids used by the nav and the chatbot.
export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
