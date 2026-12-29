export const easeStandard = [0.22, 1, 0.36, 1];

export const viewportOnce = { once: true, amount: 0.15 };

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeStandard },
  },
};

export const heroReveal = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: easeStandard },
  },
};

export const imageReveal = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.58, delay: 0.08, ease: easeStandard },
  },
};

export const staggerGrid = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

export const textReveal = {
  hidden: { y: "105%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.72, ease: easeStandard },
  },
};

export const imageMaskReveal = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.6 },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    transition: { duration: 0.85, ease: easeStandard },
  },
};

export const ruleReveal = {
  hidden: { scaleX: 0, originX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.7, ease: easeStandard },
  },
};
