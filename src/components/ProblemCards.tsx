import { motion } from 'framer-motion';
import { Globe, Instagram, Mail, MapPin, MessageCircle, Layers } from 'lucide-react';
import NebulaLayer from './NebulaLayer';
import TiltCard from './TiltCard';

const EASE = [0.16, 1, 0.3, 1] as const;

const PROBLEMS = [
  {
    icon: Globe,
    title: 'No professional website',
    description: 'Customers search online before visiting. Without a proper site, they find your competitors instead.',
    glow: '0,229,255',
  },
  {
    icon: Instagram,
    title: 'Weak Instagram branding',
    description: 'Generic posts and inconsistent visuals make your business look smaller than it is.',
    glow: '139,92,246',
  },
  {
    icon: Mail,
    title: 'No proper lead system',
    description: 'Inquiries come in randomly, get missed, and never convert into paying customers.',
    glow: '0,229,255',
  },
  {
    icon: MapPin,
    title: 'Poor Google presence',
    description: 'An incomplete Google Business Profile means losing local searches every single day.',
    glow: '139,92,246',
  },
  {
    icon: MessageCircle,
    title: 'Manual customer handling',
    description: 'Answering the same questions repeatedly instead of letting automation do the work.',
    glow: '0,229,255',
  },
  {
    icon: Layers,
    title: 'No clear service presentation',
    description: "Customers can't quickly understand what you offer, your pricing, or how to book.",
    glow: '139,92,246',
  },
];

export default function ProblemCards() {
  return (
    <section id="problems" style={{ position: 'relative', background: '#050509', padding: '128px 0', overflow: 'hidden' }}>
      <NebulaLayer />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }} className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#EF4444', letterSpacing: '0.12em', marginBottom: 16 }}>
            {'> COMMON PROBLEMS · WHAT IS HOLDING YOU BACK'}
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#E8EDF5', lineHeight: 1.1, margin: 0 }}>
            Is This Your Business Right Now?
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {PROBLEMS.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
            >
              <TiltCard
                glowColor={`rgba(${problem.glow},0.10)`}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: '28px 24px',
                  transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
                  height: '100%',
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `rgba(${problem.glow},0.1)`,
                  border: `1px solid rgba(${problem.glow},0.2)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 16,
                }}>
                  <problem.icon size={22} color={`rgba(${problem.glow},0.9)`} />
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 600, color: '#E8EDF5', marginBottom: 10 }}>
                  {problem.title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8B2C8', lineHeight: 1.6 }}>
                  {problem.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
