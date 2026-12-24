import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { useSiteData } from '../context/siteDataContextDef';
import { getIconComponent } from '../utils/iconMap';

export function WhoWeServePage() {
  const { content } = useSiteData();
  const page = content.whoWeServePage;

  return (
    <div>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-7 md:grid-cols-2">
          {page.sectors.map((sec) => {
            const Icon = getIconComponent(sec.icon);
            const isLime = sec.highlight;
            return (
              <div
                key={sec.id}
                className={`flex flex-col justify-between rounded-2xl p-7 transition-shadow hover:shadow-md ${
                  isLime
                    ? 'bg-[#9DF01B] text-[#16201B]'
                    : 'border border-slate-200 bg-white text-[#16201B]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-bold">
                        {sec.title}
                      </h2>
                      <div className={`text-xs font-semibold ${isLime ? 'text-[#193829]' : 'text-[#5B6560]'}`}>
                        {sec.subtitle}
                      </div>
                    </div>
                  </div>
                  <p className={`mt-4 text-sm leading-relaxed ${isLime ? 'text-[#16201B]/85' : 'text-[#5B6560]'}`}>
                    {sec.desc}
                  </p>
                </div>

                <ul className={`mt-5 space-y-2 border-t pt-4 text-xs ${isLime ? 'border-[#16201B]/15 text-[#16201B]' : 'border-slate-200 text-[#16201B]'}`}>
                  {sec.deliverables.map((d, idx) => (
                    <li key={idx} className="flex items-center gap-2 font-medium">
                      <span className={`h-2 w-2 rounded-full ${isLime ? 'bg-[#193829]' : 'bg-[#9DF01B]'}`} />
                      <span>{d}</span>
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
