import { useState } from 'react';
import { MapPin, Ruler, UserCheck, Zap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { useSiteData } from '../context/siteDataContextDef';
import type { ProjectCategory } from '../types/siteData';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Solar Pumping',
  'Deep Wells',
  'Electromechanical',
  'Solar Systems',
];

export function ProjectsPage() {
  const { content } = useSiteData();
  const { projectsPage, projects } = content;
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      <PageHeader
        eyebrow={projectsPage.eyebrow}
        title={projectsPage.title}
        subtitle={projectsPage.subtitle}
      />

      <section className="mx-auto max-w-7xl px-6 py-14">
        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-5">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#193829] text-[#9DF01B]'
                    : 'border border-slate-200 bg-[#F4F6F5] text-[#5B6560] hover:border-[#193829] hover:text-[#193829]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards with Project Image */}
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div>
                {project.image && (
                  <div className="relative h-52 w-full overflow-hidden bg-[#101524]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 inline-flex rounded-full bg-[#193829]/95 px-3.5 py-1 font-mono text-[10px] font-bold text-[#9DF01B] uppercase backdrop-blur-sm">
                      {project.category} · {project.year}
                    </div>
                  </div>
                )}

                <div className="p-6 pb-0">
                  {!project.image && (
                    <div className="mb-4 inline-flex rounded-full bg-[#193829] px-3.5 py-1 font-mono text-[10px] font-bold text-[#9DF01B] uppercase">
                      {project.category} · {project.year}
                    </div>
                  )}

                  <h2 className="font-heading text-xl font-bold text-[#16201B]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6560]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="m-6 mt-5 grid gap-2.5 border-t border-slate-200 pt-4 text-xs">
                <div className="flex items-center gap-2 text-[#16201B]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#193829]" />
                  <span className="font-mono text-[#5B6560]">LOCATION:</span>
                  <span className="font-medium">{project.location}</span>
                </div>
                <div className="flex items-center gap-2 text-[#16201B]">
                  <Ruler className="h-3.5 w-3.5 shrink-0 text-[#193829]" />
                  <span className="font-mono text-[#5B6560]">SCALE / SCOPE:</span>
                  <span className="font-medium">{project.wellDepth}</span>
                </div>
                <div className="flex items-center gap-2 text-[#16201B]">
                  <Zap className="h-3.5 w-3.5 shrink-0 text-[#193829]" />
                  <span className="font-mono text-[#5B6560]">CAPACITY:</span>
                  <span className="font-medium">{project.capacity}</span>
                </div>
                <div className="flex items-center gap-2 text-[#16201B]">
                  <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#193829]" />
                  <span className="font-mono text-[#5B6560]">CLIENT:</span>
                  <span className="font-medium">{project.client}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection title={projectsPage.ctaTitle} />
    </div>
  );
}
