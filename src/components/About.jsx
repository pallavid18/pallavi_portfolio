import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, viewportOnce } from "../animations/motionVariants";
import { about } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function About() {
  const reduce = useReducedMotion();

  return (
    <div className="about-wrap">
      <SectionHeading eyebrow="About & Skills" title={about.heading} />

      <motion.div
        className="about-compact-grid"
        variants={fadeUp}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={viewportOnce}
      >
        <div className="about-copy-col">
          <p>{about.story}</p>
          <p className="about-approach">{about.approach}</p>
        </div>

        <ol className="journey-compact">
          {about.journey.map((step) => (
            <li key={step.year}>
              <span className="journey-year">{step.year}</span>
              <div>
                <strong>{step.label}</strong>
                <span>{step.detail}</span>
              </div>
            </li>
          ))}
        </ol>
      </motion.div>
    </div>
  );
}
