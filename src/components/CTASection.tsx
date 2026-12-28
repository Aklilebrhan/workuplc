import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/siteDataContextDef';

interface CTASectionProps {
  title?: string;
  buttonLabel?: string;
  to?: string;
}

export function CTASection({
  title,
  buttonLabel,
  to = '/contact',
}: CTASectionProps) {
  const { content } = useSiteData();
  const cta = content.ctaSection;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="overflow-hidden rounded-3xl bg-[#193829] text-white shadow-xl">
        <div className="hatch-band h-3 w-full" />
        <div className="grid items-center gap-8 p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#10241A]">
              <img
                src={cta.image}
                alt={cta.imageAlt}
                className="h-60 w-full object-cover md:h-64"
              />
            </div>
          </div>

          <div className="md:col-span-6 md:pl-4">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center">
                <span className="h-3.5 w-3.5 rounded-full bg-[#9DF01B]" />
                <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-white/30" />
              </span>
              <span className="text-xs font-semibold text-[#9DF01B]">
                {cta.eyebrow}
              </span>
            </div>

            <h2 className="font-heading mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {title ?? cta.defaultTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {cta.description}
            </p>

            <Link
              to={to}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#9DF01B] px-6 py-3 text-xs font-bold text-[#16201B] transition-colors hover:bg-[#B2F745]"
            >
              {buttonLabel ?? cta.defaultButtonLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
