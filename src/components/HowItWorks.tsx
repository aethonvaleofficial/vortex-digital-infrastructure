import { MessageSquare, Compass, Hammer, Rocket } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Share your business',
    desc: 'Tell us what you do, who you serve, and what you need online. No technical knowledge required.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'We design the direction',
    desc: 'We create your website structure, brand style, content plan, and system flow — tailored to your business.',
  },
  {
    number: '03',
    icon: Hammer,
    title: 'We build the digital setup',
    desc: 'Website, contact form, service sections, branding assets, and automation — all built and ready.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'You launch',
    desc: 'Your business gets a polished online presence ready to share with customers and start getting leads.',
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="py-24 bg-dark-section relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-slate-400 text-xs font-semibold tracking-widest uppercase mb-6">
            How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
            From rough idea to{' '}
            <span className="text-gradient">ready-to-launch</span>{' '}
            presence.
          </h2>
          <p className="text-slate-400 text-lg">
            A simple, guided process — no tech knowledge needed.
          </p>
        </div>

        {/* Desktop: horizontal steps */}
        <div className="hidden md:grid md:grid-cols-4 gap-6 mb-8">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="reveal relative" style={{ transitionDelay: `${i * 100}ms` }}>
                {i < STEPS.length - 1 && (
                  <div className="absolute top-10 left-[calc(50%+2.5rem)] right-0 h-px bg-gradient-to-r from-sky-500/40 to-transparent hidden md:block" />
                )}
                <div className="text-center space-y-4">
                  <div className="relative inline-flex">
                    <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center mx-auto group hover:scale-105 transition-transform">
                      <Icon className="w-7 h-7 text-sky-400" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-white text-xs font-bold">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-base mb-2">{step.title}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: vertical steps */}
        <div className="md:hidden space-y-6">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="reveal flex gap-5" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-sky-400" />
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="w-px flex-1 mt-2 bg-gradient-to-b from-sky-500/40 to-transparent" />
                  )}
                </div>
                <div className="pb-6">
                  <p className="text-sky-400 text-xs font-bold tracking-widest uppercase mb-1">Step {i + 1}</p>
                  <p className="text-white font-bold text-lg mb-2">{step.title}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12 reveal">
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-base py-4 px-8"
          >
            See How It Works for Your Business
          </button>
        </div>
      </div>
    </section>
  );
}
