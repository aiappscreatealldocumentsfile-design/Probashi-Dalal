import test from 'node:test';
import assert from 'node:assert/strict';
import { formatCalendarBar, getBengaliDateParts, getHijriDateParts, localizeDigits } from './calendars';

test('Bengali calendar calculates Pohela Boishakh accurately', () => {
  const pohela = new Date(2026, 3, 14); // April 14, 2026
  const parts = getBengaliDateParts(pohela);
  assert.equal(parts.day, 1);
  assert.equal(parts.monthIndex, 0); // Boishakh
  assert.equal(parts.year, 1433);
});

test('Bengali calendar calculates November 2026 date correctly', () => {
  const nov = new Date(2026, 10, 26); // Nov 26, 2026
  const parts = getBengaliDateParts(nov);
  assert.equal(parts.year, 1433);
  assert.equal(parts.monthIndex, 7); // Ogrohayon
  assert.ok(parts.day >= 10 && parts.day <= 15);
});

test('Hijri calendar returns valid month and year', () => {
  const date = new Date(2026, 10, 26);
  const hijri = getHijriDateParts(date);
  assert.ok(hijri.year >= 1447 && hijri.year <= 1449);
  assert.ok(hijri.monthIndex >= 0 && hijri.monthIndex <= 11);
  assert.ok(hijri.day >= 1 && hijri.day <= 30);
});

test('localizeDigits converts digits to Bengali and Arabic numerals', () => {
  assert.equal(localizeDigits('1433', 'bn'), '১৪৩৩');
  assert.equal(localizeDigits('1433', 'ar'), '١٤٣٣');
  assert.equal(localizeDigits('1433', 'en'), '1433');
});

test('formatCalendarBar populates all 4 fields across bn, en, ar', () => {
  const date = new Date(2026, 10, 26, 10, 30, 0);
  for (const lang of ['bn', 'en', 'ar'] as const) {
    const formatted = formatCalendarBar(date, lang);
    assert.ok(formatted.dayAndTime.length > 0);
    assert.ok(formatted.gregorian.length > 0);
    assert.ok(formatted.bengali.length > 0);
    assert.ok(formatted.hijri.length > 0);
  }
});
