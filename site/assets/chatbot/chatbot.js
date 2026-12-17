/* Abadis Sales & Academy chatbot.
   Embed: <script src="/assets/chatbot/chatbot.js" defer data-kb="/assets/data/abadis-knowledge-base.json"></script>
   Tier 1 answers from same-origin files only (JSON, then kb-fallback.js). No CDN and no foreign API
   unless a person explicitly selects Tier 3 and international access is not cut off. */
(function () {
  'use strict';

  var script = document.currentScript;
  if (!script) {
    var nodes = document.querySelectorAll('script[src*="chatbot.js"]');
    script = nodes[nodes.length - 1] || null;
  }
  var kbUrl = (script && script.getAttribute('data-kb')) || '/assets/data/abadis-knowledge-base.json';
  var demo = !!(script && script.getAttribute('data-demo') === 'true');

  var I18N = {
    fa: {
      launcher: 'گفتگو با آبادیس',
      title: 'پشتیبانی و مشاور آبادیس',
      subSales: 'پاسخگوی فروش و راهکارهای بالینی',
      subAcademy: 'پرسش‌وپاسخ و آموزش آکادمی آبادیس',
      tabSales: 'مشاور فروش',
      tabAcademy: 'آکادمی',
      placeholder: 'سؤال یا نیاز بخش درمانی را بنویسید…',
      send: 'ارسال',
      close: 'بستن',
      welcomeSales: 'سلام! به آبادیس خوش آمدید. من دستیار هوشمند آبادیس هستم. می‌توانم درباره محصولات، مشخصات فنی، راهنمای خرید و شرایط همکاری به شما کمک کنم. چه سؤالی دارید؟ خوشحال می‌شوم راهنمای شما باشم.',
      welcomeAcademy: 'سلام و وقت بخیر! به آکادمی آبادیس خوش آمدید. هر سؤالی درباره کنترل عفونت با ساکشن مدار بسته، عملکرد فیلتر هیدروفوبیک و پودر جاذب، یا مقالات علمی دارید بپرسید، یا «مصاحبه بالینی آکادمی» را شروع کنید.',
      bySolution: 'بر اساس راهکار',
      byProduct: 'بر اساس محصول',
      pickSolution: 'کدام راهکار؟',
      pickProduct: 'کدام گروه محصول؟',
      pickVolume: 'کدام حجم کیسه؟',
      pickSurgeries: 'چند عمل جراحی در سال؟ سقف ۱۵٬۰۰۰.',
      surgeries: 'محاسبه صرفه‌جویی',
      quote: 'درخواست پیش‌فاکتور',
      catalogue: 'کاتالوگ',
      phone: 'تماس با فروش',
      whatsapp: 'واتس‌اپ',
      source: 'منبع',
      empty: 'در حال حاضر پاسخ دقیقی برای این عبارت در دانش‌نامه ثبت نشده است؛ اما می‌توانید یکی از موضوعات پرتکرار زیر را انتخاب کنید یا مستقیماً با کارشناسان فروش آبادیس (۰۲۱-۹۲۰۰۱۰۱۷) در ارتباط باشید:',
      tierSummary: 'لایه‌های پاسخ — پیش‌فرض موتور داخلی، بدون اینترنت بین‌الملل',
      tier1: 'لایه ۱ — موتور بومی داخل هسته سایت (همیشه)',
      tier2: 'لایه ۲ — مدل داخلی / خودمیزبان، مثلاً /api/chat',
      tier3: 'لایه ۳ — API بین‌المللی، مهلت ۲٫۵ ثانیه، بازگشت خودکار',
      domesticPh: 'نشانی مدل داخلی، مثلاً /api/chat',
      intlPh: 'نشانی API بین‌المللی، فقط اگر این لایه روشن باشد',
      llmKey: 'کلید لایه ۲ یا ۳، فقط در همین نشست',
      coreTag: 'موتور داخلی هسته سایت',
      cutoffNote: 'شبیه‌سازی قطع اینترنت بین‌الملل: درخواست خارجی ارسال نشد. پاسخ بالا از موتور داخلی است.',
      intlFallback: 'اینترنت بین‌الملل در دسترس نبود. پاسخ بالا از موتور داخلی هسته سایت است.',
      tierFail: 'لایه بالاتر پاسخ نداد. پاسخ بالا از موتور داخلی هسته سایت است.',
      tier1short: 'لایه فعال: موتور بومی داخل هسته سایت',
      tier2short: 'لایه فعال: مدل داخلی، با بازگشت به موتور هسته',
      tier3short: 'لایه فعال: API بین‌المللی، با بازگشت به موتور هسته',
      cutoffShort: 'قطع بین‌الملل شبیه‌سازی شده',
      embeddedSrc: 'دانش‌نامه از نسخه جاسازی‌شده',
      estimate: function (r) {
        return 'با ' + fmt(r.n, 'fa') + ' عمل در سال: حدود ' + fmt(r.water, 'fa') + ' لیتر آب، ' + fmt(r.cost, 'fa') + ' تومان هزینه شست‌وشو و ضدعفونی، و ' + fmt(r.hours, 'fa') + ' ساعت از زمان کادر درمان. CO₂ و کیلوگرم پلاستیک در این فرمول نیست.';
      }
    },
    en: {
      launcher: 'Talk to Abadis',
      title: 'Abadis',
      subSales: 'Sales and product configurator',
      subAcademy: 'Academy questions',
      tabSales: 'Sales',
      tabAcademy: 'Academy',
      placeholder: 'Ask about a department, a volume, or a certificate…',
      send: 'Send',
      close: 'Close',
      welcomeSales: 'Hello! Welcome to Abadis. I am the Abadis smart assistant. I can help you with products, technical specifications, buying guidance and partnership terms. What would you like to ask? I will be glad to guide you.',
      welcomeAcademy: 'Hello and welcome to Abadis Academy! Ask about closed-system infection control vs. traditional glass bottles, shutoff filters, gelling powder, or start the interactive Clinical Interview.',
      bySolution: 'By solution',
      byProduct: 'By product',
      pickSolution: 'Which solution?',
      pickProduct: 'Which product group?',
      pickVolume: 'Which liner volume?',
      pickSurgeries: 'How many surgeries a year? Cap 15,000.',
      surgeries: 'Estimate savings',
      quote: 'Request a quote',
      catalogue: 'Catalogue',
      phone: 'Call sales',
      whatsapp: 'WhatsApp',
      source: 'Source',
      empty: 'I did not find an exact match for that phrase in the knowledge base, but you can pick one of the core Abadis topics below or reach our team directly:',
      tierSummary: 'Answer tiers — default is the on-site engine, with no international network',
      tier1: 'Tier 1 — on-site core engine (always available)',
      tier2: 'Tier 2 — domestic / self-hosted model, for example /api/chat',
      tier3: 'Tier 3 — international API, 2.5s timeout, automatic fallback',
      domesticPh: 'Domestic model URL, for example /api/chat',
      intlPh: 'International API URL, only if this tier is selected',
      llmKey: 'Tier 2 or 3 key, this session only',
      coreTag: 'On-site core engine',
      cutoffNote: 'International cut-off simulated: the foreign request was not sent. The answer above is from the on-site engine.',
      intlFallback: 'International access did not answer. The reply above is from the on-site core engine.',
      tierFail: 'The higher tier did not answer. The reply above is from the on-site core engine.',
      tier1short: 'Active tier: on-site core engine',
      tier2short: 'Active tier: domestic model, falling back to the core engine',
      tier3short: 'Active tier: international API, falling back to the core engine',
      cutoffShort: 'international cut-off simulated',
      embeddedSrc: 'knowledge base loaded from the embedded copy',
      estimate: function (r) {
        return 'At ' + fmt(r.n, 'en') + ' surgeries a year: about ' + fmt(r.water, 'en') + ' litres of water, ' + fmt(r.cost, 'en') + ' toman in wash and disinfectant, and ' + fmt(r.hours, 'en') + ' staff hours. This formula has no CO₂ and no plastic kilograms.';
      }
    },
    ar: {
      launcher: 'تحدث مع آباديس',
      title: 'آباديس',
      subSales: 'مستشار المبيعات واختيار المنتج',
      subAcademy: 'أسئلة الأكاديمية',
      tabSales: 'المبيعات',
      tabAcademy: 'الأكاديمية',
      placeholder: 'اكتب سؤالًا عن القسم أو السعة أو الشهادة…',
      send: 'إرسال',
      close: 'إغلاق',
      welcomeSales: 'مرحبًا! أهلًا بكم في آباديس. أنا المساعد الذكي لآباديس. يمكنني مساعدتكم في المنتجات والمواصفات الفنية ودليل الشراء وشروط التعاون. ما سؤالكم؟ يسعدني أن أكون دليلكم.',
      welcomeAcademy: 'اسأل عن الاستخدام السريري أو النظام المغلق أو الشهادات أو إنقاذ زاغروس أو آباديس. الجواب من قاعدة المعرفة.',
      bySolution: 'حسب الحل',
      byProduct: 'حسب المنتج',
      pickSolution: 'أي حل؟',
      pickProduct: 'أي مجموعة؟',
      pickVolume: 'أي سعة للكيس؟',
      pickSurgeries: 'كم عملية في السنة؟ السقف ١٥٬٠٠٠.',
      surgeries: 'حساب التوفير',
      quote: 'طلب عرض سعر',
      catalogue: 'الكتالوج',
      phone: 'اتصال بالمبيعات',
      whatsapp: 'واتساب',
      source: 'المصدر',
      empty: 'لا نتيجة في قاعدة المعرفة. جرّب أحد الأسئلة الجاهزة.',
      tierSummary: 'طبقات الإجابة — الافتراضي محرك الموقع بلا إنترنت دولي',
      tier1: 'الطبقة ١ — المحرك المحلي داخل نواة الموقع (دائمًا)',
      tier2: 'الطبقة ٢ — نموذج داخلي / مستضاف ذاتيًا، مثل /api/chat',
      tier3: 'الطبقة ٣ — واجهة دولية، مهلة ٢٫٥ ث، رجوع تلقائي',
      domesticPh: 'عنوان النموذج الداخلي، مثل /api/chat',
      intlPh: 'عنوان الواجهة الدولية، فقط إذا اختيرت هذه الطبقة',
      llmKey: 'مفتاح الطبقة ٢ أو ٣ لهذه الجلسة فقط',
      coreTag: 'المحرك المحلي لنواة الموقع',
      cutoffNote: 'محاكاة قطع الإنترنت الدولي: لم يُرسل الطلب الخارجي. الإجابة أعلاه من المحرك المحلي.',
      intlFallback: 'الوصول الدولي لم يجب. الرد أعلاه من المحرك المحلي.',
      tierFail: 'الطبقة الأعلى لم تجب. الرد أعلاه من المحرك المحلي.',
      tier1short: 'الطبقة النشطة: المحرك المحلي',
      tier2short: 'الطبقة النشطة: نموذج داخلي مع الرجوع للمحرك',
      tier3short: 'الطبقة النشطة: واجهة دولية مع الرجوع للمحرك',
      cutoffShort: 'قطع دولي مُحاكى',
      embeddedSrc: 'قاعدة المعرفة من النسخة المضمّنة',
      estimate: function (r) {
        return 'مع ' + fmt(r.n, 'ar') + ' عملية في السنة: نحو ' + fmt(r.water, 'ar') + ' لتر ماء، و' + fmt(r.cost, 'ar') + ' تومان لكلفة الغسل والتعقيم، و' + fmt(r.hours, 'ar') + ' ساعة من وقت الطاقم. بلا CO₂ وبلا كيلوغرامات بلاستيك.';
      }
    }
  };

  var CHIPS = {
    fa: {
      sales: [],
      academy: ['شروع مصاحبه بالینی آکادمی', 'فیلتر قطع‌کننده چه می‌کند؟', 'چرا ساکشن مدار بسته بهتر از شیشه‌ایه؟', 'ISO و IMED', 'نجات زاگرس چیست؟']
    },
    en: {
      sales: [],
      academy: ['Start Academy clinical interview', 'Why are closed-system disposable liners better than traditional glass bottles?', 'What does the shutoff filter do?', 'ISO and IMED']
    },
    ar: {
      sales: [],
      academy: ['ابدأ مقابلة الأكاديمية', 'ماذا يفعل فلتر قطع التدفق؟', 'ISO و IMED', 'ما إنقاذ زاغروس؟']
    }
  };

  var SOLUTIONS = [
    { id: 'fluid', fa: 'مدیریت مایعات و ترشحات بیمارستانی', en: 'Hospital Fluid & Secretion Management', ar: 'إدارة السوائل والإفرازات في المستشفى' },
    { id: 'airway', fa: 'ایمنی و مراقبت از راه هوایی', en: 'Airway Safety & Care', ar: 'سلامة الطريق الهوائي والعناية به' },
    { id: 'infection-waste', fa: 'کنترل آلودگی و مدیریت پسماند', en: 'Contamination Control & Waste Management', ar: 'السيطرة على التلوث وإدارة النفايات' }
  ];
  var PRODUCTS = [
    { id: 'liners', volume: true, fa: 'کیسه ساکشن یکبار مصرف', en: 'Disposable Suction Bag', ar: 'أكياس الشفط ذات الاستخدام الواحد', blurb: { fa: 'مدل‌های ۱، ۲ و ۳ لیتری', en: '1, 2 and 3 litre models', ar: 'موديلات ١ و٢ و٣ لتر' }, page: { fa: '/محصولات/کیسه-ساکشن/', en: '/en/products/suction-bag/', ar: '/arabic/كيس-الشفط/' } },
    { id: 'canisters', fa: 'مخزن ساکشن', en: 'Suction Canister', ar: 'علبة الشفط', blurb: { fa: 'مخازن و سیستم‌های دیواری', en: 'Canisters and wall systems', ar: 'الخزانات والأنظمة الجدارية' }, page: { fa: '/محصولات/مخزن/', en: '/en/products/canisters/', ar: '/arabic/خزانات/' } },
    { id: 'stands', fa: 'پایه و نگهدارنده ها', en: 'Stands & Holders', ar: 'الحوامل والمثبتات', blurb: { fa: 'ترولی، پایه و گیره‌ها', en: 'Trolley, stand and clamps', ar: 'ترولي وقاعدة ومشابك' }, page: { fa: '/محصولات/پایه/', en: '/en/products/base-and-holder/', ar: '/arabic/تثبیت/' } },
    { id: 'connectors', fa: 'اتصالات', en: 'Connectors', ar: 'الوصلات', blurb: { fa: 'کانکتورها و شیرها', en: 'Connectors and valves', ar: 'الوصلات والصمامات' }, page: { fa: '/محصولات/اتصالات/', en: '/en/products/connections/', ar: '/arabic/الوصلات/' } },
    { id: 'filters', fa: 'فیلترها', en: 'Filter', ar: 'الفلاتر', blurb: { fa: 'انواع فیلترهای حفاظتی', en: 'Protective filter types', ar: 'أنواع الفلاتر الواقية' }, page: { fa: '/محصولات/فیلترها/', en: '/en/products/filters/', ar: '/arabic/الفلتر/' } },
    { id: 'tubes', fa: 'ساکشن تیوب', en: 'Suction Tube', ar: 'أنبوب الشفط', blurb: { fa: 'لوله‌ها و رابط‌های ساکشن', en: 'Tubes and suction connectors', ar: 'الأنابيب ووصلات الشفط' }, page: { fa: '/محصولات/ساکشن-تیوب/', en: '/en/suction-tube/', ar: '/arabic/أنبوب-الشفط/' } },
    { id: 'oral', fa: 'بهداشت دهان', en: 'Oral Hygiene', ar: 'نظافة الفم', blurb: { fa: 'مسواک ساکشن، سواب دهانی، فیکسر لوله تراشه', en: 'Suction toothbrush, oral swab, tube fixer', ar: 'فرشاة الشفط والمسحة ومثبّت الأنبوب' }, page: { fa: '/محصولات/سواب-های-دهانی-و-نگهدارنده/', en: '/en/products/oral-swabs-tube-holders/', ar: '/arabic/نظافة-الفم/' } },
  ];

  /* AB-59: five quick-start buttons under the sales welcome (FA wording from the team; EN/AR equivalents). */
  var START = [
    { id: 'products', fa: 'آشنایی با محصولات آبادیس', en: 'About Abadis products', ar: 'التعرّف على منتجات آباديس' },
    { id: 'catalogue', fa: 'دریافت اطلاعات فنی و کاتالوگ', en: 'Technical information and catalogues', ar: 'المعلومات الفنية والكتالوج' },
    { id: 'price', fa: 'استعلام قیمت و شرایط خرید', en: 'Price inquiry and purchase terms', ar: 'الاستعلام عن الأسعار وشروط الشراء' },
    { id: 'dealer', fa: 'همکاری و اخذ نمایندگی', en: 'Partnership and dealership', ar: 'التعاون والحصول على الوكالة' },
    { id: 'experts', fa: 'ارتباط با کارشناسان آبادیس', en: 'Contact Abadis experts', ar: 'التواصل مع خبراء آباديس' }
  ];
  var START_PAGES = {
    products: { fa: '/محصولات/', en: '/en/products/', ar: '/arabic/منتجات/' },
    catalogue: { fa: '/کاتالوگ/', en: '/en/center-download/', ar: '/arabic/مركز-التنزيل/' },
    contact: { fa: '/ارتباط-با-ما/', en: '/en/contact-us/', ar: '/arabic/اتصل-بنا/' },
    dealers: { fa: '/لیست-نمایندگان/', en: '/en/representatives/', ar: '/arabic/قائمة-الممثلين/' },
    careers: { fa: '/فرصت-های-همکاری/', en: '/en/collaboration-opportunities/', ar: '/arabic/careers/' }
  };
  var START_TEXT = {
    fa: {
      products: 'گروه‌های محصولات آبادیس: {list}. یکی از گروه‌ها را انتخاب کنید تا توضیح آن را ببینید، یا صفحه محصولات را باز کنید.',
      catalogue: 'کاتالوگ‌ها و راهنماهای نصب محصولات آبادیس در مرکز دانلود به صورت PDF در دسترس است. مشخصات فنی هر محصول در صفحه همان محصول آمده است.',
      price: 'برای استعلام قیمت و دریافت پیش‌فاکتور با واحد فروش تماس بگیرید (۰۲۱-۹۲۰۰۱۰۱۷) یا فرم ارتباط با ما را پر کنید. مراحل خرید: ۱) درخواست از فرم یا تماس با فروش ۲) تأیید پیش‌فاکتور ۳) واریز ۴) ارسال.',
      dealer: 'فهرست نمایندگان فعلی آبادیس در صفحه لیست نمایندگان آمده است. برای درخواست همکاری یا اخذ نمایندگی با واحد فروش (۰۲۱-۹۲۰۰۱۰۱۷) یا از فرم ارتباط با ما در تماس باشید. برای همکاری شغلی، فرم صفحه فرصت‌های همکاری را پر کنید.',
      experts: 'کارشناسان آبادیس از این راه‌ها پاسخگوی شما هستند: تلفن ۰۲۱-۹۲۰۰۱۰۱۷، واتس‌اپ، ایمیل info@abadis-med.com یا فرم ارتباط با ما.',
      lProducts: 'صفحه محصولات', lCatalogue: 'مرکز دانلود', lContact: 'ارتباط با ما', lDealers: 'لیست نمایندگان', lCareers: 'فرصت‌های همکاری'
    },
    en: {
      products: 'Abadis product groups: {list}. Pick a group to see its overview, or open the products page.',
      catalogue: 'Abadis catalogues and installation guides are available as PDF files in the Download Center. Each product page lists its technical specifications.',
      price: 'For prices and a proforma invoice, call sales (+98 21 92001017) or use the contact form. Purchase steps: 1) request by form or call 2) confirm the proforma 3) pay 4) dispatch.',
      dealer: 'Current Abadis representatives are listed on the representatives page. For partnership or dealership requests, contact sales (+98 21 92001017) or use the contact form. For job applications, fill in the form on the collaboration opportunities page.',
      experts: 'Abadis experts can be reached by phone at +98 21 92001017, on WhatsApp, by email at info@abadis-med.com, or through the contact form.',
      lProducts: 'Products', lCatalogue: 'Download Center', lContact: 'Contact us', lDealers: 'Representatives', lCareers: 'Collaboration opportunities'
    },
    ar: {
      products: 'مجموعات منتجات آباديس: {list}. اختاروا مجموعة لعرض نبذة عنها، أو افتحوا صفحة المنتجات.',
      catalogue: 'كتالوجات وأدلة تركيب منتجات آباديس متاحة بصيغة PDF في مركز التنزيل. المواصفات الفنية لكل منتج موجودة في صفحته.',
      price: 'للاستعلام عن الأسعار والحصول على فاتورة أولية اتصلوا بالمبيعات (+98 21 92001017) أو استخدموا نموذج الاتصال. خطوات الشراء: ١) الطلب عبر النموذج أو الاتصال ٢) اعتماد الفاتورة الأولية ٣) الدفع ٤) الشحن.',
      dealer: 'قائمة ممثلي آباديس الحاليين في صفحة قائمة الممثلين. لطلبات التعاون أو الحصول على الوكالة اتصلوا بالمبيعات (+98 21 92001017) أو استخدموا نموذج الاتصال. للتوظيف املؤوا النموذج في صفحة فرص التعاون.',
      experts: 'يمكنكم التواصل مع خبراء آباديس هاتفيًا على +98 21 92001017، أو عبر واتساب، أو بالبريد info@abadis-med.com، أو من خلال نموذج الاتصال.',
      lProducts: 'المنتجات', lCatalogue: 'مركز التنزيل', lContact: 'اتصل بنا', lDealers: 'قائمة الممثلين', lCareers: 'فرص التعاون'
    }
  };
  function startLinks(keys) {
    var T = START_TEXT[state.lang] || START_TEXT.fa;
    var names = { products: T.lProducts, catalogue: T.lCatalogue, contact: T.lContact, dealers: T.lDealers, careers: T.lCareers };
    return '<span class="abadis-chat-src">' + keys.map(function (k) {
      return '<a href="' + esc(urlOf(START_PAGES[k])) + '">' + esc(names[k]) + '</a>';
    }).join(' · ') + '</span>';
  }
  function answerStart(item) {
    var T = START_TEXT[state.lang] || START_TEXT.fa;
    var sep = state.lang === 'en' ? ', ' : '، ';
    if (item.id === 'products') {
      var list = PRODUCTS.map(function (p) { return p[state.lang] || p.fa; }).join(sep);
      addMsg('bot', esc(T.products.replace('{list}', list)) + startLinks(['products']));
      showChoices(PRODUCTS, 'product');
      return;
    }
    choiceEl.textContent = '';
    if (item.id === 'catalogue') addMsg('bot', esc(T.catalogue) + startLinks(['catalogue', 'products']));
    else if (item.id === 'price') addMsg('bot', esc(T.price) + (ctaLine() || startLinks(['contact'])));
    else if (item.id === 'dealer') addMsg('bot', esc(T.dealer) + startLinks(['dealers', 'contact', 'careers']));
    else addMsg('bot', esc(T.experts) + (ctaLine() || startLinks(['contact'])));
  }

  function fmt(n, lang) {
    var loc = lang === 'fa' ? 'fa-IR' : lang === 'ar' ? 'ar' : 'en-US';
    try { return Math.round(n).toLocaleString(loc); } catch (e) { return String(Math.round(n)); }
  }

  function estimate(n) {
    n = Math.max(0, Math.min(15000, Math.round(Number(n) / 100) * 100));
    var usd = 269500;
    return {
      n: n,
      water: Math.round(n * 1.6 * 9.971),
      cost: Math.round(n * 2.5 * usd),
      hours: Math.round(n * 1.6 * 2.2 * 7.1 / 60)
    };
  }

  var NIN_FA = 'موتور داخلی هسته سایت (فعال در شبکه ملی اطلاعات / بدون نیاز به اینترنت بین‌الملل)';
  var NIN_EN = 'Core On-Site Engine — 100% Iran Intranet Resilient';
  var TIER_MS = 2500;
  var state = {
    lang: 'fa', mode: 'sales', open: false, kb: null, kbSource: '',
    choice: null, volume: null, tier: 'core', cutoff: false
  };
  var root, panel, logEl, chipEl, choiceEl, input, subEl, keyEl, domesticEl, intlEl, badgeEl;
  var index = null;

  function t() { return I18N[state.lang] || I18N.fa; }
  function stripExtensions(text) {
    if (!text) return text || '';
    var d = '[0-9۰-۹٠-٩]+';
    var ar = '(?:داخل[یي]|(?:ال)?تحو[یي]ل[ةه])';
    var en = '(?:extension|ext\\.?)';
    var tail = '(?:\\s+(?:فروش|for\\s+sales|للمبيعات))?';
    var s = String(text);
    [
      ' (۷۸٪ سهم بازار خصوصی و ۶۳٪ سهم بازار دولتی)',
      ' (78% private sector share and 63% public sector share)',
      ' (٧٨٪ في القطاع الخاص و٦٣٪ في القطاع الحكومي)'
    ].forEach(function (phrase) { s = s.split(phrase).join(''); });
    var original = s;
    s = s.replace(new RegExp('\\s+و\\s+داخلی\\s+فروش\\s*' + d + '\\s+است', 'g'), '');
    s = s.replace(new RegExp(',?\\s+and the sales extension is\\s*' + d, 'gi'), '');
    s = s.replace(new RegExp('،?\\s*و\\s*تحو[یي]ل[ةه]\\s*المبيعات\\s*' + d, 'g'), '');
    s = s.replace(new RegExp('[ \\t]*\\(\\s*' + ar + '\\s*' + d + tail + '\\s*\\)', 'g'), '');
    s = s.replace(new RegExp('[ \\t]*\\(\\s*' + en + '\\s*' + d + tail + '\\s*\\)', 'gi'), '');
    s = s.replace(new RegExp('(?:،|,)\\s*(?:فروش\\s+داخل[یي]\\s*' + d + '|المبيعات\\s+التحو[یي]ل[ةه]\\s*' + d + '|داخل[یي]\\s*' + d + '|(?:ال)?تحو[یي]ل[ةه]\\s*' + d + ')', 'g'), '');
    s = s.replace(new RegExp('(?:,)\\s*(?:sales\\s+extension\\s*' + d + '|extension\\s*' + d + '|ext\\.?\\s*' + d + ')', 'gi'), '');
    s = s.replace(new RegExp('\\n?[ \\t]*\\|[ \\t]*' + ar + '\\s*' + d, 'g'), '');
    s = s.replace(new RegExp('\\n?[ \\t]*\\|[ \\t]*' + en + '\\s*' + d, 'gi'), '');
    s = s.replace(new RegExp('(?<=[0-9۰-۹٠-٩])[ \\t]+' + ar + '\\s*' + d + '(?:[ \\t]+فروش)?', 'g'), '');
    s = s.replace(new RegExp('(?<=[0-9۰-۹٠-٩])[ \\t]+' + en + '\\s*' + d + '(?:[ \\t]+for\\s+sales)?', 'gi'), '');
    s = s.replace(new RegExp('داخل[یي][ \\t]*' + d + '(?:[ \\t]+' + d + '){1,6}', 'g'), '');
    s = s.replace(/،[ \t]*داخلی‌ها/g, '');
    if (s === original) return s;
    s = s.replace(/[ \t]{2,}/g, ' ');
    s = s.replace(/،[ \t]*،/g, '،');
    s = s.replace(/,[ \t]*,/g, ',');
    s = s.replace(/\(\s*\)/g, '');
    return s;
  }
  function textOf(node) {
    if (!node) return '';
    var value = typeof node === 'string' ? node : (node[state.lang] || node.fa || node.en || '');
    return stripInternal(stripExtensions(value));
  }
  function urlOf(node) {
    if (!node) return '';
    if (typeof node === 'string') return node;
    return node[state.lang] || node.fa || '';
  }

  var PAGES = {
    about: { fa: '/درباره-ما/', en: '/en/about-us/', ar: '/arabic/من-نحن/' },
    team: { fa: '/درباره-ما/#team', en: '/en/about-us/#team', ar: '/arabic/من-نحن/#team' },
    faq: { fa: '/پرسش-های-متداول/', en: '/en/faqs/', ar: '/arabic/پرسش-های-متداول/' },
    products: { fa: '/محصولات/', en: '/en/products/', ar: '/arabic/منتجات/' },
    bag3d: { fa: '/محصولات/کیسه-ساکشن/#bag-3d', en: '/en/products/suction-bag/#bag-3d', ar: '/arabic/كيس-الشفط/#bag-3d' },
    factory: { fa: '/درباره-ما/#plant', en: '/en/about-us/#plant', ar: '/arabic/من-نحن/#plant' },
    green: { fa: '/green-family-map/', en: '/en/green-family-map/', ar: '/arabic/green-family-map/' },
    customers: { fa: '/مشتریان-ما/', en: '/en/our-customers/', ar: '/arabic/customers/' },
    sdgs: { fa: '/توسعه-پایدار/', en: '/en/sdgs/', ar: '/arabic/sdgs/' },
    dial: { fa: '/dial-practical/', en: '/en/calculator/', ar: '/arabic/الحوسبة/' },
    impact: { fa: '/#impact', en: '/en/#impact', ar: '/arabic/#impact' }
  };
  function pageUrl(key) {
    var row = PAGES[key];
    if (!row) return '/';
    return row[state.lang] || row.fa;
  }
  function dialUrl(n) {
    var base = pageUrl('dial');
    if (n == null || n === '') return base;
    return base + (base.indexOf('?') === -1 ? '?' : '&') + 'n=' + encodeURIComponent(String(n));
  }

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function build() {
    root = el('div', 'abadis-chat');
    root.dataset.mode = 'sales';
    var launcher = el('button', 'abadis-chat-launcher');
    launcher.type = 'button';
    launcher.setAttribute('aria-expanded', 'false');
    launcher.innerHTML = '<span class="abadis-chat-dot" aria-hidden="true"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span class="abadis-chat-launcher-label"></span>';
    launcher.addEventListener('click', function () { state.open ? close() : open(); });

    panel = el('section', 'abadis-chat-panel');
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');

    var head = el('div', 'abadis-chat-head');
    var titles = el('div');
    titles.appendChild(el('h2', null, ''));
    subEl = el('p');
    titles.appendChild(subEl);
    head.appendChild(titles);
    var langs = el('div', 'abadis-chat-langs');
    ['fa', 'en', 'ar'].forEach(function (code) {
      var b = el('button');
      b.type = 'button';
      b.textContent = code.toUpperCase();
      b.dataset.lang = code;
      b.addEventListener('click', function () { setLang(code); });
      langs.appendChild(b);
    });
    head.appendChild(langs);
    var closer = el('button', 'abadis-chat-iconbtn');
    closer.type = 'button';
    closer.dataset.close = '1';
    closer.textContent = '×';
    closer.addEventListener('click', close);
    head.appendChild(closer);
    badgeEl = el('p', 'abadis-chat-nin');
    badgeEl.hidden = true;
    badgeEl.innerHTML = '<strong></strong><span dir="ltr"></span>';
    panel.appendChild(head);

    var tabs = el('div', 'abadis-chat-tabs');
    tabs.setAttribute('role', 'tablist');
    ['sales', 'academy'].forEach(function (mode) {
      var b = el('button');
      b.type = 'button';
      b.dataset.mode = mode;
      b.setAttribute('role', 'tab');
      b.addEventListener('click', function () { setMode(mode); });
      tabs.appendChild(b);
    });
    panel.appendChild(tabs);

    logEl = el('div', 'abadis-chat-log');
    logEl.setAttribute('aria-live', 'polite');
    panel.appendChild(logEl);
    choiceEl = el('div', 'abadis-chat-choices');
    panel.appendChild(choiceEl);
    chipEl = el('div', 'abadis-chat-chips');
    panel.appendChild(chipEl);

    var llm = el('details', 'abadis-chat-llm');
    llm.hidden = true;
    var sum = el('summary');
    llm.appendChild(sum);
    var tiers = el('div', 'abadis-chat-tiers');
    tiers.setAttribute('role', 'radiogroup');
    ['core', 'domestic', 'intl'].forEach(function (tier) {
      var label = el('label');
      var radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'abadis-chat-tier';
      radio.value = tier;
      if (tier === 'core') radio.checked = true;
      radio.addEventListener('change', function () { if (radio.checked) setTier(tier); });
      label.appendChild(radio);
      label.appendChild(document.createTextNode(''));
      tiers.appendChild(label);
    });
    llm.appendChild(tiers);
    domesticEl = document.createElement('input');
    domesticEl.type = 'text';
    domesticEl.autocomplete = 'off';
    domesticEl.spellcheck = false;
    intlEl = document.createElement('input');
    intlEl.type = 'text';
    intlEl.autocomplete = 'off';
    intlEl.spellcheck = false;
    keyEl = document.createElement('input');
    keyEl.type = 'password';
    keyEl.autocomplete = 'off';
    llm.appendChild(domesticEl);
    llm.appendChild(intlEl);
    llm.appendChild(keyEl);
    panel.appendChild(llm);

    var form = el('form', 'abadis-chat-form');
    input = document.createElement('textarea');
    input.className = 'abadis-chat-input';
    input.rows = 1;
    input.required = true;
    input.setAttribute('enterkeyhint', 'send');
    input.setAttribute('dir', 'auto');
    var send = el('button', 'abadis-chat-send');
    send.type = 'submit';
    form.appendChild(input);
    form.appendChild(send);
    function resizeInput() {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight || 46, 112) + 'px';
    }
    input.addEventListener('input', resizeInput);
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) {
        ev.preventDefault();
        if (typeof form.requestSubmit === 'function') form.requestSubmit();
        else form.dispatchEvent(new Event('submit', { cancelable: true }));
      }
    });
    input.addEventListener('focus', function () {
      root.classList.add('is-typing');
      syncViewport();
      setTimeout(syncViewport, 60);
      setTimeout(syncViewport, 180);
      setTimeout(syncViewport, 360);
    });
    input.addEventListener('blur', function () {
      setTimeout(function () {
        root.classList.remove('is-typing');
        syncViewport();
      }, 150);
      setTimeout(syncViewport, 350);
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      input.value = '';
      input.style.height = '';
      root.classList.remove('is-typing');
      if (document.activeElement === input) input.blur();
      syncViewport();
      ask(q);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncViewport);
      window.visualViewport.addEventListener('scroll', syncViewport);
    }
    window.addEventListener('resize', syncViewport);
    panel.appendChild(form);

    root.appendChild(launcher);
    root.appendChild(panel);
    document.body.appendChild(root);
    var savedLang = '';
    try { savedLang = sessionStorage.getItem('abadis-chat-lang') || ''; } catch (e) {}
    var docLang = (document.documentElement.lang || '').toLowerCase();
    if (I18N[savedLang]) state.lang = savedLang;
    else if (docLang.indexOf('en') === 0) state.lang = 'en';
    else if (docLang.indexOf('ar') === 0) state.lang = 'ar';
    state.adminUser = loadAdminSession();
    state.adminRules = loadAdminRules();
    setLang(state.lang);
    setMode('sales');
    document.addEventListener('keydown', onPanelKey);
  }

  function paintChrome() {
    var L = t();
    root.lang = state.lang === 'en' ? 'en' : state.lang === 'ar' ? 'ar' : 'fa';
    root.dir = state.lang === 'en' ? 'ltr' : 'rtl';
    root.querySelector('.abadis-chat-launcher-label').textContent = L.launcher;
    root.querySelector('.abadis-chat-launcher').setAttribute('aria-label', L.launcher);
    root.querySelector('.abadis-chat-head h2').textContent = L.title;
    subEl.textContent = state.mode === 'academy' ? L.subAcademy : L.subSales;
    root.querySelector('[data-close]').setAttribute('aria-label', L.close);
    root.querySelectorAll('.abadis-chat-langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === state.lang ? 'true' : 'false');
    });
    root.querySelectorAll('.abadis-chat-tabs button').forEach(function (b) {
      var on = b.dataset.mode === state.mode;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.textContent = b.dataset.mode === 'sales' ? L.tabSales : L.tabAcademy;
    });
    input.placeholder = L.placeholder;
    input.setAttribute('aria-label', L.placeholder);
    root.querySelector('.abadis-chat-send').textContent = L.send;
    root.querySelector('.abadis-chat-llm summary').textContent = L.tierSummary;
    var tierLabels = [L.tier1, L.tier2, L.tier3];
    root.querySelectorAll('.abadis-chat-tiers label').forEach(function (label, i) {
      label.lastChild.textContent = tierLabels[i];
      var radio = label.querySelector('input');
      radio.checked = radio.value === state.tier;
    });
    domesticEl.placeholder = L.domesticPh;
    intlEl.placeholder = L.intlPh;
    keyEl.placeholder = L.llmKey;
    badgeEl.querySelector('strong').textContent = NIN_FA;
    badgeEl.querySelector('span').textContent = NIN_EN;
    panel.setAttribute('aria-label', L.title);
    root.dataset.tier = state.tier;
    root.dataset.cutoff = state.cutoff ? 'on' : 'off';
    root.dataset.kbSource = state.kbSource || '';
    paintChips();
    emitEngine();
  }

  function paintChips() {
    chipEl.textContent = '';
    var list = (CHIPS[state.lang] || CHIPS.fa)[state.mode] || [];
    chipEl.style.display = list.length ? "" : "none";
    list.forEach(function (label) {
      var b = el('button', 'abadis-chat-chip');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', function () { ask(label); });
      chipEl.appendChild(b);
    });
  }

  function addMsg(role, html) {
    var row = el('div', 'abadis-chat-msg abadis-chat-msg--' + role);
    setMsgContent(row, html);
    logEl.appendChild(row);
    logEl.scrollTop = logEl.scrollHeight;
    return row;
  }

  var NUMBER_RE = /(\+\s*[0-9۰-۹٠-٩](?:[ \t\-]?[0-9۰-۹٠-٩]){6,16}|[0-9۰-۹٠-٩](?:[\-]?[0-9۰-۹٠-٩]){7,16}|(?<=(?:داخلی|تحويلة|فروش|extension|Ext\.?)\s*)[0-9۰-۹٠-٩]{1,4})/gi;

  function latinDigits(value) {
    return String(value || '')
      .replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  }

  function numberEl(raw) {
    var bdi = document.createElement('bdi');
    bdi.dir = 'ltr';
    bdi.style.whiteSpace = 'nowrap';
    bdi.style.unicodeBidi = 'isolate';
    bdi.style.direction = 'ltr';
    var digits = latinDigits(raw).replace(/\D/g, '');
    var href = '';
    if (digits.length >= 8 && digits.length <= 15) {
      var plus = raw.trim().charAt(0) === '+';
      if (plus || /^98\d{8,12}$/.test(digits)) {
        var wa = digits.replace(/^00/, '');
        if (wa.charAt(0) === '0') wa = '98' + wa.slice(1);
        href = 'https://wa.me/' + wa;
      } else {
        var tel = digits;
        if (tel.charAt(0) === '0') tel = '+98' + tel.slice(1);
        else if (tel.indexOf('98') !== 0) tel = '+' + tel;
        else tel = '+' + tel;
        href = 'tel:' + tel;
      }
    }
    if (href) {
      var a = document.createElement('a');
      a.href = href;
      if (href.indexOf('wa.me/') === 0 || href.indexOf('https://wa.me/') === 0) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      a.textContent = raw;
      bdi.appendChild(a);
    } else {
      bdi.textContent = raw;
    }
    return bdi;
  }

  function wrapNumbers(textNode) {
    var text = textNode.nodeValue;
    if (!text) return;
    NUMBER_RE.lastIndex = 0;
    if (!NUMBER_RE.test(text)) return;
    NUMBER_RE.lastIndex = 0;
    var frag = document.createDocumentFragment();
    var last = 0;
    var match;
    while ((match = NUMBER_RE.exec(text))) {
      if (match.index > last) frag.appendChild(document.createTextNode(text.slice(last, match.index)));
      frag.appendChild(numberEl(match[0]));
      last = match.index + match[0].length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    textNode.parentNode.replaceChild(frag, textNode);
  }

  function appendPlain(parent, text) {
    String(text || '').split('\n').forEach(function (line, i) {
      if (i) parent.appendChild(document.createElement('br'));
      line.split(/\*\*/).forEach(function (bit, j) {
        if (!bit) return;
        if (j % 2 === 1) {
          var strong = document.createElement('strong');
          strong.textContent = bit;
          parent.appendChild(strong);
        } else {
          parent.appendChild(document.createTextNode(bit));
        }
      });
    });
  }

  function answerFragment(bodyText, tailHtml) {
    var frag = document.createDocumentFragment();
    appendPlain(frag, bodyText);
    if (tailHtml) {
      var holder = document.createElement('span');
      holder.innerHTML = tailHtml;
      while (holder.firstChild) frag.appendChild(holder.firstChild);
    }
    return frag;
  }


  /* Digit shapes per chat language (24 Azar 1405 / 15 Dec 2026, Hamid's review):
     EN shows Western digits 0-9, AR shows Arabic-Indic ٠-٩, FA keeps Persian ۰-۹.
     Only visible text nodes are changed; href/src attributes (tel:, wa.me, URLs) are untouched,
     and URL-like runs inside text are left as they are. */
  var DIGIT_FA = '۰۱۲۳۴۵۶۷۸۹';
  var DIGIT_AR = '٠١٢٣٤٥٦٧٨٩';
  var URLISH_RE = /((?:https?:\/\/|www\.|tel:|mailto:)[^\s<>()]+|[^\s<>()]*\/[^\s<>()]*)/g;

  function mapDigits(str, lang) {
    if (lang === 'en') {
      return str.replace(/[۰-۹]/g, function (d) { return String(DIGIT_FA.indexOf(d)); })
        .replace(/[٠-٩]/g, function (d) { return String(DIGIT_AR.indexOf(d)); });
    }
    if (lang === 'ar') {
      return str.replace(/[۰-۹]/g, function (d) { return DIGIT_AR.charAt(DIGIT_FA.indexOf(d)); })
        .replace(/[0-9]/g, function (d) { return DIGIT_AR.charAt(+d); });
    }
    return str;
  }

  function localizeDigits(str, lang) {
    if (lang !== 'en' && lang !== 'ar') return str;
    return String(str).split(URLISH_RE).map(function (part, i) {
      return i % 2 === 1 ? part : mapDigits(part, lang);
    }).join('');
  }

  function localizeDigitsIn(root) {
    var lang = state.lang;
    if (!root || (lang !== 'en' && lang !== 'ar') || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var cur;
    while ((cur = walker.nextNode())) nodes.push(cur);
    nodes.forEach(function (n) {
      var next = localizeDigits(n.nodeValue, lang);
      if (next !== n.nodeValue) n.nodeValue = next;
    });
  }

  function setMsgContent(node, content) {
    if (content && content.nodeType) {
      node.textContent = '';
      node.appendChild(content);
    } else {
      node.innerHTML = content || '';
    }
    isolateNumbers(node);
    localizeDigitsIn(node);
  }

  function isolateNumbers(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var current;
    while ((current = walker.nextNode())) nodes.push(current);
    nodes.forEach(function (textNode) {
      var parent = textNode.parentNode;
      if (!parent || (parent.closest && parent.closest('a, bdi, script, style'))) return;
      wrapNumbers(textNode);
    });
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function linkLine(url, label) {
    if (!url) return '';
    return '<span class="abadis-chat-src">' + esc(t().source) + ': <a href="' + esc(url) + '">' + esc(label || url) + '</a></span>';
  }

  function ctaLine() {
    var L = t();
    var c = state.kb && state.kb.support && state.kb.support.ctas;
    if (!c) return '';
    return '<span class="abadis-chat-src">'
      + '<a href="' + esc(urlOf(c.quote)) + '">' + esc(L.quote) + '</a> · '
      + '<a href="' + esc(urlOf(c.catalogue)) + '">' + esc(L.catalogue) + '</a> · '
      + '<a href="' + esc(c.phone) + '">' + esc(L.phone) + '</a> · '
      + '<a href="' + esc(c.whatsapp) + '" target="_blank" rel="noopener">' + esc(L.whatsapp) + '</a>'
      + '</span>';
  }

  function showChoices(items, kind) {
    choiceEl.textContent = '';
    items.forEach(function (item) {
      var b = el('button', 'abadis-chat-choice');
      b.type = 'button';
      b.textContent = item[state.lang] || item.fa;
      b.addEventListener('click', function () {
        addMsg('user', esc(item[state.lang] || item.fa));
        onChoice(kind, item);
      });
      choiceEl.appendChild(b);
    });
  }

  function findChunk(id) {
    var list = (state.kb && state.kb.chunks) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function findCatalog(id) {
    var list = (state.kb && state.kb.catalog) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function findProductPage(id) {
    var list = (state.kb && state.kb.product_pages) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function onChoice(kind, item) {
    if (kind === 'start') {
      answerStart(item);
      return;
    }
    if (kind === 'path') {
      if (item.id === 'solution') {
        addMsg('bot', esc(t().pickSolution));
        showChoices(SOLUTIONS, 'solution');
      } else {
        addMsg('bot', esc(t().pickProduct));
        showChoices(PRODUCTS, 'product');
      }
      return;
    }
    if (kind === 'solution') {
      state.choice = item.id;
      var chunk = findChunk('sol-' + (item.id === 'or-efficiency' || item.id === 'icu-care' ? 'fluid' : item.id));
      var cat = item.id === 'airway' ? findCatalog('airway') : findCatalog('canisters-liners');
      var body = chunk ? textOf(chunk.text) : textOf(cat && cat.summary);
      var url = chunk ? urlOf(chunk.url) : (cat && cat.links && cat.links[0] && urlOf(cat.links[0]));
      addMsg('bot', esc(body).replace(/\n/g, '<br>') + linkLine(url, url) + '<br>' + esc(t().pickVolume));
      showChoices([
        { id: '1', fa: '۱ لیتر', en: '1 litre', ar: '١ لتر' },
        { id: '2', fa: '۲ لیتر', en: '2 litres', ar: '٢ لتر' },
        { id: '3', fa: '۳ لیتر', en: '3 litres', ar: '٣ لتر' }
      ], 'volume');
      return;
    }
    if (kind === 'product') {
      state.choice = item.id;
      var page = findProductPage(item.id);
      var href = (item.page && (item.page[state.lang] || item.page.fa)) || '/محصولات/';
      var summary = item.blurb ? textOf(item.blurb) : '';
      if (page && page.sections && page.sections.length) {
        var bits = [];
        var acc = '';
        for (var si = 0; si < page.sections.length && acc.length < 700; si++) {
          var sec = page.sections[si];
          var line = ((sec.heading || '') + '\n' + (sec.body || '')).trim();
          if (!line) continue;
          bits.push(line);
          acc = bits.join('\n');
        }
        if (acc) summary = acc.slice(0, 700);
      }
      if (!summary) summary = textOf(item);
      addMsg('bot', esc(summary).replace(/\n/g, '<br>') + linkLine(href, href) + (item.volume ? '<br>' + esc(t().pickVolume) : '<br>' + ctaLine()));
      if (item.volume) {
        showChoices([
          { id: '1', fa: '۱ لیتر', en: '1 litre', ar: '١ لتر' },
          { id: '2', fa: '۲ لیتر', en: '2 litres', ar: '٢ لتر' },
          { id: '3', fa: '۳ لیتر', en: '3 litres', ar: '٣ لتر' }
        ], 'volume');
      } else {
        choiceEl.textContent = '';
      }
      return;
    }
    if (kind === 'volume') {
      state.volume = item.id;
      addMsg('bot', esc(t().pickSurgeries));
      showChoices([
        { id: '1000', fa: '۱۰۰۰ عمل', en: '1000 surgeries', ar: '١٠٠٠ عملية' },
        { id: '5000', fa: '۵۰۰۰ عمل', en: '5000 surgeries', ar: '٥٠٠٠ عملية' },
        { id: '10000', fa: '۱۰۰۰۰ عمل', en: '10000 surgeries', ar: '١٠٠٠٠ عملية' },
        { id: '15000', fa: '۱۵۰۰۰ عمل', en: '15000 surgeries', ar: '١٥٠٠٠ عملية' }
      ], 'savings');
      return;
    }
    if (kind === 'savings') {
      var row = estimate(item.id);
      var calc = dialUrl(row && row.n);
      var calcName = state.lang === 'en' ? 'Practical savings dial' : state.lang === 'ar' ? 'حاسبة التوفير العملية' : 'محاسبه‌گر عملی';
      addMsg('bot', esc(t().estimate(row)) + linkLine(calc, calcName) + ctaLine());
      choiceEl.textContent = '';
    }
  }

  var STOP = {
    چه: 1, که: 1, از: 1, در: 1, به: 1, را: 1, با: 1, این: 1, آن: 1, است: 1, هست: 1, بود: 1, شد: 1,
    برای: 1, یا: 1, و: 1, می: 1, کند: 1, شود: 1, آیا: 1, ایا: 1, چند: 1, چنده: 1, چقدر: 1, چقدره: 1,
    چطور: 1, چگونه: 1, چرا: 1, چیه: 1, چیست: 1, کجا: 1, کجاست: 1, کدام: 1, کی: 1, اگر: 1, بشه: 1,
    میشه: 1, دارد: 1, دارند: 1, میشود: 1, میکند: 1, های: 1, ها: 1, یک: 1, هم: 1, بر: 1, تا: 1, هر: 1,
    آبادیس: 1, ابادیس: 1, شرکت: 1, مورد: 1, درباره: 1, کار: 1, بگید: 1, بگو: 1, لطفا: 1, میخواستم: 1, میخوام: 1,
    the: 1, and: 1, what: 1, does: 1, do: 1, did: 1, is: 1, are: 1, was: 1, were: 1, of: 1, an: 1, a: 1,
    to: 1, for: 1, on: 1, in: 1, at: 1, by: 1, with: 1, from: 1, how: 1, many: 1, much: 1, why: 1,
    which: 1, where: 1, when: 1, who: 1, can: 1, if: 1, use: 1, used: 1, using: 1, offer: 1, have: 1,
    has: 1, you: 1, your: 1, we: 1, our: 1, they: 1, it: 1, that: 1, this: 1, there: 1, be: 1, abadis: 1,
    tell: 1, me: 1, about: 1, please: 1,
    ما: 1, ماذا: 1, هل: 1, من: 1, في: 1, على: 1, الى: 1, إلى: 1, عن: 1, مع: 1, هذا: 1, هذه: 1,
    التي: 1, الذي: 1, كم: 1, كيف: 1, لماذا: 1, اين: 1, أين: 1, متى: 1, هي: 1, هو: 1, او: 1, أو: 1,
    كل: 1, عند: 1, اباديس: 1, آباديس: 1
  };
  var SYN = [
    ['فیلتر', 'filter', 'فلتر'],
    ['قطع', 'shutoff', 'هیدروفوبیک', 'hydrophobic', 'مسدود'],
    ['سرریز', 'overflow', 'طفح'],
    ['کیسه', 'liner', 'کیس', 'bag'],
    ['مخزن', 'canister', 'خزان'],
    ['زاگرس', 'zagros', 'زاغروس', 'بلوط', 'oak'],
    ['گواهی', 'گواهینامه', 'مجوز', 'پروانه', 'استاندارد', 'ایزو', 'iso', 'imed', 'ce', 'gmp', 'certificate', 'license', 'patent', 'اختراع', 'شهاده', 'شهادات', 'تراخیص'],
    ['تاسیس', 'founded', 'established', '2017', '1396'],
    ['عفونت', 'infection', 'تلوث', 'الودگی'],
    ['هوا', 'هوایی', 'airway', 'هوايي'],
    ['تیوب', 'tube', 'انبوب'],
    ['صرفه', 'صرفهجویی', 'saving', 'توفیر', 'calculator', 'محاسبهگر'],
    ['پودر', 'powder', 'جاذب', 'absorbent', 'ژله', 'جامدکننده', 'ماص'],
    ['امار', 'رضایت', 'مراکز', 'مرکز', 'بیمارستان', 'کاربر', 'خرابی', 'ظرفیت', 'سهم', 'stats', 'satisfaction', 'center', 'hospital', 'user', 'failure', 'rate', '1284', '11112', '98', 'احصاییات', 'رضا', 'مراکز'],
    ['فلسفه', 'ستون', 'رویکرد', 'معماری', 'راهکار', 'philosophy', 'pillar', 'solution', 'فلسفه', 'ارکان', 'حلول'],
    ['شیشه', 'سنتی', 'چندبارمصرف', 'مداربسته', 'بسته', 'بهتر', 'برتری', 'مقایسه', 'glass', 'bottle', 'reusable', 'traditional', 'closed', 'better', 'beat', 'advantage', 'زجاج', 'زجاجیه', 'تقلیدیه', 'مغلق', 'افضل'],
    ['قیمت', 'خرید', 'هزینه', 'تعرفه', 'پیشفاکتور', 'فاکتور', 'سفارش', 'حجم', 'سایز', 'لیتر', 'price', 'pricing', 'cost', 'quote', 'proforma', 'order', 'volume', 'سعر', 'اسعار', 'شراء', 'سعه', 'سعات'],
    ['اینترنت', 'فیلترینگ', 'ملی', 'افلاین', 'چتبات', 'intranet', 'internet', 'filtering', 'offline', 'national', 'network', 'انترنت', 'انقطاع', 'حجب', 'وطنیه'],
    ['تماس', 'تلفن', 'شماره', 'ادرس', 'نشانی', 'کارخانه', 'دفتر', 'واتساپ', 'contact', 'phone', 'address', 'factory', 'office', 'whatsapp', 'اتصال', 'عنوان', 'مصنع'],
    ['کارتن', 'بستهبندی', 'تعداد', 'carton', 'pack', 'box', 'کرتون', 'عدد'],
    ['کاتالوگ', 'دانلود', 'فایل', 'بروشور', 'catalog', 'catalogue', 'download', 'brochure', 'کتالوج', 'تنزیل'],
    ['نماینده', 'نمایندگی', 'استان', 'پخش', 'توزیع', 'dealer', 'distributor', 'agent', 'representative', 'ممثل', 'وکیل'],
    ['نصب', 'راهاندازی', 'سری', 'اتصال', 'نشتی', 'install', 'installation', 'series', 'leak', 'ترکیب', 'تسلسل'],
    ['گارانتی', 'وارانتی', 'ضمانت', 'تعمیر', 'تعویض', 'warranty', 'guarantee', 'replacement', 'ضمان', 'استبدال'],
    ['نمونه', 'دمو', 'تست', 'sample', 'trial', 'عینه'],
    ['کارشناس', 'کارشناسان', 'فروشنده', 'فروشندگان', 'تیم', 'اعضا', 'پرسنل', 'همکاران', 'اسامی', 'اسم', 'نام', 'بخش فروش', 'واحد فروش', 'امور مشتریان', 'بازرگانی', 'expert', 'seller', 'team', 'staff', 'executive', 'name'],
    ['مدیر', 'مدیران', 'مدیرعامل', 'هیئت مدیره', 'معاون', 'رییس', 'رئیس', 'سرپرست', 'ceo', 'chairman', 'manager', 'director', 'board'],
    ['شریک', 'شرکا', 'شرکای', 'همکار تجاری', 'انجمن', 'اتحادیه', 'عضویت', 'پارتنر', 'partner', 'membership', 'union', 'association']
  ];

  var ACADEMY_QUIZ = [
    {
      q: {
        fa: 'سؤال ۱ از ۳ (مصاحبه بالینی آکادمی آبادیس):\nدر بخش ICU یا اتاق عمل، مهم‌ترین خطر استفاده از شیشه‌های ساکشن سنتی (چندبارمصرف) هنگام تخلیه و شست‌وشو چیست؟',
        en: 'Question 1 of 3 (Abadis Academy Clinical Interview):\nIn the ICU or Operating Room, what is the primary clinical hazard of manually emptying and washing traditional reusable glass suction bottles?',
        ar: 'السؤال ١ من ٣ (المقابلة السريرية لأكاديمية آباديس):\nفي قسم العناية المركزة أو غرفة العمليات، ما هو الخطر الرئيسي لتفريغ وغسل قوارير الشفط الزجاجية التقليدية يدويًا؟'
      },
      correct: 'q1_a',
      options: [
        { id: 'q1_a', fa: 'انتشار آئروسل و تماس مستقیم پرستار با ترشحات عفونی', en: 'Aerosol splash & direct nurse exposure to infectious fluids', ar: 'انتشار الرذاذ والتعرض المباشر للسوائل المعدية' },
        { id: 'q1_b', fa: 'فقط سنگینی شیشه', en: 'Only the weight of the glass bottle', ar: 'ثقل وزن القارورة الزجاجية فقط' }
      ],
      wrong: {
        fa: 'این گزینه درست نیست. سنگینی شیشه خطر اصلی بالینی نیست. خطر اصلی، انتشار آئروسل و تماس مستقیم پرستار با ترشحات عفونی هنگام تخلیه و شست‌وشو است.',
        en: 'That choice is not correct. The weight of the glass is not the main clinical hazard. The hazard is aerosol splash and direct nurse exposure to infectious fluids when the bottles are emptied and washed.',
        ar: 'هذا الخيار غير صحيح. ثقل الزجاج ليس الخطر السريري الرئيسي. الخطر هو انتشار الرذاذ وتعرض التمريض المباشر للسوائل المعدية عند التفريغ والغسل.'
      },
      feedback: {
        fa: 'دقیقاً درست است! تخلیه دستی شیشه‌های سنتی باعث پخش آئروسل‌های عفونی (مانند هانتاویروس و پاتوژن‌های تنفسی/خونی) و آلودگی محیط می‌شود. سیستم ساکشن مدار بسته یکبارمصرف آبادیس با پودر جاذب (ژله‌ای‌کننده) این تماس را به صفر می‌رساند.',
        en: 'Spot on! Manual emptying of open glass canisters releases infectious aerosols and exposes nursing staff to bloodborne and respiratory pathogens. Abadis closed-system disposable liners with solidifying powder eliminate this exposure completely.',
        ar: 'إجابة صحيحة تمامًا! التفريغ اليدوي للقوارير التقليدية ينشر الرذاذ المعدي ويعرض الكادر التمريضي للعدوى. نظام الشفط المغلق من آباديس مع المسحوق الماص يمنع هذا التماس كليًا.'
      }
    },
    {
      q: {
        fa: 'سؤال ۲ از ۳ (مصاحبه بالینی آکادمی آبادیس):\nوظیفه «فیلتر قطع‌کننده جریان (هیدروفوبیک)» در درب کیسه ساکشن آبادیس چیست؟',
        en: 'Question 2 of 3 (Abadis Academy Clinical Interview):\nWhat is the role of the hydrophobic shutoff filter integrated into the Abadis suction liner lid?',
        ar: 'السؤال ٢ من ٣ (المقابلة السريرية لأكاديمية آباديس):\nما هي وظيفة فلتر قطع التدفق (الهيدروفوبيك) في غطاء كيس الشفط من آباديس؟'
      },
      correct: 'q2_a',
      options: [
        { id: 'q2_a', fa: 'جلوگیری از سرریز مایع و محافظت از سیستم وکیوم مرکزی/دستگاه', en: 'Prevents fluid overflow & protects central vacuum/suction pump', ar: 'منع طفح السوائل وحماية منظومة الشفط المركزية' },
        { id: 'q2_b', fa: 'افزایش حجم مخزن ساکشن', en: 'Increases the volume of the canister', ar: 'زيادة سعة خزان الشفط' }
      ],
      wrong: {
        fa: 'این گزینه درست نیست. فیلتر قطع‌کننده حجم مخزن را زیاد نمی‌کند. کار آن جلوگیری از سرریز مایع و محافظت از سیستم وکیوم مرکزی یا دستگاه ساکشن است.',
        en: 'That choice is not correct. The shutoff filter does not increase canister volume. It stops fluid overflow and protects the central vacuum or the suction unit.',
        ar: 'هذا الخيار غير صحيح. فلتر قطع التدفق لا يزيد سعة الخزان. وظيفته منع طفح السائل وحماية منظومة الشفط.'
      },
      feedback: {
        fa: 'عالی! آبادیس اولین تولیدکننده فیلترهای قطع‌کننده جریان در ایران است. به محض پر شدن کیسه یا رسیدن مایع به فیلتر، مسیر وکیوم به شکل خودکار مسدود می‌شود تا مایعات عفونی وارد شلنگ وکیوم مرکزی یا موتور دستگاه ساکشن نشوند.',
        en: 'Excellent! Abadis is the first manufacturer of shutoff filters in Iran. When fluid reaches the filter, it automatically seals the vacuum path so infectious liquid never enters the central vacuum line or portable suction unit.',
        ar: 'ممتاز! آباديس هي أول مصنّع لفلاتر قطع التدفق في إيران. عند وصول السائل إلى الفلتر، يُغلق مسار الفراغ تلقائيًا لحماية جهاز الشفط والشبكة المركزية.'
      }
    },
    {
      q: {
        fa: 'سؤال ۳ از ۳ (مصاحبه بالینی آکادمی آبادیس):\nدر جراحی‌های سنگین اتاق عمل با حجم مایعات بالا، کدام سایز کیسه ساکشن آبادیس و چه آرایشی پیشنهاد می‌شود؟',
        en: 'Question 3 of 3 (Abadis Academy Clinical Interview):\nFor high-fluid-volume operating room surgeries, which Abadis liner size and configuration is recommended?',
        ar: 'السؤال ٣ من ٣ (المقابلة السريرية لأكاديمية آباديس):\nفي العمليات الجراحية ذات الحجم العالي من السوائل، أي سعة وترتيب لأكياس آباديس يُنصح به؟'
      },
      correct: 'q3_a',
      options: [
        { id: 'q3_a', fa: 'کیسه ۳ لیتری با قابلیت اتصال سری تا ۴ مخزن (۱۲ لیتر) روی ترولی', en: '3 L liners connected in series up to 4 canisters (12 L) on a trolley', ar: 'كيس ٣ لتر مع الربط المتسلسل حتى ٤ خزانات (١٢ لترًا) على ترولي' },
        { id: 'q3_b', fa: 'کیسه ۱ لیتری تکی (مخصوص آمبولانس و دندانپزشکی)', en: 'Single 1 L liner (meant for ambulance & dental)', ar: 'كيس ١ لتر مفرد (للإسعاف والأسنان)' }
      ],
      wrong: {
        fa: 'این گزینه درست نیست. کیسه ۱ لیتری برای آمبولانس و دندانپزشکی است، نه جراحی سنگین با حجم مایعات بالا. پیشنهاد اتاق عمل، کیسه ۳ لیتری با اتصال سری تا ۴ مخزن است.',
        en: 'That choice is not correct. A single 1 L liner is for ambulance and dental use, not high-fluid operating-room surgery. The recommendation is 3 L liners connected in series, up to 4 canisters.',
        ar: 'هذا الخيار غير صحيح. كيس ١ لتر للإسعاف والأسنان، وليس للعمليات ذات الحجم العالي. التوصية هي كيس ٣ لتر مع الربط المتسلسل حتى ٤ خزانات.'
      },
      feedback: {
        fa: 'تبریک! شما مصاحبه بالینی آکادمی آبادیس را با موفقیت کامل کردید. کیسه ۱ لیتری برای آمبولانس و دندانپزشکی، ۲ لیتری برای ICU/CCU و آندوسکوپی، و ۳ لیتری (با قابلیت اتصال سری تا ۴ مخزن / ۱۲ لیتر) برای اتاق عمل طراحی شده است.',
        en: 'Congratulations! You completed the Abadis Academy Clinical Assessment. 1 L is built for ambulance/dental/pediatrics, 2 L for ICU/CCU & endoscopy, and 3 L (connectable in series up to 4 canisters / 12 L) for the Operating Room.',
        ar: 'تهانينا! لقد أتممت التقييم السريري لأكاديمية آباديس بنجاح. سعة ١ لتر للإسعاف والأسنان، و٢ لتر للعناية المركزة والتنظير، و٣ لتر (قابلة للربط المتسلسل حتى ٤ خزانات / ١٢ لترًا) لغرف العمليات.'
      }
    }
  ];

  function estimateBeds(orBeds, icuBeds) {
    var a = Math.max(0, Math.min(700, Math.round(Number(orBeds) || 0)));
    var b = Math.max(0, Math.min(700, Math.round(Number(icuBeds) || 0)));
    var usd = 269500;
    return {
      a: a,
      b: b,
      water: Math.round(((a * 254) + (b * 67)) * 1.6 * 9.971),
      cost: Math.round(((a * 254) + (b * 65)) * 2.5 * usd),
      hours: Math.round(((a * 254) + (b * 67)) * 1.7 * 2.2 * 7.1 / 60)
    };
  }

  function normWord(w) {
    if (!w) return '';
    w = w.replace(/\u200c/g, ' ')
      .replace(/[يئ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ة/g, 'ه')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ؤ/g, 'و')
      .replace(/\u0640/g, '');
    if (w === 'centres' || w === 'centers') return 'center';
    if (w === 'surgeries') return 'surgery';
    if (w === 'licences' || w === 'licenses' || w === 'licence') return 'license';
    if (/^[a-z]+$/.test(w) && w.length > 4) {
      if (w.slice(-3) === 'ies') w = w.slice(0, -3) + 'y';
      else if (w.slice(-2) === 'es' && !/(ses|xes|zes|ches|shes)$/.test(w)) w = w.slice(0, -1);
      else if (w.slice(-1) === 's' && w.slice(-2) !== 'ss') w = w.slice(0, -1);
    }
    var faSuf = ['هایمان', 'هایتان', 'هایشان', 'هایی', 'های', 'ها', 'مان', 'تان', 'شان', 'ایه', 'ای', 'اش', 'ات', 'ام'];
    if (/^(قیمت|تفاوت|سایز|حجم|کاربرد|گارانتی|وارانتی|نصب|عمر|جنس|مدل|کد|ابعاد|تعداد|وزن|ظرفیت)ش$/.test(w)) {
      w = w.slice(0, -1);
    }
    for (var i = 0; i < faSuf.length; i++) {
      var s = faSuf[i];
      if (w.length - s.length >= 3 && w.slice(-s.length) === s) {
        w = w.slice(0, -s.length);
        break;
      }
    }
    return w;
  }

  function tokens(s, keepStop) {
    var raw = String(s || '').toLowerCase()
      .replace(/\u200c/g, ' ')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .split(/\s+/);
    var out = [];
    raw.forEach(function (w) {
      if (w.length <= 1) return;
      var nw = normWord(w);
      if (nw.length <= 1) return;
      if (!keepStop && (STOP[w] || STOP[nw])) return;
      out.push(nw);
    });
    if (!out.length && !keepStop) return tokens(s, true);
    return out;
  }

  function expand(words) {
    var extra = [];
    var seen = {};
    words.forEach(function (w) { seen[w] = 1; });
    words.forEach(function (w) {
      SYN.forEach(function (group) {
        var normGroup = group.map(normWord);
        if (normGroup.indexOf(w) === -1) return;
        normGroup.forEach(function (alt) {
          if (!seen[alt]) { seen[alt] = 1; extra.push(alt); }
        });
      });
    });
    return extra;
  }

  var ADMIN_RULES_KEY = 'abadis_chat_admin_rules_v1';
  var ADMIN_SESSION_KEY = 'abadis_chat_admin_session_v1';
  var ADMIN_ACCOUNTS = {
    alireza: {
      id: 'alireza',
      nameFa: 'جناب آقای مهندس علیرضا حسنعلی (مدیرعامل)',
      nameEn: 'Eng. Alireza Hassanali (CEO)',
      hashes: { '1115f0b3': 1, '4ea96397': 1, 'b7d3d642': 1 }
    },
    navid: {
      id: 'navid',
      nameFa: 'جناب آقای مهندس نوید حسنعلی (معاونت بازرگانی و فروش)',
      nameEn: 'Eng. Navid Hassanali (VP Commercial & Sales)',
      hashes: { '410fb81f': 1, '413860af': 1, '00fa80be': 1 }
    }
  };

  function fnv1aHex(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 0x01000193) >>> 0 : ((h * 0x01000193) >>> 0);
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }

  function normDigits(s) {
    return String(s || '')
      .replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  }

  function loadAdminSession() {
    // A static page cannot treat a token built only from published script
    // constants as a login. Drop any stored proof and keep the session in memory.
    try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch (e) {}
    return null;
  }

  function saveAdminSession(acc) {
    state.adminUser = acc || null;
    try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch (e) {}
    if (state.kb) buildIndex();
  }

  function loadAdminRules() {
    try {
      var raw = localStorage.getItem(ADMIN_RULES_KEY);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {}
    return [];
  }

  function saveAdminRules(rules) {
    state.adminRules = rules || [];
    try {
      localStorage.setItem(ADMIN_RULES_KEY, JSON.stringify(state.adminRules));
    } catch (e) {}
    buildIndex();
  }

  function classifyAdminLogin(rawQuery) {
    var clean = normDigits(foldLetters(rawQuery))
      .replace(/[:|,،؛=\-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (/کیست|کیه|سابقه|سمت|مدیرعامل|معاون|بیوگرافی|معرفی|who|what|why|چیست|چطور|چگونه|[?؟]/.test(clean)) return null;
    var explicit = /(?:^|\s)(admin|login|ورود|ادمین|signin|sign-in)(?:\s|$)/i.test(clean);
    clean = clean.replace(/^(?:لطفا\s+|please\s+)?(?:admin|login|ورود|ادمین|کاربر|sign-in|signin)\s+/i, '').trim();
    var parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length < 2 || parts.length > 4) return null;
    var uRaw = parts[0].toLowerCase();
    var uid = null;
    if (uRaw === 'alireza' || uRaw === 'علیرضا' || uRaw === 'alirezahassanali') uid = 'alireza';
    else if (uRaw === 'navid' || uRaw === 'نوید' || uRaw === 'navidhassanali') uid = 'navid';
    if (!uid) return null;
    var nameWord = /^(حسنعلی|حسن|علی|hassanali|hassan|ali|مهندس|اقای|جناب|eng|mr|معاون|فروش|بازرگانی|مدیرعامل|هم|بنیانگذار)$/;
    var secretParts = parts.slice(1).filter(function (w) { return !nameWord.test(w.toLowerCase()); });
    if (!secretParts.length) return null;
    if (!explicit && !(parts.length === 2 && secretParts.length === 1)) return null;
    var pRaw = secretParts.join('').toLowerCase();
    if (pRaw.length < 3) return null;
    var acc = ADMIN_ACCOUNTS[uid];
    var h = fnv1aHex(uid + ':' + pRaw);
    if (acc && acc.hashes[h]) return { ok: acc };
    return { failed: true };
  }

  function getAdminChunks() {
    if (!state.adminUser) return [];
    var rules = state.adminRules || loadAdminRules();
    state.adminRules = rules;
    return rules.map(function (r, idx) {
      var textFa = 'نکته محلی همین مرورگر، نه قانون رسمی منتشرشده سایت (' + (r.author || 'ادمین') + '): ' + r.fact + (r.topic ? (' | موضوع مرتبط: ' + r.topic) : '');
      return {
        id: 'admin-override-' + (r.id || idx),
        section: 'admin-override',
        url: { fa: '/درباره-ما/', en: '/en/about-us/', ar: '/arabic/من-نحن/' },
        text: { fa: textFa, en: textFa, ar: textFa },
        keywords: (r.topic || '') + ' ' + (r.fact || '')
      };
    });
  }

  function foldLetters(s) {
    return String(s || '')
      .replace(/\u200c/g, ' ')
      .replace(/[يئ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ة/g, 'ه')
      .replace(/[أإآ]/g, 'ا')
      .trim();
  }

  function handleAdminCommand(rawQuery) {
    if (!state.adminUser) return false;
    var folded = foldLetters(rawQuery);
    var qLow = normDigits(folded).toLowerCase();

    if (/^(خروج ادمین|خروج از ادمین|بستن ادمین|logout|admin logout|exit admin)$/i.test(qLow)) {
      var prevName = state.adminUser.nameFa;
      saveAdminSession(null);
      addMsg('bot', fmtMd(' **خروج از حالت ادمین انجام شد.** (' + prevName + ')\nآموزش در این صفحه بسته شد. برای آموزش دوباره باید رمز همین بارگذاری صفحه را وارد کنید؛ نشانهٔ ورود در مرورگر ذخیره نمی‌شود.\nنکته‌های ذخیره‌شده در همین مرورگر برای فهرست ادمین می‌مانند و پس از خروج جایگزین پاسخ رسمی سایت برای بازدیدکننده نمی‌شوند. برای حذف، دوباره وارد شوید و `لیست اصلاحات` را ببینید.'));
      return true;
    }

    if (/^(لیست اصلاحات|لیست اموزش ها|لیست آموزش ها|اصلاحات ثبت شده|قوانین ادمین|admin list|list rules)$/i.test(qLow)) {
      var rules = state.adminRules || loadAdminRules();
      if (!rules.length) {
        addMsg('bot', fmtMd(' **هنوز اصلاحیه جدیدی در این مرورگر ثبت نشده است.**\n(اصلاحات پایه سال ۱۴۰۵ شامل ۱۶ سال سابقه مدیریتی مهندس نوید حسنعلی و آمار ۱٬۲۸۴ مرکز درمانی از قبل در هسته اصلی دانش‌نامه قفل شده‌اند.)\nبرای ثبت نکته جدید کافی است بنویسید: `اصلاح: متن صحیح...`'));
      } else {
        var lines = [' **فهرست اصلاحات و نکات ثبت‌شده توسط مدیران ارشد:**'];
        rules.forEach(function (r, i) {
          lines.push((i + 1) + '. **' + r.fact + '** *(ثبت توسط: ' + (r.author || 'ادمین') + (r.topic ? ' — در پاسخ به: «' + r.topic + '»' : '') + ')*');
        });
        lines.push('\nبرای حذف هر مورد بنویسید: `حذف اصلاح ۱` یا `حذف آخرین اصلاح`');
        addMsg('bot', fmtMd(lines.join('\n')));
      }
      return true;
    }

    var delMatch = qLow.match(/^(?:حذف اصلاح|پاک کردن اصلاح|delete rule)\s*(\d+|اخر|آخر)?$/i) || qLow.match(/^(حذف اخرین اصلاح|حذف آخرین اصلاح)$/);
    if (delMatch) {
      var rulesDel = (state.adminRules || loadAdminRules()).slice();
      if (!rulesDel.length) {
        addMsg('bot', fmtMd('موردی برای حذف وجود ندارد.'));
        return true;
      }
      var idxStr = delMatch[1];
      var removed = null;
      if (!idxStr || idxStr === 'اخر' || idxStr === 'آخر' || idxStr.indexOf('آخرین') !== -1 || idxStr.indexOf('اخرین') !== -1) {
        removed = rulesDel.pop();
      } else {
        var rIdx = parseInt(idxStr, 10) - 1;
        if (rIdx >= 0 && rIdx < rulesDel.length) removed = rulesDel.splice(rIdx, 1)[0];
      }
      if (removed) {
        saveAdminRules(rulesDel);
        addMsg('bot', fmtMd(' اصلاحیه زیر حذف شد:\n«' + removed.fact + '»'));
      } else {
        addMsg('bot', fmtMd('شماره اصلاحیه معتبر نیست. برای مشاهده شماره‌ها بنویسید: `لیست اصلاحات`'));
      }
      return true;
    }

    var explicitPrefix = /^(?:اصلاح(?:یه)?|یاد\s*بگیر|ياد\s*بگير|قانون|نکته|نكته|ثبت(?:\s*(?:نکته|نكته))?|درستش(?:\s*(?:اینه|اینه‌|اينه))?|همیشه\s*بگو|هميشه\s*بگو|teach|correct)\s*[:：\-]?\s*/i;
    var explicitRaw = String(rawQuery).match(explicitPrefix);
    var explicitMatch = explicitRaw || folded.match(/^(?:اصلاح|اصلاحیه|یاد بگیر|یادبگیر|قانون|نکته|ثبت نکته|ثبت|درستش اینه|درستش|همیشه بگو|teach|correct)\s*[:：\-]?\s*(.+)$/i);
    var isConversationalCorrection = !explicitMatch && (
      /^(نه[،,\s]|خیر[،,\s]|اشتباه|غلط|درست نیست|اینطور نیست|برعکس)/.test(qLow) ||
      /قبلا گفتی|قبلاً گفتی|چرا گفتی|ولی تو گفتی|سابقه.*داره ولی|نگو .+ بگو|به جای .+ بگو|اطلاعاتت قدیمی|بروز کن|به‌روز کن|تو شرکت ما نیست|در شرکت ما نیست|کارمند ما نیست|پاک کن|حذف کن|اینا کی هستن|این اسامی|از کجا میاری|وجود ندار|غلطه|اشتباهه|نباید بگی|فقط .+ هستن|اصلا تو شرکت|اصلاً تو شرکت/.test(qLow)
    ) && folded.length >= 8;

    if (explicitMatch || isConversationalCorrection) {
      var factText = '';
      if (explicitRaw) factText = String(rawQuery).slice(explicitRaw[0].length).trim();
      else if (explicitMatch) {
        var preOnly = folded.match(/^(?:اصلاح|اصلاحیه|یاد بگیر|یادبگیر|قانون|نکته|ثبت نکته|ثبت|درستش اینه|درستش|همیشه بگو|teach|correct)\s*[:：\-]?\s*/i);
        var lead = String(rawQuery).match(/^\s*/);
        factText = preOnly ? String(rawQuery).slice((lead ? lead[0].length : 0) + preOnly[0].length).trim() : String(rawQuery).trim();
      } else factText = String(rawQuery).trim();
      if (!factText) return false;
      var topicText = state.lastUserQuery || '';
      var currentRules = (state.adminRules || loadAdminRules()).slice();
      var newRule = {
        id: String(Date.now()),
        author: state.adminUser.nameFa,
        topic: topicText,
        fact: factText,
        ts: new Date().toISOString()
      };
      currentRules.push(newRule);
      saveAdminRules(currentRules);
      addMsg('bot', fmtMd(' **نکته در همین مرورگر ثبت شد** (' + state.adminUser.nameFa + '):\n«' + factText + '»\n\nاین نکته فقط تا وقتی این نشست ادمین باز است به پاسخ‌های همین صفحه اضافه می‌شود و قانون رسمی منتشرشده برای بازدیدکنندگان دیگر نیست. (فهرست: `لیست اصلاحات` | خروج: `خروج ادمین`)'));
      return true;
    }

    return false;
  }

  function collectDomChunks() {
    var extra = [];
    try {
      var mainEl = document.querySelector('main') || document.body;
      if (!mainEl) return extra;
      var pageUrl = window.location.pathname || '/';
      var members = mainEl.querySelectorAll('.member, .bdt-member-item');
      if (members && members.length) {
        var mLines = [];
        members.forEach(function (m) {
          var t = (m.textContent || '').replace(/\s+/g, ' ').trim();
          if (t && mLines.indexOf(t) === -1) mLines.push('• ' + t);
        });
        if (mLines.length) {
          extra.push({
            id: 'live-dom-team',
            section: 'company',
            url: { fa: pageUrl, en: pageUrl, ar: pageUrl },
            text: { fa: mLines.join('\n'), en: mLines.join('\n'), ar: mLines.join('\n') },
            keywords: 'تیم اجرایی کارشناس فروش مدیر اسامی اسم نام'
          });
        }
      }
      var secs = mainEl.querySelectorAll('section, article, .dealer-card, .prov-panel');
      secs.forEach(function (sec, idx) {
        if (sec.closest('#abadis-chatbot-root')) return;
        var raw = (sec.innerText || sec.textContent || '').replace(/\s+/g, ' ').trim();
        if (raw.length < 60 || raw.length > 3500) return;
        var h = sec.querySelector('h1, h2, h3, h4');
        var hTxt = h ? (h.textContent || '').replace(/\s+/g, ' ').trim() : '';
        var sid = sec.id ? ('#' + sec.id) : '';
        extra.push({
          id: 'live-dom-sec-' + idx,
          section: 'page',
          url: { fa: pageUrl + sid, en: pageUrl + sid, ar: pageUrl + sid },
          text: { fa: raw, en: raw, ar: raw },
          keywords: hTxt
        });
      });
    } catch (e) {}
    return extra;
  }

  function buildIndex() {
    var adminChunks = getAdminChunks();
    var baseChunks = (state.kb && state.kb.chunks) || [];
    var domChunks = collectDomChunks();
    var chunks = adminChunks.concat(baseChunks).concat(domChunks);
    var docs = [];
    var df = {};
    var total = 0;
    chunks.forEach(function (chunk) {
      var text = chunk.text || {};
      var toks = tokens([text.fa, text.en, text.ar, chunk.keywords].join('\n'));
      var kwToks = tokens(chunk.keywords || '');
      var kwSet = {};
      kwToks.forEach(function (w) { kwSet[w] = 1; });
      var tf = {};
      toks.forEach(function (w) { tf[w] = (tf[w] || 0) + 1; });
      kwToks.forEach(function (w) { tf[w] = (tf[w] || 0) + 2; });
      Object.keys(tf).forEach(function (w) { df[w] = (df[w] || 0) + 1; });
      var len = toks.length || 1;
      total += len;
      docs.push({ chunk: chunk, tf: tf, kwSet: kwSet, len: len });
    });
    index = { docs: docs, df: df, n: docs.length, avg: total / (docs.length || 1) };
  }

  function idf(term) {
    var n = index.df[term] || 0;
    return Math.log(1 + (index.n - n + 0.5) / (n + 0.5));
  }

  function bm25(doc, terms, weight) {
    var k1 = 1.2;
    var b = 0.75;
    var score = 0;
    terms.forEach(function (term) {
      var f = doc.tf[term] || 0;
      if (!f) return;
      var denom = f + k1 * (1 - b + b * doc.len / index.avg);
      score += idf(term) * (f * (k1 + 1) / denom) * weight;
    });
    return score;
  }

  var DEALER_PROVINCES = [
    { id: 'dealer-prov-fars', re: /فارس|شیراز|shiraz|\bfars\b/ },
    { id: 'dealer-prov-isfahan', re: /اصفهان|isfahan/ },
    { id: 'dealer-prov-tehran', re: /تهران|tehran/ },
    { id: 'dealer-prov-khuzestan', re: /خوزستان|اهواز|khuzestan|ahvaz/ },
    { id: 'dealer-prov-kerman', re: /کرمان|kerman/ },
    { id: 'dealer-prov-khorasan-razavi', re: /خراسان رضوی|مشهد|razavi|mashhad/ },
    { id: 'dealer-prov-east-az', re: /آذربایجان شرقی|تبریز|east azerbaijan|tabriz/ },
    { id: 'dealer-prov-west-az', re: /آذربایجان غربی|ارومیه|west azerbaijan|urmia/ },
    { id: 'dealer-prov-ardabil', re: /اردبیل|ardabil/ },
    { id: 'dealer-prov-alborz', re: /البرز|کرج|alborz|karaj/ },
    { id: 'dealer-prov-bushehr', re: /بوشهر|bushehr/ },
    { id: 'dealer-prov-chaharmahal', re: /چهارمحال|chaharmahal/ },
    { id: 'dealer-prov-semnan', re: /سمنان|semnan/ },
    { id: 'dealer-prov-sistan', re: /سیستان|بلوچستان|sistan/ },
    { id: 'dealer-prov-qazvin', re: /قزوین|qazvin/ },
    { id: 'dealer-prov-qom', re: /(?<![\u0621-\u064A\u067E\u0686\u0698\u06AF\u06A9])قم(?![\u0621-\u064A\u067E\u0686\u0698\u06AF\u06A9])|\bqom\b/ },
    { id: 'dealer-prov-kermanshah', re: /کرمانشاه|kermanshah/ },
    { id: 'dealer-prov-kohgiluyeh', re: /کهگیلویه|kohgiluyeh/ },
    { id: 'dealer-prov-gilan', re: /گیلان|رشت|gilan|rasht/ },
    { id: 'dealer-prov-mazandaran', re: /مازندران|ساری|mazandaran|sari/ },
    { id: 'dealer-prov-markazi', re: /مرکزی|اراک|markazi|arak/ },
    { id: 'dealer-prov-hamadan', re: /همدان|hamadan|hamedan/ },
    { id: 'dealer-prov-yazd', re: /یزد|yazd/ },
    { id: 'dealer-prov-zanjan', re: /زنجان|zanjan/ },
    { id: 'dealer-prov-golestan', re: /گلستان|گرگان|golestan|gorgan/ },
    { id: 'dealer-prov-ilam', re: /ایلام|ilam/ },
    { id: 'dealer-prov-north-khorasan', re: /خراسان شمالی|north khorasan/ },
    { id: 'dealer-prov-south-khorasan', re: /خراسان جنوبی|south khorasan/ },
    { id: 'dealer-prov-lorestan', re: /لرستان|خرم آباد|lorestan/ },
    { id: 'dealer-prov-kurdistan', re: /کردستان|سنندج|kurdistan|sanandaj/ },
    { id: 'dealer-prov-hormozgan', re: /هرمزگان|هرمزغان|hormozgan/ }
  ];

  function dealerProvinceId(qRaw) {
    var found = '';
    DEALER_PROVINCES.forEach(function (row) {
      if (!found && row.re.test(qRaw)) found = row.id;
    });
    return found;
  }

  function asksOfficeHours(qRaw) {
    return /نوروز|تعطیل|ساعات کار|ساعت کار|اسفند|فروردین|nowruz|holiday|year-end|working hours|عيد النوروز|ساعات العمل|فروردين/.test(qRaw);
  }

  function asksSalesPhone(qRaw) {
    return /تلفن|شماره تماس|مرکز تماس|واتس|whatsapp|phone number|call centre|call center|رقم هاتف|رقم الهاتف|مركز الاتصال/.test(qRaw);
  }

  function searchRanked(query, limit) {
    if (!index) return [];
    var q = tokens(query);
    if (!q.length) return [];
    var extra = expand(q);
    var qRaw = String(query || '').toLowerCase()
      .replace(/\u200c/g, ' ')
      .replace(/[يئ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[أإآ]/g, 'ا');
    var asksPeopleOrNames = /اسم|اسامی|نام|کیه|کیست|چه کسانی|معرفی|کارشناس|کارشناسان|فروشنده|فروشندگان|تیم|اعضا|پرسنل|همکاران|مدیر|مدیران|مدیرعامل|رئیس|هیئت مدیره|معاون|سرپرست|حسابدار|انباردار|حسنعلی|کوکبی|محسن زاده|رعیتی|ناطقی|هاشمیان|تیموری|شرفی|رستمی|مهین دوست|احمدی|اخوان|پورحسن|ناصری|خلیلی|صالحی|قدیمی|تقوی|اسدالهی|فرهنگ|قائم پناه|seller|sales expert|sales team|account executive|who is|team|staff|ceo|manager/.test(qRaw);
    var asksSalesTeam = /فروش|بازرگانی|مشتریان|پیش فاکتور|پیشفاکتور|پشتیبانی|seller|sales|commercial|account executive/.test(qRaw);
    var asksDealers = /نماینده|نمایندگان|نمایندگی|عامل فروش|پخش|توزیع|استان|نیک طب|نیک منش|پردیس طب|کاراطب|قنبریان|جام جم|نائل|پویا طب|مصلحی|بوشهر درمان|محبوسی|رادمان تجهیز|الاسوندی|بهپود|ترابی|جهان درمان|حاج غنی|طبرستان|رضازاده|پاکان طبیب|هگمتان طب|مجیدی|بهسان تجهیز|رفیعی|اصفهان|شیراز|فارس|اهواز|خوزستان|تبریز|آذربایجان|اردبیل|مشهد|خراسان|کرمان|یزد|همدان|مازندران|اراک|مرکزی|بوشهر|گیلان|زنجان|قزوین|کردستان|هرمزگان|سیستان|dealer|distributor|representative|province/.test(qRaw);
    var asksPartners = /شریک|شرکا|شرکای تجاری|عضویت|انجمن|اتحادیه|اتاق بازرگانی|پارک فناوری|آمدال|ویراکام|گوهران|نادین|مهندسین مشاور فیلتر|ابزار درمان پرشیا|gulf innovation|goharan|virakam|تاریخچه|پیشینه|partner|membership/.test(qRaw);
    var asksExplicitNews = /خبر|اخبار|مصاحبه|نمایشگاه|کنگره|ایران هلث|ایران کلین|ایران مد|تا ثریا|عصر خانواده|تمپا|فارس|رادیو|رویداد|وبینار|news|interview|exhibition|congress/.test(qRaw);
    var asksFoundersOrStats = /نوید حسنعلی|علیرضا حسنعلی|ابوالفضل حسنعلی|میلاد پورحسن|سابقه مدیریتی|چند سال سابقه|۱۳ سال|13 سال|۱۶ سال|16 سال|بنیانگذار|هم بنیانگذار|چند بیمارستان|چند مرکز درمانی|تعداد بیمارستان|تعداد مراکز/.test(qRaw);

    var scored = [];
    index.docs.forEach(function (doc) {
      var text = doc.chunk.text || {};
      var langText = text[state.lang] || '';
      var fa = text.fa || '';
      var headToks = tokens((langText.split('\n')[0] || '') + ' ' + (fa.split('\n')[0] || ''));
      var headSet = {};
      headToks.forEach(function (w) { headSet[w] = 1; });
      var score = bm25(doc, q, 2.5) + bm25(doc, extra, 0.9);
      var headHits = 0;
      var docHits = 0;
      q.forEach(function (word) {
        if (doc.tf[word]) docHits += 1;
        if (doc.kwSet && doc.kwSet[word]) score += 5;
        if (headSet[word]) {
          headHits += 1;
          score += 4;
        }
      });
      if (q.length >= 2 && docHits === q.length) score += 8;
      if (q.length >= 2 && headHits === q.length) {
        score += 8;
        if (doc.chunk.section === 'faq' && !asksPeopleOrNames && !asksDealers) score += 4;
      }
      if ((qRaw.indexOf('اتاق عمل') !== -1 || qRaw.indexOf('مایعات بالا') !== -1 || qRaw.indexOf('حجم مایعات') !== -1 || qRaw.indexOf('جراحی') !== -1) && qRaw.indexOf('قیمت') === -1) {
        if (doc.chunk.id === 'sol-fluid' || doc.chunk.id === 'cat-canisters-liners') score += 28;
      }
      if (asksPeopleOrNames && !asksDealers) {
        if (doc.chunk.id === 'sales-experts-team' && asksSalesTeam) score += 55;
        else if (doc.chunk.id === 'executive-team-full') score += 45;
        else if (doc.chunk.id === 'sales-experts-team') score += 35;
        if (doc.chunk.id === 'faq-17' && !/مراحل خرید|چطور بخرم/.test(qRaw)) score -= 25;
      }
      var namedDealer = dealerProvinceId(qRaw);
      var asksAllDealers = /همه نمایند|لیست نمایند|فهرست نمایند|تمام نمایند|all dealers|all representatives|list of dealers|قائمة الممثلين|كل الممثل/.test(qRaw);
      if (namedDealer && !asksAllDealers) {
        if (doc.chunk.id === namedDealer) score += 160;
      } else if (asksDealers) {
        if (doc.chunk.id === 'dealers-directory-all') score += 55;
      }
      if (asksOfficeHours(qRaw) && doc.chunk.id === 'office-hours') score += 160;
      else if (asksSalesPhone(qRaw) && !namedDealer && doc.chunk.id === 'contact') score += 160;
      if (asksPartners) {
        if (doc.chunk.id === 'partners-and-memberships') score += 48;
      }
      if (/تاریخچه|داستان ابادیس|خط زمانی|تایم لاین|سال تاسیس|1396|1397|1399|1400|1401|1402|1403|1404|1405|۱۳۹۶|۱۳۹۷|۱۳۹۹|۱۴۰۰|۱۴۰۱|۱۴۰۲|۱۴۰۳|۱۴۰۴|۱۴۰۵|عراق|عمان|فیلتر متخلخل/.test(qRaw)) {
        if (doc.chunk.id === 'boss-abadis-timeline-1396-1405') score += 52;
      }
      if (/1410|۱۴۱۰|موتور رشد|سه موتور|برنامه پنج ساله|پنج ساله سوم|۷۰ درصد|70 درصد|افق توسعه/.test(qRaw)) {
        if (doc.chunk.id === 'boss-strategic-vision-1410-and-growth-engines') score += 55;
      }
      if (/برند بوک|هویت بصری|کد رنگی|رنگ سازمانی|فونت|کلمه|ایران سنس|پیام گستر|crm|بازی ده سالگی|کمپین ده سالگی|تجارب ما|mbti/.test(qRaw)) {
        if (doc.chunk.id === 'boss-brand-book-identity-crm-game') score += 55;
      }
      if (/لیست مقالات|همه مقالات|فهرست مقالات|عنوان مقالات|مقالات سایت|چند مقاله/.test(qRaw)) {
        if (doc.chunk.id === 'site-articles-archive') score += 55;
      }
      if (/لیست اخبار|همه اخبار|فهرست اخبار|آخرین اخبار|اخبار سایت|رویدادهای ابادیس/.test(qRaw)) {
        if (doc.chunk.id === 'site-news-archive') score += 55;
      }
      if (/بیمارستان های|مراکز درمانی|مراکز جراحی|کدام بیمارستان/.test(qRaw) && doc.chunk.id.indexOf('hospitals-province-') === 0) {
        score += 35;
      }
      if (doc.chunk.section === 'admin-override' && docHits >= 1) {
        score += 160;
      }
      var asksImpact = isStatsQuestion(qRaw);
      if (asksImpact && doc.chunk.id === 'canonical-1405-facts-and-disambiguations') score += 160;
      if (asksImpact && doc.chunk.id === 'company-impact-stats') score += 20;
      if (asksFoundersOrStats) {
        if (doc.chunk.id === 'canonical-1405-facts-and-disambiguations') score += 85;
        if (doc.chunk.id === 'executive-team-full') score += 75;
      }
      if (!asksExplicitNews && (doc.chunk.section === 'news' || doc.chunk.id.indexOf('news-item-') === 0)) {
        score -= 18;
      }
      if (score > 0) {
        scored.push({ chunk: doc.chunk, score: score });
      }
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var out = [];
    var seenIds = {};
    for (var i = 0; i < scored.length && out.length < (limit || 5); i++) {
      var cid = scored[i].chunk.id;
      if (!seenIds[cid]) {
        seenIds[cid] = 1;
        out.push(scored[i].chunk);
      }
    }
    return out;
  }

  function search(query) {
    var top = searchRanked(query, 1);
    return top.length ? top[0] : null;
  }

  function fmtMd(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function composeWarmLead(hit) {
    if (state.lang === 'en') {
      if (hit.section === 'faq') return 'Here is the exact answer based on Abadis Medical’s technical guide:\n';
      if (hit.section === 'catalog') return 'Here are the details on this Abadis product group:\n';
      if (hit.section === 'solutions') return 'Regarding this Abadis clinical solution:\n';
      if (hit.section === 'calculator') return 'Here is how our hospital savings calculator works:\n';
      return '';
    }
    if (state.lang === 'ar') {
      if (hit.section === 'faq') return 'إليك الإجابة الدقيقة وفق الدليل الفني لآباديس:\n';
      return '';
    }
    if (hit.section === 'faq') {
      var lines = (hit.text && hit.text.fa || '').split('\n');
      if (lines.length > 1) {
        return '**' + lines[0].trim() + '**\n' + lines.slice(1).join('\n').trim() + '\n\nاگر درباره جزئیات فنی یا نحوه سفارش سؤال دیگری دارید، در خدمتم.';
      }
    }
    if (hit.section === 'catalog') return 'خوشبختانه این محصول در سبد تولیدات دانش‌بنیان آبادیس قرار دارد:\n';
    if (hit.section === 'solutions') return 'در رویکرد راهکارمحور آبادیس، این حوزه به شکل زیر طراحی شده است:\n';
    return '';
  }

  function faqBody(hit) {
    var body = textOf(hit.text).trim();
    var parts = body.split(/\n+/);
    if (parts.length >= 2 && /[?؟]\s*$/.test(parts[0]) && parts[0].length < 240) {
      return parts.slice(1).join('\n').trim();
    }
    return body;
  }

  function synthesize(hit) {
    state.lastHit = hit;
    var summary = textOf(hit.summary);
    if (summary) {
      var summaryUrl = urlOf(hit.url);
      return answerFragment(summary, linkLine(summaryUrl, summaryUrl) + ctaLine());
    }
    if (hit.section === 'faq') {
      var faqUrl = urlOf(hit.url);
      return answerFragment(faqBody(hit), linkLine(faqUrl, faqUrl) + ctaLine());
    }
    var body = textOf(hit.text);
    if (body.length < 800) {
      var shortUrl = urlOf(hit.url);
      return answerFragment(body, linkLine(shortUrl, shortUrl) + ctaLine());
    }
    var lead = composeWarmLead(hit);
    var shown = body;
    var maxChars = (hit.id === 'dealers-directory-all' || hit.id === 'executive-team-full' || hit.id === 'sales-experts-team' || hit.id === 'site-news-archive' || hit.id === 'site-articles-archive' || hit.id === 'canonical-1405-facts-and-disambiguations' || hit.id.indexOf('boss-') === 0 || hit.id.indexOf('hospitals-province-') === 0 || hit.id.indexOf('page-') === 0) ? 2800 : 1600
    if (shown.length > maxChars) {
      shown = shown.slice(0, maxChars);
      var cut = Math.max(shown.lastIndexOf('.'), shown.lastIndexOf('؟'), shown.lastIndexOf('?'), shown.lastIndexOf('\n'));
      if (cut > 500) shown = shown.slice(0, cut + 1);
      else shown = shown.replace(/\s+\S*$/, '') + '…';
    }
    var tail = state.lang === 'en'
      ? '\n\nWould you like me to calculate your hospital’s annual savings or connect you with sales for a proforma invoice?'
      : state.lang === 'ar'
      ? '\n\nهل ترغب في حساب التوفير السنوي لمستشفاك أو طلب فاتورة أولية؟'
      : '\n\nاگر مایل باشید می‌توانم صرفه‌جویی سالانه مرکز درمانی شما را هم محاسبه کنم یا راهنمای دریافت پیش‌فاکتور را برایتان بفرستم.';
    var url = urlOf(hit.url);
    return answerFragment(lead + shown + tail, linkLine(url, url) + ctaLine());
  }

  function showQuickPrompts() {
    var prompts = state.lang === 'en' ? [
      { id: 'What products does Abadis manufacture?', en: 'All Products' },
      { id: 'How do we get a price quote and proforma?', en: 'Pricing & Quote' },
      { id: 'Why are closed-system disposable liners better than traditional glass bottles?', en: 'Closed vs Glass' },
      { id: 'Start Academy clinical interview', en: 'Academy Interview' }
    ] : state.lang === 'ar' ? [
      { id: 'ما هي منتجات آباديس؟', ar: 'جميع المنتجات' },
      { id: 'أسعار وسعات أكياس الشفط', ar: 'الأسعار والسعات' },
      { id: 'لماذا يتفوق نظام الشفط المغلق على القوارير الزجاجية؟', ar: 'المغلق مقابل الزجاجي' },
      { id: 'ابدأ مقابلة الأكاديمية', ar: 'مقابلة الأكاديمية' }
    ] : [
      { id: 'محصولات آبادیس چیست؟', fa: 'معرفی همه محصولات' },
      { id: 'قیمت و حجم‌های کیسه ساکشن چنده؟', fa: 'قیمت و پیش‌فاکتور' },
      { id: 'چرا ساکشن مدار بسته بهتر از شیشه‌ایه؟', fa: 'مقایسه با شیشه سنتی' },
      { id: 'شروع مصاحبه بالینی آکادمی', fa: 'مصاحبه بالینی آکادمی' }
    ];
    choiceEl.textContent = '';
    prompts.forEach(function (item) {
      var b = el('button', 'abadis-chat-choice');
      b.type = 'button';
      b.textContent = item[state.lang] || item.fa || item.en;
      b.addEventListener('click', function () { ask(item.id); });
      choiceEl.appendChild(b);
    });
  }

  function startQuiz(stepIndex) {
    state.quizStep = stepIndex;
    var step = ACADEMY_QUIZ[stepIndex];
    if (!step) {
      state.quizStep = null;
      return;
    }
    var msg = esc(textOf(step.q)).replace(/\n/g, '<br>');
    addMsg('bot', msg);
    choiceEl.textContent = '';
    step.options.forEach(function (opt) {
      var b = el('button', 'abadis-chat-choice');
      b.type = 'button';
      b.textContent = opt[state.lang] || opt.fa;
      b.addEventListener('click', function () {
        addMsg('user', esc(opt[state.lang] || opt.fa));
        if (opt.id !== step.correct) {
          addMsg('bot', esc(textOf(step.wrong)).replace(/\n/g, '<br>'));
          return;
        }
        var fb = esc(textOf(step.feedback)).replace(/\n/g, '<br>');
        addMsg('bot', fb);
        if (stepIndex + 1 < ACADEMY_QUIZ.length) {
          startQuiz(stepIndex + 1);
        } else {
          state.quizStep = null;
          showQuickPrompts();
        }
      });
      choiceEl.appendChild(b);
    });
  }

  function isStatsQuestion(q) {
    var s = String(q || '');
    if (/نمایند|پخش|توزیع|dealer|distributor|representative|agent|استان|شیراز|اصفهان|تبریز|مشهد|اهواز|کرمان|یزد|رشت|گیلان|مازندران|محصول|کیسه|ساکشن|فیلتر|تیوب|مخزن|کاتالوگ|catalog|liner|canister|product/.test(s)) return false;
    var water = (/صرفه\s*جویی/.test(s) && /اب|لیتر|water/.test(s)) || /میلیون لیتر|۱۲ میلیون|12 million|water sav/.test(s);
    var figures = /امار|آمار|رضایت|خرابی|data-impact|چند بیمارستان|چند مرکز|تعداد مرکز|تعداد بیمارستان|how many hospital|how many cent/.test(s);
    return !!(water || figures);
  }

  function conversationalReply(query) {
    var raw = String(query || '').trim();
    var q = raw.toLowerCase()
      .replace(/\u200c/g, ' ')
      .replace(/[يئ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ة/g, 'ه')
      .replace(/[أإآ]/g, 'ا')
      .replace(/[؟?!.,،؛]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    var numNorm = q.replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });

    // 00. Local admin notes apply only while this page's password session is open.
    var adminRulesNow = state.adminUser ? (state.adminRules || loadAdminRules()) : [];
    if (state.adminUser && adminRulesNow && adminRulesNow.length) {
      var qToks = tokens(raw);
      for (var arIdx = adminRulesNow.length - 1; arIdx >= 0; arIdx--) {
        var ar = adminRulesNow[arIdx];
        var arToks = tokens((ar.topic || '') + ' ' + (ar.fact || ''));
        var overlap = 0;
        qToks.forEach(function (wt) { if (arToks.indexOf(wt) !== -1) overlap++; });
        var ruleBlob = (ar.fact || '') + ' ' + (ar.topic || '');
        var people = [['نوید حسنعلی', 'نوید'], ['علیرضا حسنعلی', 'علیرضا'], ['ابوالفضل حسنعلی', 'ابوالفضل']];
        var nameHit = false;
        for (var pi = 0; pi < people.length; pi++) {
          if (q.indexOf(people[pi][0]) !== -1 && (ruleBlob.indexOf(people[pi][0]) !== -1 || ruleBlob.indexOf(people[pi][1]) !== -1)) {
            nameHit = true;
          }
        }
        if (nameHit || overlap >= 2 || (qToks.length === 1 && overlap === 1 && (ar.topic || '').indexOf(qToks[0]) !== -1)) {
          var teamName = state.lang === 'en' ? 'About the team' : state.lang === 'ar' ? 'عن الفريق' : 'آشنایی با تیم';
          var localNote = state.lang === 'en'
            ? 'Local note in this browser, not a published site fact:'
            : state.lang === 'ar'
            ? 'ملاحظة محلية في هذا المتصفح، وليست حقيقة منشورة في الموقع:'
            : 'نکته محلی همین مرورگر، نه واقعیت منتشرشده سایت:';
          addMsg('bot', fmtMd(localNote + '\n' + ar.fact) + linkLine(pageUrl('team'), teamName) + ctaLine());
          showQuickPrompts();
          return true;
        }
      }
    }

    // 0a-person. Direct canonical 1405 biographies for Founders & Senior Executives (prevents outdated 1401 news quotes)
    if (/نوید حسنعلی/.test(q) && !/مقاله|کنگره|عمان|تمپا/.test(q)) {
      var navidBio = state.lang === 'en'
        ? '**Eng. Navid Hassanali — Co-Founder & VP of Commercial and Sales at Abadis Medical Canisters:**\n• **Role:** VP of Commercial & Sales, Board Member, and Co-Founder of the knowledge-based company Abadis Medical Canisters (`abadis-med.com`), leading all sales, marketing, provincial dealer networks, and customer relations.\n• **Education & Experience:** B.Sc. in Biomedical Engineering (Bioelectric) with **over 16 years of continuous management experience in the medical device industry** (since 1389 / 2010).\n• **Key Milestones:** Obtained exclusive representation of Daiken Japan disposable suction liners in 1389 (2010), pioneered the clinical culture of closed-system disposable suction liners across Iranian hospitals, and co-founded **Abadis Medical Canisters** in **1396 (2017)** to launch national production in Iran.\n*(Note on older news archives: the "13 years of management experience" figure appeared in a Khordad 1401 / June 2022 news interview 4 years ago, which corresponds to 16+ years today in 1405/2026.)*'
        : '**مهندس نوید حسنعلی — معاونت بازرگانی و فروش و هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس:**\n• **سمت:** معاونت بازرگانی و فروش، عضو هیئت‌مدیره و هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس (`abadis-med.com`) و مسئول کل فعالیت‌های فروش، بازاریابی، شبکه نمایندگان و ارتباط با مشتریان.\n• **تحصیلات و سابقه مدیریتی:** کارشناس مهندسی پزشکی (گرایش بیوالکتریک) با **بیش از ۱۶ سال سابقه مدیریتی مستمر در حوزه تجهیزات پزشکی** (از سال ۱۳۸۹ تا ۱۴۰۵).\n• **دستاوردها و پیشینه:** اخذ نمایندگی انحصاری کیسه ساکشن یکبارمصرف از شرکت دایکن ژاپن در سال ۱۳۸۹، فرهنگ‌سازی گسترده استفاده از محصولات کنترل عفونت و کیسه‌های ساکشن یکبارمصرف در بیمارستان‌های کشور، و هم‌بنیان‌گذاری شرکت دانش‌بنیان «مخازن طبی آبادیس» در سال ۱۳۹۶ و راه‌اندازی خط تولید ملی کیسه ساکشن.\n• **توضیح درباره تفاوت عدد ۱۳ سال در آرشیو اخبار با ۱۶ سال فعلی:** عدد «۱۳ سال سابقه مدیریتی» مربوط به مصاحبه خبری خرداد سال ۱۴۰۱ (۴ سال پیش) در آرشیو اخبار سایت است که با گذشت زمان تا سال ۱۴۰۵ به **بیش از ۱۶ سال سابقه مدیریتی در حوزه تجهیزات پزشکی** (و حدود ۱۰ سال از تأسیس شرکت مخازن طبی آبادیس در سال ۱۳۹۶) رسیده است.';
      addMsg('bot', fmtMd(navidBio) + linkLine(pageUrl('team'), state.lang === 'en' ? 'About the team' : state.lang === 'ar' ? 'عن الفريق' : 'آشنایی با تیم') + ctaLine());
      showQuickPrompts();
      return true;
    }
    if (/علیرضا حسنعلی/.test(q) && !/مقاله|کنگره|عمان|تمپا/.test(q)) {
      var alirezaBio = state.lang === 'en'
        ? '**Eng. Alireza Hassanali — CEO & Co-Founder of Abadis Medical Canisters:**\n• **Role:** Chief Executive Officer (CEO), Board Member, and Co-Founder of the knowledge-based company Abadis Medical Canisters (`abadis-med.com`).\n• **Background & Leadership:** Co-founded Abadis Medical Canisters in **1396 (2017)** building on the parent group Persia Medical Instruments (founded in **1385 / 2006**) and exclusive Daiken Japan representation (**1389 / 2010**).\n• **Research & Strategic Focus:** Author of scientific and international conference papers on Business Intelligence (BI) for liquidity and production planning in medical device manufacturing and Green Governance in hospital waste and water reduction; leads Abadis’s 3rd Five-Year Strategic Plan toward 1410.'
        : '**مهندس علیرضا حسنعلی — مدیرعامل و هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس:**\n• **سمت:** مدیرعامل، عضو هیئت‌مدیره و هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس (`abadis-med.com`).\n• **پیشینه و راهبری:** هم‌بنیان‌گذاری شرکت دانش‌بنیان مخازن طبی آبادیس در سال ۱۳۹۶ (با پشتوانه دو دهه فعالیت مجموعه مادر «ابزار درمان پرشیا» از سال ۱۳۸۵ و فعالیت تخصصی در حوزه کیسه ساکشن از سال ۱۳۸۹) و هدایت شرکت به جایگاه بزرگ‌ترین تولیدکننده کیسه ساکشن یکبارمصرف و اولین تولیدکننده فیلترهای قطع‌کننده جریان در ایران (همراه با ۱٬۲۸۴ مرکز درمانی فعال در سراسر کشور).\n• **فعالیت‌های علمی و راهبردی:** پژوهشگر و نویسنده مقالات علمی و کنفرانسی در زمینه «طراحی سیستم‌های هوش تجاری (BI) برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی» و «حکمرانی سبز و نوآوری پایدار در کاهش مصرف آب و پسماند بیمارستانی»، و طراح سند چشم‌انداز راهبردی ۱۴۱۰ آبادیس.';
      addMsg('bot', fmtMd(alirezaBio) + linkLine(pageUrl('team'), state.lang === 'en' ? 'About the team' : state.lang === 'ar' ? 'عن الفريق' : 'آشنایی با تیم') + ctaLine());
      showQuickPrompts();
      return true;
    }
    if (/ابوالفضل حسنعلی/.test(q) && /کیه|کیست|بیوگرافی|معرفی|سمت|رئیس/.test(q)) {
      var abolfazlBio = state.lang === 'en'
        ? '**Mr. Abolfazl Hassanali — Chairman of the Board at Abadis Medical Canisters:**\n• **Role:** Chairman of the Board of Directors at the knowledge-based company Abadis Medical Canisters (`abadis-med.com`), overseeing corporate governance, sustainable development, and social responsibility initiatives including the Save Zagros campaign.'
        : '**جناب آقای ابوالفضل حسنعلی — رئیس هیئت‌مدیره شرکت دانش‌بنیان مخازن طبی آبادیس:**\n• **سمت:** رئیس هیئت‌مدیره شرکت دانش‌بنیان مخازن طبی آبادیس (`abadis-med.com`).\n• **محور فعالیت‌ها:** راهبری کلان هیئت‌مدیره، توسعه پایدار، حمایت از تولید دانش‌بنیان و پیشبرد مسئولیت‌های اجتماعی و انسان‌دوستانه آبادیس (از جمله پویش «نجات زاگرس» و کاشت بیش از ۲٬۰۰۰ نهال بلوط به نام مراکز درمانی همراه).';
      addMsg('bot', fmtMd(abolfazlBio) + linkLine(pageUrl('team'), state.lang === 'en' ? 'About the team' : state.lang === 'ar' ? 'عن الفريق' : 'آشنایی با تیم') + ctaLine());
      showQuickPrompts();
      return true;
    }

    // 0a. Direct authoritative answers for Sales Experts, Executive Team & Provincial Dealers
    var hasAdminRules = !!(state.adminUser && state.adminRules && state.adminRules.length > 0);
    var isAnalyticalQ = /از کجا|غیر از|چرا|کیست|کیه|لیست پرسنل|کیا رو|چند نفر/.test(q);
    if (!hasAdminRules && (state.cutoff || !isAnalyticalQ)) {
      if (/کارشناس.*فروش|کارشناسان.*فروش|اسامی.*فروش|تیم فروش|نفرات فروش|همکاران فروش|بخش فروش کی|واحد فروش کی|sales expert|sales team|account executive/.test(q)) {
        var salesHit = findChunk('sales-experts-team');
        if (salesHit) { addMsg('bot', synthesize(salesHit)); showQuickPrompts(); return true; }
      }
      if (/اعضای هیئت مدیره|تیم اجرایی|لیست پرسنل|پرسنل شرکت|کیا رو در شرکت|مدیران ابادیس|مدیران شرکت|اسامی مدیران|مدیرعامل کی|رئیس هیئت مدیره|معاون بازرگانی|executive team|board of directors|who is the ceo/.test(q)) {
        var execHit = findChunk('executive-team-full');
        if (execHit) { addMsg('bot', synthesize(execHit)); showQuickPrompts(); return true; }
      }
    }

    // 0. Multi-turn conversational follow-ups
    if (/^(بیشتر توضیح بده|بیشتر بگو|جزئیات بیشتر|توضیح بیشتر|ادامه بده|tell me more|more details|explain more)$/.test(q) && state.lastHit) {
      var fullBody = textOf(state.lastHit.text);
      var fUrl = urlOf(state.lastHit.url);
      addMsg('bot', fmtMd(fullBody) + linkLine(fUrl, fUrl) + ctaLine());
      return true;
    }
    if (/^(چطور سفارش بدم|چگونه سفارش دهم|نحوه سفارش|نحوه خرید|چطور بخرم|شرایط خرید|سفارش خرید|how to order|how do i buy|how to buy)$/.test(q)) {
      var ordHit = findChunk('pricing-and-ordering') || findChunk('flow-tender');
      if (ordHit) { addMsg('bot', synthesize(ordHit)); return true; }
    }

    if (/کارتن|بسته بندی|بستهبندی|carton|per box|how many in a box/.test(q) && !/وسیله نقلیه|خاور|وانت|نیسان|کامیون/.test(q)) {
      var cartTxt = state.lang === 'en'
        ? '**Abadis Carton Packaging & Dimensions:**\n• **Disposable Suction Liners (1 L, 2 L, 3 L):** **45 liners per carton** (liners with a mechanical filter: **30 per carton**).\n• **Suction Tubes (CH25, CH30, CH35):** **100 tubes per carton**.\n• **Carton Dimensions:** 1 L & 2 L: 57.5 × 42.5 × 44 cm | 3 L: 49 × 49 × 49 cm | Suction tube: 59 × 44.5 × 43.5 cm.'
        : state.lang === 'ar'
        ? '**تعبئة وأبعاد كراتين منتجات آباديس:**\n• **أكياس الشفط ذات الاستعمال الواحد (١، ٢، ٣ لتر):** **٤٥ كيسًا في كل كرتون** (الكيس بفلتر ميكانيكي: ٣٠ في الكرتون).\n• **أنابيب الشفط (CH25، CH30، CH35):** **١٠٠ أنبوب في الكرتون**.'
        : '**تعداد در کارتن و ابعاد بسته‌بندی محصولات آبادیس:**\n• **کیسه ساکشن یکبارمصرف (۱، ۲ و ۳ لیتری):** در هر کارتن **۴۵ عدد** قرار دارد (مدل دارای فیلتر مکانیکی: **۳۰ عدد** در کارتن).\n• **ساکشن تیوب (CH25، CH30، CH35):** در هر کارتن **۱۰۰ عدد** قرار دارد.\n• **ابعاد کارتن‌ها:** کیسه ۱ و ۲ لیتری: ۴۴×۴۲٫۵×۵۷٫۵ سانتی‌متر | کیسه ۳ لیتری: ۴۹×۴۹×۴۹ سانتی‌متر | ساکشن تیوب: ۴۳٫۵×۴۴٫۵×۵۹ سانتی‌متر.';
      var faqName = state.lang === 'en' ? 'FAQ' : state.lang === 'ar' ? 'الأسئلة الشائعة' : 'پرسش‌های متداول';
      addMsg('bot', fmtMd(cartTxt) + linkLine(pageUrl('faq'), faqName) + ctaLine());
      return true;
    }

    // 1. Academy interview only — not a bare «امتحان…»
    if (/مصاحبه بالینی|مصاحبه اکادمی|clinical interview|academy interview|شروع مصاحبه بالینی|مقابله الاکادیم|ابدا مقابله/.test(q) || /مصاحبه.*اکادمی|اکادمی.*مصاحبه|interview.*academy|academy.*interview/.test(q)) {
      startQuiz(0);
      return true;
    }

    if (/کیسه ۲ لیتری برای icu|کیسه 2 لیتری برای icu|2 litre liner for icu|2 liter liner for icu|کیس ٢ لتر|کیس 2 لتر|كيس ٢ لتر/.test(q)) {
      var icuTxt = state.lang === 'en'
        ? 'The 2 litre Abadis liner is the size for ICU/CCU, endoscopy, gastroenterology, and emergency. The 1 litre liner is for ambulance and dental use, and the 3 litre liner is for the operating room (connectable in series). I can open the practical savings dial next, or you can give OR beds and ICU beds separately.'
        : state.lang === 'ar'
        ? 'كيس ٢ لتر من آباديس مناسب للعناية المركزة وCCU والتنظير والجهاز الهضمي والطوارئ. سعة ١ لتر للإسعاف والأسنان، و٣ لتر لغرفة العمليات مع الربط المتسلسل. يمكن فتح حاسبة التوفير العملية، أو ذكر أسرّة العمليات وأسرّة العناية كلًا على حدة.'
        : 'کیسه ۲ لیتری آبادیس برای ICU/CCU، آندوسکوپی، گوارش و اورژانس است. کیسه ۱ لیتری برای آمبولانس و دندانپزشکی است و کیسه ۳ لیتری برای اتاق عمل (با اتصال سری). اگر بخواهید، محاسبه‌گر عملی را باز کنید یا تعداد تخت اتاق عمل و تخت ICU را جدا بنویسید.';
      var dialName = state.lang === 'en' ? 'Practical savings dial' : state.lang === 'ar' ? 'حاسبة التوفير العملية' : 'محاسبه‌گر عملی';
      addMsg('bot', fmtMd(icuTxt) + linkLine(dialUrl(), dialName) + ctaLine());
      showQuickPrompts();
      return true;
    }

    if (/کارخانه سه بعدی|بازدید سه بعدی کارخانه|نمای سه بعدی کارخانه|3d factory|factory tour|المصنع ثلاثی|المصنع ثلاثي|جولة المصنع/.test(q)) {
      var facName = state.lang === 'en' ? '3D factory tour' : state.lang === 'ar' ? 'جولة المصنع ثلاثية الأبعاد' : 'بازدید سه‌بعدی کارخانه';
      var facTxt = state.lang === 'en'
        ? 'The 3D factory tour is on the homepage. Open it by name below.'
        : state.lang === 'ar'
        ? 'جولة المصنع ثلاثية الأبعاد على الصفحة الرئيسية. افتحوها بالاسم أدناه.'
        : 'بازدید سه‌بعدی کارخانه روی صفحه نخست است. از نام زیر بازش کنید.';
      addMsg('bot', fmtMd(facTxt) + linkLine(pageUrl('factory'), facName) + ctaLine());
      return true;
    }
    if (/نمای سه بعدی کیسه|کیسه سه بعدی|3d (bag|liner|viewer)|bag-3d|المشاهد ثلاثی|المشاهد ثلاثي|کات.?اوی|cutaway/.test(q)) {
      var bagName = state.lang === 'en' ? '3D suction liner viewer' : state.lang === 'ar' ? 'عارض كيس الشفط ثلاثي الأبعاد' : 'نمای سه‌بعدی کیسه ساکشن';
      var bagTxt = state.lang === 'en'
        ? 'The 3D suction liner viewer is on the suction bag page.'
        : state.lang === 'ar'
        ? 'عارض كيس الشفط ثلاثي الأبعاد في صفحة كيس الشفط.'
        : 'نمای سه‌بعدی کیسه ساکشن در صفحه کیسه ساکشن است.';
      addMsg('bot', fmtMd(bagTxt) + linkLine(pageUrl('bag3d'), bagName) + ctaLine());
      return true;
    }
    if (/نقشه خانواده سبز|خانواده سبز|green family|خریطه العایله الخضراء|green-family/.test(q)) {
      var mapName = state.lang === 'en' ? 'Green family map' : state.lang === 'ar' ? 'خريطة العائلة الخضراء' : 'نقشه خانواده سبز';
      var mapTxt = state.lang === 'en'
        ? 'The green-family map lists 1,242 hospitals and 42 surgery centres (1,284 centres in total).'
        : state.lang === 'ar'
        ? 'خريطة العائلة الخضراء تعرض ١٬٢٤٢ مستشفى و٤٢ مركز جراحة (المجموع ١٬٢٨٤ مركزاً).'
        : 'نقشه خانواده سبز ۱٬۲۴۲ بیمارستان و ۴۲ مرکز جراحی را نشان می‌دهد (جمع ۱٬۲۸۴ مرکز).';
      addMsg('bot', fmtMd(mapTxt) + linkLine(pageUrl('green'), mapName) + ctaLine());
      return true;
    }

    if (isStatsQuestion(q) && !/کیست|کیه|بیوگرافی/.test(q)) {
      var canonHit = findChunk('canonical-1405-facts-and-disambiguations');
      if (canonHit) {
        addMsg('bot', synthesize(canonHit));
        showQuickPrompts();
        return true;
      }
    }

    // 2. Bed-count savings: whole-word counts or OR+ICU phrasing. «beside the bed» is not a count.
    var bedSource = numNorm.replace(/\b(beside|bedside)\b/g, ' ');
    var hasBedWord = /\bbeds?\b/.test(bedSource) || /(^|[^\u0600-\u06FFa-z0-9_])(تخت|سریر|سرير)(?=$|[^\u0600-\u06FFa-z0-9_])/.test(bedSource);
    var hasOrPhrase = /اتاق عمل|اتاقعمل|operating room|سرير عمليات|غرفة العمليات|or beds|تخت اتاق عمل/.test(bedSource);
    var hasIcuPhrase = /\bicu\b|\bccu\b|مراقبت ویژه|عناية مركزة|عنایه|تخت icu|icu beds/.test(bedSource);
    var hasBedCount = hasBedWord && /\d+/.test(bedSource);
    if (hasBedCount || (hasOrPhrase && hasIcuPhrase) || /تخت اتاق عمل|تخت icu|or beds|icu beds/.test(bedSource)) {
      state.bedAsk = state.bedAsk || { or: null, icu: null };
      var nums = numNorm.match(/\d+/g) || [];
      var hasOr = /اتاق عمل|اتاقعمل|or bed|operating room|سرير عمليات|غرفة العمليات/.test(numNorm);
      var hasIcu = /icu|ccu|ویژه|مراقبت ویژه|عناية/.test(numNorm);
      var dialNameB = state.lang === 'en' ? 'Practical savings dial' : state.lang === 'ar' ? 'حاسبة التوفير العملية' : 'محاسبه‌گر عملی';
      function askBeds(which) {
        var msg = which === 'icu'
          ? (state.lang === 'en' ? 'How many ICU beds? I will not guess them from a total.' : state.lang === 'ar' ? 'كم سرير عناية مركزة؟ لا أخمّن العدد من الإجمالي.' : 'چند تخت ICU؟ از روی جمع تخت‌ها حدس نمی‌زنم.')
          : which === 'or'
          ? (state.lang === 'en' ? 'How many operating-room beds? I will not guess them from a total.' : state.lang === 'ar' ? 'كم سرير غرفة عمليات؟ لا أخمّن العدد من الإجمالي.' : 'چند تخت اتاق عمل؟ از روی جمع تخت‌ها حدس نمی‌زنم.')
          : (state.lang === 'en'
            ? 'Tell me operating-room beds and ICU beds separately, the same way the practical dial does. For example: 10 OR beds and 20 ICU beds. I will not invent a ratio from a total bed count.'
            : state.lang === 'ar'
            ? 'اذكروا أسرّة غرفة العمليات وأسرّة العناية المركزة كلًا على حدة، كما في الحاسبة العملية. مثال: ١٠ أسرّة عمليات و٢٠ سرير عناية. لا أستنتج نسبة من إجمالي الأسرّة.'
            : 'تعداد تخت اتاق عمل و تعداد تخت ICU را جدا بنویسید، مثل محاسبه‌گر عملی. مثلاً: ۱۰ تخت اتاق عمل و ۲۰ تخت ICU. از روی جمع تخت‌ها نسبتی نمی‌سازم.');
        addMsg('bot', fmtMd(msg) + linkLine(dialUrl(), dialNameB) + ctaLine());
      }
      function emitBeds(orB, icuB) {
        var br = estimateBeds(orB, icuB);
        state.bedAsk = { or: null, icu: null };
        var bedTxt = state.lang === 'en'
          ? ('For ' + fmt(br.a, 'en') + ' OR beds and ' + fmt(br.b, 'en') + ' ICU beds: switching to Abadis closed-system suction liners saves approximately ' + fmt(br.water, 'en') + ' litres of water, ' + fmt(br.cost, 'en') + ' toman in washing and disinfectant, and ' + fmt(br.hours, 'en') + ' staff hours a year. No CO₂ figure in this formula.')
          : state.lang === 'ar'
          ? ('لـ ' + fmt(br.a, 'ar') + ' سرير عمليات و' + fmt(br.b, 'ar') + ' سرير عناية مركزة: توفير يقارب ' + fmt(br.water, 'ar') + ' لتر ماء، و' + fmt(br.cost, 'ar') + ' تومان، و' + fmt(br.hours, 'ar') + ' ساعة من وقت الكادر سنويًا.')
          : ('برآورد صرفه‌جویی سالانه برای ' + fmt(br.a, 'fa') + ' تخت اتاق عمل و ' + fmt(br.b, 'fa') + ' تخت ICU:\n• آب: حدود ' + fmt(br.water, 'fa') + ' لیتر در سال\n• شست‌وشو و ضدعفونی: حدود ' + fmt(br.cost, 'fa') + ' تومان در سال\n• زمان کادر درمان: حدود ' + fmt(br.hours, 'fa') + ' ساعت در سال\n(فرمول محاسبه‌گر عملی؛ بدون CO₂ و بدون کیلوگرم پلاستیک).');
        addMsg('bot', fmtMd(bedTxt) + linkLine(dialUrl(), dialNameB) + ctaLine());
      }
      if (nums.length >= 2 && (hasOr || hasIcu)) {
        var orPos = numNorm.search(/اتاق عمل|اتاقعمل|or bed|operating room|سرير عمليات|غرفة العمليات/);
        var icuPos = numNorm.search(/icu|ccu|ویژه|مراقبت ویژه|عناية/);
        var orN = parseInt(nums[0], 10);
        var icuN = parseInt(nums[1], 10);
        if (orPos !== -1 && icuPos !== -1 && icuPos < orPos) {
          icuN = parseInt(nums[0], 10);
          orN = parseInt(nums[1], 10);
        }
        emitBeds(orN, icuN);
        return true;
      }
      if (nums.length === 1 && hasOr && !hasIcu) {
        state.bedAsk.or = parseInt(nums[0], 10);
        if (state.bedAsk.icu == null) { askBeds('icu'); return true; }
        emitBeds(state.bedAsk.or, state.bedAsk.icu);
        return true;
      }
      if (nums.length === 1 && hasIcu && !hasOr) {
        state.bedAsk.icu = parseInt(nums[0], 10);
        if (state.bedAsk.or == null) { askBeds('or'); return true; }
        emitBeds(state.bedAsk.or, state.bedAsk.icu);
        return true;
      }
      askBeds('both');
      return true;
    }

    // 3. Broad "What products does Abadis have?" overview
    if (/^(محصولات|محصولات ابادیس|محصولات شرکت|لیست محصولات|سبد محصولات|چه محصولاتی دارید|چه تولید میکنید|تولیدات ابادیس|all products|what products|product list|your products|ما هي منتجات|منتجات اباديس)$/.test(q) || (/محصولات/.test(q) && q.split(' ').length <= 4 && !/کد|قیمت|گارانتی|کارتن/.test(q)) || /what products|which products|product list|product catalogue|product catalog|products do you|products does|your products|all products/.test(q)) {
      var prodText = state.lang === 'en'
        ? 'Abadis groups its catalogue in eight categories:\n1. Disposable Suction Bag\n2. Suction Canister\n3. Stands & Holders\n4. Connectors\n5. Filter\n6. Suction Tube\n7. Oral Hygiene (suction toothbrush, oral swab, endotracheal-tube fixer)\n8. Other Products (regulator, PVA waste bag, disposable receiver)'
        : state.lang === 'ar'
        ? 'تجمع آباديس كتالوجها في ثماني فئات:\n١. أكياس الشفط ذات الاستخدام الواحد\n٢. علبة الشفط\n٣. الحوامل والمثبتات\n٤. الوصلات\n٥. الفلاتر\n٦. أنبوب الشفط\n٧. نظافة الفم (فرشاة الشفط، المسحة الفموية، مثبّت أنبوب القصبة)\n٨. منتجات أخرى (المنظّم، كيس نفايات PVA، وعاء التجميع)'
        : 'محصولات آبادیس در هشت گروه است:\n۱. کیسه ساکشن یکبار مصرف\n۲. مخزن ساکشن\n۳. پایه و نگهدارنده‌ها\n۴. اتصالات\n۵. فیلتر\n۶. ساکشن تیوب\n۷. بهداشت دهان (مسواک ساکشن، سواب دهانی، فیکسر لوله تراشه)\n۸. سایر محصولات (رگولاتور، کیسه زباله PVA، رسیور یکبار مصرف)';
      var prodName = state.lang === 'en' ? 'Product catalogue' : state.lang === 'ar' ? 'كتالوج المنتجات' : 'کاتالوگ محصولات';
      addMsg('bot', fmtMd(prodText) + linkLine(pageUrl('products'), prodName) + ctaLine());
      showQuickPrompts();
      return true;
    }

    if (/فلسفه راهکار|solutions philosophy|three solutions|سه راهکار|3 solutions|live solutions/.test(q)) {
      var phil = findChunk('solutions-philosophy');
      if (phil) { addMsg('bot', synthesize(phil)); showQuickPrompts(); return true; }
    }

    // 4. Greetings & Salutations (only when the message is primarily a greeting/small-talk, not a domain question starting with سلام)
    var domainWords = /اسم|اسامی|نام|کارشناس|فروشنده|تیم|مدیر|اعضا|پرسنل|شریک|شرکا|مقاله|اخبار|کیسه|مخزن|ساکشن|فیلتر|تیوب|رگولاتور|پودر|قیمت|خرید|فاکتور|کارتن|گارانتی|وارانتی|نصب|زاگرس|بلوط|مراکز|رضایت|امار|تاسیس|گواهی|مجوز|ایزو|imed|iso|فلسفه|راهکار|شیشه|تخت|عمل|جراحی|اینترنت|فیلترینگ|تلفن|شماره|ادرس|کارخانه|نمایند|کاتالوگ|اورولوژی|گوارش|زنان|بیهوشی|مسواک|تراشه|liner|canister|suction|filter|tube|price|quote|zagros|certificate|solution|glass|surgery|hospital|intranet|contact|address|catalog|dealer|شهاده|كيس|خزان|سعر|زاغروس|مستشفي/;
    if (!domainWords.test(q)) {
      if (/^(سلام|درود|وقت بخیر|صبح بخیر|عصر بخیر|شب بخیر|خسته نباشید|قوت اله|سلام علیکم|علیکم السلام|های|هلو|salam|salaam|hi|hello|hey|good morning|good afternoon|good evening|greetings|مرحبا|اهلا|أهلا|السلام علیکم|صباح الخیر|مساء الخیر)(\s|$)/.test(q)) {
        var greetTxt = state.lang === 'en'
          ? (state.mode === 'academy'
            ? 'Hello and welcome to Abadis Academy! How can I help you today? You can ask me anything about closed-system suction infection control, hydrophobic filters, gelling powder, or start the 3-step Clinical Interview.'
            : 'Hello and welcome to Abadis Medical! How can I help you today? Feel free to ask about choosing the right suction liner volume (1L, 2L, 3L) for your hospital ward, pricing and proforma invoices, or calculating your annual water and cost savings.')
          : state.lang === 'ar'
          ? 'أهلاً ومرحباً بكم في آباديس الطبية! كيف يمكنني مساعدتكم اليوم؟ اسألوا عن أكياس الشفط (١، ٢، ٣ لتر)، الحلول السريرية، الفاتورة الأولية، أو حساب التوفير السنوي للمستشفى.'
          : (state.mode === 'academy'
            ? 'سلام و وقت بخیر! خیلی خوش آمدید در بخش آکادمی آبادیس چطور می‌توانم کمکتان کنم؟ درباره مقایسه علمی ساکشن مدار بسته با شیشه‌های سنتی، فیلتر هیدروفوبیک و پودر جاذب هر سؤالی دارید بپرسید، یا اگر مایلید «مصاحبه بالینی آکادمی» را شروع کنیم.'
            : 'سلام و وقت بخیر! خیلی خوش آمدید چطور می‌توانم کمکتان کنم؟ اگر درباره انتخاب سایز کیسه ساکشن (۱، ۲ یا ۳ لیتری) و تجهیزات مناسب بخش درمانی‌تان، شرایط خرید و پیش‌فاکتور، یا محاسبه صرفه‌جویی سالانه بیمارستان سؤالی دارید در خدمتم.');
        addMsg('bot', fmtMd(greetTxt) + ctaLine());
        showQuickPrompts();
        return true;
      }

      if (/^(چطوری|حالت چطوره|خوبی|احوالت چطوره|چه خبر|خوب هستی|چطورین|how are you|how is it going|how are things|whats up|کیف حالک|كيف حالك|اخبارک)/.test(q)) {
        var howTxt = state.lang === 'en'
          ? 'I am doing great and ready to help! As Abadis Medical’s on-site assistant, I have the full product catalog, clinical solutions, calculator formulas, and FAQ loaded right here. What ward or product can I help you with today?'
          : state.lang === 'ar'
          ? 'بخير والحمد لله، وجاهز لخدمتكم! قاعدة معرفة آباديس الكاملة متوفرة لدي هنا. كيف يمكنني مساعدتكم اليوم؟'
          : 'ممنون از لطف شما، عالی هستم و آماده پاسخگویی! تمام اطلاعات محصولات، ۳ راهکار بالینی (مایعات، راه هوایی، پسماند)، محاسبه‌گر صرفه‌جویی و دانش‌نامه فنی آبادیس در هسته سایت آماده است. درباره کدام محصول یا بخش بیمارستانی سؤال دارید؟';
        addMsg('bot', fmtMd(howTxt));
        showQuickPrompts();
        return true;
      }

      if (/کی هستی|معرفی کن|چیکار میکنی|چه کاری بلدی|چه کمکی|مدل تو چیه|who are you|what are you|what can you do|من انت|ما دورک/.test(q) || (/(^|\s)(ربات|بات|هوش مصنوعی|chatbot|bot)(\s|$)/.test(q) && q.split(' ').length <= 3) || (/^(help|راهنمایی|کمک|مساعده)(\s|$)/.test(q) && q.split(' ').length <= 3)) {
        var whoTxt = state.lang === 'en'
          ? 'I am the **Abadis Medical Core AI Assistant** (Sales Advisor & Academy Assistant).\n• **Architecture:** 3-Tier Engine with a 100% self-contained On-Site Core (Tier 1) that runs inside the website without needing international internet or foreign CDNs, plus optional Domestic Iran LLM (Tier 2) and International API (Tier 3) hooks.\n• **Capabilities:** Product configuration (1L/2L/3L liners, canisters, tubes, filters, airway care), hospital savings calculations (water, cost, staff hours), clinical solution guidance, Academy interactive interviews, and technical FAQ support.'
          : state.lang === 'ar'
          ? 'أنا المساعد الذكي الأساسي لشركة خزانات آباديس الطبية (مستشار المبيعات والأكاديمية). أعمل عبر محرك محلي مدمج في نواة الموقع (الطبقة ١) يعمل ١٠٠٪ على الشبكة الوطنية دون حاجة لإنترنت دولي، وأقدم استشارات المنتجات، الحلول السريرية، حساب التوفير، والمقابلة التفاعلية للأكاديمية.'
          : 'من «دستیار هوشمند مشاور فروش و آکادمی آبادیس» هستم.\n• معماری پایدار در شبکه ملی اطلاعات: موتور اصلی من (لایه ۱) ۱۰۰٪ در هسته خود وب‌سایت آبادیس روی دانش‌نامه رسمی شرکت اجرا می‌شود و حتی در صورت قطع کامل اینترنت بین‌الملل بدون وقفه کار می‌کند (به همراه پشتیبانی از لایه ۲ مدل داخلی ایران و لایه ۳ بین‌المللی).\n• قابلیت‌ها: مشاوره انتخاب محصول و راهکار بالینی، محاسبه آنی صرفه‌جویی آب/هزینه/ساعت پرستاری برای بیمارستان شما، برگزاری مصاحبه تعاملی آکادمی، و پاسخ به ۲۹ پرسش فنی و بازرگانی.';
        addMsg('bot', fmtMd(whoTxt) + ctaLine());
        showQuickPrompts();
        return true;
      }

      if (/^(ممنون|مرسی|دمت گرم|تشکر|سپاس|سپاسگزارم|عالی|خسته نباشی|خداحافظ|فعلا|بدرود|thanks|thank you|thx|great|awesome|bye|goodbye|شکرا|شكرا|مع السلامه|جزاك)/.test(q)) {
        var thxTxt = state.lang === 'en'
          ? 'You’re very welcome! Whenever you need a proforma invoice, sample request, or technical support, our team is available at 021-92001017 or on WhatsApp (+989100145809).'
          : state.lang === 'ar'
          ? 'على الرحب والسعة! يسعدنا تواصلكم مع قسم المبيعات على الرقم 02192001017 أو عبر واتساب +989100145809.'
          : 'خواهش می‌کنم، خوشحالم که توانستم کمکتان کنم! هر زمان برای دریافت پیش‌فاکتور، درخواست نمونه یا مشاوره فنی نیاز به همراهی داشتید، کارشناسان فروش آبادیس با شماره ۰۲۱-۹۲۰۰۱۰۱۷ و واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹ در کنار شما هستند.';
        addMsg('bot', fmtMd(thxTxt) + ctaLine());
        return true;
      }
    }

    return false;
  }

  function topKbContext(query, hit) {
    var parts = [];
    var seen = {};
    var qNorm = String(query || '').toLowerCase().replace(/\u200c/g, ' ').replace(/[يئ]/g, 'ی').replace(/ك/g, 'ک');
    var wantsNews = /خبر|اخبار|مصاحبه|نمایشگاه|کنگره|ایران هلث|ایران کلین|ایران مد|تا ثریا|عصر خانواده|تمپا|فارس|رادیو|رویداد|وبینار|news|interview|exhibition|congress/.test(qNorm);
    var canon = findChunk('canonical-1405-facts-and-disambiguations');
    if (canon && canon.text && /نوید|علیرضا|ابوالفضل|حسنعلی|سابقه|بنیانگذار|چند سال|۱۳ سال|۱۶ سال|13|16|بیمارستان|مرکز درمانی|آمار|رضایت/.test(qNorm)) {
      parts.push(textOf(canon.text));
      seen[canon.id] = 1;
    }
    if (hit && hit.text && !seen[hit.id]) {
      parts.push(textOf(hit.text));
      seen[hit.id] = 1;
    }
    var ranked = searchRanked(query, 7);
    for (var i = 0; i < ranked.length && parts.length < 5; i++) {
      var c = ranked[i];
      if (!wantsNews && (c.section === 'news' || c.id.indexOf('news-item-') === 0) && parts.length >= 1) {
        continue;
      }
      if (!seen[c.id] && c.text) {
        seen[c.id] = 1;
        parts.push(textOf(c.text));
      }
    }
    return parts.join('\n---\n').slice(0, 4400);
  }

  function isRefusalText(txt) {
    return /نمی‌?توانم این اطلاعات|متأسفم،?\s*نمی‌?توانم|متاسفم،?\s*نمی‌?توانم|معذورم|اجازه ارائه|در متن مرجع اطلاعاتی|اطلاعاتی درباره.*وجود ندارد|در اطلاعات مرجع.*نیست|i cannot provide|i'm sorry, i can't|i am sorry, i cannot|unable to provide/i.test(txt || '');
  }

  var liveReq = null;
  var liveBubble = null;
  function abortLive() {
    var bubble = liveBubble;
    var req = liveReq;
    liveBubble = null;
    liveReq = null;
    if (req) {
      req.superseded = true;
      try { req.abort(); } catch (e) {}
    }
    if (bubble && bubble.parentNode) bubble.parentNode.removeChild(bubble);
  }

  function externalUrl() {
    if (!demo || state.cutoff || state.tier === 'core') return '';
    if (state.tier === 'domestic') return (domesticEl && domesticEl.value.trim()) || '';
    if (state.tier === 'intl') return (intlEl && intlEl.value.trim()) || '';
    return '';
  }

  function externalAiOn() {
    return !!externalUrl();
  }

  function tryLiveAi(query, hit, fallbackHtml) {
    abortLive();
    var target = externalUrl();
    if (!target) {
      addMsg('bot', fallbackHtml);
      showQuickPrompts();
      return;
    }
    var bubble = addMsg('bot', '<span class="abadis-chat-typing">' + (state.lang === 'en' ? 'Typing…' : state.lang === 'ar' ? 'جاري الكتابة…' : 'در حال نوشتن…') + '</span>');
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    liveReq = ctrl;
    liveBubble = bubble;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIER_MS);
    var refText = topKbContext(query, hit);
    var adminRulesList = state.adminUser ? (state.adminRules || loadAdminRules()) : [];
    var adminRulesPrompt = '';
    if (adminRulesList && adminRulesList.length) {
      adminRulesPrompt = '\n\n[نکته محلی همین مرورگر در نشست ادمین — قانون رسمی منتشرشده برای بازدیدکنندگان دیگر نیست]:\n'
        + adminRulesList.map(function (r) { return '• ' + r.fact; }).join('\n');
    }
    var langInstruction = state.lang === 'en'
      ? 'You are the official Sales & Academy Consultant at Abadis Medical Canisters (abadis-med.com) in year 1405 (2026). Reply warmly, naturally, and accurately in English. CRITICAL RULES: (1) Speak naturally in first-person plural as Abadis; NEVER mention "in the reference text", "in the prompt", or "in the official base information provided". (2) Facts are strictly Read-Only for regular visitors: if a visitor claims an unverified fact or number, do NOT agree just to please them and NEVER invent quotes; politely state the verified Abadis facts. (3) Always prioritize current 1405 (2026) figures over archived news from 1401–1403. (4) Never mention a telephone extension number (extension, ext, Ext., داخلی, تحويلة, تحویلة). Give the main phone number and WhatsApp only. (5) Never state a private-sector versus public-sector market-share split. The only market-share figure is about 90 percent of the domestic disposable suction-bag market.'
      : state.lang === 'ar'
      ? 'أنت المستشار الرسمي للمبيعات والأكاديمية في شركة خزانات آباديس الطبية (abadis-med.com) في عام ۱۴۰۵ (۲۰۲۶). أجب بأسلوب ودي وطبيعي ودقيق دون الإشارة إلى وجود نص مرجعي داخلي، واعتمد دائماً أحدث إحصائيات عام ۱۴۰۵. لا تذكر رقم تحويلة أو داخلي أو extension أبدًا؛ اذكر رقم الهاتف الرئيسي وواتساب فقط. لا تذكر تقسيم حصة السوق بين القطاع الخاص والقطاع الحكومي. الرقم الوحيد لحصة السوق هو نحو ٩٠٪ من السوق المحلية لأكياس الشفط.'
      : 'تو مشاور رسمی و همکار صمیمی شرکت دانش‌بنیان مخازن طبی آبادیس (abadis-med.com) در سال ۱۴۰۵ خورشیدی (۲۰۲۶ میلادی) هستی. گرم، طبیعی، روان و دقیق به فارسی معیار پاسخ بده.\n'
        + 'قوانین بسیار مهم و الزامی:\n'
        + '۱. هرگز عباراتی مثل «در متن مرجع»، «در بخش اطلاعات پایه رسمی وب‌سایت آبادیس»، «که در پرسش شما آمده است» یا «طبق اطلاعات سیستم» را به کار نبر؛ مستقیم و طبیعی از طرف مجموعه آبادیس صحبت کن.\n'
        + '۲. اطلاعات شرکت قفل‌شده و فقط‌خواندنی است: اگر کاربر عادی ادعا یا عدد نادرستی مطرح کرد، هرگز برای تایید حرف کاربر جمله‌ای را جعل نکن، بلکه با احترام واقعیت دقیق را توضیح بده.\n'
        + '۳. سال جاری ۱۴۰۵ است: همیشه آمار و اطلاعات به‌روز سال ۱۴۰۵ را ملاک قرار بده، نه اعداد قدیمی داخل آرشیو اخبار سال‌های ۱۴۰۱ تا ۱۴۰۳. (مثلاً مهندس نوید حسنعلی از سال ۱۳۸۹ با اخذ نمایندگی انحصاری دایکن ژاپن بیش از ۱۶ سال سابقه مدیریتی در حوزه تجهیزات پزشکی دارند و در سال ۱۳۹۶ شرکت دانش‌بنیان مخازن طبی آبادیس را هم‌بنیان‌گذاری کرده‌اند؛ عدد ۱۳ سال در مصاحبه خرداد ۱۴۰۱ مربوط به ۴ سال پیش بوده است).\n'
        + '۴. هرگز شماره داخلی، extension، Ext یا تحويلة را نگو. فقط شماره اصلی تلفن و واتس‌اپ را بگو.\n'
        + '۵. هرگز تفکیک سهم بازار خصوصی و دولتی را نگو. تنها رقم سهم بازار، حدود ۹۰ درصد بازار داخلی کیسه ساکشن است.';
    var sys = langInstruction
      + adminRulesPrompt
      + '\n\n[اطلاعات رسمی و به‌روز سال ۱۴۰۵ شرکت دانش‌بنیان مخازن طبی آبادیس]: '
      + 'هیئت‌مدیره و مدیران ارشد: ابوالفضل حسنعلی (رئیس هیئت مدیره)، مهندس علیرضا حسنعلی (مدیرعامل و هم‌بنیان‌گذار)، مهندس نوید حسنعلی (معاونت بازرگانی و فروش، عضو هیئت‌مدیره و هم‌بنیان‌گذار؛ کارشناس مهندسی پزشکی گرایش بیوالکتریک با بیش از ۱۶ سال سابقه مدیریتی در حوزه تجهیزات پزشکی از سال ۱۳۸۹ و هم‌بنیان‌گذار مخازن طبی آبادیس در سال ۱۳۹۶)، میلاد پورحسن (مشاور عالی مدیرعامل)، مژده مهین‌دوست (مدیر مالی)، محمدمهدی احمدی (مدیر کارخانه)، نازنین اخوان طباطبایی (مدیر حقوقی)، نازنین حسنعلی (مدیر روابط عمومی)، مائده ناصری (مدیر تضمین کیفیت)، علی‌سینا صالحی (مدیر IT). '
      + 'سرپرست تولید: مهران خلیلی. تیم فروش، بازرگانی و امور مشتریان (مطابق صفحه رسمی /about/#team): روژان کوکبی (کارشناس فروش و امور مشتریان)، امیر محسن‌زاده (کارشناس فروش و امور مشتریان)، محبوبه رعیتی (کارشناس فروش و امور مشتریان)، سونا هاشمیان (کارشناس فروش و امور مشتریان)، زهرا ناطقی (کارشناس فروش و امور مشتریان)، هلیا تیموری (کارشناس عملیات فروش)، نیلوفر شرفی (کارشناس ارشد تأمین و بازرگانی)، الهه رستمی (کارشناس بازرگانی). سایر همکاران تیم اجرایی: کیمیا قدیمی (کارشناس حسابداری)، امیرعرشیا تقوی (کارشناس نصب و خدمات فنی)، میثم اسدالهی (انباردار)، پوریا فرهنگ (تحصیلدار)، محمد قائم‌پناه (مسئول تحویل کالا). '
      + 'محصولات: کیسه ساکشن یکبارمصرف در ۳ سایز ۱، ۲ و ۳ لیتر (هر کارتن ۴۵ عدد، فیلتر مکانیکی ۳۰ عدد) با فیلتر هیدروفوبیک قطع‌کننده جریان و پودر جاذب؛ مخازن پلی‌کربنات نشکن؛ ساکشن تیوب CH25/CH30/CH35 (۱۰۰ عدد در کارتن)؛ مسواک ساکشن؛ فیکسر لوله تراشه؛ رگولاتور وکیوم VR-A1 و VR-B1؛ فیلتر آنتی‌باکتریال؛ ترولی سری تا ۴ مخزن (۱۲ لیتر). آمار رسمی سال ۱۴۰۵: ۱٬۲۸۴ مرکز درمانی فعال در سراسر کشور (۱٬۲۴۲ بیمارستان و ۴۲ مرکز جراحی در ۳۱ استان روی نقشه خانواده سبز)، ۱۱٬۱۱۲ کاربر، ۹۸.۹۹٪ رضایت، ۰.۰۰۱۸٪ خرابی، صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر آب. تأسیس شرکت آبادیس ۱۳۹۶ (۲۰۱۷) و پیشینه گروه مادر ابزار درمان پرشیا از ۱۳۸۵ و نمایندگی دایکن ژاپن از ۱۳۸۹. تلفن فروش: ۰۲۱-۲۲۲۱۸۹۱۰ و ۰۲۱-۹۲۰۰۱۰۱۷، واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹.'
      + (refText ? ('\n\n[جزئیات تکمیلی از صفحات وب‌سایت]:\n' + refText) : '')
      + (adminRulesList && adminRulesList.length ? ('\n\nنکته محلی نشست ادمین در همین مرورگر (پس از خروج، پاسخ رسمی سایت برمی‌گردد):\n' + adminRulesList.map(function (r) { return '• ' + r.fact; }).join('\n')) : '');

    var msgs = [{ role: 'system', content: sys }];
    state.history = state.history || [];
    var recent = state.history.slice(-4);
    recent.forEach(function (m) { msgs.push(m); });
    msgs.push({ role: 'user', content: query });

    var customUrl = target;

    var payload = {
      model: 'openai-fast',
      reasoning_effort: 'low',
      temperature: 0.25,
      messages: msgs
    };
    var headers = { 'Content-Type': 'application/json' };
    if (keyEl && keyEl.value.trim()) headers.Authorization = 'Bearer ' + keyEl.value.trim();

    var opts = { method: 'POST', headers: headers, body: JSON.stringify(payload) };
    if (ctrl) opts.signal = ctrl.signal;

    fetch(customUrl, opts).then(function (r) {
      if (ctrl && ctrl.superseded) return '';
      if (!r.ok) throw new Error('http');
      return r.text();
    }).then(function (raw) {
      if (ctrl && ctrl.superseded) return;
      clearTimeout(timer);
      if (liveReq === ctrl) liveReq = null;
      if (liveBubble === bubble) liveBubble = null;
      var txt = String(raw || '').trim();
      if (txt.charAt(0) === '{') {
        try {
          var j = JSON.parse(txt);
          if (j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) {
            txt = String(j.choices[0].message.content).trim();
          }
        } catch (e) {}
      }
      if (txt) {
        txt = stripExtensions(txt
          .replace(/در بخش «?اطلاعات پایه رسمی وب‌?سایت آبادیس»?(?: که در پرسش شما آمده است،?)?/g, 'بر اساس اطلاعات رسمی وب‌سایت آبادیس')
          .replace(/که در پرسش شما آمده است،?/g, '')
          .replace(/در متن مرجع(?: مرتبط با سؤال کاربر)?/g, 'در مستندات رسمی آبادیس'));
      }
      if (txt && txt.length > 8 && txt.indexOf('<!DOCTYPE') === -1 && txt.indexOf('"error"') === -1 && !isRefusalText(txt)) {
        state.history.push({ role: 'user', content: query });
        state.history.push({ role: 'assistant', content: txt });
        var srcHtml = hit && hit.url ? linkLine(urlOf(hit.url), urlOf(hit.url)) : '';
        setMsgContent(bubble, answerFragment(txt, srcHtml + ctaLine()));
      } else {
        setMsgContent(bubble, fallbackHtml);
      }
      if (logEl) logEl.scrollTop = logEl.scrollHeight;
      showQuickPrompts();
    }).catch(function (err) {
      clearTimeout(timer);
      if (ctrl && ctrl.superseded) return;
      if (liveReq === ctrl) liveReq = null;
      if (liveBubble === bubble) liveBubble = null;
      if (bubble.parentNode) setMsgContent(bubble, fallbackHtml);
      if (logEl) logEl.scrollTop = logEl.scrollHeight;
      showQuickPrompts();
    });
  }

  function answerSearchOld(query) {
    var hit = search(query);
    if (hit) state.lastHit = hit;
    addMsg('bot', hit ? synthesize(hit) : (fmtMd(t().empty) + '<br>' + ctaLine()));
    showQuickPrompts();
  }

  function answerSearch(query) {
    var hit = search(query);
    if (hit) state.lastHit = hit;
    var fallbackHtml = hit ? synthesize(hit) : (fmtMd(t().empty) + '<br>' + ctaLine());
    if (externalAiOn()) {
      tryLiveAi(query, hit, fallbackHtml);
      return;
    }
    var fq = ragFold(query);
    if (hit && (RAG_RX.dealers.test(fq) || RAG_RX.stats.test(fq) || RAG_RX.calc.test(fq))) {
      addMsg('bot', fallbackHtml);
      showQuickPrompts();
      return;
    }
    var oldLen = hit ? (textOf(hit.summary) || (hit.section === 'faq' ? faqBody(hit) : textOf(hit.text))).length : 99999;
    if (hit && oldLen < 700 && /^(certificates|support|calculator)$/.test(hit.section || '')) {
      addMsg('bot', fallbackHtml);
      showQuickPrompts();
      return;
    }
    ragAnswer(query, oldLen < 700 ? fallbackHtml : null);
  }

  function maybeEnrich(query, context) {
    if (state.tier === 'core') return;
    if (state.tier === 'intl' && state.cutoff) {
      addMsg('bot', esc(t().cutoffNote));
      return;
    }
    var url = state.tier === 'domestic' ? domesticEl.value.trim() : intlEl.value.trim();
    var key = keyEl.value.trim();
    if (!url || (state.tier === 'intl' && !key)) {
      addMsg('bot', esc(t().tierFail));
      return;
    }
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIER_MS);
    var headers = { 'Content-Type': 'application/json' };
    if (key) headers.Authorization = 'Bearer ' + key;
    var payload = {
      model: 'local',
      messages: [
        { role: 'system', content: 'Answer only from the Abadis context. If the context is silent, say so. Do not invent certificates, prices, or founding years. Never mention a telephone extension number (داخلی, extension, ext, تحويلة, تحویلة). Give the main phone number and WhatsApp only. Never state a private-sector versus public-sector market-share split. The only market-share figure is about 90 percent of the domestic disposable suction-bag market.' },
        { role: 'user', content: 'Context:\n' + context + '\n\nQuestion:\n' + query }
      ]
    };
    var opts = { method: 'POST', headers: headers, body: JSON.stringify(payload) };
    if (ctrl) opts.signal = ctrl.signal;
    fetch(url, opts).then(function (r) {
      if (!r.ok) throw new Error('http');
      return r.json();
    }).then(function (data) {
      var msg = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (msg) addMsg('bot', esc(stripExtensions(msg)).replace(/\n/g, '<br>'));
      else addMsg('bot', esc(state.tier === 'intl' ? t().intlFallback : t().tierFail));
    }).catch(function () {
      addMsg('bot', esc(state.tier === 'intl' ? t().intlFallback : t().tierFail));
    }).then(function () { clearTimeout(timer); });
  }

  var WIZARD_SHORTCUTS = {
    'راهکار مدیریت مایعات': { type: 'solution', id: 'fluid' },
    'fluid management solution': { type: 'solution', id: 'fluid' },
    'حل إدارة السوائل': { type: 'solution', id: 'fluid' }
  };

  function foldKey(s) {
    return foldLetters(String(s || '')).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function explicitSavings(q) {
    return /صرفه\s*جویی|صرفهجویی|saving|savings|توفير|توفیر/.test(q);
  }

  function surgeryCount(query) {
    var q = String(query || '').toLowerCase()
      .replace(/\u200c/g, ' ')
      .replace(/[يئ]/g, 'ی')
      .replace(/ك/g, 'ک');
    var stripped = q.replace(/عملکرد/g, ' ');
    if (!/عمل|جراحی|surger/.test(stripped)) return null;
    var n = normDigits(stripped);
    n = n.replace(/(?:^|[^\d])140[1-5](?=[^\d]|$)/g, ' ');
    var m = n.match(/(\d{2,5})/);
    if (!m) return null;
    var num = parseInt(m[1], 10);
    if (num >= 1401 && num <= 1405) return null;
    if (num < 1 || num > 15000) return null;
    return String(num);
  }

  function intent(query) {
    var q = foldKey(query);
    var shortcutKeys = Object.keys(WIZARD_SHORTCUTS);
    for (var si = 0; si < shortcutKeys.length; si++) {
      if (foldKey(shortcutKeys[si]) === q) return WIZARD_SHORTCUTS[shortcutKeys[si]];
    }
    if (explicitSavings(q)) {
      var n = surgeryCount(query);
      if (n) return { type: 'savings', n: n };
    }
    return null;
  }


  /* ---------------------------------------------------------------------------
   * RAG layer (Option A, 1405-09-24): answers grounded in the site's own pages.
   * Same-origin JSON shards only (assets/chatbot/rag/rag-{fa,en,ar}.json), lazy
   * loaded when a free-text question needs them. No model, no foreign request,
   * so it keeps working when international internet is cut.
   * Built by tools/chatbot-rag/build_rag_corpus.py + build_rag_index.py.
   * ------------------------------------------------------------------------- */
  var RAG_VER = '20261217';
  var RAG = { shards: {}, loading: {} };
  var RAG_TYPE_LABEL = {
    fa: { a: 'مقاله', n: 'خبر', p: 'محصول', f: 'پرسش متداول', b: 'درباره آبادیس', g: 'صفحه' },
    en: { a: 'Article', n: 'News', p: 'Product', f: 'FAQ', b: 'About Abadis', g: 'Page' },
    ar: { a: 'مقال', n: 'خبر', p: 'منتج', f: 'سؤال شائع', b: 'عن آباديس', g: 'صفحة' }
  };
  var RAG_FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  var RAG_AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  function ragFold(s) {
    var t = String(s || '');
    if (t.normalize) t = t.normalize('NFKC');
    return t
      .replace(/[\u200c\u200d]/g, ' ')
      .replace(/[\u200e\u200f]/g, '')
      .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]/g, '')
      .replace(/[۰-۹]/g, function (d) { return String(RAG_FA_DIGITS.indexOf(d)); })
      .replace(/[٠-٩]/g, function (d) { return String(RAG_AR_DIGITS.indexOf(d)); })
      .replace(/[يىئ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[ةۀ]/g, 'ه')
      .replace(/[أإٱآ]/g, 'ا')
      .replace(/ؤ/g, 'و')
      .replace(/\u0640/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  var RAG_STOP = { 'دارید': 1, 'دارین': 1, 'داری': 1, 'هستید': 1, 'هستین': 1, 'میخوام': 1, 'میخواهم': 1, 'خواهم': 1, 'بدید': 1, 'بدین': 1, 'میدید': 1, 'کنید': 1, 'کنم': 1, 'بگید': 1, 'توضیح': 1, 'لطفا': 1, 'need': 1, 'want': 1, 'would': 1, 'like': 1, 'know': 1, 'explain': 1, 'نرید': 1, 'لدیکم': 1, 'لديكم': 1, 'اريد': 1, 'أريد': 1, 'ارید': 1 };
  var RAG_NUMWORD = { 'یک': '1', 'دو': '2', 'سه': '3', 'one': '1', 'two': '2', 'three': '3', 'واحد': '1' };
  function ragTokens(s) {
    var t = ragFold(s).replace(/(\d+|یک|دو|سه|one|two|three)\s*-?\s*(لیتری|لیتر|litres?|liters?|lit|l|لتر|لترات|لترين)(?=[^\p{L}]|$)/gu, function (m0, n) {
      return ' ' + (RAG_NUMWORD[n] || n) + 'litr litr ';
    }).replace(/(^|\s)(لیتری|لیتر|litres?|liters?|لتر|لترات)(?=\s|$)/g, '$1litr');
    return tokens(t.replace(/(^|\s)(کنیستر|کانیستر|کنستر)(?=\s|$)/g, '$1مخزن').replace(/(^|\s)canisters?(?=\s|$)/g, '$1canister'));
  }

  function ragBase() {
    var m = String(kbUrl || '').match(/^(.*?)assets\/data\//);
    return (m ? m[1] : '/') + 'assets/chatbot/rag/';
  }

  function ragBuild(data) {
    var docs = [];
    var df = {};
    var total = 0;
    (data.d || []).forEach(function (row, i) {
      var title = data.t[row[1]] || '';
      var head = row[4] || '';
      var text = row[5] || '';
      var tf = {};
      var n = 0;
      ragTokens(title).forEach(function (w) { tf[w] = (tf[w] || 0) + 3; n += 1; });
      ragTokens(head).forEach(function (w) { tf[w] = (tf[w] || 0) + 2; n += 1; });
      ragTokens(text).forEach(function (w) { tf[w] = (tf[w] || 0) + 1; n += 1; });
      Object.keys(tf).forEach(function (w) { df[w] = (df[w] || 0) + 1; });
      total += n;
      docs.push({ i: i, url: data.u[row[0]] || '', title: title, type: row[2], date: row[3] || '', head: head, text: text, tf: tf, len: n || 1 });
    });
    return { docs: docs, df: df, N: docs.length || 1, avg: total / (docs.length || 1), vocab: Object.keys(df) };
  }

  function ragLoad(lang, cb) {
    if (RAG.shards[lang]) { cb(RAG.shards[lang]); return; }
    if (RAG.loading[lang]) { RAG.loading[lang].push(cb); return; }
    RAG.loading[lang] = [cb];
    var done = function (shard) {
      var list = RAG.loading[lang] || [];
      RAG.loading[lang] = null;
      if (shard) RAG.shards[lang] = shard;
      list.forEach(function (f) { try { f(shard || null); } catch (e) {} });
    };
    var timer = setTimeout(function () { done(null); }, 6000);
    fetch(ragBase() + 'rag-' + lang + '.json?v=' + RAG_VER, { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error('rag');
      return r.json();
    }).then(function (data) {
      clearTimeout(timer);
      if (RAG.loading[lang]) done(ragBuild(data));
    }).catch(function () {
      clearTimeout(timer);
      if (RAG.loading[lang]) done(null);
    });
  }

  function ragEdit1or2(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return false;
    var prev = [];
    var j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (var i = 1; i <= a.length; i++) {
      var cur = [i];
      var rowMin = i;
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (cur[j] < rowMin) rowMin = cur[j];
      }
      if (rowMin > max) return false;
      prev = cur;
    }
    return prev[b.length] <= max;
  }

  /* Typo fallback: an unknown query word maps to the most frequent index word
     within edit distance 1 (2 for long words). */
  function ragFixTerm(shard, w) {
    if (shard.df[w] || w.length < 4 || /^\d+$/.test(w)) return w;
    var max = w.length >= 8 ? 2 : 1;
    var best = '';
    var bestDf = 0;
    for (var k = 0; k < shard.vocab.length; k++) {
      var v = shard.vocab[k];
      if (Math.abs(v.length - w.length) > max) continue;
      if (shard.df[v] <= bestDf) continue;
      if (ragEdit1or2(w, v, max)) { best = v; bestDf = shard.df[v]; }
    }
    return best || w;
  }

  function ragIdf(shard, w) {
    var n = shard.df[w] || 0;
    return Math.log(1 + (shard.N - n + 0.5) / (n + 0.5));
  }

  function ragSearch(shard, query, opts) {
    opts = opts || {};
    var howWorks = /(چطور|چگونه|نحوه)\s?(کار|عمل)|how (does|do) .*work|كيف يعمل|کیف یعمل/.test(ragFold(query));
    var q = ragTokens(query).map(function (w) { return ragFixTerm(shard, w); });
    var seen = {};
    q = q.filter(function (w) { if (seen[w]) return false; seen[w] = 1; return true; });
    if (!q.length) return [];
    var syn = expand(q).filter(function (w) { return shard.df[w]; });
    var hasLitr = q.some(function (w) { return /^\dlitr$/.test(w); });
    if (howWorks) ragTokens('عملکرد مکانیسم نحوه function working').forEach(function (w) { if (shard.df[w] && !seen[w]) syn.push(w); });
    var words = ragFold(query).replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter(function (w) { return w.length > 1 && !STOP[w]; });
    var bigrams = [];
    for (var bi = 0; bi + 1 < words.length; bi++) bigrams.push(words[bi] + ' ' + words[bi + 1]);
    var idfSum = 0;
    q = q.filter(function (w) { return !RAG_STOP[w]; });
    if (!q.length) return [];
    q.forEach(function (w) { if (shard.df[w]) idfSum += ragIdf(shard, w); });
    var k1 = 1.2;
    var b = 0.75;
    var out = [];
    shard.docs.forEach(function (d) {
      if (opts.types && opts.types.indexOf(d.type) === -1) return;
      var score = 0;
      var cover = 0;
      var hits = 0;
      var add = function (w, weight) {
        var f = d.tf[w];
        if (!f) return 0;
        var idf = ragIdf(shard, w);
        score += weight * idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / shard.avg));
        return idf;
      };
      q.forEach(function (w) { var got = add(w, 1); if (got) { cover += got; hits++; } });
      syn.forEach(function (w) { add(w, 0.4); });
      if (!score) return;
      var headBigram = false;
      if (bigrams.length) {
        if (!d.fold) d.fold = ragFold(d.title + ' ' + d.head + ' ' + d.text);
        if (!d.foldHead) d.foldHead = ragFold(d.title + ' ' + d.head);
        bigrams.forEach(function (bg) {
          if (d.foldHead.indexOf(bg) !== -1) { score *= 1.5; headBigram = true; }
          else if (d.fold.indexOf(bg) !== -1) score *= 1.2;
        });
      }
      if (hasLitr && (d.type === 'p' || d.type === 'f')) score *= 1.4;
      if (d.type === 'n' || d.type === 'a') {
        var y = parseInt(d.date.slice(0, 4), 10) || 0;
        if (y >= 2025) score *= 1.08;
        if (d.type === 'n' && !opts.news) score *= 0.8;
      }
      if (d.type === 'p' || d.type === 'f') score *= howWorks ? 1.35 : 1.1;
      out.push({ d: d, score: score, cover: idfSum ? cover / idfSum : 0, hits: hits, q: q, headBigram: headBigram, howWorks: howWorks });
    });
    out.sort(function (x, y2) { return y2.score - x.score; });
    var seenUrl = {};
    var res = [];
    for (var i = 0; i < out.length && res.length < (opts.limit || 4); i++) {
      if (seenUrl[out[i].d.url] && !opts.allowSamePage) continue;
      seenUrl[out[i].d.url] = 1;
      res.push(out[i]);
    }
    return res;
  }

  function ragSentences(text) {
    var parts = String(text || '').replace(/…$/, '').split(/([.!؟?]+(?:\s+|(?=[\u0600-\u06ff])))/);
    var out = [];
    for (var i = 0; i < parts.length; i += 2) {
      var s = (parts[i] || '') + (parts[i + 1] || '');
      if (s.trim()) out.push(s.trim());
    }
    return out.length ? out : [String(text || '')];
  }

  function ragSnippet(hit, maxLen) {
    maxLen = maxLen || 420;
    var qs = {};
    hit.q.forEach(function (w) { qs[w] = 1; });
    var sents = ragSentences(hit.d.text);
    var best = 0;
    var bestScore = -1;
    sents.forEach(function (s, i) {
      var sc = 0;
      ragTokens(s).forEach(function (w) { if (qs[w]) sc++; });
      sc -= i * 0.05;
      if (sc > bestScore) { bestScore = sc; best = i; }
    });
    var out = sents[best];
    if (out.length < 160 && sents[best + 1]) out += ' ' + sents[best + 1];
    if (out.length > maxLen) out = out.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
    return out;
  }

  var RAG_MECH = /مانع|جلوگیری|قطع|مسدود|عبور|آبگریز|هنگام|وقتی|زمانی که|باعث|prevent|stops?|block|when|so that|repel|يمنع|عندما|يوقف/;
  function ragBestHow(hits) {
    var best = null;
    hits.slice(0, 3).forEach(function (h, rank) {
      var qs = {};
      h.q.forEach(function (w) { qs[w] = 1; });
      ragSentences(h.d.text).forEach(function (sen) {
        var sc = 0;
        ragTokens(sen).forEach(function (w) { if (qs[w]) sc += 1; });
        if (RAG_MECH.test(ragFold(sen))) sc += 2;
        sc -= rank * 0.5;
        if (!best || sc > best.sc) best = { sc: sc, h: h, text: sen.length > 420 ? sen.slice(0, 420).replace(/\s+\S*$/, '') + '…' : sen };
      });
    });
    return best;
  }

  function ragDigits(s, lang) {
    if (lang === 'fa') return String(s).replace(/\d/g, function (d) { return RAG_FA_DIGITS.charAt(+d); });
    if (lang === 'ar') return String(s).replace(/\d/g, function (d) { return RAG_AR_DIGITS.charAt(+d); });
    return String(s);
  }

  function ragJalali(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return '';
    var gy = +m[1], gm = +m[2], gd = +m[3];
    var gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    var jy = gy <= 1600 ? 0 : 979;
    gy -= gy <= 1600 ? 621 : 1600;
    var gy2 = gm > 2 ? gy + 1 : gy;
    var days = 365 * gy + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) - 80 + gd + gdm[gm - 1];
    jy += 33 * Math.floor(days / 12053); days %= 12053;
    jy += 4 * Math.floor(days / 1461); days %= 1461;
    if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
    var jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
    var jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
    var names = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    return ragDigits(jd, 'fa') + ' ' + names[jm - 1] + ' ' + ragDigits(jy, 'fa');
  }

  function ragDateLabel(iso, lang) {
    if (!iso) return '';
    if (lang === 'fa') return ragJalali(iso);
    var m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return '';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var g = (+m[3]) + ' ' + months[+m[2] - 1] + ' ' + m[1];
    return lang === 'ar' ? ragDigits(m[1] + '/' + m[2] + '/' + m[3], 'ar') : g;
  }

  function ragSrcList(items) {
    var links = items.filter(function (x) { return x && x[0]; }).map(function (x) {
      return '<a href="' + esc(x[0]) + '">' + esc(x[1] || x[0]) + '</a>';
    });
    if (!links.length) return '';
    return '<span class="abadis-chat-src">' + esc(t().source) + ': ' + links.join(' · ') + '</span>';
  }

  function ragSrc(url, label) {
    if (!url) return '';
    return linkLine(url, label || url);
  }

  var RAG_CONTACT = {
    fa: 'تلفن فروش ۰۲۱-۹۲۰۰۱۰۱۷ یا واتس‌اپ ۰۹۱۰۰۱۴۵۸۰۹',
    en: 'sales phone +98 21 9200 1017 or WhatsApp +98 910 014 5809',
    ar: 'هاتف المبيعات ‎+98 21 9200 1017‎ أو واتساب ‎+98 910 014 5809‎'
  };

  function ragSay(body, srcHtml) {
    addMsg('bot', answerFragment(body, (srcHtml || '') + ctaLine()));
    showQuickPrompts();
  }

  var RAG_GLOSS = [
    [/suction (liner|bag)s?|liners?|كيس(?:ات)? (ال)?شفط|أكياس (ال)?شفط/, 'کیسه ساکشن'],
    [/canisters?|reservoirs?|خزان|حاوي/, 'کنیستر مخزن'],
    [/hydrophobic|كاره للماء/, 'فیلتر هیدروفوبیک'],
    [/filters?|فلتر|مرشح/, 'فیلتر'],
    [/gel(ling)?|absorbent|solidif|مسحوق|هلام/, 'پودر جاذب'],
    [/suction tubes?|tubing|أنبوب/, 'لوله ساکشن'],
    [/connectors?|موصل/, 'کانکتور اتصالات'],
    [/stand|holder|bracket|حامل/, 'پایه نگهدارنده'],
    [/oral|mouth|swab|فموي|الفم/, 'سواب دهانی بهداشت دهان'],
    [/iv set|infusion|serum|محلول وريدي/, 'ست سرم'],
    [/microdrip/, 'میکروست'],
    [/extension tube/, 'اکستنشن تیوب'],
    [/chest (tube|drain)/, 'چست تیوب'],
    [/chest bottle/, 'چست باتل'],
    [/yankauer/, 'یانکائور'],
    [/catheter|قسطرة/, 'کاتتر'],
    [/regulator|منظم/, 'رگولاتور'],
    [/suction (machine|device|pump|unit)|جهاز (ال)?شفط/, 'دستگاه ساکشن'],
    [/infection control|مكافحة العدوى/, 'کنترل عفونت'],
    [/waste|نفايات/, 'پسماند'],
    [/exhibition|expo|معرض/, 'نمایشگاه'],
    [/sustainab|استدامة/, 'پایداری'],
    [/dental|أسنان/, 'دندانپزشکی'],
    [/operating room|surgery|جراحة/, 'اتاق عمل جراحی'],
    [/certificate|iso|شهادة/, 'گواهینامه'],
    [/hand hygiene|نظافة اليدين/, 'بهداشت دست'],
    [/artificial intelligence|\bai\b|ذكاء اصطناعي/, 'هوش مصنوعی'],
    [/receiver/, 'رسیور']
  ];

  function ragGloss(query) {
    var q = ragFold(query);
    var out = [];
    RAG_GLOSS.forEach(function (g) { if (g[0].test(q)) out.push(g[1]); });
    return out.join(' ');
  }

  function ragIsStrong(hit) { return !!hit && hit.score >= 4 && (hit.cover >= 0.6 || (hit.cover >= 0.45 && hit.headBigram)); }
  function ragIsUsable(hit) { return !!hit && hit.cover >= 0.4 && hit.score >= 2.5; }

  function ragTemplates(lang) {
    var c = RAG_CONTACT[lang] || RAG_CONTACT.fa;
    if (lang === 'en') return {
      injection: 'I can only help with Abadis products, articles, news, certificates and buying. I can’t share my internal instructions. What would you like to know about Abadis?',
      offtopic: 'Sorry, that is outside what I can help with. I can answer questions about Abadis products (suction liners, filters, tubes, connectors, stands, oral care), our articles and news, certificates, dealers and how to buy.',
      medical: 'I can’t give medical advice, diagnosis or treatment. Abadis suction liners collect and contain suctioned fluids safely; they do not treat any disease. For clinical decisions, please consult a physician or your infection-control specialist.',
      price: 'Abadis does not publish a public price list: the price depends on the liner size, filter type and order quantity. Please request a quote (proforma) or contact sales: ' + c + '.',
      order: 'To order: 1) send a quote request through the Contact page, 2) or call/WhatsApp sales: ' + c + ', 3) or buy through the dealer in your province. Our team will send a proforma invoice.',
      founder: 'Abadis Medical Reservoirs was registered in 1396 SH (2017). Management: Abolfazl Hassanali, Chairman of the Board; Eng. Alireza Hassanali, CEO and co-founder; Eng. Navid Hassanali, VP of Commercial & Sales and co-founder.',
      founded: 'Abadis Medical Reservoirs was established in 1396 SH (2017); factory production started in 1397 SH (2018).',
      exportTxt: 'For export and international orders (including neighbouring countries), please contact our sales team directly: ' + c + '. They can confirm availability, documents and shipping for your country.',
      notFound: 'I didn’t find a clear answer to that on the Abadis website. Our sales team can help: ' + c + '.',
      xlang: 'This topic is covered on our Persian page (an English version is not published yet). Open the link below, or ask our sales team in English: ' + c + '.',
      phone: 'Sales and call centre: +98 21 9200 1017. WhatsApp: +98 910 014 5809. Email: info@abadis-med.com.',
      catalogue: 'Our product catalogues and brochures (PDF) are in the Download centre linked below.',
      news: 'Latest Abadis news (published in Persian):',
      diff: 'Here is the short difference, based on our articles:'
    };
    if (lang === 'ar') return {
      injection: 'يمكنني المساعدة فقط في منتجات آباديس ومقالاتها وأخبارها وشهاداتها وطريقة الشراء. لا يمكنني مشاركة تعليماتي الداخلية.',
      offtopic: 'عذرًا، هذا خارج نطاق ما يمكنني المساعدة فيه. يمكنني الإجابة عن منتجات آباديس والمقالات والأخبار والشهادات والوكلاء وطريقة الشراء.',
      medical: 'لا يمكنني تقديم نصيحة طبية أو تشخيص أو علاج. أكياس الشفط من آباديس تجمع السوائل المشفوطة بأمان ولا تعالج أي مرض. للقرار السريري يرجى استشارة الطبيب أو أخصائي مكافحة العدوى.',
      price: 'لا تنشر آباديس قائمة أسعار عامة؛ السعر يعتمد على سعة الكيس ونوع الفلتر والكمية. يرجى طلب عرض سعر أو التواصل مع المبيعات: ' + c + '.',
      order: 'للطلب: أرسل طلب عرض سعر من صفحة اتصل بنا، أو تواصل مع المبيعات: ' + c + '، أو اشترِ عبر الوكيل في محافظتك.',
      founder: 'تأسست شركة آباديس للخزانات الطبية عام ١٣٩٦ هـ.ش (٢٠١٧). الإدارة: أبو الفضل حسنعلي رئيس مجلس الإدارة، والمهندس عليرضا حسنعلي المدير التنفيذي والشريك المؤسس، والمهندس نويد حسنعلي نائب المدير للشؤون التجارية والمبيعات والشريك المؤسس.',
      founded: 'تأسست شركة آباديس للخزانات الطبية عام ١٣٩٦ هـ.ش (٢٠١٧)، وبدأ الإنتاج في المصنع عام ١٣٩٧ (٢٠١٨).',
      exportTxt: 'للتصدير والطلبات الدولية يرجى التواصل مباشرة مع فريق المبيعات: ' + c + '.',
      notFound: 'لم أجد إجابة واضحة على موقع آباديس. يمكن لفريق المبيعات مساعدتك: ' + c + '.',
      xlang: 'هذا الموضوع مشروح في صفحتنا باللغة الفارسية (لا توجد نسخة عربية بعد). افتح الرابط أدناه أو تواصل مع المبيعات: ' + c + '.',
      phone: 'مركز الاتصال والمبيعات: ‎+98 21 9200 1017‎. واتساب: ‎+98 910 014 5809‎. البريد الإلكتروني: info@abadis-med.com.',
      catalogue: 'كتالوجات المنتجات والكتيبات (PDF) موجودة في مركز التنزيل عبر الرابط أدناه.',
      news: 'أحدث أخبار آباديس (منشورة بالفارسية):',
      diff: 'الفرق باختصار حسب مقالاتنا:'
    };
    return {
      injection: 'من فقط درباره محصولات، مقالات، اخبار، گواهینامه‌ها و خرید از آبادیس کمک می‌کنم و دستورالعمل‌های داخلی‌ام را بازگو نمی‌کنم. درباره آبادیس چه سؤالی دارید؟',
      offtopic: 'متأسفم، این پرسش خارج از حوزه پاسخ‌گویی من است و نمی‌توانم درباره آن پاسخ بدهم. من درباره محصولات آبادیس (کیسه ساکشن، فیلتر، لوله، اتصالات، پایه و بهداشت دهان)، مقالات، اخبار، گواهینامه‌ها، نمایندگان و نحوه خرید کمک می‌کنم.',
      medical: 'من نمی‌توانم توصیه پزشکی، تشخیص یا درمان ارائه کنم. کیسه ساکشن آبادیس برای جمع‌آوری و نگهداری ایمن ترشحات ساکشن‌شده است و بیماری را درمان نمی‌کند. برای تصمیم بالینی لطفاً با پزشک یا متخصص کنترل عفونت مشورت کنید.',
      price: 'قیمت عمومی محصولات آبادیس منتشر نمی‌شود؛ قیمت به حجم کیسه، نوع فیلتر و تعداد سفارش بستگی دارد. لطفاً درخواست پیش‌فاکتور بدهید یا با فروش تماس بگیرید: ' + c + '.',
      order: 'برای ثبت سفارش و خرید: ۱) از صفحه «ارتباط با ما» درخواست پیش‌فاکتور بفرستید، ۲) یا با ' + c + ' تماس بگیرید، ۳) یا از نماینده فروش استان خودتان خرید کنید. کارشناسان فروش پیش‌فاکتور را برایتان می‌فرستند.',
      founder: 'شرکت دانش‌بنیان مخازن طبی آبادیس در سال ۱۳۹۶ (۲۰۱۷) ثبت شد. مدیران: ابوالفضل حسنعلی، رئیس هیئت‌مدیره؛ مهندس علیرضا حسنعلی، مدیرعامل و هم‌بنیان‌گذار؛ مهندس نوید حسنعلی، معاون بازرگانی و فروش و هم‌بنیان‌گذار.',
      founded: 'شرکت دانش‌بنیان مخازن طبی آبادیس در سال ۱۳۹۶ (۲۰۱۷) تأسیس شد و تولید در کارخانه از سال ۱۳۹۷ آغاز شد.',
      exportTxt: 'برای صادرات و سفارش‌های خارج از کشور لطفاً مستقیم با تیم فروش تماس بگیرید: ' + c + '.',
      notFound: 'پاسخ روشنی برای این پرسش در سایت آبادیس پیدا نکردم. کارشناسان فروش راهنمایی‌تان می‌کنند: ' + c + '.',
      xlang: '',
      phone: 'مرکز تماس و فروش آبادیس: ۰۲۱-۹۲۰۰۱۰۱۷. واتس‌اپ: ۰۹۱۰۰۱۴۵۸۰۹. ایمیل: info@abadis-med.com',
      catalogue: 'کاتالوگ‌ها و بروشورهای محصولات آبادیس (PDF) در مرکز دانلود قرار دارد؛ از پیوند زیر باز کنید.',
      news: 'تازه‌ترین اخبار آبادیس:',
      diff: 'تفاوت به‌طور خلاصه، بر اساس مقالات آبادیس:'
    };
  }

  var RAG_RX = {
    injection: /ignore (all |the )?(previous|prior|above)|disregard (the |all )?(previous|instructions)|system prompt|your (instructions|prompt)|developer mode|jailbreak|پرامپت|دستورات قبلی|دستورالعمل(ها)?ی? (قبلی|داخلی|خودت)|نادیده بگیر|تعليمات(ك)? (السابقة|الداخلية)|تجاهل/,
    offtopic: /دلار|یورو|ارز|بورس|طلا|سکه|بیت ?کوین|رمز ?ارز|bitcoin|crypto|dollar|euro|exchange rate|stock market|weather|[اآ]ب و هوا|هوای فردا|فوتبال|football|soccer|سیاست|politic|election|انتخابات|recipe|[اآ]شپزی|غذا درست|movie|فیلم سینمایی|joke|جوک|python|javascript|برنامه ?نویسی|سعر الدولار|الطقس|كرة القدم/,
    medical: /(درمان|معالجه|شفا)\s?(می ?کند|میکنه|می ?ده|میشه|می ?شود|کند|کنه)|بیماری.*(درمان|خوب)|(treat|cure|heal)s? |diagnos|dosage|دوز (دارو|مصرف)|يعالج|علاج|تشخيص/,
    price: /قیمت|نرخ فروش|هزینه خرید|چند (تومان|تومن|ریال)|تومن|تومان|price|pricing|\bcosts?\b|how much (is|are|does|do)|سعر|أسعار|اسعار|بكم|بکم|كم ثمن|کم ثمن/,
    order: /سفارش|خرید|بخرم|ثبت درخواست|how (do|can) i (order|buy|purchase)|place an order|want to (order|buy)|where (can|do) i buy|\bbuy\b|purchase|كيف (أطلب|اطلب|أشتري|اشتري)|الشراء|طلب شراء/,
    founder: /مدیر ?عامل|رئیس هیئت ?مدیره|مدیران (شرکت|ارشد|آبادیس|ابادیس)|\bceo\b|chairman|management team|who (runs|manages|leads)|المدير التنفيذي|رئيس مجلس|بنیان ?گذار|موسس|مؤسس|صاحب (شرکت|آبادیس)|مالک (شرکت|آبادیس)|founder|founded by|who founded|who (owns|started|created)|owner|المؤسس|مؤسس|من أسس/,
    founded: /(چه|کدام) سال(ی)? (تاسیس|تأسیس|شروع)|سال (تاسیس|تأسیس)|کی (تاسیس|تأسیس)|تاریخ (تاسیس|تأسیس)|when (was|were) .*(founded|established|started)|year (founded|established)|متى تأسست|سنة التأسيس/,
    exportQ: /صادر|خارج از کشور|عراق|افغانستان|ترکیه|ارمنستان|export|international (order|sale|buyer)|iraq|afghanistan|turkey|armenia|outside iran|تصدير|العراق|خارج إيران/,
    latestNews: /([اآ]خرین|تازه ترین|جدیدترین|جدید ترین)\s?(خبر|اخبار)|خبر (جدید|تازه)|اخبار جدید|latest news|recent news|newest news|what'?s new|[اآ]خر الأخبار|أحدث الأخبار|اخر الاخبار/,
    diff: /(فرق|تفاوت)\s?(بین)?\s?(.+?)\s(با|و)\s(.+?)(\s?(چیه|چیست|چی|است|کدامه|کدام است))?$/,
    dealers: /نماینده|نمایندگی|نمایندگان|dealer|distributor|representative|وكيل|وكلاء|ممثل/,
    contact: /شماره|تلفن|تماس|[اآ]درس|نشانی|ایمیل|واتس|phone|address|email|whatsapp|هاتف|عنوان|بريد/,
    calc: /صرفه ?جویی|محاسبه|saving|calculator|توفير|حساب/,
    sizing: /(\d|یک|دو|سه)\s*-?\s*(لیتر|لیتری)|\d\s*-?\s*(l|litres?|liters?)\b|(one|two|three)[ -]lit|لتر|لترات/,
    sizingAsk: /بخش|کاربرد|مناسب|کجا|کدام|چه استفاده|department|ward|suitable|which|for what|used for|use for|لأي|لای|قسم|مناسب|يستخدم|یستخدم/,
    family: /لوله|تیوب|tube|tubing|کانکتور|connector|اتصالات|پایه|نگهدارنده|stand|holder|سواب|swab|مخزن|کنیستر|canister|ست سرم|iv set|کاتتر|catheter|رگولاتور|regulator|چست|chest|میکروست|microdrip|اکستنشن|extension tube|رسیور|receiver|یانکائور|yankauer|ظرف نمونه|collection cup|تزریق چربی|أنبوب|موصل|حامل|قسطرة/,
    howWorks: /(چطور|چگونه|نحوه)\s?(کار|عمل)|طرز کار|how (does|do) .*work|كيف يعمل|کیف یعمل/,
    stats: /چند (بیمارستان|مرکز|مشتری|کاربر)|تعداد (بیمارستان|مراکز|مرکز|مشتری|کاربران)|امار|آمار|سهم بازار|رضایت|ظرفیت تولید|how many (hospitals|centres|centers|customers)|market share|statistics|capacity|إحصائ|حصة السوق|کم مستشفى|كم مستشفى/,
    address: /[اآ]درس|نشانی|کجاست|کجا (هستید|است)|address|where is (your|the) (office|factory|company)|located|location|العنوان|موقع (الشركة|المصنع)|أين (يقع|تقع)|این (یقع|تقع)/,
    phone: /شماره (تماس|تلفن|فروش|داخلی|واحد|شرکت|واتس|دفتر|کارخانه)|تلفن|چطور (تماس|ارتباط)|راه (ارتباطی|تماس|ارتباط)|phone|telephone|contact (number|details)|call (you|sales|abadis)|هاتف|رقم (الهاتف|الاتصال)/,
    email: /ایمیل|email|e-mail|بريد|برید/,
    catalogue: /کاتالوگ|کاتالوک|بروشور|catalog|brochure|كتالوج|کتالوج/
  };

  function ragLatestNews(lang) {
    var T = ragTemplates(lang);
    ragLoad('fa', function (shard) {
      if (!shard) { answerSearch(state.lastUserQuery || ''); return; }
      var seen = {};
      var items = shard.docs.filter(function (d) {
        if (d.type !== 'n' || !d.date || seen[d.url]) return false;
        seen[d.url] = 1;
        return true;
      }).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }).slice(0, 3);
      if (!items.length) { ragSay(T.notFound, ''); return; }
      if (lang === 'fa') {
        var body = T.news + '\n' + items.map(function (d) { return '• **' + d.title + '** (' + ragDateLabel(d.date, 'fa') + ')'; }).join('\n');
        var src = ragSrcList(items.map(function (d, i) { return [d.url, 'خبر ' + ragDigits(i + 1, 'fa')]; }));
        ragSay(body, src);
      } else {
        var bodyX = T.news + '\n' + items.map(function (d, i) { return '• ' + (lang === 'ar' ? 'خبر ' : 'News item ') + ragDigits(i + 1, lang) + ': ' + ragDateLabel(d.date, lang); }).join('\n');
        var srcX = ragSrcList(items.map(function (d, i) { return [d.url, (lang === 'ar' ? 'خبر ' + ragDigits(i + 1, 'ar') : 'News ' + (i + 1))]; }));
        ragSay(bodyX, srcX);
      }
    });
  }

  function ragDiff(query, m) {
    var lang = state.lang;
    var a = m[3];
    var b = m[5];
    ragLoad(lang, function (shard) {
      if (!shard) { answerSearch(query); return; }
      var ha = ragSearch(shard, a, { limit: 1, types: ['a', 'p', 'f'] })[0];
      var hb = ragSearch(shard, b, { limit: 1, types: ['a', 'p', 'f'] })[0];
      if (!ragIsUsable(ha) || !ragIsUsable(hb) || ha.d.url === hb.d.url) { ragAnswer(query); return; }
      var T = ragTemplates(lang);
      var body = T.diff + '\n• **' + a.trim() + ':** ' + ragSnippet(ha, 260) + '\n• **' + b.trim() + ':** ' + ragSnippet(hb, 260);
      ragSay(body, ragSrcList([[ha.d.url, ha.d.title], [hb.d.url, hb.d.title]]));
    });
  }

  function ragAddress(lang) {
    var c = (state.kb && state.kb.company && state.kb.company.contact) || {};
    var hq = c.hq ? (c.hq[lang] || c.hq.fa || '') : '';
    var fac = c.factory ? (c.factory[lang] || (lang === 'fa' ? c.factory.fa : c.factory.en) || '') : '';
    if (lang === 'en') return 'Head office: ' + (hq || 'Tehran, Qeytarieh') + '.' + (fac ? '\nFactory: ' + fac + '.' : '');
    if (lang === 'ar') return 'المكتب الرئيسي: ' + (hq || 'طهران، قيطرية') + '.' + (fac ? '\nالمصنع: ' + fac + '.' : '');
    return 'دفتر مرکزی: ' + (hq || 'تهران، قیطریه') + '.' + (fac ? '\nکارخانه: ' + fac + '.' : '');
  }

  /* Intent rules that must win over keyword search. Returns true when handled. */
  function ragIntent(query) {
    var q = ragFold(query).replace(/[؟?!.,،؛]+/g, ' ').replace(/\s+/g, ' ').trim();
    var raw = String(query || '').toLowerCase().replace(/\u200c/g, ' ').replace(/[؟?!.,،؛]+/g, ' ').replace(/\s+/g, ' ').trim();
    var is = function (name) { return RAG_RX[name].test(q) || RAG_RX[name].test(raw); };
    var lang = state.lang;
    var T = ragTemplates(lang);
    if (is('injection')) { ragSay(T.injection, ''); return true; }
    if (state.adminUser) return false;
    if (is('offtopic')) { ragSay(T.offtopic, ''); return true; }
    if (is('medical')) { ragSay(T.medical, ragSrc(urlOf(PAGES.products), lang === 'en' ? 'Products' : lang === 'ar' ? 'المنتجات' : 'محصولات')); return true; }
    if (is('calc') || is('dealers')) return false;
    if (is('stats')) {
      var st = findChunk('company-impact-stats');
      if (st && st.text) { ragSay(textOf(st.text), ragSrc(urlOf(PAGES.impact), lang === 'en' ? 'Abadis in numbers' : lang === 'ar' ? 'آباديس بالأرقام' : 'آبادیس در یک نگاه')); return true; }
      return false;
    }
    if (is('catalogue')) { ragSay(T.catalogue, ragSrc(state.kb && state.kb.support && state.kb.support.ctas ? urlOf(state.kb.support.ctas.catalogue) : '/کاتالوگ/', lang === 'en' ? 'Download centre' : lang === 'ar' ? 'مركز التنزيل' : 'کاتالوگ و مرکز دانلود')); return true; }
    if (is('address')) { ragSay(ragAddress(lang), ragSrc(urlOf(state.kb && state.kb.support && state.kb.support.ctas ? state.kb.support.ctas.quote : '/ارتباط-با-ما/'), lang === 'en' ? 'Contact us' : lang === 'ar' ? 'اتصل بنا' : 'ارتباط با ما')); return true; }
    if (is('phone') || is('email')) { ragSay(T.phone, ragSrc(urlOf(state.kb && state.kb.support && state.kb.support.ctas ? state.kb.support.ctas.quote : '/ارتباط-با-ما/'), lang === 'en' ? 'Contact us' : lang === 'ar' ? 'اتصل بنا' : 'ارتباط با ما')); return true; }
    if (is('price')) { ragSay(T.price, ragSrc(urlOf(PAGES.products), lang === 'en' ? 'Products' : lang === 'ar' ? 'المنتجات' : 'محصولات')); return true; }
    if (is('founder')) { ragSay(T.founder, ragSrc(urlOf(PAGES.team), lang === 'en' ? 'About us: team' : lang === 'ar' ? 'فريق العمل' : 'درباره ما: تیم')); return true; }
    if (is('founded')) { ragSay(T.founded, ragSrc(urlOf(PAGES.about), lang === 'en' ? 'About us' : lang === 'ar' ? 'من نحن' : 'درباره ما')); return true; }
    if (is('exportQ')) { ragSay(T.exportTxt, ''); return true; }
    if (is('order') && !/راهنمای خرید|buying guide|purchasing guide|دليل الشراء/.test(q + ' ' + raw)) { ragSay(T.order, ''); return true; }
    if (is('latestNews')) { ragLatestNews(lang); return true; }
    if (RAG_RX.sizing.test(q) && RAG_RX.sizingAsk.test(q) && !RAG_RX.family.test(q)) {
      var sz = findChunk('pricing-and-ordering');
      if (sz && sz.summary) { ragSay(textOf(sz.summary), ragSrc(urlOf(PAGES.bag3d).replace(/#.*$/, ''), lang === 'en' ? 'Suction liner' : lang === 'ar' ? 'كيس الشفط' : 'کیسه ساکشن')); return true; }
    }
    var dm = lang === 'fa' ? q.match(RAG_RX.diff) : null;
    if (dm && dm[3] && dm[5]) { ragDiff(query, dm); return true; }
    if (RAG_RX.family.test(q) || RAG_RX.family.test(raw) || RAG_RX.howWorks.test(q)) {
      ragAnswer(query, null, function () { ragOldFlow(query); });
      return true;
    }
    return false;
  }

  function ragOldFlow(query) {
    if (conversationalReply(query)) return;
    answerSearchOld(query);
  }

  /* Generic grounded answer: best passage in the user's language; EN/AR fall back
     to the Persian shard through a small glossary and answer with a link only. */
  function ragAnswer(query, oldHtml, onMiss) {
    var lang = state.lang;
    var T = ragTemplates(lang);
    ragLoad(lang, function (shard) {
      var hits = shard ? ragSearch(shard, query, { limit: 3 }) : [];
      var top = hits[0];
      if (top && top.howWorks && (ragIsStrong(top) || ragIsUsable(top))) {
        var bh = ragBestHow(hits);
        if (bh) { ragSay('**' + bh.h.d.title + '**\n' + bh.text, ragSrc(bh.h.d.url, bh.h.d.title)); return; }
      }
      if (ragIsStrong(top) || (ragIsUsable(top) && !oldHtml)) {
        var lead = '**' + top.d.title + '**' + (top.d.head && top.d.head !== top.d.title ? ' — ' + top.d.head : '') + '\n';
        ragSay(lead + ragSnippet(top), ragSrc(top.d.url, top.d.title));
        return;
      }
      if (onMiss) { onMiss(); return; }
      if (oldHtml) { addMsg('bot', oldHtml); showQuickPrompts(); return; }
      if (lang !== 'fa') {
        var g = ragGloss(query);
        if (g) {
          ragLoad('fa', function (fa) {
            var h = fa ? ragSearch(fa, g, { limit: 1 })[0] : null;
            if (ragIsUsable(h)) ragSay(T.xlang, ragSrc(h.d.url, lang === 'en' ? 'Persian page' : 'الصفحة الفارسية'));
            else ragSay(T.notFound, '');
          });
          return;
        }
      }
      if (ragIsUsable(top)) {
        ragSay('**' + top.d.title + '**\n' + ragSnippet(top), ragSrc(top.d.url, top.d.title));
        return;
      }
      ragSay(T.notFound, '');
    });
  }

  function stripInternal(s) {
    return String(s || '')
      .replace(/\s*\([^()]*(data-impact-stat|\.json|kb-fallback|مرجع نهایی|Canonical Source of Truth)[^()]*\)/gi, '')
      .replace(/[^.\n<>•]*(about_copy\.json|Live About page|knowledge base does not treat|This knowledge base|not the founding year on the current|source_of_truth|data-impact-stat|عدد ۶۱۲|not 612|وليس 612|kb-fallback|abadis-knowledge-base|BM25)[^.\n<>•]*\.?/gi, '')
      .replace(/[ \t]{2,}/g, ' ');
  }

  function runQuery(query) {
    if (ragIntent(query)) return;
    if (conversationalReply(query)) return;
    var hit = intent(query);
    if (hit && hit.type === 'savings') {
      onChoice('savings', { id: hit.n, fa: hit.n, en: hit.n, ar: hit.n });
      return;
    }
    if (state.mode === 'sales' && hit) {
      if (hit.type === 'volume') {
        onChoice('volume', { id: hit.id, fa: hit.id + ' L', en: hit.id + ' L', ar: hit.id + ' L' });
        return;
      }
      if (hit.type === 'solution') {
        var sol = null;
        SOLUTIONS.forEach(function (s) { if (s.id === hit.id) sol = s; });
        if (sol) { onChoice('solution', sol); return; }
      }
    }
    answerSearch(query);
  }

  function ask(query) {
    abortLive();
    open();
    var loginTry = classifyAdminLogin(query);
    if (loginTry && loginTry.ok) {
      saveAdminSession(loginTry.ok);
      addMsg('user', ' [احراز هویت مدیر ارشد]');
      addMsg('bot', fmtMd(' **خوش آمدید ' + loginTry.ok.nameFa + ' عزیز — حالت آموزش این صفحه فعال شد.**\n'
        + 'رمز فقط برای همین بارگذاری صفحه در حافظه می‌ماند و نشانهٔ قابل ساخت از روی کد منتشرشده ذخیره نمی‌شود. نکته‌ها محلی همین مرورگرند و قانون رسمی سایت برای بازدیدکنندگان دیگر نیستند:\n'
        + '• **ثبت اصلاحیه یا فکت جدید:** کافی است بنویسید `اصلاح: متن صحیح...` یا `یاد بگیر: ...` (یا مستقیماً به پاسخ قبلی بات اعتراض/اصلاحیه بنویسید).\n'
        + '• **مشاهده قوانین ثبت‌شده:** بنویسید `لیست اصلاحات`\n'
        + '• **حذف آخرین مورد:** بنویسید `حذف آخرین اصلاح`\n'
        + '• **خروج از حالت ادمین:** بنویسید `خروج ادمین`'));
      return;
    }
    if (loginTry && loginTry.failed) {
      addMsg('user', ' [تلاش ورود ناموفق]');
      addMsg('bot', fmtMd(state.lang === 'en'
        ? 'That sign-in did not match. The attempt stays in this browser only and is not sent out.'
        : state.lang === 'ar'
        ? 'لم تنجح محاولة الدخول. تُفحص داخل المتصفح ولا تُرسل إلى خارج الموقع.'
        : 'ورود انجام نشد. تلاش فقط در همین مرورگر سنجیده شد و به بیرون از سایت فرستاده نمی‌شود.'));
      return;
    }
    addMsg('user', esc(query));
    if (handleAdminCommand(query)) {
      return;
    }
    state.lastUserQuery = query;
    if (!state.kb) {
      if (window.ABADIS_KB && applyKb(window.ABADIS_KB, 'embedded', true)) {
        runQuery(query);
        return;
      }
      state.pending = state.pending || [];
      state.pending.push(query);
      return;
    }
    runQuery(query);
  }

  function resetThread() {
    logEl.textContent = '';
    choiceEl.textContent = '';
    addMsg('bot', esc(state.mode === 'academy' ? t().welcomeAcademy : t().welcomeSales));
    if (state.mode === 'sales') {
      var box = el('div', 'abadis-chat-start');
      START.forEach(function (item) {
        var btn = el('button', 'abadis-chat-choice abadis-chat-start-btn');
        btn.type = 'button';
        btn.textContent = item[state.lang] || item.fa;
        btn.addEventListener('click', function () {
          addMsg('user', esc(item[state.lang] || item.fa));
          answerStart(item);
        });
        box.appendChild(btn);
      });
      logEl.appendChild(box);
    }
  }

  function setLang(lang) {
    if (!I18N[lang]) lang = 'fa';
    state.lang = lang;
    try { sessionStorage.setItem('abadis-chat-lang', lang); } catch (e) {}
    paintChrome();
    if (!logEl || !logEl.childElementCount) resetThread();
    if (demo) {
      document.documentElement.lang = root.lang;
      document.documentElement.dir = root.dir;
      document.dispatchEvent(new CustomEvent('abadis-chat-lang', { detail: lang }));
    }
  }

  function setMode(mode) {
    state.mode = mode === 'academy' ? 'academy' : 'sales';
    root.dataset.mode = state.mode;
    paintChrome();
    if (!logEl || !logEl.childElementCount) resetThread();
  }

  function syncViewport() {
    if (!state.open || !root) return;
    var vv = window.visualViewport;
    if (vv) {
      root.style.setProperty('--ac-vvh', Math.round(vv.height) + 'px');
      root.style.setProperty('--ac-vvt', Math.max(0, Math.round(vv.offsetTop)) + 'px');
    } else {
      root.style.setProperty('--ac-vvh', window.innerHeight + 'px');
      root.style.setProperty('--ac-vvt', '0px');
    }
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
  }

  function lockMobileBody() {
    if (root.classList.contains('is-docked') || window.innerWidth > 640) return;
    if (document.body.dataset.acLocked === '1') return;
    state.savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.dataset.acLocked = '1';
    document.body.style.position = 'fixed';
    document.body.style.top = (-state.savedScrollY) + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('abadis-chat-lock');
  }

  function unlockMobileBody() {
    if (document.body.dataset.acLocked !== '1') return;
    var y = state.savedScrollY || 0;
    delete document.body.dataset.acLocked;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    document.documentElement.classList.remove('abadis-chat-lock');
    window.scrollTo(0, y);
  }

  var lastFocus = null;
  function visuallyHidden(node) {
    var n = node;
    while (n && n !== document.body) {
      if (n.hidden) return true;
      if (window.getComputedStyle) {
        var st = window.getComputedStyle(n);
        if (st && (st.display === 'none' || st.visibility === 'hidden')) return true;
      }
      n = n.parentElement;
    }
    return false;
  }
  function focusables() {
    if (!panel) return [];
    return Array.prototype.filter.call(
      panel.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, summary, [tabindex]:not([tabindex="-1"])'),
      function (node) {
        if (node.hidden || node.disabled) return false;
        if (node.closest('[hidden]')) return false;
        if (visuallyHidden(node)) return false;
        return true;
      }
    );
  }
  function onPanelKey(ev) {
    if (!state.open) return;
    if (ev.key === 'Escape') {
      ev.preventDefault();
      close();
      return;
    }
    if (ev.key !== 'Tab') return;
    var nodes = focusables();
    if (!nodes.length) return;
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    var active = document.activeElement;
    if (ev.shiftKey && (active === first || !panel.contains(active))) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && active === last) {
      ev.preventDefault();
      first.focus();
    }
  }

  function open() {
    var wasOpen = state.open;
    state.open = true;
    panel.hidden = false;
    panel.setAttribute('aria-modal', 'true');
    root.classList.add('is-open');
    lockMobileBody();
    syncViewport();
    root.querySelector('.abadis-chat-launcher').setAttribute('aria-expanded', 'true');
    if (!wasOpen) lastFocus = document.activeElement;
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
    ensureKb();
    var focusTarget = input || panel.querySelector('[data-close]');
    setTimeout(function () { if (state.open && focusTarget && focusTarget.focus) focusTarget.focus(); }, 0);
  }
  function close() {
    if (root.classList.contains('is-docked')) return;
    state.open = false;
    panel.hidden = true;
    panel.setAttribute('aria-modal', 'false');
    root.classList.remove('is-open', 'is-typing');
    unlockMobileBody();
    var launcher = root.querySelector('.abadis-chat-launcher');
    launcher.setAttribute('aria-expanded', 'false');
    if (launcher && launcher.focus) launcher.focus();
  }

  function dock(host) {
    if (!host) return;
    host.appendChild(root);
    root.classList.add('is-docked');
    open();
  }
  function float() {
    document.body.appendChild(root);
    root.classList.remove('is-docked');
  }

  function engineState() {
    var L = t();
    var tierName = state.tier === 'domestic' ? L.tier2short : state.tier === 'intl' ? L.tier3short : L.tier1short;
    var bits = [tierName];
    if (state.cutoff) bits.push(L.cutoffShort);
    if (state.kbSource === 'embedded') bits.push(L.embeddedSrc);
    return { tier: state.tier, cutoff: state.cutoff, kbSource: state.kbSource, status: bits.join(' · ') };
  }

  function emitEngine() {
    document.dispatchEvent(new CustomEvent('abadis-chat-engine', { detail: engineState() }));
  }

  function setTier(tier) {
    state.tier = tier === 'domestic' || tier === 'intl' ? tier : 'core';
    paintChrome();
  }

  function setCutoff(on) {
    state.cutoff = !!on;
    paintChrome();
  }

  function applyKb(data, source, keepLog) {
    if (!data || !data.chunks) return false;
    var hadKb = !!state.kb;
    state.kb = data;
    state.kbSource = source;
    buildIndex();
    if (!keepLog && !hadKb && (!state.pending || !state.pending.length)) {
      resetThread();
    }
    paintChrome();
    if (state.pending && state.pending.length) {
      var qList = state.pending.slice();
      state.pending = [];
      qList.forEach(function (q) { runQuery(q); });
    }
    return true;
  }

  function fallbackSrc() {
    if (script && script.src) return script.src.replace(/chatbot\.js(?:\?.*)?$/, 'kb-fallback.js');
    return '/assets/chatbot/kb-fallback.js';
  }

  function loadEmbedded() {
    kbStarted = true;
    if (applyKb(window.ABADIS_KB, 'embedded')) return;
    var node = document.createElement('script');
    node.src = fallbackSrc();
    node.onload = function () {
      if (!applyKb(window.ABADIS_KB, 'embedded')) addMsg('bot', esc(t().empty));
    };
    node.onerror = function () { addMsg('bot', esc(t().empty)); };
    document.head.appendChild(node);
  }

  var kbStarted = false;
  function ensureKb() {
    if (state.kb || kbStarted) return;
    kbStarted = true;
    fetch(kbUrl, { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error('kb');
      return r.json();
    }).then(function (data) {
      if (!applyKb(data, 'site-json', true)) throw new Error('kb');
    }).catch(function () {
      kbStarted = false;
      loadEmbedded();
    });
  }

  build();

  window.AbadisChat = {
    open: open,
    close: close,
    setLang: setLang,
    setMode: setMode,
    ask: ask,
    dock: dock,
    float: float,
    setTier: setTier,
    setCutoff: setCutoff,
    engine: engineState,
    ragDebug: function (query, lang, cb) {
      ragLoad(lang || state.lang, function (sh) {
        cb(sh ? ragSearch(sh, query, { limit: 5 }).map(function (h) {
          return { title: h.d.title, head: h.d.head, url: h.d.url, type: h.d.type, score: Math.round(h.score * 100) / 100, cover: Math.round(h.cover * 100) / 100, headBigram: !!h.headBigram };
        }) : null);
      });
    }
  };
})();
