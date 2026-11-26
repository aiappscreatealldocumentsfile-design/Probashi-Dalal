import type { ContinentId, ContinentInfo, CountryInfo } from '../types/portal';

export const CONTINENTS: ContinentInfo[] = [
  { id: 'asia', name: { bn: 'এশিয়া', en: 'Asia', ar: 'آسيا' } },
  { id: 'europe', name: { bn: 'ইউরোপ', en: 'Europe', ar: 'أوروبا' } },
  { id: 'north_america', name: { bn: 'উত্তর আমেরিকা', en: 'North America', ar: 'أمريكا الشمالية' } },
  { id: 'south_america', name: { bn: 'দক্ষিণ আমেরিকা', en: 'South America', ar: 'أمريكا الجنوبية' } },
  { id: 'africa', name: { bn: 'আফ্রিকা', en: 'Africa', ar: 'أفريقيا' } },
  { id: 'oceania', name: { bn: 'অস্ট্রেলিয়া / ওশেনিয়া', en: 'Australia / Oceania', ar: 'أستراليا / أوقيانوسيا' } },
  { id: 'antarctica', name: { bn: 'অ্যান্টার্কটিকা', en: 'Antarctica', ar: 'أنتاركتيكا' } },
];

type CountryTuple = [string, ContinentId, string, string, string, string[]?];

