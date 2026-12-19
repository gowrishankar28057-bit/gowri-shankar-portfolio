"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { ChevronDown, CloudUpload, CodeXml, Search, X } from "lucide-react";
import { projectsUnderDeployment, totalProjects } from "@/config/projects";
import type { Project } from "@/types/project";
import { RepositoryCard } from "./repository-card";
import { Reveal } from "./reveal";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Projects");
  const categories = useMemo(
    () => ["All Projects", ...Array.from(new Set(projects.map((project) => project.category))).sort()],
    [projects],
  );
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All Projects" || project.category === category;
      const searchText = [project.name, project.description, project.language].join(" ").toLowerCase();
      return matchesCategory && searchText.includes(term);
    });
  }, [projects, query, category]);

  return (
    <section id="projects" className="section dark-section projects-section" aria-labelledby="projects-heading">
      <div className="section-inner">
        <Reveal className="projects-header">
          <div>
            <h2 className="section-heading" id="projects-heading"><CodeXml aria-hidden="true" />Projects</h2>
            <p className="section-subtitle">Selected engineering projects from my résumé.</p>
          </div>
          <div className="project-controls">
            <div className="search-field">
              <Search size={23} aria-hidden="true" />
              <label htmlFor="project-search" className="sr-only">Search projects</label>
              <input id="project-search" type="search" placeholder="Search projects..." value={query}
                onChange={(event) => setQuery(event.target.value)} />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={18} /></button>
              )}
            </div>
            <div className="select-field">
              <label htmlFor="project-category" className="sr-only">Project category</label>
              <select id="project-category" value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
              <ChevronDown size={21} aria-hidden="true" />
            </div>
          </div>
        </Reveal>
        <div className="repository-grid">
          <AnimatePresence mode="sync">
            {visible.map((project) => <RepositoryCard project={project} key={project.html_url} />)}
          </AnimatePresence>
        </div>
        {visible.length === 0 && (
          <div className="empty-projects">
            <Search aria-hidden="true" />
            <p>No projects match your search.</p>
            <button type="button" onClick={() => { setQuery(""); setCategory("All Projects"); }}>
              Clear filters
            </button>
          </div>
        )}
        <p className="project-count" role="status">
          Showing {visible.length} of {totalProjects} projects{category !== "All Projects" ? ` · ${category}` : ""}
        </p>
        {projectsUnderDeployment > 0 && (
          <p className="deployment-note">
            <CloudUpload size={22} aria-hidden="true" />
            <span>The remaining <strong>{projectsUnderDeployment} projects</strong> are currently under deployment and awaiting upload to GitHub.</span>
          </p>
        )}
      </div>
    </section>
  );
}
