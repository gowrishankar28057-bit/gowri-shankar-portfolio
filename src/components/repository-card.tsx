"use client";

import { BookMarked } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/types/project";

export function RepositoryCard({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  return <motion.a layout={!reduced} initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: reduced ? 1 : 0.97 }} transition={{ duration: 0.2 }} className="repository-card" href={project.html_url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name}, ${project.visibility} repository on GitHub`} title={project.description || project.name}><BookMarked aria-hidden="true" /><span className="repository-name">{project.name}</span><span className="visibility-badge">{project.visibility}</span></motion.a>;
}
