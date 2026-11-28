import { Star, Trophy } from "lucide-react";
import { achievements } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  return (
    <section id="achievements" className="section section--tint">
      <div className="container achievements">
        <Reveal className="hackerrank">
          <div className="hackerrank__stars" aria-label="5 stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={26} fill="currentColor" />
            ))}
          </div>
          <h3>5-Star Java</h3>
          <p>HackerRank</p>
        </Reveal>

        <div className="achievements__list">
          <SectionHeading eyebrow="Achievements" title="Achievements & Activities" center={false} />
          <ul>
            {achievements.map((a, i) => (
              <Reveal as="li" key={a} delay={i * 90} className="card achievement">
                <span className="icon-tile"><Trophy size={20} /></span>
                <span>{a}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
