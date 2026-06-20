export const fadeUp = {
  initial: { opacity: 0, y: 40, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
};

export const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export const cardHover = {
  whileHover: {
    y: -8,
    transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] },
  },
};

export const portalExit = {
  exit: {
    scale: 2.5,
    opacity: 0,
    filter: 'blur(8px)',
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
};

export const slideInLeft = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
};
