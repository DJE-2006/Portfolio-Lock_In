import type {
  Certificate,
  ContactLink,
  Fact,
  NavLink,
  Project,
  ProjectFilter,
  Service,
  Skill,
  Testimonial,
  TimelineItem,
  ToolGroup,
} from "./types";

export const profile = {
  name: "Dhruv Jae Guboc",
  firstName: "Dhruv Jae",
  lastName: "Guboc",
  initials: "DG",
  /** Profile photo in /public/images — path is case-sensitive once deployed. */
  avatar: "/images/avatar.JPG",
  role: "3rd-year BSIT student · Holy Cross of Davao College",
  location: "Davao City, Philippines",
  /** Public contact email — the contact form writes to this one. Leave empty to hide the form. */
  email: "dhruvnamikaze10@gmail.com",
  /** School email, shown as a second contact link. Leave empty to hide it. */
  schoolEmail: "dhruvjae.guboc@hcdc.edu.ph",
  github: "https://github.com/DJE-2006",
  githubHandle: "DJE-2006",
  status: "Looking for an internship",
  heroDesc:
    "I'm a third-year IT student in Davao. I build web and mobile apps, mostly with React, Node and TypeScript, and lately a lot of small automations with AI tools.",
};

export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#timeline", label: "Journey" },
  { href: "#trip", label: "Field trip" },
  { href: "#contact", label: "Contact" },
];

export const facts: Fact[] = [
  { term: "Studying", detail: "BS Information Technology, 3rd year" },
  { term: "School", detail: "Holy Cross of Davao College" },
  { term: "Based in", detail: "Davao City, Philippines" },
  { term: "Field visits", detail: "Jairosoft, Inc. and PLDT VITRO (2026)" },
];

export const stack: string[] = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Tailwind CSS",
  "MongoDB",
  "PostgreSQL",
  "Figma",
  "Git",
];

export const skills: Skill[] = [
  { name: "Front end", uses: "React, Next.js, TypeScript, Tailwind", desc: "Responsive interfaces that load fast and work on a phone." },
  { name: "Back end", uses: "Node.js, Express, MongoDB, PostgreSQL", desc: "REST APIs and the databases behind them." },
  { name: "Mobile", uses: "React Native (Expo), Java for Android", desc: "So far a retail POS app and an Android savings tracker." },
  { name: "UI / UX", uses: "Figma, prototyping", desc: "Wireframes and clickable prototypes before any code gets written." },
  { name: "AI & automation", uses: "ChatGPT, Claude, LangChain, n8n, Make, Zapier", desc: "Prompting, small AI features, and workflows that take over repetitive tasks." },
  { name: "Video", uses: "Premiere Pro, After Effects", desc: "Editing reels and short promo clips." },
];

/** The everyday tools shown under Skills — edit freely. */
export const toolGroups: ToolGroup[] = [
  { title: "Development", tools: ["VS Code", "Git", "GitHub", "MongoDB", "PostgreSQL"] },
  { title: "AI & automation", tools: ["ChatGPT", "Claude", "LangChain", "n8n", "Make", "Zapier"] },
  { title: "Design & video", tools: ["Figma", "Premiere Pro", "After Effects"] },
];

export const projectFilters: { value: ProjectFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "mini", label: "Small builds" },
];

export const CATEGORY_LABEL: Record<Project["category"], string> = {
  web: "Web app",
  mobile: "Mobile app",
  mini: "Small build",
};

const repo = (name: string) => `https://github.com/DJE-2006/${name}`;

export const projects: Project[] = [
  {
    name: "RetailPOS",
    category: "mobile",
    tags: ["React Native", "TypeScript", "Firebase"],
    desc: "Point-of-sale app for retail stores built with Expo (React Native) and TypeScript, backed by Firebase Firestore and Storage, with a fully documented database schema.",
    githubUrl: repo("Project-RetailsPOS"),
  },
  {
    name: "Pocket — Savings Goal",
    category: "mobile",
    tags: ["Java · Android", "Node.js API", "PostgreSQL"],
    desc: "Native Android app for saving toward a goal: set a target, log contributions, and watch it fill to 100%. Backed by an Express REST API on Render and PostgreSQL on Aiven.",
    githubUrl: repo("Savings-Goal"),
  },
  {
    name: "TaskForge",
    category: "web",
    tags: ["React", "Express", "MySQL"],
    desc: "Full-stack task manager with priority levels, a productivity dashboard, search and filters, and dark mode. React + Vite + Tailwind front end, Express API, MySQL storage, Docker-ready.",
    githubUrl: repo("Task-forge"),
  },
  {
    name: "Model 7 Desk Calculator",
    category: "web",
    tags: ["PHP", "JavaScript", "CSS"],
    desc: "Calculator with an HTML/CSS front end and a PHP backend that does all the math. Every calculation is saved to a persistent \"paper tape\" you can browse, clear, or export as CSV.",
    githubUrl: repo("CALCULATOR-APP"),
  },
  {
    name: "Currency Converter",
    category: "web",
    tags: ["HTML", "CSS", "JavaScript"],
    desc: "A currency converter built and then redesigned for my Human-Computer Interaction course, focused on a clear, easy-to-use interface.",
    githubUrl: repo("HCI-DELIVERABLE-4"),
  },
  {
    name: "Auth Portal",
    category: "web",
    tags: ["React", "localStorage"],
    desc: "Login and registration flow in React with success and error feedback, a dashboard after sign-in, and accounts saved in the browser.",
    githubUrl: repo("AUTH-PROJECT"),
  },
  {
    name: "Stopwatch",
    category: "mini",
    tags: ["React", "Vite"],
    desc: "A stopwatch built with React hooks and Vite, with start, stop, and reset controls.",
    githubUrl: repo("STOPWATCH-APP"),
  },
  {
    name: "Hangman",
    category: "mini",
    tags: ["Node.js", "CLI"],
    desc: "Command-line word-guessing game in Node.js: guess the word before HANGMAN is spelled out, with a hint on your last chance.",
    githubUrl: repo("HANGMAN"),
  },
];

