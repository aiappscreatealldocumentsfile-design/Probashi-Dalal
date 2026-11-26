import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Eye,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Plus,
  Radio,
  Shield,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  completeInitialSetup,
  createStaffAccount,
  createTickerItem,
  decryptWhistleblowerVault,
  deleteAdminReport,
  deleteStaffAccount,
  deleteTickerItem,
  fetchAdminDashboard,
  fetchAuthStatus,
  getAdminToken,
  loginAdmin,
  markContactRead,
  moderateReport,
  requestSetupPreview,
  setAdminToken,
  updateStaffAccount,
  updateTickerItem,
  type AdminDashboardResponse,
  type AdminReportRow,
} from '../utils/api';
import { COUNTRIES, getCountryByCode } from '../utils/geography';
import { getCategoryById, ISSUE_CATEGORIES } from '../utils/categories';
import { TRANSLATIONS } from '../utils/i18n';
import type { AdminRole, Language, WhistleblowerIdentity } from '../types/portal';

interface AdminPortalViewProps {
  lang: Language;
  onDataChanged: () => void;
}

const ROLE_LABELS: Record<AdminRole, string> = {
  super_admin: 'Super Admin',
  co_admin: 'Co-Admin',
  moderator: 'Management / Moderator',
};

export function AdminPortalView({ lang, onDataChanged }: AdminPortalViewProps) {
  const t = TRANSLATIONS[lang];

  const [authStatus, setAuthStatus] = useState<{
    loading: boolean;
    requiresSetup: boolean;
    envAdminConfigured: boolean;
  }>({ loading: true, requiresSetup: false, envAdminConfigured: false });

  // Setup state
  const [setupUserId, setSetupUserId] = useState('mahtab');
  const [setupDisplayName, setSetupDisplayName] = useState('Al-Muntakim Hossain Mahtab');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupTotp, setSetupTotp] = useState<{
    secret: string;
    otpAuthUri: string;
    currentDemoCode: string;
  } | null>(null);
  const [setupTotpCode, setSetupTotpCode] = useState('');

  // Login state
  const [loginUserId, setLoginUserId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginTotpCode, setLoginTotpCode] = useState('');

  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Dashboard state
  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(null);
  const [activeTab, setActiveTab] = useState<'pending' | 'all' | 'ticker' | 'staff' | 'contacts'>('pending');
  const [actionError, setActionError] = useState('');
  const [actionNotice, setActionNotice] = useState('');

  // Decrypted whistleblower modal state
  const [vaultModal, setVaultModal] = useState<{
    caseNumber: string;
    identity: WhistleblowerIdentity | null;
  } | null>(null);

  // Ticker form
  const [tickerBn, setTickerBn] = useState('');
  const [tickerEn, setTickerEn] = useState('');
  const [tickerAr, setTickerAr] = useState('');
  const [tickerPriority, setTickerPriority] = useState<'urgent' | 'normal'>('urgent');

  // Staff creation form
  const [newStaffId, setNewStaffId] = useState('');
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffPassword, setNewStaffPassword] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<AdminRole>('moderator');
  const [staffProvisioning, setStaffProvisioning] = useState<{
    userId: string;
    secret: string;
    otpAuthUri: string;
    sampleCode: string;
  } | null>(null);

  const loadDashboard = useCallback(async () => {
    try {
      const data = await fetchAdminDashboard();
      setDashboard(data);
    } catch (err) {
      setAdminToken(null);
      setDashboard(null);
      setAuthError(err instanceof Error ? err.message : 'Session expired.');
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const status = await fetchAuthStatus();
        if (!mounted) return;
        setAuthStatus({ loading: false, ...status });
        if (status.requiresSetup) {
          const preview = await requestSetupPreview('mahtab');
          if (mounted) {
            setSetupTotp(preview);
          }
        } else if (getAdminToken()) {
          await loadDashboard();
        }
      } catch {
        if (mounted) {
          setAuthStatus({ loading: false, requiresSetup: false, envAdminConfigured: false });
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, [loadDashboard]);

  const handleSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!setupTotp) return;
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await completeInitialSetup({
        userId: setupUserId,
        displayName: setupDisplayName,
        password: setupPassword,
        totpSecret: setupTotp.secret,
        totpCode: setupTotpCode,
      });
      setAdminToken(res.token);
      setAuthStatus({ loading: false, requiresSetup: false, envAdminConfigured: false });
      await loadDashboard();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await loginAdmin({
        userId: loginUserId,
        password: loginPassword,
        totpCode: loginTotpCode,
      });
      setAdminToken(res.token);
      await loadDashboard();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    setAdminToken(null);
    setDashboard(null);
    setLoginPassword('');
    setLoginTotpCode('');
  };

  const handleModerate = async (
    rep: AdminReportRow,
    patch: { status?: 'pending' | 'published' | 'rejected'; verifiedEvidence?: boolean; countryCode?: string; category?: string }
  ) => {
    setActionError('');
    setActionNotice('');
    try {
      await moderateReport(rep.id, patch);
      await loadDashboard();
      onDataChanged();
      setActionNotice(`Updated ${rep.caseNumber}`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Moderation failed');
    }
  };

  const handleDecryptVault = async (rep: AdminReportRow) => {
    setActionError('');
    try {
      const res = await decryptWhistleblowerVault(rep.id);
      setVaultModal({ caseNumber: rep.caseNumber, identity: res.identity });
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to decrypt vault');
    }
  };

  const handleDeleteReport = async (rep: AdminReportRow) => {
    setActionError('');
    try {
      await deleteAdminReport(rep.id);
      await loadDashboard();
      onDataChanged();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const handleAddTicker = async (e: FormEvent) => {
    e.preventDefault();
    setActionError('');
    try {
      await createTickerItem({
        bn: tickerBn,
        en: tickerEn,
        ar: tickerAr,
        priority: tickerPriority,
      });
      setTickerBn('');
      setTickerEn('');
      setTickerAr('');
      await loadDashboard();
      onDataChanged();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to create ticker');
    }
  };

  const handleAddStaff = async (e: FormEvent) => {
    e.preventDefault();
    setActionError('');
    setStaffProvisioning(null);
    try {
      const res = await createStaffAccount({
        userId: newStaffId,
        displayName: newStaffName,
        password: newStaffPassword,
        role: newStaffRole,
      });
      setStaffProvisioning({
        userId: res.staff.userId,
        ...res.totpProvisioning,
      });
      setNewStaffId('');
      setNewStaffName('');
      setNewStaffPassword('');
      await loadDashboard();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to create staff account');
    }
  };

  if (authStatus.loading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-stone-600">
        Verifying security status...
      </main>
    );
  }

  // Unauthenticated View: Either First-Run Setup OR 2FA Login
  if (!dashboard) {
    return (
      <main className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="rounded border border-stone-300 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-[#0B2D59] text-white">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-stone-900">
                {authStatus.requiresSetup ? 'Initial Super Admin & 2FA Setup' : t.adminTitle}
              </h1>
              <p className="text-xs text-stone-600">proboshidalal.com · Encrypted Access</p>
            </div>
          </div>

          {authError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded border border-[#B91C1C]/30 bg-red-50 px-3 py-2.5 text-xs text-[#991B1B]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {authStatus.requiresSetup ? (
            <form onSubmit={handleSetupSubmit} className="mt-5 space-y-4">
              <p className="text-xs leading-relaxed text-stone-600">
                Claim the primary Super Admin account and activate Two-Factor Authentication (TOTP). Once claimed, this setup route locks permanently.
              </p>

              <div>
                <label htmlFor="setup-userid" className="mb-1 block text-xs font-semibold text-stone-800">
                  Super Admin User ID *
                </label>
                <input
                  id="setup-userid"
                  required
                  minLength={3}
                  value={setupUserId}
                  onChange={(e) => setSetupUserId(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="setup-name" className="mb-1 block text-xs font-semibold text-stone-800">
                  Display Name *
                </label>
                <input
                  id="setup-name"
                  required
                  value={setupDisplayName}
                  onChange={(e) => setSetupDisplayName(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="setup-password" className="mb-1 block text-xs font-semibold text-stone-800">
                  Strong Password (min 8 chars) *
                </label>
                <input
                  id="setup-password"
                  type="password"
                  required
                  minLength={8}
                  value={setupPassword}
                  onChange={(e) => setSetupPassword(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>

              {setupTotp && (
                <div className="rounded border border-[#0B2D59]/25 bg-[#F4F0E8] p-3.5 text-xs">
                  <div className="font-semibold text-[#0B2D59]">2FA Authenticator Enrollment Key</div>
                  <div className="mt-1 font-mono-tabular break-all text-stone-800">
                    Secret: {setupTotp.secret}
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-stone-300 pt-2">
                    <span className="text-stone-600">Current 6-digit TOTP code:</span>
                    <button
                      type="button"
                      onClick={() => setSetupTotpCode(setupTotp.currentDemoCode)}
                      className="font-mono-tabular font-bold text-[#0B2D59] underline cursor-pointer"
                    >
                      {setupTotp.currentDemoCode}
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="setup-totp" className="mb-1 block text-xs font-semibold text-stone-800">
                  Enter 6-Digit 2FA Code *
                </label>
                <input
                  id="setup-totp"
                  required
                  maxLength={6}
                  value={setupTotpCode}
                  onChange={(e) => setSetupTotpCode(e.target.value)}
                  placeholder="6-digit code"
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 font-mono-tabular text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={authBusy}
                className="w-full rounded bg-[#0B2D59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163D70] disabled:opacity-60 cursor-pointer"
              >
                {authBusy ? 'Activating...' : 'Claim Super Admin & Activate 2FA'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="login-userid" className="mb-1 block text-xs font-semibold text-stone-800">
                  Admin User ID *
                </label>
                <input
                  id="login-userid"
                  required
                  value={loginUserId}
                  onChange={(e) => setLoginUserId(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1 block text-xs font-semibold text-stone-800">
                  Password *
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>

              {!authStatus.envAdminConfigured && (
                <div>
                  <label htmlFor="login-totp" className="mb-1 block text-xs font-semibold text-stone-800">
                    2FA Authenticator Code (6 digits) *
                  </label>
                  <input
                    id="login-totp"
                    required
                    maxLength={6}
                    value={loginTotpCode}
                    onChange={(e) => setLoginTotpCode(e.target.value)}
                    placeholder="000000"
                    className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 font-mono-tabular text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full rounded bg-[#0B2D59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163D70] disabled:opacity-60 cursor-pointer"
              >
                {authBusy ? 'Authenticating...' : 'Sign In to Admin Console'}
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  const pendingReports = dashboard.reports.filter((r) => r.status === 'pending');
  const publishedReports = dashboard.reports.filter((r) => r.status !== 'pending');
  const canDecryptPii = dashboard.user.role === 'super_admin' || dashboard.user.role === 'co_admin';
  const isSuperAdmin = dashboard.user.role === 'super_admin';

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">{t.adminTitle}</h1>
          <p className="mt-1 text-xs text-stone-600">
            Signed in as <span className="font-semibold text-[#0B2D59]">{dashboard.user.displayName}</span> ·{' '}
            <span className="font-mono-tabular font-semibold text-[#9A3412]">
              {ROLE_LABELS[dashboard.user.role]}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded border border-stone-200 bg-white p-4">
          <div className="text-xs text-stone-500">Pending Review Queue</div>
          <div className="mt-1 font-mono-tabular text-2xl font-bold text-[#B91C1C]">
            {pendingReports.length}
          </div>
        </div>
        <div className="rounded border border-stone-200 bg-white p-4">
          <div className="text-xs text-stone-500">Published / Archived</div>
          <div className="mt-1 font-mono-tabular text-2xl font-bold text-[#14532D]">
            {publishedReports.filter((r) => r.status === 'published').length}
          </div>
        </div>
        <div className="rounded border border-stone-200 bg-white p-4">
          <div className="text-xs text-stone-500">Breaking Ticker Items</div>
          <div className="mt-1 font-mono-tabular text-2xl font-bold text-[#0B2D59]">
            {dashboard.ticker.filter((x) => x.active).length}
          </div>
        </div>
        <div className="rounded border border-stone-200 bg-white p-4">
          <div className="text-xs text-stone-500">Staff Roster Capacity</div>
          <div className="mt-1 font-mono-tabular text-2xl font-bold text-stone-900">
            {dashboard.staffCount} / {dashboard.maxStaffAccounts}
          </div>
        </div>
      </div>

      {actionError && (
        <div role="alert" className="mt-4 rounded border border-[#B91C1C]/30 bg-red-50 px-4 py-2.5 text-sm text-[#991B1B]">
          {actionError}
        </div>
      )}
      {actionNotice && (
        <div className="mt-4 rounded border border-[#14532D]/30 bg-emerald-50 px-4 py-2.5 text-sm text-[#14532D]">
          {actionNotice}
        </div>
      )}

      {/* Workspace Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-stone-200 pb-3" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'pending'}
          onClick={() => setActiveTab('pending')}
          className={`rounded px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
            activeTab === 'pending' ? 'bg-[#0B2D59] text-white' : 'bg-white text-stone-700 border border-stone-200'
          }`}
        >
          Pending Review ({pendingReports.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'all'}
          onClick={() => setActiveTab('all')}
          className={`rounded px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
            activeTab === 'all' ? 'bg-[#0B2D59] text-white' : 'bg-white text-stone-700 border border-stone-200'
          }`}
        >
          Published &amp; Archive ({publishedReports.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ticker'}
          onClick={() => setActiveTab('ticker')}
          className={`inline-flex items-center gap-1.5 rounded px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
            activeTab === 'ticker' ? 'bg-[#0B2D59] text-white' : 'bg-white text-stone-700 border border-stone-200'
          }`}
        >
          <Radio className="h-3.5 w-3.5" />
          <span>Breaking Ticker ({dashboard.ticker.length})</span>
        </button>
        {isSuperAdmin && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'staff'}
            onClick={() => setActiveTab('staff')}
            className={`inline-flex items-center gap-1.5 rounded px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
              activeTab === 'staff' ? 'bg-[#0B2D59] text-white' : 'bg-white text-stone-700 border border-stone-200'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Staff RBAC ({dashboard.staffCount}/30)</span>
          </button>
        )}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'contacts'}
          onClick={() => setActiveTab('contacts')}
          className={`inline-flex items-center gap-1.5 rounded px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
            activeTab === 'contacts' ? 'bg-[#0B2D59] text-white' : 'bg-white text-stone-700 border border-stone-200'
          }`}
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Inbox ({dashboard.contacts.length})</span>
        </button>
      </div>

      {/* Tab 1 & 2: Report Moderation */}
      {(activeTab === 'pending' || activeTab === 'all') && (
        <div className="mt-6 space-y-4">
          {(activeTab === 'pending' ? pendingReports : publishedReports).length === 0 ? (
            <div className="rounded border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
              No reports in this queue.
            </div>
          ) : (
            (activeTab === 'pending' ? pendingReports : publishedReports).map((rep) => {
              const country = getCountryByCode(rep.countryCode);
              const cat = getCategoryById(rep.category);
              return (
                <article
                  key={rep.id}
                  className="rounded border border-stone-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono-tabular font-bold text-[#0B2D59]">{rep.caseNumber}</span>
                        <span>·</span>
                        <span className="font-semibold text-stone-800">{country?.name.en}</span>
                        <span>·</span>
                        <span>{cat.name.en}</span>
                        <span>·</span>
                        <span
                          className={`font-semibold uppercase ${
                            rep.status === 'published'
                              ? 'text-[#14532D]'
                              : rep.status === 'rejected'
                              ? 'text-[#B91C1C]'
                              : 'text-[#D97706]'
                          }`}
                        >
                          {rep.status}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-stone-900">
                        {rep.title[lang] || rep.title.bn || rep.title.en}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {canDecryptPii && rep.hasIdentityVault && (
                        <button
                          type="button"
                          onClick={() => handleDecryptVault(rep)}
                          className="inline-flex items-center gap-1.5 rounded border border-[#0B2D59] px-3 py-1.5 text-xs font-semibold text-[#0B2D59] hover:bg-[#0B2D59] hover:text-white cursor-pointer"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          <span>Decrypt Submitter ID</span>
                        </button>
                      )}

                      {rep.status !== 'published' && (
                        <button
                          type="button"
                          onClick={() => handleModerate(rep, { status: 'published', verifiedEvidence: true })}
                          className="inline-flex items-center gap-1.5 rounded bg-[#14532D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#166534] cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Approve &amp; Publish</span>
                        </button>
                      )}

                      {rep.status !== 'rejected' && (
                        <button
                          type="button"
                          onClick={() => handleModerate(rep, { status: 'rejected' })}
                          className="inline-flex items-center gap-1.5 rounded border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>Reject</span>
                        </button>
                      )}

                      {canDecryptPii && (
                        <button
                          type="button"
                          onClick={() => handleDeleteReport(rep)}
                          aria-label={`Delete ${rep.caseNumber}`}
                          className="inline-flex items-center gap-1 rounded border border-[#B91C1C]/30 px-2.5 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {rep.body[lang] || rep.body.bn || rep.body.en}
                  </p>

                  {/* Re-route country / category directly */}
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-3 text-xs">
                    <label className="flex items-center gap-2 text-stone-600">
                      <span>Auto-Filed Country:</span>
                      <select
                        value={rep.countryCode}
                        onChange={(e) => handleModerate(rep, { countryCode: e.target.value })}
                        className="rounded border border-stone-300 bg-[#FBF9F5] px-2 py-1 text-xs text-stone-900"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name.en}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex items-center gap-2 text-stone-600">
                      <span>Category:</span>
                      <select
                        value={rep.category}
                        onChange={(e) => handleModerate(rep, { category: e.target.value })}
                        className="rounded border border-stone-300 bg-[#FBF9F5] px-2 py-1 text-xs text-stone-900"
                      >
                        {ISSUE_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name.en}
                          </option>
                        ))}
                      </select>
                    </label>

                    {rep.attachments.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        {rep.attachments.map((att) => (
                          <a
                            key={att.id}
                            href={att.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-stone-300 px-2 py-1 text-xs text-[#0B2D59] hover:bg-stone-50"
                          >
                            <Eye className="h-3 w-3" />
                            <span>{att.originalName}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Tab 3: Breaking News Ticker Control */}
      {activeTab === 'ticker' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleAddTicker} className="rounded border border-stone-200 bg-white p-5 lg:col-span-5 space-y-4">
            <h2 className="text-base font-bold text-[#0B2D59]">Add Breaking News Headline</h2>
            <div>
              <label htmlFor="tick-bn" className="mb-1 block text-xs font-semibold text-stone-800">
                Bengali Headline (Primary) *
              </label>
              <input
                id="tick-bn"
                required
                value={tickerBn}
                onChange={(e) => setTickerBn(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
              />
            </div>
            <div>
              <label htmlFor="tick-en" className="mb-1 block text-xs font-semibold text-stone-800">
                English Translation
              </label>
              <input
                id="tick-en"
                value={tickerEn}
                onChange={(e) => setTickerEn(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
              />
            </div>
            <div>
              <label htmlFor="tick-ar" className="mb-1 block text-xs font-semibold text-stone-800">
                Arabic Translation
              </label>
              <input
                id="tick-ar"
                value={tickerAr}
                onChange={(e) => setTickerAr(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
              />
            </div>
            <div>
              <label htmlFor="tick-prio" className="mb-1 block text-xs font-semibold text-stone-800">
                Priority
              </label>
              <select
                id="tick-prio"
                value={tickerPriority}
                onChange={(e) => setTickerPriority(e.target.value as 'urgent' | 'normal')}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
              >
                <option value="urgent">Urgent Alert</option>
                <option value="normal">Standard Notice</option>
              </select>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded bg-[#0B2D59] px-4 py-2 text-sm font-semibold text-white hover:bg-[#163D70] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Publish to Live Ticker</span>
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {dashboard.ticker.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded border border-stone-200 bg-white p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className={item.priority === 'urgent' ? 'font-bold text-[#B91C1C]' : 'font-semibold text-stone-700'}>
                      {item.priority.toUpperCase()}
                    </span>
                    <span>·</span>
                    <span>{item.active ? 'Active' : 'Paused'}</span>
                    <span>·</span>
                    <span>By {item.updatedBy}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-stone-900">{item.text.bn}</p>
                  <p className="mt-0.5 text-xs text-stone-600">{item.text.en}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await updateTickerItem(item.id, { active: !item.active });
                      await loadDashboard();
                      onDataChanged();
                    }}
                    className="rounded border border-stone-300 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
                  >
                    {item.active ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteTickerItem(item.id);
                      await loadDashboard();
                      onDataChanged();
                    }}
                    aria-label="Delete ticker item"
                    className="rounded border border-[#B91C1C]/30 p-1.5 text-[#B91C1C] hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Multi-Tier Staff RBAC (Up to 30 Staff, Super Admin ONLY) */}
      {activeTab === 'staff' && isSuperAdmin && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded border border-stone-200 bg-white p-5 lg:col-span-5">
            <h2 className="text-base font-bold text-[#0B2D59]">
              Provision Staff Account ({dashboard.staffCount} / {dashboard.maxStaffAccounts})
            </h2>
            <form onSubmit={handleAddStaff} className="mt-4 space-y-3">
              <div>
                <label htmlFor="staff-userid" className="mb-1 block text-xs font-semibold text-stone-800">
                  User ID *
                </label>
                <input
                  id="staff-userid"
                  required
                  minLength={3}
                  value={newStaffId}
                  onChange={(e) => setNewStaffId(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
                />
              </div>
              <div>
                <label htmlFor="staff-name" className="mb-1 block text-xs font-semibold text-stone-800">
                  Full Name *
                </label>
                <input
                  id="staff-name"
                  required
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
                />
              </div>
              <div>
                <label htmlFor="staff-pass" className="mb-1 block text-xs font-semibold text-stone-800">
                  Initial Password (min 8 chars) *
                </label>
                <input
                  id="staff-pass"
                  type="password"
                  required
                  minLength={8}
                  value={newStaffPassword}
                  onChange={(e) => setNewStaffPassword(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
                />
              </div>
              <div>
                <label htmlFor="staff-role" className="mb-1 block text-xs font-semibold text-stone-800">
                  Tiered Role Permission
                </label>
                <select
                  id="staff-role"
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value as AdminRole)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900"
                >
                  <option value="co_admin">Co-Admin (Moderate + Decrypt Vault)</option>
                  <option value="moderator">Management / Moderator (Review Queue &amp; Ticker)</option>
                  <option value="super_admin">Super Admin (Full Control)</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={dashboard.staffCount >= dashboard.maxStaffAccounts}
                className="inline-flex items-center gap-1.5 rounded bg-[#0B2D59] px-4 py-2 text-sm font-semibold text-white hover:bg-[#163D70] disabled:opacity-50 cursor-pointer"
              >
                <KeyRound className="h-4 w-4" />
                <span>Create Staff Account</span>
              </button>
            </form>

            {staffProvisioning && (
              <div className="mt-4 rounded border border-[#14532D]/30 bg-emerald-50 p-3 text-xs text-stone-800">
                <div className="font-bold text-[#14532D]">
                  Created {staffProvisioning.userId} — Share 2FA Secret Securely:
                </div>
                <div className="mt-1 font-mono-tabular break-all">{staffProvisioning.secret}</div>
                <div className="mt-1 font-mono-tabular">Current TOTP: {staffProvisioning.sampleCode}</div>
              </div>
            )}
          </div>

          <div className="space-y-3 lg:col-span-7">
            {dashboard.staff.map((member) => (
              <div
                key={member.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded border border-stone-200 bg-white p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900">{member.displayName}</span>
                    <span className="font-mono-tabular text-xs text-stone-500">@{member.userId}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-stone-600">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0B2D59]" />
                    <span>{ROLE_LABELS[member.role]}</span>
                    <span>·</span>
                    <span className={member.active ? 'text-[#14532D] font-semibold' : 'text-[#B91C1C]'}>
                      {member.active ? 'Active' : 'Suspended'}
                    </span>
                  </div>
                </div>

                {member.id !== dashboard.user.staffId && (
                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Role for ${member.userId}`}
                      value={member.role}
                      onChange={async (e) => {
                        await updateStaffAccount(member.id, { role: e.target.value as AdminRole });
                        await loadDashboard();
                      }}
                      className="rounded border border-stone-300 bg-[#FBF9F5] px-2 py-1 text-xs"
                    >
                      <option value="co_admin">Co-Admin</option>
                      <option value="moderator">Moderator</option>
                      <option value="super_admin">Super Admin</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        await updateStaffAccount(member.id, { active: !member.active });
                        await loadDashboard();
                      }}
                      className="rounded border border-stone-300 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
                    >
                      {member.active ? 'Suspend' : 'Enable'}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteStaffAccount(member.id);
                        await loadDashboard();
                      }}
                      aria-label={`Remove ${member.userId}`}
                      className="rounded border border-[#B91C1C]/30 p-1.5 text-[#B91C1C] hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Contact Inbox */}
      {activeTab === 'contacts' && (
        <div className="mt-6 space-y-3">
          {dashboard.contacts.length === 0 ? (
            <div className="rounded border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
              No contact inquiries yet.
            </div>
          ) : (
            dashboard.contacts.map((msg) => (
              <div key={msg.id} className="rounded border border-stone-200 bg-white p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                  <span>
                    <strong className="text-stone-900">{msg.name}</strong> ({msg.email}) · {msg.channel}
                  </span>
                  {!msg.read ? (
                    <button
                      type="button"
                      onClick={async () => {
                        await markContactRead(msg.id, true);
                        await loadDashboard();
                      }}
                      className="font-semibold text-[#0B2D59] underline cursor-pointer"
                    >
                      Mark Read
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#14532D]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Read
                    </span>
                  )}
                </div>
                <div className="mt-1 font-semibold text-stone-900">{msg.subject}</div>
                <p className="mt-1 text-sm text-stone-700">{msg.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Decrypted Whistleblower Identity Vault Modal */}
      {vaultModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded border border-stone-300 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2 text-[#0B2D59]">
                <Lock className="h-4 w-4" />
                <h2 className="text-base font-bold">Whistleblower Vault · {vaultModal.caseNumber}</h2>
              </div>
              <button
                type="button"
                onClick={() => setVaultModal(null)}
                aria-label="Close vault"
                className="rounded border border-stone-200 p-1 text-stone-600 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {vaultModal.identity ? (
              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs text-stone-500">Name</dt>
                  <dd className="font-semibold text-stone-900">{vaultModal.identity.name}</dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-500">Phone / WhatsApp / IMO</dt>
                  <dd className="font-mono-tabular text-stone-900">{vaultModal.identity.phone || 'Not provided'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-500">Email</dt>
                  <dd className="text-stone-900">{vaultModal.identity.email || 'Not provided'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-500">Address</dt>
                  <dd className="text-stone-900">{vaultModal.identity.address || 'Not provided'}</dd>
                </div>
              </dl>
            ) : (
              <p className="mt-4 text-sm text-stone-600">
                Submitter chose full anonymity without leaving contact identity fields.
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
