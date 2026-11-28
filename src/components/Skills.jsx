import { skillGroups } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section section--tint">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="The languages, frameworks and tools I work with."
        />
        <div className="skill-groups">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 60} className="skill-group">
              <h3 className="skill-group__title">{group.title}</h3>
              <div className="skill-grid">
                {group.items.map((item) => (
                  <div className="card skill-card" key={item.name}>
                    <span className="icon-tile">
                      <item.icon size={22} />
                    </span>
                    <span className="skill-card__name">{item.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
