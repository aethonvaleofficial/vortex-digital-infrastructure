import { ArrowRight, Tag } from 'lucide-react';

const PROJECTS = [
  {
    type: 'Café & Bakery',
    title: 'Brew & Bloom Café',
    built: 'Website + Branding + Google Profile',
    tags: ['Website', 'Brand', 'Local'],
    image: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-amber-500/20 to-orange-500/20',
  },
  {
    type: 'Coaching Institute',
    title: 'Apex Learning Hub',
    built: 'Website + Content Plan + Lead Automation',
    tags: ['Website', 'Content', 'Automate'],
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-sky-500/20 to-blue-500/20',
  },
  {
    type: 'Fitness & Gym',
    title: 'ForceFit Studio',
    built: 'Full VORTEX Command Setup',
    tags: ['Website', 'Brand', 'Content', 'Local'],
    image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-rose-500/20 to-pink-500/20',
  },
  {
    type: 'Boutique Hotel',
    title: 'Serene Stay Retreats',
    built: 'Website + Brand Direction + Google Profile',
    tags: ['Website', 'Brand', 'Local'],
    image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    type: 'D2C Product Brand',
    title: 'Rootkind Naturals',
    built: 'Landing Page + Branding + AI Content',
    tags: ['Website', 'Brand', 'Content'],
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-violet-500/20 to-purple-500/20',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-500 text-xs font-semibold tracking-widest uppercase mb-6">
            Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            Digital systems, designed to feel{' '}
            <span className="text-gradient-dark">premium</span>{' '}
            from the first click.
          </h2>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold">
            <Tag className="w-3 h-3" />
            Concept Work — Sample Projects
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              className="reveal bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 group hover:-translate-y-1"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
                <div className="absolute bottom-3 left-3">
                  <span className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-white text-xs font-semibold">
                    {project.type}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-slate-900 font-bold text-base mb-1.5">{project.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{project.built}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="reveal bg-gradient-to-br from-[#0a0f1e] to-[#0d1a35] rounded-2xl p-8 flex flex-col justify-center items-start border border-sky-500/10" style={{ transitionDelay: '400ms' }}>
            <p className="text-sky-400 text-xs font-semibold tracking-widest uppercase mb-3">Your Business</p>
            <h3 className="text-white font-bold text-xl mb-3">Your concept could be next.</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Tell us what you do and we'll show you what your digital presence could look like.
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-sm"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
