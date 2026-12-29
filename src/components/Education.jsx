import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerGrid, viewportOnce } from "../animations/motionVariants";
import { certifications, education } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Education() {
  const reduce = useReducedMotion();

  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading
          eyebrow="Education"
          title="Academic background & certifications."
        />

        <motion.div
          className="edu-compact-grid"
          variants={staggerGrid}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          {education.map((item) => (
            <motion.article key={item.id} className="edu-card-clean" variants={fadeUp}>
              <span className="edu-period">{item.period}</span>
              <h3>{item.degree}</h3>
              <p className="edu-school">{item.school}</p>
              {item.detail ? <p className="edu-detail">{item.detail}</p> : null}
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="cert-compact-block"
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          <span className="eyebrow-mono">Certifications &amp; Training</span>
          <ul className="cert-rows">
            {certifications.map((cert) => (
              <li key={cert.id}>
                <strong>{cert.title}</strong>
                <span>{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
