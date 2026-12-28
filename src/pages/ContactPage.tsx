import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useSiteData } from '../context/siteDataContextDef';

export function ContactPage() {
  const { content, addLead } = useSiteData();
  const { companyInfo, contactPage } = content;
  const recipientEmail = contactPage.recipientEmail || companyInfo.email;
  const defaultService = contactPage.serviceOptions[0] ?? 'Solar Pumping System';

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    service: defaultService,
    location: '',
    capacityOrDepth: '',
    notes: '',
  });

  const selectedService = contactPage.serviceOptions.includes(formData.service)
    ? formData.service
    : defaultService;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Site Survey Request: ${selectedService} - ${formData.name || 'Client'}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Organization: ${formData.organization || 'N/A'}`,
        `Phone / WhatsApp: ${formData.phone}`,
        `Email: ${formData.email}`,
        `Service: ${selectedService}`,
        `Site Location: ${formData.location || 'N/A'}`,
        `Capacity / Depth: ${formData.capacityOrDepth || 'N/A'}`,
        `Project Brief: ${formData.notes || 'N/A'}`,
      ].join('\n')
    );
    return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    let emailSent = false;
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Site Survey Request — ${selectedService} (${formData.name})`,
          _template: 'table',
          _replyto: formData.email,
          name: formData.name,
          organization: formData.organization || 'N/A',
          phone: formData.phone,
          email: formData.email,
          service: selectedService,
          location: formData.location || 'N/A',
          capacityOrDepth: formData.capacityOrDepth || 'N/A',
          notes: formData.notes || 'N/A',
        }),
      });
      emailSent = response.ok;
    } catch {
      emailSent = false;
    }

    const result = await addLead({
      name: formData.name,
      organization: formData.organization,
      phone: formData.phone,
      email: formData.email,
      service: selectedService,
      location: formData.location,
      capacityOrDepth: formData.capacityOrDepth,
      notes: formData.notes,
      source: 'Website Form',
      emailRelayStatus: emailSent ? 'delivered' : 'local-only',
    });

    setSubmitting(false);

    if (emailSent || result.cloudSaved) {
      setSubmitted(true);
    } else {
      setError(
        'Could not deliver your request to the server right now. Please use the email button below or contact us directly.'
      );
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        subtitle={contactPage.subtitle}
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Quote / Site Survey Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-9 lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
              {contactPage.formEyebrow}
            </div>
            <h2 className="font-heading mt-2 text-2xl font-extrabold text-[#16201B] sm:text-3xl">
              {contactPage.formTitle}
            </h2>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-[#193829] p-6 text-white">
                <div className="flex items-center gap-3 text-[#9DF01B]">
                  <CheckCircle2 className="h-6 w-6" />
                  <h3 className="font-heading text-xl font-bold text-white">
                    Survey Request Logged
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Thank you, <span className="font-semibold text-white">{formData.name || 'Partner'}</span>. Our electromechanical engineering desk has received your inquiry for{' '}
                  <span className="font-semibold text-[#9DF01B]">{selectedService}</span> and will contact you within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-full bg-[#9DF01B] px-5 py-2.5 text-xs font-bold text-[#16201B] hover:bg-[#B2F745]"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Eng. / Mr. / Ms."
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="Water Plant / NGO / Office"
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+251 9XX XXX XXX"
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@organization.com"
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                      Required Service
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] focus:border-[#193829] focus:bg-white focus:outline-none"
                    >
                      {contactPage.serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                      Site Location
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="City / Region / Industrial Zone"
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                    Estimated Capacity / Well Depth (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.capacityOrDepth}
                    onChange={(e) => setFormData({ ...formData, capacityOrDepth: e.target.value })}
                    placeholder="e.g. 200m borehole, 25 m³/h, or 50 kWp solar array"
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                    Project Brief / Scope
                  </label>
                  <textarea
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Share any tender deadlines, site access details, or technical requirements..."
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-2.5 text-sm text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
                    <p className="font-medium">{error}</p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#193829] underline"
                    >
                      Open in Email App ({recipientEmail}) →
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#193829] px-7 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#214634] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Sending Request...' : 'Request a Site Survey / Quote →'}
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Channels & Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-[#193829] p-7 text-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#9DF01B]">
                {contactPage.channelsEyebrow}
              </div>
              <h3 className="font-heading mt-2 text-2xl font-bold">
                {contactPage.channelsTitle}
              </h3>

              <div className="mt-5 space-y-3.5 text-sm">
                <a
                  href={companyInfo.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#214634] p-3.5 text-white transition-colors hover:border-[#9DF01B]"
                >
                  <Phone className="h-4 w-4 text-[#9DF01B]" />
                  <div>
                    <div className="text-[10px] font-mono text-slate-300 uppercase">Phone</div>
                    <div className="font-medium">{companyInfo.phone}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#214634] p-3.5 text-white transition-colors hover:border-[#9DF01B]"
                >
                  <Mail className="h-4 w-4 text-[#9DF01B]" />
                  <div>
                    <div className="text-[10px] font-mono text-slate-300 uppercase">Email</div>
                    <div className="font-medium">{companyInfo.email}</div>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={companyInfo.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#9DF01B] px-4 py-3 text-xs font-bold text-[#16201B] transition-colors hover:bg-[#B2F745]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={companyInfo.telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#214634] px-4 py-3 text-xs font-bold text-white transition-colors hover:border-[#9DF01B] hover:text-[#9DF01B]"
                  >
                    <Send className="h-4 w-4" />
                    Telegram
                  </a>
                </div>
              </div>
            </div>

            {/* Location Map Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#16201B]">
                <MapPin className="h-4 w-4 text-[#193829]" />
                <span>{companyInfo.address}</span>
              </div>
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#193829]">
                <svg
                  viewBox="0 0 420 220"
                  className="h-56 w-full"
                  role="img"
                  aria-label="Worku PLC Location Map"
                >
                  <defs>
                    <pattern id="mapGridGreen" width="28" height="28" patternUnits="userSpaceOnUse">
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="420" height="220" fill="url(#mapGridGreen)" />
                  <path d="M 0 148 Q 140 132 260 112 T 420 82" fill="none" stroke="#214634" strokeWidth="10" />
                  <path d="M 0 148 Q 140 132 260 112 T 420 82" fill="none" stroke="#9DF01B" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 4" />
                  <path d="M 155 0 L 188 220" fill="none" stroke="#214634" strokeWidth="7" />
                  <path d="M 310 0 L 285 220" fill="none" stroke="#214634" strokeWidth="5" />
                  <rect x="195" y="72" width="88" height="58" fill="#9DF01B" fillOpacity="0.14" stroke="#9DF01B" strokeOpacity="0.55" strokeWidth="1" />
                  <text x="20" y="136" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                    BAHIR DAR CORRIDOR
                  </text>
                  <text x="198" y="66" fill="#E2E8F0" fontSize="8" fontFamily="monospace">
                    TANA SUB CITY
                  </text>
                  <circle cx="236" cy="101" r="22" fill="#9DF01B" fillOpacity="0.2" />
                  <circle cx="236" cy="101" r="10" fill="#9DF01B" fillOpacity="0.35" />
                  <circle cx="236" cy="101" r="5" fill="#9DF01B" stroke="#193829" strokeWidth="1.5" />
                </svg>

                <a
                  href={contactPage.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#9DF01B] px-3.5 py-1.5 text-[10px] font-bold text-[#16201B] shadow hover:bg-[#B2F745]"
                >
                  Open in Maps →
                </a>
              </div>
              <div className="mt-2 font-mono text-[10px] text-[#5B6560] uppercase">
                {contactPage.mapCoordinatesLabel}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
