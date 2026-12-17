import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk, Young_Serif } from "next/font/google";
import type { ReactNode } from "react";
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/sections2.css";
import "./styles/trip.css";
import "./styles/projects3d.css";
import "./styles/motion.css";
import "./styles/responsive.css";

/**
 * Runs before first paint.
 * Theme: saved choice → OS preference → light (prevents a flash of the wrong theme).
 * Intro: the loading screen (IntroLoader) plays once per session, never for reduced motion
 * or deep links. A failsafe lifts it if the app's scripts never arrive.
 */
const themeScript = `(function(){var r=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}}catch(e){t="light"}r.dataset.theme=t;r.style.colorScheme=t;r.classList.add("js");try{if(!location.hash&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("intro-seen")){r.classList.add("intro-playing");setTimeout(function(){r.classList.remove("intro-playing")},9000)}}catch(e){}})();`;

/** Display: Young Serif — a sturdy, slightly old-fashioned book face for names and headings. */
const displayFont = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

/** Body: Schibsted Grotesk — a newspaper grotesk, plain but with character. */
const bodyFont = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});

/** Metadata: IBM Plex Mono — dates, indexes, labels. */
const monoFont = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

const title = "Dhruv Jae Guboc — BSIT student, Davao";
const description =
  "Third-year BSIT student at Holy Cross of Davao College. Web and mobile apps, mostly React, Node and TypeScript.";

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
  themeColor: "#f2ede3",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: themeScript sets data-theme before React hydrates.
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
