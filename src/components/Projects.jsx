import { useState } from "react";
import ProjectModal from "./ProjectModal";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Personal Portfolio Website",
      description:
        "An interactive, responsive developer portfolio featuring animated stats, project & certificate modals, mini-projects showcase, timeline, and an EmailJS-powered contact form.",
      technologies: ["React", "Vite", "JavaScript", "CSS", "Framer Motion", "EmailJS"],
      github: "https://github.com/narendradodke/my-portfolio",
      demo: "https://my-portfolio-ecru-mu-86.vercel.app/",
      image: "/portfolio.png",
      accent: "cyan",
    },
    {
      title: " Photography Studio Website",
      description:
        "A luxury, cinematic photography studio web app (LensFrame) with dark/light mode, filterable portfolio gallery, album & reels showcase, and a full-stack booking system backed by FastAPI and SQLite.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "FastAPI", "Python", "SQLite"],
      github: "https://github.com/narendradodke/photography-website",
      demo: "https://photography-website-six-murex.vercel.app/",
      image: "/photography.png",
      accent: "amber",
    },
    {
      title: "Luxora — Luxury Jewellery Store",
      description:
        "A full-stack luxury jewellery e-commerce platform with a filterable product catalog, bespoke consultation booking, Zustand cart management, Prisma database, and JWT authentication.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Zustand", "Framer Motion", "JWT"],
      github: "https://github.com/narendradodke/jewellery",
      demo: "#",
      image: "/jewellery.png",
      accent: "pink",
    },
    {
      title: "DevLens — Developer Toolkit",
      description:
        "A privacy-first, 100% in-browser developer toolkit featuring JSON Studio, JWT Inspector, Web Worker-isolated Regex Playground, JSON Diff, Encode/Decode Lab, and Recipe Manager with zero telemetry.",
      technologies: ["React", "Vite", "Tailwind CSS", "React Router", "Web Workers", "Vitest"],
      github: "https://github.com/narendradodke/devlens",
      demo: "#",
      image: "/Devlens.png",
      accent: "purple",
    },
  ];

  return (
    <>
      <section id="projects" className="projects-section animate-on-scroll">
        <div className="scroll-reveal-right">
          <p className="section-subtitle">My Recent Work</p>
          <h2>My Projects</h2>
        </div>

        <div className="projects-horizontal-container">
          {projects.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                className={`project-card-horizontal ${isEven ? "row-reverse" : ""} accent-${project.accent} scroll-reveal-right`}
                key={project.title}
                style={{ transitionDelay: `${index * 0.15}s` }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Image Panel */}
                <div className="project-image-panel">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img-preview"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="image-overlay-glow"></div>
                </div>

                {/* Content Panel */}
                <div className="project-content-panel">
                  <span className="project-number-badge">0{index + 1}</span>

                  <h3 className="project-title-heading">{project.title}</h3>

                  <p className="project-desc-text">{project.description}</p>

                  <div className="project-tech-badges">
                    {project.technologies.map((tech) => (
                      <span className="project-tech-chip-v2" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-action-buttons">
                    <a
                      href={project.demo}
                      target={project.demo !== "#" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="project-btn-v2 view-live-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.demo === "#") e.preventDefault();
                      }}
                    >
                      <FaExternalLinkAlt /> View Live
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn-v2 source-code-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaGithub /> Source Code
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default Projects;