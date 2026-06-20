import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const LINES = [
  '> VORTEX OS v1.0 ··· Initializing Core',
  '> Infrastructure Modules ··· Loading',
  '> Command Center ··· Online',
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function BootSequence({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    LINES.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setVisibleLines((prev) => [...prev, i]);
      }, i * 600));
    });

    const startProgress = setTimeout(() => {
      const duration = 1600;
      const interval = 16;
      const steps = duration / interval;
      let step = 0;

      const prog = setInterval(() => {
        step++;
        setProgress(Math.min((step / steps) * 100, 100));
        if (step >= steps) {
          clearInterval(prog);
          setTimeout(() => setExiting(true), 100);
          setTimeout(onComplete, 700);
        }
      }, interval);

      timers.push(prog as unknown as ReturnType<typeof setTimeout>);
    }, 400);

    timers.push(startProgress);

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot"
          initial={{ opacity: 1 }}
          exit={{
            y: -60,
            opacity: 0,
            transition: { duration: 0.6, ease: EASE },
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            background: '#050509',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: '100%', maxWidth: 480, padding: '0 24px' }}>
            <div style={{ marginBottom: 32 }}>
              {LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={visibleLines.includes(i) ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    color: '#A8B2C8',
                    letterSpacing: '0.1em',
                    marginBottom: 14,
                    lineHeight: 1.4,
                    opacity: visibleLines.includes(i) ? (visibleLines.length > i + 1 ? 0.35 : 1) : 0,
                    transition: 'opacity 0.4s ease',
                  }}
                >
                  {line}
                </motion.div>
              ))}
            </div>

            <div
              style={{
                width: '100%',
                height: 1,
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 1,
                overflow: 'hidden',
              }}
            >
              <motion.div
                style={{
                  height: '100%',
                  width: `${progress}%`,
                  background: '#00E5FF',
                  boxShadow: '0 0 8px rgba(0,229,255,0.6)',
                  transition: 'width 16ms linear',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
