import { Mail } from "lucide-react";
import { Github, Linkedin } from "./brand-icons";
import { personal } from "@/config/personal";
import { Reveal } from "./reveal";

export function ContactPanel() {
  return <section id="contact" className="contact-section dark-section" aria-labelledby="contact-heading"><Reveal className="section-inner contact-inner"><div><h2 id="contact-heading" className="section-heading"><Mail aria-hidden="true" />Contact</h2><p className="section-subtitle">Let’s connect.</p></div><div className="contact-options"><a href={`mailto:${personal.email}`}><Mail aria-hidden="true" /><span>{personal.email}</span></a><a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /><span>LinkedIn</span></a><a href={personal.socials.github} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" /><span>GitHub</span></a></div></Reveal></section>;
}
