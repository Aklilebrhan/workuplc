import { Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/siteDataContextDef';
import { ImageField } from './ImageField';

export function CompanyCredentialsTab() {
  const { content, updateContent } = useSiteData();
  const { keyFigures, teamMembers, licenses, companyInfo } = content;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* 1. Key Figures */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#16201B]">
              Key Figures
            </h2>
            <p className="text-xs text-[#5B6560]">
              Displayed across the Home page stats strip.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateContent((prev) => ({
                ...prev,
                keyFigures: [
                  ...prev.keyFigures,
                  { id: `kf-${Date.now()}`, value: '100%', label: 'New Metric' },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#193829] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#214634]"
          >
            <Plus className="h-3.5 w-3.5 text-[#9DF01B]" />
            Add Figure
          </button>
        </div>

        <div className="space-y-3">
          {keyFigures.map((fig, idx) => (
            <div key={fig.id} className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
              <input
                type="text"
                value={fig.value}
                onChange={(e) =>
                  updateContent((prev) => {
                    const next = [...prev.keyFigures];
                    next[idx] = { ...next[idx], value: e.target.value };
                    return { ...prev, keyFigures: next };
                  })
                }
                placeholder="Value (e.g. 60+)"
                className="w-32 rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 font-mono text-sm font-bold text-[#16201B] focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={fig.label}
                onChange={(e) =>
                  updateContent((prev) => {
                    const next = [...prev.keyFigures];
                    next[idx] = { ...next[idx], label: e.target.value };
                    return { ...prev, keyFigures: next };
                  })
                }
                placeholder="Metric label"
                className="min-w-[180px] flex-1 rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-sm text-[#16201B] focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  updateContent((prev) => ({
                    ...prev,
                    keyFigures: prev.keyFigures.filter((_, i) => i !== idx),
                  }))
                }
                className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                title="Remove figure"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Leadership Team */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#16201B]">
              Leadership &amp; Engineers
            </h2>
            <p className="text-xs text-[#5B6560]">
              Shown on the About Us page.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateContent((prev) => ({
                ...prev,
                teamMembers: [
                  ...prev.teamMembers,
                  {
                    id: `team-${Date.now()}`,
                    name: 'New Engineer',
                    role: 'Project Engineer',
                    credentials: 'B.Sc. Engineering',
                    bio: '',
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#193829] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#214634]"
          >
            <Plus className="h-3.5 w-3.5 text-[#9DF01B]" />
            Add Member
          </button>
        </div>

        <div className="space-y-4">
          {teamMembers.map((member, idx) => (
            <div
              key={member.id}
              className="space-y-3 rounded-xl border border-slate-200 bg-[#F9FBFA] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={member.name}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.teamMembers];
                      next[idx] = { ...next[idx], name: e.target.value };
                      return { ...prev, teamMembers: next };
                    })
                  }
                  placeholder="Full Name"
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-[#16201B] focus:border-[#193829] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      teamMembers: prev.teamMembers.filter((_, i) => i !== idx),
                    }))
                  }
                  className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  title="Remove member"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={member.role}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.teamMembers];
                      next[idx] = { ...next[idx], role: e.target.value };
                      return { ...prev, teamMembers: next };
                    })
                  }
                  placeholder="Role / Title"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#16201B] focus:border-[#193829] focus:outline-none"
                />
                <input
                  type="text"
                  value={member.credentials}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.teamMembers];
                      next[idx] = { ...next[idx], credentials: e.target.value };
                      return { ...prev, teamMembers: next };
                    })
                  }
                  placeholder="Credentials"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#16201B] focus:border-[#193829] focus:outline-none"
                />
              </div>

              <textarea
                rows={2}
                value={member.bio}
                onChange={(e) =>
                  updateContent((prev) => {
                    const next = [...prev.teamMembers];
                    next[idx] = { ...next[idx], bio: e.target.value };
                    return { ...prev, teamMembers: next };
                  })
                }
                placeholder="Short bio"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#16201B] focus:border-[#193829] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Registration & Licenses */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#16201B]">
              Registration &amp; Licenses
            </h2>
            <p className="text-xs text-[#5B6560]">
              Business registration ID, downloadable licence image, and credential cards.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateContent((prev) => ({
                ...prev,
                licenses: [
                  ...prev.licenses,
                  {
                    id: `lic-${Date.now()}`,
                    code: 'CERT',
                    title: 'New License / Certification',
                    issuer: 'Issuing Authority',
                    detail: '',
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#193829] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#214634]"
          >
            <Plus className="h-3.5 w-3.5 text-[#9DF01B]" />
            Add License
          </button>
        </div>

        <div className="mb-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
              Registration / License Number
            </label>
            <input
              type="text"
              value={companyInfo.licenseNo}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: { ...prev.companyInfo, licenseNo: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 font-mono text-xs text-[#16201B] focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <ImageField
            label="Business Licence Document (Downloadable on About Page)"
            value={companyInfo.businessLicenseImage}
            onChange={(src) =>
              updateContent((prev) => ({
                ...prev,
                companyInfo: { ...prev.companyInfo, businessLicenseImage: src },
              }))
            }
          />
        </div>

        <div className="space-y-3">
          {licenses.map((lic, idx) => (
            <div
              key={lic.id}
              className="space-y-2.5 rounded-xl border border-slate-200 bg-[#F9FBFA] p-4"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  value={lic.code}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.licenses];
                      next[idx] = { ...next[idx], code: e.target.value };
                      return { ...prev, licenses: next };
                    })
                  }
                  placeholder="Code"
                  className="w-28 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#193829] focus:border-[#193829] focus:outline-none"
                />
                <input
                  type="text"
                  value={lic.title}
                  onChange={(e) =>
                    updateContent((prev) => {
                      const next = [...prev.licenses];
                      next[idx] = { ...next[idx], title: e.target.value };
                      return { ...prev, licenses: next };
                    })
                  }
                  placeholder="License Title"
                  className="min-w-[180px] flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#16201B] focus:border-[#193829] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      licenses: prev.licenses.filter((_, i) => i !== idx),
                    }))
                  }
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  title="Remove license"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <input
                type="text"
                value={lic.issuer}
                onChange={(e) =>
                  updateContent((prev) => {
                    const next = [...prev.licenses];
                    next[idx] = { ...next[idx], issuer: e.target.value };
                    return { ...prev, licenses: next };
                  })
                }
                placeholder="Issuing Authority"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-[#16201B] focus:border-[#193829] focus:outline-none"
              />
              <input
                type="text"
                value={lic.detail}
                onChange={(e) =>
                  updateContent((prev) => {
                    const next = [...prev.licenses];
                    next[idx] = { ...next[idx], detail: e.target.value };
                    return { ...prev, licenses: next };
                  })
                }
                placeholder="Scope summary"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-[#5B6560] focus:border-[#193829] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
