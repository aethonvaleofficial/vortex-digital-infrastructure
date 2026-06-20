import { useState } from 'react';
import { Globe, Palette, FileText, Zap, MapPin, Package, ArrowRight, Clock, DollarSign, Users, Check } from 'lucide-react';

const SERVICES = [
  {
    id: 'web',
    icon: Globe,
    name: 'VORTEX Web',
    tagline: 'Premium business website',
    color: 'from-sky-500 to-cyan-500',
    cta: 'Build My Website',
    preview: {
      title: 'A website that works for your business 24/7',
      description: 'A clean, mobile-first website that shows what you do, who you serve, and how customers can reach you — optimized for trust and action.',
      includes: [
        'Custom one-page or multi-section website',
        'Hero section with your pitch',
        'Services or menu section',
        'Gallery or portfolio section',
        'Contact form with WhatsApp button',
        'Google Maps integration',
        'Basic SEO structure',
      ],
      audience: 'Cafés, salons, gyms, clinics, coaching institutes, hotels',
      timeline: '5–10 business days',
      price: '₹4,999 – ₹9,999',
    },
  },
  {
    id: 'brand',
    icon: Palette,
    name: 'VORTEX Brand',
    tagline: 'Visual identity system',
    color: 'from-emerald-500 to-teal-500',
    cta: 'Design My Brand',
    preview: {
      title: 'A brand that looks premium everywhere',
      description: 'A consistent visual identity that makes your business recognizable — from your Instagram feed to your website to your WhatsApp profile.',
      includes: [
        'Color palette selection',
        'Typography pair recommendation',
        'Logo direction and placement',
        'Instagram bio + highlight cover design',
        'Business card template',
        'Social media post template (3 variants)',
        'Brand guidelines document',
      ],
      audience: 'Creators, D2C brands, coaches, freelancers, small businesses',
      timeline: '4–7 business days',
      price: '₹2,999 – ₹5,999',
    },
  },
  {
    id: 'content',
    icon: FileText,
    name: 'VORTEX Content',
    tagline: 'AI-powered content plan',
    color: 'from-orange-500 to-amber-500',
    cta: 'Plan My Content',
    preview: {
      title: 'Content that sounds like you, at scale',
      description: 'AI-assisted content strategy tailored to your business — so your Instagram, WhatsApp, and website always sound polished and on-brand.',
      includes: [
        '15 caption ideas for Instagram',
        '5 Reels script outlines',
        '2 offer/campaign copy blocks',
        '1-month content calendar template',
        'Hashtag strategy',
        'WhatsApp broadcast copy (2 messages)',
        'Bio copywriting',
      ],
      audience: 'Businesses with active Instagram, creators, D2C sellers',
      timeline: '3–5 business days',
      price: '₹1,999 – ₹3,999',
    },
  },
  {
    id: 'local',
    icon: MapPin,
    name: 'VORTEX Local',
    tagline: 'Google Business Profile',
    color: 'from-blue-500 to-sky-500',
    cta: 'Improve My Local Presence',
    preview: {
      title: 'Show up when local customers search',
      description: 'A complete Google Business Profile setup that puts your business in front of customers searching for your services nearby.',
      includes: [
        'Business description rewrite',
        'Service listing with descriptions',
        'Opening hours & contact setup',
        'Photo upload guidance',
        'Review reply templates (5)',
        'Post strategy for Google',
        'Keyword-optimized business name',
      ],
      audience: 'Any local business with physical or service-area presence',
      timeline: '2–4 business days',
      price: '₹999 – ₹2,499',
    },
  },
  {
    id: 'automate',
    icon: Zap,
    name: 'VORTEX Automate',
    tagline: 'Lead capture & follow-up',
    color: 'from-rose-500 to-pink-500',
    cta: 'Automate My Leads',
    preview: {
      title: 'Never miss a lead again',
      description: 'A simple automation system that captures every inquiry, saves it to a spreadsheet, and notifies you on WhatsApp or email instantly.',
      includes: [
        'Custom contact form',
        'Google Sheets lead capture',
        'Email notification on new lead',
        'WhatsApp notification setup',
        'Basic follow-up message template',
        'Lead status tracking sheet',
        'Integration walkthrough',
      ],
      audience: 'Businesses getting inquiries from multiple sources',
      timeline: '3–6 business days',
      price: '₹2,499 – ₹4,999',
    },
  },
  {
    id: 'command',
    icon: Package,
    name: 'VORTEX Command',
    tagline: 'The complete digital system',
    color: 'from-slate-600 to-slate-800',
    cta: 'Build My System',
    preview: {
      title: 'Everything your business needs to launch online',
      description: 'The full VORTEX system — website, branding, content, local presence, and automation — delivered as a complete, ready-to-launch digital package.',
      includes: [
        'Everything in VORTEX Web',
        'Everything in VORTEX Brand',
        'Everything in VORTEX Content',
        'Everything in VORTEX Local',
        'Everything in VORTEX Automate',
        'Launch copy for all platforms',
        'Priority delivery & support',
      ],
      audience: 'Businesses launching fresh or doing a complete rebrand',
      timeline: '10–20 business days',
      price: '₹9,999 – ₹19,999',
    },
  },
];

export default function ServicesPreview() {
  const [active, setActive] = useState(SERVICES[0]);

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-500 text-xs font-semibold tracking-widest uppercase mb-6">
            Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            Explore what VORTEX{' '}
            <span className="text-gradient-dark">can build</span>{' '}
            for you.
          </h2>
          <p className="text-slate-500 text-lg">Click any service to see what's included.</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="grid lg:grid-cols-[280px_1fr]">
            {/* Sidebar */}
            <div className="border-b lg:border-b-0 lg:border-r border-slate-100 p-4 flex lg:flex-col gap-2 overflow-x-auto scrollbar-hide">
              {SERVICES.map((s) => {
                const Icon = s.icon;
                const isActive = active.id === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActive(s)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all shrink-0 lg:shrink ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center shrink-0`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="hidden lg:block">
                      <p className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-slate-800'}`}>{s.name}</p>
                      <p className={`text-xs ${isActive ? 'text-slate-400' : 'text-slate-400'}`}>{s.tagline}</p>
                    </div>
                    <p className="lg:hidden text-sm font-semibold whitespace-nowrap">{s.name}</p>
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div className="p-8 lg:p-10 animate-slide-in" key={active.id}>
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${active.color} flex items-center justify-center shrink-0`}>
                  <active.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold text-2xl">{active.preview.title}</h3>
                  <p className="text-slate-500 mt-1.5 text-sm leading-relaxed">{active.preview.description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-3">What's Included</p>
                  <ul className="space-y-2.5">
                    {active.preview.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-slate-700 text-sm">
                        <Check className="w-4 h-4 text-sky-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  <div>
                    <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-2">Best For</p>
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <p className="text-slate-600 text-sm">{active.preview.audience}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-2">Delivery Time</p>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <p className="text-slate-600 text-sm">{active.preview.timeline}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-2">Starting Price</p>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-slate-400" />
                      <p className="text-slate-900 font-bold text-lg">{active.preview.price}</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                {active.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
