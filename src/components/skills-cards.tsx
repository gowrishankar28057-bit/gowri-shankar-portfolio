import { BrainCircuit, Layers, LaptopMinimal, Wrench } from "lucide-react";
import { skills, capabilities } from "@/config/skills";
import { Reveal } from "./reveal";

const icons = { development: LaptopMinimal, brain: BrainCircuit, research: Layers, tools: Wrench };

export function SkillsCards() {
  return <><div className="skills-grid">{skills.map((skill, index) => {
    const Icon = icons[skill.icon];
    return <Reveal className="skill-card glow-card" delay={index * 0.07} key={skill.title}><div className="skill-heading"><Icon aria-hidden="true" /><div><h3>{skill.title}</h3><p>{skill.description}</p></div></div><ul className="skill-tags">{skill.items.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>;
  })}</div><p className="capabilities">{capabilities.map((item) => <span key={item}>{item}</span>)}</p></>;
}
