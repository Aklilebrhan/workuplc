import { Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { useSiteData } from '../context/siteDataContextDef';
import { getIconComponent } from '../utils/iconMap';

export function WaterSolutionsPage() {
  const { content } = useSiteData();
  const page = content.waterPage;

  return (
    <div>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
              {page.introEyebrow}
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-[#16201B]">
              {page.introTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#5B6560]">
              {page.introDescription}
            </p>

            <ul className="space-y-3 text-sm text-[#16201B]">
              {page.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9DF01B] text-[#16201B]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-[#193829] p-6 text-white shadow-lg">
              <div className="text-[11px] font-mono font-semibold text-[#9DF01B] uppercase">
                {page.showcaseLabel}
              </div>
              <div className="my-4 overflow-hidden rounded-2xl bg-[#101524] p-4">
                <img
                  src={page.showcaseImage}
                  alt={page.showcaseAlt}
                  className="mx-auto h-68 w-full object-contain"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-center font-mono text-xs">
                {page.showcaseMetrics.map((m, idx) => (
                  <div key={idx}>
                    <div className="font-bold text-[#9DF01B]">{m.value}</div>
                    <div className="text-slate-300">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {page.cards.map((item) => {
              const Icon = getIconComponent(item.icon);
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl p-7 ${
                    item.highlight
                      ? 'bg-[#9DF01B] text-[#16201B]'
                      : 'border border-slate-200 bg-white text-[#16201B]'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading mt-4 text-xl font-bold">{item.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${item.highlight ? 'text-[#16201B]/85' : 'text-[#5B6560]'}`}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection title={page.ctaTitle} />
    </div>
  );
}
