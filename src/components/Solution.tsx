import { Globe, Palette, FileText, Zap, MapPin } from 'lucide-react';

const SERVICES = [
  {
    icon: Globe,
    name: 'Website Build',
    color: 'bg-sky-500',
    items: ['One-page or multi-section site', 'Contact form', 'WhatsApp button', 'Location & service details'],
  },
  {
    icon: Palette,
    name: 'Brand System',
    color: 'bg-emerald-500',
    items: ['Visual direction', 'Colors & typography', 'Instagram look', 'Business identity polish'],
  },
  {
    icon: FileText,
    name: 'AI Marketing Flow',
    color: 'bg-orange-500',
    items: ['Captions & post ideas', 'Reels scripts', 'Campaign copy', 'Offer messaging'],
  },
  {
    icon: Zap,
    name: 'Lead & Automation',
    color: 'bg-rose-500',
    items: ['Contact form', 'Google Sheet capture', 'Email notification', 'WhatsApp flow'],
  },
  {
    icon: MapPin,
    name: 'Google Profile',
    color: 'bg-blue-500',
    items: ['Business description', 'Services & timings', 'Photos guidance', 'Review reply templates'],
  },
];

export default function Solution() {
  return (
    <section className="py-24 bg-white" id="services-overview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-200 bg-sky-50 text-sky-600 text-xs font-semibold tracking-widest uppercase mb-6">
            The Solution
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            One system for your website,{' '}
            <span className="text-gradient-dark">brand, leads,</span>{' '}
            and growth.
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Everything your business needs to look premium online — website, branding, content, automation, and local presence — all in one place.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.name}
                className="reveal bg-white rounded-2xl p-7 border border-slate-100 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`w-11 h-11 ${service.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-slate-900 font-bold text-lg mb-4">{service.name}</h3>
                <ul className="space-y-2.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-slate-500 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* CTA card */}
          <div className="reveal bg-gradient-to-br from-[#0a0f1e] to-[#0d1a35] rounded-2xl p-7 flex flex-col justify-between" style={{ transitionDelay: '400ms' }}>
            <div>
              <p className="text-sky-400 text-xs font-semibold tracking-widest uppercase mb-3">Complete System</p>
              <h3 className="text-white font-bold text-lg mb-3">VORTEX Command</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                All five services bundled into one premium digital launch setup for your business.
              </p>
            </div>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 btn-primary justify-center text-sm"
            >
              Build My System
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
