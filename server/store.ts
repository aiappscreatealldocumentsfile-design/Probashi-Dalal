import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  AdminRole,
  AdminStaffPublic,
  ContactMessage,
  StoredReport,
  TickerItem,
} from '../src/types/portal';

export const MAX_STAFF_ACCOUNTS = 30;

export interface AdminStaffRecord extends AdminStaffPublic {
  passwordHash: string;
  totpSecret: string;
}

export interface PortalDatabase {
  reports: StoredReport[];
  ticker: TickerItem[];
  staff: AdminStaffRecord[];
  contacts: ContactMessage[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function buildSeedDatabase(): PortalDatabase {
  const now = Date.now();
  const iso = (daysAgo: number) => new Date(now - daysAgo * 86_400_000).toISOString();

  const reports: StoredReport[] = [
    {
      id: 'rep-seed-001',
      caseNumber: 'PD-2026-0142',
      continent: 'asia',
      countryCode: 'SA',
      category: 'kafala_salary_fraud',
      title: {
        bn: 'রিয়াদে কাফালা ও আকামা নবায়নের নামে ১,৪০,০০০ রিয়াল আত্মসাৎকারী দালাল সিন্ডিকেট চিহ্নিত',
        en: 'Broker Syndicate Identified in Riyadh After Extorting 140,000 SAR Under Fake Kafala & Iqama Transfers',
        ar: 'تحديد شبكة سماسرة في الرياض اختلست ١٤٠ ألف ريال بذريعة نقل الكفالة وتجديد الإقامة',
      },
      summary: {
        bn: 'সৌদি আরবের রিয়াদ ও বাথা এলাকায় ফ্রি-ভিসা এবং স্পন্সরশিপ পরিবর্তনের প্রলোভন দেখিয়ে ২৭ বাংলাদেশি কর্মীর কাছ থেকে অর্থ নিয়ে পাসপোর্ট আটকে রাখার প্রমাণ পাওয়া গেছে।',
        en: 'Evidence confirms a syndicate operating around Batha, Riyadh collected upfront fees from 27 Bangladeshi workers for sponsorship transfers that were never executed, while withholding salaries and passports.',
        ar: 'تؤكد الأدلة أن شبكة في البطحاء بالرياض جمعت مبالغ مالية من ٢٧ عاملاً بنغلاديشياً لنقل الكفالة دون تنفيذ، مع احتجاز جوازاتهم ورواتبهم.',
      },
      body: {
        bn: 'ভুক্তভোগী প্রবাসীদের দাখিলকৃত ব্যাংক ট্রান্সফার রসিদ, হোয়াটসঅ্যাপ ভয়েস রেকর্ড ও চুক্তিপত্র যাচাই করে দেখা গেছে—একটি সংঘবদ্ধ দালাল চক্র নিজেদের কফিলের প্রতিনিধি দাবি করে জনপ্রতি ৫,০০০ থেকে ৬,৫০০ রিয়াল সংগ্রহ করে। পরবর্তীতে কোনো আকামা বা কাফালা প্রক্রিয়া সম্পন্ন না করে উল্টো কর্মীদের হুরুব (পলাতক) করার হুমকি দেওয়া হয়। কর্মীরা ৬ থেকে ৯ মাস যাবৎ বকেয়া বেতন পাচ্ছেন না।',
        en: 'Verified bank transfer receipts, WhatsApp audio logs, and unsigned sponsorship papers show an organized broker ring posing as Kafeel representatives collected 5,000–6,500 SAR per worker. Instead of transferring Iqama status, employers withheld up to 9 months of wages and threatened workers with false Huroob (absconding) filings.',
        ar: 'تظهر إيصالات التحويل البنكي والتسجيلات الصوتية الموثقة قيام عصابة من السماسرة بانتحال صفة ممثلي الكفلاء وجمع مبالغ بين ٥٠٠٠ و٦٥٠٠ ريال من كل عامل دون نقل الإقامة، مع حجب الرواتب لمدة تصل إلى ٩ أشهر وتهديدهم ببلاغات هروب كيدية.',
      },
      accusedEntity: 'Al-Batha Free-Visa Syndicate & Sub-Agent M. Rahman',
      locationDetail: 'Al-Batha & Industrial Area 2, Riyadh, Saudi Arabia',
      financialLoss: '140,000 SAR (Approx. 45 Lakh BDT)',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(2),
      publishedAt: iso(1),
      moderatedBy: 'Editorial Board',
    },
    {
      id: 'rep-seed-002',
      caseNumber: 'PD-2026-0139',
      continent: 'asia',
      countryCode: 'MY',
      category: 'visa_fraud',
      title: {
        bn: 'মালয়েশিয়ায় কলিং ভিসার নামে ট্যুরিস্ট ভিসা দিয়ে কুয়ালালামপুরে ৬২ কর্মীকে ফেলে পালানো চক্র',
        en: '62 Workers Abandoned in Kuala Lumpur After Agency Sold Visit Visas as Malaysian Calling Visas',
        ar: 'التخلي عن ٦٢ عاملاً في كوالالمبور بعد بيع تأشيرات سياحية على أنها تأشيرات عمل',
      },
      summary: {
        bn: 'ঢাকার নয়াপল্টনের একটি অনুমোদনহীন সাব-এজেন্ট চক্র জনপ্রতি ৫ লক্ষ ২০ হাজার টাকা নিয়ে ভুয়া ফ্যাক্টরি নিয়োগপত্র ধরিয়ে দেয়।',
        en: 'An unlicensed sub-agent network in Dhaka charged 520,000 BDT per worker using forged factory appointment letters, leaving victims stranded without legal work permits.',
        ar: 'استولى وسطاء غير مرخصين في دكا على ٥٢٠ ألف تاكا من كل عامل باستخدام عقود مصانع مزورة، مما تركهم عالقين بدون تصاريح عمل قانونية.',
      },
      body: {
        bn: 'দাখিলকৃত পাসপোর্ট স্ট্যাম্প, বিমানের টিকিট ও ভুয়া এফডব্লিউসিএমএস (FWCMS) স্ক্রিনশট বিশ্লেষণে প্রমাণিত হয়েছে যে এজেন্সিটি কলিং ভিসার কোটার কথা বলে পর্যটন ভিসায় কর্মীদের পাঠিয়েছে। মালয়েশিয়ায় পৌঁছানোর পর দালালরা মোবাইল ফোন বন্ধ করে দেয় এবং কর্মীদের একটি পরিত্যক্ত হোস্টেলে আটকে রাখে।',
        en: 'Passport entry stamps, flight itineraries, and forged FWCMS portal printouts confirm victims entered on short-term visit passes despite paying for multi-year factory permits. Upon arrival in Kuala Lumpur, handlers disconnected all phone lines and left workers without accommodation or food.',
        ar: 'تؤكد أختام الدخول وتذاكر الطيران والمستندات المزورة دخول العمال بتأشيرات زيارة قصيرة رغم دفعهم مقابل تصاريح عمل، وقد أغلق السماسرة هواتفهم فور وصول العمال إلى كوالالمبور.',
      },
      accusedEntity: 'Sajib Overseas Sub-Syndicate (Naya Paltan / KL)',
      locationDetail: 'Puchong & Klang Valley, Malaysia',
      financialLoss: '3.22 Crore BDT (Total across 62 victims)',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(4),
      publishedAt: iso(3),
      moderatedBy: 'Editorial Board',
    },
    {
      id: 'rep-seed-003',
      caseNumber: 'PD-2026-0134',
      continent: 'europe',
      countryCode: 'IT',
      category: 'recruitment_agency',
      title: {
        bn: 'ইতালির কৃষি ‘নুল্লা ওস্তা’ ভিসার নামে ১৫ লাখ টাকা করে হাতিয়ে নেওয়া দালালচক্রের দলিল ফাঁস',
        en: 'Forged Italian Nulla Osta Permits: Broker Ring Charged 15 Lakh BDT Per Applicant',
        ar: 'كشف مستندات عصابة احتالت بمبلغ ١٥ لك تاكا مقابل تصاريح عمل إيطالية مزورة',
      },
      summary: {
        bn: 'ফ্লুস্সি ডিক্রির ভুয়া কাগজ তৈরি করে মাদারীপুর ও শরীয়তপুরের একাধিক যুবকের কাছ থেকে কোটি টাকা আত্মসাতের প্রমাণ দাখিল।',
        en: 'Fake Decreto Flussi work authorizations with altered QR codes were used to defraud applicants across Madaripur and Shariatpur.',
        ar: 'استُخدمت تصاريح مزورة برموز استجابة سريعة معدلة للاحتيال على متقدمين للعمل في إيطاليا.',
      },
      body: {
        bn: 'ভুক্তভোগীরা ইতালির স্পোর্টেলো ইউনিকো অফিসের নামাঙ্কিত নকল নুল্লা ওস্তা কপি ও ব্যাংক চেকের প্রমাণ জমা দিয়েছেন। যাচাই করে দেখা গেছে নথির প্রোটোকল নম্বরটি সম্পূর্ণ ভুয়া এবং দালালরা ভিসা সাক্ষাৎকারের তারিখ দেওয়ার নামে বারবার অতিরিক্ত টাকা দাবি করেছে।',
        en: 'Whistleblowers submitted high-resolution scans of fabricated Sportello Unico Nulla Osta letters alongside bank deposit slips. Cross-verification revealed non-existent protocol IDs while brokers continued demanding repeated installments for embassy appointment slots.',
        ar: 'قدّم المبلغون نسخاً من خطابات مزورة وإيصالات إيداع بنكية، وكشف التحقق أن أرقام البروتوكول غير موجودة بينما واصل السماسرة طلب دفعات إضافية.',
      },
      accusedEntity: 'Euro-Gate Migration Brokers',
      locationDetail: 'Rome / Milan (Originating Dhaka & Madaripur)',
      financialLoss: '15,00,000 BDT per victim',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(6),
      publishedAt: iso(5),
      moderatedBy: 'Editorial Board',
    },
    {
      id: 'rep-seed-004',
      caseNumber: 'PD-2026-0128',
      continent: 'asia',
      countryCode: 'BD',
      category: 'airport_harassment',
      title: {
        bn: 'হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দরে প্রবাসীদের লাগেজ কাটা ও ইমিগ্রেশন ডেস্কে হয়রানির ভিডিও প্রমাণ',
        en: 'Documented Baggage Tampering & Extortion Faced by Returning Workers at Hazrat Shahjalal Airport',
        ar: 'توثيق حوادث العبث بالأمتعة والابتزاز ضد المغتربين العائدين في مطار شاه جلال',
      },
      summary: {
        bn: 'দোহা ও দুবাই ফেরত প্রবাসীদের তালাবদ্ধ লাগেজ থেকে মূল্যবান সামগ্রী চুরি ও কাস্টমস চত্বরে অসৌজন্যমূলক আচরণের একাধিক অভিযোগ।',
        en: 'Multiple returning expatriates from Doha and Dubai reported tampered locks, missing electronics, and intimidating demands for informal tips at clearance lanes.',
        ar: 'أبلغ مغتربون عائدون من الدوحة ودبي عن كسر أقفال الحقائب وسرقة مقتنيات وابتزازهم لدفع رشاوى في المطار.',
      },
      body: {
        bn: 'প্রবাসী কর্মীরা দীর্ঘদিন পর দেশে ফেরার সময় বেল্ট এরিয়ায় লাগেজের চেইন কাটা অবস্থায় পাওয়ার ছবি ও সময়সূচি জমা দিয়েছেন। পাশাপাশি বোর্ডিং ও ইমিগ্রেশন চেকপয়েন্টে অহেতুক নথিপত্র আটকে ঘুষ দাবির অভিযোগ উঠেছে।',
        en: 'Returning migrant workers submitted time-stamped photos of cut zippers at the baggage carousel alongside detailed logs of unjustified document holds at departure and arrival checkpoints.',
        ar: 'قدّم العمال العائدون صوراً مؤرخة لحقائب مقطوعة في منطقة استلام الأمتعة مع توثيق حالات احتجاز غير مبررة للمستندات لطلب رشاوى.',
      },
      accusedEntity: 'Unidentified Ground Handling & Checkpoint Staff',
      locationDetail: 'Hazrat Shahjalal International Airport, Dhaka',
      financialLoss: 'Personal valuables & 5,000–20,000 BDT extortion per incident',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(7),
      publishedAt: iso(6),
      moderatedBy: 'Editorial Board',
    },
    {
      id: 'rep-seed-005',
      caseNumber: 'PD-2026-0121',
      continent: 'asia',
      countryCode: 'BD',
      category: 'bmet_corruption',
      title: {
        bn: 'বিএমইটি স্মার্ট কার্ড ও ফিঙ্গারপ্রিন্ট ক্লিয়ারেন্সে দালাল ছাড়া ফাইল নড়ে না—অভ্যন্তরীণ সিন্ডিকেটের তথ্য ফাঁস',
        en: 'BMET Smart Card & Biometric Clearance Delays Without Broker Commission Exposed',
        ar: 'فضح شبكة سماسرة تعطل البطاقة الذكية وتصاريح البصمة في مكتب التوظيف بدون عمولات',
      },
      summary: {
        bn: 'নির্ধারিত সরকারি ফির বাইরে প্রতিটি ছাড়পত্রে ৪ থেকে ৮ হাজার টাকা অতিরিক্ত আদায়ের রসিদ ও কথোপকথন সংযুক্ত।',
        en: 'Audio recordings and payment proofs expose an inner ring charging 4,000–8,000 BDT over official fees to expedite BMET emigration clearance.',
        ar: 'تسجيلات صوتية وإيصالات دفع تكشف فرض رسوم غير قانونية بين ٤٠٠٠ و٨٠٠٠ تاكا لتسريع تصاريح السفر.',
      },
      body: {
        bn: 'বৈধ ভিসা ও বিএমইটি ডাটাবেস নিবন্ধন থাকা সত্ত্বেও সাধারণ কর্মীদের ফাইল সার্ভার ত্রুটির অজুহাতে আটকে রাখা হয়। অথচ নির্ধারিত দালাল কাউন্টারে অর্থ পরিশোধের ২ ঘণ্টার মধ্যেই স্মার্ট কার্ড অনুমোদন পাওয়া যায়।',
        en: 'Workers holding valid visas and completed biometric profiles had applications stalled under claims of server errors, whereas files routed through affiliated outside desks cleared within two hours upon paying extra cash.',
        ar: 'تتعطل معاملات العمال ذوي التأشيرات السليمة بحجة أعطال النظام، بينما تُنجز خلال ساعتين عند الدفع عبر مكاتب السماسرة المرتبطة.',
      },
      accusedEntity: 'BMET Clearance Desk Middlemen Network',
      locationDetail: 'Kakrail, Dhaka, Bangladesh',
      financialLoss: '4,000–8,000 BDT per worker',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(9),
      publishedAt: iso(8),
      moderatedBy: 'Editorial Board',
    },
    {
      id: 'rep-seed-006',
      caseNumber: 'PD-2026-0115',
      continent: 'asia',
      countryCode: 'AE',
      category: 'embassy_harassment',
      title: {
        bn: 'দুবাই ও আবুধাবি দূতাবাস চত্বরে পাসপোর্ট নবায়নে দালাল নির্ভরতা ও প্রবাসীদের প্রতি অসৌজন্যমূলক আচরণ',
        en: 'Embassy Non-Cooperation & Broker Gatekeeping Reported by Stranded Workers in UAE',
        ar: 'شكاوى من عدم تعاون السفارة واحتكار السماسرة لخدمات تجديد الجوازات في الإمارات',
      },
      summary: {
        bn: 'অ্যাপয়েন্টমেন্ট স্লট সংকটের সুযোগ নিয়ে কনস্যুলেট গেটের বাইরে টাইপিং সেন্টারের মাধ্যমে অতিরিক্ত অর্থ আদায়ের অভিযোগ।',
        en: 'Workers report losing daily wages waiting days for passport renewal while outside typing desks charge inflated fees for fast-track entry.',
        ar: 'يشكو العمال من فقدان أجورهم في انتظار تجديد الجوازات بينما تفرض مكاتب الطباعة الخارجية رسوماً مضاعفة للدخول السريع.',
      },
      body: {
        bn: 'ভুক্তভোগী প্রবাসীরা জানান, জরুরি ওয়েজ আর্নার্স ও পাসপোর্ট সেবায় ফোন কল বা ইমেইলে সাড়া পাওয়া যায় না। বাধ্য হয়ে দালালদের শরণাপন্ন হলে একই দিনে কাজ সম্পন্ন হওয়ার নজির রয়েছে।',
        en: 'Stranded workers report unanswered consular helplines and abrupt dismissal at reception windows, forcing low-income laborers to pay external intermediaries to get basic passport renewal stamps.',
        ar: 'أفاد العمال بعدم الرد على خطوط المساعدة القنصلية ومعاملتهم بجفاء، مما يجبرهم على الدفع لوسطاء خارجيين لإنجاز تجديد الجواز.',
      },
      accusedEntity: 'Consular Queue Gatekeepers & Unofficial Typing Brokers',
      locationDetail: 'Dubai & Abu Dhabi, United Arab Emirates',
      financialLoss: '350–900 AED extra broker fee',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(11),
      publishedAt: iso(10),
      moderatedBy: 'Editorial Board',
    },
    {
      id: 'rep-seed-007',
      caseNumber: 'PD-2026-0108',
      continent: 'asia',
      countryCode: 'BD',
      category: 'probashi_bank',
      title: {
        bn: 'প্রবাসী কল্যাণ ব্যাংকের অভিবাসন ঋণ অনুমোদনে ১০% ঘুষ ও দালাল কমিশনের অভিযোগ',
        en: '10% Kickback Demand Exposed in Probashi Kallyan Bank Migration Loan Processing',
        ar: 'كشف طلب رشوة بنسبة ١٠٪ للموافقة على قروض الهجرة في بنك رفاه المغتربين',
      },
      summary: {
        bn: 'বিনা জামানতে সরকারি অভিবাসন ঋণ পাওয়ার কথা থাকলেও একাধিক শাখায় দালাল ছাড়া ঋণ ছাড় না করার প্রমাণ।',
        en: 'Despite government rules for low-interest collateral-free migration loans, applicants report systematic demands for 10% under-the-table cuts.',
        ar: 'رغم القواعد الحكومية لقروض الهجرة الميسرة، يبلغ المتقدمون عن مطالبتهم بعمولة ١٠٪ تحت الطاولة.',
      },
      body: {
        bn: 'বিদেশে যাওয়ার শেষ মুহূর্তে বিমানের টিকিট ও ভিসার মেয়াদ শেষ হওয়ার চাপকে পুঁজি করে শাখা পর্যায়ের কতিপয় কর্মকর্তা ও স্থানীয় দালালরা ঋণের অর্থ আটকে রাখেন বলে ভুক্তভোগীরা অভিযোগ করেছেন।',
        en: 'Applicants facing imminent flight deadlines and expiring visas were coerced into signing off broker commission cuts before loan checks were released.',
        ar: 'تم ابتزاز المتقدمين المهددين بانتهاء صلاحية تأشيراتهم لدفع عمولات للوسطاء قبل صرف شيكات القروض.',
      },
      accusedEntity: 'Regional Loan Processing Brokers',
      locationDetail: 'Sylhet & Cumilla Branches, Bangladesh',
      financialLoss: '30,000–45,000 BDT per 3 Lakh Loan',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(14),
      publishedAt: iso(13),
      moderatedBy: 'Editorial Board',
    },
    {
      id: 'rep-seed-008',
      caseNumber: 'PD-2026-0102',
      continent: 'asia',
      countryCode: 'BD',
      category: 'passport_dalal',
      title: {
        bn: 'আঞ্চলিক পাসপোর্ট অফিসে পুলিশ ভেরিফিকেশন ও ই-পাসপোর্ট দালালি সিন্ডিকেটের রেট কার্ড প্রকাশ',
        en: 'Regional Passport Office Dalal Rate Card & Police Verification Bribery Ring Exposed',
        ar: 'كشف تسعيرة سماسرة الجوازات ورشاوى التحري الأمني في مكاتب الجوازات الإقليمية',
      },
      summary: {
        bn: 'আবেদনপত্রে ইচ্ছাকৃত বানান বা ডকুমেন্ট ত্রুটি দেখিয়ে দালাল চ্যানেলের মাধ্যমে ৩,৫০০ থেকে ৭,০০০ টাকা আদায়ের নথি।',
        en: 'Submitted documents reveal deliberate file rejections for minor spacing issues unless routed through pre-approved broker stalls outside the gate.',
        ar: 'تظهر المستندات رفضاً متعمداً للملفات بحجة أخطاء طفيفة ما لم تمر عبر أكشاك السماسرة أمام البوابة.',
      },
      body: {
        bn: 'সাধারণ নাগরিক ও বিদেশগামী কর্মীরা সরাসরি অনলাইনে আবেদন করে ফাইল জমা দিলে দীর্ঘসূত্রতা সৃষ্টি করা হয়। অথচ নির্ধারিত দালাল কোড বা চিহ্ন থাকলে একই দিনে বায়োমেট্রিক সম্পন্ন হয়।',
        en: 'Migrant applicants filing directly online face repeated delays and verification holds, while applications marked by external broker stalls pass biometric capture on the same morning.',
        ar: 'يواجه المتقدمون مباشرة تأخيراً متكرراً، بينما تمر الملفات الموسومة من السماسرة إلى البصمة في نفس الصباح.',
      },
      accusedEntity: 'Gate-Side Passport Broker Syndicate',
      locationDetail: 'Dhaka & Chattogram Regional Passport Offices',
      financialLoss: '3,500–7,000 BDT per passport',
      status: 'published',
      verifiedEvidence: true,
      hasIdentityVault: true,
      attachments: [],
      createdAt: iso(16),
      publishedAt: iso(15),
      moderatedBy: 'Editorial Board',
    },
  ];

  const ticker: TickerItem[] = [
    {
      id: 'tick-1',
      priority: 'urgent',
      active: true,
      createdAt: iso(0),
      updatedBy: 'Editorial Desk',
      text: {
        bn: 'সতর্কতা: রিয়াদ ও জেদ্দায় ফ্রি-ভিসা কাফালা পরিবর্তনের নামে অগ্রিম টাকা লেনদেন করবেন না — ২৭ প্রবাসীর অভিযোগ যাচাইকৃত।',
        en: 'ALERT: Do not pay advance fees to unverified brokers for Riyadh/Jeddah Kafala transfers — 27 victim claims verified.',
        ar: 'تنبيه: لا تدفع رسوماً مقدمة لسماسرة غير موثقين لنقل الكفالة في الرياض وجدة — توثيق ٢٧ شكوى.',
      },
    },
    {
      id: 'tick-2',
      priority: 'normal',
      active: true,
      createdAt: iso(1),
      updatedBy: 'Editorial Desk',
      text: {
        bn: 'বেনামে অভিযোগ করুন: পাসপোর্ট, ভিসা, বিএমইটি বা বিমানবন্দরে হয়রানির ছবি ও ভিডিও প্রমাণ পাঠান কোনো লগইন ছাড়াই।',
        en: 'WHISTLEBLOWER PORTAL: Report passport, visa, BMET, or airport extortion anonymously with photo/video proof — no account required.',
        ar: 'بوابة المبلغين: أبلغ عن ابتزاز الجوازات والتأشيرات والمطارات بسرية تامة وبالأدلة دون الحاجة لحساب.',
      },
    },
    {
      id: 'tick-3',
      priority: 'urgent',
      active: true,
      createdAt: iso(2),
      updatedBy: 'Editorial Desk',
      text: {
        bn: 'মালয়েশিয়া ও ইতালি ভিসা প্রতারণা: ভুয়া ওয়ার্ক পারমিট ও নুল্লা ওস্তা যাচাই না করে কোনো এজেন্সিকে পাসপোর্ট দেবেন না।',
        en: 'VISA FRAUD WARNING: Verify Malaysian calling visas and Italian Nulla Osta protocol IDs before handing over your passport.',
        ar: 'تحذير احتيال التأشيرات: تحقق من صحة تصاريح العمل الماليزية والإيطالية قبل تسليم جواز سفرك.',
      },
    },
  ];

  return {
    reports,
    ticker,
    staff: [],
    contacts: [],
  };
}

export function loadDatabase(): PortalDatabase {
  ensureDirs();
  if (!fs.existsSync(STORE_PATH)) {
    const seed = buildSeedDatabase();
    saveDatabase(seed);
    return seed;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PortalDatabase>;
    return {
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
      ticker: Array.isArray(parsed.ticker) ? parsed.ticker : [],
      staff: Array.isArray(parsed.staff) ? parsed.staff : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    const seed = buildSeedDatabase();
    saveDatabase(seed);
    return seed;
  }
}

export function saveDatabase(db: PortalDatabase): void {
  ensureDirs();
  const tmpPath = `${STORE_PATH}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

export function toPublicStaff(staff: AdminStaffRecord): AdminStaffPublic {
  return {
    id: staff.id,
    userId: staff.userId,
    displayName: staff.displayName,
    role: staff.role,
    active: staff.active,
    totpEnabled: staff.totpEnabled,
    createdAt: staff.createdAt,
    lastLoginAt: staff.lastLoginAt,
  };
}

export function hasRolePermission(role: AdminRole, action: 'moderate' | 'ticker' | 'decrypt_pii' | 'manage_staff'): boolean {
  if (role === 'super_admin') return true;
  if (role === 'co_admin') {
    return action === 'moderate' || action === 'ticker' || action === 'decrypt_pii';
  }
  if (role === 'moderator') {
    return action === 'moderate' || action === 'ticker';
  }
  return false;
}
