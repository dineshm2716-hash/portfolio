import { BadgeCheck } from "lucide-react";
import { certifications } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading eyebrow="Certifications" title="Certifications" />
        <div className="cert-grid">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className="card cert-card">
              <span className="icon-tile icon-tile--lg"><BadgeCheck size={26} /></span>
              <h3>{c.title}</h3>
              <p>{c.issuer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
