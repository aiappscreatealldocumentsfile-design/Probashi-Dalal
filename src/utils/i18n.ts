import type { Language } from '../types/portal';

export interface Translations {
  siteTitle: string;
  tagline: string;
  breakingLabel: string;
  navHome: string;
  navContinents: string;
  navCategories: string;
  navSubmit: string;
  navContact: string;
  navAdmin: string;
  submitCta: string;
  noLoginBadge: string;
  heroKicker: string;
  heroHeadline: string;
  heroSubhead: string;
  heroActionPrimary: string;
  heroActionSecondary: string;
  leadDossierLabel: string;
  verifiedLabel: string;
  evidenceFilesLabel: string;
  readDossier: string;
  issueCategoriesTitle: string;
  issueCategoriesSubtitle: string;
  continentsTitle: string;
  continentsSubtitle: string;
  latestExposesTitle: string;
  latestExposesSubtitle: string;
  searchPlaceholder: string;
  allCountries: string;
  allCategories: string;
  casesCountSuffix: string;
  noReportsFound: string;
  noReportsHint: string;
  reportInCountryCta: string;
  submitTitle: string;
  submitSubtitle: string;
  publicSectionTitle: string;
  publicSectionNote: string;
  privateSectionTitle: string;
  privateSectionNote: string;
  fieldTitle: string;
  fieldCountry: string;
  fieldCountryAutoHint: string;
  fieldCategory: string;
  fieldAccused: string;
  fieldLocation: string;
  fieldLoss: string;
  fieldNarrative: string;
  fieldEvidence: string;
  fieldEvidenceHint: string;
  fieldSubmitterName: string;
  fieldSubmitterPhone: string;
  fieldSubmitterEmail: string;
  fieldSubmitterAddress: string;
  fieldSubmitterPhoto: string;
  submitButton: string;
  submittingButton: string;
  submitSuccessTitle: string;
  submitSuccessBody: string;
  caseNumberLabel: string;
  autoRoutedLabel: string;
  submitAnother: string;
  contactTitle: string;
  contactSubtitle: string;
  directChannelsTitle: string;
  emailFormTitle: string;
  contactNameLabel: string;
  contactSubjectLabel: string;
  contactChannelLabel: string;
  contactMessageLabel: string;
  sendMessage: string;
  messageSentSuccess: string;
  adminTitle: string;
  adminSubtitle: string;
  footerCredit: string;
  footerDisclaimer: string;
  privacyGuarantee: string;
  backToHome: string;
  closeLabel: string;
  accusedLabel: string;
  financialLossLabel: string;
  locationLabel: string;
  filedUnderLabel: string;
  publishedOnLabel: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  bn: {
    siteTitle: 'প্রবাসী দালাল',
    tagline: 'প্রতারক ও দালালচক্রের মুখোশ উন্মোচন: প্রবাসীদের সচেতনতা প্ল্যাটফর্ম',
    breakingLabel: 'ব্রেকিং নিউজ',
    navHome: 'মূল পাতা',
    navContinents: '৭ মহাদেশ ও দেশ',
    navCategories: 'অভিযোগের ধরন',
    navSubmit: 'গোপন অভিযোগ',
    navContact: 'হেল্পলাইন ও যোগাযোগ',
    navAdmin: 'অ্যাডমিন প্যানেল',
    submitCta: 'অভিযোগ জমা দিন',
    noLoginBadge: 'অ্যাকাউন্ট বা লগইন ছাড়াই সম্পূর্ণ গোপনীয়তায় অভিযোগ করুন',
    heroKicker: 'স্বাধীন অনুসন্ধান ও প্রবাসী সুরক্ষা পোর্টাল',
    heroHeadline: 'প্রবাসীদের ঘাম ঝরানো অর্থ আত্মসাৎকারী দালাল ও সিন্ডিকেটের মুখোশ উন্মোচন',
    heroSubhead:
      'পাসপোর্ট, ভিসা, বিএমইটি, প্রবাসী কল্যাণ ব্যাংক, বিমানবন্দর, দূতাবাস ও মধ্যপ্রাচ্যের কাফালা প্রতারণার তথ্যপ্রমাণসহ বেনামে রিপোর্ট করুন। আপনার পরিচয় শতভাগ এনক্রিপ্টেড ও গোপন থাকবে।',
    heroActionPrimary: 'প্রমাণসহ গোপন অভিযোগ দিন',
    heroActionSecondary: 'দেশভিত্তিক ফাইল দেখুন',
    leadDossierLabel: 'প্রধান অনুসন্ধানী প্রতিবেদন',
    verifiedLabel: 'যাচাইকৃত প্রমাণ',
    evidenceFilesLabel: 'সংযুক্ত প্রমাণ',
    readDossier: 'বিস্তারিত ডসিয়ার পড়ুন',
    issueCategoriesTitle: 'অভিযোগ ও প্রতারণার খাতসমূহ',
    issueCategoriesSubtitle: 'প্রতিটি দাখিলকৃত রিপোর্ট স্বয়ংক্রিয়ভাবে সংশ্লিষ্ট খাত ও দেশের ফোল্ডারে সংরক্ষিত হয়',
    continentsTitle: 'বিশ্বব্যাপী ৭ মহাদেশ ও দেশভিত্তিক আর্কাইভ',
    continentsSubtitle: 'যেকোনো মহাদেশ বা দেশ নির্বাচন করে সেই দেশে সংঘটিত প্রবাসী প্রতারণা ও দালালচক্রের তালিকা দেখুন',
    latestExposesTitle: 'সাম্প্রতিক প্রকাশিত ডসিয়ারসমূহ',
    latestExposesSubtitle: 'অ্যাডমিন প্যানেল কর্তৃক তথ্যপ্রমাণ যাচাইয়ের পর প্রকাশিত প্রতারণা ও হয়রানির বিবরণ',
    searchPlaceholder: 'দালালের নাম, এজেন্সি বা ঘটনার বিবরণ খুঁজুন...',
    allCountries: 'সকল দেশ',
    allCategories: 'সকল খাত',
    casesCountSuffix: 'টি যাচাইকৃত অভিযোগ',
    noReportsFound: 'এই দেশ বা খাতে এখনো কোনো প্রকাশিত অভিযোগ নেই',
    noReportsHint: 'আপনার কাছে এই দেশ সম্পর্কিত কোনো প্রতারণা বা হয়রানির তথ্যপ্রমাণ থাকলে বেনামে জমা দিন।',
    reportInCountryCta: 'এই দেশের বিরুদ্ধে অভিযোগ জমা দিন',
    submitTitle: 'বেনামে তথ্যপ্রমাণ ও অভিযোগ দাখিল ফর্ম',
    submitSubtitle: 'কোনো রেজিস্ট্রেশন বা লগইন প্রয়োজন নেই। আপনি দেশ নির্বাচন করলে বা রিপোর্টে দেশের নাম লিখলে সিস্টেম স্বয়ংক্রিয়ভাবে তা ঐ দেশের ফোল্ডারে ফাইল করবে।',
    publicSectionTitle: '১. ঘটনার বিবরণ ও জনসমক্ষে প্রকাশযোগ্য তথ্যপ্রমাণ',
    publicSectionNote: 'যাচাইয়ের পর কেবল এই অংশ ও প্রমাণসমূহ জনসমক্ষে প্রকাশিত হবে। এখানে নিজের পরিচয় লিখবেন না।',
    privateSectionTitle: '২. অভিযোগকারীর গোপন পরিচয় ভল্ট (AES-256 এনক্রিপ্টেড)',
    privateSectionNote: 'এই তথ্য কখনোই ওয়েবসাইটে প্রকাশিত হবে না। কেবল সুপার অ্যাডমিন ও কো-অ্যাডমিন যাচাইয়ের স্বার্থে ডিক্রিপ্ট করতে পারবেন।',
    fieldTitle: 'অভিযোগের শিরোনাম',
    fieldCountry: 'সংশ্লিষ্ট দেশ নির্বাচন করুন',
    fieldCountryAutoHint: 'স্বয়ংক্রিয় দেশ শনাক্তকরণ চালু আছে (রিপোর্টে দেশের নাম উল্লেখ করলেও শনাক্ত হবে)',
    fieldCategory: 'প্রতারণা / হয়রানির খাত',
    fieldAccused: 'অভিযুক্ত দালাল / এজেন্সি / কর্মকর্তার নাম',
    fieldLocation: 'ঘটনার স্থান (শহর, অফিস বা বিমানবন্দর)',
    fieldLoss: 'আর্থিক ক্ষতির পরিমাণ (যদি থাকে)',
    fieldNarrative: 'বিস্তারিত ঘটনা (সময়, টাকা লেনদেন ও প্রতারণার ধরন লিখুন)',
    fieldEvidence: 'ছবি, দলিল (PDF) ও ভিডিও প্রমাণ আপলোড করুন',
    fieldEvidenceHint: 'সর্বোচ্চ ৫টি ফাইল (JPG, PNG, WEBP, PDF, MP4, WEBM)',
    fieldSubmitterName: 'আপনার নাম (ঐচ্ছিক ও গোপন)',
    fieldSubmitterPhone: 'যোগাযোগের নম্বর / হোয়াটসঅ্যাপ / ইমো',
    fieldSubmitterEmail: 'ইমেইল ঠিকানা (যদি থাকে)',
    fieldSubmitterAddress: 'বর্তমান বা স্থায়ী ঠিকানা',
    fieldSubmitterPhoto: 'অভিযোগকারীর ছবি (গোপন ভল্টে সংরক্ষিত)',
    submitButton: 'এনক্রিপ্টেডভাবে অভিযোগ জমা দিন',
    submittingButton: 'এনক্রিপ্ট ও আপলোড হচ্ছে...',
    submitSuccessTitle: 'আপনার অভিযোগ নিরাপদে গৃহীত ও এনক্রিপ্ট করা হয়েছে',
    submitSuccessBody: 'আপনার দাখিলকৃত তথ্য অ্যাডমিন প্যানেলের পেন্ডিং রিভিউ কিউতে পাঠানো হয়েছে। প্রমাণ যাচাইয়ের পর আপনার পরিচয় সম্পূর্ণ গোপন রেখে এটি প্রকাশিত হবে।',
    caseNumberLabel: 'কেস রেফারেন্স নম্বর',
    autoRoutedLabel: 'স্বয়ংক্রিয় ফাইলিং গন্তব্য',
    submitAnother: 'নতুন আরেকটি অভিযোগ জমা দিন',
    contactTitle: 'সরাসরি হেল্পলাইন ও যোগাযোগ মাধ্যম',
    contactSubtitle: 'জরুরি প্রবাসী সহায়তা, তথ্যপ্রমাণ প্রেরণ বা সরাসরি কথা বলতে নিচের অফিশিয়াল চ্যানেলগুলোতে যুক্ত হন।',
    directChannelsTitle: 'অফিশিয়াল সোশ্যাল মিডিয়া ও মেসেজিং লিংক',
    emailFormTitle: 'সরাসরি ইমেইল বার্তা পাঠান (Gmail / Contact)',
    contactNameLabel: 'আপনার নাম',
    contactSubjectLabel: 'বিষয়',
    contactChannelLabel: 'যোগাযোগের মাধ্যম',
    contactMessageLabel: 'আপনার বার্তা লিখুন',
    sendMessage: 'বার্তা পাঠান',
    messageSentSuccess: 'আপনার বার্তাটি অ্যাডমিন ইনবক্সে নিরাপদে পৌঁছেছে।',
    adminTitle: 'সুরক্ষিত অ্যাডমিন কমান্ড ও মডারেশন প্যানেল',
    adminSubtitle: '৩০ জন পর্যন্ত স্টাফ রোল ম্যানেজমেন্ট, ব্রেকিং নিউজ নিয়ন্ত্রণ ও এনক্রিপ্টেড হুইসেলব্লোয়ার যাচাই',
    footerCredit: 'প্রতিষ্ঠাতা ও ব্যবস্থাপনা পরিচালক: আল-মুনতাকিম হোসেন মাহতাব',
    footerDisclaimer: 'প্রকাশিত প্রতিটি অভিযোগ তথ্যপ্রমাণ সাপেক্ষে প্রবাসীদের সচেতনতার লক্ষ্যে প্রকাশিত। অভিযোগকারীর পরিচয়, ফোন নম্বর ও আইপি তথ্য কঠোরভাবে গোপন রাখা হয়।',
    privacyGuarantee: 'গোপনীয়তা ও হুইসেলব্লোয়ার সুরক্ষা নীতি',
    backToHome: 'মূল পাতায় ফিরুন',
    closeLabel: 'বন্ধ করুন',
    accusedLabel: 'অভিযুক্ত ব্যক্তি/প্রতিষ্ঠান',
    financialLossLabel: 'আর্থিক ক্ষতি',
    locationLabel: 'স্থান',
    filedUnderLabel: 'স্বয়ংক্রিয় ফাইলিং',
    publishedOnLabel: 'প্রকাশিত',
  },
  en: {
    siteTitle: 'Probashi Dalal',
    tagline: 'Exposing Fraudsters & Broker Syndicates: An Awareness Platform for Expatriates',
    breakingLabel: 'BREAKING NEWS',
    navHome: 'Home',
    navContinents: '7 Continents & Countries',
    navCategories: 'Issue Categories',
    navSubmit: 'Anonymous Report',
    navContact: 'Helpline & Contact',
    navAdmin: 'Admin Panel',
    submitCta: 'Submit Report',
    noLoginBadge: 'No registration or login required — strict whistleblower anonymity',
    heroKicker: 'Independent Expatriate Fraud & Syndicate Watchdog',
    heroHeadline: 'Exposing Broker Syndicates, Recruitment Scams & Institutional Extortion',
    heroSubhead:
      'Submit evidence-backed reports on passport & visa brokers, Probashi Kallyan Bank, BMET, airport harassment, embassy negligence, and Middle East Kafala fraud. Submitter identities are AES-256 encrypted and never published.',
    heroActionPrimary: 'File Anonymous Report',
    heroActionSecondary: 'Browse by Country',
    leadDossierLabel: 'Lead Investigative Dossier',
    verifiedLabel: 'Evidence Verified',
    evidenceFilesLabel: 'Evidence Files',
    readDossier: 'Read Full Dossier',
    issueCategoriesTitle: 'Issue-Based Fraud Categories',
    issueCategoriesSubtitle: 'Every submitted dossier is automatically routed to its issue category and country archive',
    continentsTitle: '7 Continents & Global Country Directory',
    continentsSubtitle: 'Select any continent or country to inspect all broker syndicates and fraud reports filed under that jurisdiction',
    latestExposesTitle: 'Latest Published Exposés',
    latestExposesSubtitle: 'Verified reports cleared by the editorial moderation board',
    searchPlaceholder: 'Search broker name, agency, or case details...',
    allCountries: 'All Countries',
    allCategories: 'All Categories',
    casesCountSuffix: 'verified reports',
    noReportsFound: 'No published reports for this country or category yet',
    noReportsHint: 'If you have evidence of broker fraud or harassment linked to this country, file an anonymous report.',
    reportInCountryCta: 'Report a Case in This Country',
    submitTitle: 'Anonymous Whistleblower Submission Form',
    submitSubtitle: 'No account or login needed. Selecting a country or mentioning it in your narrative automatically routes the file into that country’s directory.',
    publicSectionTitle: '1. Incident Details & Public Evidence',
    publicSectionNote: 'Only this narrative and attached evidence are published after verification. Do not include your personal identity here.',
    privateSectionTitle: '2. Encrypted Whistleblower Identity Vault (AES-256-GCM)',
    privateSectionNote: 'Never displayed publicly. Only authorized Super Admins and Co-Admins can decrypt this vault for verification.',
    fieldTitle: 'Report Headline',
    fieldCountry: 'Target Country',
    fieldCountryAutoHint: 'Auto-detection active (mentioning a country in text also routes automatically)',
    fieldCategory: 'Issue Category',
    fieldAccused: 'Accused Broker / Agency / Official Name',
    fieldLocation: 'Incident Location (City, Office, or Airport)',
    fieldLoss: 'Estimated Financial Loss (if any)',
    fieldNarrative: 'Full Incident Narrative (dates, transactions, and syndicate details)',
    fieldEvidence: 'Upload Images, Documents (PDF) & Video Evidence',
    fieldEvidenceHint: 'Up to 5 files (JPG, PNG, WEBP, PDF, MP4, WEBM)',
    fieldSubmitterName: 'Your Name (Private & Encrypted)',
    fieldSubmitterPhone: 'Phone / WhatsApp / IMO Number',
    fieldSubmitterEmail: 'Email Address (Optional)',
    fieldSubmitterAddress: 'Current or Permanent Address',
    fieldSubmitterPhoto: 'Submitter Photo (Encrypted Vault Only)',
    submitButton: 'Encrypt & Submit Report',
    submittingButton: 'Encrypting & Uploading...',
    submitSuccessTitle: 'Report Received & Encrypted Safely',
    submitSuccessBody: 'Your report has been placed in the Admin Pending Review queue. Once evidence is verified, it will be published without any trace of your identity.',
    caseNumberLabel: 'Case Reference Number',
    autoRoutedLabel: 'Auto-Filed Directory',
    submitAnother: 'Submit Another Report',
    contactTitle: 'Direct Helpline & Official Channels',
    contactSubtitle: 'Reach our investigative desk immediately through any verified social or messaging channel below.',
    directChannelsTitle: 'Official Social Media & Messaging Links',
    emailFormTitle: 'Send Direct Email Inquiry',
    contactNameLabel: 'Your Name',
    contactSubjectLabel: 'Subject',
    contactChannelLabel: 'Preferred Reply Channel',
    contactMessageLabel: 'Your Message',
    sendMessage: 'Send Message',
    messageSentSuccess: 'Your message has been delivered securely to the editorial inbox.',
    adminTitle: 'Admin Command & Moderation Console',
    adminSubtitle: 'Multi-tier staff RBAC (up to 30 accounts), Breaking News ticker control, and encrypted whistleblower verification',
    footerCredit: 'Founded & Directed by: Al-Muntakim Hossain Mahtab',
    footerDisclaimer: 'All dossiers are published strictly for expatriate awareness following moderation review. Whistleblower names, phone numbers, emails, and IP addresses are never disclosed publicly.',
    privacyGuarantee: 'Whistleblower Anonymity & Privacy Charter',
    backToHome: 'Back to Home',
    closeLabel: 'Close',
    accusedLabel: 'Accused Entity',
    financialLossLabel: 'Financial Loss',
    locationLabel: 'Location',
    filedUnderLabel: 'Auto-Filed Under',
    publishedOnLabel: 'Published',
  },
  ar: {
    siteTitle: 'بروباشي دلال',
    tagline: 'كشف المحتالين وشبكات السماسرة: منصة توعية وحماية للمغتربين',
    breakingLabel: 'أخبار عاجلة',
    navHome: 'الرئيسية',
    navContinents: 'القارات السبع والدول',
    navCategories: 'تصنيفات القضايا',
    navSubmit: 'بلاغ سري',
    navContact: 'خط المساعدة والتواصل',
    navAdmin: 'لوحة الإدارة',
    submitCta: 'إرسال بلاغ',
    noLoginBadge: 'لا يلزم التسجيل أو تسجيل الدخول — سرية تامة للمبلغين',
    heroKicker: 'منصة مستقلة لفضح شبكات الاحتيال وحماية المغتربين',
    heroHeadline: 'كشف شبكات السماسرة واحتيال التأشيرات والابتزاز المؤسسي ضد المغتربين',
    heroSubhead:
      'أبلغ بالأدلة عن سماسرة الجوازات والتأشيرات، وفساد بنك المغتربين ومكتب التوظيف، ومضايقات المطارات والسفارات، واحتيال الكفالة في الشرق الأوسط. هوية المبلغ مشفرة بالكامل ولا تُنشر أبداً.',
    heroActionPrimary: 'تقديم بلاغ سري بالأدلة',
    heroActionSecondary: 'تصفح حسب الدولة',
    leadDossierLabel: 'التحقيق الرئيسي',
    verifiedLabel: 'أدلة موثقة',
    evidenceFilesLabel: 'ملفات الأدلة',
    readDossier: 'قراءة الملف الكامل',
    issueCategoriesTitle: 'تصنيفات قضايا الاحتيال والمضايقات',
    issueCategoriesSubtitle: 'يتم توجيه كل بلاغ تلقائياً إلى تصنيف القضية وملف الدولة المعنية',
    continentsTitle: 'دليل القارات السبع وجميع دول العالم',
    continentsSubtitle: 'اختر أي قارة أو دولة للاطلاع على كافة البلاغات وقضايا السماسرة المسجلة بها',
    latestExposesTitle: 'أحدث الملفات المنشورة',
    latestExposesSubtitle: 'تقارير موثقة تمت مراجعتها واعتمادها من هيئة التحرير',
    searchPlaceholder: 'ابحث باسم السمسار أو الوكالة أو تفاصيل القضية...',
    allCountries: 'جميع الدول',
    allCategories: 'جميع التصنيفات',
    casesCountSuffix: 'بلاغاً موثقاً',
    noReportsFound: 'لا توجد بلاغات منشورة لهذه الدولة أو التصنيف حتى الآن',
    noReportsHint: 'إذا كانت لديك أدلة على احتيال أو مضايقات مرتبطة بهذه الدولة، يمكنك إرسال بلاغ سري.',
    reportInCountryCta: 'الإبلاغ عن قضية في هذه الدولة',
    submitTitle: 'نموذج الإبلاغ السري للمبلغين',
    submitSubtitle: 'لا يتطلب إنشاء حساب. بمجرد اختيار الدولة أو ذكرها في النص، يقوم النظام بتوجيه البلاغ تلقائياً لملف تلك الدولة.',
    publicSectionTitle: '١. تفاصيل الحادثة والأدلة القابلة للنشر',
    publicSectionNote: 'يتم نشر هذا الجزء والأدلة المرفقة فقط بعد التحقق. لا تكتب بياناتك الشخصية هنا.',
    privateSectionTitle: '٢. خزينة هوية المبلغ المشفرة (AES-256-GCM)',
    privateSectionNote: 'لا تظهر للعامة مطلقاً. يمكن فقط للمشرف العام ومساعديه فك تشفيرها للتحقق.',
    fieldTitle: 'عنوان البلاغ',
    fieldCountry: 'الدولة المعنية',
    fieldCountryAutoHint: 'الكشف التلقائي مفعل (ذكر اسم الدولة في النص يوجه البلاغ تلقائياً)',
    fieldCategory: 'تصنيف القضية',
    fieldAccused: 'اسم السمسار / الوكالة / المسؤول المتهم',
    fieldLocation: 'موقع الحادثة (المدينة، المكتب، أو المطار)',
    fieldLoss: 'الخسارة المالية المقدرة (إن وجدت)',
    fieldNarrative: 'تفاصيل الواقعة كاملة (التواريخ والمبالغ وتفاصيل الاحتيال)',
    fieldEvidence: 'رفع الصور والمستندات (PDF) ومقاطع الفيديو',
    fieldEvidenceHint: 'حتى ٥ ملفات (JPG, PNG, WEBP, PDF, MP4, WEBM)',
    fieldSubmitterName: 'اسمك (سري ومشفر)',
    fieldSubmitterPhone: 'رقم الهاتف / واتساب / إيمو',
    fieldSubmitterEmail: 'البريد الإلكتروني (اختياري)',
    fieldSubmitterAddress: 'العنوان الحالي أو الدائم',
    fieldSubmitterPhoto: 'صورة المبلغ (محفوظة في الخزينة المشفرة فقط)',
    submitButton: 'تشفير وإرسال البلاغ',
    submittingButton: 'جاري التشفير والرفع...',
    submitSuccessTitle: 'تم استلام بلاغك وتشفيره بأمان',
    submitSuccessBody: 'تم إدراج بلاغك في قائمة المراجعة بالإدارة. بعد التحقق من الأدلة، سيتم نشره دون أي أثر لهويتك.',
    caseNumberLabel: 'رقم مرجع القضية',
    autoRoutedLabel: 'ملف التوجيه التلقائي',
    submitAnother: 'إرسال بلاغ آخر',
    contactTitle: 'خط المساعدة المباشر وقنوات التواصل',
    contactSubtitle: 'تواصل مع فريق التحقيقات فوراً عبر القنوات الرسمية المعتمدة أدناه.',
    directChannelsTitle: 'روابط التواصل الاجتماعي والمراسلة المباشرة',
    emailFormTitle: 'إرسال رسالة بريد إلكتروني مباشرة',
    contactNameLabel: 'اسمك الكامل',
    contactSubjectLabel: 'الموضوع',
    contactChannelLabel: 'قناة الرد المفضلة',
    contactMessageLabel: 'تفاصيل الرسالة',
    sendMessage: 'إرسال الرسالة',
    messageSentSuccess: 'تم تسليم رسالتك بأمان إلى صندوق الإدارة.',
    adminTitle: 'لوحة القيادة والمراجعة الإدارية المؤمنة',
    adminSubtitle: 'إدارة الصلاحيات حتى ٣٠ موظفاً، التحكم في شريط الأخبار العاجلة، والتحقق من البلاغات المشفرة',
    footerCredit: 'تأسيس وإدارة: المنتقم حسين مهتاب',
    footerDisclaimer: 'تُنشر كافة الملفات لتوعية المغتربين بعد المراجعة الإدارية. لا يتم الإفصاح عن أسماء المبلغين أو أرقامهم أو عناوين IP الخاصة بهم مطلقاً.',
    privacyGuarantee: 'ميثاق سرية وحماية المبلغين',
    backToHome: 'العودة للرئيسية',
    closeLabel: 'إغلاق',
    accusedLabel: 'الجهة المتهمة',
    financialLossLabel: 'الخسارة المالية',
    locationLabel: 'الموقع',
    filedUnderLabel: 'مصنف تلقائياً تحت',
    publishedOnLabel: 'تاريخ النشر',
  },
};
