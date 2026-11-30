import type { Metadata, Viewport } from "next";
import { DM_Sans, Syne } from "next/font/google";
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

/**
 * Runs before first paint.
 * Theme: saved choice → OS preference → dark (prevents a flash of the wrong theme).
 * Intro: plays once per session; later page loads get html.intro-skip so it never shows.
 */
const themeScript = `(function(){var r=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}}catch(e){t="dark"}r.dataset.theme=t;r.style.colorScheme=t;try{r.classList.add(sessionStorage.getItem("introSeen")?"intro-skip":"intro-playing")}catch(e){r.classList.add("intro-playing")}})();`;

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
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
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
