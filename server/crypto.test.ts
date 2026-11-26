import test from 'node:test';
import assert from 'node:assert/strict';
import {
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
} from './crypto';
import type { StoredReport } from '../src/types/portal';

test('AES-256-GCM whistleblower identity roundtrip preserves fields and hides ciphertext', () => {
  const identity = {
    name: 'Karim Uddin',
    phone: '+8801700000000',
    email: 'karim@example.com',
    address: 'Sylhet, Bangladesh',
    submittedAt: new Date().toISOString(),
  };

  const encrypted = encryptVaultPayload(identity);
  assert.ok(encrypted.ciphertext.length > 0);
  assert.equal(encrypted.ciphertext.includes('Karim'), false);

  const decrypted = decryptVaultPayload(encrypted);
  assert.deepEqual(decrypted, identity);
});

test('scrypt password hashing verifies correct password and rejects wrong password', () => {
  const hash = hashPassword('StrongP@ssword!2026');
  assert.equal(verifyPassword('StrongP@ssword!2026', hash), true);
  assert.equal(verifyPassword('WrongPassword', hash), false);
});

test('HMAC session token signs and verifies payload, rejects tampering', () => {
  const token = signSessionToken({
    staffId: 'st-1',
    userId: 'mahtab',
    displayName: 'Al-Muntakim Hossain Mahtab',
    role: 'super_admin',
  });
  const verified = verifySessionToken(token);
  assert.equal(verified?.role, 'super_admin');
  assert.equal(verified?.userId, 'mahtab');

  const tampered = `${token.slice(0, -2)}xx`;
  assert.equal(verifySessionToken(tampered), null);
});

test('RFC 6238 TOTP generation and verification works within 30s window', () => {
  const secret = generateTotpSecret();
  const now = 1795555637000;
  const code = generateTotpCode(secret, now);
  assert.match(code, /^\d{6}$/);
  assert.equal(verifyTotpCode(secret, code, now), true);
  assert.equal(verifyTotpCode(secret, '000000', now), false);
});

test('sanitizePublicReport never leaks encryptedIdentity or hasIdentityVault', () => {
  const stored: StoredReport = {
    id: 'r1',
    caseNumber: 'PD-2026-9999',
    continent: 'asia',
    countryCode: 'SA',
    category: 'kafala_salary_fraud',
    title: { bn: 'শিরোনাম', en: 'Title' },
    summary: { bn: 'সারসংক্ষেপ', en: 'Summary' },
    body: { bn: 'বিস্তারিত', en: 'Body' },
    status: 'published',
    verifiedEvidence: true,
    attachments: [],
    createdAt: '2026-11-26T00:00:00Z',
    hasIdentityVault: true,
    encryptedIdentity: { iv: 'a', authTag: 'b', ciphertext: 'c' },
  };
  const pub = sanitizePublicReport(stored) as unknown as Record<string, unknown>;
  assert.equal('encryptedIdentity' in pub, false);
  assert.equal('hasIdentityVault' in pub, false);
});
