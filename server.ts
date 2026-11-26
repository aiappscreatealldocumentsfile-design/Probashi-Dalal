import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';
import {
  buildOtpAuthUri,
  decryptVaultPayload,
  encryptVaultPayload,
  generateTotpCode,
  generateTotpSecret,
  hashPassword,
  sanitizePublicReport,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
  verifyTotpCode,
  type SessionTokenPayload,
} from './server/crypto';
import {
  hasRolePermission,
  loadDatabase,
  MAX_STAFF_ACCOUNTS,
  saveDatabase,
  toPublicStaff,
  UPLOADS_DIR,
  type AdminStaffRecord,
} from './server/store';
import { detectCountryFromText, getCountryByCode } from './src/utils/geography';
import { detectIssueCategoryFromText, ISSUE_CATEGORIES } from './src/utils/categories';
import type {
  AdminRole,
  Language,
  MediaAttachment,
  ReportStatus,
  StoredReport,
  WhistleblowerIdentity,
} from './src/types/portal';

const PRIVATE_UPLOADS_DIR = path.resolve(process.cwd(), 'data', 'private_uploads');
if (!fs.existsSync(PRIVATE_UPLOADS_DIR)) {
  fs.mkdirSync(PRIVATE_UPLOADS_DIR, { recursive: true });
}

const ALLOWED_MIME_MAP: Record<string, { ext: string; kind: 'image' | 'video' | 'document' }> = {
  'image/jpeg': { ext: 'jpg', kind: 'image' },
  'image/jpg': { ext: 'jpg', kind: 'image' },
  'image/png': { ext: 'png', kind: 'image' },
  'image/webp': { ext: 'webp', kind: 'image' },
  'application/pdf': { ext: 'pdf', kind: 'document' },
  'video/mp4': { ext: 'mp4', kind: 'video' },
  'video/webm': { ext: 'webm', kind: 'video' },
};

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB per file

interface AuthedRequest extends Request {
  adminUser?: SessionTokenPayload;
}

function getEnvSuperAdmin(): { userId: string; password: string } | null {
  const userId = process.env.SUPER_ADMIN_USER_ID?.trim();
  const password = process.env.SUPER_ADMIN_PASSWORD?.trim();
  if (userId && password) {
    return { userId, password };
  }
  return null;
}

function isSetupRequired(): boolean {
  if (getEnvSuperAdmin()) return false;
  const db = loadDatabase();
  return !db.staff.some((s) => s.role === 'super_admin' && s.active);
}

function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const verified = verifySessionToken(token);
  if (!verified) {
    res.status(401).json({ error: 'Invalid or expired session token' });
    return;
  }
  req.adminUser = verified;
  next();
}

function saveBase64File(
  dataBase64: string,
  mimeType: string,
  originalName: string,
  targetDir: string,
  urlPrefix: string
): MediaAttachment | null {
  const meta = ALLOWED_MIME_MAP[mimeType.toLowerCase()];
  if (!meta) return null;

  const cleanedBase64 = dataBase64.includes(',') ? dataBase64.split(',')[1] : dataBase64;
  const buffer = Buffer.from(cleanedBase64, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_ATTACHMENT_BYTES) {
    return null;
  }

  const safeId = crypto.randomUUID().replace(/[^a-zA-Z0-9-]/g, '');
  const filename = `${safeId}.${meta.ext}`;
  const resolved = path.resolve(targetDir, filename);
  if (!resolved.startsWith(targetDir + path.sep)) {
    return null;
  }

  fs.writeFileSync(resolved, buffer);
  return {
    id: safeId,
    filename,
    originalName: String(originalName || filename).slice(0, 120),
    mimeType: mimeType.toLowerCase(),
    kind: meta.kind,
    sizeBytes: buffer.length,
    url: `${urlPrefix}/${filename}`,
  };
}