/** Only real milestones belong here — add internships and awards as you earn them. Certificates go in `certificates` below. */
export const timeline: TimelineItem[] = [
  { date: "Nov 2026", title: "Industry immersion — Davao Day Tour", sub: "Jairosoft, Inc. & PLDT VITRO", desc: "Visited a software company and a hyperscale data center with our BSIT class to see Agile development, software architecture, and data center operations up close." },
  { date: "Now", title: "BS Information Technology", sub: "Holy Cross of Davao College · 3rd year", desc: "Third year of the BSIT program: web development, programming, databases, and networking." },
];

/** Shown in the Journey slider, oldest first. PDFs and previews live in /public/certificates. */
export const certificates: Certificate[] = [
  { title: "Networking Basics", issuer: "Cisco Networking Academy", kind: "Certificate", date: "May 2026", desc: "How networks are built, IP addressing, and how devices communicate.", file: "/certificates/cisco-networking-basics.pdf", image: "/certificates/previews/cisco-networking-basics.webp" },
  { title: "Introduction to Data Science", issuer: "Cisco Networking Academy", kind: "Certificate", date: "Dec 2026", desc: "What data science is, how data is collected and analyzed, and where it gets used.", file: "/certificates/cisco-introduction-to-data-science.pdf", image: "/certificates/previews/cisco-introduction-to-data-science.webp" },
  { title: "AI Fluency: Framework and Foundations", issuer: "Claude Academy", kind: "Course badge", date: "Dec 2026", desc: "Working with AI effectively, efficiently, and responsibly.", file: "/certificates/claude-academy-badge-ai-fluency-framework-foundations.pdf", image: "/certificates/previews/claude-academy-badge-ai-fluency-framework-foundations.webp" },
  { title: "AI Capabilities and Limitations", issuer: "Claude Academy", kind: "Course badge", date: "Dec 2026", desc: "What AI models can and can't do well, and how to account for that in real work.", file: "/certificates/claude-academy-badge-ai-capabilities-and-limitations.pdf", image: "/certificates/previews/claude-academy-badge-ai-capabilities-and-limitations.webp" },
  { title: "AI Fluency for Educators", issuer: "Claude Academy", kind: "Course badge", date: "Dec 2026", desc: "Applying AI fluency to teaching and learning.", file: "/certificates/claude-academy-badge-ai-fluency-for-educators.pdf", image: "/certificates/previews/claude-academy-badge-ai-fluency-for-educators.webp" },
  { title: "HTML Essentials", issuer: "Cisco Networking Academy", kind: "Certificate", date: "Dec 2026", desc: "Structuring web pages with HTML: elements, links, forms, and semantic markup.", file: "/certificates/cisco-html-essentials.pdf", image: "/certificates/previews/cisco-html-essentials.webp" },
  { title: "Python Essentials 1", issuer: "Cisco Networking Academy", kind: "Certificate", date: "Dec 2026", desc: "Python fundamentals: data types, control flow, functions, and lists.", file: "/certificates/cisco-python-essentials-1.pdf", image: "/certificates/previews/cisco-python-essentials-1.webp" },
  { title: "Claude Code 101", issuer: "Claude Academy", kind: "Course badge", date: "Dec 2026", desc: "Using Claude Code as a coding assistant in the terminal.", file: "/certificates/claude-academy-badge-claude-code-101.pdf", image: "/certificates/previews/claude-academy-badge-claude-code-101.webp" },
];

export const services: Service[] = [
  { title: "Websites & web apps", desc: "Landing pages to full-stack apps, built with React or Next.js." },
  { title: "Mobile apps", desc: "Cross-platform apps with React Native and Expo." },
  { title: "Automations", desc: "n8n, Make or Zapier workflows that handle repetitive tasks for you." },
  { title: "UI design", desc: "Wireframes and prototypes in Figma, ready to hand to a developer." },
  { title: "Video editing", desc: "Reels, promos and short social clips." },
  { title: "Adding AI to a workflow", desc: "Working out where tools like ChatGPT or Claude actually save time, then wiring them in." },
];

/**
 * Real testimonials only (a teacher, classmate, or client — with their permission).
 * The section hides itself while this list is empty.
 */
export const testimonials: Testimonial[] = [];

export const contactLinks: ContactLink[] = [
  ...(profile.email ? [{ label: "Email", text: profile.email, href: `mailto:${profile.email}` }] : []),
  ...(profile.schoolEmail ? [{ label: "School email", text: profile.schoolEmail, href: `mailto:${profile.schoolEmail}` }] : []),
  { label: "GitHub", text: `@${profile.githubHandle}`, href: profile.github },
  { label: "School", text: "Holy Cross of Davao College · BSIT" },
  { label: "Location", text: profile.location },
  { label: "Open to", text: "Internships and freelance work" },
];

/** "1" → "01" */
export const pad2 = (n: number): string => String(n).padStart(2, "0");
