import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, viewportOnce } from "../animations/motionVariants";

export default function SectionHeading({ eyebrow, title, text }) {
  const reduce = useReducedMotion();

  return (
    <motion.header
      className="section-head"
      variants={fadeUp}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={viewportOnce}
    >
      <span className="eyebrow-mono">{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p className="lede">{text}</p> : null}
    </motion.header>
  );
}
