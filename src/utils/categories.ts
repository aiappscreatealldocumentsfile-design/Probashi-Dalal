import type { IssueCategoryId, IssueCategoryInfo } from '../types/portal';

export const ISSUE_CATEGORIES: IssueCategoryInfo[] = [
  {
    id: 'passport_dalal',
    name: {
      bn: 'পাসপোর্ট দালাল চক্র',
      en: 'Passport Dalal (Brokers)',
      ar: 'سماسرة جوازات السفر',
    },
    shortDesc: {
      bn: 'পাসপোর্ট অফিস ও আঞ্চলিক কেন্দ্রে ঘুষ, দালালি ও হয়রানির অভিযোগ',
      en: 'Bribery, illegal middlemen, and extortion at passport offices and regional centers.',
      ar: 'الرشوة والوسطاء غير القانونيين والابتزاز في مكاتب الجوازات.',
    },
    keywords: ['passport', 'পাসপোর্ট', 'e-passport', 'ই-পাসপোর্ট', 'পাসপোর্ট অফিস', 'জواز'],
  },
  {
    id: 'visa_fraud',
    name: {
      bn: 'ভিসা প্রতারণা ও দালাল',
      en: 'Visa Fraud & Dalal',
      ar: 'احتيال التأشيرات والسماسرة',
    },
    shortDesc: {
      bn: 'ভুয়া ওয়ার্ক পারমিট, ট্যুরিস্ট ভিসাকে কর্মভিসা বলে প্রতারণা ও অর্থ আত্মসাৎ',
      en: 'Fake work permits, forged visas, and misrepresentation of visit visas as employment.',
      ar: 'تصاريح عمل مزورة واحتيال في تأشيرات الزيارة والعمل.',
    },
    keywords: ['visa', 'ভিসা', 'work permit', 'ওয়ার্ক পারমিট', 'تأشيرة', 'visit visa'],
  },
  {
    id: 'probashi_bank',
    name: {
      bn: 'প্রবাসী কল্যাণ ব্যাংক দুর্নীতি',
      en: 'Probashi Kallyan Bank Corruption',
      ar: 'فساد بنك رفاه المغتربين',
    },
    shortDesc: {
      bn: 'অভিবাসন ঋণ মঞ্জুরে ঘুষ, কমিশন বাণিজ্য ও অহেতুক ফাইল আটকে রাখা',
      en: 'Kickbacks for migration loans, commission extortion, and intentional file delays.',
      ar: 'العمولات غير القانونية على قروض الهجرة وتأخير المعاملات.',
    },
    keywords: ['probashi kallyan bank', 'প্রবাসী কল্যাণ ব্যাংক', 'migration loan', 'ঋণ', 'অভিবাসন ঋণ'],
  },
  {
    id: 'bmet_corruption',
    name: {
      bn: 'বিএমইটি (BMET) দুর্নীতি',
      en: 'BMET Corruption',
      ar: 'فساد مكتب التوظيف والتدريب (BMET)',
    },
    shortDesc: {
      bn: 'স্মার্ট কার্ড, ফিঙ্গারপ্রিন্ট ও ছাড়পত্র প্রদানে সিন্ডিকেট ও ঘুষ বাণিজ্য',
      en: 'Syndicates demanding bribes for smart cards, biometric clearance, and training certificates.',
      ar: 'الرشوة للحصول على البطاقة الذكية وتصاريح السفر.',
    },
    keywords: ['bmet', 'বিএমইটি', 'smart card', 'স্মার্ট কার্ড', 'emigration clearance', 'ছাড়পত্র', 'fingerprint'],
  },
  {
    id: 'airport_harassment',
    name: {
      bn: 'বিমানবন্দর হয়রানি',
      en: 'Airport Harassment',
      ar: 'مضايقات المطارات',
    },
    shortDesc: {
      bn: 'বাংলাদেশের আন্তর্জাতিক বিমানবন্দরে প্রবাসীদের ব্যাগ কাটা, ঘুষ দাবি ও অসদাচরণ',
      en: 'Extortion, baggage tampering, and mistreatment of migrant workers at Bangladeshi airports.',
      ar: 'الابتزاز والعبث بالأمتعة وسوء معاملة المغتربين في المطارات.',
    },
    keywords: ['airport', 'বিমানবন্দর', 'shahjalal', 'শাহজালাল', 'luggage', 'লাগেজ', 'ইমিগ্রেশন', 'immigration'],
  },
  {
    id: 'embassy_harassment',
    name: {
      bn: 'দূতাবাস অসহযোগিতা ও হয়রানি',
      en: 'Embassy Non-Cooperation & Harassment',
      ar: 'عدم تعاون السفارات والمضايقات',
    },
    shortDesc: {
      bn: 'বিদেশে বাংলাদেশ দূতাবাস ও কনস্যুলেটে দুর্ব্যবহার, দালাল নির্ভরতা ও সেবা বঞ্চনা',
      en: 'Mistreatment, indifference to distressed workers, and broker collusion at embassies abroad.',
      ar: 'سوء المعاملة وإهمال العمال وتواطؤ الوسطاء في السفارات بالخارج.',
    },
    keywords: ['embassy', 'দূতাবাস', 'consulate', 'কনস্যুলেট', 'high commission', 'হাইকমিশন', 'سفارة'],
  },
  {
    id: 'recruitment_agency',
    name: {
      bn: 'রিক্রুটিং এজেন্সি ও তৃতীয় পক্ষ প্রতারণা',
      en: 'Recruitment Agencies & Third-Party Brokers',
      ar: 'وكالات التوظيف والوسطاء الخارجيون',
    },
    shortDesc: {
      bn: 'লাইসেন্সধারী ও অবৈধ রিক্রুটিং এজেন্সির চুক্তি ভঙ্গ, অতিরিক্ত অর্থ আদায় ও মানবপাচার',
      en: 'Contract substitution, illegal overcharging, and abandonment by agencies and sub-agents.',
      ar: 'تبديل العقود والرسوم الباهظة والتخلي عن العمال من قبل الوكالات.',
    },
    keywords: ['agency', 'এজেন্সি', 'recruiting', 'রিক্রুটিং', 'sub-agent', 'সাব-এজেন্ট', 'trafficking'],
  },
  {
    id: 'kafala_salary_fraud',
    name: {
      bn: 'মধ্যপ্রাচ্য কাফালা ও বেতন প্রতারণা',
      en: 'Middle East Kafala & Salary Fraud',
      ar: 'احتيال الكفالة والرواتب في الشرق الأوسط',
    },
    shortDesc: {
      bn: 'কাফালা (আকামা/স্পন্সরশিপ) না দিয়ে অর্থ আত্মসাৎ, পাসপোর্ট আটকে রাখা ও বেতন না দেওয়া',
      en: 'Taking fees without transferring Kafala/Iqama, passport confiscation, and unpaid wages.',
      ar: 'أخذ الأموال دون نقل الكفالة وحجز الجوازات وعدم دفع الرواتب.',
    },
    keywords: ['kafala', 'কাফালা', 'iqama', 'আকামা', 'kafeel', 'কফিল', 'salary', 'বেতন', 'كفالة', 'إقامة'],
  },
];

export function getCategoryById(id: string): IssueCategoryInfo {
  return ISSUE_CATEGORIES.find((c) => c.id === id) ?? ISSUE_CATEGORIES[0];
}

export function detectIssueCategoryFromText(text: string): IssueCategoryId | null {
  const lower = text.toLowerCase();
  for (const cat of ISSUE_CATEGORIES) {
    for (const kw of cat.keywords) {
      const needle = kw.toLowerCase();
      if (/^[a-z0-9\s-]+$/i.test(needle)) {
        const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${escaped}\\b`, 'i').test(lower)) {
          return cat.id;
        }
      } else if (lower.includes(needle)) {
        return cat.id;
      }
    }
  }
  return null;
}
