import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import {
  heroReveal,
  imageMaskReveal,
  ruleReveal,
  staggerGrid,
  textReveal,
} from "../animations/motionVariants";
import { profile } from "../data/portfolioData";
import { scrollToSection } from "./Navbar";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={staggerGrid}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
        >
          <motion.p className="hero-kicker" variants={heroReveal}>
            {profile.location} · {profile.subtitle}
          </motion.p>

          <h1 className="hero-title">
            <span className="mask-line">
              <motion.span className="mask-block" variants={textReveal}>
                I turn complex problems
              </motion.span>
            </span>
            <span className="mask-line">
              <motion.span className="mask-block" variants={textReveal}>
                into <em className="hero-accent">working software.</em>
              </motion.span>
            </span>
          </h1>

          <motion.div className="hero-rule" variants={ruleReveal} aria-hidden="true" />

          <motion.p className="hero-copy" variants={heroReveal}>
            {profile.heroIntro}
          </motion.p>

          <motion.div className="hero-actions" variants={heroReveal}>
            <button
              className="btn-champagne"
              type="button"
              onClick={() => scrollToSection("projects")}
            >
              Explore Projects
              <ArrowRight size={15} aria-hidden="true" />
            </button>

            <a className="btn-outline" href={profile.resume} download>
              <Download size={15} aria-hidden="true" />
              Resume PDF
            </a>

            <div className="hero-socials">
              <a
                className="minimal-icon-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                className="minimal-icon-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={17} />
              </a>
            </div>
          </motion.div>

          <motion.ul className="hero-tech-list" variants={heroReveal} aria-label="Core technologies">
            {profile.heroStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="hero-portrait-col">
          <div className="arch-frame-wrap">
            <div className="arch-offset-border" aria-hidden="true" />
            <motion.div
              className="arch-image-box"
              variants={imageMaskReveal}
              initial={reduce ? false : "hidden"}
              animate={reduce ? undefined : "show"}
            >
              <img src={profile.portrait} alt="Pallavi Dhope — Java Full-Stack Developer" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
