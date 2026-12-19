"use client";

import { BriefcaseBusiness, Building2, CalendarDays, CodeXml, GitFork, UsersRound } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { journey } from "@/config/journey";
import { AchievementsPanel } from "@/components/achievements-panel";
import "./journey.css";
import { Github } from "./brand-icons";

function TimelineGroup({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="timeline-group"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <motion.span
        className="timeline-rail"
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      <span className="timeline-group-icon journey-icon-tile" aria-hidden="true">{icon}</span>
      <h3>{title}</h3>
      <div className="timeline-items">{children}</div>
    </motion.div>
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="section dark-section journey-section" aria-labelledby="experience-title">
      <div className="section-inner">
        <header className="journey-section-heading">
          <h2 id="experience-title"><BriefcaseBusiness aria-hidden="true" />Experience</h2>
          <p>{journey.subtitle}</p>
        </header>
        <div className="journey-columns">
          <div className="journey-panel timeline-panel">
            <TimelineGroup title="Internships" icon={<CodeXml />}>
              {journey.internships.map((internship) => (
                <article className="timeline-row internship-row" key={internship.organisation}>
                  <span className="timeline-row-icon" aria-hidden="true"><Building2 /></span>
                  <div className="timeline-row-copy"><h4>{internship.role}</h4><p>{internship.organisation}</p></div>
                  <span className="journey-date"><CalendarDays aria-hidden="true" />{internship.period}</span>
                </article>
              ))}
            </TimelineGroup>
            <TimelineGroup title="Leadership" icon={<UsersRound />}>
              {journey.leadership.map((leadership) => (
                <article className="timeline-row leadership-row" key={leadership.organisation}>
                  <span className="timeline-row-icon" aria-hidden="true"><UsersRound /></span>
                  <h4>{leadership.role}<span> — {leadership.organisation}</span></h4>
                </article>
              ))}
            </TimelineGroup>
            <TimelineGroup title="Open Source" icon={<Github />}>
              <article className="timeline-row open-source-row">
                <span className="timeline-row-icon" aria-hidden="true"><GitFork /></span>
                <p>{journey.openSource.join(" · ")}</p>
              </article>
            </TimelineGroup>
          </div>
          <AchievementsPanel />
        </div>
      </div>
    </section>
  );
}
