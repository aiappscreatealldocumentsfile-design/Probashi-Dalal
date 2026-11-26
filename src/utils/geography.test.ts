import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTINENTS, COUNTRIES, detectCountryFromText, getCountryByCode } from './geography';
import { detectIssueCategoryFromText } from './categories';

test('All 7 continents are registered and every continent has countries', () => {
  assert.equal(CONTINENTS.length, 7);
  for (const continent of CONTINENTS) {
    const members = COUNTRIES.filter((c) => c.continent === continent.id);
    assert.ok(members.length >= 1, `Expected countries in ${continent.id}`);
  }
});

test('Country auto-detection matches English, Bengali, and city aliases', () => {
  const sa = detectCountryFromText('সৌদি আরব রিয়াদে কাফালা প্রতারণা');
  assert.equal(sa?.code, 'SA');

  const my = detectCountryFromText('Stranded in Kuala Lumpur after calling visa scam');
  assert.equal(my?.code, 'MY');

  const it = detectCountryFromText('Forged Nulla Osta papers for Italy agriculture work');
  assert.equal(it?.code, 'IT');

  const ae = detectCountryFromText('দুবাই দূতাবাসে হয়রানি ও দালাল চক্র');
  assert.equal(ae?.code, 'AE');
});

test('getCountryByCode resolves case-insensitively', () => {
  assert.equal(getCountryByCode('bd')?.continent, 'asia');
  assert.equal(getCountryByCode('GB')?.continent, 'europe');
});

test('Issue category auto-detection identifies domain keywords', () => {
  assert.equal(detectIssueCategoryFromText('রিয়াদে আকামা ও কাফালা প্রতারণা'), 'kafala_salary_fraud');
  assert.equal(detectIssueCategoryFromText('BMET smart card bribery'), 'bmet_corruption');
  assert.equal(detectIssueCategoryFromText('Shahjalal Airport baggage theft'), 'airport_harassment');
});
