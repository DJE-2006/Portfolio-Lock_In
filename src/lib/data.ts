import type {
  ContactLink,
  NavLink,
  Project,
  ProjectFilter,
  Service,
  Skill,
  Stat,
  Testimonial,
  TimelineItem,
  ToolGroup,
} from "./types";

export const profile = {
  name: "Dhruv Jae Guboc",
  initials: "DG",
  /** Profile photo in /public/images — path is case-sensitive once deployed. */
  avatar: "/images/avatar.JPG",
  logo: "Dhruv.dev",
  role: "3rd Year BSIT Student · Holy Cross of Davao College",
  /** Public contact email — leave empty to hide it from the Contact section. */
  email: "",
  heroDesc:
    "3rd-year BSIT student at Holy Cross of Davao College. I build modern web experiences, explore AI-powered tools, and bring ideas to life through clean code and thoughtful design.",
};

export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#timeline", label: "Journey" },
  { href: "#trip", label: "Trip" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export const typewriterPhrases: string[] = [
  "BSIT Student @ HCDC",
  "Web Developer",
  "AI Automation Enthusiast",
  "UI/UX Designer",
];

export const stats: Stat[] = [
  { value: "3rd", label: "Year BSIT" },
  { value: "HCDC", label: "College" },
  { value: "2", label: "Company Visits" },
  { value: "100%", label: "Dedication" },
];

export const stack: string[] = [
  "React",
  "Node.js",
  "TypeScript",
  "Python",
  "Tailwind CSS",
  "Next.js",
  "MongoDB",
  "OpenAI API",
  "Figma",
  "Git",
];

export const skills: Skill[] = [
  { name: "Frontend Dev", icon: "🌐", accent: "purple", pct: 90, desc: "React, Next.js, TypeScript, Tailwind — building fast, beautiful, responsive UIs." },
  { name: "Backend Dev", icon: "⚙️", accent: "cyan", pct: 80, desc: "Node.js, Express, REST APIs, MongoDB, PostgreSQL — building robust server-side systems." },
  { name: "UI/UX Design", icon: "🎨", accent: "pink", pct: 85, desc: "Figma, prototyping, design systems, accessibility — crafting user-centered experiences." },
  { name: "AI Prompt Engineering", icon: "🤖", accent: "purple", pct: 88, desc: "GPT-4, Claude, LangChain — designing effective prompts and AI-powered features." },
  { name: "AI Automation", icon: "⚡", accent: "cyan", pct: 82, desc: "n8n, Make, Zapier — building workflows that save time and eliminate repetitive tasks." },
  { name: "Video Editing", icon: "🎬", accent: "red", pct: 75, desc: "Premiere Pro, After Effects — creating engaging video content and reels." },
];

/** The everyday tools shown under Skills — edit freely. */
export const toolGroups: ToolGroup[] = [
  { title: "Development", icon: "💻", accent: "purple", tools: ["VS Code", "Git", "GitHub", "MongoDB", "PostgreSQL"] },
  { title: "AI & Automation", icon: "🤖", accent: "cyan", tools: ["ChatGPT", "Claude", "LangChain", "n8n", "Make", "Zapier"] },
  { title: "Design & Video", icon: "🎨", accent: "pink", tools: ["Figma", "Premiere Pro", "After Effects"] },
];

export const projectFilters: { value: ProjectFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web Dev" },
  { value: "ai", label: "AI/Automation" },
  { value: "design", label: "Design" },
];

export const projects: Project[] = [
  {
    name: "ShopSphere",
    icon: "🛒",
    category: "web",
    thumbGradient: "linear-gradient(135deg,rgba(51, 51, 255,0.2),rgba(255, 0, 102,0.1))",
    tags: [{ label: "React", accent: "purple" }, { label: "Node.js", accent: "cyan" }, { label: "MongoDB", accent: "red" }],
    desc: "Full-stack e-commerce platform with real-time inventory, Stripe payments, and an AI-powered product recommendation engine.",
  },
  {
    name: "AutoFlow AI",
    icon: "🤖",
    category: "ai",
    thumbGradient: "linear-gradient(135deg,rgba(255, 0, 102,0.15),rgba(51, 51, 255,0.1))",
    tags: [{ label: "Python", accent: "cyan" }, { label: "OpenAI", accent: "purple" }, { label: "n8n", accent: "pink" }],
    desc: "Intelligent automation system that handles customer emails, generates reports, and manages social media posts using GPT-4 agents.",
  },
  {
    name: "Luminary UI Kit",
    icon: "🎨",
    category: "design",
    thumbGradient: "linear-gradient(135deg,rgba(255, 0, 153,0.15),rgba(51, 51, 255,0.1))",
    tags: [{ label: "Figma", accent: "pink" }, { label: "React", accent: "purple" }, { label: "Tailwind", accent: "cyan" }],
    desc: "A comprehensive design system and component library with 80+ components, dark/light themes, and full Figma-to-code workflow.",
  },
  {
    name: "DocuChat",
    icon: "💬",
    category: "ai",
    thumbGradient: "linear-gradient(135deg,rgba(255, 0, 0,0.15),rgba(255, 0, 102,0.1))",
    tags: [{ label: "Next.js", accent: "red" }, { label: "Claude API", accent: "cyan" }, { label: "Supabase", accent: "purple" }],
    desc: "Upload any document and chat with it using AI. Supports PDFs, spreadsheets, and presentations with contextual Q&A.",
  },
  {
    name: "Analytics Studio",
    icon: "📊",
    category: "web",
    thumbGradient: "linear-gradient(135deg,rgba(51, 51, 255,0.15),rgba(255, 0, 153,0.08))",
    tags: [{ label: "React", accent: "purple" }, { label: "D3.js", accent: "pink" }, { label: "REST API", accent: "red" }],
    desc: "Real-time analytics dashboard with custom charts, data export, team collaboration, and role-based access control.",
  },
  {
    name: "TaskFlow Mobile",
    icon: "📱",
    category: "web",
    thumbGradient: "linear-gradient(135deg,rgba(255, 0, 102,0.15),rgba(34,197,94,0.08))",
    tags: [{ label: "React Native", accent: "cyan" }, { label: "Firebase", accent: "red" }, { label: "Redux", accent: "purple" }],
    desc: "Cross-platform productivity app with AI task prioritization, team sync, offline mode, and smart reminders.",
  },
];

/** Only real milestones belong here — add internships, certificates, and awards as you earn them. */
export const timeline: TimelineItem[] = [
  { date: "November 2026", title: "Industry Immersion — Davao Day Tour", sub: "Jairosoft, Inc. & PLDT VITRO · Educational Trip", accent: "cyan", desc: "Visited a software company and a hyperscale data center with our BSIT class to see Agile development, software architecture, and data center operations up close." },
  { date: "Present", title: "Bachelor of Science in Information Technology", sub: "Holy Cross of Davao College · 3rd Year", accent: "purple", desc: "Currently in my third year of the BSIT program, building my skills in web development, programming, databases, and networking." },
];

export const services: Service[] = [
  { emoji: "💻", title: "Web Development", desc: "Custom, fast, responsive websites and web apps built with modern stacks." },
  { emoji: "🤖", title: "AI Automation", desc: "Intelligent workflows that save hours every week using n8n, Make, and GPT." },
  { emoji: "🎨", title: "UI/UX Design", desc: "Clean, user-centered interfaces designed in Figma with full handoff." },
  { emoji: "📱", title: "Mobile Apps", desc: "Cross-platform React Native apps for iOS and Android." },
  { emoji: "🎬", title: "Video Editing", desc: "Polished reels, promos, and social content that stop the scroll." },
  { emoji: "🧠", title: "AI Consulting", desc: "Strategy for integrating AI tools into your existing business workflows." },
];

/**
 * Real testimonials only (a teacher, classmate, or client — with their permission).
 * The section hides itself while this list is empty.
 */
export const testimonials: Testimonial[] = [];

export const contactLinks: ContactLink[] = [
  ...(profile.email ? [{ icon: "📧", text: profile.email }] : []),
  { icon: "🎓", text: "Holy Cross of Davao College · BSIT" },
  { icon: "📍", text: "Davao City, Philippines" },
  { icon: "💼", text: "Available for freelance & internships" },
  { icon: "🕐", text: "Response time: within 24h" },
];

/** Returns the CSS stagger class (stagger-1 … stagger-6) for a list index. */
export const stagger = (i: number): string => `stagger-${(i % 6) + 1}`;
