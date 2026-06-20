import { motion } from 'framer-motion';
import NebulaLayer from './NebulaLayer';
import TiltCard from './TiltCard';

const EASE = [0.16, 1, 0.3, 1] as const;

const OLD_PORTFOLIO = [
  {
    name: 'Brew & Bloom Café',
    category: 'Café & Bakery',
    description: 'Website + Branding + Google Profile',
    tags: ['Website', 'Brand', 'Local'],
    image: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'DEPLOYED',
    statusColor: '0,229,255',
  },
  {
    name: 'Apex Learning Hub',
    category: 'Coaching Institute',
    description: 'Website + Content Plan + Lead Automation',
    tags: ['Website', 'Content', 'Automate'],
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'DEPLOYED',
    statusColor: '0,229,255',
  },
  {
    name: 'Forest Studio',
    category: 'Studio / Creative Brand',
    description: 'Website + Brand Direction + Portfolio System',
    tags: ['Website', 'Brand', 'Portfolio'],
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'IN ORBIT',
    statusColor: '139,92,246',
  },
];

const REAL_PROJECTS = [
  {
    name: 'MGM Classes',
    category: 'Coaching & Education',
    description: 'Website + Lead System',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'DEPLOYED',
    statusColor: '0,229,255',
  },
  {
    name: 'MacroLens AI',
    category: 'AI Technology',
    description: 'App Interface + Brand System',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'DEPLOYED',
    statusColor: '0,229,255',
  },
  {
    name: 'Golden Fork',
    category: 'Restaurant',
    description: 'Web + Brand + Content',
    image: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'IN ORBIT',
    statusColor: '139,92,246',
  },
  {
    name: 'VORTEX Command Interface',
    category: 'VORTEX Internal',
    description: 'System Dashboard',
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'INTERNAL',
    statusColor: '168,178,200',
  },
];

export default function MissionLog() {
  return (
    <section id="portfolio" style={{ position: 'relative', background: '#080B14', padding: '128px 0', overflow: 'hidden' }}>
      <NebulaLayer />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }} className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#00E5FF', letterSpacing: '0.12em', marginBottom: 16 }}>
            {'> PORTFOLIO'}
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#E8EDF5', lineHeight: 1.1, marginBottom: 16, margin: '0 0 16px 0' }}>
            Digital systems, designed to feel premium from the first click.
          </h2>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(168,178,200,0.5)', letterSpacing: '0.1em' }}>
            Concept Work — Sample Projects
          </div>
        </motion.div>

        {/* Old Published Portfolio */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24, marginBottom: 64 }}>
          {OLD_PORTFOLIO.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
            >
              <TiltCard
                glowColor={`rgba(${project.statusColor},0.10)`}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16, overflow: 'hidden',
                  cursor: 'pointer',
                  height: '100%',
                }}
              >
                <div style={{ position: 'relative', paddingTop: '56.25%', overflow: 'hidden' }}>
                  <img
                    src={project.image}
                    alt={project.name}
                    style={{
                      position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
                      filter: 'brightness(0.6)',
                      transition: 'transform 0.5s ease',
                    }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,9,0.9) 0%, transparent 60%)' }} />
                  <div style={{
                    position: 'absolute', top: 12, left: 12,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.1em',
                    color: `rgba(${project.statusColor},0.9)`,
                    background: `rgba(${project.statusColor},0.08)`,
                    border: `1px solid rgba(${project.statusColor},0.2)`,
                    borderRadius: 6, padding: '4px 8px',
                  }}>
                    {project.status}
                  </div>
                  <div style={{
                    position: 'absolute', top: 12, right: 12,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.08em',
                    color: '#A8B2C8',
                    background: 'rgba(0,0,0,0.5)',
                    borderRadius: 6, padding: '4px 8px',
                  }}>
                    {project.category}
                  </div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 600, color: '#E8EDF5', marginBottom: 8 }}>
                    {project.name}
                  </h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8B2C8', marginBottom: 12 }}>
                    {project.description}
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {project.tags.map((tag) => (
                      <span key={tag} style={{
                        fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                        color: `rgba(${project.statusColor},0.7)`, letterSpacing: '0.05em',
                        background: `rgba(${project.statusColor},0.06)`,
                        borderRadius: 4, padding: '3px 8px',
                        border: `1px solid rgba(${project.statusColor},0.12)`,
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Real Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ marginBottom: 32 }}
        >
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 600, color: '#E8EDF5', marginBottom: 24 }}>
            VORTEX Mission Log
          </h3>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {REAL_PROJECTS.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
            >
              <TiltCard
                glowColor={`rgba(${project.statusColor},0.08)`}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 12, overflow: 'hidden',
                  height: '100%',
                }}
              >
                <div style={{ position: 'relative', paddingTop: '50%', overflow: 'hidden' }}>
                  <img
                    src={project.image}
                    alt={project.name}
                    style={{
                      position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
                      filter: 'brightness(0.5)',
                    }}
                  />
                  <div style={{
                    position: 'absolute', top: 10, left: 10,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: '0.1em',
                    color: `rgba(${project.statusColor},0.9)`,
                  }}>
                    {project.status}
                  </div>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: '#E8EDF5', marginBottom: 4 }}>
                    {project.name}
                  </h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#A8B2C8' }}>
                    {project.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.32 }}
            style={{
              background: 'rgba(0,229,255,0.03)',
              border: '1px solid rgba(0,229,255,0.1)',
              borderRadius: 12, padding: '24px 20px',
              display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12,
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(0,229,255,0.6)', letterSpacing: '0.12em' }}>
              YOUR MISSION
            </div>
            <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, color: '#E8EDF5', margin: 0 }}>
              Your system could be next.
            </h4>
            <button
              onClick={() => document.getElementById('project-form')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 6,
                background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.25)',
                borderRadius: 6, padding: '8px 14px',
                fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600,
                color: '#E8EDF5', cursor: 'pointer',
              }}
            >
              Initiate Request
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
