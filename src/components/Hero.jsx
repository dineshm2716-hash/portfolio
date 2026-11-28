import { Download, ArrowRight, Sparkles, Code, Braces } from "lucide-react";
import { profile } from "../data/content";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

function HeroArrow() {
  return (
    <svg className="hero__arrow" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path
        d="M10 18 C 40 8, 92 22, 94 62 C 95 80, 84 92, 72 98"
        stroke="#4f8cff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 9"
      />
      <path
        d="M60 96 L74 99 L72 84"
        stroke="#4f8cff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="badge">
            <span className="badge__dot" /> Open to Opportunities
          </span>
          <p className="hero__hello">HELLO, I'M</p>
          <h1 className="hero__name">{profile.name}</h1>
          <h2 className="hero__subtitle">{profile.subtitle}</h2>
          <p className="hero__desc">
            I'm passionate about technology and building things that work — from Java
            fundamentals to full-stack web applications. I'm looking for an opportunity to
            learn, contribute, and grow as a developer.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View My Projects <ArrowRight size={18} />
            </a>
            <a href={profile.resume} download="Dinesh_M_Resume.pdf" className="btn btn--ghost">
              <Download size={18} /> Download Resume
            </a>
          </div>

          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__blob hero__blob--one" aria-hidden="true" />
          <div className="hero__blob hero__blob--two" aria-hidden="true" />
          <div className="hero__photo">
            <img src={profile.photo} alt="Portrait of Dinesh M" width="520" height="520" />
          </div>
          <HeroArrow />
          <div className="float float--a" aria-hidden="true"><Code size={22} /></div>
          <div className="float float--b" aria-hidden="true"><Braces size={22} /></div>
          <div className="float float--c" aria-hidden="true"><Sparkles size={20} /></div>
          <div className="hero__chip">
            <strong>B.Tech IT</strong>
            <span>Class of 2027</span>
          </div>
        </div>
      </div>
    </section>
  );
}
