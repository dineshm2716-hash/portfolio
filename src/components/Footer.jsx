import { navLinks, profile } from "../data/content";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="logo">DINESH M</a>
        <nav aria-label="Footer" className="footer__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="hero__social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn"><GithubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn"><LinkedinIcon /></a>
        </div>
      </div>
      <p className="footer__copy">© 2026 Dinesh M. All Rights Reserved.</p>
    </footer>
  );
}
