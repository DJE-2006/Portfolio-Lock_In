export type Accent = "purple" | "cyan" | "pink" | "red";

export type ProjectCategory = "web" | "mobile" | "mini";
export type ProjectFilter = "all" | ProjectCategory;

export interface NavLink {
  href: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Skill {
  name: string;
  desc: string;
  icon: string;
  accent: Accent;
  pct: number;
}

export interface ToolGroup {
  title: string;
  icon: string;
  accent: Accent;
  tools: string[];
}

export interface ProjectTag {
  label: string;
  accent: Accent;
}

export interface Project {
  name: string;
  desc: string;
  icon: string;
  category: ProjectCategory;
  thumbGradient: string;
  tags: ProjectTag[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface TimelineItem {
  date: string;
  title: string;
  sub: string;
  desc: string;
  accent: Exclude<Accent, "red">;
}

export interface Service {
  emoji: string;
  title: string;
  desc: string;
}

export interface Testimonial {
  text: string;
  initials: string;
  name: string;
  role: string;
}

export interface ContactLink {
  icon: string;
  text: string;
}

export interface TripInfo {
  title: string;
  destination: string;
  dates: string;
  organizer: string;
  summary: string;
  stats: Stat[];
}

export interface TripStop {
  /** Time of day for this stop, e.g. "8:00 AM". */
  time: string;
  title: string;
  place: string;
  desc: string;
  highlights: string[];
  icon: string;
  accent: Accent;
  /** Optional photo path under /public, e.g. "/images/trip/day1.jpg". Falls back to a textured placeholder. */
  image?: string;
  imageAlt?: string;
}

export interface TripTakeaway {
  icon: string;
  title: string;
  desc: string;
}
