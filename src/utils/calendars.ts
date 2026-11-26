import type { Language } from '../types/portal';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function localizeDigits(value: string | number, lang: Language): string {
  const str = String(value);
  if (lang === 'bn') {
    return str.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
  }
  if (lang === 'ar') {
    return str.replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
  }
  return str;
}

const BENGALI_MONTHS = [
  'বৈশাখ',
  'জ্যৈষ্ঠ',
  'আষাঢ়',
  'শ্রাবণ',
  'ভাদ্র',
  'আশ্বিন',
  'কার্তিক',
  'অগ্রহায়ণ',
  'পৌষ',
  'মাঘ',
  'ফাল্গুন',
  'চৈত্র',
];

const BENGALI_MONTHS_EN = [
  'Boishakh',
  'Joishtho',
  'Asharh',
  'Srabon',
  'Bhadro',
  'Ashwin',
  'Kartik',
  'Ogrohayon',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitro',
];

const BENGALI_MONTHS_AR = [
  'بويساخ',
  'جويشتو',
  'آشار',
  'شرابون',
  'بادرو',
  'أشوين',
  'كارتيك',
  'أغروهايون',
  'بوش',
  'ماغ',
  'فالغون',
  'تشايترو',
];

const HIJRI_MONTHS_BN = [
  'মহররম',
  'সফর',
  'রবিউল আউয়াল',
  'রবিউস সানি',
  'জমাদিউল আউয়াল',
  'জমাদিউস সানি',
  'রজব',
  'শাবান',
  'রমজান',
  'শাওয়াল',
  'জিলকদ',
  'জিলহজ',
];

const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  "Rabi' al-Awwal",
  "Rabi' al-Thani",
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhu al-Qi'dah",
  'Dhu al-Hijjah',
];

const HIJRI_MONTHS_AR = [
  'محرم',
  'صفر',
  'ربيع الأول',
  'ربيع الآخر',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذو القعدة',
  'ذو الحجة',
];

function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Calculates the revised Bangladesh Bangla Academy Bengali calendar date.
 * - Boishakh (31), Joishtho (31), Asharh (31), Srabon (31), Bhadro (31), Ashwin (31)
 * - Kartik (30), Ogrohayon (30), Poush (30), Magh (30), Falgun (29 / 30 in leap year), Chaitro (30)
 * - Bangla New Year (1 Boishakh) falls on April 14.
 */
export function getBengaliDateParts(date: Date): { day: number; monthIndex: number; year: number } {
  const gYear = date.getFullYear();
  const utcToday = Date.UTC(gYear, date.getMonth(), date.getDate());
  const pohelaBoishakhThisYear = Date.UTC(gYear, 3, 14); // April 14

  let banglaYear = gYear - 593;
  let startUtc = pohelaBoishakhThisYear;

  if (utcToday < pohelaBoishakhThisYear) {
    banglaYear -= 1;
    startUtc = Date.UTC(gYear - 1, 3, 14);
  }

  let diffDays = Math.floor((utcToday - startUtc) / 86_400_000);
  // Leap year check applies to the Gregorian year containing Falgun (Feb/Mar of banglaYear + 594)
  const falgunGregorianYear = banglaYear + 594;
  const monthLengths = [
    31, 31, 31, 31, 31, 31,
    30, 30, 30, 30,
    isGregorianLeapYear(falgunGregorianYear) ? 30 : 29,
    30,
  ];

  let monthIndex = 0;
  while (monthIndex < 11 && diffDays >= monthLengths[monthIndex]) {
    diffDays -= monthLengths[monthIndex];
    monthIndex += 1;
  }

  return {
    day: diffDays + 1,
    monthIndex,
    year: banglaYear,
  };
}

export function getHijriDateParts(date: Date): { day: number; monthIndex: number; year: number } {
  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const parts = formatter.formatToParts(date);
    const day = Number(parts.find((p) => p.type === 'day')?.value ?? 1);
    const month = Number(parts.find((p) => p.type === 'month')?.value ?? 1);
    const yearStr = parts.find((p) => p.type === 'year')?.value ?? '1448';
    const year = Number(yearStr.replace(/\D/g, '')) || 1448;
    return {
      day,
      monthIndex: Math.max(0, Math.min(11, month - 1)),
      year,
    };
  } catch {
    return { day: 1, monthIndex: 0, year: 1448 };
  }
}

export interface FormattedCalendarBar {
  dayAndTime: string;
  gregorian: string;
  bengali: string;
  hijri: string;
}

export function formatCalendarBar(date: Date, lang: Language): FormattedCalendarBar {
  const locale = lang === 'bn' ? 'bn-BD' : lang === 'ar' ? 'ar-SA' : 'en-US';

  const dayName = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date);
  const rawTimeStr = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
  const timeStr =
    lang === 'bn'
      ? rawTimeStr.replace(/\bAM\b/i, 'পূর্বাহ্ণ').replace(/\bPM\b/i, 'অপরাহ্ণ')
      : rawTimeStr;

  const gregorian = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  const bnParts = getBengaliDateParts(date);
  const bnMonth =
    lang === 'bn'
      ? BENGALI_MONTHS[bnParts.monthIndex]
      : lang === 'ar'
      ? BENGALI_MONTHS_AR[bnParts.monthIndex]
      : BENGALI_MONTHS_EN[bnParts.monthIndex];

  const bnSuffix = lang === 'bn' ? 'বঙ্গাব্দ' : lang === 'ar' ? 'بنغالي' : 'BS';
  const bengali = `${localizeDigits(bnParts.day, lang)} ${bnMonth} ${localizeDigits(bnParts.year, lang)} ${bnSuffix}`;

  const hijriParts = getHijriDateParts(date);
  const hijriMonth =
    lang === 'bn'
      ? HIJRI_MONTHS_BN[hijriParts.monthIndex]
      : lang === 'ar'
      ? HIJRI_MONTHS_AR[hijriParts.monthIndex]
      : HIJRI_MONTHS_EN[hijriParts.monthIndex];
  const hijriSuffix = lang === 'bn' ? 'হিজরি' : lang === 'ar' ? 'هـ' : 'AH';
  const hijri = `${localizeDigits(hijriParts.day, lang)} ${hijriMonth} ${localizeDigits(hijriParts.year, lang)} ${hijriSuffix}`;

  return {
    dayAndTime: `${dayName}, ${timeStr}`,
    gregorian,
    bengali,
    hijri,
  };
}
