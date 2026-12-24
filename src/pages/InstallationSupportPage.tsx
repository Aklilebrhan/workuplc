import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { useSiteData } from '../context/siteDataContextDef';
import { getIconComponent } from '../utils/iconMap';

export function InstallationSupportPage() {
  const { content } = useSiteData();
  const page = content.supportPage;

  return (
    <div>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {page.phases.map((block) => {
            const Icon = getIconComponent(block.icon);
            return (
              <div key={block.id} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#9DF01B] px-3 py-0.5 font-mono text-xs font-bold text-[#16201B]">
                    {block.tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h2 className="font-heading mt-4 text-xl font-bold text-[#16201B]">
                  {block.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#5B6560]">
                  {block.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#193829]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection title={page.ctaTitle} />
    </div>
  );
}
