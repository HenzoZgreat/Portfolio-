import { portfolio } from "@/data/portfolio";
import Reveal from "./reveal";

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="portfolio-section experience-section scroll-mt-24"
    >
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Where I&apos;ve worked</h2>
          <p className="section-subtitle">
            From government data systems to client-facing web products and
            e-commerce platforms.
          </p>
        </div>

        <div className="experience-timeline">
          {portfolio.experiences.map((experience) => (
            <Reveal key={`${experience.role}-${experience.organization}`}>
              <article className="experience-card">
                <div className="experience-card-top">
                  <h3>{experience.role}</h3>
                  <span className="experience-label">{experience.label}</span>
                </div>
                <p className="experience-organization">
                  {experience.organization}
                </p>
                <ul>
                  {experience.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
                <div className="experience-tags">
                  {experience.technologies.map((technology) => (
                    <span className="experience-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
