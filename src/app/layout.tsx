import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/sections2.css";
import "./styles/trip.css";
import "./styles/tools.css";
import "./styles/utilities.css";
import "./styles/theme.css";
import "./styles/motion.css";
import "./styles/intro.css";
import "./styles/responsive.css";
import "./styles/projects3d.css";

/**
 * Runs before first paint.
 * Theme: saved choice → OS preference → dark (prevents a flash of the wrong theme).
 * Intro: plays once per session; later page loads get html.intro-skip so it never shows.
 */
const themeScript = `(function(){var r=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}}catch(e){t="dark"}r.dataset.theme=t;r.style.colorScheme=t;try{r.classList.add(sessionStorage.getItem("introSeen")?"intro-skip":"intro-playing")}catch(e){r.classList.add("intro-playing")}})();`;

/** Headings: geometric, techy, modern. Max weight is 700, so 800 in CSS renders as 700. */
const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-face",
  display: "swap",
});

/** Body text: friendly and very readable at small sizes on phones. */
const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body-face",
  display: "swap",
});

const title = "Dhruv Jae Guboc — BSIT Student & Developer";
const description =
  "3rd-year BSIT student at Holy Cross of Davao College building modern web experiences, AI-powered tools, and automation workflows.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08001f",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: themeScript sets data-theme before React hydrates.
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
