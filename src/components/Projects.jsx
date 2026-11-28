import { ExternalLink, Check } from "lucide-react";
import { projects, profile } from "../data/content";
import { GithubIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="My Projects"
          subtitle="Things I've built while learning and experimenting."
        />
        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="card project-card">
              <div className={`project-card__art project-card__art--${p.tone}`} aria-hidden="true">
                <span className="project-card__ring project-card__ring--1" />
                <span className="project-card__ring project-card__ring--2" />
                <p.icon size={56} strokeWidth={1.6} />
              </div>
              <div className="project-card__body">
                <h3>{p.title}</h3>
                <ul className="project-card__points">
                  {p.points.map((pt) => (
                    <li key={pt}>
                      <Check size={16} /> <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-card__actions">
                  <a
                    className="btn btn--ghost btn--sm"
                    href={p.github || profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GithubIcon size={16} /> GitHub
                  </a>
                  {p.demo && (
                    <a className="btn btn--primary btn--sm" href={p.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
