import type { Metadata } from "next";
import { ProjectsSection } from "@/components/projects-section";
import { projects } from "@/config/projects";

export const metadata: Metadata = { title: "Projects | Gowri Shankar M" };
export default function Projects() { return <ProjectsSection projects={projects} />; }
