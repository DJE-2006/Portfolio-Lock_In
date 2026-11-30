import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-logo">{profile.logo}</div>
        <div className="footer-copy">
          © {new Date().getFullYear()} {profile.name} · Built with Next.js + Passion
        </div>
        <div className="footer-links">
          <a href="#hero">Top</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
