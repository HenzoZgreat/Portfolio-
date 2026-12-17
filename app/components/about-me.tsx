import { Code2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import Reveal from "./reveal";

const { identity } = portfolio;
const facts = [
  {
    label: "Education",
    value: `${identity.education.abbreviation} ${identity.education.field}`,
    icon: GraduationCap,
  },
  { label: "Based in", value: identity.country, icon: MapPin },
  { label: "Specialization", value: identity.specialization, icon: Code2 },
  { label: "Current focus", value: identity.focus, icon: Sparkles },
];

export default function AboutMe() {
  const { education } = identity;

  return (
    <section id="about" className="portfolio-section scroll-mt-24">
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">About me</p>
          <h2>Building useful software,<br />one real problem at a time.</h2>
        </div>

        <div className="about-grid">
          <Reveal className="about-story">
            <p>{portfolio.biography[0]}</p>
            <p>
              I hold a {education.field} degree following {education.durationYears}{" "}
              years of academic and practical training at {education.institution}.
              {` ${education.details}`}
            </p>
            <p>{portfolio.biography[1]}</p>
          </Reveal>

          <div className="about-facts">
            {facts.map(({ label, value, icon: Icon }, index) => (
              <Reveal key={label} className="reveal-stagger">
                <div
                  className="fact-card"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <span className="fact-icon"><Icon aria-hidden="true" /></span>
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="about-highlights">
          <Reveal className="highlight-card">
            <strong>{identity.education.durationYears} years</strong>
            <span>Computer Engineering education</span>
          </Reveal>
          <Reveal className="highlight-card">
            <strong>{identity.education.abbreviation}</strong>
            <span>{identity.education.field}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
