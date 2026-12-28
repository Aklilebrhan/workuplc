import { useState } from 'react';
import { useSiteData } from '../../context/siteDataContextDef';
import type { ImageSlot } from '../../types/siteData';
import { ImageField } from './ImageField';

type PageSubSection = 'home' | 'about' | 'sectors' | 'cta';

export function PagesEditor() {
  const { content, updateContent } = useSiteData();
  const [section, setSection] = useState<PageSubSection>('home');

  const updateHeroImage = (index: number, patch: Partial<ImageSlot>) => {
    updateContent((prev) => {
      const next: [ImageSlot, ImageSlot, ImageSlot, ImageSlot] = [
        ...prev.homePage.heroImages,
      ];
      next[index] = { ...next[index], ...patch };
      return { ...prev, homePage: { ...prev.homePage, heroImages: next } };
    });
  };

  const updateAboutImage = (index: number, patch: Partial<ImageSlot>) => {
    updateContent((prev) => {
      const next: [ImageSlot, ImageSlot] = [...prev.homePage.aboutImages];
      next[index] = { ...next[index], ...patch };
      return { ...prev, homePage: { ...prev.homePage, aboutImages: next } };
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'home', label: 'Home Page & Images' },
            { id: 'about', label: 'About Us Page' },
            { id: 'sectors', label: 'Who We Serve Page' },
            { id: 'cta', label: 'Global CTA Banner & Image' },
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

      {/* 1. Home Page */}
      {section === 'home' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="font-heading text-base font-bold text-[#16201B]">
              Hero Copy &amp; Buttons
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                  Main Hero Headline
                </label>
                <input
                  type="text"
                  value={content.homePage.heroTitle}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      homePage: { ...prev.homePage, heroTitle: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                  Hero Subheadline
                </label>
                <textarea
                  rows={2}
                  value={content.companyInfo.subheadline}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      companyInfo: { ...prev.companyInfo, subheadline: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
              <input
                type="text"
                value={content.homePage.heroPrimaryBtn}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, heroPrimaryBtn: e.target.value },
                  }))
                }
                placeholder="Primary Button Label"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={content.homePage.heroSecondaryBtn}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, heroSecondaryBtn: e.target.value },
                  }))
                }
                placeholder="Secondary Link Label"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={content.homePage.heroBadgeTag}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, heroBadgeTag: e.target.value },
                  }))
                }
                placeholder="Circular Badge Top Tag"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={content.homePage.heroBadgeText}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, heroBadgeText: e.target.value },
                  }))
                }
                placeholder="Circular Badge Text"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Home Hero 4 Collage Images */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="font-heading text-base font-bold text-[#16201B]">
              Home Hero Collage Images (4 Slots)
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {content.homePage.heroImages.map((img, idx) => (
                <ImageField
                  key={idx}
                  label={`Hero Image #${idx + 1}`}
                  value={img.src}
                  onChange={(src) => updateHeroImage(idx, { src })}
                  alt={img.alt}
                  onAltChange={(alt) => updateHeroImage(idx, { alt })}
                />
              ))}
            </div>
          </div>

          {/* Ticker & About Section + 2 Collage Images */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="font-heading text-base font-bold text-[#16201B]">
              Ticker Bar &amp; Home About Section
            </h3>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                Green Ticker Bar Items (one per line)
              </label>
              <textarea
                rows={4}
                value={content.homePage.tickerItems.join('\n')}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: {
                      ...prev.homePage,
                      tickerItems: e.target.value.split('\n').filter(Boolean),
                    },
                  }))
                }
                className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {content.homePage.aboutImages.map((img, idx) => (
                <ImageField
                  key={idx}
                  label={`Home About Photo #${idx + 1}`}
                  value={img.src}
                  onChange={(src) => updateAboutImage(idx, { src })}
                  alt={img.alt}
                  onAltChange={(alt) => updateAboutImage(idx, { alt })}
                />
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={content.homePage.aboutTitle}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, aboutTitle: e.target.value },
                  }))
                }
                placeholder="About Section Heading"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <textarea
                rows={3}
                value={content.homePage.aboutDescription}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, aboutDescription: e.target.value },
                  }))
                }
                placeholder="About Section Copy"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#16201B]">Capability Progress Bars</div>
              {content.homePage.capabilityBars.map((bar, idx) => (
                <div key={bar.id} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={bar.label}
                    onChange={(e) =>
                      updateContent((prev) => {
                        const next = [...prev.homePage.capabilityBars];
                        next[idx] = { ...next[idx], label: e.target.value };
                        return { ...prev, homePage: { ...prev.homePage, capabilityBars: next } };
                      })
                    }
                    className="flex-1 rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-1.5 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={bar.pct}
                    onChange={(e) =>
                      updateContent((prev) => {
                        const next = [...prev.homePage.capabilityBars];
                        next[idx] = { ...next[idx], pct: Number(e.target.value) || 0 };
                        return { ...prev, homePage: { ...prev.homePage, capabilityBars: next } };
                      })
                    }
                    className="w-20 rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-1.5 font-mono text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={content.homePage.servicesTitle}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, servicesTitle: e.target.value },
                  }))
                }
                placeholder="Services Section Title"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={content.homePage.ctaTitle}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    homePage: { ...prev.homePage, ctaTitle: e.target.value },
                  }))
                }
                placeholder="Home CTA Title"
                className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. About Page */}
      {section === 'about' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            About Us Page Content
          </h3>
          <p className="text-xs text-[#5B6560]">
            Leadership Team, Key Figures, and Licenses are edited in the simpler Company &amp; Credentials tab.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.aboutPage.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, eyebrow: e.target.value },
                }))
              }
              placeholder="Eyebrow"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.aboutPage.title}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, title: e.target.value },
                }))
              }
              placeholder="Page Title"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={2}
              value={content.aboutPage.subtitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, subtitle: e.target.value },
                }))
              }
              placeholder="Page Subtitle"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.aboutPage.storyTitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, storyTitle: e.target.value },
                }))
              }
              placeholder="Story Title"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={5}
              value={content.aboutPage.storyParagraphs.join('\n\n')}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: {
                    ...prev.aboutPage,
                    storyParagraphs: e.target.value.split('\n\n').filter(Boolean),
                  },
                }))
              }
              placeholder="Story paragraphs (separate paragraphs with a blank line)"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={3}
              value={content.aboutPage.missionText}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, missionText: e.target.value },
                }))
              }
              placeholder="Mission statement"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={3}
              value={content.aboutPage.visionText}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, visionText: e.target.value },
                }))
              }
              placeholder="Vision statement"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.aboutPage.ctaTitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, ctaTitle: e.target.value },
                }))
              }
              placeholder="Bottom CTA Title"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* 3. Who We Serve Page */}
      {section === 'sectors' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            Who We Serve Page
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.whoWeServePage.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  whoWeServePage: { ...prev.whoWeServePage, eyebrow: e.target.value },
                }))
              }
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.whoWeServePage.title}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  whoWeServePage: { ...prev.whoWeServePage, title: e.target.value },
                }))
              }
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={2}
              value={content.whoWeServePage.subtitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  whoWeServePage: { ...prev.whoWeServePage, subtitle: e.target.value },
                }))
              }
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            {content.whoWeServePage.sectors.map((sec, idx) => (
              <div
                key={sec.id}
                className="space-y-2 rounded-xl border border-slate-200 bg-[#F9FBFA] p-4"
              >
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) =>
                      updateContent((prev) => {
                        const next = [...prev.whoWeServePage.sectors];
                        next[idx] = { ...next[idx], title: e.target.value };
                        return {
                          ...prev,
                          whoWeServePage: { ...prev.whoWeServePage, sectors: next },
                        };
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold focus:border-[#193829] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={sec.subtitle}
                    onChange={(e) =>
                      updateContent((prev) => {
                        const next = [...prev.whoWeServePage.sectors];
                        next[idx] = { ...next[idx], subtitle: e.target.value };
                        return {
                          ...prev,
                          whoWeServePage: { ...prev.whoWeServePage, sectors: next },
                        };
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-[#193829] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  value={sec.desc}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.whoWeServePage.sectors];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      return {
                        ...prev,
                        whoWeServePage: { ...prev.whoWeServePage, sectors: next },
                      };
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-[#193829] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={sec.deliverables.join('\n')}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.whoWeServePage.sectors];
                      next[idx] = {
                        ...next[idx],
                        deliverables: e.target.value.split('\n').filter(Boolean),
                      };
                      return {
                        ...prev,
                        whoWeServePage: { ...prev.whoWeServePage, sectors: next },
                      };
                    })
                  }
                  placeholder="Deliverables (one per line)"
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-[#193829] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <input
            type="text"
            value={content.whoWeServePage.ctaTitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                whoWeServePage: { ...prev.whoWeServePage, ctaTitle: e.target.value },
              }))
            }
            placeholder="Bottom CTA Title"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {/* 4. Global CTA Banner */}
      {section === 'cta' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            Shared Bottom CTA Banner
          </h3>
          <ImageField
            label="CTA Workshop / Feature Image"
            value={content.ctaSection.image}
            onChange={(src) =>
              updateContent((prev) => ({
                ...prev,
                ctaSection: { ...prev.ctaSection, image: src },
              }))
            }
            alt={content.ctaSection.imageAlt}
            onAltChange={(alt) =>
              updateContent((prev) => ({
                ...prev,
                ctaSection: { ...prev.ctaSection, imageAlt: alt },
              }))
            }
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={content.ctaSection.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaSection: { ...prev.ctaSection, eyebrow: e.target.value },
                }))
              }
              placeholder="Eyebrow"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.ctaSection.defaultButtonLabel}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaSection: { ...prev.ctaSection, defaultButtonLabel: e.target.value },
                }))
              }
              placeholder="Button Label"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={content.ctaSection.defaultTitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaSection: { ...prev.ctaSection, defaultTitle: e.target.value },
                }))
              }
              placeholder="Default Heading"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={3}
              value={content.ctaSection.description}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaSection: { ...prev.ctaSection, description: e.target.value },
                }))
              }
              placeholder="CTA Description"
              className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
