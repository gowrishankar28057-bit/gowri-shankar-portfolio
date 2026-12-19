import type { Project } from "@/types/project";

export const projectsUnderDeployment = 16;

/**
 * Curated from Gowri's supplied resume. These links are maintained manually;
 * the portfolio never imports repositories or calls the GitHub API.
 * Add or reorder confirmed projects here without changing the UI.
 */
export const projects: Project[] = [
  {
    id: "bluegrid",
    name: "BlueGrid",
    html_url: "https://github.com/gowrishankar28057-bit/bluegrid-2.0",
    description: "Hybrid Renewable Energy Optimisation Platform",
    language: null,
    visibility: "public",
    category: "Energy",
    fork: false,
    featured: true,
    source: "manual",
  },
  {
    id: "niyamnetra",
    name: "NIYAMNETRA",
    html_url: "https://github.com/gowrishankar28057-bit/NIYAMNETRA",
    description: "Intelligent Regulatory Compliance System",
    language: null,
    visibility: "public",
    category: "AI & ML",
    fork: false,
    featured: true,
    source: "manual",
  },
  {
    id: "silent-voice",
    name: "Silent Voice",
    html_url: "https://github.com/gowrishankar28057-bit/Silent-Voice",
    description: "Adaptive Non-Verbal Pain Assessment System",
    language: null,
    visibility: "public",
    category: "AI & ML",
    fork: false,
    featured: true,
    source: "manual",
  },
  {
    id: "procognito",
    name: "PROCOGNITO",
    html_url: "https://github.com/gowrishankar28057-bit/P-R-O-C-O-G-N-I-T-O",
    description: "Database Privacy and Security System",
    language: null,
    visibility: "public",
    category: "Security",
    fork: false,
    featured: true,
    source: "manual",
  },
];

export const totalProjects = projects.length + projectsUnderDeployment;