const COUNTRY_TUPLES: CountryTuple[] = [
  // ASIA (49)
  ['AF', 'asia', 'Afghanistan', 'আফগানিস্তান', 'أفغانستان'],
  ['AM', 'asia', 'Armenia', 'আর্মেনিয়া', 'أرمينيا'],
  ['AZ', 'asia', 'Azerbaijan', 'আজারবাইজান', 'أذربيجان'],
  ['BH', 'asia', 'Bahrain', 'বাহরাইন', 'البحرين'],
  ['BD', 'asia', 'Bangladesh', 'বাংলাদেশ', 'بنغلاديش', ['dhaka', 'ঢাকা', 'chattogram', 'চট্টগ্রাম', 'sylhet', 'সিলেট']],
  ['BT', 'asia', 'Bhutan', 'ভুটান', 'بوتان'],
  ['BN', 'asia', 'Brunei', 'ব্রুনাই', 'بروناي'],
  ['KH', 'asia', 'Cambodia', 'কম্বোডিয়া', 'كمبوديا'],
  ['CN', 'asia', 'China', 'চীন', 'الصين'],
  ['CY', 'asia', 'Cyprus', 'সাইপ্রাস', 'قبرص'],
  ['GE', 'asia', 'Georgia', 'জর্জিয়া', 'جورجيا'],
  ['IN', 'asia', 'India', 'ভারত', 'الهند'],
  ['ID', 'asia', 'Indonesia', 'ইন্দোনেশিয়া', 'إندونيسيا'],
  ['IR', 'asia', 'Iran', 'ইরান', 'إيران'],
  ['IQ', 'asia', 'Iraq', 'ইরাক', 'العراق'],
  ['IL', 'asia', 'Israel', 'ইসরায়েল', 'إسرائيل'],
  ['JP', 'asia', 'Japan', 'জাপান', 'اليابان'],
  ['JO', 'asia', 'Jordan', 'জর্ডান', 'الأردن'],
  ['KZ', 'asia', 'Kazakhstan', 'কাজাখস্তান', 'كازاخستان'],
  ['KW', 'asia', 'Kuwait', 'কুয়েত', 'الكويت'],
  ['KG', 'asia', 'Kyrgyzstan', 'কিরগিজস্তান', 'قيرغيزستان'],
  ['LA', 'asia', 'Laos', 'লাওস', 'لاوس'],
  ['LB', 'asia', 'Lebanon', 'লেবানন', 'لبنان'],
  ['MY', 'asia', 'Malaysia', 'মালয়েশিয়া', 'ماليزيا', ['kuala lumpur', 'কুয়ালালামপুর']],
  ['MV', 'asia', 'Maldives', 'মালদ্বীপ', 'المالديف'],
  ['MN', 'asia', 'Mongolia', 'মঙ্গোলিয়া', 'منغوليا'],
  ['MM', 'asia', 'Myanmar', 'মিয়ানমার', 'ميانمار'],
  ['NP', 'asia', 'Nepal', 'নেপাল', 'نيبال'],
  ['KP', 'asia', 'North Korea', 'উত্তর কোরিয়া', 'كوريا الشمالية'],
  ['OM', 'asia', 'Oman', 'ওমান', 'عمان', ['muscat', 'মাস্কাট']],
  ['PK', 'asia', 'Pakistan', 'পাকিস্তান', 'باكستان'],
  ['PS', 'asia', 'Palestine', 'ফিলিস্তিন', 'فلسطين'],
  ['PH', 'asia', 'Philippines', 'ফিলিপাইন', 'الفلبين'],
  ['QA', 'asia', 'Qatar', 'কাতার', 'قطر', ['doha', 'দোহা']],
  ['SA', 'asia', 'Saudi Arabia', 'সৌদি আরব', 'المملكة العربية السعودية', ['ksa', 'riyadh', 'jeddah', 'রিয়াদ', 'জেদ্দা', 'সৌদি']],
  ['SG', 'asia', 'Singapore', 'সিঙ্গাপুর', 'سنغافورة'],
  ['KR', 'asia', 'South Korea', 'দক্ষিণ কোরিয়া', 'كوريا الجنوبية', ['korea', 'কোরিয়া', 'seoul']],
  ['LK', 'asia', 'Sri Lanka', 'শ্রীলঙ্কা', 'سريلانكا'],
  ['SY', 'asia', 'Syria', 'সিরিয়া', 'سوريا'],
  ['TW', 'asia', 'Taiwan', 'তাইওয়ান', 'تايوان'],
  ['TJ', 'asia', 'Tajikistan', 'তাজিকিস্তান', 'طاجيكستان'],
  ['TH', 'asia', 'Thailand', 'থাইল্যান্ড', 'تايلاند'],
  ['TL', 'asia', 'Timor-Leste', 'পূর্ব তিমুর', 'تيمور الشرقية'],
  ['TR', 'asia', 'Turkey', 'তুরস্ক', 'تركيا'],
  ['TM', 'asia', 'Turkmenistan', 'তুর্কমেনিস্তান', 'تركمانستان'],
  ['AE', 'asia', 'United Arab Emirates', 'সংযুক্ত আরব আমিরাত', 'الإمارات العربية المتحدة', ['uae', 'dubai', 'abu dhabi', 'দুবাই', 'আবুধাবি', 'আমিরাত']],
  ['UZ', 'asia', 'Uzbekistan', 'উজবেকিস্তান', 'أوزبكستان'],
  ['VN', 'asia', 'Vietnam', 'ভিয়েতনাম', 'فيتنام'],
  ['YE', 'asia', 'Yemen', 'ইয়েমেন', 'اليمن'],

  // EUROPE (45)
  ['AL', 'europe', 'Albania', 'আলবেনিয়া', 'ألبانيا'],
  ['AD', 'europe', 'Andorra', 'অ্যান্ডোরা', 'أندورا'],
  ['AT', 'europe', 'Austria', 'অস্ট্রিয়া', 'النمسا'],
  ['BY', 'europe', 'Belarus', 'বেলারুশ', 'بيلاروسيا'],
  ['BE', 'europe', 'Belgium', 'বেলজিয়াম', 'بلجيكا'],
  ['BA', 'europe', 'Bosnia and Herzegovina', 'বসনিয়া ও হার্জেগোভিনা', 'البوسنة والهرسك'],
  ['BG', 'europe', 'Bulgaria', 'বুলগেরিয়া', 'بلغاريا'],
  ['HR', 'europe', 'Croatia', 'ক্রোয়েশিয়া', 'كرواتيا'],
  ['CZ', 'europe', 'Czechia', 'চেকিয়া', 'التشيك', ['czech republic']],
  ['DK', 'europe', 'Denmark', 'ডেনমার্ক', 'الدنمارك'],
  ['EE', 'europe', 'Estonia', 'এস্তোনিয়া', 'إستونيا'],
  ['FI', 'europe', 'Finland', 'ফিনল্যান্ড', 'فنلندا'],
  ['FR', 'europe', 'France', 'ফ্রান্স', 'فرنسا', ['paris', 'প্যারিস']],
  ['DE', 'europe', 'Germany', 'জার্মানি', 'ألمانيا'],
  ['GR', 'europe', 'Greece', 'গ্রিস', 'اليونان', ['athens', 'এথেন্স']],
  ['HU', 'europe', 'Hungary', 'হাঙ্গেরি', 'المجر'],
  ['IS', 'europe', 'Iceland', 'আইসল্যান্ড', 'آيسلندا'],
  ['IE', 'europe', 'Ireland', 'আয়ারল্যান্ড', 'أيرلندا'],
  ['IT', 'europe', 'Italy', 'ইতালি', 'إيطاليا', ['rome', 'milan', 'রোম', 'মিলান']],
  ['XK', 'europe', 'Kosovo', 'কসোভো', 'كوسوفو'],
  ['LV', 'europe', 'Latvia', 'লাটভিয়া', 'لاتفيا'],
  ['LI', 'europe', 'Liechtenstein', 'লিশটেনস্টাইন', 'ليختنشتاين'],
  ['LT', 'europe', 'Lithuania', 'লিথুয়ানিয়া', 'ليتوانيا'],
  ['LU', 'europe', 'Luxembourg', 'লুক্সেমবার্গ', 'لوكسمبورغ'],
  ['MT', 'europe', 'Malta', 'মাল্টা', 'مالطا'],
  ['MD', 'europe', 'Moldova', 'মলদোভা', 'مولدوفا'],
  ['MC', 'europe', 'Monaco', 'মোনাকো', 'موناكو'],
  ['ME', 'europe', 'Montenegro', 'মন্টিনিগ্রো', 'الجبل الأسود'],
  ['NL', 'europe', 'Netherlands', 'নেদারল্যান্ডস', 'هولندا'],
  ['MK', 'europe', 'North Macedonia', 'উত্তর মেসিডোনিয়া', 'مقدونيا الشمالية'],
  ['NO', 'europe', 'Norway', 'নরওয়ে', 'النرويج'],
  ['PL', 'europe', 'Poland', 'পোল্যান্ড', 'بولندا'],
  ['PT', 'europe', 'Portugal', 'পর্তুগাল', 'البرتغال', ['lisbon', 'লিসবন']],
  ['RO', 'europe', 'Romania', 'রোমানিয়া', 'رومانيا'],
  ['RU', 'europe', 'Russia', 'রাশিয়া', 'روسيا'],
  ['SM', 'europe', 'San Marino', 'সান মারিনো', 'سان مارينو'],
  ['RS', 'europe', 'Serbia', 'সার্বিয়া', 'صربيا'],
  ['SK', 'europe', 'Slovakia', 'স্লোভাকিয়া', 'سلوفاكيا'],
  ['SI', 'europe', 'Slovenia', 'স্লোভেনিয়া', 'سلوفينيا'],
  ['ES', 'europe', 'Spain', 'স্পেন', 'إسبانيا', ['madrid', 'barcelona']],
  ['SE', 'europe', 'Sweden', 'সুইডেন', 'السويد'],
  ['CH', 'europe', 'Switzerland', 'সুইজারল্যান্ড', 'سويسرا'],
  ['UA', 'europe', 'Ukraine', 'ইউক্রেন', 'أوكرانيا'],
  ['GB', 'europe', 'United Kingdom', 'যুক্তরাজ্য', 'المملكة المتحدة', ['uk', 'london', 'britain', 'লন্ডন', 'ব্রিটেন']],
  ['VA', 'europe', 'Vatican City', 'ভ্যাটিকান সিটি', 'الفاتيكان'],

  // NORTH AMERICA (23)
  ['AG', 'north_america', 'Antigua and Barbuda', 'অ্যান্টিগুয়া ও বারবুডা', 'أنتيغوا وباربودا'],
  ['BS', 'north_america', 'Bahamas', 'বাহামা', 'جزر البهاما'],
  ['BB', 'north_america', 'Barbados', 'বার্বাডোস', 'باربادوس'],
  ['BZ', 'north_america', 'Belize', 'বেলিজ', 'بليز'],
  ['CA', 'north_america', 'Canada', 'কানাডা', 'كندا', ['toronto', 'টরন্টো']],
  ['CR', 'north_america', 'Costa Rica', 'কোস্টা রিকা', 'كوستاريكا'],
  ['CU', 'north_america', 'Cuba', 'কিউবা', 'كوبا'],
  ['DM', 'north_america', 'Dominica', 'ডোমিনিকা', 'دومينيكا'],
  ['DO', 'north_america', 'Dominican Republic', 'ডোমিনিকান প্রজাতন্ত্র', 'جمهورية الدومينيكان'],
  ['SV', 'north_america', 'El Salvador', 'এল সালভাদর', 'السلفادور'],
  ['GD', 'north_america', 'Grenada', 'গ্রেনাডা', 'غرينادا'],
  ['GT', 'north_america', 'Guatemala', 'গুয়াতেমালা', 'غواتيمالا'],
  ['HT', 'north_america', 'Haiti', 'হাইতি', 'هايتي'],
  ['HN', 'north_america', 'Honduras', 'হন্ডুরাস', 'هندوراس'],
  ['JM', 'north_america', 'Jamaica', 'জ্যামাইকা', 'جامايكا'],
  ['MX', 'north_america', 'Mexico', 'মেক্সিকো', 'المكسيك'],
  ['NI', 'north_america', 'Nicaragua', 'নিকারাগুয়া', 'نيكاراغوا'],
  ['PA', 'north_america', 'Panama', 'পানামা', 'بنما'],
  ['KN', 'north_america', 'Saint Kitts and Nevis', 'সেন্ট কিটস ও নেভিস', 'سانت كيتس ونيفيس'],
  ['LC', 'north_america', 'Saint Lucia', 'সেন্ট লুসিয়া', 'سانت لوسيا'],
  ['VC', 'north_america', 'Saint Vincent and the Grenadines', 'সেন্ট ভিনসেন্ট ও গ্রেনাডাইনস', 'سانت فنسنت والغرينادين'],
  ['TT', 'north_america', 'Trinidad and Tobago', 'ত্রিনিদাদ ও টোবাগো', 'ترينيداد وتوباغو'],
  ['US', 'north_america', 'United States', 'যুক্তরাষ্ট্র', 'الولايات المتحدة', ['usa', 'america', 'new york', 'আমেরিকা', 'নিউইয়র্ক']],

  // SOUTH AMERICA (12)
  ['AR', 'south_america', 'Argentina', 'আর্জেন্টিনা', 'الأرجنتين'],
  ['BO', 'south_america', 'Bolivia', 'বলিভিয়া', 'بوليفيا'],
  ['BR', 'south_america', 'Brazil', 'ব্রাজিল', 'البرازيل'],
  ['CL', 'south_america', 'Chile', 'চিলি', 'تشيلي'],
  ['CO', 'south_america', 'Colombia', 'কলম্বিয়া', 'كولومبيا'],
  ['EC', 'south_america', 'Ecuador', 'ইকুয়েডর', 'الإكوادور'],
  ['GY', 'south_america', 'Guyana', 'গায়ানা', 'غيانا'],
  ['PY', 'south_america', 'Paraguay', 'প্যারাগুয়ে', 'باراغواي'],
  ['PE', 'south_america', 'Peru', 'পেরু', 'بيرو'],
  ['SR', 'south_america', 'Suriname', 'সুরিনাম', 'سورينام'],
  ['UY', 'south_america', 'Uruguay', 'উরুগুয়ে', 'أوروغواي'],
  ['VE', 'south_america', 'Venezuela', 'ভেনেজুয়েলা', 'فنزويلا'],

  // AFRICA (54)
  ['DZ', 'africa', 'Algeria', 'আলজেরিয়া', 'الجزائر'],
  ['AO', 'africa', 'Angola', 'অ্যাঙ্গোলা', 'أنغولا'],
  ['BJ', 'africa', 'Benin', 'বেনিন', 'بنين'],
  ['BW', 'africa', 'Botswana', 'বতসোয়ানা', 'بوتسوانا'],
  ['BF', 'africa', 'Burkina Faso', 'বুর্কিনা ফাসো', 'بوركينا فاسو'],
  ['BI', 'africa', 'Burundi', 'বুরুন্ডি', 'بوروندي'],
  ['CV', 'africa', 'Cabo Verde', 'কাবো ভার্দে', 'الرأس الأخضر'],
  ['CM', 'africa', 'Cameroon', 'ক্যামেরুন', 'الكاميرون'],
  ['CF', 'africa', 'Central African Republic', 'মধ্য আফ্রিকান প্রজাতন্ত্র', 'جمهورية أفريقيا الوسطى'],
  ['TD', 'africa', 'Chad', 'চাদ', 'تشاد'],
  ['KM', 'africa', 'Comoros', 'কোমোরোস', 'جزر القمر'],
  ['CG', 'africa', 'Congo', 'কঙ্গো', 'الكونغو'],
  ['CD', 'africa', 'DR Congo', 'গণতান্ত্রিক কঙ্গো প্রজাতন্ত্র', 'جمهورية الكونغو الديمقراطية'],
  ['CI', 'africa', "Côte d'Ivoire", 'আইভরি কোস্ট', 'ساحل العاج'],
  ['DJ', 'africa', 'Djibouti', 'জিবুতি', 'جيبوتي'],
  ['EG', 'africa', 'Egypt', 'মিশর', 'مصر', ['cairo']],
  ['GQ', 'africa', 'Equatorial Guinea', 'নিরক্ষীয় গিনি', 'غينيا الاستوائية'],
  ['ER', 'africa', 'Eritrea', 'ইরিত্রিয়া', 'إريتريا'],
  ['SZ', 'africa', 'Eswatini', 'এসওয়াতিনি', 'إسواتيني'],
  ['ET', 'africa', 'Ethiopia', 'ইথিওপিয়া', 'إثيوبيا'],
  ['GA', 'africa', 'Gabon', 'গ্যাবন', 'الغابون'],
  ['GM', 'africa', 'Gambia', 'গাম্বিয়া', 'غامبيا'],
  ['GH', 'africa', 'Ghana', 'ঘানা', 'غانا'],
  ['GN', 'africa', 'Guinea', 'গিনি', 'غينيا'],
  ['GW', 'africa', 'Guinea-Bissau', 'গিনি-বিসাউ', 'غينيا بيساو'],
  ['KE', 'africa', 'Kenya', 'কেনিয়া', 'كينيا'],
  ['LS', 'africa', 'Lesotho', 'লেসোথো', 'ليسوتو'],
  ['LR', 'africa', 'Liberia', 'লাইবেরিয়া', 'ليبيريا'],
  ['LY', 'africa', 'Libya', 'লিবিয়া', 'ليبيا', ['tripoli']],
  ['MG', 'africa', 'Madagascar', 'মাদাগাস্কার', 'مدغشقر'],
  ['MW', 'africa', 'Malawi', 'মালাউই', 'مالاوي'],
  ['ML', 'africa', 'Mali', 'মালি', 'مالي'],
  ['MR', 'africa', 'Mauritania', 'মৌরিতানিয়া', 'موريتانيا'],
  ['MU', 'africa', 'Mauritius', 'মরিশাস', 'موريشيوس'],
  ['MA', 'africa', 'Morocco', 'মরক্কো', 'المغرب'],
  ['MZ', 'africa', 'Mozambique', 'মোজাম্বিক', 'موزمبيق'],
  ['NA', 'africa', 'Namibia', 'নামিবিয়া', 'ناميبيا'],
  ['NE', 'africa', 'Niger', 'নাইজার', 'النيجر'],
  ['NG', 'africa', 'Nigeria', 'নাইজেরিয়া', 'نيجيريا'],
  ['RW', 'africa', 'Rwanda', 'রুয়ান্ডা', 'رواندا'],
  ['ST', 'africa', 'São Tomé and Príncipe', 'সাও তোমে ও প্রিন্সিপে', 'ساو تومي وبرينسيبي'],
  ['SN', 'africa', 'Senegal', 'সেনেগাল', 'السنغال'],
  ['SC', 'africa', 'Seychelles', 'সেশেলস', 'سيشل'],
  ['SL', 'africa', 'Sierra Leone', 'সিয়েরা লিওন', 'سيراليون'],
  ['SO', 'africa', 'Somalia', 'সোমালিয়া', 'الصومال'],
  ['ZA', 'africa', 'South Africa', 'দক্ষিণ আফ্রিকা', 'جنوب أفريقيا', ['johannesburg', 'cape town']],
  ['SS', 'africa', 'South Sudan', 'দক্ষিণ সুদান', 'جنوب السودان'],
  ['SD', 'africa', 'Sudan', 'সুদান', 'السودان'],
  ['TZ', 'africa', 'Tanzania', 'তানজানিয়া', 'تنزانيا'],
  ['TG', 'africa', 'Togo', 'টোগো', 'توغو'],
  ['TN', 'africa', 'Tunisia', 'তিউনিসিয়া', 'تونس'],
  ['UG', 'africa', 'Uganda', 'উগান্ডা', 'أوغندا'],
  ['ZM', 'africa', 'Zambia', 'জাম্বিয়া', 'زامبيا'],
  ['ZW', 'africa', 'Zimbabwe', 'জিম্বাবুয়ে', 'زيمبابوي'],

  // AUSTRALIA / OCEANIA (14)
  ['AU', 'oceania', 'Australia', 'অস্ট্রেলিয়া', 'أستراليا', ['sydney', 'melbourne', 'সিডনি', 'মেলবোর্ন']],
  ['FJ', 'oceania', 'Fiji', 'ফিজি', 'فيجي'],
  ['KI', 'oceania', 'Kiribati', 'কিরিবাতি', 'كيريباتي'],
  ['MH', 'oceania', 'Marshall Islands', 'মার্শাল দ্বীপপুঞ্জ', 'جزر مارشال'],
  ['FM', 'oceania', 'Micronesia', 'মাইক্রোনেশিয়া', 'ميكرونيزيا'],
  ['NR', 'oceania', 'Nauru', 'নাউরু', 'ناورو'],
  ['NZ', 'oceania', 'New Zealand', 'নিউজিল্যান্ড', 'نيوزيلندا'],
  ['PW', 'oceania', 'Palau', 'পালাউ', 'بالاو'],
  ['PG', 'oceania', 'Papua New Guinea', 'পাপুয়া নিউ গিনি', 'بابوا غينيا الجديدة'],
  ['WS', 'oceania', 'Samoa', 'সামোয়া', 'ساموا'],
  ['SB', 'oceania', 'Solomon Islands', 'সলোমন দ্বীপপুঞ্জ', 'جزر سليمان'],
  ['TO', 'oceania', 'Tonga', 'টোঙ্গা', 'تونغا'],
  ['TV', 'oceania', 'Tuvalu', 'টুভালু', 'توفالو'],
  ['VU', 'oceania', 'Vanuatu', 'ভানুয়াতু', 'فانواتو'],

  // ANTARCTICA (1)
  ['AQ', 'antarctica', 'Antarctica Research Stations', 'অ্যান্টার্কটিকা গবেষণা কেন্দ্র', 'محطات أبحاث أنتاركتيكا', ['antarctica', 'অ্যান্টার্কটিকা']],
];

