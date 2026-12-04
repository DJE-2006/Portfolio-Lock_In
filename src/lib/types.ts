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

export interface Fact {
  term: string;
  detail: string;
}

export interface Skill {
  name: string;
  /** The tools/languages actually used for this area. */
  uses: string;
  desc: string;
}

export interface ToolGroup {
  title: string;
  tools: string[];
}

export interface Project {
  name: string;
  desc: string;
  year?: string;
  category: ProjectCategory;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface TimelineItem {
  date: string;
  title: string;
  sub: string;
  desc: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  /** e.g. "Certificate" or "Course badge". */
  kind: string;
  date: string;
  desc: string;
  /** PDF path under /public. */
  file: string;
  /** Preview image path under /public. */
  image: string;
}

export interface Service {
  title: string;
  desc: string;
}

export interface Testimonial {
  text: string;
  name: string;
  role: string;
}

export interface ContactLink {
  label: string;
  text: string;
  href?: string;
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
  accent: Accent;
  /** Optional photo path under /public, e.g. "/images/trip/day1.jpg". Falls back to a textured placeholder. */
  image?: string;
  imageAlt?: string;
}

export interface TripTakeaway {
  title: string;
  desc: string;
}
