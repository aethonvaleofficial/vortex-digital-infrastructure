import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PortalRingProps {
  isEntering: boolean;
}

export default function PortalRing({ isEntering }: PortalRingProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  const ringVariants = {
    initial: { scale: 1, opacity: 1 },
    exit: {
      scale: 3,
      opacity: 0,
      transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      variants={ringVariants}
      initial="initial"
      animate={isEntering ? 'exit' : 'initial'}
      style={{ zIndex: 3, pointerEvents: 'none' }}
    >
      {/* Outer Ring */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full border border-sky-500/30 hidden sm:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ opacity: 0.6 }}
      />
      {/* Middle Ring */}
      <motion.div
        className="absolute w-[360px] h-[360px] rounded-full border border-violet-500/30 hidden sm:block"
        animate={{ rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        style={{ opacity: 0.7 }}
      />
      {/* Inner Ring - always visible */}
      <motion.div
        className="absolute w-[220px] h-[220px] rounded-full border-2 border-sky-400/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        style={{ opacity: 0.8 }}
      />
    </motion.div>
  );
}
