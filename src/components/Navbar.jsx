import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const probe = window.scrollY + 140;
      let current = "#home";
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.offsetTop <= probe) current = link.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <nav className="container navbar__inner" aria-label="Main">
        <a href="#home" className="logo" onClick={close}>
          {profile.logo}
        </a>

        <ul className={`navbar__links ${open ? "navbar__links--open" : ""}`}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={close}
                className={active === l.href ? "is-active" : ""}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="navbar__cta-mobile">
            <a href="#contact" className="btn btn--primary" onClick={close}>
              Let's Talk
            </a>
          </li>
        </ul>

        <a href="#contact" className="btn btn--primary navbar__cta">
          Let's Talk
        </a>

        <button
          className="navbar__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </header>
  );
}
