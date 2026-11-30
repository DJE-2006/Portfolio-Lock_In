import { navLinks, profile } from "@/lib/data";
import ScrollButton from "./ScrollButton";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <nav>
      <div className="nav-logo">{profile.logo}</div>
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <ThemeToggle />
        <ScrollButton targetId="contact" className="nav-cta">
          Hire Me
        </ScrollButton>
        <MobileMenu />
      </div>
    </nav>
  );
}
