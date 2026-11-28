import { GraduationCap, School } from "lucide-react";
import { education } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section section--tint">
      <div className="container">
        <SectionHeading eyebrow="Education" title="My Education" />
        <div className="timeline">
          {education.map((e, i) => {
            const Icon = i === 0 ? GraduationCap : School;
            return (
              <Reveal key={e.degree} delay={i * 120} className="timeline__item">
                <span className="timeline__dot"><Icon size={18} /></span>
                <div className="card timeline__card">
                  <span className="timeline__period">{e.period}</span>
                  <h3>{e.degree}</h3>
                  <p className="timeline__school">{e.school}</p>
                  <span className="tag tag--solid">{e.score}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
