import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { WorkuLogo } from '../components/WorkuLogo';
import { CompanyCredentialsTab } from '../components/admin/CompanyCredentialsTab';
import { LeadsTab } from '../components/admin/LeadsTab';
import { PortfolioTab } from '../components/admin/PortfolioTab';
import { useSiteData, type SiteBackupPayload } from '../context/siteDataContextDef';
import {
  DEFAULT_ADMIN_PASSCODE,
  getAdminPasscode,
  isAdminAuthenticated,
  setAdminAuthenticated,
  setAdminPasscode,
} from '../utils/storage';

type AdminTab = 'leads' | 'portfolio' | 'company';

export function AdminPage() {
  const {
    leads,
    lastSavedAt,
    cloudEnabled,
    cloudSyncState,
    cloudError,
    adminUserEmail,
    authChecking,
    syncContentNow,
    refreshLeadsFromCloud,
    signInCloudAdmin,
    signOutCloudAdmin,
    exportBackup,
    importBackup,
    resetAllData,
  } = useSiteData();

  const [localAuthed, setLocalAuthed] = useState(() => isAdminAuthenticated());
  const [emailInput, setEmailInput] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('leads');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [newPasscode, setNewPasscode] = useState('');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const restoreInputRef = useRef<HTMLInputElement>(null);

  const authed = cloudEnabled ? Boolean(adminUserEmail) : localAuthed;
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;
  const usingDefaultPasscode = getAdminPasscode() === DEFAULT_ADMIN_PASSCODE;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (cloudEnabled) {
      setAuthSubmitting(true);
      const res = await signInCloudAdmin(emailInput, passcodeInput);
      setAuthSubmitting(false);
      if (res.ok) {
        setPasscodeInput('');
      } else {
        setAuthError(res.error || 'Could not sign in with Supabase Auth.');
      }
      return;
    }

    if (passcodeInput.trim() === getAdminPasscode()) {
      setAdminAuthenticated(true);
      setLocalAuthed(true);
      setPasscodeInput('');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogout = async () => {
    if (cloudEnabled) {
      await signOutCloudAdmin();
    } else {
      setAdminAuthenticated(false);
      setLocalAuthed(false);
    }
  };

  const handleExportBackup = () => {
    const payload = exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `worku-plc-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusBanner('Backup exported as JSON.');
  };

  const handleRestoreBackup = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<SiteBackupPayload>;
      const ok = importBackup(parsed);
      setStatusBanner(
        ok ? 'Backup restored successfully.' : 'Invalid backup file format.'
      );
    } catch {
      setStatusBanner('Could not parse backup JSON file.');
    }
  };

  const handleChangePasscode = (e: FormEvent) => {
    e.preventDefault();
    if (newPasscode.trim().length < 4) return;
    setAdminPasscode(newPasscode.trim());
    setNewPasscode('');
    setShowSettingsModal(false);
    setStatusBanner('Local admin passcode updated.');
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Reset all pages, projects, images, and credentials back to defaults?'
      )
    ) {
      resetAllData();
      setShowSettingsModal(false);
      setStatusBanner('Site data reset to defaults.');
    }
  };

  const handleManualSync = async () => {
    const ok = await syncContentNow();
    await refreshLeadsFromCloud();
    if (ok) {
      setStatusBanner('Content and leads synced with Supabase.');
    }
  };

  if (cloudEnabled && authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F6F5] px-4">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-xs font-semibold text-[#193829] shadow-sm">
          Checking Supabase session...
        </div>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-[#F4F6F5] px-4 py-12">
        <div className="hero-dots pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <WorkuLogo className="h-11 w-auto" />
            <span className="inline-flex items-center gap-1 rounded-full bg-[#193829] px-3 py-1 font-mono text-[10px] font-bold text-[#9DF01B] uppercase">
              <Lock className="h-3 w-3" />
              {cloudEnabled ? 'Supabase Auth' : 'Local Admin'}
            </span>
          </div>

          <h1 className="font-heading mt-6 text-2xl font-extrabold text-[#16201B]">
            Worku PLC Admin Board
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5B6560]">
            Manage incoming quote requests, update projects, services, page copy, images, and company credentials.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {cloudEnabled && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                  Admin Email
                </label>
                <input
                  required
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@workuplc.com"
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3.5 py-3 text-sm text-[#16201B] focus:border-[#193829] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#16201B]">
                {cloudEnabled ? 'Password' : 'Admin Passcode'}
              </label>
              <div className="relative">
                <input
                  required
                  type={showPasscode ? 'text' : 'password'}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder={cloudEnabled ? 'Enter your password' : 'Enter admin passcode'}
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] py-3 pl-3.5 pr-10 text-sm text-[#16201B] focus:border-[#193829] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#16201B]"
                  aria-label="Toggle passcode visibility"
                >
                  {showPasscode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full rounded-full bg-[#193829] py-3 text-xs font-bold text-white transition-colors hover:bg-[#214634] disabled:opacity-60"
            >
              {authSubmitting ? 'Signing In...' : 'Sign In to Admin Board →'}
            </button>
          </form>

          {!cloudEnabled && usingDefaultPasscode && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F4F6F5] p-3 text-[11px] text-[#5B6560]">
              Default local passcode:{' '}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-[#193829]">
                {DEFAULT_ADMIN_PASSCODE}
              </code>{' '}
              (running in browser storage mode until <code className="font-mono">.env.local</code> Supabase keys are added).
            </div>
          )}

          <div className="mt-5 text-center">
            <Link
              to="/"
              className="text-xs font-semibold text-[#193829] hover:underline"
            >
              ← Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6F5] text-[#16201B]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <WorkuLogo className="h-9 w-auto" />
            <div className="border-l border-slate-200 pl-3">
              <div className="flex items-center gap-2">
                <span className="font-heading text-sm font-extrabold text-[#16201B]">
                  Admin Board
                </span>
                {cloudEnabled ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#193829] px-2 py-0.5 text-[10px] font-semibold text-[#9DF01B]">
                    <Cloud className="h-3 w-3" />
                    Supabase
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSetupModal(true)}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-900 hover:bg-amber-100"
                  >
                    <CloudOff className="h-3 w-3" />
                    Local Mode · Connect DB
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#5B6560]">
                {cloudSyncState === 'error' ? (
                  <>
                    <AlertTriangle className="h-3 w-3 text-red-600" />
                    <span className="text-red-700">Cloud sync error</span>
                  </>
                ) : cloudSyncState === 'saving' ? (
                  <span>Syncing to Supabase...</span>
                ) : (
                  <>
                    <CheckCircle2 className="h-3 w-3 text-[#193829]" />
                    <span>
                      {cloudEnabled
                        ? `${adminUserEmail} · ${lastSavedAt ? `Synced ${new Date(lastSavedAt).toLocaleTimeString()}` : 'Connected'}`
                        : lastSavedAt
                          ? `Saved locally at ${new Date(lastSavedAt).toLocaleTimeString()}`
                          : 'Local CMS ready'}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={restoreInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                void handleRestoreBackup(e.target.files?.[0]);
                e.target.value = '';
              }}
            />

            {cloudEnabled && (
              <button
                type="button"
                onClick={() => void handleManualSync()}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#16201B] hover:border-[#193829]"
                title="Push current content and refresh leads from Supabase"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#193829]" />
                <span className="hidden sm:inline">Sync DB</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#16201B] hover:border-[#193829]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Backup</span>
            </button>

            <button
              type="button"
              onClick={() => restoreInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#16201B] hover:border-[#193829]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Restore</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSettingsModal(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#16201B] hover:border-[#193829]"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {cloudEnabled ? 'Settings' : 'Passcode'}
              </span>
            </button>

            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#9DF01B] px-3.5 py-1.5 text-xs font-bold text-[#16201B] hover:bg-[#B2F745]"
            >
              View Site
              <ExternalLink className="h-3 w-3" />
            </Link>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#193829] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#214634]"
            >
              <LogOut className="h-3.5 w-3.5 text-[#9DF01B]" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {cloudError && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
            <span>Supabase Error: {cloudError}</span>
            <button
              type="button"
              onClick={() => void handleManualSync()}
              className="font-bold underline"
            >
              Retry Sync
            </button>
          </div>
        )}

        {statusBanner && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-[#193829]/20 bg-[#193829] px-4 py-2.5 text-xs font-medium text-white">
            <span>{statusBanner}</span>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              className="text-[#9DF01B] hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Clean 3-Section Sidebar */}
          <aside className="lg:col-span-3">
            <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs lg:flex-col">
              <button
                type="button"
                onClick={() => setActiveTab('leads')}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-xs font-semibold transition-colors ${
                  activeTab === 'leads'
                    ? 'bg-[#193829] text-white'
                    : 'text-[#5B6560] hover:bg-[#F4F6F5] hover:text-[#16201B]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Inbox
                    className={`h-4 w-4 ${activeTab === 'leads' ? 'text-[#9DF01B]' : 'text-[#193829]'}`}
                  />
                  1. Quote &amp; Survey Inbox
                </span>
                {newLeadsCount > 0 && (
                  <span className="rounded-full bg-[#9DF01B] px-2 py-0.5 font-mono text-[10px] font-bold text-[#16201B]">
                    {newLeadsCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('portfolio')}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-3 text-left text-xs font-semibold transition-colors ${
                  activeTab === 'portfolio'
                    ? 'bg-[#193829] text-white'
                    : 'text-[#5B6560] hover:bg-[#F4F6F5] hover:text-[#16201B]'
                }`}
              >
                <Layers
                  className={`h-4 w-4 ${activeTab === 'portfolio' ? 'text-[#9DF01B]' : 'text-[#193829]'}`}
                />
                2. Portfolio &amp; Pages
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('company')}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-3 text-left text-xs font-semibold transition-colors ${
                  activeTab === 'company'
                    ? 'bg-[#193829] text-white'
                    : 'text-[#5B6560] hover:bg-[#F4F6F5] hover:text-[#16201B]'
                }`}
              >
                <ShieldCheck
                  className={`h-4 w-4 ${activeTab === 'company' ? 'text-[#9DF01B]' : 'text-[#193829]'}`}
                />
                3. Company &amp; Licenses
              </button>
            </nav>
          </aside>

          {/* Active Workspace */}
          <main className="lg:col-span-9">
            {activeTab === 'leads' && <LeadsTab />}
            {activeTab === 'portfolio' && <PortfolioTab />}
            {activeTab === 'company' && <CompanyCredentialsTab />}
          </main>
        </div>
      </div>

      {/* Supabase Setup Guide Modal (shown when running in local mode) */}
      {showSetupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-heading text-base font-bold text-[#16201B]">
                Connect Supabase Cloud Database &amp; Storage
              </h3>
              <button
                type="button"
                onClick={() => setShowSetupModal(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ol className="mt-4 space-y-3 text-xs leading-relaxed text-[#5B6560]">
              <li>
                <span className="font-bold text-[#16201B]">1. Run the SQL Schema:</span>{' '}
                Open your Supabase Dashboard → <strong>SQL Editor</strong> and run the contents of{' '}
                <code className="rounded bg-[#F4F6F5] px-1.5 py-0.5 font-mono text-[#193829]">
                  supabase/schema.sql
                </code>
                . This creates <code className="font-mono">site_content</code>,{' '}
                <code className="font-mono">lead_inquiries</code>, and the public{' '}
                <code className="font-mono">site-media</code> bucket.
              </li>
              <li>
                <span className="font-bold text-[#16201B]">2. Add Your Admin Account:</span>{' '}
                In Supabase <strong>Authentication → Providers → Email</strong>, disable public signups, then create your admin user under <strong>Authentication → Users</strong>.
              </li>
              <li>
                <span className="font-bold text-[#16201B]">3. Add Environment Keys:</span>{' '}
                Copy <code className="font-mono">.env.example</code> to{' '}
                <code className="font-mono">.env.local</code>, paste{' '}
                <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
                <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>, and restart the dev server.
              </li>
            </ol>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowSetupModal(false)}
                className="rounded-full bg-[#193829] px-5 py-2 text-xs font-semibold text-white"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Passcode / Settings & Reset Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-heading text-base font-bold text-[#16201B]">
                Admin Settings &amp; Reset
              </h3>
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!cloudEnabled && (
              <form onSubmit={handleChangePasscode} className="mt-4 space-y-3">
                <label className="block text-xs font-semibold text-[#16201B]">
                  Change Local Admin Passcode
                </label>
                <input
                  type="password"
                  minLength={4}
                  required
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  placeholder="New passcode (min 4 characters)"
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#193829] px-4 py-2 text-xs font-semibold text-white hover:bg-[#214634]"
                >
                  Update Passcode
                </button>
              </form>
            )}

            <div className={!cloudEnabled ? 'mt-6 border-t border-slate-200 pt-4' : 'mt-4'}>
              <div className="text-xs font-semibold text-[#16201B]">
                Restore Factory Content
              </div>
              <p className="mt-1 text-[11px] text-[#5B6560]">
                Reverts all pages, projects, images, and credentials back to the default template data{cloudEnabled ? ' and syncs to Supabase' : ''}.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Content to Defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
