import Image from "next/image";
import { CodeXml, Landmark, MapPin } from "lucide-react";
import { personal } from "@/config/personal";
import { StatsCards } from "./stats-cards";
import { SkillsCards } from "./skills-cards";
import { Reveal } from "./reveal";

export function AboutSection() {
  return <section id="about" className="about-section section" aria-label="Education and skills"><Image src="/images/about-background.webp" alt="" fill sizes="100vw" className="about-background" /><div className="about-shade" /><div className="section-inner about-inner"><div className="about-overview"><Reveal className="education"><Landmark className="college-icon" aria-hidden="true" /><div><h2>{personal.education.college}</h2><p className="college-location"><MapPin size={23} aria-hidden="true" />{personal.education.location}</p><p className="college-degree">{personal.education.degree}</p><p className="college-years">{personal.education.years}</p></div></Reveal><StatsCards /></div><div className="section-rule" /><div className="skills-title"><CodeXml aria-hidden="true" /><h2>Skills</h2><span /></div><SkillsCards /></div></section>;
}
