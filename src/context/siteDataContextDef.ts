import { createContext, useContext } from 'react';
import type { LeadInquiry, SiteContent } from '../types/siteData';

export interface SiteBackupPayload {
  version: number;
  exportedAt: string;
  content: SiteContent;
  leads: LeadInquiry[];
}

export type CloudSyncState = 'local' | 'idle' | 'saving' | 'saved' | 'error';

export interface AddLeadResult {
  lead: LeadInquiry;
  cloudSaved: boolean;
  error?: string;
}

export interface SiteDataContextValue {
  content: SiteContent;
  leads: LeadInquiry[];
  hydrated: boolean;
  lastSavedAt: string | null;
  cloudEnabled: boolean;
  cloudSyncState: CloudSyncState;
  cloudError: string | null;
  adminUserEmail: string | null;
  authChecking: boolean;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  syncContentNow: () => Promise<boolean>;
  addLead: (
    lead: Omit<LeadInquiry, 'id' | 'createdAt' | 'status' | 'internalNotes'>
  ) => Promise<AddLeadResult>;
  updateLead: (id: string, patch: Partial<LeadInquiry>) => void;
  deleteLead: (id: string) => void;
  refreshLeadsFromCloud: () => Promise<void>;
  signInCloudAdmin: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  signOutCloudAdmin: () => Promise<void>;
  exportBackup: () => SiteBackupPayload;
  importBackup: (payload: Partial<SiteBackupPayload>) => boolean;
  resetAllData: () => void;
}

export const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
