import { GraduationCap, Puzzle, BookOpen, Laptop, MapPin } from "lucide-react";
import { about, profile } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const highlights = [
  { icon: GraduationCap, title: "Education", text: "B.Tech IT, Panimalar Engineering College" },
  { icon: Puzzle, title: "Problem-solving", text: "5-star in Java on HackerRank" },
  { icon: BookOpen, title: "Continuous Learning", text: "NPTEL, TestYantra, Infosys Springboard" },
  { icon: Laptop, title: "Software Development", text: "Full-stack projects in React, Node.js and Spring Boot" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <Reveal className="about__intro">
          <SectionHeading eyebrow="About" title={about.heading} center={false} />
          <p className="about__text">{about.text}</p>
          <p className="about__loc">
            <MapPin size={18} /> {profile.location}
          </p>
        </Reveal>

        <div className="about__cards">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 90} className="card about-card">
              <span className="icon-tile">
                <h.icon size={22} />
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
