import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useMouseTilt } from '../hooks/useMouseTilt';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export default function GlassCard({ children, className = '', hoverable = true, onClick }: GlassCardProps) {
  const tiltRef = useMouseTilt(hoverable);

  return (
    <motion.div
      ref={tiltRef}
      className={`glass-card ${hoverable ? 'hover:scale-105' : ''} ${className}`}
      onClick={onClick}
      whileHover={hoverable ? { y: -8, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] } } : {}}
    >
      {children}
    </motion.div>
  );
}
