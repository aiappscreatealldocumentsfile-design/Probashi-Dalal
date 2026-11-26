import type {
  AdminRole,
  AdminStaffPublic,
  ContactMessage,
  IssueCategoryId,
  Language,
  PublicReport,
  ReportStatus,
  TickerItem,
  WhistleblowerIdentity,
} from '../types/portal';

// Token kept strictly in memory (never localStorage/sessionStorage)
let inMemoryToken: string | null = null;

export function setAdminToken(token: string | null): void {
  inMemoryToken = token;
}

export function getAdminToken(): string | null {
  return inMemoryToken;
}

async function apiFetch<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has('Content-Type') && init.body && typeof init.body === 'string') {
    headers.set('Content-Type', 'application/json');
  }
  if (inMemoryToken) {
    headers.set('Authorization', `Bearer ${inMemoryToken}`);
  }
  const res = await fetch(url, { ...init, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export interface BootstrapResponse {
  reports: PublicReport[];
  ticker: TickerItem[];
  countsByCountry: Record<string, number>;
  countsByCategory: Record<string, number>;
  countsByContinent: Record<string, number>;
}

export function fetchPublicBootstrap(): Promise<BootstrapResponse> {
  return apiFetch<BootstrapResponse>('/api/public/bootstrap');
}

export function fetchPublicReports(params: {
  country?: string;
  continent?: string;
  category?: string;
  q?: string;
}): Promise<{ reports: PublicReport[] }> {
  const qs = new URLSearchParams();
  if (params.country) qs.set('country', params.country);
  if (params.continent) qs.set('continent', params.continent);
  if (params.category) qs.set('category', params.category);
  if (params.q) qs.set('q', params.q);
  const query = qs.toString();
  return apiFetch<{ reports: PublicReport[] }>(`/api/public/reports${query ? `?${query}` : ''}`);
}

export interface SubmitReportPayload {
  title: string;
  countryCode: string;
  category: string;
  accusedEntity?: string;
  locationDetail?: string;
  financialLoss?: string;
  narrative: string;
  language: Language;
  attachments: Array<{ name: string; mimeType: string; dataBase64: string }>;
  identity: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    photoBase64?: string;
    photoMimeType?: string;
  };
}

export interface SubmitReportResponse {
  id: string;
  caseNumber: string;
  countryCode: string;
  continent: string;
  category: IssueCategoryId;
  status: ReportStatus;
  attachmentsCount: number;
  identityEncrypted: boolean;
}

export function submitAnonymousReport(payload: SubmitReportPayload): Promise<SubmitReportResponse> {
  return apiFetch<SubmitReportResponse>('/api/public/reports', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function submitContactMessage(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  channel: string;
}): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>('/api/public/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchAuthStatus(): Promise<{ requiresSetup: boolean; envAdminConfigured: boolean }> {
  return apiFetch('/api/auth/status');
}

export function requestSetupPreview(userId: string): Promise<{
  secret: string;
  otpAuthUri: string;
  currentDemoCode: string;
}> {
  return apiFetch('/api/auth/setup-preview', {
    method: 'POST',
    body: JSON.stringify({ userId }),
  });
}

export function completeInitialSetup(payload: {
  userId: string;
  displayName: string;
  password: string;
  totpSecret: string;
  totpCode: string;
}): Promise<{ token: string; user: AdminStaffPublic }> {
  return apiFetch('/api/auth/setup', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginAdmin(payload: {
  userId: string;
  password: string;
  totpCode: string;
}): Promise<{ token: string; user: AdminStaffPublic }> {
  return apiFetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export interface AdminReportRow extends PublicReport {
  hasIdentityVault: boolean;
}

export interface AdminDashboardResponse {
  user: {
    staffId: string;
    userId: string;
    displayName: string;
    role: AdminRole;
  };
  reports: AdminReportRow[];
  ticker: TickerItem[];
  staff: AdminStaffPublic[];
  staffCount: number;
  maxStaffAccounts: number;
  contacts: ContactMessage[];
}

export function fetchAdminDashboard(): Promise<AdminDashboardResponse> {
  return apiFetch('/api/admin/dashboard');
}

export function moderateReport(
  id: string,
  payload: { status?: ReportStatus; verifiedEvidence?: boolean; countryCode?: string; category?: string }
): Promise<{ report: AdminReportRow }> {
  return apiFetch(`/api/admin/reports/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteAdminReport(id: string): Promise<{ ok: boolean }> {
  return apiFetch(`/api/admin/reports/${id}`, { method: 'DELETE' });
}

export function decryptWhistleblowerVault(id: string): Promise<{ identity: WhistleblowerIdentity | null }> {
  return apiFetch(`/api/admin/reports/${id}/whistleblower`);
}

export function createTickerItem(payload: {
  bn: string;
  en: string;
  ar: string;
  priority: 'urgent' | 'normal';
}): Promise<{ item: TickerItem }> {
  return apiFetch('/api/admin/ticker', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateTickerItem(id: string, payload: { active?: boolean; priority?: 'urgent' | 'normal' }): Promise<{ item: TickerItem }> {
  return apiFetch(`/api/admin/ticker/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteTickerItem(id: string): Promise<{ ok: boolean }> {
  return apiFetch(`/api/admin/ticker/${id}`, { method: 'DELETE' });
}

export function createStaffAccount(payload: {
  userId: string;
  displayName: string;
  password: string;
  role: AdminRole;
}): Promise<{
  staff: AdminStaffPublic;
  totpProvisioning: { secret: string; otpAuthUri: string; sampleCode: string };
}> {
  return apiFetch('/api/admin/staff', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateStaffAccount(
  id: string,
  payload: { active?: boolean; role?: AdminRole }
): Promise<{ staff: AdminStaffPublic }> {
  return apiFetch(`/api/admin/staff/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteStaffAccount(id: string): Promise<{ ok: boolean }> {
  return apiFetch(`/api/admin/staff/${id}`, { method: 'DELETE' });
}

export function markContactRead(id: string, read = true): Promise<{ message: ContactMessage }> {
  return apiFetch(`/api/admin/contacts/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ read }),
  });
}
