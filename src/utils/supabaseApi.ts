import { supabase } from '../lib/supabase';
import type { LeadInquiry, LeadStatus, SiteContent } from '../types/siteData';
import { mergeWithDefaultContent, optimizeImageToBlob } from './storage';

const SITE_CONTENT_ROW_ID = 'main';
const MEDIA_BUCKET = 'site-media';

interface LeadRow {
  id: string;
  created_at: string;
  name: string;
  organization: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  capacity_or_depth: string;
  notes: string;
  status: string;
  internal_notes: string;
  source: string;
  email_relay_status: string | null;
}

function rowToLead(row: LeadRow): LeadInquiry {
  return {
    id: row.id,
    createdAt: row.created_at,
    name: row.name,
    organization: row.organization ?? '',
    phone: row.phone,
    email: row.email ?? '',
    service: row.service,
    location: row.location ?? '',
    capacityOrDepth: row.capacity_or_depth ?? '',
    notes: row.notes ?? '',
    status: (row.status as LeadStatus) || 'New',
    internalNotes: row.internal_notes ?? '',
    source:
      row.source === 'Manual Entry' || row.source === 'Sample Lead'
        ? row.source
        : 'Website Form',
    emailRelayStatus:
      row.email_relay_status === 'delivered' || row.email_relay_status === 'local-only'
        ? row.email_relay_status
        : undefined,
  };
}

function leadToRow(lead: LeadInquiry): LeadRow {
  return {
    id: lead.id,
    created_at: lead.createdAt,
    name: lead.name,
    organization: lead.organization,
    phone: lead.phone,
    email: lead.email,
    service: lead.service,
    location: lead.location,
    capacity_or_depth: lead.capacityOrDepth,
    notes: lead.notes,
    status: lead.status,
    internal_notes: lead.internalNotes,
    source: lead.source,
    email_relay_status: lead.emailRelayStatus ?? null,
  };
}

export async function fetchRemoteSiteContent(): Promise<SiteContent | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', SITE_CONTENT_ROW_ID)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!data?.content) return null;
  return mergeWithDefaultContent(data.content as Partial<SiteContent>);
}

export async function saveRemoteSiteContent(content: SiteContent): Promise<void> {
  if (!supabase) return;
  const { data: userData } = await supabase.auth.getUser();
  const { error } = await supabase.from('site_content').upsert(
    {
      id: SITE_CONTENT_ROW_ID,
      content,
      updated_at: new Date().toISOString(),
      updated_by: userData.user?.id ?? null,
    },
    { onConflict: 'id' }
  );

  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchRemoteLeads(): Promise<LeadInquiry[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('lead_inquiries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return ((data as LeadRow[] | null) ?? []).map(rowToLead);
}

export async function insertRemoteLead(lead: LeadInquiry): Promise<void> {
  if (!supabase) return;
  // Intentionally omit .select() because anonymous visitors only have INSERT permission.
  const { error } = await supabase.from('lead_inquiries').insert(leadToRow(lead));
  if (error) {
    throw new Error(error.message);
  }
}

export async function updateRemoteLead(
  id: string,
  patch: Partial<LeadInquiry>
): Promise<void> {
  if (!supabase) return;
  const dbPatch: Record<string, unknown> = {};
  if (patch.status !== undefined) dbPatch.status = patch.status;
  if (patch.internalNotes !== undefined) dbPatch.internal_notes = patch.internalNotes;
  if (patch.name !== undefined) dbPatch.name = patch.name;
  if (patch.organization !== undefined) dbPatch.organization = patch.organization;
  if (patch.phone !== undefined) dbPatch.phone = patch.phone;
  if (patch.email !== undefined) dbPatch.email = patch.email;
  if (patch.service !== undefined) dbPatch.service = patch.service;
  if (patch.location !== undefined) dbPatch.location = patch.location;
  if (patch.capacityOrDepth !== undefined) {
    dbPatch.capacity_or_depth = patch.capacityOrDepth;
  }
  if (patch.notes !== undefined) dbPatch.notes = patch.notes;

  const { error } = await supabase
    .from('lead_inquiries')
    .update(dbPatch)
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteRemoteLead(id: string): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('lead_inquiries').delete().eq('id', id);
  if (error) {
    throw new Error(error.message);
  }
}

export async function uploadImageToSupabase(file: File): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }
  const { blob, contentType, ext } = await optimizeImageToBlob(file);
  const safeBase = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .slice(0, 40) || 'image';
  const filePath = `uploads/${Date.now()}-${safeBase}-${Math.random()
    .toString(36)
    .slice(2, 6)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, blob, {
      contentType,
      cacheControl: '31536000',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}
