import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { DEFAULT_LEADS, DEFAULT_SITE_CONTENT } from '../data/defaultSiteData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { LeadInquiry, SiteContent } from '../types/siteData';
import {
  loadPersistedContent,
  loadPersistedLeads,
  mergeWithDefaultContent,
  savePersistedContent,
  savePersistedLeads,
} from '../utils/storage';
import {
  deleteRemoteLead,
  fetchRemoteLeads,
  fetchRemoteSiteContent,
  insertRemoteLead,
  saveRemoteSiteContent,
  updateRemoteLead,
} from '../utils/supabaseApi';
import {
  SiteDataContext,
  type AddLeadResult,
  type CloudSyncState,
  type SiteBackupPayload,
} from './siteDataContextDef';

const SYNC_CHANNEL = 'worku_plc_cms_sync';

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() =>
    structuredClone(DEFAULT_SITE_CONTENT)
  );
  const [leads, setLeads] = useState<LeadInquiry[]>(() =>
    isSupabaseConfigured ? [] : structuredClone(DEFAULT_LEADS)
  );
  const [hydrated, setHydrated] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [cloudSyncState, setCloudSyncState] = useState<CloudSyncState>(
    isSupabaseConfigured ? 'idle' : 'local'
  );
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [adminUserEmail, setAdminUserEmail] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(isSupabaseConfigured);

  const channelRef = useRef<BroadcastChannel | null>(null);
  const contentSaveTimerRef = useRef<number | null>(null);
  const leadNoteTimersRef = useRef<Map<string, number>>(new Map());
  const latestContentRef = useRef<SiteContent>(content);

  useEffect(() => {
    latestContentRef.current = content;
  }, [content]);

  const broadcast = useCallback((type: 'content' | 'leads', payload: unknown) => {
    try {
      channelRef.current?.postMessage({ type, payload });
    } catch {
      // ignore if channel cannot clone
    }
  }, []);

  const refreshLeadsFromCloud = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const remoteLeads = await fetchRemoteLeads();
      setLeads(remoteLeads);
      void savePersistedLeads(remoteLeads);
      broadcast('leads', remoteLeads);
    } catch (err) {
      setCloudError(err instanceof Error ? err.message : 'Failed to load leads from Supabase');
    }
  }, [broadcast]);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      const [localContent, localLeads] = await Promise.all([
        loadPersistedContent(),
        loadPersistedLeads(),
      ]);
      if (!active) return;

      setContent(localContent);
      if (!isSupabaseConfigured) {
        setLeads(localLeads);
        setHydrated(true);
        return;
      }

      // Fetch public site content from Supabase Postgres
      try {
        const remoteContent = await fetchRemoteSiteContent();
        if (active && remoteContent) {
          setContent(remoteContent);
          void savePersistedContent(remoteContent);
        }
      } catch (err) {
        if (active) {
          setCloudError(
            err instanceof Error ? err.message : 'Could not load remote site content'
          );
        }
      }

      // Check existing Supabase Auth session
      if (supabase) {
        const { data } = await supabase.auth.getSession();
        if (active) {
          const email = data.session?.user?.email ?? null;
          setAdminUserEmail(email);
          setAuthChecking(false);
          if (email) {
            void refreshLeadsFromCloud();
          }
        }
      }

      if (active) {
        setHydrated(true);
      }
    }

    void bootstrap();

    let authUnsubscribe: (() => void) | undefined;
    if (isSupabaseConfigured && supabase) {
      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        const email = session?.user?.email ?? null;
        setAdminUserEmail(email);
        setAuthChecking(false);
        if (email) {
          void refreshLeadsFromCloud();
        } else {
          setLeads([]);
        }
      });
      authUnsubscribe = () => listener.subscription.unsubscribe();
    }

    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(SYNC_CHANNEL);
      channelRef.current = ch;
      ch.onmessage = (event: MessageEvent<{ type: string; payload: unknown }>) => {
        if (event.data?.type === 'content') {
          setContent(mergeWithDefaultContent(event.data.payload as Partial<SiteContent>));
        } else if (event.data?.type === 'leads' && Array.isArray(event.data.payload)) {
          setLeads(event.data.payload as LeadInquiry[]);
        }
      };
    }

    const noteTimers = leadNoteTimersRef.current;

    return () => {
      active = false;
      authUnsubscribe?.();
      channelRef.current?.close();
      if (contentSaveTimerRef.current !== null) {
        window.clearTimeout(contentSaveTimerRef.current);
      }
      noteTimers.forEach((timerId) => window.clearTimeout(timerId));
      noteTimers.clear();
    };
  }, [refreshLeadsFromCloud]);

  const syncContentNow = useCallback(async (): Promise<boolean> => {
    if (!isSupabaseConfigured) return true;
    if (contentSaveTimerRef.current !== null) {
      window.clearTimeout(contentSaveTimerRef.current);
      contentSaveTimerRef.current = null;
    }
    setCloudSyncState('saving');
    try {
      await saveRemoteSiteContent(latestContentRef.current);
      setCloudSyncState('saved');
      setCloudError(null);
      setLastSavedAt(new Date().toISOString());
      return true;
    } catch (err) {
      setCloudSyncState('error');
      setCloudError(err instanceof Error ? err.message : 'Failed to save to Supabase');
      return false;
    }
  }, []);

  const updateContent = useCallback(
    (updater: (prev: SiteContent) => SiteContent) => {
      setContent((prev) => {
        const next = updater(prev);
        latestContentRef.current = next;
        void savePersistedContent(next);
        broadcast('content', next);
        setLastSavedAt(new Date().toISOString());

        if (isSupabaseConfigured) {
          setCloudSyncState('saving');
          if (contentSaveTimerRef.current !== null) {
            window.clearTimeout(contentSaveTimerRef.current);
          }
          contentSaveTimerRef.current = window.setTimeout(() => {
            contentSaveTimerRef.current = null;
            void saveRemoteSiteContent(latestContentRef.current)
              .then(() => {
                setCloudSyncState('saved');
                setCloudError(null);
                setLastSavedAt(new Date().toISOString());
              })
              .catch((err) => {
                setCloudSyncState('error');
                setCloudError(
                  err instanceof Error ? err.message : 'Failed to sync content to Supabase'
                );
              });
          }, 700);
        }

        return next;
      });
    },
    [broadcast]
  );

  const addLead = useCallback(
    async (
      lead: Omit<LeadInquiry, 'id' | 'createdAt' | 'status' | 'internalNotes'>
    ): Promise<AddLeadResult> => {
      const newLead: LeadInquiry = {
        ...lead,
        id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
        status: 'New',
        internalNotes: '',
      };

      setLeads((prev) => {
        const next = [newLead, ...prev];
        void savePersistedLeads(next);
        broadcast('leads', next);
        setLastSavedAt(new Date().toISOString());
        return next;
      });

      if (!isSupabaseConfigured) {
        return { lead: newLead, cloudSaved: false };
      }

      try {
        await insertRemoteLead(newLead);
        setCloudError(null);
        return { lead: newLead, cloudSaved: true };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to insert inquiry into Supabase';
        setCloudError(message);
        return { lead: newLead, cloudSaved: false, error: message };
      }
    },
    [broadcast]
  );

  const updateLead = useCallback(
    (id: string, patch: Partial<LeadInquiry>) => {
      setLeads((prev) => {
        const next = prev.map((item) => (item.id === id ? { ...item, ...patch } : item));
        void savePersistedLeads(next);
        broadcast('leads', next);
        setLastSavedAt(new Date().toISOString());
        return next;
      });

      if (!isSupabaseConfigured) return;

      const isOnlyInternalNotes =
        Object.keys(patch).length === 1 && patch.internalNotes !== undefined;

      if (isOnlyInternalNotes) {
        const existingTimer = leadNoteTimersRef.current.get(id);
        if (existingTimer !== undefined) {
          window.clearTimeout(existingTimer);
        }
        const timerId = window.setTimeout(() => {
          leadNoteTimersRef.current.delete(id);
          void updateRemoteLead(id, patch).catch((err) => {
            setCloudSyncState('error');
            setCloudError(
              err instanceof Error ? err.message : 'Failed to update lead notes'
            );
          });
        }, 600);
        leadNoteTimersRef.current.set(id, timerId);
      } else {
        void updateRemoteLead(id, patch)
          .then(() => {
            setCloudSyncState('saved');
            setCloudError(null);
          })
          .catch((err) => {
            setCloudSyncState('error');
            setCloudError(err instanceof Error ? err.message : 'Failed to update lead');
          });
      }
    },
    [broadcast]
  );

  const deleteLead = useCallback(
    (id: string) => {
      setLeads((prev) => {
        const next = prev.filter((item) => item.id !== id);
        void savePersistedLeads(next);
        broadcast('leads', next);
        setLastSavedAt(new Date().toISOString());
        return next;
      });

      if (isSupabaseConfigured) {
        void deleteRemoteLead(id).catch((err) => {
          setCloudSyncState('error');
          setCloudError(err instanceof Error ? err.message : 'Failed to delete lead');
        });
      }
    },
    [broadcast]
  );

  const signInCloudAdmin = useCallback(
    async (email: string, password: string) => {
      if (!supabase) {
        return { ok: false, error: 'Supabase is not configured.' };
      }
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        return { ok: false, error: error.message };
      }
      setAdminUserEmail(data.user?.email ?? email.trim());
      await refreshLeadsFromCloud();
      return { ok: true };
    },
    [refreshLeadsFromCloud]
  );

  const signOutCloudAdmin = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setAdminUserEmail(null);
    setLeads([]);
  }, []);

  const exportBackup = useCallback((): SiteBackupPayload => {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      content,
      leads,
    };
  }, [content, leads]);

  const importBackup = useCallback(
    (payload: Partial<SiteBackupPayload>): boolean => {
      if (!payload || (!payload.content && !payload.leads)) {
        return false;
      }
      if (payload.content) {
        const merged = mergeWithDefaultContent(payload.content);
        latestContentRef.current = merged;
        setContent(merged);
        void savePersistedContent(merged);
        broadcast('content', merged);
        if (isSupabaseConfigured) {
          void syncContentNow();
        }
      }
      if (Array.isArray(payload.leads) && !isSupabaseConfigured) {
        setLeads(payload.leads);
        void savePersistedLeads(payload.leads);
        broadcast('leads', payload.leads);
      }
      setLastSavedAt(new Date().toISOString());
      return true;
    },
    [broadcast, syncContentNow]
  );

  const resetAllData = useCallback(() => {
    const freshContent = structuredClone(DEFAULT_SITE_CONTENT);
    latestContentRef.current = freshContent;
    setContent(freshContent);
    void savePersistedContent(freshContent);
    broadcast('content', freshContent);

    if (isSupabaseConfigured) {
      void syncContentNow();
    } else {
      const freshLeads = structuredClone(DEFAULT_LEADS);
      setLeads(freshLeads);
      void savePersistedLeads(freshLeads);
      broadcast('leads', freshLeads);
    }
    setLastSavedAt(new Date().toISOString());
  }, [broadcast, syncContentNow]);

  return (
    <SiteDataContext.Provider
      value={{
        content,
        leads,
        hydrated,
        lastSavedAt,
        cloudEnabled: isSupabaseConfigured,
        cloudSyncState,
        cloudError,
        adminUserEmail,
        authChecking,
        updateContent,
        syncContentNow,
        addLead,
        updateLead,
        deleteLead,
        refreshLeadsFromCloud,
        signInCloudAdmin,
        signOutCloudAdmin,
        exportBackup,
        importBackup,
        resetAllData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}
