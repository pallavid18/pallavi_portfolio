import { motion, useReducedMotion } from "framer-motion";
import { Code2, Database, Layout, Server, Wrench } from "lucide-react";
import { fadeUp, staggerGrid, viewportOnce } from "../animations/motionVariants";
import { skillGroups } from "../data/portfolioData";

const iconByGroup = {
  backend: Server,
  frontend: Layout,
  database: Database,
  languages: Code2,
  tools: Wrench,
};

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <div className="skills-block">
      <div className="skills-block-head">
        <span className="eyebrow-mono">Technical Stack</span>
      </div>

      <motion.div
        className="skills-compact-grid"
        variants={staggerGrid}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={viewportOnce}
      >
        {skillGroups.map((group) => {
          const Icon = iconByGroup[group.id] || Code2;
          return (
            <motion.article key={group.id} className="skill-card-compact" variants={fadeUp}>
              <div className="skill-card-head">
                <span className="skill-icon-box" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-tag-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </motion.div>
    </div>
  );
}