function computeAggregates(published: StoredReport[]) {
  const countsByCountry: Record<string, number> = {};
  const countsByCategory: Record<string, number> = {};
  const countsByContinent: Record<string, number> = {};

  for (const r of published) {
    countsByCountry[r.countryCode] = (countsByCountry[r.countryCode] ?? 0) + 1;
    countsByCategory[r.category] = (countsByCategory[r.category] ?? 0) + 1;
    countsByContinent[r.continent] = (countsByContinent[r.continent] ?? 0) + 1;
  }

  return { countsByCountry, countsByCategory, countsByContinent };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '30mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'proboshidalal.com' });
  });

  // Public evidence file serving with strict path confinement
  app.get('/api/uploads/:filename', (req, res) => {
    const filename = String(req.params.filename || '');
    if (!/^[a-zA-Z0-9-]+\.(jpg|png|webp|pdf|mp4|webm)$/.test(filename)) {
      res.status(400).json({ error: 'Invalid filename' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'File not found' });
      return;
    }
    res.sendFile(resolved);
  });

  // Public bootstrap
  app.get('/api/public/bootstrap', (_req, res) => {
    const db = loadDatabase();
    const published = db.reports
      .filter((r) => r.status === 'published')
      .sort((a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime());

    const activeTicker = db.ticker.filter((t) => t.active);
    const aggregates = computeAggregates(published);

    res.json({
      reports: published.map(sanitizePublicReport),
      ticker: activeTicker,
      ...aggregates,
    });
  });

  // Public filtered reports
  app.get('/api/public/reports', (req, res) => {
    const country = typeof req.query.country === 'string' ? req.query.country.trim().toUpperCase() : '';
    const continent = typeof req.query.continent === 'string' ? req.query.continent.trim().toLowerCase() : '';
    const category = typeof req.query.category === 'string' ? req.query.category.trim().toLowerCase() : '';
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

    const db = loadDatabase();
    let list = db.reports.filter((r) => r.status === 'published');

    if (country) {
      list = list.filter((r) => r.countryCode.toUpperCase() === country);
    }
    if (continent) {
      list = list.filter((r) => r.continent === continent);
    }
    if (category) {
      list = list.filter((r) => r.category === category);
    }
    if (q) {
      list = list.filter((r) => {
        const hay = [
          r.caseNumber,
          r.title.bn,
          r.title.en,
          r.title.ar ?? '',
          r.summary.bn,
          r.summary.en,
          r.body.bn,
          r.body.en,
          r.accusedEntity ?? '',
          r.locationDetail ?? '',
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    }

    list.sort((a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime());
    res.json({ reports: list.map(sanitizePublicReport) });
  });

  // Anonymous whistleblower report submission (NO login required)
  app.post('/api/public/reports', (req, res) => {
    const body = req.body ?? {};
    const title = String(body.title ?? '').trim();
    const narrative = String(body.narrative ?? '').trim();
    const accusedEntity = String(body.accusedEntity ?? '').trim().slice(0, 180);
    const locationDetail = String(body.locationDetail ?? '').trim().slice(0, 180);
    const financialLoss = String(body.financialLoss ?? '').trim().slice(0, 120);
    const lang = (['bn', 'en', 'ar'].includes(body.language) ? body.language : 'bn') as Language;

    if (title.length < 5 || narrative.length < 15) {
      res.status(400).json({ error: 'Report headline (min 5 chars) and incident narrative (min 15 chars) are required.' });
      return;
    }

    // Automated Country-Wise Filing System
    let requestedCode = String(body.countryCode ?? '').trim().toUpperCase();
    let resolvedCountry = requestedCode && requestedCode !== 'AUTO' ? getCountryByCode(requestedCode) : undefined;
    if (!resolvedCountry) {
      resolvedCountry = detectCountryFromText(`${title} ${locationDetail} ${narrative}`) ?? getCountryByCode('BD')!;
    }

    // Automated Category Detection
    let requestedCategory = String(body.category ?? '').trim();
    const validCategoryIds = ISSUE_CATEGORIES.map((c) => c.id);
    let resolvedCategory = validCategoryIds.includes(requestedCategory as StoredReport['category'])
      ? (requestedCategory as StoredReport['category'])
      : detectIssueCategoryFromText(`${title} ${narrative}`) ?? 'visa_fraud';

    // Handle public evidence uploads
    const rawAttachments = Array.isArray(body.attachments) ? body.attachments.slice(0, 5) : [];
    const savedAttachments: MediaAttachment[] = [];
    for (const item of rawAttachments) {
      if (item && typeof item.dataBase64 === 'string' && typeof item.mimeType === 'string') {
        const saved = saveBase64File(
          item.dataBase64,
          item.mimeType,
          String(item.name || 'evidence'),
          UPLOADS_DIR,
          '/api/uploads'
        );
        if (saved) savedAttachments.push(saved);
      }
    }

    // Encrypt whistleblower identity vault (AES-256-GCM)
    const rawIdentity = body.identity ?? {};
    let privatePhotoUrl: string | undefined;
    if (
      rawIdentity &&
      typeof rawIdentity.photoBase64 === 'string' &&
      typeof rawIdentity.photoMimeType === 'string'
    ) {
      const savedPhoto = saveBase64File(
        rawIdentity.photoBase64,
        rawIdentity.photoMimeType,
        'whistleblower-id',
        PRIVATE_UPLOADS_DIR,
        '/api/admin/private-uploads'
      );
      if (savedPhoto) privatePhotoUrl = savedPhoto.url;
    }

    const identityPayload: WhistleblowerIdentity = {
      name: String(rawIdentity.name ?? '').trim().slice(0, 120) || 'Anonymous Whistleblower',
      phone: String(rawIdentity.phone ?? '').trim().slice(0, 60),
      email: String(rawIdentity.email ?? '').trim().slice(0, 120),
      address: String(rawIdentity.address ?? '').trim().slice(0, 240),
      photoUrl: privatePhotoUrl,
      submittedAt: new Date().toISOString(),
    };

    const hasPii = Boolean(
      rawIdentity.name?.trim() ||
        rawIdentity.phone?.trim() ||
        rawIdentity.email?.trim() ||
        rawIdentity.address?.trim() ||
        privatePhotoUrl
    );

    const db = loadDatabase();
    const nextNum = 150 + db.reports.length + 1;
    const caseNumber = `PD-2026-${String(nextNum).padStart(4, '0')}`;
    const summaryText = narrative.slice(0, 220) + (narrative.length > 220 ? '...' : '');

    const localizedTitle = {
      bn: lang === 'bn' ? title : title,
      en: lang === 'en' ? title : title,
      ar: lang === 'ar' ? title : title,
    };
    const localizedSummary = {
      bn: summaryText,
      en: summaryText,
      ar: summaryText,
    };
    const localizedBody = {
      bn: narrative,
      en: narrative,
      ar: narrative,
    };

    const newReport: StoredReport = {
      id: `rep-${crypto.randomUUID()}`,
      caseNumber,
      continent: resolvedCountry.continent,
      countryCode: resolvedCountry.code,
      category: resolvedCategory,
      title: localizedTitle,
      summary: localizedSummary,
      body: localizedBody,
      accusedEntity: accusedEntity || undefined,
      locationDetail: locationDetail || undefined,
      financialLoss: financialLoss || undefined,
      status: 'pending', // Enters Pending Review queue before publishing
      verifiedEvidence: savedAttachments.length > 0,
      attachments: savedAttachments,
      createdAt: new Date().toISOString(),
      hasIdentityVault: hasPii,
      encryptedIdentity: hasPii ? encryptVaultPayload(identityPayload) : undefined,
    };

    db.reports.unshift(newReport);
    saveDatabase(db);

    res.status(201).json({
      id: newReport.id,
      caseNumber: newReport.caseNumber,
      countryCode: newReport.countryCode,
      continent: newReport.continent,
      category: newReport.category,
      status: newReport.status,
      attachmentsCount: savedAttachments.length,
      identityEncrypted: hasPii,
    });
  });

  // Contact form submission
  app.post('/api/public/contact', (req, res) => {
    const body = req.body ?? {};
    const name = String(body.name ?? '').trim().slice(0, 120);
    const email = String(body.email ?? '').trim().slice(0, 120);
    const subject = String(body.subject ?? '').trim().slice(0, 180);
    const message = String(body.message ?? '').trim().slice(0, 2500);
    const channel = String(body.channel ?? 'Gmail / Web Form').trim().slice(0, 60);

    if (!name || !email || !message) {
      res.status(400).json({ error: 'Name, email, and message are required.' });
      return;
    }

    const db = loadDatabase();
    db.contacts.unshift({
      id: `msg-${crypto.randomUUID()}`,
      name,
      email,
      subject: subject || 'Expatriate Support Inquiry',
      message,
      channel,
      createdAt: new Date().toISOString(),
      read: false,
    });
    saveDatabase(db);

    res.status(201).json({ ok: true });
  });

  // Auth status & one-time setup
  app.get('/api/auth/status', (_req, res) => {
    res.json({
      requiresSetup: isSetupRequired(),
      envAdminConfigured: Boolean(getEnvSuperAdmin()),
    });
  });

  app.post('/api/auth/setup-preview', (req, res) => {
    if (!isSetupRequired()) {
      res.status(403).json({ error: 'Initial Super Admin has already been configured.' });
      return;
    }
    const userId = String(req.body?.userId || 'mahtab').trim();
    const secret = generateTotpSecret();
    const otpAuthUri = buildOtpAuthUri(userId, secret);
    const currentDemoCode = generateTotpCode(secret);
    res.json({ secret, otpAuthUri, currentDemoCode });
  });

  app.post('/api/auth/setup', (req, res) => {
    if (!isSetupRequired()) {
      res.status(403).json({ error: 'Initial Super Admin is already claimed.' });
      return;
    }

    const userId = String(req.body?.userId ?? '').trim();
    const displayName = String(req.body?.displayName ?? '').trim() || 'Al-Muntakim Hossain Mahtab';
    const password = String(req.body?.password ?? '');
    const totpSecret = String(req.body?.totpSecret ?? '').trim();
    const totpCode = String(req.body?.totpCode ?? '').trim();

    if (userId.length < 3 || password.length < 8) {
      res.status(400).json({ error: 'User ID (min 3 chars) and Password (min 8 chars) are required.' });
      return;
    }
    if (!totpSecret || !verifyTotpCode(totpSecret, totpCode)) {
      res.status(400).json({ error: 'Valid 6-digit 2FA verification code is required to activate security.' });
      return;
    }

    const db = loadDatabase();
    if (db.staff.some((s) => s.role === 'super_admin' && s.active)) {
      res.status(403).json({ error: 'Initial Super Admin is already claimed.' });
      return;
    }

    const newAdmin: AdminStaffRecord = {
      id: `st-${crypto.randomUUID()}`,
      userId,
      displayName,
      role: 'super_admin',
      active: true,
      totpEnabled: true,
      passwordHash: hashPassword(password),
      totpSecret,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };

    db.staff.push(newAdmin);
    saveDatabase(db);

    const token = signSessionToken({
      staffId: newAdmin.id,
      userId: newAdmin.userId,
      displayName: newAdmin.displayName,
      role: newAdmin.role,
    });

    res.status(201).json({
      token,
      user: toPublicStaff(newAdmin),
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const userId = String(req.body?.userId ?? '').trim();
    const password = String(req.body?.password ?? '');
    const totpCode = String(req.body?.totpCode ?? '').trim();

    if (!userId || !password) {
      res.status(400).json({ error: 'User ID and Password are required.' });
      return;
    }

    const envAdmin = getEnvSuperAdmin();
    if (envAdmin && userId === envAdmin.userId) {
      const a = Buffer.from(password);
      const b = Buffer.from(envAdmin.password);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        const token = signSessionToken({
          staffId: 'env-super-admin',
          userId: envAdmin.userId,
          displayName: 'Al-Muntakim Hossain Mahtab',
          role: 'super_admin',
        });
        res.json({
          token,
          user: {
            id: 'env-super-admin',
            userId: envAdmin.userId,
            displayName: 'Al-Muntakim Hossain Mahtab',
            role: 'super_admin' as AdminRole,
            active: true,
            totpEnabled: true,
            createdAt: new Date().toISOString(),
          },
        });
        return;
      }
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const db = loadDatabase();
    const staff = db.staff.find((s) => s.userId.toLowerCase() === userId.toLowerCase());
    if (!staff || !staff.active) {
      res.status(401).json({ error: 'Invalid credentials or inactive account.' });
      return;
    }
    if (!verifyPassword(password, staff.passwordHash)) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }
    if (staff.totpEnabled && !verifyTotpCode(staff.totpSecret, totpCode)) {
      res.status(401).json({ error: 'Invalid or expired 6-digit 2FA code.' });
      return;
    }

    staff.lastLoginAt = new Date().toISOString();
    saveDatabase(db);

    const token = signSessionToken({
      staffId: staff.id,
      userId: staff.userId,
      displayName: staff.displayName,
      role: staff.role,
    });

    res.json({
      token,
      user: toPublicStaff(staff),
    });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthedRequest, res) => {
    res.json({ user: req.adminUser });
  });

  // Protected Admin routes
  app.get('/api/admin/dashboard', requireAuth, (req: AuthedRequest, res) => {
    const db = loadDatabase();
    const user = req.adminUser!;
    const reports = db.reports.map((r) => ({
      ...sanitizePublicReport(r),
      hasIdentityVault: r.hasIdentityVault,
    }));

    res.json({
      user,
      reports,
      ticker: db.ticker,
      staff: hasRolePermission(user.role, 'manage_staff') ? db.staff.map(toPublicStaff) : [],
      staffCount: db.staff.length,
      maxStaffAccounts: MAX_STAFF_ACCOUNTS,
      contacts: db.contacts,
    });
  });

  app.patch('/api/admin/reports/:id', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'moderate')) {
      res.status(403).json({ error: 'Insufficient role permissions.' });
      return;
    }

    const db = loadDatabase();
    const report = db.reports.find((r) => r.id === req.params.id);
    if (!report) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    const { status, verifiedEvidence, countryCode, category } = req.body ?? {};
    if (status && ['pending', 'published', 'rejected'].includes(status)) {
      report.status = status as ReportStatus;
      if (status === 'published' && !report.publishedAt) {
        report.publishedAt = new Date().toISOString();
      }
      report.moderatedBy = user.displayName;
    }
    if (typeof verifiedEvidence === 'boolean') {
      report.verifiedEvidence = verifiedEvidence;
    }
    if (typeof countryCode === 'string') {
      const country = getCountryByCode(countryCode);
      if (country) {
        report.countryCode = country.code;
        report.continent = country.continent;
      }
    }
    if (typeof category === 'string' && ISSUE_CATEGORIES.some((c) => c.id === category)) {
      report.category = category as StoredReport['category'];
    }

    saveDatabase(db);
    res.json({
      report: {
        ...sanitizePublicReport(report),
        hasIdentityVault: report.hasIdentityVault,
      },
    });
  });

  app.delete('/api/admin/reports/:id', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (user.role !== 'super_admin' && user.role !== 'co_admin') {
      res.status(403).json({ error: 'Only Super Admin or Co-Admin can delete reports.' });
      return;
    }
    const db = loadDatabase();
    const idx = db.reports.findIndex((r) => r.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }
    db.reports.splice(idx, 1);
    saveDatabase(db);
    res.json({ ok: true });
  });

  // Decrypt Whistleblower Identity Vault (Super Admin & Co-Admin ONLY)
  app.get('/api/admin/reports/:id/whistleblower', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'decrypt_pii')) {
      res.status(403).json({ error: 'Access denied: Only Super Admin or Co-Admin may decrypt whistleblower identity.' });
      return;
    }

    const db = loadDatabase();
    const report = db.reports.find((r) => r.id === req.params.id);
    if (!report) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }
    if (!report.encryptedIdentity) {
      res.json({ identity: null });
      return;
    }

    try {
      const identity = decryptVaultPayload(report.encryptedIdentity);
      res.json({ identity });
    } catch {
      res.status(500).json({ error: 'Unable to decrypt identity vault (encryption key mismatch).' });
    }
  });

  app.get('/api/admin/private-uploads/:filename', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'decrypt_pii')) {
      res.status(403).json({ error: 'Access denied.' });
      return;
    }
    const filename = String(req.params.filename || '');
    if (!/^[a-zA-Z0-9-]+\.(jpg|png|webp|pdf)$/.test(filename)) {
      res.status(400).json({ error: 'Invalid filename' });
      return;
    }
    const resolved = path.resolve(PRIVATE_UPLOADS_DIR, filename);
    if (!resolved.startsWith(PRIVATE_UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'File not found' });
      return;
    }
    res.sendFile(resolved);
  });

  // Breaking News Ticker management
  app.post('/api/admin/ticker', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'ticker')) {
      res.status(403).json({ error: 'Insufficient permissions.' });
      return;
    }
    const bn = String(req.body?.bn ?? '').trim();
    const en = String(req.body?.en ?? '').trim() || bn;
    const ar = String(req.body?.ar ?? '').trim() || en;
    const priority = req.body?.priority === 'urgent' ? 'urgent' : 'normal';

    if (!bn) {
      res.status(400).json({ error: 'Ticker headline text is required.' });
      return;
    }

    const db = loadDatabase();
    const item = {
      id: `tick-${crypto.randomUUID()}`,
      text: { bn, en, ar },
      priority: priority as 'urgent' | 'normal',
      active: true,
      createdAt: new Date().toISOString(),
      updatedBy: user.displayName,
    };
    db.ticker.unshift(item);
    saveDatabase(db);
    res.status(201).json({ item });
  });

  app.patch('/api/admin/ticker/:id', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'ticker')) {
      res.status(403).json({ error: 'Insufficient permissions.' });
      return;
    }
    const db = loadDatabase();
    const item = db.ticker.find((t) => t.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: 'Ticker item not found.' });
      return;
    }
    if (typeof req.body?.active === 'boolean') {
      item.active = req.body.active;
    }
    if (req.body?.priority === 'urgent' || req.body?.priority === 'normal') {
      item.priority = req.body.priority;
    }
    item.updatedBy = user.displayName;
    saveDatabase(db);
    res.json({ item });
  });

  app.delete('/api/admin/ticker/:id', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'ticker')) {
      res.status(403).json({ error: 'Insufficient permissions.' });
      return;
    }
    const db = loadDatabase();
    db.ticker = db.ticker.filter((t) => t.id !== req.params.id);
    saveDatabase(db);
    res.json({ ok: true });
  });

  // Multi-Tier Staff Management (Up to 30 Staff, Super Admin ONLY)
  app.post('/api/admin/staff', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'manage_staff')) {
      res.status(403).json({ error: 'Only Super Admin can create staff accounts.' });
      return;
    }

    const db = loadDatabase();
    if (db.staff.length >= MAX_STAFF_ACCOUNTS) {
      res.status(400).json({ error: `Maximum staff limit (${MAX_STAFF_ACCOUNTS}) reached.` });
      return;
    }

    const userId = String(req.body?.userId ?? '').trim();
    const displayName = String(req.body?.displayName ?? '').trim();
    const password = String(req.body?.password ?? '');
    const role = (['super_admin', 'co_admin', 'moderator'].includes(req.body?.role)
      ? req.body.role
      : 'moderator') as AdminRole;

    if (userId.length < 3 || displayName.length < 2 || password.length < 8) {
      res.status(400).json({ error: 'User ID (min 3), Display Name, and Password (min 8 chars) are required.' });
      return;
    }
    if (db.staff.some((s) => s.userId.toLowerCase() === userId.toLowerCase())) {
      res.status(409).json({ error: 'User ID already exists.' });
      return;
    }

    const totpSecret = generateTotpSecret();
    const staff: AdminStaffRecord = {
      id: `st-${crypto.randomUUID()}`,
      userId,
      displayName,
      role,
      active: true,
      totpEnabled: true,
      passwordHash: hashPassword(password),
      totpSecret,
      createdAt: new Date().toISOString(),
    };

    db.staff.push(staff);
    saveDatabase(db);

    res.status(201).json({
      staff: toPublicStaff(staff),
      totpProvisioning: {
        secret: totpSecret,
        otpAuthUri: buildOtpAuthUri(userId, totpSecret),
        sampleCode: generateTotpCode(totpSecret),
      },
    });
  });

  app.patch('/api/admin/staff/:id', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'manage_staff')) {
      res.status(403).json({ error: 'Only Super Admin can modify staff accounts.' });
      return;
    }
    const db = loadDatabase();
    const target = db.staff.find((s) => s.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: 'Staff member not found.' });
      return;
    }
    if (target.id === user.staffId && req.body?.active === false) {
      res.status(400).json({ error: 'Cannot deactivate your own active Super Admin session.' });
      return;
    }
    if (typeof req.body?.active === 'boolean') {
      target.active = req.body.active;
    }
    if (['super_admin', 'co_admin', 'moderator'].includes(req.body?.role)) {
      target.role = req.body.role;
    }
    saveDatabase(db);
    res.json({ staff: toPublicStaff(target) });
  });

  app.delete('/api/admin/staff/:id', requireAuth, (req: AuthedRequest, res) => {
    const user = req.adminUser!;
    if (!hasRolePermission(user.role, 'manage_staff')) {
      res.status(403).json({ error: 'Only Super Admin can remove staff accounts.' });
      return;
    }
    if (req.params.id === user.staffId) {
      res.status(400).json({ error: 'Cannot delete your own account.' });
      return;
    }
    const db = loadDatabase();
    db.staff = db.staff.filter((s) => s.id !== req.params.id);
    saveDatabase(db);
    res.json({ ok: true });
  });

  app.patch('/api/admin/contacts/:id', requireAuth, (req: AuthedRequest, res) => {
    const db = loadDatabase();
    const msg = db.contacts.find((c) => c.id === req.params.id);
    if (!msg) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    msg.read = Boolean(req.body?.read ?? true);
    saveDatabase(db);
    res.json({ message: msg });
  });

  // Vite middleware in dev, static dist in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Probashi Dalal portal running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
