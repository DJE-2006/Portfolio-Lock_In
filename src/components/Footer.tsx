import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-sign">{profile.name}</div>
        <div className="footer-copy">
          © {new Date().getFullYear()} · Davao City · Set in Young Serif &amp; Schibsted Grotesk
        </div>
        <a className="footer-top" href="#hero">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
