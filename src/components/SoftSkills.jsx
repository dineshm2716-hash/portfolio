import { softSkills } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="section">
      <div className="container">
        <SectionHeading eyebrow="Strengths" title="Soft Skills" />
        <div className="soft-grid">
          {softSkills.map((s, i) => (
            <Reveal key={s.name} delay={i * 80} className="card soft-card">
              <span className="icon-tile icon-tile--lg"><s.icon size={26} /></span>
              <h3>{s.name}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
