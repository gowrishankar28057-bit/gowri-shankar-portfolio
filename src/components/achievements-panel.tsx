"use client";

import { Award, ChartNoAxesColumnIncreasing, Medal, Star, Trophy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { journey } from "@/config/journey";

const achievementIcons = {
  trophy: Trophy,
  medal: Medal,
  award: Award,
  chart: ChartNoAxesColumnIncreasing,
  star: Star,
};

export function AchievementsPanel() {
  const reduceMotion = useReducedMotion();

  return (
    <aside className="journey-panel achievements-panel" aria-labelledby="achievements-title">
      <div className="journey-panel-heading">
        <span className="journey-icon-tile" aria-hidden="true"><Trophy /></span>
        <h3 id="achievements-title">Achievements</h3>
      </div>
      <ul className="achievement-list">
        {journey.achievements.map((achievement, index) => {
          const Icon = achievementIcons[achievement.icon];
          return (
            <motion.li
              key={achievement.title}
              className="achievement-card"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.055 }}
            >
              <span className="achievement-icon journey-icon-tile" aria-hidden="true"><Icon /></span>
              <div>
                <h4>{achievement.title}</h4>
                {"detail" in achievement && <p>{achievement.detail}</p>}
              </div>
            </motion.li>
          );
        })}
      </ul>
    </aside>
  );
}
