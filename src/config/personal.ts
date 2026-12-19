import { projects, projectsUnderDeployment } from "./projects";

export const personal = {
  name: "Gowri Shankar M",
  identity: ["Engineer", "AI/ML Developer", "Research-Driven Innovator"],
  email: "gowrishankar28057@gmail.com",
  portrait: "/images/gowri-shankar.png",
  resume: "/documents/Gowri-Shankar-M-Resume.pdf",
  education: {
    college: "St. Joseph’s College of Engineering",
    location: "Chennai, Tamil Nadu",
    degree: "B.E. Electronics and Communication Engineering",
    years: "2025–2029",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/gowri-shankar-m-355748390/",
    github: "https://github.com/gowrishankar28057-bit",
    researchgate: null as string | null,
  },
  stats: [
    { value: projects.length + projectsUnderDeployment, suffix: "", label: "Projects", icon: "code" },
    { value: 28, suffix: "+", label: "Hackathons Attended", icon: "trophy" },
    { value: 6, suffix: "", label: "Hackathons Won", icon: "trophy" },
    { value: 1, suffix: "", label: "Research Paper", icon: "paper" },
  ],
} as const;

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
] as const;