export const COUNTRIES: CountryInfo[] = COUNTRY_TUPLES.map(
  ([code, continent, en, bn, ar, aliases]) => ({
    code,
    continent,
    name: { en, bn, ar },
    aliases,
  })
);

export function getCountryByCode(code: string): CountryInfo | undefined {
  return COUNTRIES.find((c) => c.code.toUpperCase() === code.toUpperCase());
}

export function getCountriesByContinent(continent: ContinentId): CountryInfo[] {
  return COUNTRIES.filter((c) => c.continent === continent);
}

export function getContinentInfo(continent: ContinentId): ContinentInfo {
  return CONTINENTS.find((c) => c.id === continent) ?? CONTINENTS[0];
}

/**
 * Automatically detects a country referenced inside unstructured Bengali, English, or Arabic complaint text.
 */
export function detectCountryFromText(text: string): CountryInfo | null {
  if (!text || !text.trim()) return null;
  const lower = text.toLowerCase();

  // Prioritize longer / specific matches first so "South Africa" matches before "Africa", "United Arab Emirates" before short aliases
  const sorted = [...COUNTRIES].sort((a, b) => b.name.en.length - a.name.en.length);

  for (const country of sorted) {
    const candidates = [
      country.name.en,
      country.name.bn,
      country.name.ar,
      ...(country.aliases ?? []),
    ];
    for (const candidate of candidates) {
      if (!candidate || candidate.length < 2) continue;
      const needle = candidate.toLowerCase();
      if (/^[a-z\s-]+$/i.test(needle)) {
        const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`\\b${escaped}\\b`, 'i');
        if (regex.test(lower)) {
          return country;
        }
      } else if (lower.includes(needle)) {
        return country;
      }
    }
  }
  return null;
}
