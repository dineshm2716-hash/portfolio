import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { profile } from "../data/content";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Reveal from "./Reveal";

const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Opens the visitor's email app with the message pre-filled.
  // Replace with Formspree / EmailJS if you want messages delivered directly.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(empty);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section id="contact" className="section section--tint">
      <div className="container contact">
        <Reveal className="contact__info">
          <span className="eyebrow">Contact</span>
          <h2>Let's Build Something Together</h2>
          <p>
            I'm always interested in learning, collaborating, and exploring new
            opportunities. Feel free to reach out!
          </p>
          <ul className="contact__list">
            <li>
              <span className="icon-tile"><Mail size={20} /></span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span className="icon-tile"><LinkedinIcon size={20} /></span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile</a>
            </li>
            <li>
              <span className="icon-tile"><GithubIcon size={20} /></span>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub Profile</a>
            </li>
            <li>
              <span className="icon-tile"><MapPin size={20} /></span>
              <span>{profile.location}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className="card contact__form" onSubmit={handleSubmit}>
            <div className="field-row">
              <label className="field">
                <span>Name</span>
                <input name="name" value={form.name} onChange={update} required placeholder="Your name" autoComplete="name" />
              </label>
              <label className="field">
                <span>Email</span>
                <input name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com" autoComplete="email" />
              </label>
            </div>
            <label className="field">
              <span>Subject</span>
              <input name="subject" value={form.subject} onChange={update} required placeholder="How can I help?" />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea name="message" rows="5" value={form.message} onChange={update} required placeholder="Write your message..." />
            </label>
            <button type="submit" className="btn btn--primary">
              Send Message <Send size={18} />
            </button>
            {sent && (
              <p className="form-note" role="status">
                Your email app should open with the message ready to send.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
