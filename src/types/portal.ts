export type Language = 'bn' | 'en' | 'ar';

export type ContinentId =
  | 'asia'
  | 'europe'
  | 'north_america'
  | 'south_america'
  | 'africa'
  | 'oceania'
  | 'antarctica';

export type IssueCategoryId =
  | 'passport_dalal'
  | 'visa_fraud'
  | 'probashi_bank'
  | 'bmet_corruption'
  | 'airport_harassment'
  | 'embassy_harassment'
  | 'recruitment_agency'
  | 'kafala_salary_fraud';

export type ReportStatus = 'pending' | 'published' | 'rejected';

export type AdminRole = 'super_admin' | 'co_admin' | 'moderator';

export interface ContinentInfo {
  id: ContinentId;
  name: Record<Language, string>;
}

export interface CountryInfo {
  code: string;
  continent: ContinentId;
  name: Record<Language, string>;
  aliases?: string[];
}

export interface IssueCategoryInfo {
  id: IssueCategoryId;
  name: Record<Language, string>;
  shortDesc: Record<Language, string>;
  keywords: string[];
}

export interface MediaAttachment {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  kind: 'image' | 'video' | 'document';
  sizeBytes: number;
  url: string;
}

export interface LocalizedText {
  bn: string;
  en: string;
  ar?: string;
}

export interface PublicReport {
  id: string;
  caseNumber: string;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
  continent: ContinentId;
  countryCode: string;
  category: IssueCategoryId;
  accusedEntity?: string;
  locationDetail?: string;
  financialLoss?: string;
  status: ReportStatus;
  verifiedEvidence: boolean;
  attachments: MediaAttachment[];
  createdAt: string;
  publishedAt?: string;
  moderatedBy?: string;
}

export interface EncryptedPayload {
  iv: string;
  authTag: string;
  ciphertext: string;
}

export interface WhistleblowerIdentity {
  name: string;
  phone: string;
  email: string;
  address: string;
  photoUrl?: string;
  submittedAt: string;
}

export interface StoredReport extends PublicReport {
  encryptedIdentity?: EncryptedPayload;
  hasIdentityVault: boolean;
}

export interface TickerItem {
  id: string;
  text: LocalizedText;
  priority: 'urgent' | 'normal';
  active: boolean;
  createdAt: string;
  updatedBy: string;
}

export interface AdminStaffPublic {
  id: string;
  userId: string;
  displayName: string;
  role: AdminRole;
  active: boolean;
  totpEnabled: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  channel: string;
  createdAt: string;
  read: boolean;
}

export interface PortalBootstrapState {
  requiresSetup: boolean;
  requiresTotp: boolean;
}
