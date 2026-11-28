import { stats } from "../data/content";
import Counter from "./Counter";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="stats" aria-label="Highlights">
      <div className="container stats__grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="stat">
            <div className="stat__value">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="stat__label">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
