import {
  Cloud,
  Code,
  Database,
  GitBranch,
  Github,
  Layers,
  Package,
  Terminal,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import Reveal from "./reveal";

const skillIcons: Record<string, LucideIcon> = {
  React: Code,
  "Next.js": Zap,
  Vite: Zap,
  TailwindCSS: Layers,
  "Tailwind CSS": Layers,
  Bootstrap: Code,
  TypeScript: Code,
  Java: Code,
  "Spring Boot": Package,
  Python: Code,
  FastAPI: Zap,
  MySQL: Database,
  MongoDB: Database,
  PostgreSQL: Database,
  Git: GitBranch,
  GitHub: Github,
  Docker: Package,
  Railway: Cloud,
  Vercel: Cloud,
  Linux: Terminal,
};

const marqueeSkills = portfolio.skills.flatMap((group) => group.items);

export default function TechStack() {
  return (
    <>
      <div className="technology-marquee" aria-label="Technology stack">
        <div className="marquee-track">
          {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </div>
      <div className="skill-grid">
        {portfolio.skills.map((group, index) => (
          <Reveal key={group.category} className="skill-reveal">
            <article
              className="skill-card"
              style={{ transitionDelay: `${(index % 2) * 80}ms` }}
            >
              <h3><span aria-hidden="true">{group.symbol}</span>{group.category}</h3>
              <div className="skill-pills">
                {group.items.map((skill) => {
                  const Icon = skillIcons[skill] ?? Code;
                  return (
                    <span key={skill}>
                      <Icon aria-hidden="true" />
                      {skill}
                    </span>
                  );
                })}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
