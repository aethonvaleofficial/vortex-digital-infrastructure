import { Zap, Instagram, Mail, ArrowRight } from 'lucide-react';

const SERVICE_LINKS = [
  { label: 'VORTEX Web', href: '#services' },
  { label: 'VORTEX Brand', href: '#services' },
  { label: 'VORTEX Content', href: '#services' },
  { label: 'VORTEX Local', href: '#services' },
  { label: 'VORTEX Automate', href: '#services' },
  { label: 'VORTEX Command', href: '#services' },
];

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060d1a] border-t border-white/5">
      {/* CTA band */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-bold text-2xl mb-2">Ready to launch your project?</h3>
              <p className="text-slate-400 text-sm">Share your idea and we'll build the digital presence your business deserves.</p>
            </div>
            <button
              onClick={() => handleNav('#contact')}
              className="btn-primary shrink-0"
            >
              Launch Your Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">VORTEX</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              A premium digital launch studio that turns business ideas into websites, brand systems, AI marketing flows, and automation-ready online presence.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Services</p>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Start a Project</p>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Share your business idea and we'll build you a complete digital presence.
            </p>
            <button
              onClick={() => handleNav('#contact')}
              className="text-sky-400 hover:text-sky-300 text-sm font-semibold flex items-center gap-1.5 transition-colors"
            >
              Get in touch
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Project VORTEX. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Engineered by{' '}
            <span className="text-slate-300 font-semibold tracking-wider">AETHON</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
