import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { fadeUp, staggerGrid, viewportOnce } from "../animations/motionVariants";
import { projects } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import { GitHubIcon } from "./SocialIcons";

function ProjectArtwork({ id }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="400" fill="#160F22" />
      <g opacity="0.12" stroke="#D8C7F7" strokeWidth="1">
        <line x1="0" y1="80" x2="640" y2="80" />
        <line x1="0" y1="160" x2="640" y2="160" />
        <line x1="0" y1="240" x2="640" y2="240" />
        <line x1="0" y1="320" x2="640" y2="320" />
        <line x1="160" y1="0" x2="160" y2="400" />
        <line x1="320" y1="0" x2="320" y2="400" />
        <line x1="480" y1="0" x2="480" y2="400" />
      </g>

      <rect
        x="40"
        y="36"
        width="560"
        height="328"
        rx="10"
        fill="#100B1B"
        stroke="#35204D"
        strokeWidth="1.5"
      />
      <line x1="40" y1="76" x2="600" y2="76" stroke="#35204D" strokeWidth="1" />
      <circle cx="66" cy="56" r="4" fill="#E9BFA8" />
      <circle cx="84" cy="56" r="4" fill="#A78BFA" opacity="0.7" />
      <circle cx="102" cy="56" r="4" fill="#D8C7F7" opacity="0.35" />
      <rect x="462" y="50" width="114" height="12" rx="6" fill="#35204D" />

      {id === "civic" ? (
        <>
          <rect x="64" y="100" width="236" height="240" rx="6" fill="#1B1228" stroke="#35204D" />
          <circle cx="150" cy="186" r="34" fill="#A78BFA" fillOpacity="0.14" stroke="#A78BFA" />
          <circle cx="150" cy="186" r="6" fill="#E9BFA8" />
          <circle cx="228" cy="248" r="22" fill="#E9BFA8" fillOpacity="0.12" stroke="#E9BFA8" />
          <circle cx="228" cy="248" r="5" fill="#E9BFA8" />
          <path d="M150 186 L228 248" stroke="#D8C7F7" strokeDasharray="4 4" opacity="0.45" />

          <rect x="320" y="100" width="256" height="70" rx="6" fill="#1B1228" stroke="#A78BFA" strokeOpacity="0.45" />
          <rect x="340" y="118" width="126" height="10" rx="5" fill="#F5EFFA" fillOpacity="0.86" />
          <rect x="340" y="140" width="190" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.45" />

          <rect x="320" y="186" width="256" height="70" rx="6" fill="#1B1228" stroke="#35204D" />
          <rect x="340" y="204" width="144" height="10" rx="5" fill="#E9BFA8" fillOpacity="0.85" />
          <rect x="340" y="226" width="170" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.35" />

          <rect x="320" y="272" width="256" height="68" rx="6" fill="#1B1228" stroke="#35204D" />
          <rect x="340" y="290" width="96" height="10" rx="5" fill="#A78BFA" />
          <rect x="340" y="312" width="196" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.35" />
        </>
      ) : null}

      {id === "hospital" ? (
        <>
          <rect x="64" y="100" width="158" height="90" rx="6" fill="#1B1228" stroke="#35204D" />
          <rect x="240" y="100" width="158" height="90" rx="6" fill="#1B1228" stroke="#A78BFA" strokeOpacity="0.45" />
          <rect x="416" y="100" width="160" height="90" rx="6" fill="#1B1228" stroke="#35204D" />
          <rect x="84" y="124" width="66" height="11" rx="5" fill="#E9BFA8" />
          <rect x="84" y="148" width="98" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.45" />
          <rect x="260" y="124" width="74" height="11" rx="5" fill="#A78BFA" />
          <rect x="260" y="148" width="104" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.45" />
          <rect x="436" y="124" width="58" height="11" rx="5" fill="#F5EFFA" fillOpacity="0.82" />
          <rect x="436" y="148" width="108" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.45" />

          <rect x="64" y="210" width="512" height="130" rx="6" fill="#1B1228" stroke="#35204D" />
          <line x1="64" y1="252" x2="576" y2="252" stroke="#35204D" />
          <line x1="64" y1="294" x2="576" y2="294" stroke="#35204D" />
          <rect x="84" y="226" width="160" height="10" rx="5" fill="#F5EFFA" fillOpacity="0.85" />
          <rect x="472" y="222" width="84" height="18" rx="9" fill="#A78BFA" fillOpacity="0.28" />
          <rect x="84" y="268" width="196" height="10" rx="5" fill="#D8C7F7" fillOpacity="0.65" />
          <rect x="472" y="264" width="84" height="18" rx="9" fill="#E9BFA8" fillOpacity="0.26" />
          <rect x="84" y="310" width="134" height="10" rx="5" fill="#D8C7F7" fillOpacity="0.45" />
        </>
      ) : null}

      {id === "leave" ? (
        <>
          <rect x="64" y="100" width="316" height="240" rx="6" fill="#1B1228" stroke="#35204D" />
          <rect x="86" y="124" width="272" height="22" rx="4" fill="#35204D" />
          <rect x="86" y="164" width="218" height="12" rx="4" fill="#A78BFA" fillOpacity="0.42" />
          <rect x="86" y="196" width="248" height="12" rx="4" fill="#D8C7F7" fillOpacity="0.18" />
          <rect x="86" y="228" width="188" height="12" rx="4" fill="#E9BFA8" fillOpacity="0.45" />
          <rect x="86" y="260" width="228" height="12" rx="4" fill="#D8C7F7" fillOpacity="0.18" />
          <rect x="86" y="292" width="150" height="12" rx="4" fill="#A78BFA" fillOpacity="0.3" />

          <rect x="400" y="100" width="176" height="110" rx="6" fill="#1B1228" stroke="#E9BFA8" strokeOpacity="0.45" />
          <rect x="422" y="130" width="86" height="12" rx="6" fill="#E9BFA8" />
          <rect x="422" y="156" width="126" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.45" />

          <rect x="400" y="230" width="176" height="110" rx="6" fill="#1B1228" stroke="#35204D" />
          <rect x="422" y="260" width="98" height="12" rx="6" fill="#A78BFA" />
          <rect x="422" y="286" width="118" height="8" rx="4" fill="#D8C7F7" fillOpacity="0.45" />
        </>
      ) : null}
    </svg>
  );
}

export default function Projects() {
  const reduce = useReducedMotion();

  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Full-stack Java applications."
          text="Systems built with Spring Boot, Hibernate, JPA, JSP/Servlets, MySQL, and React.js."
        />

        <motion.div
          className="projects-compact-grid"
          variants={staggerGrid}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          {projects.map((project) => (
            <motion.article key={project.id} className="project-card-clean" variants={fadeUp}>
              <div className="project-preview-box">
                <ProjectArtwork id={project.id} />
                <span className="project-status-pill">{project.period}</span>
              </div>

              <div className="project-card-body">
                <h3>{project.name}</h3>
                <p className="project-summary">{project.description}</p>

                <ul className="project-bullets">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <ul className="skill-tag-list" aria-label={`${project.name} technologies`}>
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-links-row">
                  {project.github ? (
                    <a
                      className="btn-outline btn-compact"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GitHubIcon size={15} />
                      GitHub
                    </a>
                  ) : (
                    <span className="project-in-dev">{project.status}</span>
                  )}

                  {project.demo ? (
                    <a
                      className="btn-champagne btn-compact"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
