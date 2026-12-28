import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/siteDataContextDef';
import { ImageField } from './ImageField';

type ServiceSubSection =
  | 'home-cards'
  | 'solar'
  | 'water'
  | 'consultancy'
  | 'support';

export function ServicesEditor() {
  const { content, updateContent } = useSiteData();
  const [section, setSection] = useState<ServiceSubSection>('home-cards');

  return (
    <div className="space-y-6">
      {/* Service Section Selector */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'home-cards', label: 'Home Service Cards' },
            { id: 'solar', label: 'Solar Systems Page' },
            { id: 'water', label: 'Water Solutions Page' },
            { id: 'consultancy', label: 'Engineering & Consultancy Page' },
            { id: 'support', label: 'Installation & Support Page' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSection(tab.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              section === tab.id
                ? 'bg-[#193829] text-[#9DF01B]'
                : 'border border-slate-200 bg-white text-[#5B6560] hover:border-[#193829]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. Home Service Cards */}
      {section === 'home-cards' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#5B6560]">
              Edit the 3 featured service cards shown on the Home page.
            </p>
            <button
              type="button"
              onClick={() =>
                updateContent((prev) => ({
                  ...prev,
                  mainServices: [
                    ...prev.mainServices,
                    {
                      id: `srv-${Date.now()}`,
                      title: 'NEW SERVICE',
                      subtitle: 'Service Subtitle',
                      description: 'Describe the service offering.',
                      path: '/contact',
                      image: '/images/3d-solar-system.jpg',
                      tag: '04 / SERVICE',
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#193829] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#214634]"
            >
              <Plus className="h-3.5 w-3.5 text-[#9DF01B]" />
              Add Service Card
            </button>
          </div>

          {content.mainServices.map((srv, idx) => (
            <div
              key={srv.id}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#193829]">
                  Card #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      mainServices: prev.mainServices.filter((_, i) => i !== idx),
                    }))
                  }
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <ImageField
                label="Service Card Image"
                value={srv.image}
                onChange={(src) =>
                  updateContent((prev) => {
                    const next = [...prev.mainServices];
                    next[idx] = { ...next[idx], image: src };
                    return { ...prev, mainServices: next };
                  })
                }
              />

              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={srv.title}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.mainServices];
                      next[idx] = { ...next[idx], title: e.target.value };
                      return { ...prev, mainServices: next };
                    })
                  }
                  placeholder="Title"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  value={srv.subtitle}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.mainServices];
                      next[idx] = { ...next[idx], subtitle: e.target.value };
                      return { ...prev, mainServices: next };
                    })
                  }
                  placeholder="Subtitle"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  value={srv.path}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.mainServices];
                      next[idx] = { ...next[idx], path: e.target.value };
                      return { ...prev, mainServices: next };
                    })
                  }
                  placeholder="Link path (e.g. /solar-systems)"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 font-mono text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={srv.description}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.mainServices];
                      next[idx] = { ...next[idx], description: e.target.value };
                      return { ...prev, mainServices: next };
                    })
                  }
                  placeholder="Description"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-3 focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Solar Systems Page */}
      {section === 'solar' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            Solar Systems &amp; Pumping Page
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.solarPage.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  solarPage: { ...prev.solarPage, eyebrow: e.target.value },
                }))
              }
              placeholder="Header Eyebrow"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.solarPage.title}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  solarPage: { ...prev.solarPage, title: e.target.value },
                }))
              }
              placeholder="Page Title"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={2}
              value={content.solarPage.subtitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  solarPage: { ...prev.solarPage, subtitle: e.target.value },
                }))
              }
              placeholder="Page Subtitle"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <ImageField
            label="Solar Showcase Image"
            value={content.solarPage.showcaseImage}
            onChange={(src) =>
              updateContent((prev) => ({
                ...prev,
                solarPage: { ...prev.solarPage, showcaseImage: src },
              }))
            }
            alt={content.solarPage.showcaseAlt}
            onAltChange={(alt) =>
              updateContent((prev) => ({
                ...prev,
                solarPage: { ...prev.solarPage, showcaseAlt: alt },
              }))
            }
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.solarPage.introTitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  solarPage: { ...prev.solarPage, introTitle: e.target.value },
                }))
              }
              placeholder="Section Heading"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={3}
              value={content.solarPage.introDescription}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  solarPage: { ...prev.solarPage, introDescription: e.target.value },
                }))
              }
              placeholder="Section Description"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={4}
              value={content.solarPage.highlights.join('\n')}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  solarPage: {
                    ...prev.solarPage,
                    highlights: e.target.value.split('\n').filter(Boolean),
                  },
                }))
              }
              placeholder="Checklist bullets (one per line)"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#16201B]">Solar Feature Cards</div>
            {content.solarPage.cards.map((card, idx) => (
              <div
                key={card.id}
                className="grid gap-2 rounded-xl border border-slate-200 bg-[#F9FBFA] p-3 sm:grid-cols-3"
              >
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.solarPage.cards];
                      next[idx] = { ...next[idx], title: e.target.value };
                      return { ...prev, solarPage: { ...prev.solarPage, cards: next } };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold focus:border-[#193829] focus:outline-none"
                />
                <input
                  type="text"
                  value={card.desc}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.solarPage.cards];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      return { ...prev, solarPage: { ...prev.solarPage, cards: next } };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs sm:col-span-2 focus:border-[#193829] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#16201B]">Delivery Workflow Steps</div>
            {content.solarPage.workflowSteps.map((step, idx) => (
              <div
                key={step.id}
                className="grid gap-2 rounded-xl border border-slate-200 bg-[#F9FBFA] p-3 sm:grid-cols-4"
              >
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.solarPage.workflowSteps];
                      next[idx] = { ...next[idx], title: e.target.value };
                      return {
                        ...prev,
                        solarPage: { ...prev.solarPage, workflowSteps: next },
                      };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold focus:border-[#193829] focus:outline-none"
                />
                <input
                  type="text"
                  value={step.desc}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.solarPage.workflowSteps];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      return {
                        ...prev,
                        solarPage: { ...prev.solarPage, workflowSteps: next },
                      };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs sm:col-span-3 focus:border-[#193829] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <input
            type="text"
            value={content.solarPage.ctaTitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                solarPage: { ...prev.solarPage, ctaTitle: e.target.value },
              }))
            }
            placeholder="Bottom CTA Title"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {/* 3. Water Solutions Page */}
      {section === 'water' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            Water Solutions &amp; Deep Wells Page
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.waterPage.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  waterPage: { ...prev.waterPage, eyebrow: e.target.value },
                }))
              }
              placeholder="Header Eyebrow"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.waterPage.title}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  waterPage: { ...prev.waterPage, title: e.target.value },
                }))
              }
              placeholder="Page Title"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={2}
              value={content.waterPage.subtitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  waterPage: { ...prev.waterPage, subtitle: e.target.value },
                }))
              }
              placeholder="Page Subtitle"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <ImageField
            label="Deep-Well Pump Showcase Image"
            value={content.waterPage.showcaseImage}
            onChange={(src) =>
              updateContent((prev) => ({
                ...prev,
                waterPage: { ...prev.waterPage, showcaseImage: src },
              }))
            }
            alt={content.waterPage.showcaseAlt}
            onAltChange={(alt) =>
              updateContent((prev) => ({
                ...prev,
                waterPage: { ...prev.waterPage, showcaseAlt: alt },
              }))
            }
          />

          <div className="grid gap-3">
            <input
              type="text"
              value={content.waterPage.introTitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  waterPage: { ...prev.waterPage, introTitle: e.target.value },
                }))
              }
              placeholder="Section Heading"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={3}
              value={content.waterPage.introDescription}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  waterPage: { ...prev.waterPage, introDescription: e.target.value },
                }))
              }
              placeholder="Section Description"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={5}
              value={content.waterPage.highlights.join('\n')}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  waterPage: {
                    ...prev.waterPage,
                    highlights: e.target.value.split('\n').filter(Boolean),
                  },
                }))
              }
              placeholder="Checklist bullets (one per line)"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#16201B]">Water Feature Cards</div>
            {content.waterPage.cards.map((card, idx) => (
              <div
                key={card.id}
                className="grid gap-2 rounded-xl border border-slate-200 bg-[#F9FBFA] p-3 sm:grid-cols-3"
              >
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.waterPage.cards];
                      next[idx] = { ...next[idx], title: e.target.value };
                      return { ...prev, waterPage: { ...prev.waterPage, cards: next } };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold focus:border-[#193829] focus:outline-none"
                />
                <input
                  type="text"
                  value={card.desc}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.waterPage.cards];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      return { ...prev, waterPage: { ...prev.waterPage, cards: next } };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs sm:col-span-2 focus:border-[#193829] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <input
            type="text"
            value={content.waterPage.ctaTitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                waterPage: { ...prev.waterPage, ctaTitle: e.target.value },
              }))
            }
            placeholder="Bottom CTA Title"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {/* 4. Engineering & Consultancy Page */}
      {section === 'consultancy' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            Engineering &amp; Consultancy Page
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.consultancyPage.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  consultancyPage: { ...prev.consultancyPage, eyebrow: e.target.value },
                }))
              }
              placeholder="Header Eyebrow"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.consultancyPage.title}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  consultancyPage: { ...prev.consultancyPage, title: e.target.value },
                }))
              }
              placeholder="Page Title"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={2}
              value={content.consultancyPage.subtitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  consultancyPage: { ...prev.consultancyPage, subtitle: e.target.value },
                }))
              }
              placeholder="Page Subtitle"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <ImageField
            label="Switchgear & Booster Skid Image"
            value={content.consultancyPage.showcaseImage}
            onChange={(src) =>
              updateContent((prev) => ({
                ...prev,
                consultancyPage: { ...prev.consultancyPage, showcaseImage: src },
              }))
            }
            alt={content.consultancyPage.showcaseAlt}
            onAltChange={(alt) =>
              updateContent((prev) => ({
                ...prev,
                consultancyPage: { ...prev.consultancyPage, showcaseAlt: alt },
              }))
            }
          />

          <div className="grid gap-3">
            <input
              type="text"
              value={content.consultancyPage.introTitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  consultancyPage: { ...prev.consultancyPage, introTitle: e.target.value },
                }))
              }
              placeholder="Section Heading"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={3}
              value={content.consultancyPage.introDescription}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  consultancyPage: {
                    ...prev.consultancyPage,
                    introDescription: e.target.value,
                  },
                }))
              }
              placeholder="Section Description"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#16201B]">Consultancy Services</div>
            {content.consultancyPage.services.map((srv, idx) => (
              <div
                key={srv.id}
                className="grid gap-2 rounded-xl border border-slate-200 bg-[#F9FBFA] p-3 sm:grid-cols-3"
              >
                <input
                  type="text"
                  value={srv.title}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.consultancyPage.services];
                      next[idx] = { ...next[idx], title: e.target.value };
                      return {
                        ...prev,
                        consultancyPage: { ...prev.consultancyPage, services: next },
                      };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold focus:border-[#193829] focus:outline-none"
                />
                <input
                  type="text"
                  value={srv.desc}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.consultancyPage.services];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      return {
                        ...prev,
                        consultancyPage: { ...prev.consultancyPage, services: next },
                      };
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs sm:col-span-2 focus:border-[#193829] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <input
            type="text"
            value={content.consultancyPage.ctaTitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                consultancyPage: { ...prev.consultancyPage, ctaTitle: e.target.value },
              }))
            }
            placeholder="Bottom CTA Title"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {/* 5. Installation & Support Page */}
      {section === 'support' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            Installation &amp; Support Page
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.supportPage.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  supportPage: { ...prev.supportPage, eyebrow: e.target.value },
                }))
              }
              placeholder="Header Eyebrow"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.supportPage.title}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  supportPage: { ...prev.supportPage, title: e.target.value },
                }))
              }
              placeholder="Page Title"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={2}
              value={content.supportPage.subtitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  supportPage: { ...prev.supportPage, subtitle: e.target.value },
                }))
              }
              placeholder="Page Subtitle"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            {content.supportPage.phases.map((phase, idx) => (
              <div
                key={phase.id}
                className="space-y-2 rounded-xl border border-slate-200 bg-[#F9FBFA] p-4"
              >
                <div className="grid gap-2 sm:grid-cols-4">
                  <input
                    type="text"
                    value={phase.tag}
                    onChange={(e) =>
                      updateContent((prev) => {
                        const next = [...prev.supportPage.phases];
                        next[idx] = { ...next[idx], tag: e.target.value };
                        return { ...prev, supportPage: { ...prev.supportPage, phases: next } };
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-bold focus:border-[#193829] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={phase.title}
                    onChange={(e) =>
                      updateContent((prev) => {
                        const next = [...prev.supportPage.phases];
                        next[idx] = { ...next[idx], title: e.target.value };
                        return { ...prev, supportPage: { ...prev.supportPage, phases: next } };
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold sm:col-span-3 focus:border-[#193829] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={4}
                  value={phase.points.join('\n')}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.supportPage.phases];
                      next[idx] = {
                        ...next[idx],
                        points: e.target.value.split('\n').filter(Boolean),
                      };
                      return { ...prev, supportPage: { ...prev.supportPage, phases: next } };
                    })
                  }
                  placeholder="Bullet points (one per line)"
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-[#193829] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <input
            type="text"
            value={content.supportPage.ctaTitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                supportPage: { ...prev.supportPage, ctaTitle: e.target.value },
              }))
            }
            placeholder="Bottom CTA Title"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
          />
        </div>
      )}
    </div>
  );
}
