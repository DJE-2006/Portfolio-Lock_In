import { navLinks, profile } from "@/lib/data";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <nav aria-label="Main">
      <a className="nav-logo" href="#hero">
        {profile.initials}
        <span>{profile.name}</span>
      </a>
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <ThemeToggle />
        <MobileMenu />
      </div>
    </nav>
  );
}
