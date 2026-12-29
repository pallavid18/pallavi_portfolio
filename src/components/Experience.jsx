import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerGrid, viewportOnce } from "../animations/motionVariants";
import { experience } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const reduce = useReducedMotion();

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Internships & applied engineering."
          text="Practical delivery at Botmakers Pvt. Ltd. and full-stack Java development at Cravita Technologies."
        />

        <motion.ol
          className="exp-compact-timeline"
          variants={staggerGrid}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          {experience.map((item) => {
            const context = [
              item.company,
              item.location,
              item.project ? `Project: ${item.project}` : null,
            ]
              .filter(Boolean)
              .join(" · ");

            return (
              <motion.li key={item.id} className="exp-compact-item" variants={fadeUp}>
                <div className="exp-date-col">
                  <span className="exp-period">{item.period}</span>
                  <span className="exp-type">{item.type}</span>
                </div>

                <div className="exp-body-col">
                  <h3>{item.title}</h3>
                  <p className="exp-company">{context}</p>
                  <ul className="exp-bullets">
                    {item.responsibilities.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="skill-tag-list" style={{ marginTop: "12px" }}>
                    {item.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
