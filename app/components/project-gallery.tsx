"use client";

import Image from "next/image";
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  portfolio,
  type PortfolioProject,
} from "@/data/portfolio";
import Reveal from "./reveal";

const projects = portfolio.projects;
const categories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];

function ProjectLinks({ project }: { project: PortfolioProject }) {
  return (
    <div className="project-links">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          <ExternalLink aria-hidden="true" /> Live site
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          <Github aria-hidden="true" /> GitHub
        </a>
      )}
    </div>
  );
}

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const visibleProjects = projects.filter(
    (project) =>
      activeCategory === "All" || project.category === activeCategory,
  );

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? "filter-active" : ""}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <Reveal key={project.title} className="project-reveal">
            <article className="project-card">
              <button
                type="button"
                className="project-card-trigger"
                onClick={() => setSelectedProject(project)}
                aria-label={`View details for ${project.title}`}
              >
                <div className="project-image">
                  <Image
                    src={project.image}
                    alt={`${project.title} project`}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="project-card-body">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                    {project.tags.length > 4 && (
                      <span>+{project.tags.length - 4}</span>
                    )}
                  </div>
                </div>
              </button>
              <ProjectLinks project={project} />
            </article>
          </Reveal>
        ))}
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <DialogContent className="project-dialog-content">
            <div className="dialog-project-image">
              <Image
                src={selectedProject.image}
                alt={`${selectedProject.title} project`}
                fill
                sizes="(max-width: 800px) 100vw, 800px"
              />
            </div>
            <div className="dialog-project-body">
              <DialogHeader>
                <span className="project-category">{selectedProject.category}</span>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription className="dialog-description">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
              <h4>Technologies</h4>
              <div className="project-tags">
                {selectedProject.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h4>Project links</h4>
              <ProjectLinks project={selectedProject} />
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
