import { useSiteData } from '../../context/siteDataContextDef';

export function ContactsEditor() {
  const { content, updateContent } = useSiteData();
  const { companyInfo, contactPage } = content;

  return (
    <div className="space-y-6">
      {/* Global Company Contact & Brand Info */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <h3 className="font-heading text-base font-bold text-[#16201B]">
            Company Contact Channels &amp; Header/Footer Info
          </h3>
          <p className="text-xs text-[#5B6560]">
            Updates the Navbar utility bar, Footer, and Contact Page instant channels simultaneously.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Company Name
            </label>
            <input
              type="text"
              value={companyInfo.name}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: { ...prev.companyInfo, name: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Tagline / Contractor Grade
            </label>
            <input
              type="text"
              value={companyInfo.contractorGrade}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: {
                    ...prev.companyInfo,
                    contractorGrade: e.target.value,
                    tagline: e.target.value,
                  },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Phone Number
            </label>
            <input
              type="text"
              value={companyInfo.phone}
              onChange={(e) => {
                const phone = e.target.value;
                const cleanTel = phone.replace(/[^\d+]/g, '');
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: {
                    ...prev.companyInfo,
                    phone,
                    phoneHref: cleanTel ? `tel:${cleanTel}` : prev.companyInfo.phoneHref,
                  },
                }));
              }}
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 font-mono text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Public Email Address
            </label>
            <input
              type="email"
              value={companyInfo.email}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: { ...prev.companyInfo, email: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              WhatsApp Link
            </label>
            <input
              type="url"
              value={companyInfo.whatsapp}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: { ...prev.companyInfo, whatsapp: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Telegram Link
            </label>
            <input
              type="url"
              value={companyInfo.telegram}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: { ...prev.companyInfo, telegram: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Office Address
            </label>
            <input
              type="text"
              value={companyInfo.address}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  companyInfo: { ...prev.companyInfo, address: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Contact Page Specific Settings */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h3 className="font-heading text-base font-bold text-[#16201B]">
          Contact Page Form &amp; Map Settings
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={contactPage.eyebrow}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contactPage: { ...prev.contactPage, eyebrow: e.target.value },
              }))
            }
            placeholder="Header Eyebrow"
            className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
          />
          <input
            type="text"
            value={contactPage.title}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contactPage: { ...prev.contactPage, title: e.target.value },
              }))
            }
            placeholder="Page Title"
            className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-bold focus:border-[#193829] focus:bg-white focus:outline-none"
          />
          <textarea
            rows={2}
            value={contactPage.subtitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contactPage: { ...prev.contactPage, subtitle: e.target.value },
              }))
            }
            placeholder="Page Subtitle"
            className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
          />
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Form Heading
            </label>
            <input
              type="text"
              value={contactPage.formTitle}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  contactPage: { ...prev.contactPage, formTitle: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Form Recipient Email (FormSubmit)
            </label>
            <input
              type="email"
              value={contactPage.recipientEmail}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  contactPage: { ...prev.contactPage, recipientEmail: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Google Maps URL
            </label>
            <input
              type="url"
              value={contactPage.mapUrl}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  contactPage: { ...prev.contactPage, mapUrl: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Map Coordinates Label
            </label>
            <input
              type="text"
              value={contactPage.mapCoordinatesLabel}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  contactPage: {
                    ...prev.contactPage,
                    mapCoordinatesLabel: e.target.value,
                  },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 font-mono text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#16201B]">
              Service Dropdown Options (one per line)
            </label>
            <textarea
              rows={4}
              value={contactPage.serviceOptions.join('\n')}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  contactPage: {
                    ...prev.contactPage,
                    serviceOptions: e.target.value.split('\n').filter(Boolean),
                  },
                }))
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
