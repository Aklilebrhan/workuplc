import { useMemo, useState, type FormEvent } from 'react';
import {
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useSiteData } from '../../context/siteDataContextDef';
import type { LeadInquiry, LeadStatus } from '../../types/siteData';

const STATUS_OPTIONS: LeadStatus[] = [
  'New',
  'Survey Scheduled',
  'BoQ / Quote Sent',
  'Won',
  'Archived',
];

const STATUS_STYLES: Record<LeadStatus, string> = {
  New: 'bg-[#9DF01B] text-[#16201B]',
  'Survey Scheduled': 'bg-amber-100 text-amber-900',
  'BoQ / Quote Sent': 'bg-sky-100 text-sky-900',
  Won: 'bg-[#193829] text-[#9DF01B]',
  Archived: 'bg-slate-200 text-slate-600',
};

export function LeadsTab() {
  const { leads, content, addLead, updateLead, deleteLead } = useSiteData();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All');
  const [selectedId, setSelectedId] = useState<string | null>(() => leads[0]?.id ?? null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [draft, setDraft] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    service: content.contactPage.serviceOptions[0] ?? 'Solar Pumping System',
    location: '',
    capacityOrDepth: '',
    notes: '',
  });

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'All' && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.organization.toLowerCase().includes(q) ||
        lead.service.toLowerCase().includes(q) ||
        lead.location.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q)
      );
    });
  }, [leads, search, statusFilter]);

  const selectedLead: LeadInquiry | undefined =
    filteredLeads.find((l) => l.id === selectedId) ?? filteredLeads[0];

  const counts = useMemo(() => {
    return {
      total: leads.length,
      newCount: leads.filter((l) => l.status === 'New').length,
      scheduled: leads.filter((l) => l.status === 'Survey Scheduled').length,
      quotedOrWon: leads.filter(
        (l) => l.status === 'BoQ / Quote Sent' || l.status === 'Won'
      ).length,
    };
  }, [leads]);

  const handleExportCsv = () => {
    const headers = [
      'Date',
      'Status',
      'Name',
      'Organization',
      'Phone',
      'Email',
      'Service',
      'Location',
      'Capacity/Depth',
      'Brief',
      'Internal Notes',
    ];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = leads.map((l) =>
      [
        l.createdAt,
        l.status,
        l.name,
        l.organization,
        l.phone,
        l.email,
        l.service,
        l.location,
        l.capacityOrDepth,
        l.notes,
        l.internalNotes,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `worku-plc-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateLead = async (e: FormEvent) => {
    e.preventDefault();
    const { lead: created } = await addLead({
      ...draft,
      source: 'Manual Entry',
    });
    setSelectedId(created.id);
    setDraft({
      name: '',
      organization: '',
      phone: '',
      email: '',
      service: content.contactPage.serviceOptions[0] ?? 'Solar Pumping System',
      location: '',
      capacityOrDepth: '',
      notes: '',
    });
    setShowAddModal(false);
  };

  const toWhatsAppLink = (phone: string) => {
    const digits = phone.replace(/[^\d+]/g, '').replace(/^\+/, '');
    return `https://wa.me/${digits}`;
  };

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-[#5B6560]">Total Inquiries</div>
          <div className="font-heading mt-1 text-2xl font-extrabold text-[#16201B]">
            {counts.total}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-[#5B6560]">New / Unreviewed</div>
          <div className="font-heading mt-1 text-2xl font-extrabold text-[#193829]">
            {counts.newCount}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-[#5B6560]">Survey Scheduled</div>
          <div className="font-heading mt-1 text-2xl font-extrabold text-amber-700">
            {counts.scheduled}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-[#5B6560]">Quoted / Won</div>
          <div className="font-heading mt-1 text-2xl font-extrabold text-sky-800">
            {counts.quotedOrWon}
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client, service, location..."
              className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] py-2 pl-9 pr-3 text-xs text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', ...STATUS_OPTIONS] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                  statusFilter === st
                    ? 'bg-[#193829] text-[#9DF01B]'
                    : 'bg-[#F4F6F5] text-[#5B6560] hover:text-[#16201B]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={leads.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#16201B] hover:border-[#193829] disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#193829] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#214634]"
          >
            <Plus className="h-3.5 w-3.5 text-[#9DF01B]" />
            Log Inquiry
          </button>
        </div>
      </div>

      {/* Master-Detail View */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left List */}
        <div className="space-y-2.5 lg:col-span-5">
          {filteredLeads.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-[#5B6560]">
              No matching inquiries found.
            </div>
          ) : (
            filteredLeads.map((lead) => {
              const active = selectedLead?.id === lead.id;
              return (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => setSelectedId(lead.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-[#193829] bg-white shadow-md ring-1 ring-[#193829]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-heading text-sm font-bold text-[#16201B]">
                        {lead.name}
                      </div>
                      <div className="text-xs text-[#5B6560]">
                        {lead.organization || 'Direct Client'}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${STATUS_STYLES[lead.status]}`}
                    >
                      {lead.status}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5B6560]">
                    <span className="font-medium text-[#193829]">{lead.service}</span>
                    <span className="font-mono">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-7">
          {selectedLead ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-xl font-bold text-[#16201B]">
                      {selectedLead.name}
                    </h3>
                    <span className="rounded-full bg-[#F4F6F5] px-2.5 py-0.5 font-mono text-[10px] text-[#5B6560]">
                      {selectedLead.source}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#5B6560]">
                    {selectedLead.organization || 'No organization specified'} · Received{' '}
                    {new Date(selectedLead.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={selectedLead.status}
                    onChange={(e) =>
                      updateLead(selectedLead.id, { status: e.target.value as LeadStatus })
                    }
                    className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-1.5 text-xs font-semibold text-[#16201B] focus:border-[#193829] focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => deleteLead(selectedLead.id)}
                    className="rounded-xl border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    title="Delete inquiry"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F4F6F5] p-3 text-xs">
                  <div className="font-mono text-[10px] text-[#5B6560] uppercase">
                    Required Service
                  </div>
                  <div className="mt-1 font-semibold text-[#16201B]">
                    {selectedLead.service}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F4F6F5] p-3 text-xs">
                  <div className="font-mono text-[10px] text-[#5B6560] uppercase">
                    Site Location
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 font-semibold text-[#16201B]">
                    <MapPin className="h-3.5 w-3.5 text-[#193829]" />
                    {selectedLead.location || 'Not specified'}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F4F6F5] p-3 text-xs sm:col-span-2">
                  <div className="font-mono text-[10px] text-[#5B6560] uppercase">
                    Estimated Capacity / Well Depth
                  </div>
                  <div className="mt-1 font-semibold text-[#16201B]">
                    {selectedLead.capacityOrDepth || 'Not specified'}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-[#16201B]">Client Project Brief</div>
                <div className="mt-1.5 rounded-xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-[#5B6560]">
                  {selectedLead.notes || 'No extra notes submitted.'}
                </div>
              </div>

              {/* Quick Direct Follow-up Buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedLead.phone && (
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#193829] px-4 py-2 text-xs font-semibold text-white hover:bg-[#214634]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#9DF01B]" />
                    Call {selectedLead.phone}
                  </a>
                )}
                {selectedLead.phone && (
                  <a
                    href={toWhatsAppLink(selectedLead.phone)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#9DF01B] px-4 py-2 text-xs font-bold text-[#16201B] hover:bg-[#B2F745]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                )}
                {selectedLead.email && (
                  <a
                    href={`mailto:${selectedLead.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#16201B] hover:border-[#193829]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#193829]" />
                    {selectedLead.email}
                  </a>
                )}
              </div>

              {/* Internal Engineering Notes */}
              <div className="mt-5 border-t border-slate-200 pt-4">
                <label className="block text-xs font-semibold text-[#16201B]">
                  Internal Engineering / Follow-up Notes
                </label>
                <textarea
                  rows={3}
                  value={selectedLead.internalNotes}
                  onChange={(e) =>
                    updateLead(selectedLead.id, { internalNotes: e.target.value })
                  }
                  placeholder="Record survey dates, engineer assigned, or BoQ reference..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F6F5] p-3 text-xs text-[#16201B] focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-[#5B6560]">
              Select an inquiry on the left to view full site details and update its status.
            </div>
          )}
        </div>
      </div>

      {/* Add Manual Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-heading text-lg font-bold text-[#16201B]">
                Log Phone / Walk-In Inquiry
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="mt-4 space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="Client Name *"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  value={draft.organization}
                  onChange={(e) => setDraft({ ...draft, organization: e.target.value })}
                  placeholder="Organization"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  type="tel"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
                />
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  placeholder="Email"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={draft.service}
                  onChange={(e) => setDraft({ ...draft, service: e.target.value })}
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
                >
                  {content.contactPage.serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  placeholder="Site Location"
                  className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
              <input
                type="text"
                value={draft.capacityOrDepth}
                onChange={(e) => setDraft({ ...draft, capacityOrDepth: e.target.value })}
                placeholder="Capacity / Well Depth"
                className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <textarea
                rows={3}
                value={draft.notes}
                onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                placeholder="Project notes..."
                className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 focus:border-[#193829] focus:bg-white focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-[#5B6560]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#193829] px-5 py-2 font-semibold text-white hover:bg-[#214634]"
                >
                  Save Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
