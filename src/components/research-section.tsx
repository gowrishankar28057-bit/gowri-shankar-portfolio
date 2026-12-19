"use client";

import { Award, BookOpen, Building2, CalendarDays, CodeXml, ExternalLink, Files, FileText, FlaskConical, Layers3, Shield } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { research, type ResearchWork } from "@/config/research";
import "./journey.css";

const statIcons = { paper: FileText, patent: Award, research: FlaskConical };

function ResearchCard({ work, index }: { work: ResearchWork; index: number }) {
  const reduceMotion = useReducedMotion();
  const Icon = work.kind === "patent" ? Shield : Files;
  const kind = work.kind === "patent" ? "Patent" : "Research Paper";

  return (
    <motion.article
      className="research-card"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.1 }}
    >
      <div className="research-card-emblem" aria-hidden="true"><Icon />{work.kind === "patent" && <span>P</span>}</div>
      <div className="research-card-copy">
        <span className="research-status research-type">{kind} — {work.status}</span>
        <h3>{work.title || work.publicLabel}</h3>
        <p>{work.abstract || work.description}</p>
        {work.authors.length > 0 && <p className="research-authors">{work.authors.join(", ")}</p>}
        {work.publicationUrl && (
          <a className="research-publication-link" href={work.publicationUrl} target="_blank" rel="noreferrer">View publication<ExternalLink aria-hidden="true" /></a>
        )}
      </div>
      <dl className="research-metadata">
        <div><CalendarDays aria-hidden="true" /><dt>Status:</dt><dd><span className="research-status">{work.status}</span></dd></div>
        {work.applicationType && <div><Building2 aria-hidden="true" /><dt>Application Type:</dt><dd>{work.applicationType}</dd></div>}
        {work.journal && <div><BookOpen aria-hidden="true" /><dt>Journal:</dt><dd>{work.journal}</dd></div>}
        {work.domain && <div><CodeXml aria-hidden="true" /><dt>Domain:</dt><dd>{work.domain}</dd></div>}
      </dl>
    </motion.article>
  );
}

export function ResearchSection() {
  return (
    <section id="research" className="section dark-section journey-section research-section" aria-labelledby="research-title">
      <div className="section-inner">
        <header className="research-header">
          <div className="journey-section-heading">
            <h2 id="research-title"><Layers3 aria-hidden="true" />Research</h2>
            <p>{research.subtitle}</p>
          </div>
          <div className="research-statistics" aria-label="Research overview">
            {research.statistics.map((stat) => {
              const Icon = statIcons[stat.icon];
              return <div className="research-stat" key={stat.label}><span className="journey-icon-tile" aria-hidden="true"><Icon /></span><div><strong>{stat.value}</strong><span>{stat.label}</span></div></div>;
            })}
          </div>
        </header>
        <div className="research-cards">
          {research.works.map((work, index) => <ResearchCard work={work} index={index} key={work.kind} />)}
        </div>
      </div>
    </section>
  );
}
