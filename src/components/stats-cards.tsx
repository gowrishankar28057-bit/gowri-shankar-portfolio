"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { CodeXml, Trophy, FileText } from "lucide-react";
import { personal } from "@/config/personal";

function StatCard({ value, suffix, label, icon }: (typeof personal.stats)[number]) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(value);
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, { duration: 1, onUpdate: (latest) => setDisplay(Math.round(latest)) });
    return () => controls.stop();
  }, [inView, value, reduced]);
  const Icon = icon === "code" ? CodeXml : icon === "trophy" ? Trophy : FileText;
  return <article ref={ref} className="stat-card glow-card" aria-label={`${value}${suffix} ${label}`}><Icon aria-hidden="true" /><strong aria-hidden="true">{display}{suffix}</strong><span aria-hidden="true">{label}</span></article>;
}

export function StatsCards() { return <div className="stats-grid">{personal.stats.map((stat) => <StatCard key={stat.label} {...stat} />)}</div>; }
