/* Same-origin copy of the knowledge base. The chatbot loads this file only when fetch of abadis-knowledge-base.json fails (file:// or a strict cache). Not a CDN. */
window.ABADIS_KB = {
  "meta": {
    "title": "Core Abadis Knowledge Base",
    "version": "2026-10-26",
    "source_of_truth": "https://abadis-med.com for pages that already exist (About, products, certificates, contact). Approved redesign specs fill new sections and are labelled.",
    "languages": [
      "fa",
      "en",
      "ar"
    ]
  },
  "company": {
    "legal_name": {
      "fa": "شرکت دانش‌بنیان مخازن طبی آبادیس",
      "en": "Abadis Medical (knowledge-based company)",
      "ar": "شركة خزانات آباديس الطبية المعرفية"
    },
    "founding": {
      "authoritative": {
        "company_established_gregorian": 2017,
        "company_established_jalali": 1396,
        "source": "Live About page (about_copy.json, modified 2026-10-20) and the homepage: the company was established in 2017. Factory lead: factory started in 1397."
      },
      "earlier_context_on_the_same_about_page": "Disposable liners have been used in developed countries since the 1990s. In Iran, culture-building began in 2010 through Abzar Darman Persia.",
      "not_used": "1387 / 2008 is not the founding year on the current abadis-med.com About page. This knowledge base does not treat it as a fact."
    },
    "slogan": {
      "fa": "ما به اندازه یک سرانگشت اثر می‌گذاریم، به شما، به طبیعت، به جهان",
      "en": "We make a difference as small as a fingertip — for you, for nature, for the world.",
      "ar": "نُحدِث أثرًا بقدر رأس إصبع — لك، وللطبيعة، وللعالم.",
      "source": "Live About hero, SLOGAN_ABOUT in pages_company.py. The CSR page uses the same line."
    },
    "about_fa_lead": "شرکت دانش‌بنیان مخازن طبی آبادیس با نگاهی علمی، نوآورانه و دغدغه‌مند در صنعت تجهیزات پزشکی فعالیت می‌کند و به‌عنوان مجموعه‌ای پیشگام و پیشرو در تولید محصولات تخصصی کنترل عفونت، گام‌های مؤثری در ارتقای بهداشت، ایمنی و بهره‌وری مراکز درمانی برداشته است.",
    "about_en_lead": "Abadis Medical is an Iranian knowledge-based company driven by scientific thinking, innovation, and a strong sense of responsibility. As a pioneering and leading manufacturer of specialized infection control products, Abadis has made significant contributions to improving hygiene, safety, and operational efficiency in healthcare facilities.",
    "about_ar_lead": "شركة آباديس الطبية (Abadis Medical) هي شركة إيرانية قائمة على المعرفة، تتبنى نهجاً علمياً ومبتكراً ومسؤولاً في صناعة الأجهزة والمستلزمات الطبية. وبصفتها شركة رائدة وسبّاقة في تصنيع المنتجات المتخصصة في مكافحة العدوى، فقد أسهمت في الارتقاء بمستويات النظافة والسلامة والكفاءة التشغيلية في المنشآت الصحية.",
    "about": {
      "fa": {
        "source": "http://abadis-med.com about page, modified 2026-10-20",
        "intro": [
          "شرکت دانش‌بنیان مخازن طبی آبادیس با نگاهی علمی، نوآورانه و دغدغه‌مند در صنعت تجهیزات پزشکی فعالیت می‌کند و به‌عنوان مجموعه‌ای پیشگام و پیشرو در تولید محصولات تخصصی کنترل عفونت، گام‌های مؤثری در ارتقای بهداشت، ایمنی و بهره‌وری مراکز درمانی برداشته است.",
          "آبادیس با تکیه بر دانش مهندسی، فناوری‌های نوین و شناخت نیازهای مراکز درمانی، مسیر خود را از تولید یک محصول موفق آغاز کرده و امروز با رویکردی راهکارمحور، به‌سوی توسعه مجموعه‌ای از راهکارهای تخصصی برای مراقبت ایمن‌تر و کارآمدتر حرکت می‌کند."
        ],
        "mission_h": "ماموریت ما",
        "mission": [
          "مأموریت آبادیس، ارائه راهکارها و محصولات تخصصی برای مدیریت بهینه مایعات و ترشحات، مدیریت هوشمند و بهینه ضایعات و زباله‌های بیمارستانی، کمک به جلوگیری از انتشار عفونت‌ها و ارتقای ایمنی و کارایی مراکز درمانی است.",
          "آبادیس با نگاهی علمی و بهره‌گیری از فناوری‌های پیشرفته، نوآوری مستمر، مدیریت هوشمند و سرمایه انسانی متخصص، توسعه راهکارهای پایدار را با هدف حفاظت از سلامت بیماران و کادر درمان، کاهش هزینه‌های عملیاتی، صرفه‌جویی در منابع و حفاظت از محیط زیست دنبال می‌کند."
        ],
        "vision_h": "چشم‌انداز ما",
        "vision": [
          "چشم‌انداز آبادیس، حفظ جایگاه پیشگام و پیشرو در صنعت تجهیزات پزشکی ایران و تبدیل‌شدن به یکی از توسعه‌دهندگان برجسته راهکارهای تخصصی مراقبت بیمارستانی در بازارهای منطقه‌ای و بین‌المللی است.",
          "آبادیس در پنج‌ساله سوم رشد و توسعه خود، حرکت از یک محصول موفق به مجموعه‌ای از راهکارهای تخصصی را بر پایه سه محور راهبردی دنبال می‌کند:"
        ],
        "pillars": [
          "توسعه بازار و صادرات: حفظ و گسترش جایگاه پیشرو در سیستم‌های ساکشن، تکمیل سبد محصولات و توسعه بازارهای بین‌المللی.",
          "توسعه محصولات تخصصی: طراحی و تجاری‌سازی محصولات جدید در حوزه ایمنی و مراقبت از راه هوایی، از جمله مسواک ساکشن، فیکسر لوله تراشه و تجهیزات مرتبط.",
          "توسعه فناوری‌های آینده: تبدیل تحقیقات حوزه فناوری مواد و PVA به راهکارهای عملیاتی و محصولات نوین در کنترل آلودگی و مدیریت پسماند."
        ],
        "vision_close": [
          "آینده آبادیس بر پیوند دانش، نوآوری، مدیریت هوشمند و توسعه پایدار استوار است؛ آینده‌ای که در آن رشد کسب‌وکار با اثرگذاری واقعی بر سلامت انسان و محیط زیست همراه خواهد بود."
        ],
        "achieve_h": "دستاوردها و توانمندی‌ها",
        "achieve": [
          "آبادیس به‌عنوان نخستین و بزرگ‌ترین تولیدکننده کیسه ساکشن یک‌بارمصرف در ایران، با اتکا به سوابق مجوزهای تولید وزارت صنعت، معدن و تجارت، توان تولید واقعی و حضور گسترده در بازار، جایگاهی ممتاز در صنعت تجهیزات پزشکی کشور به دست آورده است.",
          "امروز آبادیس با سهم حدود ۹۰ درصدی از بازار داخلی کیسه ساکشن، پوشش سراسری در هر ۳۱ استان کشور و عرضه سبد متنوع محصولات خود به ۱٬۲۸۴ مرکز درمانی فعال (۱٬۲۴۲ بیمارستان و ۴۲ مرکز جراحی)، نقشی پیشرو در توسعه سیستم‌های ساکشن بیمارستانی ایفا می‌کند.",
          "تکمیل سیستم ساکشن با محصولاتی شامل کیسه ساکشن، ساکشن تیوب، انواع فیلتر، مخازن، رگولاتورها، پایه و ترولی، اتصالات و تجهیزات جانبی، از مهم‌ترین دستاوردهای این مجموعه است.",
          "زیرساخت‌های مدرن تولید، سیستم‌های کنترل کیفیت، شبکه نمایندگان، توسعه صادرات و سرمایه انسانی متخصص آبادیس، پشتوانه رشد و پیشرفت این شرکت هستند.",
          "آبادیس همچنین با بهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و توسعه کاربردهای هوش مصنوعی (AI)، در مسیر مدیریت و سازماندهی هوشمندتر، افزایش بهره‌وری و تصمیم‌گیری دقیق‌تر حرکت می‌کند."
        ],
        "history_h": "تاریخچه و پیشینه مجموعه دانش بنیان آبادیس",
        "history": [
          "کیسه‌های ساکشن یک‌بارمصرف از دهه ۱۹۹۰ در کشورهای توسعه‌یافته مورد استفاده قرار گرفتند. در ایران، از سال ۲۰۱۰ میلادی، فرهنگ‌سازی استفاده از این محصول توسط مدیران و بنیان‌گذاران شرکت ابزار درمان پرشیا آغاز شد.",
          "تجربه فعالیت در حوزه واردات و تأمین تجهیزات پزشکی، شناخت نیازهای مراکز درمانی و باور به توان تولید داخلی، زمینه‌ساز تأسیس شرکت مخازن طبی آبادیس در سال ۱۳۹۶ شد."
        ],
        "phases": [
          {
            "h": "مرحله ابتدایی؛ پیشگامی در مدیریت مایعات و ترشحات",
            "p": [
              "آبادیس فعالیت خود را با تولید کیسه ساکشن یک‌بارمصرف آغاز کرد و با توسعه ظرفیت تولید و فرهنگ‌سازی، به نخستین و بزرگ‌ترین تولیدکننده این محصول در ایران تبدیل شد. این مسیر با تکمیل سیستم ساکشن و توسعه تیوب، انواع فیلتر، مخزن، رگولاتور و تجهیزات جانبی ادامه یافت."
            ]
          },
          {
            "h": "مرحله کنونی؛ توسعه ایمنی و مراقبت از راه هوایی",
            "p": [
              "آبادیس با تکیه بر تجربیات صنعتی، توانمندی‌های دانش‌بنیان و رویکردی راهکارمحور، توسعه محصولات تخصصی جدید از جمله مسواک ساکشن، فیکسر لوله تراشه و تجهیزات مرتبط را در دستور کار قرار داده است."
            ]
          },
          {
            "h": "مرحله آینده؛ نوآوری در فناوری مواد و مدیریت پسماند",
            "p": [
              "تحقیق و توسعه محصولات مبتنی بر PVA و فناوری‌های نوین مواد، با هدف دستیابی به راهکارهای پایدار و عملیاتی در کنترل آلودگی و مدیریت پسماندهای بیمارستانی، از برنامه‌های آینده آبادیس است."
            ]
          }
        ],
        "history_close": [
          "این مسیر، روایت تحول آبادیس از تولید یک محصول موفق به توسعه مجموعه‌ای از راهکارهای تخصصی در پنج‌ساله سوم فعالیت شرکت است."
        ],
        "commit_h": "تعهد ما",
        "commit_lead": [
          "اثرگذاری واقعی، بنیان تعهد آبادیس است.",
          "این باور، مبنای شکل‌گیری خانواده سبز آبادیس است؛ خانواده‌ای متشکل از سرمایه انسانی شرکت، متخصصان، نمایندگان و مراکز درمانی همراه که پیشرفت صنعت سلامت را در کنار مسئولیت‌پذیری اجتماعی و حفاظت از محیط زیست دنبال می‌کنند."
        ],
        "commit_items": [
          "کمک به کنترل عفونت‌های بیمارستانی و ارتقای ایمنی بیماران و کادر درمان",
          "مدیریت هوشمند و بهینه ضایعات بیمارستانی و کاهش خطرات ناشی از آلودگی",
          "حفاظت از محیط زیست، صرفه‌جویی در منابع و حرکت بر مبنای توسعه پایدار",
          "توسعه راهکارهای علمی و نوآورانه برای مراقبت ایمن‌تر و کارآمدتر",
          "حمایت از پزشکان، پرستاران، متخصصان تجهیزات پزشکی و فعالان حوزه سلامت",
          "رشد و توانمندسازی سرمایه انسانی و گسترش فرهنگ یادگیری، همکاری و مسئولیت‌پذیری"
        ],
        "commit_close": [
          "آبادیس باور دارد اثرگذاری واقعی از اقدامات کوچک آغاز می‌شود و با همراهی خانواده سبز آبادیس، می‌تواند به ساختن آینده‌ای سالم‌تر و پایدارتر کمک کند."
        ],
        "goals_h": "اهداف ما",
        "goals_lead": [
          "آبادیس با نگاه علمی، مدیریت هوشمند، کیفیت بالا و نوآوری مستمر، اهداف خود را بر پایه رشد پایدار، توسعه فناوری و اثرگذاری واقعی دنبال می‌کند."
        ],
        "goals": [
          "رهبری بازار و صادرات: حفظ جایگاه پیشرو در سیستم‌های ساکشن، توسعه بازارهای بین‌المللی و ایجاد همکاری‌های پایدار.",
          "توسعه محصولات و راهکارها: تکمیل سبد محصولات و توسعه راهکارهای تخصصی برای ایمنی مراقبت، کنترل عفونت و مدیریت مایعات بیمارستانی.",
          "تحقیق و توسعه: تبدیل دانش و فناوری مواد، از جمله PVA، به محصولات کاربردی و راهکارهای نوین و پایدار برای مدیریت پسماند.",
          "مدیریت هوشمند: توسعه هوش تجاری، تحلیل داده‌ها و کاربردهای هوش مصنوعی برای افزایش بهره‌وری، تصمیم‌گیری دقیق و بهبود فرایندهای سازمانی.",
          "سرمایه انسانی و آکادمی آبادیس: توسعه برنامه‌های آموزشی و راه‌اندازی آکادمی آبادیس با هدف توانمندسازی سرمایه انسانی، ارتقای دانش فعالان حوزه تجهیزات پزشکی و کمک به پیشرفت این صنعت.",
          "توسعه پایدار و مسئولیت اجتماعی: کاهش مصرف منابع، حفاظت از محیط زیست و گسترش فرهنگ اثرگذاری و مسئولیت‌پذیری در خانواده سبز آبادیس."
        ]
      },
      "en": {
        "source": "http://abadis-med.com about page, modified 2026-10-20",
        "intro": [
          "Abadis Medical is an Iranian knowledge-based company driven by scientific thinking, innovation, and a strong sense of responsibility. As a pioneering and leading manufacturer of specialized infection control products, Abadis has made significant contributions to improving hygiene, safety, and operational efficiency in healthcare facilities.",
          "Built on engineering expertise, advanced technologies, and a deep understanding of healthcare needs, Abadis began its journey with one successful product. Today, with a solution-oriented approach, the company is evolving toward a comprehensive portfolio of specialized solutions for safer and more efficient healthcare."
        ],
        "mission_h": "Our Mission:",
        "mission": [
          "The mission of Abadis Medical is to provide specialized products and solutions for efficient hospital fluid and secretion management, intelligent and optimized medical waste management, preventing the spread of infections, and enhancing healthcare safety and operational efficiency.",
          "Through scientific expertise, advanced technologies, continuous innovation, intelligent management, and skilled human capital, Abadis is committed to developing sustainable solutions that protect patients and healthcare professionals, reduce operational costs, conserve resources, and safeguard the environment."
        ],
        "vision_h": "Our Vision:",
        "vision": [
          "The vision of Abadis Medical is to maintain its pioneering and leading position in Iran’s medical device industry while becoming a recognized developer of specialized healthcare solutions in regional and international markets.",
          "As Abadis enters its third five-year chapter of growth and development, the company is advancing from one successful product to a comprehensive portfolio of specialized solutions, guided by three strategic growth pillars:"
        ],
        "pillars": [
          "Market Expansion & Exports: Strengthening its leadership in hospital suction systems, expanding its product portfolio, and developing international markets.",
          "Specialized Product Development: Designing and commercializing new products for airway safety and care, including suction toothbrushes, endotracheal tube holders, and related medical devices.",
          "Future Technologies: Transforming research in advanced materials and PVA technologies into practical solutions and innovative products for contamination control and medical waste management."
        ],
        "vision_close": [
          "Abadis envisions a future built on scientific knowledge, innovation, intelligent management, and sustainable development — where business growth creates a meaningful impact on human health and the environment."
        ],
        "achieve_h": "Achievements & Capabilities:",
        "achieve": [
          "As Iran’s first and largest manufacturer of disposable suction bags, Abadis Medical has established a distinguished position in the medical device industry, supported by its manufacturing licensing history with Iran’s Ministry of Industry, Mine and Trade, actual production capabilities, and extensive market presence.",
          "Today, Abadis holds an estimated 90% share of Iran’s domestic disposable suction bag market, maintains nationwide sales coverage across all 31 provinces, and supplies its diverse product portfolio to 1,284 active healthcare centers (1,242 hospitals and 42 surgery centers), playing a leading role in the development of hospital suction systems.",
          "The company’s comprehensive suction system portfolio includes disposable suction bags, suction tubing, various types of filters, canisters, vacuum regulators, stands, trolleys, connectors, and related accessories.",
          "Modern manufacturing infrastructure, quality control systems, an established distribution network, expanding export operations, and Abadis’ skilled human capital form the foundation of the company’s continuous growth and progress.",
          "Abadis also leverages Business Intelligence (BI), data analytics, and emerging Artificial Intelligence (AI) applications to support smarter management, more efficient operations, greater productivity, and more informed decision-making."
        ],
        "history_h": "History and Background of Abadis Knowledge-Based Group",
        "history": [
          "Disposable suction bags have been used in developed countries since the 1990s. In Iran, efforts to introduce and promote these products began in 2010 through the management and founders of Abzar Darman Persia.",
          "Their experience in medical equipment importation and supply, understanding of healthcare needs, and belief in domestic manufacturing laid the foundation for the establishment of Abadis Medical in 2017."
        ],
        "phases": [
          {
            "h": "Initial Phase — Pioneering Hospital Fluid and Secretion Management",
            "p": [
              "Abadis began by manufacturing disposable suction bags and promoting their adoption across healthcare facilities, becoming Iran’s first and largest manufacturer of these products. This journey continued with the development of comprehensive suction systems, including suction tubing, various filters, canisters, vacuum regulators, and related accessories."
            ]
          },
          {
            "h": "Current Phase — Advancing Airway Safety and Care",
            "p": [
              "Building on its industrial experience, knowledge-based capabilities, and solution-oriented approach, Abadis is developing new specialized products, including suction toothbrushes, endotracheal tube holders, and related medical devices."
            ]
          },
          {
            "h": "Future Phase — Innovation in Material Technologies and Waste Management",
            "p": [
              "Research and development in PVA-based products and advanced material technologies form part of Abadis’ future plans, with the aim of delivering practical and sustainable solutions for contamination control and hospital waste management."
            ]
          }
        ],
        "history_close": [
          "This journey reflects the evolution of Abadis from one successful product to a comprehensive portfolio of specialized solutions in its third five-year chapter of development."
        ],
        "commit_h": "Our Commitment",
        "commit_lead": [
          "Making a real impact is at the heart of Abadis’ commitment.",
          "This belief is the foundation of the Abadis Green Family — a community bringing together the company’s human capital, healthcare professionals, distributors, and healthcare partners who share a commitment to advancing healthcare, social responsibility, and environmental protection."
        ],
        "commit_items": [
          "Supporting hospital infection control and enhancing the safety of patients and healthcare professionals.",
          "Promoting intelligent and efficient medical waste management while reducing contamination risks.",
          "Protecting the environment, conserving resources, and operating in line with sustainable development principles.",
          "Developing scientific and innovative solutions for safer and more efficient healthcare.",
          "Supporting physicians, nurses, medical equipment specialists, and healthcare professionals.",
          "Investing in human capital development and promoting continuous learning, collaboration, and responsibility."
        ],
        "commit_close": [
          "Abadis believes that meaningful impact begins with small actions. Together with the Abadis Green Family, these actions can contribute to a healthier and more sustainable future."
        ],
        "goals_h": "Our Goals",
        "goals_lead": [
          "With a scientific mindset, intelligent management, high quality standards, and continuous innovation, Abadis pursues its objectives through sustainable growth, technological development, and meaningful impact."
        ],
        "goals": [
          "Market Leadership & Exports: Maintaining its leading position in hospital suction systems, expanding international markets, and establishing long-term business partnerships.",
          "Product & Solution Development: Expanding its product portfolio and developing specialized solutions for patient safety, infection control, and hospital fluid management.",
          "Research & Development: Transforming scientific knowledge and advanced material technologies, including PVA, into practical products and innovative, sustainable waste management solutions.",
          "Intelligent Management: Advancing Business Intelligence, data analytics, and Artificial Intelligence applications to improve productivity, decision-making, and organizational efficiency.",
          "Human Capital & Abadis Academy: Developing educational programs and establishing Abadis Academy to empower human capital, enhance the knowledge and skills of medical device professionals, and contribute to the advancement of the industry.",
          "Sustainability & Social Responsibility: Conserving resources, protecting the environment, and strengthening a culture of meaningful impact and shared responsibility within the Abadis Green Family."
        ]
      },
      "ar": {
        "source": "http://abadis-med.com about page, modified 2026-10-20",
        "intro": [
          "شركة آباديس الطبية (Abadis Medical) هي شركة إيرانية قائمة على المعرفة، تتبنى نهجاً علمياً ومبتكراً ومسؤولاً في صناعة الأجهزة والمستلزمات الطبية. وبصفتها شركة رائدة وسبّاقة في تصنيع المنتجات المتخصصة في مكافحة العدوى، فقد أسهمت في الارتقاء بمستويات النظافة والسلامة والكفاءة التشغيلية في المنشآت الصحية.",
          "وانطلاقاً من خبرتها الهندسية والتقنيات الحديثة وفهمها العميق لاحتياجات المؤسسات الصحية، بدأت آباديس مسيرتها بمنتج واحد ناجح. واليوم، تتجه الشركة، من خلال نهج يرتكز على تقديم الحلول المتكاملة، نحو تطوير مجموعة شاملة من الحلول المتخصصة لرعاية صحية أكثر أماناً وكفاءة."
        ],
        "mission_h": "رسالتنا:",
        "mission": [
          "تتمثل رسالة آباديس الطبية في تقديم منتجات وحلول متخصصة للإدارة الفعّالة للسوائل والإفرازات في المستشفيات، والإدارة الذكية والمثلى للنفايات الطبية، والمساعدة في منع انتشار العدوى، وتعزيز سلامة الرعاية الصحية وكفاءتها التشغيلية.",
          "ومن خلال الخبرة العلمية والتقنيات المتقدمة والابتكار المستمر والإدارة الذكية وكوادرها البشرية المتخصصة، تلتزم آباديس بتطوير حلول مستدامة تسهم في حماية المرضى والعاملين في القطاع الصحي، وخفض التكاليف التشغيلية، وترشيد استهلاك الموارد، والحفاظ على البيئة."
        ],
        "vision_h": "رؤيتنا:",
        "vision": [
          "تتمثل رؤية آباديس في الحفاظ على مكانتها السبّاقة والريادية في صناعة الأجهزة والمستلزمات الطبية في إيران، وأن تصبح إحدى الشركات البارزة في تطوير الحلول المتخصصة للرعاية الصحية في الأسواق الإقليمية والدولية.",
          "ومع دخول آباديس مرحلتها الخمسية الثالثة من النمو والتطوير، تواصل الشركة تحولها من منتج واحد ناجح إلى مجموعة متكاملة من الحلول المتخصصة، استناداً إلى ثلاثة محاور استراتيجية للنمو:"
        ],
        "pillars": [
          "توسيع الأسواق والصادرات: تعزيز مكانتها الريادية في أنظمة الشفط الطبي بالمستشفيات، وتوسيع مجموعة منتجاتها، وتنمية حضورها في الأسواق الدولية.",
          "تطوير المنتجات المتخصصة: تصميم وتسويق منتجات جديدة في مجال سلامة ورعاية مجرى الهواء، بما في ذلك فراشي الأسنان المزودة بخاصية الشفط، ومثبتات أنابيب التنفس الرغامية، والأجهزة الطبية ذات الصلة.",
          "تطوير تقنيات المستقبل: تحويل الأبحاث في مجال المواد المتقدمة وتقنيات بولي فينيل الكحول (PVA) إلى حلول عملية ومنتجات مبتكرة للتحكم في التلوث وإدارة النفايات الطبية."
        ],
        "vision_close": [
          "وتستند رؤية آباديس للمستقبل إلى التكامل بين المعرفة العلمية والابتكار والإدارة الذكية والتنمية المستدامة، بما يضمن أن يسهم نمو أعمالها في إحداث أثر حقيقي وإيجابي على صحة الإنسان والبيئة."
        ],
        "achieve_h": "إنجازاتنا وقدراتنا:",
        "achieve": [
          "بصفتها أول وأكبر شركة مصنّعة لأكياس الشفط الطبية ذات الاستخدام الواحد في إيران، حققت آباديس مكانة متميزة في صناعة الأجهزة والمستلزمات الطبية، مستندةً إلى سجل تراخيص التصنيع الصادرة عن وزارة الصناعة والمناجم والتجارة الإيرانية، وقدراتها الإنتاجية الفعلية، وحضورها الواسع في السوق.",
          "واليوم، تستحوذ آباديس على حصة تُقدّر بنحو ٩٠٪ من السوق المحلية الإيرانية لأكياس الشفط ذات الاستخدام الواحد، وتغطي مبيعاتها جميع المحافظات الـ ٣١، وتوفر مجموعتها المتنوعة من المنتجات لـ ١٬٢٨٤ مركزاً علاجياً نشطاً (١٬٢٤٢ مستشفى و٤٢ مركز جراحة)، مما يعزز دورها الريادي في تطوير أنظمة الشفط الطبي للمستشفيات.",
          "وتشمل مجموعة منتجات الشركة المتكاملة أكياس الشفط الطبية ذات الاستخدام الواحد، وأنابيب الشفط، وأنواع الفلاتر المختلفة، وحاويات تجميع السوائل، ومنظّمات التفريغ، والحوامل والعربات المتنقلة، والوصلات والملحقات ذات الصلة.",
          "وتشكّل البنية التحتية الحديثة للتصنيع، وأنظمة مراقبة الجودة، وشبكة التوزيع المعتمدة، والتوسع في الأنشطة التصديرية، إلى جانب الكوادر البشرية المتخصصة في آباديس، الأساس المتين لنمو الشركة وتقدمها المستمر.",
          "كما توظّف آباديس تقنيات ذكاء الأعمال (BI)، وتحليل البيانات، وتعمل على تطوير تطبيقات الذكاء الاصطناعي (AI)، بهدف تعزيز الإدارة الذكية، وتحسين تنظيم العمليات، ورفع الإنتاجية، ودعم اتخاذ القرارات المبنية على البيانات."
        ],
        "history_h": "التاريخ والخلفية لمجموعة أبادیس المعرفية",
        "history": [
          "بدأ استخدام أكياس الشفط الطبية ذات الاستخدام الواحد في الدول المتقدمة منذ تسعينيات القرن الماضي. وفي إيران، انطلقت جهود التعريف بهذه المنتجات ونشر ثقافة استخدامها عام 2010، من خلال مديري ومؤسسي شركة ابزار درمان پرشيا (Abzar Darman Persia).",
          "وقد أسهمت الخبرة المكتسبة في مجال استيراد وتوريد المعدات الطبية، وفهم احتياجات المؤسسات الصحية، والإيمان بقدرات التصنيع المحلي، في تأسيس شركة آباديس الطبية عام 2017."
        ],
        "phases": [
          {
            "h": "المرحلة الأولى — الريادة في إدارة السوائل والإفرازات بالمستشفيات",
            "p": [
              "بدأت آباديس نشاطها بتصنيع أكياس الشفط الطبية ذات الاستخدام الواحد، ومع تطوير قدراتها الإنتاجية ونشر ثقافة استخدام هذه المنتجات، أصبحت أول وأكبر شركة مصنّعة لها في إيران.",
              "واستمرت هذه المسيرة من خلال تطوير أنظمة شفط طبية متكاملة، تشمل أنابيب الشفط، وأنواع الفلاتر المختلفة، وحاويات تجميع السوائل، ومنظّمات التفريغ، والملحقات ذات الصلة."
            ]
          },
          {
            "h": "المرحلة الحالية — تطوير حلول سلامة ورعاية مجرى الهواء",
            "p": [
              "انطلاقاً من خبرتها الصناعية وقدراتها القائمة على المعرفة ونهجها المرتكز على الحلول، وضعت آباديس تطوير منتجات طبية متخصصة جديدة ضمن خططها، بما في ذلك فراشي الأسنان المزودة بخاصية الشفط، ومثبتات أنابيب التنفس الرغامية، والأجهزة ذات الصلة."
            ]
          },
          {
            "h": "المرحلة المستقبلية — الابتكار في تقنيات المواد وإدارة النفايات الطبية",
            "p": [
              "تشكّل الأبحاث المتعلقة بالمنتجات القائمة على مادة بولي فينيل الكحول (PVA) وتقنيات المواد المتقدمة جزءاً من خطط آباديس المستقبلية، بهدف تطوير حلول عملية ومستدامة للتحكم في التلوث وإدارة النفايات الطبية بالمستشفيات."
            ]
          }
        ],
        "history_close": [
          "وتعكس هذه المسيرة تحوّل آباديس من تصنيع منتج واحد ناجح إلى تطوير مجموعة متكاملة من الحلول المتخصصة، مع دخول مرحلتها الخمسية الثالثة من النمو والتطوير."
        ],
        "commit_h": "التزامنا",
        "commit_lead": [
          "إحداث أثر حقيقي هو جوهر التزام آباديس.",
          "ويمثّل هذا الإيمان الأساس الذي قامت عليه عائلة آباديس الخضراء (Abadis Green Family)، وهي مجتمع يجمع الكوادر البشرية للشركة، والمتخصصين، والموزعين، والشركاء من المؤسسات الصحية، حول رؤية مشتركة لتطوير الرعاية الصحية وتعزيز المسؤولية الاجتماعية وحماية البيئة."
        ],
        "commit_items": [
          "دعم مكافحة العدوى في المستشفيات وتعزيز سلامة المرضى والعاملين في القطاع الصحي.",
          "تطوير الإدارة الذكية والفعّالة للنفايات الطبية والحد من مخاطر التلوث.",
          "حماية البيئة، وترشيد استهلاك الموارد، والعمل وفق مبادئ التنمية المستدامة.",
          "تطوير حلول علمية ومبتكرة لرعاية صحية أكثر أماناً وكفاءة.",
          "دعم الأطباء والممرضين والمتخصصين في الأجهزة والمستلزمات الطبية وجميع العاملين في القطاع الصحي.",
          "الاستثمار في تنمية الكوادر البشرية وتعزيز ثقافة التعلم المستمر والتعاون والمسؤولية."
        ],
        "commit_close": [
          "وتؤمن آباديس بأن الأثر الحقيقي يبدأ بخطوات صغيرة، وأن هذه الخطوات، بتعاون عائلة آباديس الخضراء، يمكن أن تسهم في بناء مستقبل أكثر صحة واستدامة."
        ],
        "goals_h": "أهدافنا",
        "goals_lead": [
          "من خلال التفكير العلمي والإدارة الذكية ومعايير الجودة العالية والابتكار المستمر، تسعى آباديس إلى تحقيق أهدافها على أساس النمو المستدام والتطوير التكنولوجي وإحداث أثر حقيقي."
        ],
        "goals": [
          "الريادة في الأسواق والتصدير: الحفاظ على مكانتها الرائدة في أنظمة الشفط الطبي، والتوسع في الأسواق الدولية، وبناء شراكات تجارية طويلة الأمد.",
          "تطوير المنتجات والحلول: توسيع مجموعة المنتجات وتطوير حلول متخصصة لتعزيز سلامة المرضى، ومكافحة العدوى، وإدارة السوائل والإفرازات بالمستشفيات.",
          "البحث والتطوير: تحويل المعرفة العلمية وتقنيات المواد المتقدمة، بما فيها PVA، إلى منتجات عملية وحلول مبتكرة ومستدامة لإدارة النفايات الطبية.",
          "الإدارة الذكية: تطوير ذكاء الأعمال وتحليل البيانات وتطبيقات الذكاء الاصطناعي بهدف رفع الإنتاجية، وتحسين اتخاذ القرارات، وتعزيز كفاءة العمليات التنظيمية.",
          "تنمية الكوادر البشرية وأكاديمية آباديس: تطوير البرامج التعليمية وإنشاء أكاديمية آباديس لتمكين الكوادر البشرية، والارتقاء بمعارف ومهارات العاملين في قطاع الأجهزة والمستلزمات الطبية، والمساهمة في تقدم هذه الصناعة.",
          "التنمية المستدامة والمسؤولية الاجتماعية: ترشيد استهلاك الموارد، وحماية البيئة، وتعزيز ثقافة التأثير الإيجابي والمسؤولية المشتركة ضمن عائلة آباديس الخضراء."
        ]
      }
    },
    "stats": {
      "active_centres_redesign_list": 1284,
      "active_centres_note": "Homepage impact counter is data-impact-stat=\"1284\". 612 is not the current homepage figure.",
      "users": 11112,
      "satisfaction_percent": 98.99,
      "failure_percent": 0.0018,
      "annual_liner_capacity": "5 million",
      "domestic_liner_share_about_page": "about 90 percent",
      "provinces_about_page": 28,
      "customers_about_page": "more than 1000",
      "source": "Homepage impact counters and the 2026-10-20 About page. The figures are not interchangeable.",
      "annual_water_savings": "صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر"
    },
    "contact": {
      "phones": [
        "02192001017",
        "02122671845",
        "02122205502",
        "02122215503",
        "02122218910"
      ],
      "fax": "02141425555 | داخلی 28544",
      "extensions": {
        "management": "12",
        "sales": "11",
        "finance": "32"
      },
      "email": "info@abadis-med.com",
      "whatsapp": "https://wa.me/989100145809",
      "hq": {
        "fa": "ایران، تهران، قیطریه، خیابان اندرزگو، پلاک 104، واحد2",
        "en": "Iran, Tehran, Qeytarieh, Andarzgoo St., No. 104, Unit 2",
        "postal": "1935839683",
        "neshan": "https://neshan.org/maps/places/9399a4513b6974a287127c06bd9269b9",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=35.79866,51.44826"
      },
      "factory": {
        "fa": "ایران،تهران،شهرک صنعتی شمس آباد، بلوار گلستان، کوچه گلشن ۱۹،پلاک۱۷",
        "en": "Iran, Tehran, Shamsabad Industrial Town, Golestan Blvd, Golshan 19, No. 17",
        "postal": "1834165776"
      }
    },
    "contact_blurb": {
      "fa": "مرکز تماس ۰۲۱۹۲۰۰۱۰۱۷، فروش داخلی ۱۱، واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹، info@abadis-med.com. دفتر: قیطریه، اندرزگو، پلاک ۱۰۴، واحد ۲. کارخانه: شمس‌آباد، گلستان، گلشن ۱۹، پلاک ۱۷.",
      "en": "Call centre 02192001017, sales extension 11, WhatsApp +989100145809, info@abadis-med.com. Office: Qeytarieh, Andarzgoo, No. 104, Unit 2. Factory: Shamsabad, Golestan, Golshan 19, No. 17.",
      "ar": "مركز الاتصال 02192001017، المبيعات التحويلة 11، واتساب +989100145809، info@abadis-med.com. المكتب: قيطريه، أندرزغو، رقم 104، وحدة 2. المصنع: شمس آباد، گلستان، گلشن 19، رقم 17."
    },
    "executive_team": [
      {
        "name_fa": "ابوالفضل حسنعلی",
        "name_en": "Abolfazl Hassanali",
        "role_fa": "رئیس هیئت مدیره",
        "role_en": "Chairman of the Board",
        "dept": "board"
      },
      {
        "name_fa": "علیرضا حسنعلی",
        "name_en": "Alireza Hassanali",
        "role_fa": "مدیرعامل",
        "role_en": "CEO",
        "dept": "board"
      },
      {
        "name_fa": "نوید حسنعلی",
        "name_en": "Navid Hassanali",
        "role_fa": "معاونت بازرگانی و فروش",
        "role_en": "CCO / VP of Commercial & Sales",
        "dept": "sales"
      },
      {
        "name_fa": "میلاد پورحسن",
        "name_en": "Milad Pour Hassan",
        "role_fa": "مشاور عالی مدیر عامل",
        "role_en": "Senior Advisor to the CEO",
        "dept": "board"
      },
      {
        "name_fa": "مژده مهین دوست",
        "name_en": "Mozhdeh Mahindost",
        "role_fa": "مدیر مالی",
        "role_en": "CFO / Financial Manager",
        "dept": "finance"
      },
      {
        "name_fa": "محمد مهدی احمدی",
        "name_en": "Mohammad Mehdi Ahmadi",
        "role_fa": "مدیر کارخانه",
        "role_en": "Factory Manager",
        "dept": "production"
      },
      {
        "name_fa": "نازنین اخوان طباطبایی",
        "name_en": "Nazanin Akhavan Tabatabaei",
        "role_fa": "مدیر امور حقوقی",
        "role_en": "Legal Affairs Manager",
        "dept": "legal"
      },
      {
        "name_fa": "نازنین حسنعلی",
        "name_en": "Nazanin Hassanali",
        "role_fa": "مدیر روابط عمومی",
        "role_en": "Public Relations (PR) Manager",
        "dept": "pr"
      },
      {
        "name_fa": "نیلوفر شرفی",
        "name_en": "Niloufar Sharafi",
        "role_fa": "کارشناس ارشد تامین و بازرگانی",
        "role_en": "Senior Procurement & Commercial Specialist",
        "dept": "sales"
      },
      {
        "name_fa": "روژان کوکبی",
        "name_en": "Rojan Kokabi",
        "role_fa": "کارشناس فروش و امور مشتریان",
        "role_en": "Sales Account Executive / Sales Expert",
        "dept": "sales"
      },
      {
        "name_fa": "امیر محسن زاده",
        "name_en": "Amir Mohsenzadeh",
        "role_fa": "کارشناس فروش و امور مشتریان",
        "role_en": "Sales Account Executive / Sales Expert",
        "dept": "sales"
      },
      {
        "name_fa": "محبوبه رعیتی",
        "name_en": "Mahbube Rayati",
        "role_fa": "کارشناس فروش و امور مشتریان",
        "role_en": "Sales Account Executive / Sales Expert",
        "dept": "sales"
      },
      {
        "name_fa": "زهرا ناطقی",
        "name_en": "Zahra Nateghi",
        "role_fa": "کارشناس فروش و امور مشتریان",
        "role_en": "Sales Account Executive / Sales Expert",
        "dept": "sales"
      },
      {
        "name_fa": "سونا هاشمیان",
        "name_en": "Sona Hashemian",
        "role_fa": "کارشناس فروش و امور مشتریان",
        "role_en": "Sales Account Executive / Sales Expert",
        "dept": "sales"
      },
      {
        "name_fa": "هلیا تیموری",
        "name_en": "Helia Teymouri",
        "role_fa": "کارشناس عملیات فروش (پشتیبانی فروش)",
        "role_en": "Sales Operations Specialist / Sales Support",
        "dept": "sales"
      },
      {
        "name_fa": "الهه رستمی",
        "name_en": "Elaheh Rostami",
        "role_fa": "کارشناس بازرگانی",
        "role_en": "Commercial Specialist",
        "dept": "sales"
      },
      {
        "name_fa": "مائده ناصری",
        "name_en": "Maedeh Naseri",
        "role_fa": "مدیر تضمین کیفیت",
        "role_en": "Quality Assurance (QC/QA) Manager",
        "dept": "qc"
      },
      {
        "name_fa": "مهران خلیلی",
        "name_en": "Mehran Khalili",
        "role_fa": "سرپرست تولید",
        "role_en": "Production Supervisor",
        "dept": "production"
      },
      {
        "name_fa": "علی سینا صالحی",
        "name_en": "Ali Sina Salehi",
        "role_fa": "مدیر فناوری اطلاعات",
        "role_en": "IT Manager",
        "dept": "it"
      },
      {
        "name_fa": "کیمیا قدیمی",
        "name_en": "Kimia Ghadimi",
        "role_fa": "کارشناس حسابداری",
        "role_en": "Accountant",
        "dept": "finance"
      },
      {
        "name_fa": "امیرعرشیا تقوی",
        "name_en": "Amirarshia Taghavi",
        "role_fa": "کارشناس نصب و خدمات فنی",
        "role_en": "Installation & Technical Service Specialist",
        "dept": "technical"
      },
      {
        "name_fa": "میثم اسدالهی",
        "name_en": "Meysam Asadollahi",
        "role_fa": "انباردار",
        "role_en": "Warehouse & Store Keeper",
        "dept": "logistics"
      },
      {
        "name_fa": "پوریا فرهنگ",
        "name_en": "Pouriya Farhang",
        "role_fa": "تحصیلدار",
        "role_en": "Collector / Administrative Courier",
        "dept": "logistics"
      },
      {
        "name_fa": "محمد قائم پناه",
        "name_en": "Mohammad Ghaem Panah",
        "role_fa": "مسئول تحویل کالا",
        "role_en": "Product Delivery & Transport Manager",
        "dept": "logistics"
      }
    ]
  },
  "catalog": [
    {
      "id": "canisters-liners",
      "title": {
        "fa": "مخازن و کیسه‌های ساکشن",
        "en": "Suction canisters and liners",
        "ar": "خزانات وأكياس الشفط"
      },
      "status": "in_current_catalog",
      "volumes": [
        "1 L",
        "2 L",
        "3 L"
      ],
      "summary": {
        "fa": "کیسه یکبارمصرف در ۱، ۲ و ۳ لیتر داخل مخزن پلی‌کربنات. ۲ لیتر تا ۸ لیتر تک‌ردیف و ۱۶ لیتر دو ردیف؛ ۳ لیتر تا ۱۲ لیتر سری. کارتن معمولاً ۴۵ عدد (فیلتر مکانیکی ۳۰). ابعاد کیسه از صفحه محصول: ۱ لیتر Ø۱۱×۱۵٫۵، ۲ لیتر Ø۱۱×۲۴٫۵، ۳ لیتر Ø۱۱×۳۹ سانتی‌متر.",
        "en": "Disposable liner in 1, 2 and 3 L inside a polycarbonate canister. 2 L up to 8 L single-row / 16 L double-row; 3 L up to 12 L in series. Carton usually 45 (mechanical filter 30). Bag size on the product page: 1 L Ø11×15.5, 2 L Ø11×24.5, 3 L Ø11×39 cm.",
        "ar": "كيس استعمال واحد ١ و٢ و٣ لتر داخل خزان بولي كربونات. ٢ لتر حتى ٨ لتر صفًا واحدًا / ١٦ لتر صفين؛ ٣ لتر حتى ١٢ لترًا بالتسلسل. الكرتون عادة ٤٥ (الفلتر الميكانيكي ٣٠)."
      },
      "applications": {
        "fa": "۱ لیتر: آمبولانس، عفونی، دندانپزشکی، چشم، کودکان. ۲ لیتر: ریه و آندوسکوپی، گوارش، CCU/ICU، عفونی، بخش مردان و زنان، NICU/PICU، اورژانس، ECT. ۳ لیتر: عفونی، اتاق عمل، قلب، بخش مردان و زنان، لیپوساکشن، جراحی، گوارش، ICU.",
        "en": "1 L: ambulance, infectious, dentistry, ophthalmology, paediatrics. 2 L: lung and endoscopy, gastroenterology, CCU/ICU, infectious, men’s and women’s wards, NICU/PICU, emergency, ECT. 3 L: infectious, operating room, cardiology, men’s and women’s wards, liposuction, surgery, gastroenterology, ICU.",
        "ar": "١ لتر: إسعاف، عدوى، أسنان، عيون، أطفال. ٢ لتر: رئة وتنظير، جهاز هضمي، CCU/ICU، عدوى، جناحا الرجال والنساء، NICU/PICU، طوارئ، ECT. ٣ لتر: عدوى، عمليات، قلب، جناحا الرجال والنساء، شفط دهون، جراحة، جهاز هضمي، ICU."
      },
      "links": [
        {
          "fa": "/products/suction-bag/",
          "en": "/en/products/suction-bag/",
          "ar": "/arabic/كيس-الشفط/"
        },
        {
          "fa": "/products/canister/",
          "en": "/en/products/canisters/",
          "ar": "/arabic/خزانات/"
        }
      ],
      "family_ids": [
        "liners",
        "canisters"
      ]
    },
    {
      "id": "suction-instruments",
      "title": {
        "fa": "ابزار ساکشن (تیوب و فینگرتیپ)",
        "en": "Suction instruments (tube and fingertip)",
        "ar": "أدوات الشفط (الأنبوب وطرف الإصبع)"
      },
      "status": "in_current_catalog",
      "volumes": [
        "CH25",
        "CH30",
        "CH35"
      ],
      "summary": {
        "fa": "ساکشن تیوب شفاف و شیاردار در CH25 و CH30 و CH35، با یا بدون فینگرتیپ. Yankauer به‌عنوان محصول آبادیس در کاتالوگ زنده نیست؛ در مقاله تاریخی ساکشن به مخترع آن اشاره شده است.",
        "en": "Clear and ribbed suction tube in CH25, CH30 and CH35, with or without a fingertip. Yankauer is not an Abadis SKU in the live catalog; an article only names Yankauer as the historical inventor of an early suction device.",
        "ar": "أنبوب شفط شفاف ومضلّع بمقاسات CH25 وCH30 وCH35، مع طرف الإصبع أو من دونه. Yankauer ليس رمز منتج لآباديس في الكتالوج الحالي."
      },
      "applications": {
        "fa": "اتصال مدار بیمار به کیسه و مخزن در اتاق عمل، مراقبت ویژه و سایر بخش‌هایی که ساکشن نیاز دارند.",
        "en": "Connects the patient circuit to the liner and canister in the operating room, intensive care and other departments that need suction.",
        "ar": "يوصل دارة المريض بالكيس والخزان في العمليات والعناية المركزة وسائر الأقسام التي تحتاج إلى شفط."
      },
      "links": [
        {
          "fa": "/products/suction-tube/",
          "en": "/en/suction-tube/",
          "ar": "/arabic/أنبوب-الشفط/"
        }
      ],
      "family_ids": [
        "tubes"
      ]
    },
    {
      "id": "airway",
      "title": {
        "fa": "مراقبت تنفسی و راه هوایی",
        "en": "Respiratory and airway care",
        "ar": "العناية التنفسية والطريق الهوائي"
      },
      "status": "in_current_catalog",
      "volumes": [],
      "summary": {
        "fa": "مسواک ساکشن، سواب دهانی و فیکسر لوله تراشه روی صفحه بهداشت دهان. سواب دهانی صفحه مشخصات جدا ندارد و متناسب با وضعیت توسعه و عرضه معرفی شده است.",
        "en": "The suction toothbrush, oral swab and endotracheal-tube fixer are on the oral-hygiene page. The swab has no separate specification page; it is named according to its stage of development and supply.",
        "ar": "فرشاة الشفط والمسحة الفموية ومثبّت أنبوب القصبة في صفحة نظافة الفم. المسحة بلا صفحة مواصفات مستقلة، وتُذكر بحسب مرحلة التطوير والعرض."
      },
      "applications": {
        "fa": "مراقبت دهان و بیماران دارای لوله تراشه، مطابق دستورالعمل هر محصول.",
        "en": "Oral care and patients with an endotracheal tube, following each product’s instructions.",
        "ar": "عناية الفم والمرضى ذوو أنبوب القصبة، وفق تعليمات كل منتج."
      },
      "links": [
        {
          "fa": "/products/oral-hygiene/",
          "en": "/en/products/oral-hygiene/",
          "ar": "/arabic/نظافة-الفم/"
        }
      ],
      "family_ids": [
        "oral"
      ]
    },
    {
      "id": "urology",
      "title": {
        "fa": "اورولوژی و درناژ",
        "en": "Urology and drainage",
        "ar": "المسالك البولية والتصريف"
      },
      "status": "not_a_separate_catalog_line",
      "volumes": [],
      "summary": {
        "fa": "خط محصول جداگانه‌ای با این نام در abadis-med.com نیست. کیسه ساکشن در بخش مردان استفاده می‌شود و محفظه نمونه‌گیری برای جمع‌آوری ذرات از مایع ساکشن است.",
        "en": "abadis-med.com has no separate product line under this name. Suction liners are used on the men’s ward, and the collection cup gathers particles from suctioned fluid.",
        "ar": "لا خط منتجات مستقل بهذا الاسم في abadis-med.com. تُستخدم أكياس الشفط في جناح الرجال، وكوب العينة يجمع الجسيمات من سائل الشفط."
      },
      "applications": {
        "fa": "بخش مردان؛ نمونه‌گیری از مایع ساکشن.",
        "en": "Men’s ward; sampling suctioned fluid.",
        "ar": "جناح الرجال؛ أخذ عينة من سائل الشفط."
      },
      "links": [
        {
          "fa": "/products/suction-bag/",
          "en": "/en/products/suction-bag/",
          "ar": "/arabic/كيس-الشفط/"
        },
        {
          "fa": "/products/canister/",
          "en": "/en/products/canisters/",
          "ar": "/arabic/خزانات/"
        }
      ],
      "family_ids": [
        "liners",
        "canisters"
      ]
    },
    {
      "id": "gastroenterology",
      "title": {
        "fa": "گوارش",
        "en": "Gastroenterology",
        "ar": "الجهاز الهضمي"
      },
      "status": "use_site_not_a_separate_catalog_line",
      "volumes": [
        "2 L",
        "3 L"
      ],
      "summary": {
        "fa": "گوارش کاربرد منتشرشده کیسه ۲ و ۳ لیتری است، نه خانواده محصول جدا.",
        "en": "Gastroenterology is a published use of the 2 L and 3 L liners, not a separate product family.",
        "ar": "الجهاز الهضمي استخدام منشور لكيسي ٢ و٣ لتر، وليس عائلة منتجات مستقلة."
      },
      "applications": {
        "fa": "ریه و آندوسکوپی و گوارش، طبق صفحه کیسه ساکشن.",
        "en": "Lung, endoscopy and gastroenterology, as on the liner page.",
        "ar": "الرئة والتنظير والجهاز الهضمي، كما في صفحة الكيس."
      },
      "links": [
        {
          "fa": "/products/suction-bag/",
          "en": "/en/products/suction-bag/",
          "ar": "/arabic/كيس-الشفط/"
        }
      ],
      "family_ids": [
        "liners"
      ]
    },
    {
      "id": "gynecology",
      "title": {
        "fa": "زنان",
        "en": "Gynecology",
        "ar": "النساء"
      },
      "status": "use_site_not_a_separate_catalog_line",
      "volumes": [
        "2 L",
        "3 L"
      ],
      "summary": {
        "fa": "بخش زنان کاربرد منتشرشده کیسه ۲ و ۳ لیتری است. محصول زنان و زایمان جداگانه‌ای در کاتالوگ نیست.",
        "en": "The women’s ward is a published use of the 2 L and 3 L liners. The catalog has no separate obstetrics and gynecology range.",
        "ar": "جناح النساء استخدام منشور لكيسي ٢ و٣ لتر. لا مجموعة مستقلة لطب النساء في الكتالوج."
      },
      "applications": {
        "fa": "بخش زنان.",
        "en": "Women’s ward.",
        "ar": "جناح النساء."
      },
      "links": [
        {
          "fa": "/products/suction-bag/",
          "en": "/en/products/suction-bag/",
          "ar": "/arabic/كيس-الشفط/"
        }
      ],
      "family_ids": [
        "liners"
      ]
    },
    {
      "id": "anesthesia-icu",
      "title": {
        "fa": "ملزومات بیهوشی و ICU",
        "en": "Anesthesia and ICU consumables",
        "ar": "مستهلكات التخدير وICU"
      },
      "status": "in_current_catalog",
      "volumes": [
        "2 L"
      ],
      "summary": {
        "fa": "کیسه ۲ لیتری برای CCU/ICU، رگولاتور بزرگسال VR-A1 و کودکان VR-B1، فیلتر آنتی‌باکتریال و قطع‌کننده جریان، نگهدارنده لوله تراشه.",
        "en": "2 L liner for CCU/ICU, adult regulator VR-A1 and paediatric VR-B1, antibacterial and flow-stopper filters, endotracheal-tube holder.",
        "ar": "كيس ٢ لتر لـ CCU/ICU، منظّم الكبار VR-A1 والأطفال VR-B1، الفلتر المضاد للبكتيريا وقاطع التدفق، وحامل أنبوب القصبة."
      },
      "applications": {
        "fa": "CCU/ICU، اتاق عمل، مدار وکیوم.",
        "en": "CCU/ICU, operating room, vacuum circuit.",
        "ar": "CCU/ICU وغرفة العمليات ودارة الفراغ."
      },
      "links": [
        {
          "fa": "/products/suction-bag/",
          "en": "/en/products/suction-bag/",
          "ar": "/arabic/كيس-الشفط/"
        },
        {
          "fa": "/products/filters/",
          "en": "/en/products/filters/",
          "ar": "/arabic/الفلتر/"
        },
        {
          "fa": "/products/other/",
          "en": "/en/products/other-products/",
          "ar": "/arabic/منتجات-اخری/"
        }
      ],
      "family_ids": [
        "liners",
        "filters",
        "other"
      ]
    },
    {
      "id": "general-consumables",
      "title": {
        "fa": "ملزومات عمومی",
        "en": "General consumables",
        "ar": "مستهلكات عامة"
      },
      "status": "in_current_catalog",
      "volumes": [
        "600 ml"
      ],
      "summary": {
        "fa": "رسیور یکبارمصرف ۶۰۰ میلی‌لیتر (پلی‌پروپیلن)، اتصال T، کانکتور، شلنگ سیلیکونی، شیر ON/OFF، گیره مخزن. Splash-Vac روی سایر محصولات است.",
        "en": "600 ml disposable kidney dish (polypropylene), T connector, connector, silicone hose, ON/OFF valve, canister clamp. Splash-Vac is on the other-products page.",
        "ar": "وعاء كلوي ٦٠٠ مل (بولي بروبيلين)، وصلة T، وصلة، خرطوم سيليكون، صمام تشغيل/إيقاف، مشبك الخزان. Splash-Vac في صفحة المنتجات الأخرى."
      },
      "applications": {
        "fa": "جمع‌آوری اولیه، اتصالات مدار ساکشن، شمارش ابزار.",
        "en": "First collection, suction-circuit connectors, instrument counting.",
        "ar": "الجمع الأولي، وصلات دارة الشفط، عدّ الأدوات."
      },
      "links": [
        {
          "fa": "/products/connectors/",
          "en": "/en/products/connections/",
          "ar": "/arabic/الوصلات/"
        },
        {
          "fa": "/products/other/",
          "en": "/en/products/other-products/",
          "ar": "/arabic/منتجات-اخری/"
        },
        {
          "fa": "/products/stand/",
          "en": "/en/products/base-and-holder/",
          "ar": "/arabic/تثبیت/"
        }
      ],
      "family_ids": [
        "connectors",
        "other",
        "stands"
      ]
    }
  ],
  "product_pages": [
    {
      "id": "liners",
      "title": {
        "fa": "کیسه ساکشن یکبارمصرف",
        "en": "Disposable suction liner",
        "ar": "كيس الشفط ذو الاستعمال الواحد"
      },
      "url": {
        "fa": "/products/suction-bag/",
        "en": "/en/products/suction-bag/",
        "ar": "/arabic/كيس-الشفط/"
      },
      "source": "http://abadis-med.com/محصولات/کیسه-ساکشن/",
      "sections": [
        {
          "heading": "کیسه ساکشن یکبارمصرف",
          "body": ""
        },
        {
          "heading": "ظرفیت ها",
          "body": ""
        },
        {
          "heading": "۱ لیتری",
          "body": ""
        },
        {
          "heading": "2 لیتری",
          "body": ""
        },
        {
          "heading": "3 لیتری",
          "body": ""
        },
        {
          "heading": "کیسه ساکشن ۱ لیتری",
          "body": "حجم ساکشن: یک لیتر\nمشخصات: دارای پودر ژل‌کننده، فیلتر هیدروفوبیک(جلوگیری از سر ریز مایعات)، سازگار با کلیه دستگاه‌های ساکشن، دارای سیستم حفاظت از ساکشن مرکزی\nانواع فیلترهای کیسه‌های نهایی: فیلترهای استفاده‌شده در کیسه‌های آبادیس در ۳ نوع تولید می‌شود که موجب جلوگیری از سرریز مایعات می‌گردد:\nبرای مشاهده نحوه استفاده از کیسه ساکشن ها به این صفحه  مراجعه نمایید .\nکد محصول\nIRC\nسایز\nنوع فیلتر\nپودر\nرنگ درب\n\n۰۴۰۱۱۱۱\n6952056777153306\nیک لیتری\nهیدروفوبیک\n\n\n۰۴۰۱۰۱۱\n7817505042353929\nیک لیتری\nهیدروفوبیک\n×\nتعداد در هر کارتن: ۴۵ عدد\nابعاد کارتن: ۵۷/۵ * ۴۲/۵ *۴۴"
        },
        {
          "heading": "موارد مصرف",
          "body": ""
        },
        {
          "heading": "آمبولانس",
          "body": ""
        },
        {
          "heading": "عفونی",
          "body": ""
        },
        {
          "heading": "دندانپزشکی",
          "body": ""
        },
        {
          "heading": "چشم",
          "body": ""
        },
        {
          "heading": "کودکان",
          "body": ""
        },
        {
          "heading": "کیسه ساکشن ۲ لیتری",
          "body": "حجم ساکشن: ۲ لیتر در حالت تکی، تا ۸ لیتر در حالت سری یک ردیفه بر روی پایه\nمشخصات: دارای پودر ژل‌کننده، فیلتر هیدروفوبیک(جلوگیری از سر ریز مایعات)، سازگار با کلیه دستگاه‌های ساکشن، دارای سیستم حفاظت از ساکشن مرکزی\nانواع فیلترهای کیسه‌های نهایی: فیلتر های استفاده شده در کیسه‌های آبادیس در ۳ نوع تولید می‌شود که موجب جلوگیری از سرریز مایعات می‌گردد:\nبرای مشاهده نحوه استفاده از کیسه ساکشن ها به این صفحه مراجعه نمایید .\nکد محصول\nIRC\nسایز\nنوع فیلتر\nپودر\nرنگ درب\n\n۰۴۰۱۱۱۲\n9647935197253589\nدو لیتری\nهیدروفوبیک\n\n\n۰۴۰۱۱۰۲\n5826314295044204\nدو لیتری\n×\n\n\n۰۴۰۱۰۱۲\n4383099410749165\nدو لیتری\nهیدروفوبیک\n×\n\n0401132\n4111380328256244\nدو لیتری\nمکانیکی\n\n\n0401112\n9647935197253589\nدو لیتری\nCIF\n\nتعداد در هر کارتن: ۴۵ عدد\nابعاد کارتن: ۵۷/۵ * ۴۲/۵ *۴۴"
        },
        {
          "heading": "موارد مصرف",
          "body": ""
        },
        {
          "heading": "ریه و آندوسکوپی",
          "body": ""
        },
        {
          "heading": "گوارش",
          "body": ""
        },
        {
          "heading": "CCU/ICU",
          "body": ""
        },
        {
          "heading": "عفونی",
          "body": ""
        },
        {
          "heading": "بخش مردان",
          "body": ""
        },
        {
          "heading": "بخش زنان",
          "body": ""
        },
        {
          "heading": "کیسه ساکشن ۳ لیتری",
          "body": "حجم ساکشن: ۳ لیتر در حالت تکی، تا ۱۲ لیتر در حالت سری یک ردیفه بر روی پایه\nمشخصات: دارای پودر ژل‌کننده، فیلتر هیدروفوبیک(جلوگیری از سر ریز مایعات)، سازگار با کلیه دستگاه‌های ساکشن، دارای سیستم حفاظت از ساکشن مرکزی\nانواع فیلترهای کیسه‌های نهایی: فیلترهای استفاده شده در کیسه‌های آبادیس در ۳ نوع تولید می‌شود که موجب جلوگیری از سرریز مایعات می‌گردد:\nبرای مشاهده نحوه استفاده از کیسه ساکشن ها به این صفحه  مراجعه نمایید .\nکیسه ساکشن استریل:\nکیسه ساکشن استریل آبادیس مناسب برای عمل‌های لیپوساکشن و سایر عمل‌های جراحی حساس است.\nمزایا:\n• قابلیت نمونه برداری ایمن از مایعات جمع آوری شده.\n• مکش قوی و بالا.\n• تولید شده در کلین روم 100,000 مطابق با الزامات تجهیزات پزشکی.\n• استریل و آماده استفاده در اتاق عمل.\nکد محصول\nIRC\nسایز\nنوع فیلتر\nپودر\nاستریل\nرنگ درب\n\n۰۴۰۱۱۱۳\n6579214989949869\nسه لیتری\nهیدروفوبیک\n\n×\n\n۰۴۰۱۱۰۳\n3226257467113524\nسه لیتری\n×\n\n×\n\n۰۴۰۱01۳\n7600653363719319\nسه لیتری\nهیدروفوبیک\n×\n×\n\n۰۴۰۱12۳\n7600653363719319\nسه لیتری\nDual\n\n×\n\n۰۴۰۱۱۳3\n2707894365287680\nسه لیتری\nمکانیکی\n\n×\n\n0401213\n9787915172873298\nسه لیتری\nهیدروفوبیک\n\n×\n\n0401113-2\n_\nسه لیتری\nهیدروفوبیک\n\n\n\n۰۴۰۱۱۱۳\n6579214989949869\nسه لیتری\nCIF\n\n×\nتعداد در هر کارتن: ۴۵ عدد\nابعاد کارتن: ۴۹ * ۴۹ *۴۹"
        },
        {
          "heading": "موارد مصرف",
          "body": ""
        },
        {
          "heading": "عفونی",
          "body": ""
        },
        {
          "heading": "اتاق عمل",
          "body": ""
        },
        {
          "heading": "قلب و عروق",
          "body": ""
        },
        {
          "heading": "بخش مردان",
          "body": ""
        },
        {
          "heading": "بخش زنان",
          "body": ""
        },
        {
          "heading": "عمل لیپوساکشن",
          "body": ""
        }
      ]
    },
    {
      "id": "canisters",
      "title": {
        "fa": "مخزن ساکشن",
        "en": "Suction canister",
        "ar": "خزان الشفط"
      },
      "url": {
        "fa": "/products/canister/",
        "en": "/en/products/canisters/",
        "ar": "/arabic/خزانات/"
      },
      "source": "http://abadis-med.com/محصولات/مخزن/",
      "sections": [
        {
          "heading": "مخازن ساکشن",
          "body": ""
        },
        {
          "heading": "مخزن",
          "body": ""
        },
        {
          "heading": "مخازن ساکشن",
          "body": ""
        },
        {
          "heading": "ساکشن دیواری",
          "body": ""
        },
        {
          "heading": "ظرف جمع آوری نمونه",
          "body": "مخازن ساکشنمخزن ساکشن محفظه ای از جنس پلی کربنات برای قرار گرفتن کیسه ساکشن یکبار مصرف می باشد.\nموارد استفاده:\nقابل نصب بر روی هر پایه ثابت، کنسول های تخت بیمارستان، دیوار و کلیه دستگاه های ساکشن پرتابل.\nحجم ساکشن:\nیک لیتری، ۲ لیتری، ۳ لیتری\nنوع جنس:\nپلی کربنات شفاف\nویژگی ها:\nمقاوم در برابر شکستگی با قابلیت شستشو و اتوکلاو، سبک و مدرج\nبرای مشاهده نحوه استفاده از مخازن ساکشن به این صفحه مراجعه نمایید .\nنام کالا | کد کالا\nمخزن ساکشن یک لیتری آبادیس نهایی | 0402011\nمخزن ساکشن مستقیم دو لیتری نهایی | ۰۴۰۲۰۱۲\nمخزن ساکشن مستقیم سه لیتری نهایی | 0402013\nمخزن ساکشن دو لیتری حاوی شیلنک و اتصالات | ۰۴۰۲۱۰۲\nمخزن ساکشن سه لیتری حاوی شیلنک و اتصالات | ۰۴۰۲۱۰۳\nساکشن دیواریمکان استفاده محصول:\nساکشن دیواری در هر بخشی از بیمارستان که دارای وکیوم سانترال است قابل استفاده می باشد.\nاجزای محصول:\nساکشن دیواری شامل یک عدد رگولاتور فلزی ،فیلتر مسدود شونده هنگام عبور مایعات، مخزن ساکشن به همراه اتصالات و گیره دیواری برای نصب بر روی کنسول می باشد.\nویژگی های محصول:\n• اجزای اصلی ساکشن دیواری از جنس فلز و برنج می باشد.\n• دارای نمایشگر عقربه ای با پارامترهای BAR و mmHg است.\n• دارای دکمه فشاری REG / OFF به منظور قطع و یا وصل کردن سریع وکیوم در حین استفاده می باشد.\n• مقاومت در برابر ضربه و عدم شکستگی محصول در مدت زمان طولانی کارکرد\n• دارای ولوم جهت تنظیم مقدار وکیوم دلخواه و رسیدن به حداکثر میزان وکیوم ممکن فقط با ۱/۵ دور چرخش\n• پشتیبانی از تمامی کانکتور های موجود به منظور اتصال ساکشن دیواری به آتلت\n• دارای بازه کاری منفی ۰ الی ۱ بار\n• دارای آبکاری نیکل کروم به منظور افزایش عمر محصول در مقابل مایعات و هوا\n• بدون استفاده از دیافراگم به منظور بالا بردن عمر محصول\n• دارای کاربری آسان هنگام استفاده از ساکشن دیواری\n• دارای گارانتی پنج سال خرابی عملکرد محصول\nنام کالا | کد کالا\nساکشن دیواری یک لیتری مدل VR-A1 | 0402201\nساکشن دیواری دو لیتری مدل VR-A1 | 0402202\nساکشن دیواری سه لیتری مدل VR-A1 | 0402203"
        },
        {
          "heading": "محفظه نمونه گیری(Collection Cup)",
          "body": "محفظه نمونه گیری(Collection Cup)ظرف نمونه‌برداری Collection Cup آبادیس، برای جمع‌آوری و جداسازی ذرات موجود در مایعات ساکشن طراحی شده است. این محصول امکان برداشت نمونه را بدون تماس مستقیم با مایع جمع‌آوری‌شده فراهم می‌کند و از آلودگی، نشت و خطاهای احتمالی در فرآیند نمونه‌برداری جلوگیری می‌نماید.\nمزایا:\n• مناسب برای جمع‌آوری ذرات از مایعات تخلیه‌شده در فرایندهای پزشکی.\n\n• جداکننده ایمن که مانع تماس کاربر با مایع و ذرات می‌شود.\n\n• طراحی شده برای استفاده یک‌بارمصرف به‌منظور ارتقای ایمنی، کاهش آلودگی و حفظ استانداردهای کنترل عفونت.\n\nکاربردها:\n• اتاق عمل\n\n• نمونه‌برداری از مایعات حاوی ذرات\n\n• جمع‌آوری نمونه برای بررسی آزمایشگاهی و پاتولوژی\n\n• سیستم‌های ساکشن بیمارستانی مجهز به کیسه ساکشن یک‌بارمصرف\nنام کالا | کد کالا\nمحفظه نمونه گیری(Collection Cup) | 0402300"
        }
      ]
    },
    {
      "id": "tubes",
      "title": {
        "fa": "ساکشن تیوب",
        "en": "Suction tube",
        "ar": "أنبوب الشفط"
      },
      "url": {
        "fa": "/products/suction-tube/",
        "en": "/en/suction-tube/",
        "ar": "/arabic/أنبوب-الشفط/"
      },
      "source": "http://abadis-med.com/محصولات/ساکشن-تیوب/",
      "sections": [
        {
          "heading": "ساکشن تیوب (لوله ساکشن)",
          "body": ""
        },
        {
          "heading": "ساکشن تیوب",
          "body": ""
        },
        {
          "heading": "لوله ساکشن (Suction Tube)",
          "body": ""
        },
        {
          "heading": "فینگر تیپ (رابط ساکشن)",
          "body": "ساکشن تیوبلوله ساکشن (Suction Tube) آبادیس یکی از تجهیزات ضروری در سیستم‌های ساکشن پزشکی است که برای تخلیه خون، ترشحات و مایعات در طول فرآیندهای جراحی و درمانی مورد استفاده قرار می‌گیرد. استفاده از این لوله موجب افزایش وضوح دید جراح شده و با هدایت سریع مایعات، از نفوذ آلودگی و انتشار عفونت به سایر بخش‌های بدن جلوگیری می‌کند.\nموارد مصرف ساکشن تیوب:\n• تمیز نگه‌داشتن زخم برای مشاهده دقیق محل خونریزی و جلوگیری از انتقال عفونت\n\n• تخلیه و پاک‌سازی حفره‌های آبسه\n\n• کاربرد در جراحی‌های سینه، شکم و حفره‌های داخلی\n\n• مناسب جهت تخلیه بافت‌های آسیب‌دیده مغزی یا تومورهای نرم\n\n• کمک به کمپرس کردن رگ خونریزی‌کننده\n\n• قابل استفاده در عمل‌های زیبایی: لیپوساکشن، لیپولیزر، لیپوماتیک\n\n• مناسب برای کلینیک‌های دندان‌پزشکی\n\n• قابل استفاده همراه با فینگرتیپ، کاتتر ساکشن و سایر تجهیزات مرتبط\n\nویژگی‌ها و مزایا:\n• ساخته‌شده از PVC مدیکال‌گرید با بالاترین سطح ایمنی\n\n• استریل و مناسب برای استفاده در اتاق عمل و بخش‌های تخصصی\n\n• دارای دو مدل:\n• شفاف (برای مشاهده مسیر حرکت مایعات)\n\n• شیار‌دار (برای جلوگیری از خم‌شدگی و انسداد)\n\n• انعطاف‌پذیری کنترل‌شده برای کاهش آسیب به بافت‌های حساس\n\n• اتصال ایمن و بدون نشت به انواع تجهیزات ساکشن\n\n• سازگار با سیستم‌های ساکشن بیمارستانی و کلینیکی\n\n• سطح داخلی صاف برای پیشگیری از گرفتگی و تسهیل جریان یکنواخت\n\nسایز، رنگ‌بندی و سفارشی‌سازی:\n• ساکشن تیوب آبادیس در سه سایز استاندارد تولید می‌شود:\n• ۲۵ – رنگ آبی\n\n• ۳۰ – رنگ طوسی\n\n• ۳۵ – رنگ مشکی\n\n• طول استاندارد:\n• ۲ متر\n\n• قابلیت سفارشی‌سازی:\n• امکان تولید در طول‌های مختلف بر اساس نیاز مراکز درمانی\n\n• موجود در سایزهای ویژه مطابق درخواست مشتری\n\nبسته‌بندی محصول:\n• بسته‌بندی در دایکات ۲۵ عددی\n\n• تعداد در هر کارتن: ۱۰۰ عدد\n\n• ابعاد کارتن: ۵۸ × ۴۲ × ۴۱ سانتی‌متر\n\n• بسته‌بندی مقاوم و مناسب برای انبارداری و حمل‌ونقل\nکد کالا | نام کالا\n0406001 | ساکشن تیوب 25 شفاف\n0406002 | ساکشن تیوب 30 شفاف\n0406003 | ساکشن تیوب 35 شفاف\n0406101 | ساکشن تیوب 25 شیاردار\n0406102 | ساکشن تیوب 30 شیاردار\n0406103 | ساکشن تیوب 35 شیاردار\nفینگر تیپفینگرتیپ (رابط ساکشن) یک قطعه کوچک و کاربردی در سیستم‌های ساکشن پزشکی است که امکان کنترل دقیق میزان مکش را برای کادر درمانی فراهم می‌کند. این محصول بین لوله ساکشن و سایر تجهیزات ساکشن مانند سوند نلاتون و کاتتر ساکشن قرار گرفته و عملکردی دقیق و قابل تنظیم را ارائه می‌دهد.\nاین محصول در جراحی‌های عمومی، پلاستیک، مغز و اعصاب و دندانپزشکی مورد استفاده قرار می‌گیرد و به بهبود عملکرد ساکشن و کاهش آسیب به بافت‌های حساس کمک می‌کند.\nویژگی‌ها و مزایا:\n• کنترل بهینه مکش تنها با قرار دادن یا برداشتن انگشت روی دریچه مخصوص\n• طراحی ارگونومیک برای استفاده طولانی‌مدت\n• کاهش خطر آسیب به بافت‌های نرم در حین ساکشن\n• قابل استفاده با انواع لوله‌های ساکشن\n• اتصال ایمن به انواع لوله‌های ساکشن و جلوگیری از نشت مایعات\n• کاربری آسان برای تنظیم سریع و موثر فشار مکش بدون نیاز به خاموش و روشن کردن دستگاه ساکشن\n• ساختار مدیکال گرید، قابل استفاده در جراحی‌های عمومی، دندانپزشکی و مراقبت‌های ویژه\n\nجنس و سایز:\nفینگرتیپ از پلی‌وینیل کلراید (PVC) پزشکی ساخته شده و در دو سایز بزرگ و کوچک متناسب با انواع لوله‌های ساکشن عرضه می‌شود.\nکد کالا | نام کالا\n040602 | فینگرتیپ (رابط ساکشن)"
        }
      ]
    },
    {
      "id": "filters",
      "title": {
        "fa": "فیلتر",
        "en": "Filter",
        "ar": "الفلتر"
      },
      "url": {
        "fa": "/products/filters/",
        "en": "/en/products/filters/",
        "ar": "/arabic/الفلتر/"
      },
      "source": "http://abadis-med.com/محصولات/فیلترها/",
      "sections": [
        {
          "heading": "فیلتر ها",
          "body": ""
        },
        {
          "heading": "فیلترها",
          "body": ""
        },
        {
          "heading": "فیلتر آنتی باکتریال",
          "body": ""
        },
        {
          "heading": "فیلتر قطع کننده جریان (مسدود شونده)",
          "body": ""
        },
        {
          "heading": "فیلتر متخلخل",
          "body": "فیلتر آنتی باکتریالفيلتر آنتی باکتریال بین مسیر شلنگ ساکشن تا مخزن قرار می‌گیرد و از خروج ميکروارگانيزم‌ها، میکروب‌ها و باکتری‌ها به طرف منبع ساکشن جلوگيري مي‌کند و بدين ترتيب محيط به ميکروارگانيزم‌هاي خطرناک داخل مايعات ساکشن آلوده نمي‌شود. همچنین این فیلتر توانايي فيلتراسيون ميکروارگانيزم‌ها تا ۰.۰۳ ميکرون را داراست. اين ويژگي از انتشار عفونت‌هاي خطرناک در بخش مراقبت ويژه يا اتاق جراحي جلوگيري مي‌کند و ريسک ابتلاي بيمار را به عفونت‌های بیمارستانی تا حد زيادي کاهش مي‌دهد. جهت جلوگیری از انتقال عفونت باید بعد از ترخیص بیمار فیلتر تعویض گردد.\nکاربردها:\n• قابل استفاده بر روی انواع ساکشن پرتابل و بیمارستانی می‌باشد.\n• از این فیلتر برای محافظت بیمار در برابر باکتری ها و آلودگی ها استفاده می‌شود.\nمزایا:\n• سبب جلوگیری از انتشار میکروارگانیزم‌ها به محیط اطراف می‌گردد.\n• دارای قابلیت فیلتراسیون میکروب‌ها و باکتری ها تا ٪۹۹.۹۹ می‌باشد.\n• قابلیت رویت و تعویض راحت فیلتر را دارد.\nطول عمر فیلتر آنتی باکتریال:\n• زمانی که کاغذ درون فیلتر آنتی باکتریال تغییر رنگ دهد باید فیلتر تعویض گردد و در صورتی که هر ۶ ماه فیلتر تعویض شود بهترین عملکرد را خواهیم داشت.\nنام کالا | کد کالا\nفیلتر آنتی باکتریال | 040501\nفیلتر قطع کننده جریان ( مسدود شونده)کیسه‌های ساکشن یکبار مصرف دارای یک فیلتر برای جلوگیری از سرریز شدن مایعات ساکشن شده است این فیلترها مکانیزم مهمی برای جلوگیری از انتشار مایعات آلوده است که از موادی با جنس آبگریز یا هیدروفوبیک ساخته شده که با رسیدن مایعات به سطح فیلتر عمل ساکشن را قطع می‌کند و مانع از آسیب زدن به دستگاه ساکشن می‌شود.\nفیلتر داخلی از  فیلترهای تولید شده متخلخل آبادیس است و جنس قاب فیلتر قطع کننده جریان (مسدود شونده) از پلی کربنات می‌باشد.\nکاربردها:\n• قابل استفاده در انواع ساکشن پرتابل و بیمارستانی می‌باشد.\n• جهت جلوگیری از سرریز شدن مایعات ساکشن شده استفاده می‌گردد.\n• جهت جلوگیری از انتشار مایعات آلوده و عفونی استفاده می‌شود.\nمزایا:\n• مانع از خروج گازهای سمی در الکتروسرجری و دود الکتروکوتر می‌گردد.\n• سبب جلوگیری از خرابی دستگاه ساکشن و افزایش طول عمر دستگاه ساکشن می‌شود.\nطول عمر فیلتر قطع کننده جریان (مسدود شونده):\n• زمانی که مایعات به سطح فیلتر نفوذ کنند یا افت فشار ساکشن رخ دهد باید فیلتر تعویض گردد و بهتر است برای عملکرد صحیح هر ماه فیلتر قطع کننده جریان تعویض شود.\nنام کالا | کد کالا\nفیلتر قطع کننده جریان (مسدود شونده) | ۰۴۰۵۰۲\nفیلتر متخلخلفیلترهای متخلخل به طور گسترده در تجهیزات پزشکی و آزمایشگاهی مورد استفاده قرار می‌گیرند؛ و جنس این فیلترها از پلی اتیلن سنگین (UHMW-PE) می‌باشد.\nفیلترهای متخلخل به محض مرطوب شدن منافذ آن‌ها توسط دانه‌های پلیمری متورم شده و بسته می‌شود و از خروج مایعات جلوگیری می‌نماید.\nویژگی های فیلتر متخلخل:\n• فیلتراسیون بالا و پایدار\n• عملکرد سریع\n• فیلترکننده باکتری‌ها تا 99.99%\nنام کالا | کد کالا\nفیلتر متخلخل | 011103"
        }
      ]
    },
    {
      "id": "stands",
      "title": {
        "fa": "پایه و نگهدارنده",
        "en": "Stand and holder",
        "ar": "القاعدة والحامل"
      },
      "url": {
        "fa": "/products/stand/",
        "en": "/en/products/base-and-holder/",
        "ar": "/arabic/تثبیت/"
      },
      "source": "http://abadis-med.com/محصولات/پایه/",
      "sections": [
        {
          "heading": "پایه و نگهدارنده ها",
          "body": ""
        },
        {
          "heading": "پایه و نگهدارنده ها",
          "body": ""
        },
        {
          "heading": "پایه ساکشن پرتابل (ترولی)",
          "body": ""
        },
        {
          "heading": "گیره و مخزن دیواری",
          "body": ""
        },
        {
          "heading": "گیره و مخزن پرتابل",
          "body": "پایه ساکشن پرتابل (ترولی)پایه ساکشن پرتابل آبادیس به عنوان هلدر نگهدارنده مخزن ساکشن استفاده می‌شود، و به سیستم وکیوم سانترال بیمارستان متصل می‌گردد.\nمزایا:\nقابلیت نگه داشتن حداکثر ۴ عدد مخزن ۳ لیتری (۱۲ لیتر) به طور همزمان را دارد.\nقابلیت نصب رگولاتور و شیر ON/OFF را دارا می‌باشد.\nبسیار سبک و راحت برای جا به جایی می‌باشد.\nکد کالا | نام کالا\n060401 | پایه ساکشن پرتابل کوتاه (ترولی) آبادیس\n060402 | پایه ساکشن پرتابل بلند (ترولی) آبادیس\nگیره مخزن دیواری​گیره مخزن دیواری برای نگه داشتن مخزن ساکشن بر روی دیوار و کنسول مورد استفاده قرار می‌گیرد و در ۲ نوع پلاستیکی و فلزی می‌باشد همچنین گیره مخزن دیواری آبادیس قابلیت شست و شو تا دمای ۹۵ درجه را داراست.\nکد کالا | نام کالا\n060503 | گیره مخزن (پلاستیکی)\nگیره مخزن پرتابلگیره مخزن پرتابل، نگهدارنده مخزن ساکشن بر روی دستگاه‌های پرتابل و برقی است و در ۲ نوع پلاستیکی و فلزی می‌باشد که قابلیت شست و شو تا دمای ۹۵ درجه سانتی گراد را دارند.\nکد کالا | نام کالا\n060503 | گیره مخزن (پلاستیکی)\n060504 | پشت گیره مخزن پرتابل (پلاستیکی)"
        }
      ]
    },
    {
      "id": "connectors",
      "title": {
        "fa": "اتصالات",
        "en": "Connectors",
        "ar": "الوصلات"
      },
      "url": {
        "fa": "/products/connectors/",
        "en": "/en/products/connections/",
        "ar": "/arabic/الوصلات/"
      },
      "source": "http://abadis-med.com/محصولات/اتصالات/",
      "sections": [
        {
          "heading": "اتصالات",
          "body": ""
        },
        {
          "heading": "اتصالات",
          "body": ""
        },
        {
          "heading": "اتصالات T شکل",
          "body": ""
        },
        {
          "heading": "کانکتور",
          "body": ""
        },
        {
          "heading": "شلنگ سیلیکونی",
          "body": ""
        },
        {
          "heading": "رگولاتور",
          "body": ""
        },
        {
          "heading": "شیر ON/OFF",
          "body": ""
        },
        {
          "heading": "سری شلنگ و اتصالات",
          "body": "اتصال T شکلقطعه ای است که میزان جریان و وکیوم را بین کیسه و مخزن یکسان می کند تا از جمع شدن کیسه به سمت بالا جلوگیری گردد.\nکاربرد :\nدر مخزن های 2 و 3 لیتری به علت حجم بیش تر برای تبادل وکیوم داخل کیسه و مخزن از اتصال T کمک میگیریم.\nجنس :\nاتصال T شکل از جنس پلی استال می باشد.\nنام کالا | کد کالا\nاتصال T شکل | 030402\nکانکتورآداپتوری است که روی درب کیسه متصل شده و از طریق ارتباط شلنگ سیلیکونی به اتصال T شکل وکیوم را برقرار می کند.\nکاربرد:\nبرای برقرار کردن وکیوم از دستگاه پرتابل یا رگولاتور به کیسه ساکشن مورد استفاده قرار می گیرد.\nجنس:\nکانکتور های آبادیس از جنس پلی اتیلن می باشند.\nنام کالا | کد کالا\nکانکتور | 030403\nشلنگ سیلیکونی​برای متصل کردن کیسه ساکشن یکبار مصرف به دستگاه ساکشن و اتصال T شکل از شلنگ سیلیکونی استفاده می شود\nنام کالا | کد کالا\nشلنگ سیلیکونی 13*7 | 050101\nرگولاتورقطعه ای است مابین خروجی وکیوم و مخزن ساکشن که به وسیله آن میزان وکیوم را می توان تنظیم و کنترل نمود.\nاجزاء:\nگیج فشار منفی، ولوم و شیر ON/OFF می باشد.\nجنس:\nرگولاتور آبادیس از جنس برنج می باشد.\nنام کالا | کد کالا\nرگولاتور بزرگسال آبادیس VR-A1 | 060301\nرگولاتور کودکان آبادیس VR-B1 | 060302\nشیر ON/OFFشیر ON/OFF قطعه ای برای قطع و وصل کردن جریان وکیوم به مخزن ساکشن می باشد.\nجنس:\nشیر ON/OFF در دو نوع پلاستیکی و فلزی موجود می باشد.\nنام کالا | کد کالا\nشیرON/OFF کرومیک | 050104\nشیرON/OFF پلاستیکی | 050105\nسری شلنگ و اتصالات مربوطهبرای برقرار کردن جریان وکیوم از خروجی رگولاتور به کیسه ساکشن از سری شلنگ و اتصالات استفاده می شود.\nاجزاء:\nشلنگ سیلیکونی سایز 13*7 ، اتصال T شکل ، کانکتور\nنام کالا | کد کالا\nشلنگ حاوی اتصال T و کانکتور | 050103"
        }
      ]
    },
    {
      "id": "other",
      "title": {
        "fa": "سایر محصولات",
        "en": "Other products",
        "ar": "منتجات أخرى"
      },
      "url": {
        "fa": "/products/other/",
        "en": "/en/products/other-products/",
        "ar": "/arabic/منتجات-اخری/"
      },
      "source": "http://abadis-med.com/محصولات/سایر-محصولات/",
      "sections": [
        {
          "heading": "سایر محصولات",
          "body": ""
        },
        {
          "heading": "سایر محصولات",
          "body": ""
        },
        {
          "heading": "مسواک ساکشن یکبارمصرف",
          "body": ""
        },
        {
          "heading": "نگهدارنده لوله تراشه",
          "body": ""
        },
        {
          "heading": "رسیور پزشکی یکبارمصرف",
          "body": ""
        },
        {
          "heading": "مکش سطحی چند منظوره (Splash-Vac)​",
          "body": "مسواک ساکشن یکبار مصرفمسواک ساکشن یکبار مصرف نوع خاصی از مسواک است که اغلب در بیماران پزشکی که قادر به حفظ بهداشت مناسب دهان خود نیستند استفاده می شود. مسواک ساکشن از طریق لوله ساکشن به دستگاه ساکشن متصل شده و از این طریق عمل ساکشن صورت می پذیرد؛ همچنین مطالعات نشان داده است که استفاده منظم از آن مزایای سلامتی پایداری دارد.\nنگهدارنده لوله تراشهبرای محکم کردن لوله تراشه در یک موقعیت مناسب در دهان بیمار از فیکسر (نگهدارنده لوله تراشه) استفاده می شود که سبب بهبود آسایش بیمار می گردد.\nویژگی­ های محصول\n۱- عملکرد ایمن\n۲- استفاده آسان\n۳- دارای بند قابل تنظیم\n۴- ارتقای کنترل عفونت بیمارستانی\n۵- جلوگیری از زخم شدن لب و دهان بیمار\n۶- حذف هزینه های مربوط به گاز و مواد ضدعفونی کننده\n۷- آسایش بیماران را به همراه می آورد\nمشخصات محصول و لوله های تراشه ای که می توان از آنها استفاده کرد.\nطراحی شده برای مطابقت با لوله ­های تراشه، که قطر داخلی (I.D) آنها در محدوده­ی 0/6 تا 0/9میلی متر و قطر خارجی (O.D) در محدوده­ی ۸/۷ میلی متر تا ۱۲/۷ میلی متر می­باشد. لطفا توجه نمایید که لوله­ های تراشه مطابق با محدوده ­های فیکسر (نگهدارنده لوله تراشه) هستند.\nرسیور پزشکی یکبار مصرفرسیور پزشکی یکبار مصرف ظرفی مدرج ، کم عمق و ظاهری کلیوی که در بیمارستان ها ، مراکز درمانی و کلینیک های دندانپزشکی و زیبایی جهت موارد زیر مورد استفاده قرار می گیرد :\n• نگهداری نمونه های دریافت شده از بدن بیماران برای بررسی های آزمایشگاهی\n• نگهداری و جابه جایی ابزار های جراحی در حین عمل\n• نگهداری پانسمان های بدن بیماران\n• جهت شست و شوی ابزار های جراحی با آب استریل\n• نگهداری استریل ابزار ها\nآسان تر کردن شمارش\n• موجودی ابزار ها در صورت عدم استفاده\nمزایا :\n•  یکبار مصرف بودن\n•  سبک بودن محصول ( امکان جا به جایی آسان)\n• قابل اتوکلاو\n•  افزایش کنترل عفونت بیمارستانی\nجنس :\n• پلاستیک نو ( پلی پروپیلن ) و قابلیت اتوکلاو را دارد\nظرفیت:\n• 600CC\nابعاد کارتن رسیور پزشکی یکبار مصرف : 35/5*24/5*49\nتعداد در کارتن : ۴۰۰ عدد\nمکش سطحی چند منظوره(Splash-Vac)مکش سطحی چندمنظوره جراحی یک تجهیز تخصصی جهت جمع‌آوری انواع مایعات، مو، چربی و ضایعات پاتولوژیک از سطح زمین در محیط‌های استریل مانند اتاق عمل، کلینیک‌های جراحی و بخش‌های مراقبت ویژه است.\nاین دستگاه با اتصال مستقیم به سیستم ساکشن مرکزی یا پرتابل، امکان پاک‌سازی سریع محیط‌های درمانی را بدون نیاز به دخالت دست فراهم می‌کند و مانع پخش آلودگی در اطراف محل جراحی می‌گردد.\nمزایا :\n•  پاک سازی سریع و کامل حجم زیادی از مایعات از کف اتاق عمل و یا کلینیک\n• دارای شلنگ انعطاف‌پذیر\n• قابلیت اتصال به ساکشن مرکزی یا پرتابل"
        }
      ]
    }
  ],
  "solutions": {
    "architecture": "dual-path",
    "paths": {
      "heading": {
        "fa": "تفاوت دو مسیر",
        "en": "The difference between the two paths",
        "ar": "الفرق بين المسارين"
      },
      "columns": [
        {
          "fa": "ویژگی",
          "en": "Aspect",
          "ar": "البند"
        },
        {
          "fa": "محصولات",
          "en": "Products",
          "ar": "المنتجات"
        },
        {
          "fa": "راهکارها",
          "en": "Solutions",
          "ar": "الحلول"
        }
      ],
      "rows": [
        {
          "aspect": {
            "fa": "رویکرد",
            "en": "Approach",
            "ar": "النهج"
          },
          "products": {
            "fa": "کاربردی و تجاری",
            "en": "Applied and commercial",
            "ar": "تطبيقي وتجاري"
          },
          "solutions": {
            "fa": "مفهومی و راهبردی",
            "en": "Conceptual and strategic",
            "ar": "مفهومي واستراتيجي"
          }
        },
        {
          "aspect": {
            "fa": "تصاویر",
            "en": "Images",
            "ar": "الصور"
          },
          "products": {
            "fa": "عکس واقعی محصول",
            "en": "Real product photos",
            "ar": "صور حقيقية للمنتج"
          },
          "solutions": {
            "fa": "تصاویر مفهومی، علمی و سیستمی",
            "en": "Conceptual, scientific and system images",
            "ar": "صور مفهومية وعلمية ونظامية"
          }
        },
        {
          "aspect": {
            "fa": "محتوا",
            "en": "Content",
            "ar": "المحتوى"
          },
          "products": {
            "fa": "مشخصات، مدل‌ها، کاتالوگ",
            "en": "Specifications, models, catalogue",
            "ar": "المواصفات والموديلات والكتالوج"
          },
          "solutions": {
            "fa": "مسئله، فناوری، مزیت و نتیجه",
            "en": "Problem, technology, advantage and result",
            "ar": "المسألة والتقنية والميزة والنتيجة"
          }
        },
        {
          "aspect": {
            "fa": "لحن",
            "en": "Tone",
            "ar": "النبرة"
          },
          "products": {
            "fa": "دقیق و فنی",
            "en": "Precise and technical",
            "ar": "دقيق وفني"
          },
          "solutions": {
            "fa": "الهام‌بخش و علمی",
            "en": "Inspiring and scientific",
            "ar": "ملهم وعلمي"
          }
        },
        {
          "aspect": {
            "fa": "مسیر کاربر",
            "en": "User path",
            "ar": "مسار المستخدم"
          },
          "products": {
            "fa": "استعلام و سفارش",
            "en": "Enquiry and order",
            "ar": "الاستعلام والطلب"
          },
          "solutions": {
            "fa": "کشف راهکار و سپس مشاهده محصولات",
            "en": "Discover the solution, then see the products",
            "ar": "اكتشاف الحل ثم مشاهدة المنتجات"
          }
        },
        {
          "aspect": {
            "fa": "آینده شرکت",
            "en": "Company future",
            "ar": "مستقبل الشركة"
          },
          "products": {
            "fa": "محصولات آماده عرضه",
            "en": "Products ready to supply",
            "ar": "منتجات جاهزة للعرض"
          },
          "solutions": {
            "fa": "محصولات موجود و مسیر توسعه",
            "en": "Existing products and the development path",
            "ar": "المنتجات القائمة ومسار التطوير"
          }
        }
      ]
    },
    "pillars": [
      {
        "title": {
          "fa": "محصولات",
          "en": "Products",
          "ar": "المنتجات"
        },
        "question": {
          "fa": "ما چه چیزی تولید و عرضه می‌کنیم؟",
          "en": "What do we manufacture and supply?",
          "ar": "ماذا ننتج ونعرض؟"
        }
      },
      {
        "title": {
          "fa": "راهکارها",
          "en": "Solutions",
          "ar": "الحلول"
        },
        "question": {
          "fa": "این محصولات در کنار هم چه مسئله‌ای را حل می‌کنند؟",
          "en": "Which problem do these products solve together?",
          "ar": "أي مسألة تحلّها هذه المنتجات معاً؟"
        }
      },
      {
        "title": {
          "fa": "کاربردها",
          "en": "Applications",
          "ar": "الاستخدامات"
        },
        "question": {
          "fa": "این راهکارها در کدام بخش‌های بیمارستان استفاده می‌شوند؟",
          "en": "Which hospital departments use these solutions?",
          "ar": "في أي أقسام المستشفى تُستخدم هذه الحلول؟"
        }
      },
      {
        "title": {
          "fa": "نوآوری",
          "en": "Innovation",
          "ar": "الابتكار"
        },
        "question": {
          "fa": "آبادیس برای حل مسئله آینده روی چه فناوری‌هایی کار می‌کنند؟",
          "en": "Which technologies is Abadis working on to solve the problem of the future?",
          "ar": "على أي تقنيات تعمل آباديس لحل مسألة المستقبل؟"
        }
      }
    ],
    "intro": {
      "title": {
        "fa": "راهکارهای تخصصی آبادیس",
        "en": "Abadis specialised solutions",
        "ar": "حلول آباديس التخصصية"
      },
      "subtitle": {
        "fa": "راهکارهای تخصصی برای مراقبت ایمن‌تر و کارآمدتر",
        "en": "Specialised solutions for safer, more efficient care",
        "ar": "حلول تخصصية لرعاية أكثر أماناً وكفاءة"
      },
      "paragraphs": [
        {
          "fa": "در آبادیس باور داریم آینده صنعت تجهیزات پزشکی تنها در تولید محصولات بیشتر نیست، بلکه در توسعه راهکارهایی است که به نیازهای واقعی مراکز درمانی پاسخ دهند.",
          "en": "At Abadis we believe the future of the medical-equipment industry is not only in making more products, but in developing solutions that answer the real needs of care centres.",
          "ar": "في آباديس نؤمن أن مستقبل صناعة التجهيزات الطبية ليس في إنتاج مزيد من المنتجات فحسب، بل في تطوير حلول تستجيب للحاجات الحقيقية للمراكز العلاجية."
        },
        {
          "fa": "ما با تکیه بر دانش مهندسی، تجربه صنعتی، فناوری‌های نوین و شناخت فرایندهای بیمارستانی، در مسیر ارائه راهکارهایی گام برمی‌داریم که به افزایش ایمنی بیماران و کادر درمان، کنترل عفونت‌های بیمارستانی، بهبود بهره‌وری و حفاظت از محیط زیست کمک کنند.",
          "en": "Drawing on engineering knowledge, industrial experience, new technologies and an understanding of hospital processes, we are building solutions that help raise the safety of patients and care teams, control hospital infections, improve efficiency and protect the environment.",
          "ar": "بالاعتماد على المعرفة الهندسية والخبرة الصناعية والتقنيات الجديدة وفهم العمليات في المستشفى، نعمل على حلول تساعد في رفع سلامة المرضى وطاقم الرعاية، والسيطرة على عدوى المستشفيات، وتحسين الكفاءة، وحماية البيئة."
        },
        {
          "fa": "این رویکرد، از مدیریت مایعات و ترشحات بیمارستانی آغاز شده و امروز به حوزه‌های جدیدی از مراقبت تخصصی و فناوری مواد گسترش می‌یابد.",
          "en": "This approach began with hospital fluid and secretion management, and today it extends into new fields of specialist care and materials technology.",
          "ar": "بدأ هذا النهج من إدارة السوائل والإفرازات في المستشفى، ويمتد اليوم إلى مجالات جديدة من الرعاية التخصصية وتقنية المواد."
        }
      ]
    },
    "themes": [
      {
        "key": "fluid",
        "title": {
          "fa": "مدیریت مایعات و ترشحات",
          "en": "Fluid and secretion management",
          "ar": "إدارة السوائل والإفرازات"
        },
        "products": {
          "fa": "کیسه ساکشن یکبارمصرف، مخزن ساکشن، اتصالات، پایه و نگهدارنده، ساکشن تیوب، فیلتر",
          "en": "Disposable suction liner bag, suction canister, connectors, stand and holder, suction tube, filter",
          "ar": "كيس شفط ذو استعمال واحد، خزان الشفط، الوصلات، القاعدة والحامل، أنبوب الشفط، الفلتر"
        },
        "pages": [
          "fluid-management"
        ]
      },
      {
        "key": "airway",
        "title": {
          "fa": "ایمنی و مراقبت از راه هوایی (بهداشت دهان)",
          "en": "Airway safety and care (oral hygiene)",
          "ar": "سلامة الطريق الهوائي والعناية به (صحة الفم)"
        },
        "products": {
          "fa": "براش و فیکسر",
          "en": "Brush and fixer",
          "ar": "الفرشاة والمثبّت"
        },
        "pages": [
          "airway-care"
        ]
      },
      {
        "key": "waste",
        "title": {
          "fa": "کنترل آلودگی و مدیریت پسماند",
          "en": "Contamination control and waste management",
          "ar": "السيطرة على التلوث وإدارة النفايات"
        },
        "products": {
          "fa": "کیسه زباله PVA",
          "en": "PVA waste bag",
          "ar": "كيس نفايات PVA"
        },
        "pages": [
          "waste-management-pva"
        ]
      }
    ],
    "areas": [
      {
        "title": {
          "fa": "۱. مدیریت مایعات و ترشحات بیمارستانی",
          "en": "1. Hospital fluid and secretion management",
          "ar": "١. إدارة السوائل والإفرازات في المستشفى"
        },
        "en": "Hospital Fluid & Secretion Management",
        "lead": {
          "fa": "از جمع‌آوری مایعات تا مدیریت یکپارچه سیستم ساکشن",
          "en": "From fluid collection to an integrated suction system",
          "ar": "من جمع السوائل إلى إدارة متكاملة لنظام الشفط"
        },
        "body": [
          {
            "fa": "مدیریت مایعات و ترشحات بیمارستانی، یکی از فرایندهای حساس در حفظ بهداشت، ایمنی و کارایی مراکز درمانی است. تماس با مایعات آلوده، شست‌وشوی تجهیزات چندبارمصرف، مصرف منابع و مدیریت پسماند، از چالش‌های این حوزه به شمار می‌روند.",
            "en": "Managing hospital fluids and secretions is one of the sensitive processes in keeping a care centre hygienic, safe and efficient. Contact with contaminated fluids, washing reusable equipment, the use of resources and waste handling are among the challenges of this field.",
            "ar": "إدارة السوائل والإفرازات في المستشفى من العمليات الحساسة في حفظ النظافة والسلامة وكفاءة المراكز العلاجية. التلامس مع السوائل الملوثة، وغسل التجهيزات المتعددة الاستعمال، واستهلاك الموارد، وإدارة النفايات، من تحديات هذا المجال."
          },
          {
            "fa": "آبادیس به‌عنوان نخستین و بزرگ‌ترین تولیدکننده کیسه ساکشن یکبارمصرف در ایران، با رویکردی پیشگام در توسعه این محصول، مسیر خود را برای ارائه راهکاری جامع در مدیریت مایعات بیمارستانی آغاز کرد.",
            "en": "Abadis, the first and largest manufacturer of disposable suction liner bags in Iran, took a pioneering approach to this product and began its path toward a complete solution for hospital fluid management.",
            "ar": "آباديس، بصفتها أول وأكبر منتج لكيس الشفط ذي الاستعمال الواحد في إيران، وبمنهج ريادي في تطوير هذا المنتج، بدأت مسارها لتقديم حل شامل لإدارة السوائل في المستشفى."
          },
          {
            "fa": "این مسیر با تکمیل سیستم ساکشن، توسعه انواع فیلتر، مخازن، رگولاتورها، پایه و ترولی و سایر تجهیزات مرتبط ادامه یافت تا اجزای مختلف فرایند جمع‌آوری مایعات در قالب یک سیستم هماهنگ در اختیار مراکز درمانی قرار گیرند.",
            "en": "The path continued by completing the suction system and developing filters, canisters, regulators, stands, trolleys and other related equipment, so that the parts of fluid collection are available to care centres as one coordinated system.",
            "ar": "استمر هذا المسار باكتمال نظام الشفط وتطوير أنواع الفلاتر والخزانات والمنظمات والقواعد والترولي وسائر التجهيزات المرتبطة، حتى صارت أجزاء جمع السوائل في متناول المراكز العلاجية ضمن نظام واحد منسجم."
          }
        ],
        "axes_h": {
          "fa": "راهکارهای آبادیس در این حوزه بر چهار اصل استوارند:",
          "en": "Abadis solutions in this field rest on four principles:",
          "ar": "تستند حلول آباديس في هذا المجال إلى أربعة مبادئ:"
        },
        "axes": [
          {
            "label": {
              "fa": "ایمنی",
              "en": "Safety",
              "ar": "السلامة"
            },
            "text": {
              "fa": "کمک به کاهش تماس کادر درمان با مایعات و ترشحات آلوده و پشتیبانی از فرایندهای کنترل عفونت.",
              "en": "Helping reduce the care team’s contact with contaminated fluids and secretions, and supporting infection-control processes.",
              "ar": "المساعدة في تقليل تلامس طاقم الرعاية مع السوائل والإفرازات الملوثة، ودعم عمليات السيطرة على العدوى."
            }
          },
          {
            "label": {
              "fa": "کارایی",
              "en": "Efficiency",
              "ar": "الكفاءة"
            },
            "text": {
              "fa": "تسهیل جمع‌آوری مایعات، کاهش مراحل آماده‌سازی و شست‌وشو و بهبود فرایندهای کاری.",
              "en": "Making fluid collection easier, cutting preparation and washing steps, and improving work processes.",
              "ar": "تيسير جمع السوائل، وتقليل مراحل التجهيز والغسل، وتحسين إجراءات العمل."
            }
          },
          {
            "label": {
              "fa": "بهره‌وری اقتصادی",
              "en": "Economic efficiency",
              "ar": "الجدوى الاقتصادية"
            },
            "text": {
              "fa": "کمک به مدیریت هزینه‌های عملیاتی، منابع انسانی و مصرف تجهیزات.",
              "en": "Helping manage operating costs, staff time and equipment use.",
              "ar": "المساعدة في إدارة التكاليف التشغيلية والموارد البشرية واستهلاك التجهيزات."
            }
          },
          {
            "label": {
              "fa": "توسعه پایدار",
              "en": "Sustainable development",
              "ar": "التنمية المستدامة"
            },
            "text": {
              "fa": "کاهش نیاز به شست‌وشوی مخازن و فراهم‌کردن امکان صرفه‌جویی در مصرف آب، متناسب با شرایط استفاده.",
              "en": "Less need to wash canisters, and a way to save water, matched to how the system is used.",
              "ar": "تقليل الحاجة إلى غسل الخزانات، وإتاحة التوفير في استهلاك الماء بما يناسب ظروف الاستخدام."
            }
          }
        ],
        "after": [
          {
            "fa": "آبادیس با توسعه این راهکارها، در تلاش است مدیریت مایعات بیمارستانی را از یک فعالیت صرفاً عملیاتی به فرایندی ایمن‌تر، کارآمدتر و قابل ارزیابی تبدیل کند.",
            "en": "By developing these solutions, Abadis is working to turn hospital fluid management from a purely operational task into a process that is safer, more efficient and open to evaluation.",
            "ar": "بتطوير هذه الحلول، تسعى آباديس إلى نقل إدارة السوائل في المستشفى من نشاط تشغيلي بحت إلى عملية أكثر أماناً وكفاءة وقابلة للتقييم."
          }
        ],
        "ctas": [
          [
            "hub",
            {
              "fa": "کشف راهکارهای مدیریت مایعات",
              "en": "Discover fluid-management solutions",
              "ar": "اكتشاف حلول إدارة السوائل"
            }
          ],
          [
            "calc",
            {
              "fa": "محاسبه صرفه‌جویی آب و هزینه",
              "en": "Calculate water and cost savings",
              "ar": "حساب التوفير في الماء والكلفة"
            }
          ]
        ],
        "notes": [
          {
            "label": {
              "fa": "مسئله",
              "en": "Problem",
              "ar": "المسألة"
            },
            "text": {
              "fa": "جمع‌آوری مایعات و ترشحات، با چالش تماس با آلودگی، شست‌وشوی مخازن و صرف زمان و منابع همراه است.",
              "en": "Collecting fluids and secretions brings contact with contamination, canister washing, and the use of time and resources.",
              "ar": "جمع السوائل والإفرازات يصاحبه تلامس مع التلوث وغسل الخزانات واستهلاك الوقت والموارد."
            }
          },
          {
            "label": {
              "fa": "راهکار آبادیس",
              "en": "Abadis solution",
              "ar": "حل آباديس"
            },
            "text": {
              "fa": "ارائه یک سیستم هماهنگ برای جمع‌آوری و انتقال ایمن‌تر مایعات، متناسب با نیاز هر بخش.",
              "en": "A coordinated system for safer collection and transfer of fluids, matched to each department.",
              "ar": "تقديم نظام منسجم لجمع السوائل ونقلها بصورة أكثر أماناً، بما يناسب حاجة كل قسم."
            }
          },
          {
            "label": {
              "fa": "اجزای راهکار",
              "en": "Components",
              "ar": "مكوّنات الحل"
            },
            "text": {
              "fa": "کیسه ساکشن، مخزن، تیوب، فیلتر هیدروفوبیک، استاپ‌فلو، رگولاتور، پایه و ترولی.",
              "en": "Suction bag, canister, tube, hydrophobic filter, stop-flow, regulator, stand and trolley.",
              "ar": "كيس الشفط، الخزان، الأنبوب، الفلتر الكاره للماء، إيقاف التدفق، المنظّم، القاعدة والترولي."
            }
          },
          {
            "label": {
              "fa": "کاربردها",
              "en": "Applications",
              "ar": "الاستخدامات"
            },
            "text": {
              "fa": "اتاق عمل، مراقبت‌های ویژه، اورژانس و سایر بخش‌های نیازمند ساکشن، متناسب با مشخصات تجهیزات.",
              "en": "Operating room, intensive care, emergency and other departments that need suction, matched to the equipment.",
              "ar": "غرفة العمليات، والعناية المركزة، والطوارئ، وسائر الأقسام التي تحتاج إلى الشفط، بما يناسب مواصفات التجهيز."
            }
          },
          {
            "label": {
              "fa": "مزیت‌ها",
              "en": "Advantages",
              "ar": "المزايا"
            },
            "text": {
              "fa": "کاهش تماس با ترشحات، سهولت تعویض کیسه و کاهش نیاز به شست‌وشوی مخزن.",
              "en": "Less contact with secretions, easier bag changes, and less need to wash the canister.",
              "ar": "تلامس أقل مع الإفرازات، وسهولة تبديل الكيس، وحاجة أقل إلى غسل الخزان."
            }
          },
          {
            "label": {
              "fa": "ارزش اقتصادی",
              "en": "Economic value",
              "ar": "القيمة الاقتصادية"
            },
            "text": {
              "fa": "امکان کاهش مصرف آب و مواد ضدعفونی‌کننده و زمان آماده‌سازی؛ قابل برآورد با محاسبه‌گر آبادیس و شرایط واقعی هر مرکز.",
              "en": "A possible reduction in water, disinfectant and preparation time; it can be estimated with the Abadis calculator and each centre’s real conditions.",
              "ar": "إمكانية تقليل استهلاك الماء ومواد التعقيم وزمن التجهيز؛ ويمكن تقديره بحاسبة آباديس والظروف الفعلية لكل مركز."
            }
          }
        ],
        "id": "fluid",
        "pages": [
          "fluid-management"
        ]
      },
      {
        "title": {
          "fa": "۲. ایمنی و مراقبت از راه هوایی",
          "en": "2. Airway safety and care",
          "ar": "٢. سلامة الطريق الهوائي والعناية به"
        },
        "en": "Airway Safety & Care",
        "lead": {
          "fa": "توسعه راهکارهای تخصصی برای مراقبت ایمن‌تر از بیماران",
          "en": "Developing specialist solutions for safer patient care",
          "ar": "تطوير حلول تخصصية لرعاية أكثر أماناً للمرضى"
        },
        "body": [
          {
            "fa": "مراقبت از راه هوایی و مدیریت ترشحات، از جنبه‌های مهم مراقبت بیماران در بخش‌های ویژه و سایر محیط‌های درمانی است. بهداشت دهان، تثبیت تجهیزات و کاهش خطرات مرتبط با فرایندهای مراقبت، نیازمند استفاده از محصولات تخصصی و روش‌های استاندارد است.",
            "en": "Airway care and secretion management are an important part of looking after patients in intensive units and other care settings. Oral hygiene, securing equipment and reducing the risks tied to care all need specialist products and standard methods.",
            "ar": "العناية بالطريق الهوائي وإدارة الإفرازات من جوانب رعاية المرضى المهمة في الأقسام الخاصة وسائر البيئات العلاجية. صحة الفم، وتثبيت التجهيزات، وتقليل المخاطر المرتبطة بإجراءات الرعاية، تحتاج إلى منتجات تخصصية وطرق معيارية."
          },
          {
            "fa": "آبادیس با بهره‌گیری از تجربیات خود در مدیریت ترشحات و توسعه تجهیزات پزشکی، مرحله جدیدی از فعالیت‌های تحقیق و توسعه را در حوزه ایمنی و مراقبت از راه هوایی آغاز کرده است.",
            "en": "Using its experience in secretion management and medical-device development, Abadis has opened a new stage of research and development in airway safety and care.",
            "ar": "استفادت آباديس من خبرتها في إدارة الإفرازات وتطوير التجهيزات الطبية، وبدأت مرحلة جديدة من البحث والتطوير في سلامة الطريق الهوائي والعناية به."
          },
          {
            "fa": "توسعه محصولاتی همچون مسواک ساکشن، فیکسر لوله تراشه و تجهیزات مرتبط، بخشی از این مسیر است.",
            "en": "Developing products such as the suction toothbrush, the endotracheal-tube fixer and related equipment is part of this path.",
            "ar": "تطوير منتجات مثل فرشاة الشفط ومثبّت أنبوب القصبة والتجهيزات المرتبطة جزء من هذا المسار."
          }
        ],
        "axes_h": {
          "fa": "رویکرد آبادیس در این حوزه بر سه محور متمرکز است:",
          "en": "Abadis focuses this field on three axes:",
          "ar": "يتركز منهج آباديس في هذا المجال على ثلاثة محاور:"
        },
        "axes": [
          {
            "label": {
              "fa": "ایمنی بیمار",
              "en": "Patient safety",
              "ar": "سلامة المريض"
            },
            "text": {
              "fa": "توسعه محصولاتی که به انجام ایمن‌تر فرایندهای مراقبت کمک کنند.",
              "en": "Developing products that help care procedures be carried out more safely.",
              "ar": "تطوير منتجات تساعد على تنفيذ إجراءات الرعاية بصورة أكثر أماناً."
            }
          },
          {
            "label": {
              "fa": "سهولت مراقبت",
              "en": "Ease of care",
              "ar": "سهولة الرعاية"
            },
            "text": {
              "fa": "توجه به طراحی کاربردی و نیازهای پزشکان و پرستاران در محیط‌های بالینی.",
              "en": "Attention to practical design and to what physicians and nurses need in clinical settings.",
              "ar": "الاهتمام بالتصميم العملي وحاجات الأطباء والممرضين في البيئات السريرية."
            }
          },
          {
            "label": {
              "fa": "نوآوری تخصصی",
              "en": "Specialist innovation",
              "ar": "ابتكار تخصصي"
            },
            "text": {
              "fa": "بهره‌گیری از دانش مهندسی و شناخت نیازهای درمانی برای توسعه محصولات جدید.",
              "en": "Using engineering knowledge and an understanding of clinical needs to develop new products.",
              "ar": "الاستفادة من المعرفة الهندسية وفهم الحاجات العلاجية لتطوير منتجات جديدة."
            }
          }
        ],
        "after": [
          {
            "fa": "هدف ما گسترش توانمندی‌های تخصصی آبادیس و مشارکت مؤثرتر در ارتقای کیفیت مراقبت بیمارستانی است.",
            "en": "Our aim is to extend Abadis’s specialist capability and to take a more effective part in raising the quality of hospital care.",
            "ar": "هدفنا توسيع القدرات التخصصية لآباديس والمشاركة بفاعلية أكبر في رفع جودة الرعاية في المستشفى."
          }
        ],
        "ctas": [
          [
            "other",
            {
              "fa": "آشنایی با مسیر توسعه محصولات مراقبت از راه هوایی",
              "en": "The development path for airway-care products",
              "ar": "مسار تطوير منتجات العناية بالطريق الهوائي"
            }
          ]
        ],
        "notes": [
          {
            "label": {
              "fa": "مسئله",
              "en": "Problem",
              "ar": "المسألة"
            },
            "text": {
              "fa": "مراقبت دهان و راه هوایی بیماران نیازمند مدیریت ترشحات، تثبیت مناسب لوله تراشه و دسترسی به ابزارهای کاربردی است.",
              "en": "Oral and airway care needs secretion management, proper fixation of the endotracheal tube, and practical tools.",
              "ar": "عناية الفم والطريق الهوائي للمريض تحتاج إلى إدارة الإفرازات، وتثبيت مناسب لأنبوب القصبة، وأدوات عملية."
            }
          },
          {
            "label": {
              "fa": "راهکار آبادیس",
              "en": "Abadis solution",
              "ar": "حل آباديس"
            },
            "text": {
              "fa": "توسعه مجموعه‌ای از محصولات مکمل برای تسهیل مراقبت دهان و کمک به ایمنی راه هوایی.",
              "en": "A set of complementary products that make oral care easier and support airway safety.",
              "ar": "تطوير مجموعة من المنتجات المكمّلة لتيسير عناية الفم والمساعدة في سلامة الطريق الهوائي."
            }
          },
          {
            "label": {
              "fa": "اجزای راهکار",
              "en": "Components",
              "ar": "مكوّنات الحل"
            },
            "text": {
              "fa": "مسواک ساکشن، سواب دهانی، فیکسر لوله تراشه و ملزومات مرتبط؛ متناسب با وضعیت توسعه و عرضه هر محصول.",
              "en": "Suction toothbrush, oral swab, endotracheal-tube fixer and related items, according to how far each product is in development and supply.",
              "ar": "فرشاة الشفط، والمسحة الفموية، ومثبّت أنبوب القصبة، واللوازم المرتبطة؛ بحسب مرحلة تطوير كل منتج وعرضه."
            }
          },
          {
            "label": {
              "fa": "کاربردها",
              "en": "Applications",
              "ar": "الاستخدامات"
            },
            "text": {
              "fa": "مراقبت از بیماران بستری، به‌ویژه بیماران دارای لوله تراشه، مطابق دستورالعمل مصرف هر محصول.",
              "en": "Care of inpatients, especially patients with an endotracheal tube, following each product’s instructions for use.",
              "ar": "رعاية المرضى المقيمين، ولا سيما من لديهم أنبوب قصبة، وفق تعليمات استعمال كل منتج."
            }
          },
          {
            "label": {
              "fa": "مزیت‌ها",
              "en": "Advantages",
              "ar": "المزايا"
            },
            "text": {
              "fa": "سهولت مراقبت دهان، کمک به جمع‌آوری ترشحات و تثبیت لوله تراشه.",
              "en": "Easier oral care, help with collecting secretions, and fixation of the endotracheal tube.",
              "ar": "سهولة عناية الفم، والمساعدة في جمع الإفرازات، وتثبيت أنبوب القصبة."
            }
          },
          {
            "label": {
              "fa": "ارزش اقتصادی",
              "en": "Economic value",
              "ar": "القيمة الاقتصادية"
            },
            "text": {
              "fa": "کمک به مدیریت زمان مراقبت و مصرف ملزومات؛ قابل ارزیابی بر اساس الگوی مصرف و فرایندهای هر مرکز.",
              "en": "Help with care time and the use of supplies; it can be judged from each centre’s usage and processes.",
              "ar": "المساعدة في إدارة وقت الرعاية واستهلاك اللوازم؛ ويمكن تقييمه وفق نمط الاستهلاك وإجراءات كل مركز."
            }
          }
        ],
        "id": "airway",
        "pages": [
          "airway-care"
        ]
      },
      {
        "title": {
          "fa": "۳. کنترل آلودگی و مدیریت پسماند",
          "en": "3. Contamination control and waste management",
          "ar": "٣. السيطرة على التلوث وإدارة النفايات"
        },
        "en": "Contamination Control & Waste Management",
        "lead": {
          "fa": "فناوری مواد؛ افقی جدید در توسعه راهکارهای پایدار",
          "en": "Materials technology; a new horizon for sustainable solutions",
          "ar": "تقنية المواد؛ أفق جديد في تطوير الحلول المستدامة"
        },
        "body": [
          {
            "fa": "کنترل آلودگی و مدیریت پسماندهای بیمارستانی، از چالش‌های مهم نظام سلامت و حفاظت از محیط زیست است. افزایش مصرف تجهیزات یکبارمصرف و ضرورت مدیریت ایمن پسماندها، نیاز به توسعه فناوری‌ها و راهکارهای جدید را بیش از گذشته آشکار می‌کند.",
            "en": "Contamination control and hospital-waste management are important challenges for the health system and for protecting the environment. Higher use of disposable equipment, and the need to handle waste safely, make the case for new technologies and solutions clearer than before.",
            "ar": "السيطرة على التلوث وإدارة نفايات المستشفى من التحديات المهمة للنظام الصحي ولحماية البيئة. ارتفاع استهلاك التجهيزات ذات الاستعمال الواحد، وضرورة الإدارة الآمنة للنفايات، يُظهران الحاجة إلى تقنيات وحلول جديدة أكثر من قبل."
          },
          {
            "fa": "آبادیس در ادامه مسیر نوآوری خود، تحقیق و توسعه در حوزه فناوری مواد و راهکارهای نوین کنترل آلودگی و مدیریت پسماند را از زمینه‌های آینده فعالیت خود قرار داده است.",
            "en": "Continuing its innovation path, Abadis has made research and development in materials technology, and in new contamination-control and waste-management solutions, part of its future work.",
            "ar": "في امتداد مسار ابتكارها، جعلت آباديس البحث والتطوير في تقنية المواد وحلول السيطرة على التلوث وإدارة النفايات من مجالات عملها المستقبلية."
          },
          {
            "fa": "مطالعه و توسعه محصولات مبتنی بر پلی‌وینیل الکل (PVA)، فیلم‌های محلول در آب و فناوری‌های مرتبط، بخشی از این رویکرد آینده‌نگر است.",
            "en": "Studying and developing products based on polyvinyl alcohol (PVA), water-soluble films and related technologies is part of this forward-looking approach.",
            "ar": "دراسة وتطوير منتجات قائمة على كحول البولي فينيل (PVA)، والأفلام الذوّابة في الماء والتقنيات المرتبطة، جزء من هذا المنهج المتطلع إلى المستقبل."
          }
        ],
        "axes_h": {
          "fa": "این مسیر بر سه اصل استوار است:",
          "en": "This path rests on three principles:",
          "ar": "يستند هذا المسار إلى ثلاثة مبادئ:"
        },
        "axes": [
          {
            "label": {
              "fa": "نوآوری در مواد",
              "en": "Innovation in materials",
              "ar": "الابتكار في المواد"
            },
            "text": {
              "fa": "بررسی قابلیت‌های مواد پیشرفته برای کاربردهای تخصصی پزشکی و بیمارستانی.",
              "en": "Examining what advanced materials can do for specialist medical and hospital uses.",
              "ar": "دراسة قدرات المواد المتقدمة للاستخدامات الطبية والمستشفوية التخصصية."
            }
          },
          {
            "label": {
              "fa": "مدیریت پسماند",
              "en": "Waste management",
              "ar": "إدارة النفايات"
            },
            "text": {
              "fa": "توسعه راهکارهایی با هدف بهبود فرایندهای جمع‌آوری، نگهداری و مدیریت پسماندهای مرتبط.",
              "en": "Developing solutions aimed at improving how related waste is collected, held and managed.",
              "ar": "تطوير حلول تهدف إلى تحسين جمع النفايات المرتبطة وحفظها وإدارتها."
            }
          },
          {
            "label": {
              "fa": "پایداری",
              "en": "Sustainability",
              "ar": "الاستدامة"
            },
            "text": {
              "fa": "توجه به مصرف منابع و ارزیابی اثرات محیط‌زیستی در طراحی و توسعه محصولات آینده.",
              "en": "Attention to resource use, and to environmental effects, when future products are designed and developed.",
              "ar": "الاهتمام باستهلاك الموارد وتقييم الآثار البيئية في تصميم المنتجات المستقبلية وتطويرها."
            }
          }
        ],
        "after": [
          {
            "fa": "ما معتقدیم ترکیب دانش مهندسی، تحقیق و توسعه و شناخت نیازهای مراکز درمانی می‌تواند زمینه‌ساز نسل جدیدی از محصولات تخصصی پزشکی باشد.",
            "en": "We believe that engineering knowledge, research and development, and an understanding of what care centres need can prepare the ground for a new generation of specialist medical products.",
            "ar": "نعتقد أن الجمع بين المعرفة الهندسية والبحث والتطوير وفهم حاجات المراكز العلاجية يمكن أن يمهّد لجيل جديد من المنتجات الطبية التخصصية."
          }
        ],
        "ctas": [
          [
            "close",
            {
              "fa": "آشنایی با فناوری‌ها و برنامه‌های توسعه آینده آبادیس",
              "en": "Abadis technologies and future development programmes",
              "ar": "تقنيات آباديس وبرامج التطوير المستقبلية"
            }
          ]
        ],
        "notes": [
          {
            "label": {
              "fa": "مسئله",
              "en": "Problem",
              "ar": "المسألة"
            },
            "text": {
              "fa": "جابه‌جایی اقلام آلوده و مدیریت پسماندهای بیمارستانی، نیازمند کنترل تماس، تفکیک مناسب و مصرف مسئولانه منابع است.",
              "en": "Moving contaminated items and managing hospital waste needs contact control, proper separation and responsible use of resources.",
              "ar": "نقل المواد الملوثة وإدارة نفايات المستشفى يحتاج إلى ضبط التلامس، وفرز مناسب، واستهلاك مسؤول للموارد."
            }
          },
          {
            "label": {
              "fa": "راهکار آبادیس",
              "en": "Abadis solution",
              "ar": "حل آباديس"
            },
            "text": {
              "fa": "تحقیق و توسعه در فناوری مواد و محصولات یکبارمصرف برای بهبود فرایندهای کنترل آلودگی و مدیریت اقلام آلوده.",
              "en": "Research and development in materials technology and disposable products, to improve contamination control and the handling of contaminated items.",
              "ar": "البحث والتطوير في تقنية المواد والمنتجات ذات الاستعمال الواحد لتحسين السيطرة على التلوث وإدارة المواد الملوثة."
            }
          },
          {
            "label": {
              "fa": "اجزای راهکار",
              "en": "Components",
              "ar": "مكوّنات الحل"
            },
            "text": {
              "fa": "رسیور یکبارمصرف برای جمع‌آوری اولیه؛ فیلم‌ها و کیسه‌های محلول در آب مبتنی بر PVA در مسیر تحقیق و توسعه، با کاربرد وابسته به طراحی و اعتبارسنجی.",
              "en": "A disposable receiver for the first collection; PVA-based water-soluble films and bags still in research and development, with use that depends on design and validation.",
              "ar": "وعاء تجميع ذو استعمال واحد للجمع الأولي؛ وأفلام وأكياس ذؤابة في الماء قائمة على PVA في مسار البحث والتطوير، واستخدامها مرهون بالتصميم والتحقق."
            }
          },
          {
            "label": {
              "fa": "کاربردها",
              "en": "Applications",
              "ar": "الاستخدامات"
            },
            "text": {
              "fa": "جمع‌آوری اولیه ترشحات و اقلام مصرف‌شده حین مراقبت؛ کاربردهای آینده برای جابه‌جایی اقلام آلوده، متناسب با محصول نهایی.",
              "en": "First collection of secretions and items used during care; future uses for moving contaminated items, matched to the finished product.",
              "ar": "الجمع الأولي للإفرازات والمواد المستهلكة أثناء الرعاية؛ واستخدامات مستقبلية لنقل المواد الملوثة، بحسب المنتج النهائي."
            }
          },
          {
            "label": {
              "fa": "مزیت‌ها",
              "en": "Advantages",
              "ar": "المزايا"
            },
            "text": {
              "fa": "کاهش نیاز به شست‌وشوی ظروف چندبارمصرف و کمک به سامان‌دهی جمع‌آوری و جابه‌جایی اقلام آلوده.",
              "en": "Less need to wash reusable containers, and help organising the collection and movement of contaminated items.",
              "ar": "حاجة أقل إلى غسل الأوعية المتعددة الاستعمال، والمساعدة في تنظيم جمع المواد الملوثة ونقلها."
            }
          },
          {
            "label": {
              "fa": "ارزش اقتصادی",
              "en": "Economic value",
              "ar": "القيمة الاقتصادية"
            },
            "text": {
              "fa": "امکان کاهش زمان شست‌وشو، مصرف آب و مواد شوینده؛ ارزیابی صرفه اقتصادی و اثر محیط‌زیستی بر اساس چرخه مصرف هر محصول.",
              "en": "A possible reduction in washing time, water and detergent; the economic and environmental effect is judged on each product’s use cycle.",
              "ar": "إمكانية تقليل زمن الغسل واستهلاك الماء ومواد التنظيف؛ ويُقيَّم الوفر الاقتصادي والأثر البيئي وفق دورة استهلاك كل منتج."
            }
          }
        ],
        "id": "infection-waste",
        "pages": [
          "waste-management-pva"
        ]
      }
    ],
    "application_contexts_without_own_page": [
      {
        "id": "or-efficiency",
        "title": {
          "fa": "کارایی اتاق عمل",
          "en": "OR efficiency",
          "ar": "كفاءة غرفة العمليات"
        },
        "note": {
          "fa": "اتاق عمل در کاربردهای کیسه ۳ لیتری و در محاسبه‌گر تخت‌ها آمده است. صفحه راهکار جداگانه‌ای برای «OR Efficiency» در سایت نیست؛ زیر مدیریت مایعات خوانده می‌شود.",
          "en": "The operating room is a published use of the 3 L liner and an input of the bed calculator. There is no separate “OR Efficiency” solution page; it is read under fluid management.",
          "ar": "غرفة العمليات استخدام منشور لكيس ٣ لتر ومدخل في حاسبة الأسرّة. لا صفحة حل مستقلة لها؛ تُقرأ تحت إدارة السوائل."
        },
        "url": {
          "fa": "/solutions/fluid-management/",
          "en": "/en/solutions/fluid-management/",
          "ar": "/arabic/الحلول/fluid-management/"
        }
      },
      {
        "id": "icu-care",
        "title": {
          "fa": "مراقبت ICU",
          "en": "ICU care",
          "ar": "رعاية ICU"
        },
        "note": {
          "fa": "CCU/ICU از کاربردهای کیسه ۲ لیتری است و تخت ICU در محاسبه‌گر هست. صفحه راهکار جداگانه ندارد.",
          "en": "CCU/ICU is a published use of the 2 L liner, and ICU beds are a calculator input. There is no separate ICU solution page.",
          "ar": "CCU/ICU استخدام منشور لكيس ٢ لتر، وأسرّة ICU مدخل في الحاسبة. لا صفحة حل مستقلة."
        },
        "url": {
          "fa": "/solutions/fluid-management/",
          "en": "/en/solutions/fluid-management/",
          "ar": "/arabic/الحلول/fluid-management/"
        }
      }
    ],
    "pages": [
      {
        "slug": "fluid-management",
        "title": {
          "fa": "مدیریت مایعات و ترشحات",
          "en": "Fluid management",
          "ar": "إدارة السوائل والإفرازات"
        },
        "url": {
          "fa": "/solutions/fluid-management/",
          "en": "/en/solutions/fluid-management/",
          "ar": "/arabic/الحلول/fluid-management/"
        }
      },
      {
        "slug": "hospital-suction-systems",
        "title": {
          "fa": "سیستم‌های ساکشن بیمارستانی",
          "en": "Hospital suction systems",
          "ar": "أنظمة الشفط في المستشفى"
        },
        "url": {
          "fa": "/solutions/hospital-suction-systems/",
          "en": "/en/solutions/hospital-suction-systems/",
          "ar": "/arabic/الحلول/hospital-suction-systems/"
        }
      },
      {
        "slug": "contamination-control",
        "title": {
          "fa": "کنترل آلودگی و حفاظت از سیستم ساکشن",
          "en": "Contamination control",
          "ar": "السيطرة على التلوث"
        },
        "url": {
          "fa": "/solutions/contamination-control/",
          "en": "/en/solutions/contamination-control/",
          "ar": "/arabic/الحلول/contamination-control/"
        }
      },
      {
        "slug": "airway-care",
        "title": {
          "fa": "ایمنی و مراقبت از راه هوایی",
          "en": "Airway care",
          "ar": "سلامة الطريق الهوائي"
        },
        "url": {
          "fa": "/solutions/airway-care/",
          "en": "/en/solutions/airway-care/",
          "ar": "/arabic/الحلول/airway-care/"
        }
      },
      {
        "slug": "waste-management-pva",
        "title": {
          "fa": "کنترل آلودگی و مدیریت پسماند",
          "en": "Waste management and PVA",
          "ar": "إدارة النفايات وPVA"
        },
        "url": {
          "fa": "/solutions/waste-management-pva/",
          "en": "/en/solutions/waste-management-pva/",
          "ar": "/arabic/الحلول/waste-management-pva/"
        }
      }
    ],
    "source": "tools/redesign/solutions_philosophy.py (Alireza, Oct 2026) on the five solution pages"
  },
  "calculator": {
    "id": "dial-practical",
    "url": {
      "fa": "/dial-practical/",
      "en": "/en/calculator/",
      "ar": "/arabic/الحوسبة/"
    },
    "cap_surgeries": 15000,
    "includes_co2": false,
    "co2_decision": "Alireza: the calculator does not report CO₂.",
    "outputs": [
      "water_litres",
      "wash_and_disinfectant_cost_toman",
      "staff_hours"
    ],
    "not_numeric": [
      "CO₂",
      "plastic mass",
      "infectious-waste volume — named in the homepage teaser, not a dial-practical output"
    ],
    "usd_toman_fallback": 269500,
    "usd_source": "https://api.tgju.org/v1/market/indicator/today-table-data/price_dollar_rl",
    "formulas": {
      "surgery": {
        "inputs": {
          "n": "surgeries per year, step 100, max 15000"
        },
        "water_litres": "n * 1.6 * 9.971",
        "cost_toman": "n * 2.5 * usd_toman",
        "staff_hours": "n * 1.6 * 2.2 * 7.1 / 60"
      },
      "beds": {
        "inputs": {
          "a": "OR beds, max 700",
          "b": "ICU beds, max 700"
        },
        "water_litres": "((a * 254) + (b * 67)) * 1.6 * 9.971",
        "cost_toman": "((a * 254) + (b * 65)) * 2.5 * usd_toman",
        "staff_hours": "((a * 254) + (b * 67)) * 1.7 * 2.2 * 7.1 / 60"
      }
    },
    "constants_note": "Comment in site/assets/dial/abadis-common.js: water × 9.971; surgery staff 1.6; beds cost OR 254 / ICU 65; beds staff 1.7.",
    "summary": {
      "fa": "محاسبه‌گر دایال عملی تا ۱۵٬۰۰۰ عمل در سال. خروجی: لیتر آب، تومان هزینه شست‌وشو و ضدعفونی، ساعت کادر درمان. بدون CO₂ و بدون کیلوگرم پلاستیک.",
      "en": "The dial-practical calculator caps at 15,000 surgeries a year. Outputs: litres of water, toman of wash and disinfectant cost, staff hours. No CO₂ and no plastic kilograms.",
      "ar": "حاسبة dial-practical حتى ١٥٬٠٠٠ عملية في السنة. المخرجات: لترات الماء، وكلفة الغسل والتعقيم بالتومان، وساعات الطاقم. بلا CO₂ وبلا كيلوغرامات بلاستيك."
    }
  },
  "csr": {
    "name": {
      "fa": "نجات زاگرس",
      "en": "Save Zagros",
      "ar": "إنقاذ زاغروس"
    },
    "summary": {
      "fa": "در ۱۳۹۵ بیش از ۷۵ آتش‌سوزی حدود ۹۵۰ هکتار از جنگل زاگرس را از بین برد. آبادیس با ایده‌پردازان نواندیش فردا (Dpaper) به ازای هر عضو خانواده مراکز درمانی (آن زمان بیش از ۴۰۰ مرکز) یک نهال بلوط کاشت و هدف ۱۰۰۰ نهال تا اردیبهشت ۱۴۰۳ بود. ۱۵ اسفند ۱۴۰۲ همایش نجات زاگرس با حدود ۸۰۰ شرکت‌کننده. ۳۰ تیر ۱۴۰۳ کارزار درخواست نجات زاگرس. دیوار افتخار بیمارستان‌ها: /zagros-names/4-mix/. گونه بلوط ایرانی در صفحه زنده نام برده نشده است.",
      "en": "In 1395 more than 75 fires destroyed about 950 hectares of Zagros forest. With Dpaper, Abadis planted one oak per member of its family of care centres (then 400+) and aimed at 1,000 saplings by Ordibehesht 1403. The 15 Esfand 1402 conference had about 800 participants. On 30 Tir 1403 Abadis signed the Save Zagros campaign. Hospital wall of honour: /zagros-names/4-mix/. The live page does not name Quercus brantii.",
      "ar": "في ١٣٩٥ دمّر أكثر من ٧٥ حريقًا نحو ٩٥٠ هكتارًا من غابات زاغروس. زرعت آباديس مع Dpaper بلوطة عن كل مركز في عائلتها (أكثر من ٤٠٠ حينها) بهدف ١٠٠٠ غرسة حتى أرديبهشت ١٤٠٣. مؤتمر ١٥ اسفند ١٤٠٢ بنحو ٨٠٠ مشارك. جدار التكريم: /zagros-names/4-mix/."
    },
    "wall_of_honor": "/zagros-names/4-mix/",
    "url": {
      "fa": "/csr/",
      "en": "/en/csr/",
      "ar": "/arabic/csr/"
    },
    "source": "https://abadis-med.com/نجات-زاگرس،مسئولیت-اجتماعی-آبادیس/ and docs/abadis/redesign-context/ZAGROS-CSR.md"
  },
  "certificates": {
    "order": [
      {
        "id": "imed",
        "title": {
          "fa": "IMED",
          "en": "IMED",
          "ar": "IMED"
        }
      },
      {
        "id": "patent",
        "title": {
          "fa": "ثبت اختراع",
          "en": "Patents",
          "ar": "براءات الاختراع"
        }
      },
      {
        "id": "operate",
        "title": {
          "fa": "پروانه بهره‌برداری و ISO 13485 / GMP",
          "en": "Operating licences and ISO 13485 / GMP",
          "ar": "رخصة التشغيل و ISO 13485 / GMP"
        }
      },
      {
        "id": "awards",
        "title": {
          "fa": "جوایز و مقالات",
          "en": "Awards and publications",
          "ar": "الجوائز والمقالات"
        }
      }
    ],
    "footer_strip": "CE · ISO 13485:2016 · IMED",
    "note": "Display order on About is IMED, patents, operating licence, awards (pages_company.CERT_GROUPS). The filename router currently files ISO*, CE, export and IMED images into the IMED bucket and operating-licence filenames into operate. ISO 13485 is named on the footer strip. Do not invent certificate numbers.",
    "url": {
      "fa": "/about/#certs",
      "en": "/en/about-us/",
      "ar": "/arabic/من-نحن/"
    }
  },
  "academy": {
    "status": "mock-shell-plus-live-articles",
    "note": {
      "fa": "پوسته آکادمی در /academy/ نمونه رابط است و دوره واقعی ندارد. آموزش منتشرشده، مقالات و راهنمای نصب و پرسش‌های متداول است.",
      "en": "The /academy/ shell is a mock interface and has no live course. Published education is the articles archive, the install guide and the FAQ.",
      "ar": "واجهة /academy/ نموذج تجريبي بلا دورة فعلية. التعليم المنشور هو المقالات ودليل التركيب والأسئلة الشائعة."
    },
    "url": {
      "fa": "/articles/",
      "en": "/en/blog/",
      "ar": "/arabic/"
    },
    "articles": [
      {
        "id": "19204",
        "title": "آبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد",
        "description": "شرکت دانش‌بنیان مخازن طبی آبادیس، در پاسخ به فراخوان انجمن صنفی کارفرمایی تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی، مجموعه‌ای جامع از پیشنهادهای اصلاحی خود را با هدف تقویت مشارکت اعضا، صیانت از حق رأی تولیدکنندگان واقعی، افزایش شفافیت و ",
        "date": "2026-09-05T12:00:44+00:00",
        "url": "https://abadis-med.com/آبادیس-پیشنهادهای-جامع-خود-برای-اصلاح"
      },
      {
        "id": "18883",
        "title": "دستگاه تزریق چربی چیست؟",
        "description": "چکیده دستگاه تزریق چربی عنوانی عمومی برای سامانه‌ای است که چربی برداشت‌شده در جریان لیپوساکشن را جمع‌آوری کرده و پس از آماده‌سازی، به کمک پمپ و از طریق یک مسیر کنترل‌شده به کانولای تزریق منتقل می‌کند. در بعضی سامانه‌ها، مراحل برداشت و تزریق به یکدیگر متصل‌اند؛ به این معنا که چربی",
        "date": "2026-08-20T08:00:37+00:00",
        "url": "/articles/18883/"
      },
      {
        "id": "18824",
        "title": "لوله هوا (ایروی) چیست؟",
        "description": "لوله هوا (ایروی) چیست؟ راهنمای انتخاب سایز و استفاده ایمن در مراکز درمانی حفظ باز بودن راه هوایی یکی از نخستین اولویت‌ها در مراقبت از بیماران بدحال، بیهوش یا دچار کاهش سطح هوشیاری است. در چنین شرایطی، کاهش تون عضلات فک و زبان ممکن است باعث حرکت زبان به سمت عقب و انسداد مسیر عبور ",
        "date": "2026-08-09T11:43:09+00:00",
        "url": "/articles/18824/"
      },
      {
        "id": "18810",
        "title": "۱۷ مرداد؛ روز خبرنگار گرامی باد",
        "description": "خبرنگاران، روایتگران آگاهی و حقیقت‌اند؛ کسانی که با مسئولیت‌پذیری، دقت و تعهد، پلی میان واقعیت‌های جامعه و افکار عمومی می‌سازند. شرکت مخازن طبی آبادیس ضمن تبریک ۱۷ مرداد، روز خبرنگار، از تلاش‌های ارزشمند تمامی فعالان عرصه خبر و رسانه قدردانی کرده و برای این عزیزان، سلامتی، موفقیت",
        "date": "2026-08-08T06:18:15+00:00",
        "url": "https://abadis-med.com/۱۷-مرداد؛-روز-خبرنگار-گرامی-باد"
      },
      {
        "id": "18804",
        "title": "آغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد",
        "description": "در پی حادثه ناشی از انفجار مخزن تینر در شهرک صنعتی شمس‌آباد، با وجود تعطیلی کارخانه، تیم مدیریت آبادیس در همان ساعات اولیه در محل حاضر شد و فرآیند ارزیابی دقیق خسارات را آغاز کرد. پس از برآورد کامل خسارات، برنامه اجرایی بازسازی و احیای خطوط تولید در کوتاه‌ترین زمان تدوین و به تیم",
        "date": "2026-08-06T06:17:31+00:00",
        "url": "https://abadis-med.com/آغاز-فوری-عملیات-بازسازی-کارخانه-آباد"
      },
      {
        "id": "18814",
        "title": "راهنمای خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی",
        "description": "چکیده کیسه ساکشن یکبار مصرف یکی از تجهیزات مهم برای جمع‌آوری ترشحات، خون و سایر مایعات بدن در بیمارستان‌ها و مراکز درمانی است. انتخاب درست این محصول می‌تواند به کاهش تماس کادر درمان با ترشحات عفونی، جلوگیری از سرریز مایعات، حفاظت از سیستم ساکشن مرکزی و مدیریت بهتر پسماندهای بیمار",
        "date": "2026-07-29T07:24:46+00:00",
        "url": "/articles/18814/"
      },
      {
        "id": "18793",
        "title": "سوند نلاتون چیست؟",
        "description": "مقدمه تخلیه ایمن و مؤثر ادرار یکی از مهم‌ترین اقدامات در مراقبت از بسیاری از بیماران بستری و سرپایی است. در شرایطی مانند احتباس ادرار، برخی بیماری‌های نورولوژیک، آسیب‌های نخاعی، جراحی‌های اورولوژی یا زمانی که بیمار قادر به تخلیه طبیعی مثانه نیست، استفاده از سوندهای ادراری به یکی ",
        "date": "2026-07-27T10:15:55+00:00",
        "url": "/articles/18793/"
      },
      {
        "id": "18786",
        "title": "قیمت کیسه ساکشن یکبار مصرف؛ هر آنچه مدیران خرید مراکز درمانی باید بدانند",
        "description": "قیمت کیسه ساکشن یکبار مصرف به چه عواملی بستگی دارد؟ در این راهنمای جامع با عوامل مؤثر بر قیمت، استانداردها، کیفیت مواد اولیه، کنترل عفونت، هزینه‌های پنهان و نکات مهم خرید برای بیمارستان‌ها و مراکز درمانی آشنا شوید. مقدمه در مدیریت مراکز درمانی، تصمیم‌گیری درباره خرید تجهیزات و مل",
        "date": "2026-07-23T07:50:08+00:00",
        "url": "/articles/18786/"
      },
      {
        "id": "18779",
        "title": "اعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی",
        "description": "شرکت مخازن طبی آبادیس همواره بر این باور بوده است که تشکل‌های صنفی، زمانی می‌توانند نقش واقعی خود را ایفا کنند که بر پایه شفافیت، پاسخگویی، استقلال، دفاع از منافع تولیدکنندگان و تحول مستمر اداره شوند. از همین رو، پس از سال‌ها عضویت، مشارکت و پیگیری مسائل صنفی، مدیرعامل این شرکت ت",
        "date": "2026-07-22T07:58:05+00:00",
        "url": "https://abadis-med.com/اعلام-عدم-تمدید-عضویت-و-انتشار-نامه-سرگ"
      },
      {
        "id": "18772",
        "title": "اکستنشن تیوب چیست؟",
        "description": "اکستنشن تیوب (Extension Tube) چیست؟ راهنمای کامل کاربردها، انواع و ویژگی‌ها مقدمه در بسیاری از فرآیندهای درمانی، تنها وجود یک کاتتر، آنژیوکت یا سرنگ برای انتقال ایمن مایعات و داروها کافی نیست. در بسیاری از شرایط بالینی، لازم است بین بیمار و تجهیزات پزشکی یک مسیر ارتباطی انعطاف‌پذ",
        "date": "2026-07-15T11:10:03+00:00",
        "url": "/articles/18772/"
      },
      {
        "id": "18768",
        "title": "فیلتر آنتی‌باکتریال و فیلتر هیدروفوبیک چیست؟",
        "description": "مقدمه سیستم‌های ساکشن پزشکی از تجهیزات ضروری در مراکز درمانی هستند و نقش مهمی در تخلیه خون، ترشحات، مایعات بیولوژیکی و سایر مواد از بدن بیمار ایفا می‌کنند. این سیستم‌ها در اتاق‌های عمل، بخش‌های مراقبت ویژه (ICU و CCU)، اورژانس، اتاق‌های زایمان، بخش‌های بستری و بسیاری از اقدامات د",
        "date": "2026-07-14T06:28:36+00:00",
        "url": "/articles/18768/"
      },
      {
        "id": "18761",
        "title": "چست تیوب چیست؟",
        "description": "چست تیوب چیست؟ بررسی کاربرد، انواع و نقش آن در درمان بیماران تنفسی و جراحی مقدمه سیستم تنفسی یکی از حیاتی‌ترین بخش‌های بدن انسان است و عملکرد صحیح ریه‌ها نقش مستقیمی در تأمین اکسیژن مورد نیاز بافت‌ها و حفظ حیات دارد. ریه‌ها برای انجام فرآیند تنفس، نیازمند فضای مناسبی در داخل قفسه",
        "date": "2026-07-09T07:46:12+00:00",
        "url": "/articles/18761/"
      },
      {
        "id": "18758",
        "title": "نقش کیسه ساکشن یکبار مصرف در مدیریت پسماند عفونی بیمارستانی",
        "description": "مقدمه مدیریت پسماندهای عفونی یکی از ارکان اصلی ایمنی در مراکز درمانی است و نقش مهمی در پیشگیری از انتقال عوامل بیماری‌زا، حفظ سلامت کارکنان و بیماران و همچنین کاهش مخاطرات زیست‌محیطی ایفا می‌کند. بیمارستان‌ها، مراکز جراحی، درمانگاه‌ها و سایر مراکز ارائه‌دهنده خدمات سلامت، روزانه ",
        "date": "2026-07-08T08:51:17+00:00",
        "url": "/articles/18758/"
      },
      {
        "id": "18681",
        "title": "ساکشن دیواری چیست؟",
        "description": "راهنمای جامع انتخاب، کاربرد و مزایای ساکشن دیواری در بیمارستان‌ها مقدمه در محیط‌های درمانی، حفظ راه هوایی بیمار و تخلیه مؤثر ترشحات یکی از مهم‌ترین اقدامات مراقبتی محسوب می‌شود. بیماران بستری در بخش‌های مراقبت ویژه، اتاق عمل، اورژانس و حتی برخی کلینیک‌های تخصصی ممکن است به دلایل ",
        "date": "2026-06-10T05:21:58+00:00",
        "url": "/articles/18681/"
      },
      {
        "id": "18736",
        "title": "ساکشن مرکزی یا ساکشن پرتابل؟ راهنمای جامع انتخاب سیستم ساکشن برای مراکز درمانی",
        "description": "مقدمه حفظ راه هوایی بیمار و تخلیه مؤثر ترشحات، خون و سایر مایعات بدن، یکی از اساسی‌ترین اقدامات در مراقبت‌های پزشکی به شمار می‌رود. در بسیاری از شرایط درمانی، از جمله جراحی‌ها، مراقبت از بیماران بستری در بخش‌های مراقبت ویژه (ICU)، اورژانس، بخش‌های تنفسی، اتاق ریکاوری و حتی آمبولا",
        "date": "2026-05-24T06:11:04+00:00",
        "url": "/articles/18736/"
      },
      {
        "id": "18609",
        "title": "نقش کیسه ساکشن یک‌بارمصرف در کاهش خطر انتقال هانتاویروس در مراکز درمانی",
        "description": "چکیده هانتاویروس‌ها (Hantaviruses) از جمله ویروس‌های نوپدید و خطرناک مشترک بین انسان و حیوان هستند که عمدتاً از طریق تماس با ترشحات، ادرار و مدفوع جوندگان آلوده به انسان منتقل می‌شوند. این ویروس‌ها می‌توانند منجر به بروز بیماری‌های شدیدی مانند سندرم ریوی هانتاویروس (HPS) و تب خون",
        "date": "2026-05-20T05:28:03+00:00",
        "url": "/articles/18609/"
      },
      {
        "id": "18597",
        "title": "ویروس هانتا چیست؟",
        "description": "بررسی جامع هانتاویروس، راه‌های انتقال، علائم، تشخیص، درمان و روش‌های پیشگیری چکیده هانتاویروس‌ها (Hantaviruses) گروهی از ویروس‌های RNA دار و پوشش‌دار متعلق به خانواده Hantaviridae هستند که عمدتاً از طریق جوندگان به انسان منتقل می‌شوند و به‌عنوان یکی از مهم‌ترین عوامل بیماری‌های م",
        "date": "2026-05-18T11:29:28+00:00",
        "url": "/articles/18597/"
      },
      {
        "id": "18699",
        "title": "20 ژورنال معتبر تجهیزات پزشکی",
        "description": "مقدمه صنعت تجهیزات پزشکی یکی از پیشرفته‌ترین و پویاترین صنایع جهان به شمار می‌رود. رشد سریع فناوری‌های سلامت، توسعه تجهیزات تشخیصی و درمانی، گسترش هوش مصنوعی در پزشکی، پیشرفت سامانه‌های مانیتورینگ بیمار و ظهور فناوری‌های نوینی مانند اینترنت اشیای پزشکی (IoMT) و رباتیک جراحی، موجب",
        "date": "2026-05-04T09:36:56+00:00",
        "url": "/articles/18699/"
      },
      {
        "id": "18693",
        "title": "آبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز توقف",
        "description": "«تولید، پخش و خدمت‌رسانی ۱۰۰ درصدی آبادیس به مراکز درمانی کشور با همراهی مثال‌زدنی کارکنان و شبکه توزیع در سراسر ایران» در روزهایی که کشور با شرایط ویژه و نگرانی‌های ناشی از جنگ رمضان روبه‌رو بود، خانواده بزرگ آبادیس بار دیگر نشان داد که مسئولیت‌پذیری در قبال نظام سلامت کشور تنها",
        "date": "2026-04-09T06:12:32+00:00",
        "url": "https://abadis-med.com/آبادیس-در-روزهای-جنگ-رمضان؛-تداوم-خدمت"
      },
      {
        "id": "18586",
        "title": "انتشار مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس بین‌المللی",
        "description": "مقاله علمی جناب آقای علیرضا حسنعلی، مدیرعامل شرکت مخازن طبی آبادیس، با عنوان: «طراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی: مطالعه موردی آبادیس» در اولین کنفرانس بین المللی پژوهش های نوین در اقتصاد، حسابداری و بازرگانی پذیرف",
        "date": "2026-02-23T11:51:03+00:00",
        "url": "https://abadis-med.com/%d8%a7%d9%86%d8%aa%d8%b4%d8%a7%d8%b1-%d9%85%d9%82%d8%a7%d9%84%d9%87-%d9%85%d8%af%db%8c%d8%b1%d8%b9%d8%a7%d9%85%d9%84-%d9%85%d8%ae%d8%a7%d8%b2%d9%86-%d8%b7%d8%a8%db%8c-%d8%a2%d8%a8%d8%a7%d8%af%db%8c/"
      },
      {
        "id": "18578",
        "title": "طراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی: مطالعه موردی آبادیس",
        "description": "چکیده بی‌ثباتی اقتصادی، نوسانات جریان نقدینگی و تأخیر طولانی‌مدت در وصول مطالبات بیمارستانی، از مهم‌ترین چالش‌های شرکت‌های فعال در حوزه تجهیزات پزشکی در ایران محسوب می‌شود. هدف این پژوهش، طراحی و پیاده‌سازی یک سیستم هوش تجاری (Business Intelligence) جهت ارتقای مدیریت نقدینگی، بهب",
        "date": "2026-02-23T11:22:57+00:00",
        "url": "/articles/18578/"
      },
      {
        "id": "18568",
        "title": "نمایشگاه‌های تجهیزات پزشکی جهان",
        "description": "مقدمه صنعت تجهیزات پزشکی یکی از راهبردی‌ترین و حساس‌ترین صنایع جهان به شمار می‌رود؛ صنعتی که به‌طور مستقیم با سلامت، ایمنی و جان انسان‌ها در ارتباط است و هرگونه نقص در طراحی، تولید یا عملکرد محصولات آن می‌تواند پیامدهای جبران‌ناپذیری به همراه داشته باشد. به همین دلیل، این صنعت هم",
        "date": "2026-02-03T07:46:26+00:00",
        "url": "/articles/18568/"
      },
      {
        "id": "19284",
        "title": "آبادیس اجرای بازاریابی نسل چهارم و پنجم را تکمیل کرد",
        "description": "از تولید محصول تا شکل‌گیری یک سازمان هوشمند، داده‌محور و یادگیرنده بهمن ۱۴۰۴ شرکت دانش‌بنیان مخازن طبی آبادیس، در ادامه برنامه تحول دیجیتال خود، از تکمیل زیرساخت‌ها و فرایندهای بازاریابی نسل چهارم و پنجم بر اساس چارچوب‌های مطرح‌شده توسط فیلیپ کاتلر خبر داد. در این مرحله، اطلاعات ",
        "date": "2026-02-01T06:21:47+00:00",
        "url": "https://abadis-med.com/آبادیس-اجرای-بازاریابی-نسل-چهارم-و-پنج"
      },
      {
        "id": "18554",
        "title": "پروانه بهره برداری جدید آبادیس صادر گردید",
        "description": "شرکت مخازن طبی آبادیس موفق به دریافت پروانه بهره‌برداری جدید از سوی وزارت صنعت، معدن و تجارت شد؛ این پروانه که در راستای توسعه زیرساخت‌های تولیدی و افزایش توان داخلی کشور در حوزه تجهیزات پزشکی صادر شده است، نشان‌دهنده رشد پایدار و برنامه‌ریزی‌شده این مجموعه در مسیر تأمین نیازهای ",
        "date": "2026-01-20T07:43:36+00:00",
        "url": "https://abadis-med.com/%d9%be%d8%b1%d9%88%d8%a7%d9%86%d9%87-%d8%a8%d9%87%d8%b1%d9%87-%d8%a8%d8%b1%d8%af%d8%a7%d8%b1%db%8c-%d8%ac%d8%af%db%8c%d8%af-%d8%a2%d8%a8%d8%a7%d8%af%db%8c%d8%b3-%d8%b5%d8%a7%d8%af%d8%b1-%da%af%d8%b1/"
      }
    ]
  },
  "faq": [
    {
      "id": "faq-01",
      "group": "راهنمای فنی",
      "question": {
        "fa": "آیا باید بعد از هر بار مصرف مخازن ساکشن آبادیس را عوض کرد ؟",
        "en": "Do Abadis suction canisters have to be replaced after every use?",
        "ar": "هل يجب استبدال خزانات الشفط من آباديس بعد كل استخدام؟"
      },
      "answer": {
        "fa": "خیر، مخازن ثابت نیاز به تعویض بعد از هر بار مصرف را ندارند.",
        "en": "No. The rigid canisters do not need to be replaced after every use.",
        "ar": "لا. الخزانات الثابتة لا تحتاج إلى استبدال بعد كل استخدام."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-02",
      "group": "راهنمای فنی",
      "question": {
        "fa": "کیسه های ساکشن یکبار مصرف از چه موادی ساخته شده اند؟",
        "en": "What are the disposable suction liners made of?",
        "ar": "ممّ تُصنع أكياس الشفط ذات الاستعمال الواحد؟"
      },
      "answer": {
        "fa": "کیسه ساکشن از مواد پلی اتیلن (PE) و مخازن ثابت از پلی کربنات ساخته شده است.",
        "en": "The liner is polyethylene (PE). The rigid canister is polycarbonate.",
        "ar": "الكيس من البولي إيثيلين (PE) والخزان الثابت من البولي كربونات."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-03",
      "group": "راهنمای فنی",
      "question": {
        "fa": "فیلتر قطع کننده کیسه ساکشن آبادیس چه وظیفه ای دارد؟",
        "en": "What does the shutoff filter on the Abadis suction liner do?",
        "ar": "ما وظيفة فلتر قطع التدفق في كيس الشفط؟"
      },
      "answer": {
        "fa": "این فیلتر ها سبب جلوگیری از سرریز شدن مایعات ساکشن شده به محیط اطراف می گردد.",
        "en": "It stops suctioned fluid from overflowing into the surroundings.",
        "ar": "يمنع طفح السوائل المسحوبة إلى المحيط."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-04",
      "group": "راهنمای فنی",
      "question": {
        "fa": "آیا فیلترهای قطع کننده تولید داخل ایران می باشند؟",
        "en": "Are the shutoff filters made in Iran?",
        "ar": "هل فلاتر قطع التدفق مصنّعة في إيران؟"
      },
      "answer": {
        "fa": "شرکت مخازن طبی آبادیس به عنوان اولین تولید کننده این فیلتر ها در ایران می باشد.",
        "en": "Abadis Medical is the first manufacturer of these filters in Iran.",
        "ar": "شركة خزانات آباديس الطبية هي أول منتج لهذه الفلاتر في إيران."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-05",
      "group": "راهنمای فنی",
      "question": {
        "fa": "پودر جاذب (جامدکننده) در کیسه های ساکشن آبادیس چیست؟",
        "en": "What is the absorbent (solidifying) powder in Abadis liners?",
        "ar": "ما هو المسحوق الماص (المُصلِّب) في أكياس آباديس؟"
      },
      "answer": {
        "fa": "پودر جاذب موجود درکیسه های ساکشن آبادیس سبب ژله ای شدن مواد مایع درون کیسه ها می شود که این امر موجب حمل آسان و همچنین در صورت سرریز شدن یا پاره شدن کیسه باعث جمع آوری بهتر مایعات درون کیسه می گردد.طبق گزارش منابع بین المللی استفاده از پودر جاذب تا ۳ برابر هزینه های امحا زباله های بیمارستانی را کاهش می دهد.",
        "en": "It gels the liquid inside the liner so the bag is easier to carry, and if the liner overflows or tears the fluid is contained better. International sources report that absorbent powder can cut hospital-waste disposal costs by up to three times.",
        "ar": "يحوّل السائل داخل الكيس إلى هلام فيسهل الحمل، وإذا طفح الكيس أو تمزق يُجمع السائل بصورة أفضل. تفيد مصادر دولية أن المسحوق الماص يخفض كلفة التخلص من نفايات المستشفى حتى ثلاثة أضعاف."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-06",
      "group": "راهنمای فنی",
      "question": {
        "fa": "زمانی که کیسه های ساکشن شروع به استفاده می گردد، بعد از چه مدتی باید آن ها را تعویض کرد؟",
        "en": "Once a liner is in use, when should it be changed?",
        "ar": "متى يُستبدل كيس الشفط بعد بدء الاستخدام؟"
      },
      "answer": {
        "fa": "کیسه های ساکشن را پس از پر شدن کامل می توان تعویض کرد و حتما برای کنترل عفونت بهتر کیسه های ساکشن بیماران مختلف با یکدیگر جا به جا نشوند.",
        "en": "Change it when it is full. Do not move one patient’s liner to another patient.",
        "ar": "يمكن استبداله بعد امتلائه. لا يُنقل كيس مريض إلى مريض آخر."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-07",
      "group": "راهنمای فنی",
      "question": {
        "fa": "در چه صورتی کیسه ساکشن آبادیس از گارانتی خارج می گردد؟",
        "en": "When does an Abadis suction liner leave warranty?",
        "ar": "متى يخرج كيس الشفط من الضمان؟"
      },
      "answer": {
        "fa": "۱) از کیسه متناسب با سایز مخزن استفاده نشود.\n۲) حداقل هر ۲۴ ساعت یکبار کیسه ها در صورت استفاده تعویض نگردد.\n۳) از کیسه ها بیش تر از یکبار استفاده شود.\nدر صورتی که از کیسه ساکشن های آبادیس به شیوه صحیح که در مواردبالا ذکر شده است استفاده نگردد این محصول از وارانتی خارج می شود.",
        "en": "1) The liner does not match the canister size. 2) A liner in use is not changed at least every 24 hours. 3) A liner is used more than once. Use outside these rules voids the warranty.",
        "ar": "١) عدم استخدام كيس يناسب حجم الخزان. ٢) عدم استبدال الكيس المستخدم مرة كل ٢٤ ساعة على الأقل. ٣) استخدام الكيس أكثر من مرة. خلاف ذلك يُسقط الضمان."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-08",
      "group": "راهنمای فنی",
      "question": {
        "fa": "شیوه صحیح شست و شوی مخازن ساکشن آبادیس چگونه است ؟",
        "en": "How should Abadis suction canisters be washed?",
        "ar": "ما الطريقة الصحيحة لغسل خزانات الشفط؟"
      },
      "answer": {
        "fa": "۱) برای شست و شوی مخازن ساکشن به نسبت ۱ به ۱۰ از مواد ضدعفونی کننده و آب استفاده گردد.\n۲) مخازن ساکشن را به مدت ۱۰ دقیقه در محلول ذکر شده در بالا بغلتانید؛ دقت شود بیش تر از زمان ذکر شده نباید مخزن ها را در محلول قرار داد زیرا سبب آسیب رسیدن به مخازن می گردد.\n۳) سپس مخزن را روی یک حوله تمیز و خشک قرار دهید و اجازه دهید مخازن کاملا خشک شوند.\n۴) مخازن ساکشن آبادیس تا دمای ۱۲۰ درجه قابلیت شست و شو در اتوکلاو را دارند.\n۵) در صورت وجود هر گونه ترک یا شکستگی مخزن باید تعویض گردد.\nنحوه شست و شوی مخازن تنها به صورت بالا مورد قبول می باشد و در صورتی که شست و شو بدین صورت انجام نگردد از وارانتی خارج می شود.\n*این نکته را در نظر داشته باشید مخازن ساکشن آبادیس تنها در صورت وجود آلودگی نیاز به شست و شو دارند.",
        "en": "1) Disinfectant to water, 1:10. 2) Roll the canister in that solution for 10 minutes — not longer, or the canister can be damaged. 3) Dry it on a clean towel. 4) Autoclave washing is possible up to 120°C. 5) Replace a cracked or broken canister. Any other wash voids the warranty. Wash only when the canister is contaminated.",
        "ar": "١) مطهّر إلى ماء بنسبة ١ إلى ١٠. ٢) دحرجة الخزان في المحلول ١٠ دقائق لا أكثر. ٣) التجفيف على منشفة نظيفة. ٤) يمكن الغسل في الأوتوكلاف حتى ١٢٠ درجة. ٥) يُستبدل الخزان إذا تشقق أو انكسر. أي غسل آخر يُسقط الضمان. الغسل فقط عند وجود تلوث."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-09",
      "group": "راهنمای فنی",
      "question": {
        "fa": "طول عمر فیلتر آنتی باکتریال چقدر است؟",
        "en": "How long does the antibacterial filter last?",
        "ar": "ما عمر الفلتر المضاد للبكتيريا؟"
      },
      "answer": {
        "fa": "زمانی که کاغذ درون فیلتر آنتی باکتریال تغییر رنگ دهد باید فیلتر تعویض گردد و در صورتی که هر ۶ ماه فیلتر تعویض شود مطلوب ترین عملکرد را خواهیم داشت.",
        "en": "Replace it when the paper inside changes colour. Replacing it every 6 months gives the best performance.",
        "ar": "يُستبدل عندما يتغير لون الورق داخله. الاستبدال كل ٦ أشهر يعطي أفضل أداء."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-10",
      "group": "راهنمای فنی",
      "question": {
        "fa": "طول عمر فیلتر قطع کننده جریان چقدر است ؟",
        "en": "How long does the flow-stopper filter last?",
        "ar": "ما عمر فلتر قطع التدفق؟"
      },
      "answer": {
        "fa": "زمانی که مایعات به سطح فیلتر نفوذ کنند یا افت فشار ساکشن رخ دهد باید فیلتر تعویض گردد و بهتر است برای عملکرد صحیح هر ماه فیلتر قطع کننده جریان تعویض شود",
        "en": "Replace it when liquid reaches its surface or suction pressure drops. For correct operation, replace it every month.",
        "ar": "يُستبدل عندما يصل السائل إلى سطحه أو ينخفض ضغط الشفط. والأفضل استبداله كل شهر."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-11",
      "group": "راهنمای فنی",
      "question": {
        "fa": "آیا گیره مخزن دیواری و پرتابل قابل شست و شو است؟",
        "en": "Can the wall and portable canister clamps be washed?",
        "ar": "هل يمكن غسل مشبك الخزان الجداري والمحمول؟"
      },
      "answer": {
        "fa": "بله،گیره مخزن دیواری و پرتابل در هر دو نوع فلزی و پلاستیکی قابل شست و شو تا حداکثر دمای ۹۵ درجه می باشند.",
        "en": "Yes. Both the metal and plastic versions can be washed up to 95°C.",
        "ar": "نعم. النوعان المعدني والبلاستيكي يُغسلان حتى ٩٥ درجة كحد أقصى."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-12",
      "group": "راهنمای فنی",
      "question": {
        "fa": "در چه صورتی پایه ساکشن پرتابل از گارانتی خارج می گردد؟",
        "en": "When does the portable suction base leave warranty?",
        "ar": "متى تخرج قاعدة الشفط المحمولة من الضمان؟"
      },
      "answer": {
        "fa": "پایه ساکشن پرتابل آبادیس در صورتی که ضربه شدید به آن وارد شود از گارانتی خارج می شود.",
        "en": "A heavy impact voids the warranty.",
        "ar": "إذا تلقت ضربة شديدة."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-13",
      "group": "راهنمای فنی",
      "question": {
        "fa": "در چه صورتی مخازن ساکشن آبادیس از گارانتی خارج می گردد؟",
        "en": "When does an Abadis canister leave warranty?",
        "ar": "متى يخرج خزان الشفط من الضمان؟"
      },
      "answer": {
        "fa": "مخزن ساکشن آبادیس در صورتی که آسیب ببیند و به آن ضربه وارد شود از گارانتی خارج می گردد.",
        "en": "If it is damaged or struck.",
        "ar": "إذا تضرر أو تعرّض لضربة."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-14",
      "group": "راهنمای فنی",
      "question": {
        "fa": "در چه صورتی رگولاتور آبادیس از گارانتی خارج می گردد؟",
        "en": "When does an Abadis regulator leave warranty?",
        "ar": "متى يخرج المنظّم من الضمان؟"
      },
      "answer": {
        "fa": "رگولاتور آبادیس در صورتی که ضربه به آن وارد شود و دستگاه آسیب ببیند از گارانتی خارج می شود.",
        "en": "If it is struck and the device is damaged.",
        "ar": "إذا تعرّض لضربة وتضرر الجهاز."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-15",
      "group": "راهنمای فنی",
      "question": {
        "fa": "وارانتی محصولات شرکت مخازن طبی آبادیس به چه صورت می باشد؟",
        "en": "What is the Abadis product warranty?",
        "ar": "كيف يكون ضمان منتجات آباديس؟"
      },
      "answer": {
        "fa": "نام محصول\nوضعیت وارانتی\n\nکیسه ساکشن\nکیسه های ساکشن یکبار مصرف آبادیس تا ۱ سال پس از تاریخ فروش در صورت بروز مشکل امکان تعویض رایگان دارند.\n\nمخزن ساکشن\nمخازن ساکشن آبادیس تا ۱ سال پس از تاریخ فروش در صورت بروز مشکل امکان تعویض رایگان  دارند.\n\nپایه ساکشن پرتابل\nپایه ساکشن پرتابل آبادیس در صورت بروز مشکل تا ۶ ماه پس از خرید امکان تعویض رایگان دارد و تا ۱ سال پس از آن تعمیرات به صورت رایگان صورت میگیرد و بعد از آن تاریخ تعمیر با هزینه امکان پذیر می باشد.\n\nگیره مخزن دیواری\nگیره مخزن دیواری آبادیس در صورت بروز مشکل تا ۳ سال امکان تعویض رایگان دارد.\n\nگیره مخزن پرتابل\nگیره مخزن پرتابل آبادیس در صورت بروز مشکل تا ۳ سال امکان تعویض رایگان دارد.\n\nاتصال T شکل\nاتصال Tشکل در صورت خرابی دارای وارانتی مادام العمر تعویض به صورت رایگان می باشد.\n\nکانکتور\nکانکتور آبادیس در صورت خرابی دارای وارانتی مادام العمر تعویض به صورت رایگان می باشد.\n\nرگولاتور\nرگولاتور آبادیس تا ۶ ماه در صورت بروز مشکل امکان تعویض دارد و تا ۱ سال پس از آن تعمیر به صورت رایگان صورت میگیرد؛ و بعد از آن مشمول هزینه می باشد.\n\nساکشن دیواری\nساکشن دیواری تا ۶ ماه در صورت بروز مشکل امکان تعویض دارد و تا ۱ سال پس از آن تعمیر به صورت رایگان صورت میگیرد؛ و بعد از آن مشمول هزینه می باشد.",
        "en": "Suction liner: free replacement up to 1 year after the sale date if there is a fault. Suction canister: the same, 1 year. Portable base: free replacement for 6 months, then free repair up to 1 year, then paid repair. Wall clamp and portable clamp: free replacement for 3 years. T connector and connector: lifetime free replacement. Regulator and wall suction: free replacement for 6 months, free repair up to 1 year, then paid.",
        "ar": "كيس الشفط والخزان: استبدال مجاني حتى سنة من تاريخ البيع عند وجود عيب. القاعدة المحمولة: استبدال مجاني ٦ أشهر ثم إصلاح مجاني حتى سنة ثم إصلاح مدفوع. مشبك الجدار والمشبك المحمول: استبدال مجاني ٣ سنوات. وصلة T والوصلة: استبدال مجاني مدى الحياة. المنظّم والشفط الجداري: استبدال ٦ أشهر ثم إصلاح مجاني حتى سنة ثم مدفوع."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-16",
      "group": "راهنمای فنی",
      "question": {
        "fa": "ساکشن تیوب آبادیس چند نوع است؟",
        "en": "How many Abadis suction-tube sizes are there?",
        "ar": "كم نوعًا لأنبوب الشفط؟"
      },
      "answer": {
        "fa": "3 نوع: CH25، CH30،  CH35",
        "en": "Three: CH25, CH30 and CH35.",
        "ar": "ثلاثة: CH25 وCH30 وCH35."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-17",
      "group": "راهنمای باربری",
      "question": {
        "fa": "تعداد کیسه ساکشن یکبار مصرف آبادیس در هر کارتن چند عدد است؟",
        "en": "How many liners are in a carton?",
        "ar": "كم كيس شفط في الكرتون؟"
      },
      "answer": {
        "fa": "در هر کارتن بسته بندی کیسه های ساکشن یکبار مصرف برای هر ۳ سایز 45 عدد می باشد.\nکیسه ساکشن یکبار مصرف با فیلتر مکانیکی در هر کارتن 30 عدد قرار دارد.",
        "en": "45 liners per carton for each of the three sizes. A liner with a mechanical filter is packed 30 per carton.",
        "ar": "٤٥ كيسًا لكل سعة من السعات الثلاث. الكيس بفلتر ميكانيكي: ٣٠ في الكرتون."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-18",
      "group": "راهنمای باربری",
      "question": {
        "fa": "سایز کیسه ساکشن های یکبار مصرف آبادیس چند لیتر است؟",
        "en": "Which volumes do Abadis disposable liners come in?",
        "ar": "ما سعات أكياس الشفط؟"
      },
      "answer": {
        "fa": "کیسه های ساکشن یکبار مصرف آبادیس در سه سایز یک، دو و سه لیتری تولید می شود.",
        "en": "1 litre, 2 litres and 3 litres.",
        "ar": "١ لتر و٢ لتر و٣ لترات."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-19",
      "group": "راهنمای باربری",
      "question": {
        "fa": "ابعاد کارتن های محصولات آبادیس چقدر است؟",
        "en": "What are the carton dimensions?",
        "ar": "ما أبعاد الكراتين؟"
      },
      "answer": {
        "fa": "– ابعاد کارتن ۱ لیتری۵۷/۵*۴۲/۵*۴۴\n– ابعاد کارتن ۲ لیتری ۵۷/۵*۴۲/۵*۴۴\n– ابعاد کارتن ۳ لیتری ۴۹*۴۹*۴۹\n_ ابعاد کارتن ساکشن تیوب 59*44.5*43.5",
        "en": "1 L and 2 L liners: 57.5 × 42.5 × 44 cm. 3 L: 49 × 49 × 49 cm. Suction tube: 59 × 44.5 × 43.5 cm.",
        "ar": "١ و٢ لتر: ٥٧٫٥ × ٤٢٫٥ × ٤٤ سم. ٣ لتر: ٤٩ × ٤٩ × ٤٩ سم. أنبوب الشفط: ٥٩ × ٤٤٫٥ × ٤٣٫٥ سم."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-20",
      "group": "راهنمای باربری",
      "question": {
        "fa": "در هریک از وسایل نقلیه چه تعداد کارتن کیسه ساکشن قرار می گیرد ؟",
        "en": "Published table on the Persian FAQ (not retyped)",
        "ar": "جدول منشور في الأسئلة الشائعة بالفارسية"
      },
      "answer": {
        "fa": "ردیف\nوسیله نقلیه\nنام محصول\nابعاد کارتن\nتعداد کارتن\n\n1\nوانت\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n50\n\n2\nوانت\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n50\n\n3\nوانت\nکیسه ساکشن 3 لیتری\n49*49*49\n50\n\n4\nنیسان\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n52\n\n5\nنیسان\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n52\n\n6\nنیسان\nکیسه ساکشن 3 لیتری\n49*49*49\n52\n\n7\nخاور\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n200\n\n8\nخاور\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n200\n\n9\nخاور\nکیسه ساکشن 3 لیتری\n49*49*49\n200\n\n10\nکانتینر 20 فوت\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n298\n\n11\nکانتینر 20 فوت\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n298\n\n12\nکانتینر 20 فوت\nکیسه ساکشن 3 لیتری\n49*49*49\n272\n\n13\nکانتینر 40 فوت\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n596\n\n14\nکانتینر 40 فوت\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n596\n\n15\nکانتینر 40 فوت\nکیسه ساکشن 3 لیتری\n49*49*49\n544\n\n16\nوانت\nرسیور پزشکی\n5/35*5/24*49\n126\n\n17\nنیسان\nرسیور پزشکی\n5/35*5/24*49\n131\n\n18\nخاور\nرسیور پزشکی\n5/35*5/24*49\n504\n\n19\nکانتینر 20 فوت\nرسیور پزشکی\n5/35*5/24*49\n751\n\n20\nکانتینر 40 فوت\nرسیور پزشکی\n5/35*5/24*49\n1502\n\n21\nوانت\nساکشن تیوب\n43.5*44.5*59\n53\n\n22\nنیسان\nساکشن تیوب\n43.5*44.5*59\n55\n\n23\nخاور\nساکشن تیوب\n43.5*44.5*59\n215\n\n24\nکانتینر 20 فوت\nساکشن تیوب\n43.5*44.5*59\n320\n\n25\nکانتینر 40 فوت\nساکشن تیوب\n43.5*44.5*59\n641",
        "en": "The full table is stored verbatim in answer.fa and on /faq/. Digits are the live-site figures.",
        "ar": "الجدول الكامل محفوظ حرفيًا في answer.fa وعلى /faq/."
      },
      "translation": "fa-table-verbatim",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-21",
      "group": "راهنمای باربری",
      "question": {
        "fa": "تعداد ساکشن تیوب آبادیس در هر کارتن چند عدد است؟",
        "en": "How many suction tubes are in a carton?",
        "ar": "كم أنبوب شفط في الكرتون؟"
      },
      "answer": {
        "fa": "تعداد 100 عدد ساکشن تیوب در هر کارتن موجود است.",
        "en": "100 suction tubes per carton.",
        "ar": "١٠٠ أنبوب في الكرتون."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-22",
      "group": "راهنمای سفارش",
      "question": {
        "fa": "برای درخواست نمونه از محصولات شرکت مخازن طبی آبادیس چه مراحلی باید طی شود؟",
        "en": "How do I request a product sample?",
        "ar": "كيف أطلب عيّنة من المنتجات؟"
      },
      "answer": {
        "fa": "شما می توانید با استفاده از تکمیل فرم ارتباط با ما درخواست خود را مطرح کنید یا با واحد نصب و راه اندازی شرکت مخازن طبی آبادیس تماس حاصل فرمایید.",
        "en": "Send the contact form, or call the installation and commissioning unit.",
        "ar": "عبر نموذج اتصل بنا، أو بالاتصال بوحدة التركيب والتشغيل."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-23",
      "group": "راهنمای سفارش",
      "question": {
        "fa": "مراحل خرید محصولات شرکت مخازن طبی آبادیس چگونه است؟",
        "en": "What are the steps to buy Abadis products?",
        "ar": "ما خطوات شراء منتجات آباديس؟"
      },
      "answer": {
        "fa": "۱- تکمیل فرم ارتباط با ما یا تماس با کارشناسان فروش و ثبت درخواست\n۲- تاییدیه پیش فاکتور توسط مشتری\n۳- واریز وجه\n۴- ارسال کالا",
        "en": "1) Contact form or a call to sales, and the request is registered. 2) The customer confirms the proforma. 3) Payment. 4) Dispatch.",
        "ar": "١) نموذج الاتصال أو الاتصال بمندوبي المبيعات وتسجيل الطلب. ٢) اعتماد الفاتورة الأولية. ٣) الدفع. ٤) الشحن."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-24",
      "group": "راهنمای سفارش",
      "question": {
        "fa": "آیا شرکت مخازن طبی آبادیس در دیگر استان های کشور دارای نمایندگی است؟",
        "en": "Does Abadis have distributors in other provinces?",
        "ar": "هل لآباديس ممثلون في المحافظات؟"
      },
      "answer": {
        "fa": "بله، برای دیدن لیست نمایندگان به صفحه نمایندگان مراجعه شود",
        "en": "Yes. The distributor list is on the representatives page.",
        "ar": "نعم. قائمة الممثلين في صفحة الممثلين."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-25",
      "group": "راهنمای سفارش",
      "question": {
        "fa": "کد محصولات شرکت مخازن طبی آبادیس",
        "en": "Published table on the Persian FAQ (not retyped)",
        "ar": "جدول منشور في الأسئلة الشائعة بالفارسية"
      },
      "answer": {
        "fa": "ردیف\nنام محصول\nکد محصول\nمدل محصول\nGTIN\nHSCODE\nISIC\nIRC\nشناسه سامانه جامع تجارت\nایران کد\n\n1\nکیسه با پودر نهایی 1 لیتری\n0401111\nSB-HF11\n06269319800013\n90189090\n3311513815\n6952056777153306\n2900053300028\n2132131931980001\n\n2\nکیسه بدون پودر نهایی 1 لیتری\n0401011\nSB-HF10\n06269319800136\n90189090\n3311513815\n7817505042353929\n2900053300028\n2162590931980001\n\n3\nکیسه با پودر نهایی 2 لیتری\n0401112\nSB-HF21\n06269319800020\n90189090\n3311513815\n9647935197253589\n2900053300035\n2132131931980002\n\n4\nکیسه بدون پودر نهایی 2 لیتری\n0401012\nSB-HF20\n06269319800167\n90189090\n3311513815\n4383099410749165\n2900053300035\n2162590931980004\n\n5\nکیسه با پودر اولیه 2 لیتری\n0401102\nSB-21\n06269319800143\n90189090\n3311513815\n5826314295044204\n2900053300035\n2162590931980002\n\n6\nکیسه با پودر فیلتر مکانیکی 2 لیتری\n0401132\nSB-MF21\n06269319800150\n90189090\n3311513815\n4111380328256244\n2900053300035\n2162590931980003\n\n7\nکیسه با پودر نهایی 3 لیتری\n0401113\nSB-HF31\n06269319800037\n90189090\n3311513815\n6579214989949869\n2900053300066\n2132131931980003\n\n8\nکیسه بدون پودر نهایی 3 لیتری\n0401013\nSB-HF30\n06269319800112\n90189090\n3311513815\n7600653363719319\n2900053300066\n2162590931980007\n\n9\nکیسه با پودر اولیه 3 لیتری\n0401103\nSB-31\n06269319800181\n90189090\n3311513815\n3226257467113524\n2900053300066\n2162590931980005\n\n10\nکیسه با پودر فیلتر مکانیکی 3 لیتری\n0401133\nSB-MF31\n06269319800198\n90189090\n3311513815\n2707894365287680\n2900053300066\n2162590931980006\n\n11\nکیسه با پودر DF فیلتر 3 لیتری\n0401123\nSB-DF31\n06269319800174\n90189090\n3311513815\n3011241869977602\n2900053300066\n2132131931980006\n\n12\nکیسه پر پودر نهایی 3 لیتری\n0401213\nSB-HF32\n06269319800129\n90189090\n3311513815\n9787915172873298\n2900053300066\n2162590931980008\n\n13\nمخزن ساکشن یک لیتری آبادیس نهایی\n0402011\nVC-11\nفاقد کد\n90189099\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n14\nساکشن دیواری یک لیتری\n0402201\nVR-A1\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n15\nمخزن ساکشن مستقیم دو لیتری نهایی\n0402012\nفاقد مدل\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n16\nمخزن ساکشن دو لیتری حاوی شلنگ و اتصالات\n0402102\nVC-21\nفاقد کد\n90189099\nفاقد کد\nفاقد کد\nفاقد کد\n2132131931980008\n\n17\nساکشن دیواری دو لیتری\n0402202\nVR-A1\n06269319800044\nفاقد کد\nفاقد کد\n5589973959635434\nفاقد کد\nفاقد کد\n\n18\nمخزن ساکشن مستقیم سه لیتری نهایی\n0402013\nفاقد مدل\nفاقد کد\nفاقد کد\n90189099\nفاقد کد\nفاقد کد\nفاقد کد\n\n19\nمخزن ساکشن سه لیتری حاوی شلنگ و اتصالات\n0402103\nVC-31\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n20\nساکشن دیواری سه لیتری\n0402203\nVR-A1\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n21\nفیلتر آنتی باکتریال\n040501\nAF-01\n6269319800068\nفاقد کد\n3311513618\nفاقد کد\nفاقد کد\n5393100931980003\n\n22\nفیلتر قطع کننده جریان\n040502\nFS-01\n6269319800051\nفاقد کد\n3311513618\n7247246926340267\nفاقد کد\n5393100931980004\n\n23\nساکشن تیوب 25 شفاف\n0406001\nST001\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n24\nساکشن تیوب 25 شفاف با فینگر تیپ\n0406011\nST101\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n25\nساکشن تیوب 25 شیاردار\n0406101\nST011\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n26\nساکشن تیوب 25 شیاردار با فینگر تیپ\n0406111\nST111\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n27\nساکشن تیوب 30 شفاف\n0406002\nST002\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n28\nساکشن تیوب 30 شفاف با فینگر تیپ\n0406012\nST102\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n29\nساکشن تیوب 30 شیاردار\n0406102\nST012\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n30\nساکشن تیوب 30 شیاردار با فینگر تیپ\n0406112\nST112\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n31\nساکشن تیوب 35 شفاف\n0406003\nST003\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n32\nساکشن تیوب 35 شفاف با فینگر تیپ\n0406013\nST103\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n33\nساکشن تیوب 35 شیاردار\n0406103\nST013\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n34\nساکشن تیوب 35 شیاردار با فینگر تیپ\n0406113\nST113\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n35\nمسواک ساکشن یکبار مصرف\n040401\nSTB-A1\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n2162520931980001\n\n36\nنگهدارنده لوله تراشه پزشکی\n040402\nFT-A1\n6269319800075\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n2133211931980001\n\n37\nرسیور پزشکی یکبار مصرف\n040403\nKD-01\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n2132159931980001",
        "en": "The full table is stored verbatim in answer.fa and on /faq/. Digits are the live-site figures.",
        "ar": "الجدول الكامل محفوظ حرفيًا في answer.fa وعلى /faq/."
      },
      "translation": "fa-table-verbatim",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-26",
      "group": "راهنمای نصب",
      "question": {
        "fa": "نحوه نصب کیسه های ساکشن یکبار مصرف آبادیس چگونه است؟",
        "en": "How is a disposable liner installed?",
        "ar": "كيف يُركَّب كيس الشفط؟"
      },
      "answer": {
        "fa": "1- مطابق شکل لوله سیلیکونی را از رگولاتور یا دستگاه ساکشن به اتصال T شکل روی مخزن متصل می نماییم .\n2- از طرف دیگر اتصال T شکل لوله سیلیکونی را به اتصال کانکشن متصل کرده و کانکشن را روی قسمت وکیوم روی درب متصل می نماییم.\n3- ساکشن تیوب ( لوله ساکشن) به قسمت patient ( بیمار) متصل کرده و از ساکشن تیوب ( لوله ساکشن) عملیات ساکشن را انجام می دهد.",
        "en": "1) Connect the silicone tube from the regulator or suction unit to the T connector on the canister. 2) From the other side of the T, connect silicone tube to the connector and seat that connector on the vacuum port of the lid. 3) Connect the suction tube to the patient port and suction through that tube.",
        "ar": "١) وصل الخرطوم السيليكوني من المنظّم أو جهاز الشفط إلى وصلة T على الخزان. ٢) من الجهة الأخرى لوصلة T إلى الوصلة ثم إلى منفذ الفراغ على الغطاء. ٣) وصل أنبوب الشفط بمنفذ المريض والشفط عبره."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-27",
      "group": "راهنمای نصب",
      "question": {
        "fa": "در حین نصب کیسه های ساکشن آبادیس به چه نکاتی برای جلوگیری از افت فشار و نشتی باید توجه کرد ؟",
        "en": "What should be checked during installation to avoid pressure loss and leaks?",
        "ar": "ما الذي يُفحص عند التركيب لتفادي هبوط الضغط والتسرب؟"
      },
      "answer": {
        "fa": "از اتصالات زیر اطمینان حاصل فرمایید :\n1- از اتصال گیره T شکل روی مخزن\n2-اتصال و عدم نشتی در شلنگ های سیلیکونی مربوط به دستگاه ساکشن و گیره T شکل\n۳-اتصال لوله ساکشن به بیمار",
        "en": "Check: 1) the T clamp on the canister, 2) the silicone hoses between the suction unit and the T clamp, with no leak, 3) the suction tube connection to the patient.",
        "ar": "١) مشبك T على الخزان. ٢) خراطيم السيليكون بين الجهاز ومشبك T من دون تسرب. ٣) وصل أنبوب الشفط بالمريض."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-28",
      "group": "راهنمای نصب",
      "question": {
        "fa": "آیا کیسه های ساکشن یکبار مصرف آبادیس با یکدیگر سری می شوند؟",
        "en": "Can Abadis liners be connected in series?",
        "ar": "هل يمكن وصل أكياس الشفط على التسلسل؟"
      },
      "answer": {
        "fa": "بله، باتوجه به تصویر زیر می توان سری کرد:\n1- مطابق شکل لوله سیلیکونی را از رگولاتور یا دستگاه ساکشن به اتصال T شکل روی مخزن دارای کیسه ساکشن اولیه (pre) متصل می نماییم .\n2- از طرف دیگر اتصال T شکل لوله سیلیکونی را به مخزن بعدی که حاوی کیسه ی Final ( یا نهایی) و دارای فیلتر قطع کننده می باشد متصل می کنیم\n3- از طرف دیگر گیره T شکل همین مخزن با لوله سیلیکونی به قسمت وکیوم روی درب متصل میکنیم .\n۴- از اتصال بیمار روی درب همین مخزن به قسمت وکیوم مخزن قبلی متصل می نماییم.\n5- ساکشن تیوب ( لوله ساکشن) به قسمت patient ( بیمار) متصل کرده و از ساکشن تیوب ( لوله ساکشن) عملیات ساکشن را انجام می دهیم",
        "en": "Yes. Connect the regulator to the T on the first (pre) canister, then from that T to the next canister which holds the final liner and the shutoff filter, then from that T to the vacuum port on the lid, then from the patient port of that canister back to the vacuum of the previous one, and the suction tube to the patient port.",
        "ar": "نعم. المنظّم إلى وصلة T للخزان الأول (pre)، ثم إلى الخزان التالي الذي فيه الكيس النهائي وفلتر القطع، ثم إلى منفذ الفراغ على الغطاء، ثم من منفذ المريض في هذا الخزان إلى فراغ الخزان السابق، وأنبوب الشفط إلى منفذ المريض."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    },
    {
      "id": "faq-29",
      "group": "راهنمای نصب",
      "question": {
        "fa": "چند عدد کیسه ساکشن را با هم می توان سری کرد؟",
        "en": "How many liners can be connected in series?",
        "ar": "كم كيسًا يمكن وصلها معًا؟"
      },
      "answer": {
        "fa": "حداکثر چهار کیسه ساکشن یکبار مصرف را روی پایه ترولی می توان با همدیگر سری کرد.",
        "en": "Up to four disposable liners can be connected together on the trolley base.",
        "ar": "أربعة أكياس كحد أقصى على قاعدة الترولي."
      },
      "translation": "translated-from-fa-faq",
      "source": "http://abadis-med.com/پرسش-های-متداول/",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      }
    }
  ],
  "support": {
    "flows": [
      {
        "id": "flow-tender",
        "keywords": [
          "tender",
          "مناقصه",
          "procurement",
          "خرید",
          "proforma"
        ],
        "question": {
          "fa": "برای مناقصه و خرید بیمارستانی از کجا شروع کنیم؟",
          "en": "Where does a hospital tender or purchase start?",
          "ar": "من أين يبدأ شراء المستشفى أو المناقصة؟"
        },
        "answer": {
          "fa": "۱) فرم ارتباط با ما یا تماس با فروش، داخلی ۱۱، شماره ۰۲۱۹۲۰۰۱۰۱۷. ۲) تأیید پیش‌فاکتور. ۳) واریز. ۴) ارسال. کاتالوگ در مرکز دانلود است. کد کالاها در پرسش‌های متداول جدول شده‌اند.",
          "en": "1) Contact form or sales, extension 11, 02192001017. 2) Confirm the proforma. 3) Pay. 4) Dispatch. Catalogues are in Downloads. Product codes are tabulated on the FAQ.",
          "ar": "١) نموذج الاتصال أو المبيعات، التحويلة 11، الرقم 02192001017. ٢) اعتماد الفاتورة الأولية. ٣) الدفع. ٤) الشحن. الكتالوجات في مركز التنزيل. رموز المنتجات في الأسئلة الشائعة."
        },
        "url": {
          "fa": "/contact/",
          "en": "/en/contact-us/",
          "ar": "/arabic/اتصل-بنا/"
        }
      },
      {
        "id": "flow-distributor",
        "keywords": [
          "distributor",
          "نماینده",
          "نمایندگی",
          "dealer"
        ],
        "question": {
          "fa": "چطور نماینده یا پوشش استانی را پیدا کنیم؟",
          "en": "How do I find a distributor?",
          "ar": "كيف أجد الممثل؟"
        },
        "answer": {
          "fa": "لیست نمایندگان در /dealers/ است. برای استان بدون نماینده، با شرکت تماس بگیرید.",
          "en": "The distributor list is at /en/representatives/. For a province without a distributor, call the company.",
          "ar": "قائمة الممثلين في صفحة الممثلين. للمحافظة بلا ممثل، اتصلوا بالشركة."
        },
        "url": {
          "fa": "/dealers/",
          "en": "/en/representatives/",
          "ar": "/arabic/قائمة-الممثلين/"
        }
      },
      {
        "id": "flow-sample",
        "keywords": [
          "sample",
          "نمونه",
          "demo"
        ],
        "question": {
          "fa": "درخواست نمونه چطور ثبت می‌شود؟",
          "en": "How do I request a sample?",
          "ar": "كيف أطلب عيّنة؟"
        },
        "answer": {
          "fa": "فرم ارتباط با ما، یا تماس با واحد نصب و راه‌اندازی. این عین متن پرسش متداول سایت است.",
          "en": "Use the contact form, or call the installation and commissioning unit. That is the live FAQ wording.",
          "ar": "عبر نموذج اتصل بنا أو بالاتصال بوحدة التركيب والتشغيل. هذا نص الأسئلة الشائعة."
        },
        "url": {
          "fa": "/contact/",
          "en": "/en/contact-us/",
          "ar": "/arabic/اتصل-بنا/"
        }
      },
      {
        "id": "flow-sizing",
        "keywords": [
          "size",
          "1l",
          "2l",
          "3l",
          "حجم",
          "لیتر",
          "sizing"
        ],
        "question": {
          "fa": "کدام حجم کیسه را انتخاب کنیم؟",
          "en": "Which liner volume should we choose?",
          "ar": "أي سعة كيس نختار؟"
        },
        "answer": {
          "fa": "۱ لیتر برای آمبولانس، دندانپزشکی، چشم و کودکان. ۲ لیتر برای آندوسکوپی، گوارش، ICU و اورژانس. ۳ لیتر برای اتاق عمل و جراحی‌های با حجم مایع بیشتر. کیسه باید با سایز مخزن یکی باشد وگرنه از گارانتی خارج می‌شود.",
          "en": "1 L for ambulance, dentistry, eyes and children. 2 L for endoscopy, gastroenterology, ICU and emergency. 3 L for the operating room and higher fluid volumes. The liner must match the canister size or the warranty is void.",
          "ar": "١ لتر للإسعاف والأسنان والعيون والأطفال. ٢ لتر للتنظير والجهاز الهضمي وICU والطوارئ. ٣ لتر للعمليات والحجوم الأكبر. يجب أن يطابق الكيس حجم الخزان وإلا سقط الضمان."
        },
        "url": {
          "fa": "/products/suction-bag/",
          "en": "/en/products/suction-bag/",
          "ar": "/arabic/كيس-الشفط/"
        }
      }
    ],
    "ctas": {
      "quote": {
        "fa": "/contact/",
        "en": "/en/contact-us/",
        "ar": "/arabic/اتصل-بنا/"
      },
      "catalogue": {
        "fa": "/downloads/",
        "en": "/en/center-download/",
        "ar": "/arabic/مركز-التنزيل/"
      },
      "phone": "tel:+982192001017",
      "whatsapp": "https://wa.me/989100145809"
    }
  },
  "social": {
    "whatsapp": "https://wa.me/+989100145809",
    "instagram": "https://www.instagram.com/abadis.med/",
    "telegram": "https://t.me/abadis_med",
    "aparat": "https://www.aparat.com/abadismed",
    "youtube": "https://www.youtube.com/channel/UC2J9yTFmf6fHLhKQ6y3gdCw/featured?view_as=subscriber",
    "linkedin": "https://www.linkedin.com/company/abadis-medical-co/",
    "x": "https://twitter.com/abadismed",
    "facebook": "https://fb.com/AbadisMedCo",
    "threads": "https://www.threads.net/@abadis.med?igshid=MzRlODBiNWFlZA==",
    "medium": "https://medium.com/@abadismedical",
    "virgool": "https://virgool.io/@m_13865698",
    "instagram_homepage_footer": "https://www.instagram.com/abadis.med/",
    "instagram_contact_pages_and_redesign_footer": "https://www.instagram.com/abadis.med/",
    "facebook_short": "https://fb.com/AbadisMedCo",
    "facebook_canonical_also_on_homepage": "https://www.facebook.com/AbadisMedCo/"
  },
  "chunks": [
    {
      "id": "canonical-1405-facts-and-disambiguations",
      "section": "company",
      "url": {
        "fa": "/#impact",
        "en": "/en/#impact",
        "ar": "/arabic/#impact"
      },
      "title": {
        "fa": "آمار و اطلاعات رسمی و به‌روز آبادیس در سال ۱۴۰۵ (مرجع نهایی رفع ابهام زمانی)",
        "en": "Official Up-to-Date Abadis Facts in 1405 / 2026 (Canonical Source of Truth)",
        "ar": "الإحصائيات والمعلومات الرسمية المحدثة لشركة آباديس لعام ۱۴۰۵"
      },
      "keywords": [
        "نوید حسنعلی",
        "علیرضا حسنعلی",
        "ابوالفضل حسنعلی",
        "سابقه مدیریتی",
        "۱۶ سال",
        "۱۳ سال",
        "چند سال سابقه",
        "تاریخ تاسیس آبادیس",
        "چند بیمارستان",
        "چند مرکز درمانی",
        "آمار آبادیس",
        " 1284 ۱۲۸۴ ۱۲ میلیون 12 million صرفه‌جویی سالانه آب data-impact sdgs توسعه پایدار"
      ],
      "text": {
        "fa": "مرجع رسمی و به‌روز اطلاعات شرکت دانش‌بنیان مخازن طبی آبادیس در سال ۱۴۰۵ خورشیدی (۲۰۲۶ میلادی):\n• تفکیک دقیق تاریخچه و سنوات فعالیت:\n  - سال ۱۳۸۵: آغاز فعالیت مجموعه مادر با تأسیس شرکت «ابزار درمان پرشیا» (۲۰ سال پیشینه در صنعت تجهیزات پزشکی کشور تا سال ۱۴۰۵).\n  - سال ۱۳۸۹: اخذ نمایندگی انحصاری کیسه ساکشن یکبارمصرف از شرکت دایکن ژاپن و آغاز فرهنگ‌سازی مصرف کیسه ساکشن یکبارمصرف در بیمارستان‌های ایران (۱۶ سال پیشینه تخصصی در حوزه کیسه ساکشن تا سال ۱۴۰۵).\n  - سال ۱۳۹۶: تأسیس «شرکت دانش‌بنیان مخازن طبی آبادیس» و راه‌اندازی خط تولید ملی کیسه ساکشن یکبارمصرف در ایران (در آستانه ۱۰ سالگی فعالیت شرکت مخازن طبی آبادیس در سال ۱۴۰۵).\n• معرفی دقیق مهندس نوید حسنعلی (پاسخ رسمی و به‌روز سال ۱۴۰۵):\n  - سمت: معاونت بازرگانی و فروش، عضو هیئت‌مدیره و هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس.\n  - تحصیلات و تجربه: کارشناس مهندسی پزشکی (گرایش بیوالکتریک) با **بیش از ۱۶ سال سابقه مدیریتی در حوزه تجهیزات پزشکی** (از سال ۱۳۸۹ تا ۱۴۰۵) و **هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس از سال ۱۳۹۶**.\n  - علت تفاوت عدد «۱۳ سال» در مصاحبه قدیمی با «۱۶ سال» فعلی: عدد «۱۳ سال سابقه مدیریتی در حوزه تجهیزات پزشکی» مربوط به متن مصاحبه خبری خرداد سال ۱۴۰۱ (چهار سال پیش) در آرشیو اخبار است؛ با گذشت زمان از سال ۱۴۰۱ تا سال ۱۴۰۵، سابقه مدیریتی ایشان به بیش از ۱۶ سال رسیده است.\n• ترکیب رسمی هیئت‌مدیره و مدیریت ارشد در سال ۱۴۰۵:\n  - ابوالفضل حسنعلی: رئیس هیئت‌مدیره\n  - مهندس علیرضا حسنعلی: مدیرعامل و هم‌بنیان‌گذار\n  - مهندس نوید حسنعلی: معاونت بازرگانی و فروش و هم‌بنیان‌گذار\n  - میلاد پورحسن: مشاور عالی مدیرعامل\n• آمار رسمی و به‌روز سال ۱۴۰۵ (ارجح بر اعداد قدیمی داخل اخبار سال‌های ۱۳۹۷ تا ۱۴۰۳):\n  - مراکز درمانی فعال همراه آبادیس: **۱٬۲۸۴ مرکز درمانی فعال** در سراسر کشور (و **۱٬۲۸۴ مرکز شامل ۱٬۲۴۲ بیمارستان و ۴۲ مرکز جراحی در ۳۱ استان** روی نقشه خانواده سبز آبادیس در صفحه `/customers/`). اعداد قدیمی‌تر مانند ۴۰۰، ۴۷۵، ۵۰۰ یا ۱٬۰۰۰ مرکز درمانی مربوط به اخبار سال‌های گذشته است.\n  - تعداد کاربران فعال: **۱۱٬۱۱۲ نفر** از کادر درمان و پرسنل بیمارستانی.\n  - میزان رضایت مشتریان: **۹۸.۹۹ درصد**.\n  - نرخ خرابی محصول: **۰.۰۰۱۸ درصد** (کمترین نرخ خرابی در صنعت با گارانتی تعویض بی‌قید و شرط).\n  - شمارنده اثرگذاری صفحه نخست: **۱٬۲۸۴ مرکز درمانی فعال** (data-impact-stat برابر ۱۲۸۴). عدد ۶۱۲ شمارنده فعلی صفحه نخست نیست.\n  - صرفه‌جویی آب در توسعه پایدار و بخش «چرا آبادیس»: **صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر**. ارقام ۱۱٫۲۵ میلیون و ۲۸ میلیون معیار سال ۱۴۰۵ نیستند.\n  - شمارنده زنده «اثر آبادیس، همین حالا» روی صفحه نخست برآوردی جدا از ابتدای سال ۱۴۰۵ است و جایگزین عبارت سالانه توسعه پایدار نیست.\n  - پویش نجات زاگرس: کاشت **بیش از ۲٬۰۰۰ نهال بلوط** در جنگل‌های زاگرس به نام مراکز درمانی همراه (اعداد ۴۰۰ و ۱٬۰۰۰ نهال مربوط به فازهای نخست در سال‌های ۱۴۰۲ و ۱۴۰۳ بوده است).",
        "en": "Official Up-to-Date Facts of Abadis Medical Canisters in 1405 / 2026:\n• Timeline: Parent group Persia Medical Instruments founded in 1385 (2006); exclusive representation of Daiken Japan disposable suction bags obtained in 1389 (2010); knowledge-based company Abadis Medical Canisters co-founded in 1396 (2017 — 10th year of operation in 1405/2026).\n• Navid Hassanali: Co-Founder & VP of Commercial and Sales; B.Sc. in Biomedical Engineering (Bioelectric) with 16+ years of management experience in medical devices as of 1405/2026 (the \"13 years\" figure appeared in a June 2022 / Khordad 1401 archive interview).\n• Current 1405 Impact Stats: 1,284 active medical centers (1,242 hospitals and 42 surgery centres mapped across 31 provinces in the Green Family), 11,112 active users, 98.99% satisfaction rate, 0.0018% failure rate, annual water savings of more than 12 million litres (SDGs: صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر; 11.25 million and 28 million are not the 1405 figure). Homepage impact counter is 1,284 centres (data-impact-stat=\"1284\"), not 612. More than 2,000 oak saplings have been planted in Zagros.",
        "ar": "المعلومات الرسمية المحدثة لشركة آباديس لعام ۱۴۰۵ (۲۰۲۶): نويد حسن علي (نائب الرئيس للشؤون التجارية والمبيعات والمؤسس المشارك بخبرة إدارية تتجاوز ۱۶ عاماً في مجال المعدات الطبية)، ۱٬۲۸۴ مركزاً طبياً نشطاً، ۹۸.۹۹٪ رضا العملاء، ۰.۰۰۱۸٪ معدل الأعطال.\nعداد الصفحة الرئيسية: ١٬٢٨٤ مركزًا (data-impact-stat=1284 وليس 612). توفير الماء السنوي: أكثر من ١٢ مليون لتر (وليس ١١٫٢٥ مليونًا ولا ٢٨ مليونًا)."
      }
    },
    {
      "id": "sales-experts-team",
      "section": "company",
      "url": {
        "fa": "/about/#team",
        "en": "/en/about-us/",
        "ar": "/arabic/%d9%85%d9%86-%d9%86%d8%ad%d9%86/"
      },
      "text": {
        "fa": "اسامی کارشناسان فروش، امور مشتریان و تیم بازرگانی شرکت دانش‌بنیان مخازن طبی آبادیس (مطابق بخش «آشنایی با تیم اجرایی» در صفحه رسمی /about/#team — سال ۱۴۰۵):\n• معاونت بازرگانی و فروش: مهندس نوید حسنعلی (هم‌بنیان‌گذار مخازن طبی آبادیس، کارشناس مهندسی پزشکی گرایش بیوالکتریک با بیش از ۱۶ سال سابقه مدیریتی در حوزه تجهیزات پزشکی از سال ۱۳۸۹ تا ۱۴۰۵ و مسئول کل فعالیت‌های فروش، بازاریابی و ارتباط با مشتریان)\n• کارشناسان فروش و امور مشتریان:\n  ۱. روژان کوکبی (کارشناس فروش و امور مشتریان)\n  ۲. امیر محسن‌زاده (کارشناس فروش و امور مشتریان)\n  ۳. محبوبه رعیتی (کارشناس فروش و امور مشتریان)\n  ۴. سونا هاشمیان (کارشناس فروش و امور مشتریان)\n  ۵. زهرا ناطقی (کارشناس فروش و امور مشتریان)\n• کارشناس عملیات فروش (پشتیبان فروش): هلیا تیموری\n• کارشناس ارشد تأمین و بازرگانی: نیلوفر شرفی\n• کارشناس بازرگانی: الهه رستمی\nبرای ارتباط با کارشناسان فروش و دریافت پیش‌فاکتور یا مشاوره خرید، با شماره‌های دفتر مرکزی ۰۲۱-۹۲۰۰۱۰۱۷ (داخلی ۱۱) و ۰۲۱-۲۲۲۱۸۹۱۰ یا واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹ تماس بگیرید.",
        "en": "Abadis Medical Sales Experts, Account Executives & Commercial Team (listed on /en/about-us/ and /about/#team):\n• VP of Commercial & Sales: Eng. Navid Hassanali\n• Sales & Customer Care Experts:\n  1. Rojan Kokabi (Sales & Customer Care Expert)\n  2. Amir Mohsenzadeh (Sales & Customer Care Expert)\n  3. Mahbube Rayati (Sales & Customer Care Expert)\n  4. Sona Hashemian (Sales & Customer Care Expert)\n  5. Zahra Nateghi (Sales & Customer Care Expert)\n• Sales Operations Specialist: Helia Teymouri\n• Senior Procurement & Commercial Specialist: Niloufar Sharafi\n• Commercial Specialist: Elaheh Rostami\n\nDirect Sales Contact: +98 21 9200 1017 (Ext. 11) | +98 21 2221 8910 | WhatsApp: +98 910 014 5809 | Email: info@abadis-med.com",
        "ar": "أسماء خبراء المبيعات وخدمة العملاء والفريق التجاري في شركة خزانات آباديس الطبية (وفق الصفحة الرسمية /about/#team):\n• نائب المدير لشؤون التسويق والمبيعات: المهندس نويد حسنعلي\n• خبراء المبيعات وشؤون العملاء:\n  ١. روجان كوكبي (خبير مبيعات وشؤون العملاء)\n  ٢. أمير محسن زاده (خبير مبيعات وشؤون العملاء)\n  ٣. محبوبة رعيتي (خبير مبيعات وشؤون العملاء)\n  ٤. سونا هاشميان (خبير مبيعات وشؤون العملاء)\n  ٥. زهرا ناطقي (خبير مبيعات وشؤون العملاء)\n• أخصائية عمليات ودعم المبيعات: هليا تيموري\n• أخصائية أولى للتوريد والتجارة: نيلوفر شرفي\n• أخصائية التجارة: إلهه رستمي\n\nللتواصل المباشر مع قسم المبيعات: 02192001017 (تحويلة 11) | واتساب: +989100145809"
      },
      "keywords": "اسم کارشناسان فروش اسامی کارشناس فروش تیم فروش واحد فروش فروشندگان امور مشتریان بازرگانی پشتیبانی فروش روژان کوکبی امیر محسن زاده محبوبه رعیتی زهرا ناطقی سونا هاشمیان هلیا تیموری نیلوفر شرفی الهه رستمی نوید حسنعلی sales expert sales team account executive sellers names rojan kokabi amir mohsenzadeh mahbube rayati sona hashemian zahra nateghi helia teymouri niloufar sharafi navid hassanali خبراء المبيعات فريق المبيعات"
    },
    {
      "id": "executive-team-full",
      "section": "company",
      "url": {
        "fa": "/about/#team",
        "en": "/en/about-us/",
        "ar": "/arabic/%d9%85%d9%86-%d9%86%d8%ad%d9%86/"
      },
      "text": {
        "fa": "اعضای هیئت‌مدیره، مدیران و فهرست کامل پرسنل و تیم اجرایی شرکت دانش‌بنیان مخازن طبی آبادیس (صفحه رسمی آشنایی با ما /about/#team — سال ۱۴۰۵):\n• هیئت‌مدیره و مدیریت ارشد:\n  - ابوالفضل حسنعلی: رئیس هیئت مدیره شرکت دانش‌بنیان مخازن طبی آبادیس\n  - مهندس علیرضا حسنعلی: مدیرعامل و هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس\n  - مهندس نوید حسنعلی: معاونت بازرگانی و فروش، عضو هیئت‌مدیره و هم‌بنیان‌گذار شرکت دانش‌بنیان مخازن طبی آبادیس (کارشناس مهندسی پزشکی گرایش بیوالکتریک با بیش از ۱۶ سال سابقه مدیریتی در حوزه تجهیزات پزشکی از سال ۱۳۸۹ تا ۱۴۰۵)\n  - میلاد پورحسن: مشاور عالی مدیرعامل\n• مدیران واحدها:\n  - مژده مهین‌دوست: مدیر مالی\n  - محمد مهدی احمدی: مدیر کارخانه\n  - نازنین اخوان طباطبایی: مدیر امور حقوقی\n  - نازنین حسنعلی: مدیر روابط عمومی\n  - مائده ناصری: مدیر تضمین کیفیت (QC/QA)\n  - علی سینا صالحی: مدیر فناوری اطلاعات (IT)\n  - مهران خلیلی: سرپرست تولید\n• تیم فروش، بازرگانی و امور مشتریان:\n  - روژان کوکبی: کارشناس فروش و امور مشتریان\n  - امیر محسن‌زاده: کارشناس فروش و امور مشتریان\n  - محبوبه رعیتی: کارشناس فروش و امور مشتریان\n  - سونا هاشمیان: کارشناس فروش و امور مشتریان\n  - زهرا ناطقی: کارشناس فروش و امور مشتریان\n  - هلیا تیموری: کارشناس عملیات فروش\n  - نیلوفر شرفی: کارشناس ارشد تأمین و بازرگانی\n  - الهه رستمی: کارشناس بازرگانی\n• سایر همکاران تیم اجرایی:\n  - کیمیا قدیمی: کارشناس حسابداری\n  - امیرعرشیا تقوی: کارشناس نصب و خدمات فنی\n  - میثم اسدالهی: انباردار\n  - پوریا فرهنگ: تحصیلدار\n  - محمد قائم‌پناه: مسئول تحویل کالا",
        "en": "Board of Directors, Executive Management & Full Team Roster of Abadis Medical Canisters (updated 1405 / 2026 — /about/#team):\n• Board & Senior Management:\n  - Abolfazl Hassanali: Chairman of the Board\n  - Eng. Alireza Hassanali: CEO & Co-Founder\n  - Eng. Navid Hassanali: VP of Commercial & Sales, Board Member & Co-Founder (B.Sc. in Biomedical Engineering with 16+ years of management experience in medical devices since 1389/2010)\n  - Milad Pourhassan: Senior Advisor to the CEO\n• Department Managers & Supervisors:\n  - Mojdeh Mahindoost (Finance Manager), Mohammad Mahdi Ahmadi (Factory Manager), Nazanin Akhavan Tabatabaei (Legal Affairs Manager), Nazanin Hassanali (PR Manager), Maedeh Naseri (QA/QC Manager), Ali Sina Salehi (IT Manager), Mehran Khalili (Production Supervisor)\n• Sales, Commercial & Customer Care Team:\n  - Rojan Kokabi (Sales & Customer Care Expert)\n  - Amir Mohsenzadeh (Sales & Customer Care Expert)\n  - Mahbube Rayati (Sales & Customer Care Expert)\n  - Sona Hashemian (Sales & Customer Care Expert)\n  - Zahra Nateghi (Sales & Customer Care Expert)\n  - Helia Teymouri (Sales Operations Specialist)\n  - Niloufar Sharafi (Senior Procurement & Commercial Specialist)\n  - Elaheh Rostami (Commercial Specialist)\n• Operations, Technical & Finance Staff:\n  - Kimia Ghadimi (Accountant), Amir Arshia Taghavi (Installation & Technical Service Specialist), Meysam Asadollahi (Warehouse Keeper), Pouria Farhang (Courier / Administrative Officer), Mohammad Ghaempanah (Delivery & Logistics Officer).",
        "ar": "أعضاء مجلس الإدارة والمديرون والفريق التنفيذي الكامل لشركة خزانات آباديس الطبية (صفحة /about/#team — عام ١٤٠٥ / ٢٠٢٦):\n• مجلس الإدارة والإدارة العليا:\n  - أبو الفضل حسنعلي: رئيس مجلس الإدارة\n  - المهندس علي رضا حسنعلي: المدير التنفيذي والمؤسس المشارك\n  - المهندس نويد حسنعلي: نائب الرئيس للشؤون التجارية والمبيعات والمؤسس المشارك\n  - ميلاد بورحسن: المستشار الأعلى للمدير التنفيذي\n• مديرو الأقسام:\n  - مجده مهين دوست (المدير المالي)، محمد مهدي أحمدي (مدير المصنع)، نازنين أخوان طباطبايي (مديرة الشؤون القانونية)، نازنين حسنعلي (مديرة العلاقات العامة)، مائده ناصري (مديرة ضمان الجودة)، علي سينا صالحي (مدير تقنية المعلومات)، مهران خليلي (مشرف الإنتاج)\n• فريق المبيعات والتجارة وشؤون العملاء:\n  - روجان كوكبي، أمير محسن زاده، محبوبة رعيتي، سونا هاشميان، زهرا ناطقي (خبراء المبيعات وشؤون العملاء)، هليا تيموري (عمليات المبيعات)، نيلوفر شرفي (أخصائية أولى للتوريد والتجارة)، إلهه رستمي (أخصائية التجارة)\n• سائر أعضاء الفريق التنفيذي:\n  - كيميا قديمي (محاسبة)، أمير عرشيا تقوي (التركيب والخدمات الفنية)، ميثم أسد اللهي (أمين المستودع)، بوريا فرهنك، محمد قائم بناه (تسليم البضائع)."
      },
      "keywords": [
        "تیم اجرایی اعضای شرکت پرسنل کارکنان مدیران مدیرعامل رئیس هیئت مدیره مدیر مالی مدیر کارخانه مدیر حقوقی مدیر روابط عمومی مدیر کیفیت سرپرست تولید مدیر فناوری اطلاعات حسابدار انباردار خدمات فنی نصب ابوالفضل حسنعلی علیرضا حسنعلی نوید حسنعلی میلاد پورحسن مژده مهین دوست محمد مهدی احمدی نازنین اخوان طباطبایی نازنین حسنعلی مائده ناصری مهران خلیلی علی سینا صالحی کیمیا قدیمی امیرعرشیا تقوی میثم اسدالهی پوریا فرهنگ محمد قائم پناه ceo chairman team members managers staff",
        "نوید حسنعلی کیه",
        "نوید حسنعلی کیست",
        "بیوگرافی نوید حسنعلی",
        "سابقه نوید حسنعلی",
        "علیرضا حسنعلی کیه",
        "علیرضا حسنعلی کیست",
        "ابوالفضل حسنعلی کیه",
        "ابوالفضل حسنعلی کیست",
        "مدیران آبادیس",
        "هم بنیانگذار آبادیس",
        "بنیانگذاران آبادیس"
      ]
    },
    {
      "id": "dealers-directory-all",
      "section": "company",
      "url": {
        "fa": "/dealers/"
      },
      "text": {
        "fa": "لیست کامل نمایندگان فروش استانی شرکت مخازن طبی آبادیس (۲۹ نماینده در ۲۶ استان کشور — صفحه /dealers/):\n• آذربایجان شرقی، آذربایجان غربی، اردبیل، زنجان، قزوین و گیلان: **شرکت نیک طب** — مدیرعامل: جناب آقای نیک‌منش | تلفن: ۰۴۵۳۳۷۱۷۷۶۱ | آدرس: اردبیل، خیابان حافظ، جنب مرکز جراحی حافظ، تجهیزات پزشکی نیک طب\n• اصفهان (۳ نماینده):\n  ۱. **پردیس طب تجهیز** — مدیرعامل: سرکار خانم رعیتی | آدرس: اصفهان، خیابان شیخ مفید، مجتمع سپهر، واحد ۳۲\n  ۲. **کاراطب** — مدیرعامل: جناب آقای قنبریان | تلفن: ۰۳۱۳۲۲۴۱۹۱۰ | آدرس: اصفهان، خیابان طیب، کوچه ۱۱، پلاک ۳۹\n  ۳. **جام جم** — مدیرعامل: جناب آقای نائل | تلفن: ۰۳۱۳۲۲۳۱۶۱۵ | آدرس: اصفهان، چهارراه فلسطین، جنب بانک صادرات\n• تهران:\n  ۱. **دفتر مرکزی مخازن طبی آبادیس** — مدیرعامل: جناب آقای علیرضا حسنعلی | تلفن: ۰۲۱۲۲۲۱۸۹۱۰ و ۰۲۱۹۲۰۰۱۰۱۷ | آدرس: تهران، قیطریه، خیابان اندرزگو، پلاک ۱۰۴، واحد ۲\n  ۲. **پویا طب معجزه** — مدیرعامل: جناب آقای مصلحی | تلفن: ۰۲۱۳۳۱۴۹۲۱۹ | آدرس: تهران، بلوار ابوذر، خیابان شهید عباس وثیقی، پلاک ۱۴، طبقه همکف\n• البرز، چهارمحال و بختیاری، خراسان رضوی، سمنان، قم، کرمانشاه و کهگیلویه و بویراحمد: پوشش مستقیم توسط **مخازن طبی آبادیس** — مدیرعامل: جناب آقای حسنعلی | تلفن: ۰۲۱۲۲۲۱۸۹۱۰\n• بوشهر: **کالای پزشکی بوشهر درمان** — مدیرعامل: جناب آقای محبوسی | تلفن: ۰۷۷۳۳۳۴۱۷۲۹ | آدرس: بوشهر، خیابان امام، روبه‌روی مسجد توحید، کوچه بانک انصار\n• خوزستان (اهواز): **رادمان تجهیز آژمان** — مدیرعامل: جناب آقای الاسوندی | تلفن: ۰۶۱۳۴۴۳۹۶۷۱ | آدرس: اهواز، کیان آباد، مابین خیابان ۱۰ و ۱۱، مجتمع اطلس، واحد ۴\n• فارس (شیراز) و هرمزگان: **دانش نواندیشان بهپود** — مدیرعامل: جناب آقای ترابی | تلفن: ۰۷۱۳۲۳۳۱۵۲۹ | آدرس: شیراز، خیابان پوست‌چی، کوچه ۲، پلاک ۶، ساختمان ایده\n• کرمان و سیستان و بلوچستان: **جهان درمان** — مدیرعامل: جناب آقای حاج غنی | تلفن: ۰۳۴۳۲۲۲۲۴۰۴ | آدرس: کرمان، خیابان فلسطین، کوچه ۷، پلاک ۲۳\n• کردستان: **تجهیز گستر آبیدر**\n• مازندران: **کران مبتکر طبرستان** — مدیرعامل: جناب آقای رضازاده | تلفن: ۰۱۱۳۳۳۴۸۶۴۶ | آدرس: ابتدای بلوار پاسداران، نبش کوچه حافظ، ساختمان قاسمیان، طبقه سوم شمالی، واحد ۵\n• مرکزی (اراک): **تجهیزات پزشکی پاکان طبیب آرمان** — مدیرعامل: جناب آقای احمدی | تلفن: ۰۸۶۳۴۱۳۵۴۶۸ | آدرس: اراک، قطب صنعتی، خیابان همت ۵، جاده خمین، ساختمان اداری شرکت مدیران صنایع، واحد ۵۸\n• همدان: **هگمتان طب** — مدیرعامل: جناب آقای مجیدی | تلفن: ۰۸۱۳۲۵۳۰۳۲۰ | آدرس: همدان، میدان فردوسی، ابتدای بلوار چیت‌سازیان، ساختمان فردوسی، طبقه دوم، واحد ۴\n• یزد: **بهسان تجهیز آبادیس** — مدیرعامل: جناب آقای رفیعی | تلفن: ۰۳۵۳۷۲۵۱۱۰۷ | آدرس: یزد، بلوار طالقانی، کوچه هدایتی، بن‌بست ۱ گلزار، پلاک ۶، طبقه همکف، کالای پزشکی رفیعی",
        "en": "Complete List of Abadis Medical Provincial Sales Representatives & Dealers (29 dealers across 26 provinces in Iran — /dealers/):\n• East Azerbaijan, West Azerbaijan, Ardabil, Zanjan, Qazvin & Gilan: Nik Teb Co. (CEO: Mr. Nikmanesh, Tel: 045-33717761, Ardabil, Hafez St.)\n• Isfahan (3 Dealers): 1) Pardis Teb Tajhiz (CEO: Ms. Rayati, Sheikh Mofid St., Sepehr Complex, Unit 32); 2) Kara Teb (CEO: Mr. Ghanbarian, Tel: 031-32241910, Tayyeb St., Alley 11, No. 39); 3) Jam-e Jam (CEO: Mr. Nael, Tel: 031-32231615, Palestine Crossroads)\n• Tehran: 1) Abadis Medical HQ (CEO: Mr. Alireza Hassanali, Tel: 021-22218910 / 021-92001017, Qeytarieh, Andarzgoo Blvd., No. 104, Unit 2); 2) Pouya Teb Mojezeh (CEO: Mr. Moslehi, Tel: 021-33149219, Abouzar Blvd.)\n• Alborz, Chaharmahal & Bakhtiاری, Razavi Khorasan, Semnan, Qom, Kermanshah & Kohgiluyeh: Direct coverage by Abadis Medical HQ (Tel: 021-22218910)\n• Bushehr: Bushehr Darman Medical (CEO: Mr. Mahbousi, Tel: 077-33341729)\n• Khuzestan (Ahvaz): Radman Tajhiz Ajman (CEO: Mr. Alasvandi, Tel: 061-34439671, Kianabad)\n• Fars (Shiraz) & Hormozgan: Danesh Novandishan Behpoud (CEO: Mr. Torabi, Tel: 071-32331529, Shiraz, Poustchi St.)\n• Kerman & Sistan-Baluchestan: Jahan Darman (CEO: Mr. Haj Ghani, Tel: 034-32222404, Kerman, Palestine St.)\n• Kurdistan: Tajhiz Gostar Abidar\n• Mazandaran: Karan Mobtaker Tabarestan (CEO: Mr. Rezazadeh, Tel: 011-33348646)\n• Markazi (Arak): Pakan Tabib Arman (CEO: Mr. Ahmadi, Tel: 086-34135468)\n• Hamedan: Hegmatan Teb (CEO: Mr. Majidi, Tel: 081-32530320)\n• Yazd: Behsan Tajhiz Abadis (CEO: Mr. Rafiei, Tel: 035-37251107)",
        "ar": "قائمة وكلاء وممثلي مبيعات شركة خزانات آباديس الطبية في المحافظات الإيرانية (٢٩ وكيلاً في ٢٦ محافظة — صفحة /dealers/):\n• أذربيجان الشرقية والغربية وأردبيل وزنجان وقزوين وجيلان: شركة نيك طب (المدير التنفيذي: السيد نيك منش، هاتف: 04533717761)\n• أصفهان: برديس طب تجهيز (السيدة رعيتي)، كارا طب (السيد قنبريان 03132241910)، جام جم (السيد نائل 03132231615)\n• طهران: المكتب الرئيسي لآباديس (السيد حسنعلي 02122218910) وبويا طب معجزة (السيد مصلحي 02133149219)\n• بوشهر: بوشهر درمان (السيد محبوسي 07733341729) | خوزستان (الأهواز): رادمان تجهيز آجمان (السيد ألاسوندي 06134439671) | فارس (شيراز) وهرمزجان: دانش نوانديشان بهبود (السيد ترابي 07132331529) | كرمان وسيستان: جهان درمان (السيد حاج غني 03432222404) | مازندران: كران مبتكر طبرستان (السيد رضازاده 01133348646) | مركزي (أراك): باكان طبيب آرمان (السيد أحمدي 08634135468) | همدان: هكمتان طب (السيد مجيدي 08132530320) | يزد: بهسان تجهيز آباديس (السيد رفيعي 03537251107)."
      },
      "keywords": "لیست نمایندگان نماینده فروش نمایندگی استان ها عامل فروش توزیع کننده نیک طب نیک منش پردیس طب تجهیز کاراطب قنبریان جام جم نائل پویا طب معجزه مصلحی بوشهر درمان محبوسی رادمان تجهیز آژمان الاسوندی دانش نواندیشان بهپود ترابی جهان درمان حاج غنی تجهیز گستر آبیدر کران مبتکر طبرستان رضازاده پاکان طبیب آرمان هگمتان طب مجیدی بهسان تجهیز آبادیس رفیعی اصفهان شیراز اهواز تبریز اردبیل مشهد کرمان یزد همدان مازندران اراک بوشهر گیلان زنجان قزوین کردستان هرمزگان سیستان dealers representatives distributors provinces"
    },
    {
      "id": "partners-and-memberships",
      "section": "company",
      "url": {
        "fa": "/about/",
        "en": "/en/about-us/",
        "ar": "/arabic/%d9%85%d9%86-%d9%86%d8%ad%d9%86/"
      },
      "text": {
        "fa": "شرکای تجاری، تاریخچه و عضویت‌های رسمی شرکت دانش‌بنیان مخازن طبی آبادیس (صفحه /about/):\n• پیشینه و بنیان‌گذاری: فعالیت گروه از سال ۱۳۸۵ با تأسیس «شرکت ابزار درمان پرشیا» (از نخستین واردکنندگان کیسه‌های ساکشن یکبارمصرف از کشور سوئد) آغاز شد و در سال ۱۳۹۶ با تأسیس «شرکت دانش‌بنیان مخازن طبی آبادیس» در پارک فناوری پردیس، خط تولید بومی کیسه‌های ساکشن یکبارمصرف و نخستین خط تولید فیلترهای قطع‌کننده جریان (هیدروفوبیک) در ایران راه‌اندازی گردید.\n• شرکای تجاری (Business Partners):\n  ۱. **Gulf Innovation Gate** — https://gulfinnovationgate.com/\n  ۲. **گوهران گستر نادین** — https://goharangostar.com/fa/\n  ۳. **ویراکام** — https://virakam.com/\n  ۴. **شرکت ابزار درمان پرشیا** — https://abadis-med.com/\n• عضویت در مجامع و تشکل‌ها (Memberships):\n  - عضو رسمی پارک فناوری پردیس (شرکت دانش‌بنیان)\n  - عضو اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران\n  - عضو انجمن تولیدکنندگان تجهیزات پزشکی، دندانپزشکی و آزمایشگاهی\n  - عضو انجمن شرکت‌های مهندسی پزشکی ایران (آمدال)\n  - عضو اتاق بازرگانی، صنایع، معادن و کشاورزی تهران",
        "en": "Abadis Medical Business Partners, Background & Official Memberships (/about/):\n• History: Started in 2006 (1385 SH) with Abzar Darman Persia (pioneer importer of disposable suction liner bags from Sweden) and founded Knowledge-Based Abadis Medical Reservoirs Co. in 2017 (1396 SH) at Pardis Technology Park, launching Iran’s first hydrophobic shutoff filter and high-capacity disposable suction liner production lines.\n• Business Partners: 1) Gulf Innovation Gate (https://gulfinnovationgate.com/), 2) Goharan Gostar Nadin (https://goharangostar.com/), 3) Virakam (https://virakam.com/), 4) Abzar Darman Persia (https://www.abadis-med.com/en/).\n• Official Memberships: Pardis Technology Park (Knowledge-Based Company), Iranian Medical Equipment Manufacturers & Exporters Union, Association of Medical, Dental & Laboratory Equipment Manufacturers, Iranian Biomedical Engineering Companies Association (AMDAL), and Tehran Chamber of Commerce.",
        "ar": "الشركاء التجاريون والعضويات الرسمية لشركة خزانات آباديس الطبية:\n• الشركاء التجاريون: Gulf Innovation Gate (https://gulfinnovationgate.com/)، گوهران گستر نادین (https://goharangostar.com/)، ويراكام (https://virakam.com/)، وشركة ابزار درمان پرشيا (https://abadis-med.com/).\n• العضويات: واحة برديس للتكنولوجيا (شركة معرفية)، اتحاد مصنعي ومصدري المعدات الطبية، جمعية مصنعي المعدات الطبية، جمعية شركات الهندسة الطبية الإيرانية (آمدال)، وغرفة تجارة طهران."
      },
      "keywords": "شرکای تجاری شریک تجاری همکاران تجاری عضویت انجمن اتحادیه تشکل اتاق بازرگانی پارک فناوری پردیس ابزار درمان پرشیا مهندسین مشاور فیلتر فناوران ویراکام آمدال سوئد تاریخچه پیشینه gulf innovation gate viracom partners memberships history"
    },
    {
      "id": "boss-abadis-timeline-1396-1405",
      "section": "company",
      "url": {
        "fa": "/about/",
        "en": "/en/about-us/",
        "ar": "/arabic/%d9%85%d9%86-%d9%86%d8%ad%d9%86/"
      },
      "text": {
        "fa": "داستان و تاریخچه کامل سال‌به‌سال شرکت دانش‌بنیان مخازن طبی آبادیس (۱۳۸۵ تا ۱۴۰۵ — مطابق بریف رسمی مدیریت):\n• ۱۳۸۵ (2006): آغاز فعالیت گروه با تأسیس «شرکت ابزار درمان پرشیا» به‌عنوان یکی از نخستین واردکنندگان کیسه‌های ساکشن یکبارمصرف از کشور سوئد.\n• ۱۳۹۶ (2017): ثبت و آغاز فعالیت «شرکت مخازن طبی آبادیس» با هدف ارائه راهکارهای ایمن‌تر و کارآمدتر برای مدیریت سیالات و پسماندهای عفونی بیمارستانی؛ تجهیز کارخانه، خرید دستگاه‌ها و ساخت‌وساز خطوط تولید در سال‌های ۱۳۹۶ و ۱۳۹۷.\n• شهریور ۱۳۹۷: ثبت نخستین فروش رسمی شرکت مخازن طبی آبادیس.\n• ۱۳۹۷ تا ۱۳۹۹: ایجاد زیرساخت‌های مدیریتی و استقرار نرم‌افزارهای یکپارچه مدیریت اطلاعات (MIS).\n• ۱۳۹۷ تا ۱۴۰۰: رشد سریع بازار و افزایش ظرفیت تولید هم‌زمان با تامین مستمر نیاز مراکز درمانی کشور در دوران پاندمی کرونا.\n• ۱۳۹۹: استقرار سیستم هوش تجاری (BI - Business Intelligence) و آغاز مدیریت مبتنی بر تحلیل داده در آبادیس.\n• ۱۴۰۰: دریافت تأییدیه رسمی «شرکت دانش‌بنیان»، آغاز صادرات محصولات آبادیس به کشور عراق، و شروع فرایند ری‌برندینگ و حضور گسترده در نمایشگاه‌های تخصصی (۱۴۰۰ و ۱۴۰۱).\n• ۱۴۰۱: بازطراحی ساختار مدیریتی کارخانه، تولید محصول «رسیور ۶۰۰ میلی‌لیتر»، تولید «فیلتر آنتی‌باکتریال»، و آغاز تولید «فیلتر متخلخل» توسط آبادیس به‌عنوان نخستین تولیدکننده فیلتر متخلخل در ایران.\n• ۱۴۰۲: تولید «فیلتر قطع‌کننده جریان (هیدروفوبیک)»، آغاز صادرات محصولات آبادیس به کشور عمان، و تصویب «سند توسعه پایدار آبادیس» در مجمع سهام‌داران.\n• ۱۴۰۳ تا ۱۴۰۸: آغاز برنامه ۵ ساله مسئولیت اجتماعی «نجات زاگرس» برای کاشت ۴٬۰۰۰ اصله درخت بلوط در جنگل‌های زاگرس (کاشت ۲٬۰۰۰ نهال بلوط در فازهای نخست به نام بیمارستان‌های خانواده سبز).\n• ۱۴۰۳ و ۱۴۰۴: خرید تجهیزات جدید، توسعه زیرساخت‌های کارخانه در شهرک صنعتی شمس‌آباد و افزایش ظرفیت خطوط تولید (بالاترین ظرفیت تولید کیسه ساکشن یکبارمصرف در خاورمیانه).\n• ۱۴۰۴: راه‌اندازی خط تولید «ساکشن تیوب (لوله رابط ساکشن)» در سایزهای CH25، CH30 و CH35 با PVC مدیکال گرید.\n• ۱۴۰۵: تولید و عرضه «فیکسر لوله تراشه (نگهدارنده لوله تراشه)» و توسعه محصولات مراقبت از راه هوایی (مسواک ساکشن).",
        "en": "Complete Year-by-Year History & Timeline of Knowledge-Based Abadis Medical Reservoirs Co. (2006 / 1385 SH to 2026 / 1405 SH):\n• 2006 (1385): Group started with Abzar Darman Persia (pioneer importer of disposable suction liner bags from Sweden).\n• 2017 (1396): Registration of Abadis Medical Reservoirs Co.; factory construction and machinery installation in 1396–1397.\n• Sep 2018 (Shahrivar 1397): First official product sale recorded.\n• 1397–1399: Deployment of MIS management software infrastructure; rapid market growth during COVID-19 (1397–1400).\n• 1399 (2020): Deployment of Business Intelligence (BI) data-driven management system.\n• 1400 (2021): Knowledge-Based (Danesh-Bonyan) certification granted; first exports to Iraq launched; rebranding initiated.\n• 1401 (2022): Factory management restructuring; launch of 600 ml Receiver, Antibacterial Filter, and Iran’s first domestic Porous Filter production line.\n• 1402 (2023): Production of Hydrophobic Shutoff Filter; exports to Oman started; Sustainability Charter approved by shareholders.\n• 1403–1408 (2024–2029): Launch of the 4,000-oak Save Zagros reforestation program (2,000 oak saplings planted so far in honor of partner hospitals).\n• 1403–1404: Factory infrastructure & capacity expansion.\n• 1404 (2025): Production of medical-grade PVC Suction Tubes (CH25, CH30, CH35).\n• 1405 (2026): Production of Endotracheal Tube Holder (Fixer) and Airway Care expansion.",
        "ar": "التاريخ والخط الزمني الكامل لشركة خزانات آباديس الطبية المعرفية (١٣٨٥ إلى ١٤٠٥ هـ.ش / ٢٠٠٦ إلى ٢٠٢٦ م):\n• ١٣٨٥: تأسيس شركة أبزار درمان برشيا لاستيراد أكياس الشفط من السويد.\n• ١٣٩٦: تأسيس شركة خزانات آباديس الطبية وتجهيز المصنع، وتسجيل أول مبيعات في شهريور ١٣٩٧.\n• ١٣٩٧–١٣٩٩: استقرار أنظمة MIS ثم نظام ذكاء الأعمال BI في ١٣٩٩.\n• ١٤٠٠: نيل شهادة الشركة المعرفية وبدء التصدير إلى العراق.\n• ١٤٠١: إنتاج الرسيفر والفلتر المضاد للبكتيريا وأول فلتر مسامي في إيران.\n• ١٤٠٢: إنتاج فلتر قطع التدفق، وبدء التصدير إلى سلطنة عمان، وإقرار وثيقة التنمية المستدامة.\n• ١٤٠٣–١٤٠٨: إطلاق مبادرة إنقاذ زاغروس لزراعة ٤٠٠٠ شجرة بلوط.\n• ١٤٠٤: إنتاج أنابيب الشفط الطبية، و١٤٠٥: إنتاج مثبت أنبوب القصبة الهوائية."
      },
      "keywords": "تاریخچه داستان آبادیس خط زمانی تایم لاین سال تاسیس ۱۳۹۶ ۱۳۹۷ ۱۳۹۸ ۱۳۹۹ ۱۴۰۰ ۱۴۰۱ ۱۴۰۲ ۱۴۰۳ ۱۴۰۴ ۱۴۰۵ صادرات عراق عمان سیستم bi mis اولین فروش فیلتر متخلخل ۴۰۰۰ درخت بلوط زاگرس history timeline exports iraq oman"
    },
    {
      "id": "boss-strategic-vision-1410-and-growth-engines",
      "section": "company",
      "url": {
        "fa": "/solutions/"
      },
      "text": {
        "fa": "چشم‌انداز راهبردی ۱۴۱۰، برنامه ۵ ساله سوم و ۳ موتور رشد آبادیس (مطابق اسناد استراتژیک مدیرعامل — علیرضا حسنعلی):\n• تغییر استراتژیک («از یک محصول موفق به مجموعه‌ای از راهکارهای تخصصی»):\n  تا سال ۱۴۱۰، آبادیس از یک تولیدکننده شناخته‌شده کیسه ساکشن به شرکتی تبدیل می‌شود که با اتکا به دانش مهندسی، توسعه محصولات تخصصی و حضور در بازارهای بین‌المللی، «راهکارهای تخصصی برای مراقبت ایمن‌تر و کارآمدتر» (افزایش ایمنی، کاهش آلودگی و بهبود کارایی فرایندهای مراقبت بیمارستانی) عرضه می‌کند.\n• ۳ افق و مرحله توسعه راهکارها:\n  ۱. مرحله ابتدایی (تخصص امروز — ستون اصلی): مدیریت مایعات و ترشحات بیمارستانی و تکمیل سیستم ساکشن (کیسه ساکشن، تیوب، فیلتر، مخزن، رگولاتور، پایه و ترولی) بر ۴ اصل ایمنی، کارایی، بهره‌وری اقتصادی و توسعه پایدار.\n  ۲. برنامه فعلی (مسیر توسعه کنونی): ایمنی و مراقبت از راه هوایی (مسواک ساکشن، فیکسر لوله تراشه و محصولات مرتبط) بر ۳ محور ایمنی بیمار، سهولت مراقبت و نوآوری تخصصی.\n  ۳. برنامه آینده (افق نوآوری): کنترل آلودگی و مدیریت پسماند مبتنی بر فناوری مواد پیشرفته، پلی‌وینیل الکل (PVA) و فیلم‌های محلول در آب بر ۳ اصل نوآوری در مواد، مدیریت پسماند و پایداری.\n• ۳ موتور رشد آبادیس در برنامه ۵ ساله سوم:\n  ۱. موتور اول — تعمیق برتری در ساکشن (تمرکز: ۷۰٪): حفظ و توسعه بازار داخلی، توسعه صادرات پایدار (ورود به بازارهای جدید با معیار سفارش تکراری و سودآوری)، تکمیل سیستم ساکشن و افزایش فروش محصولات مکمل به مشتریان فعلی.\n  ۲. موتور دوم — توسعه محصولات مجاور (تمرکز: ۲۰٪): تجاری‌سازی مرحله‌ای مسواک ساکشن، فیکسر لوله تراشه، محصولات PVA و محصولات دارای هم‌افزایی با کانال توزیع و فناوری فعلی.\n  ۳. موتور سوم — تحقیق و توسعه نسل بعد (تمرکز: ۱۰٪): پژوهش روی فناوری‌ها و فرایندهایی که در سال‌های آینده راهکارهای جدید بیمارستانی خلق می‌کنند (مانند شبیه‌سازی‌های دینامیک سیالات محاسباتی CFD و فناوری مواد).\n• ۳ نتیجه قابل اندازه‌گیری تا پایان پنج سال سوم:\n  ۱) یک کسب‌وکار صادراتی سودآور و پایدار حول سیستم ساکشن؛ ۲) حداقل دو خانواده محصول جدید با فروش تکرارشونده و سهم معنادار از سود ناخالص؛ ۳) مطالعات مستند از تأثیر راهکارهای آبادیس بر ایمنی و کارایی مراکز درمانی.",
        "en": "Abadis 1410 (2031) Strategic Vision, 3rd Five-Year Plan & 3 Growth Engines (CEO Strategic Plan):\n• Vision 1410: Transitioning from a single-product leader (disposable suction liners) to a comprehensive provider of \"Specialized Solutions for Safer and More Efficient Care\".\n• 3 Strategic Horizons:\n  1. Core Expertise (Today): Hospital Fluid & Secretion Management (Liners, Canisters, Tubes, Filters, Regulators, Trolleys).\n  2. Current Development Path: Airway Safety & Care (Disposable Suction Toothbrush, Endotracheal Tube Holder/Fixer).\n  3. Future Horizon: Contamination Control & Waste Management via advanced material technology & water-soluble PVA films.\n• 3 Growth Engines:\n  1. Engine 1 (70% Focus): Deepening superiority in Suction Systems (domestic market leadership, profitable repeat-order exports, complete system cross-selling).\n  2. Engine 2 (20% Focus): Adjacent Product Expansion (Suction Toothbrush, ET Tube Fixer, synergistic consumables).\n  3. Engine 3 (10% Focus): Next-Generation R&D (PVA water-soluble films, CFD fluid simulation, future hospital solutions).",
        "ar": "الرؤية الاستراتيجية لعام ١٤١٠ هـ.ش ومحركات النمو الثلاثة لشركة آباديس:\n• التحول من منتج ناجح واحد إلى منظومة متكاملة من الحلول التخصصية لرعاية أكثر أمانًا وكفاءة عبر ٣ مراحل: إدارة السوائل والإفرازات (التخصص الأساسي اليوم)، سلامة ورعاية مجرى الهواء (مسار التطوير الحالي)، وتقنيات المواد وPVA لإدارة النفايات (أفق المستقبل).\n• محركات النمو الثلاثة: ١) تعميق الريادة في أنظمة الشفط والتصدير (٧٠٪)، ٢) تطوير المنتجات المجاورة (٢٠٪)، ٣) البحث والتطوير للجيل القادم (١٠٪)."
      },
      "keywords": "چشم انداز ۱۴۱۰ برنامه پنج ساله سوم سه سال سوم ده ساله دوم موتور رشد ۷۰ درصد ۲۰ درصد ۱۰ درصد تغییر استراتژیک راهکارهای تخصصی برای مراقبت ایمن تر و کارآمدتر مرحله ابتدایی برنامه فعلی برنامه آینده pva پلی وینیل الکل شبیه سازی cfd صادرات پایدار"
    },
    {
      "id": "boss-brand-book-identity-crm-game",
      "section": "company",
      "url": {
        "fa": "/about/",
        "en": "/en/about-us/"
      },
      "text": {
        "fa": "کتابچه هویت بصری (Brand Book)، پالت رنگی، تایپوگرافی، فازهای آکادمی، اتصال به CRM پیام‌گستر و بازی ۱۰ سالگی آبادیس:\n• هویت بصری و مفاهیم لوگوی آبادیس (مخازن طبی آبادیس):\n  ۱. رنگ سازمانی برگرفته از طبیعت و محیط زیست است.\n  ۲. تمامی حروف ABADIS در ساختار هندسی لوگو به کار رفته است.\n  ۳. نماد فلش در لوگو نشانه بازیافت و چرخه سبز است.\n  ۴. فرم دایره‌ای لوگو نماد درب کیسه ساکشن آبادیس است.\n  ۵. لوگوی عمودی برای فضاهای عمودی و مکاتبات اداری و لوگوی افقی برای فضاهای افقی، تبلیغات محیطی و منوی وب‌سایت استفاده می‌شود.\n  ۶. ساین و شعار رسمی: نماد گیاه در مدار الکترونیکی با شعار «ما به اندازه یک سرانگشت اثر می‌گذاریم؛ به شما / به طبیعت / به جهان» (We affect as much as a fingertip To You / To Nature / To World).\n• کدهای رنگی رسمی برند آبادیس (Brand Palette):\n  - سبز-آبی تیره اصلی (Teal): `#0e7475`\n  - سبز-آبی میانه: `#7ab3b7`\n  - سبز نعنایی ملایم: `#9eceb4`\n  - سبز-لیمویی (Lime): `#c1ce2f`\n  - لیمویی روشن: `#dde396`\n• فونت و تایپوگرافی سازمانی: فونت تیترها «کلمه» (Kalameh سایز ۱۸) و فونت متن «ایران‌سنس» (IRANSans سایز ۱۱).\n• آکادمی آبادیس و بخش «تجارب ما» (۳ فاز):\n  - فاز ۱: چشم‌انداز صنعتی و منابع انسانی + اشتراک تجارب مدیریتی آبادیس در ۵ حوزه (مدیریت عمومی، مدیریت مالی، مدیریت تولید، مدیریت فروش، حقوقی و قوانین).\n  - فاز ۲: آزمون‌های تخصصی آنلاین، تست شخصیت‌شناسی MBTI و مصاحبه هوشمند با هوش مصنوعی (AI Interview).\n  - فاز ۳: تگ‌های هوشمند شغلی (AI Job Tags) و گروه‌های شغلی.\n• فاز ۲ وب‌سایت — پرتال مشتریان و اتصال به CRM پیام‌گستر (PayamGostar API):\n  ساخت حساب کاربری مشتریان، مشاهده سوابق خرید، ثبت سفارش مستقیم، پیگیری وضعیت سفارش، دریافت فاکتور و اسناد، تخفیف‌های اختصاصی سفارش آنلاین و داشبورد خرید و مصرف بیمارستان.\n• کمپین و بازی ۱۰ سالگی آبادیس (10th Anniversary Game):\n  طراحی بازی تعاملی ۱۰ مرحله‌ای (نماد ۱۰ سال فعالیت آبادیس از ۱۳۹۶ تا ۱۴۰۵) با ورود از طریق شماره موبایل، سیستم رکوردشکنی ماهانه و تبدیل امتیازات برتر به جوایز و قرعه‌کشی.",
        "en": "Abadis Brand Book Identity, Color Palette, Typography, Academy Phases, PayamGostar CRM Integration & 10th Anniversary Campaign:\n• Logo Concepts: Inspired by nature; incorporates all letters of ABADIS; arrow symbolizes recycling; circular form represents the suction liner lid; emblem shows a plant sprouting inside a tech circuit with the slogan \"We affect as much as a fingertip To You / To Nature / To World\".\n• Official Brand Colors: `#0e7475`, `#7ab3b7`, `#9eceb4`, `#c1ce2f`, `#dde396`.\n• Official Fonts: Headlines in Kalameh (18pt), Body in IRANSans (11pt).\n• Abadis Academy (3 Phases) & \"Our Experiences\" (General, Financial, Production, Sales, and Legal management) + Phase 2 Online Exams, MBTI & AI Interview + Phase 3 AI Job Tags.\n• Website Phase 2 (PayamGostar CRM API): Customer portal with order history, direct ordering, invoice downloads, consumption dashboard, and online order discounts.\n• 10th Anniversary Game: 10-level interactive game celebrating 10 years of Abadis with mobile login and monthly prize leaderboards.",
        "ar": "دليل الهوية البصرية لعلامة آباديس، الألوان الرسمية (#0e7475، #7ab3b7، #9eceb4، #c1ce2f، #dde396)، الخطوط (Kalameh وIRANSans)، مراحل أكاديمية آباديس الثلاث، الربط مع نظام CRM بيام كستر، ولعبة الذكرى السنوية العاشرة."
      },
      "keywords": "برند بوک هویت بصری کد رنگی رنگ سازمانی فونت سازمانی کلمه ایران سنس مفهوم لوگو پیام گستر crm حساب کاربری بازی ده سالگی کمپین ده سالگی تجارب ما mbti آزمون آکادمی brand book colors fonts logo meaning payamgostar game"
    },
    {
      "id": "company-profile",
      "section": "company",
      "url": {
        "fa": "/about/",
        "en": "/en/about-us/",
        "ar": "/arabic/من-نحن/"
      },
      "text": {
        "fa": "شرکت دانش‌بنیان مخازن طبی آبادیس با نگاهی علمی، نوآورانه و دغدغه‌مند در صنعت تجهیزات پزشکی فعالیت می‌کند و به‌عنوان مجموعه‌ای پیشگام و پیشرو در تولید محصولات تخصصی کنترل عفونت، گام‌های مؤثری در ارتقای بهداشت، ایمنی و بهره‌وری مراکز درمانی برداشته است.",
        "en": "Abadis Medical is an Iranian knowledge-based company driven by scientific thinking, innovation, and a strong sense of responsibility. As a pioneering and leading manufacturer of specialized infection control products, Abadis has made significant contributions to improving hygiene, safety, and operational efficiency in healthcare facilities.",
        "ar": "شركة آباديس الطبية (Abadis Medical) هي شركة إيرانية قائمة على المعرفة، تتبنى نهجاً علمياً ومبتكراً ومسؤولاً في صناعة الأجهزة والمستلزمات الطبية. وبصفتها شركة رائدة وسبّاقة في تصنيع المنتجات المتخصصة في مكافحة العدوى، فقد أسهمت في الارتقاء بمستويات النظافة والسلامة والكفاءة التشغيلية في المنشآت الصحية."
      },
      "keywords": "about mission vision 2017 1396 founding تاسیس درباره آبادیس"
    },
    {
      "id": "company-slogan",
      "section": "company",
      "url": {
        "fa": "/about/",
        "en": "/en/about-us/",
        "ar": "/arabic/من-نحن/"
      },
      "text": {
        "fa": "ما به اندازه یک سرانگشت اثر می‌گذاریم، به شما، به طبیعت، به جهان",
        "en": "We make a difference as small as a fingertip — for you, for nature, for the world.",
        "ar": "نُحدِث أثرًا بقدر رأس إصبع — لك، وللطبيعة، وللعالم."
      },
      "keywords": "slogan سرانگشت fingertip mission اثر"
    },
    {
      "id": "contact",
      "section": "company",
      "url": {
        "fa": "/contact/",
        "en": "/en/contact-us/",
        "ar": "/arabic/اتصل-بنا/"
      },
      "text": {
        "fa": "مرکز تماس ۰۲۱۹۲۰۰۱۰۱۷، فروش داخلی ۱۱، واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹، info@abadis-med.com. دفتر: قیطریه، اندرزگو، پلاک ۱۰۴، واحد ۲. کارخانه: شمس‌آباد، گلستان، گلشن ۱۹، پلاک ۱۷.",
        "en": "Call centre 02192001017, sales extension 11, WhatsApp +989100145809, info@abadis-med.com. Office: Qeytarieh, Andarzgoo, No. 104, Unit 2. Factory: Shamsabad, Golestan, Golshan 19, No. 17.",
        "ar": "مركز الاتصال 02192001017، المبيعات التحويلة 11، واتساب +989100145809، info@abadis-med.com. المكتب: قيطريه، أندرزغو، رقم 104، وحدة 2. المصنع: شمس آباد، گلستان، گلشن 19، رقم 17."
      },
      "keywords": "phone email address تماس دفتر کارخانه whatsapp"
    },
    {
      "id": "founding",
      "section": "company",
      "url": {
        "fa": "/about/",
        "en": "/en/about-us/",
        "ar": "/arabic/من-نحن/"
      },
      "text": {
        "fa": "شرکت مخازن طبی آبادیس در سال 2017 میلادی برابر 1396 تأسیس شد. Live About page (about_copy.json, modified 2026-10-20) and the homepage: the company was established in 2017. Factory lead: factory started in 1397. 1387 / 2008 is not the founding year on the current abadis-med.com About page. This knowledge base does not treat it as a fact.",
        "en": "Abadis Medical was established in 2017 (1396). Live About page (about_copy.json, modified 2026-10-20) and the homepage: the company was established in 2017. Factory lead: factory started in 1397. 1387 / 2008 is not the founding year on the current abadis-med.com About page. This knowledge base does not treat it as a fact.",
        "ar": "تأسست خزانات آباديس الطبية عام 2017 الموافق 1396. 1387 / 2008 is not the founding year on the current abadis-med.com About page. This knowledge base does not treat it as a fact."
      },
      "keywords": "founded established 2017 1396 تأسیس تاسیس founding"
    },
    {
      "id": "company-impact-stats",
      "section": "company",
      "url": {
        "fa": "/about/",
        "en": "/en/about-us/",
        "ar": "/arabic/من-نحن/"
      },
      "text": {
        "fa": "آمار و دستاوردهای آبادیس در یک نگاه (سال ۱۴۰۵):\n• ۱٬۲۸۴ مرکز درمانی فعال (شمارنده صفحه نخست data-impact-stat برابر ۱۲۸۴، نه ۶۱۲)\n• ۱۱٬۱۱۲ کاربر کادر درمان\n• ۹۸.۹۹٪ رضایت مشتریان\n• ۰.۰۰۱۸٪ نرخ خرابی محصول\n• صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر آب (صفحه توسعه پایدار؛ ارقام ۱۱٫۲۵ میلیون و ۲۸ میلیون معیار فعلی نیستند)\n• ظرفیت تولید سالانه ۵ میلیون کیسه ساکشن (کارخانه از سال ۱۳۹۷)\n• پوشش حدود ۹۰٪ سهم بازار داخلی کیسه ساکشن و ۱٬۲۸۴ مرکز روی نقشه خانواده سبز در ۳۱ استان.",
        "en": "Abadis Impact & Key Metrics (1405 / 2026):\n• 1,284 active healthcare centres (homepage data-impact-stat=\"1284\", not 612)\n• 11,112 active clinical users\n• 98.99% customer satisfaction rate\n• 0.0018% product failure rate\n• Annual water savings of more than 12 million litres (SDGs page; 11.25 million and 28 million are not the current figure)\n• 5,000,000 annual disposable liner production capacity (factory operating since 1397 / 2018)\n• About 90% domestic market share, with 1,284 centres on the green-family map across 31 provinces.",
        "ar": "إحصائيات وإنجازات آباديس (۱۴۰۵):\n• ١٬٢٨٤ مركزًا علاجيًا (عداد الصفحة الرئيسية data-impact-stat = 1284 وليس 612)\n• ١١٬١١٢ مستخدمًا من الكوادر الطبية\n• ٩٨٫٩٩٪ نسبة رضا العملاء\n• ٠٫٠٠١٨٪ معدل عطل المنتج\n• توفير سنوي يزيد على ١٢ مليون لتر من الماء (صفحة أهداف التنمية؛ ١١٫٢٥ مليون و٢٨ مليون ليستا الرقم الحالي)\n• طاقة إنتاجية سنوية تبلغ ٥ ملايين كيس شفط، و١٬٢٨٤ مركزًا على خريطة العائلة الخضراء في ٣١ محافظة."
      },
      "keywords": "stats impact metrics مراکز درمانی بیمارستان رضایت آمار تعداد کاربر ظرفیت تولید سهم بازار خرابی 1284 11112 98.99 0.0018 12 million آب satisfaction centers centres hospitals users capacity failure rate إحصائيات رضا مراكز مستشفيات"
    },
    {
      "id": "solutions-philosophy",
      "section": "solutions",
      "url": {
        "fa": "/solutions/#phil",
        "en": "/en/solutions/#phil",
        "ar": "/arabic/الحلول/#phil"
      },
      "text": {
        "fa": "فلسفه راهکارهای بالینی آبادیس:\nآبادیس نمایش محصولات را از دو مسیر مکمل ارائه می‌دهد: ۱) «بر اساس محصول» و ۲) «بر اساس راهکار بالینی».\nسه راهکار زنده سایت: ۱) مدیریت مایعات و ترشحات بیمارستانی، ۲) ایمنی و مراقبت از راه هوایی، ۳) کنترل آلودگی و مدیریت پسماند. اتاق عمل و ICU کاربرد کیسه ساکشن داخل راهکار مایعات هستند، نه راهکار جدا.",
        "en": "Abadis Clinical Solutions Philosophy:\nThe live catalogue is organised by product and by clinical solution.\nThree live solutions: (1) Hospital fluid and secretion management, (2) Airway safety and care, (3) Contamination control and waste management. Operating-room and ICU use are applications of the fluid solution, not separate solutions.",
        "ar": "فلسفة الحلول السريرية في آباديس:\nثلاثة حلول حية: ١) إدارة السوائل والإفرازات، ٢) سلامة الطريق الهوائي والعناية به، ٣) السيطرة على التلوث وإدارة النفايات. غرفة العمليات والعناية المركزة تطبيقان لحل السوائل، وليسا حلين منفصلين."
      },
      "keywords": "فلسفه راهکار راهکارها ستون معماری بالینی دوگانه philosophy solutions pillars dual path clinical approach فلسفة الحلول الأركان"
    },
    {
      "id": "closed-vs-glass-suction",
      "section": "solutions",
      "url": {
        "fa": "/solutions/hospital-suction-systems/",
        "en": "/en/solutions/hospital-suction-systems/",
        "ar": "/arabic/الحلول/hospital-suction-systems/"
      },
      "text": {
        "fa": "چرا سیستم ساکشن مدار بسته یکبارمصرف آبادیس بهتر از شیشه‌های سنتی و مخازن چندبارمصرف است؟\n۱. کنترل عفونت و ایمنی کادر درمان: حذف کامل تماس پرستار با ترشحات عفونی، خون و آئروسل‌ها هنگام تخلیه و شست‌وشوی دستی شیشه‌های ساکشن.\n۲. فیلتر قطع‌کننده جریان (هیدروفوبیک) و آنتی‌باکتریال: جلوگیری از سرریز مایعات و ورود آلودگی به دستگاه ساکشن مرکزی یا پرتابل.\n۳. پودر جاذب (ژله‌ای‌کننده): تبدیل مایعات عفونی به ژل برای امحای ایمن و کاهش تا ۳ برابری هزینه امحای پسماند بیمارستانی.\n۴. صرفه‌جویی اقتصادی و زمانی: حذف مصرف هزاران لیتر آب، مواد ضدعفونی‌کننده و ساعت‌ها زمان شست‌وشو و اتوکلاو شیشه‌های سنتی، به همراه سبکی و نشکن بودن مخازن پلی‌کربنات.",
        "en": "Why Closed-System Disposable Suction Liners Beat Traditional Glass / Reusable Bottles:\n1. Infection Control & Staff Safety: Eliminates nurse exposure to splashes, aerosols, and infectious fluids during manual emptying and washing of glass bottles.\n2. Shutoff (Hydrophobic) & Antibacterial Filters: Prevents fluid overflow and protects central vacuum lines and portable suction units from contamination.\n3. Absorbent Solidifying Powder: Turns infectious liquids into gel, preventing spills and cutting hospital waste disposal costs up to 3x.\n4. Water, Cost & Time Savings: Eliminates thousands of litres of washing water, chemical disinfectants, autoclave cycles, and staff hours, while unbreakable polycarbonate canisters replace heavy breakable glass.",
        "ar": "لماذا يتفوق نظام الشفط المغلق ذو الاستعمال الواحد من آباديس على القوارير الزجاجية التقليدية؟\n١. مكافحة العدوى وسلامة الطاقم: منع تعرض التمريض للسوائل المعدية والرذاذ أثناء التفريغ والغسل اليدوي.\n٢. فلتر قطع التدفق والمضاد للبكتيريا: يمنع طفح السوائل ويحمي جهاز الشفط والمنظومة المركزية.\n٣. المسحوق الماص (المُصلِّب): يحول السائل إلى هلام ويخفض كلفة التخلص من النفايات حتى ٣ أضعاف.\n٤. توفير الماء والوقت والتكلفة: إلغاء غسل وتعقيم القوارير الزجاجية الثقيلة والقابلة للكسر."
      },
      "keywords": "مدار بسته شیشه شیشه‌ای شیشه ای سنتی چندبارمصرف مقایسه مزیت برتری چرا بهتر closed system glass bottle reusable traditional vs advantages comparison مقارنه زجاجي تقليدي مغلق لماذا أفضل"
    },
    {
      "id": "pricing-and-ordering",
      "section": "support",
      "url": {
        "fa": "/articles/18786/",
        "en": "/en/contact-us/",
        "ar": "/arabic/اتصل-بنا/"
      },
      "text": {
        "fa": "قیمت، حجم‌ها و نحوه خرید و استعلام پیش‌فاکتور کیسه ساکشن آبادیس:\n• حجم‌های کیسه ساکشن یکبارمصرف: ۱ لیتر (آمبولانس، دندانپزشکی، چشم، اطفال)، ۲ لیتر (ICU/CCU، آندوسکوپی، گوارش، اورژانس) و ۳ لیتر (اتاق عمل، جراحی، لیپوساکشن؛ قابلیت اتصال سری تا ۴ مخزن / ۱۲ لیتر).\n• بسته‌بندی کارتن: ۴۵ عدد در هر کارتن برای کیسه‌های ۱، ۲ و ۳ لیتری معمولی (۳۰ عدد برای کیسه با فیلتر مکانیکی).\n• استعلام قیمت روز و پیش‌فاکتور (مناقصه و خرید مستقیم مراکز درمانی و نمایندگان): به دلیل فروش سازمانی و بیمارستانی، قیمت روز از طریق واحد فروش و صدور پیش‌فاکتور رسمی اعلام می‌شود. با شماره ۰۲۱-۹۲۰۰۱۰۱۷ (داخلی ۱۱ فروش) یا واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹ تماس بگیرید و راهنمای خرید و قیمت را در /articles/18786/ ببینید.",
        "en": "Suction Liner Pricing, Volumes, Carton Counts & How to Order (Proforma Quote):\n• Volumes: 1 L (ambulance, dental, ophthalmic, pediatric), 2 L (ICU/CCU, endoscopy, GI, emergency), and 3 L (operating room, high-volume surgery; connectable in series up to 4 canisters / 12 L).\n• Carton packaging: 45 liners per carton for standard 1 L, 2 L, and 3 L liners (30 per carton with mechanical filter).\n• Pricing & Proforma Invoice: Institutional & hospital pricing is issued via official proforma invoice. Contact Abadis Sales at +98-21-92001017 (Ext. 11) or WhatsApp +989100145809, or read the procurement guide at /articles/18786/.",
        "ar": "أسعار وسعات أكياس الشفط وكيفية الشراء وطلب الفاتورة الأولية:\n• السعات المتوفرة: ١ لتر، ٢ لتر (للعناية المركزة والتنظير)، و٣ لتر (لغرف العمليات مع إمكانية الربط المتسلسل حتى ٤ خزانات / ١٢ لترًا).\n• التعبئة: ٤٥ كيسًا في الكرتون للمقاسات القياسية (٣٠ كيسًا للفلتر الميكانيكي).\n• الأسعار وطلب عرض السعر: تُصدر الأسعار الرسمية للمستشفيات والموزعين عبر فاتورة أولية من قسم المبيعات على الرقم 02192001017 (تحويلة 11) أو واتساب +989100145809."
      },
      "keywords": "قیمت خرید هزینه تعرفه لیست قیمت حجم حجم‌ها سایز پیش فاکتور پیش‌فاکتور فروش چنده price pricing cost quote proforma order volumes sizes how much سعر أسعار شراء تكلفة سعات"
    },
    {
      "id": "nin-intranet-engine",
      "section": "support",
      "url": {
        "fa": "/chatbot-demo/"
      },
      "text": {
        "fa": "پایداری چت‌بات در شبکه ملی اطلاعات (اینترنت ملی و قطع اینترنت بین‌الملل):\nبله؛ موتور اصلی مشاور فروش و آکادمی آبادیس ۱۰۰٪ بومی و در هسته خود وب‌سایت تعبیه شده است:\n۱. لایه ۱ (پیش‌فرض — موتور بومی داخل هسته سایت): جستجوی هوشمند BM25، فرهنگ مترادف‌های تخصصی فارسی/انگلیسی/عربی و پیکربند فروش و محاسبه‌گر کاملاً روی فایل‌های داخلی سایت (abadis-knowledge-base.json و نسخه پشتیبان kb-fallback.js) اجرا می‌شوند و هیچ وابستگی به اینترنت بین‌الملل، فونت خارجی یا CDN خارجی ندارند.\n۲. لایه ۲ (مدل هوش مصنوعی داخلی): امکان اتصال به سرور هوش مصنوعی داخل ایران (مثلاً روی سرورهای داخلی آبادیس یا لیارا).\n۳. لایه ۳ (API بین‌المللی با بازگشت خودکار): در صورت قطع یا فیلترینگ اینترنت بین‌الملل، در کسری از ثانیه بدون توقف به موتور بومی هسته سایت برمی‌گردد.",
        "en": "Iran Intranet (National Information Network) Resilience & Offline Core Engine:\nYes — the Abadis Sales & Academy Chatbot works 100% on Iran’s domestic intranet even if international internet is completely cut off or filtered:\n1. Tier 1 (Default On-Site Core Engine): Runs entirely inside the website’s own files (abadis-knowledge-base.json + embedded kb-fallback.js) using an in-core BM25 & synonym engine in FA/EN/AR with zero foreign CDN, font, or API dependencies.\n2. Tier 2 (Optional Domestic LLM): Connects to a self-hosted model inside Iran (e.g., on abadis-med.com or Liara) with automatic fallback.\n3. Tier 3 (Optional International API): Uses a 2.5s timeout and falls back immediately to the on-site core engine if international access is blocked.",
        "ar": "عمل المساعد الذكي على الشبكة الوطنية الإيرانية وعند انقطاع الإنترنت الدولي:\nنعم؛ يعمل مساعد مبيعات وأكاديمية آباديس بالكامل داخل نواة الموقع دون الحاجة إلى إنترنت دولي:\n١. الطبقة ١ (المحرك المحلي الافتراضي): يعمل بالكامل من ملفات الموقع المحلية (abadis-knowledge-base.json و kb-fallback.js) بلا أي اعتماد على خطوط أو خوادم خارجية.\n٢. الطبقة ٢ (نموذج داخلي داخل إيران) والطبقة ٣ (واجهة دولية مع رجوع فوري تلقائي إلى المحرك المحلي عند الحجب أو الانقطاع)."
      },
      "keywords": "اینترنت فیلترینگ شبکه ملی اطلاعات اینترنت ملی داخلی آفلاین چت بات چت‌بات intranet iran filtering offline national network domestic انقطاع الإنترنت حجب الشبكة الوطنية"
    },
    {
      "id": "certificates",
      "section": "certificates",
      "url": {
        "fa": "/about/#certs",
        "en": "/en/about-us/",
        "ar": "/arabic/من-نحن/"
      },
      "text": {
        "fa": "گواهینامه‌ها و مجوزهای آبادیس (ترتیب مصوب): ۱) IMED (اداره کل تجهیزات پزشکی)، ۲) گواهی‌های ثبت اختراع، ۳) پروانه بهره‌برداری و استانداردهای ISO 13485:2016 و GMP، ۴) جوایز، افتخارات و مقالات علمی. نوار پاورقی: CE · ISO 13485:2016 · IMED.",
        "en": "Abadis Certificates, Licences & Approvals (Approved Order): (1) IMED, (2) Patents, (3) Operating Licences and ISO 13485:2016 / GMP, (4) Awards and scientific publications. Footer strip: CE · ISO 13485:2016 · IMED.",
        "ar": "شهادات وتراخيص آباديس (الترتيب المعتمد): ١) IMED، ٢) براءات الاختراع، ٣) رخصة التشغيل و ISO 13485:2016 / GMP، ٤) الجوائز والمقالات العلمية. شريط التذييل: CE · ISO 13485:2016 · IMED."
      },
      "keywords": "iso 13485 imed ce gmp certificate certificates license licences گواهینامه گواهینامه‌ها مجوز مجوزها گواهی پتنت ثبت اختراع پروانه استاندارد ایزو شهادات تراخيص المعتمدة"
    },
    {
      "id": "cat-canisters-liners",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-bag/",
        "en": "/en/products/suction-bag/",
        "ar": "/arabic/كيس-الشفط/"
      },
      "text": {
        "fa": "مخازن و کیسه‌های ساکشن\nکیسه یکبارمصرف در ۱، ۲ و ۳ لیتر داخل مخزن پلی‌کربنات. ۲ لیتر تا ۸ لیتر تک‌ردیف و ۱۶ لیتر دو ردیف؛ ۳ لیتر تا ۱۲ لیتر سری. کارتن معمولاً ۴۵ عدد (فیلتر مکانیکی ۳۰). ابعاد کیسه از صفحه محصول: ۱ لیتر Ø۱۱×۱۵٫۵، ۲ لیتر Ø۱۱×۲۴٫۵، ۳ لیتر Ø۱۱×۳۹ سانتی‌متر.\n۱ لیتر: آمبولانس، عفونی، دندانپزشکی، چشم، کودکان. ۲ لیتر: ریه و آندوسکوپی، گوارش، CCU/ICU، عفونی، بخش مردان و زنان، NICU/PICU، اورژانس، ECT. ۳ لیتر: عفونی، اتاق عمل، قلب، بخش مردان و زنان، لیپوساکشن، جراحی، گوارش، ICU.",
        "en": "Suction canisters and liners\nDisposable liner in 1, 2 and 3 L inside a polycarbonate canister. 2 L up to 8 L single-row / 16 L double-row; 3 L up to 12 L in series. Carton usually 45 (mechanical filter 30). Bag size on the product page: 1 L Ø11×15.5, 2 L Ø11×24.5, 3 L Ø11×39 cm.\n1 L: ambulance, infectious, dentistry, ophthalmology, paediatrics. 2 L: lung and endoscopy, gastroenterology, CCU/ICU, infectious, men’s and women’s wards, NICU/PICU, emergency, ECT. 3 L: infectious, operating room, cardiology, men’s and women’s wards, liposuction, surgery, gastroenterology, ICU.",
        "ar": "خزانات وأكياس الشفط\nكيس استعمال واحد ١ و٢ و٣ لتر داخل خزان بولي كربونات. ٢ لتر حتى ٨ لتر صفًا واحدًا / ١٦ لتر صفين؛ ٣ لتر حتى ١٢ لترًا بالتسلسل. الكرتون عادة ٤٥ (الفلتر الميكانيكي ٣٠).\n١ لتر: إسعاف، عدوى، أسنان، عيون، أطفال. ٢ لتر: رئة وتنظير، جهاز هضمي، CCU/ICU، عدوى، جناحا الرجال والنساء، NICU/PICU، طوارئ، ECT. ٣ لتر: عدوى، عمليات، قلب، جناحا الرجال والنساء، شفط دهون، جراحة، جهاز هضمي، ICU."
      },
      "keywords": "canisters-liners 1 L 2 L 3 L"
    },
    {
      "id": "cat-suction-instruments",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-tube/",
        "en": "/en/suction-tube/",
        "ar": "/arabic/أنبوب-الشفط/"
      },
      "text": {
        "fa": "ابزار ساکشن (تیوب و فینگرتیپ)\nساکشن تیوب شفاف و شیاردار در CH25 و CH30 و CH35، با یا بدون فینگرتیپ. Yankauer به‌عنوان محصول آبادیس در کاتالوگ زنده نیست؛ در مقاله تاریخی ساکشن به مخترع آن اشاره شده است.\nاتصال مدار بیمار به کیسه و مخزن در اتاق عمل، مراقبت ویژه و سایر بخش‌هایی که ساکشن نیاز دارند.",
        "en": "Suction instruments (tube and fingertip)\nClear and ribbed suction tube in CH25, CH30 and CH35, with or without a fingertip. Yankauer is not an Abadis SKU in the live catalog; an article only names Yankauer as the historical inventor of an early suction device.\nConnects the patient circuit to the liner and canister in the operating room, intensive care and other departments that need suction.",
        "ar": "أدوات الشفط (الأنبوب وطرف الإصبع)\nأنبوب شفط شفاف ومضلّع بمقاسات CH25 وCH30 وCH35، مع طرف الإصبع أو من دونه. Yankauer ليس رمز منتج لآباديس في الكتالوج الحالي.\nيوصل دارة المريض بالكيس والخزان في العمليات والعناية المركزة وسائر الأقسام التي تحتاج إلى شفط."
      },
      "keywords": "suction-instruments CH25 CH30 CH35"
    },
    {
      "id": "cat-airway",
      "section": "catalog",
      "url": {
        "fa": "/products/other/",
        "en": "/en/products/other-products/",
        "ar": "/arabic/منتجات-اخری/"
      },
      "text": {
        "fa": "مراقبت تنفسی و راه هوایی\nمسواک ساکشن یکبارمصرف و نگهدارنده لوله تراشه روی صفحه سایر محصولات. سواب دهانی در متن راهکار آمده و صفحه محصول جدا ندارد.\nمراقبت دهان و بیماران دارای لوله تراشه، مطابق دستورالعمل هر محصول.",
        "en": "Respiratory and airway care\nDisposable suction toothbrush and endotracheal-tube holder are on the other-products page. An oral swab is named in the solution text and has no separate product page.\nOral care and patients with an endotracheal tube, following each product’s instructions.",
        "ar": "العناية التنفسية والطريق الهوائي\nفرشاة الشفط ذات الاستعمال الواحد وحامل أنبوب القصبة في صفحة المنتجات الأخرى. المسحة الفموية مذكورة في نص الحل ومن دون صفحة منتج مستقلة.\nعناية الفم والمرضى ذوو أنبوب القصبة، وفق تعليمات كل منتج."
      },
      "keywords": "airway "
    },
    {
      "id": "cat-urology",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-bag/",
        "en": "/en/products/suction-bag/",
        "ar": "/arabic/كيس-الشفط/"
      },
      "text": {
        "fa": "اورولوژی و درناژ\nخط محصول جداگانه‌ای با این نام در abadis-med.com نیست. کیسه ساکشن در بخش مردان استفاده می‌شود و محفظه نمونه‌گیری برای جمع‌آوری ذرات از مایع ساکشن است.\nبخش مردان؛ نمونه‌گیری از مایع ساکشن.",
        "en": "Urology and drainage\nabadis-med.com has no separate product line under this name. Suction liners are used on the men’s ward, and the collection cup gathers particles from suctioned fluid.\nMen’s ward; sampling suctioned fluid.",
        "ar": "المسالك البولية والتصريف\nلا خط منتجات مستقل بهذا الاسم في abadis-med.com. تُستخدم أكياس الشفط في جناح الرجال، وكوب العينة يجمع الجسيمات من سائل الشفط.\nجناح الرجال؛ أخذ عينة من سائل الشفط."
      },
      "keywords": "urology "
    },
    {
      "id": "cat-gastroenterology",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-bag/",
        "en": "/en/products/suction-bag/",
        "ar": "/arabic/كيس-الشفط/"
      },
      "text": {
        "fa": "گوارش\nگوارش کاربرد منتشرشده کیسه ۲ و ۳ لیتری است، نه خانواده محصول جدا.\nریه و آندوسکوپی و گوارش، طبق صفحه کیسه ساکشن.",
        "en": "Gastroenterology\nGastroenterology is a published use of the 2 L and 3 L liners, not a separate product family.\nLung, endoscopy and gastroenterology, as on the liner page.",
        "ar": "الجهاز الهضمي\nالجهاز الهضمي استخدام منشور لكيسي ٢ و٣ لتر، وليس عائلة منتجات مستقلة.\nالرئة والتنظير والجهاز الهضمي، كما في صفحة الكيس."
      },
      "keywords": "gastroenterology 2 L 3 L"
    },
    {
      "id": "cat-gynecology",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-bag/",
        "en": "/en/products/suction-bag/",
        "ar": "/arabic/كيس-الشفط/"
      },
      "text": {
        "fa": "زنان\nبخش زنان کاربرد منتشرشده کیسه ۲ و ۳ لیتری است. محصول زنان و زایمان جداگانه‌ای در کاتالوگ نیست.\nبخش زنان.",
        "en": "Gynecology\nThe women’s ward is a published use of the 2 L and 3 L liners. The catalog has no separate obstetrics and gynecology range.\nWomen’s ward.",
        "ar": "النساء\nجناح النساء استخدام منشور لكيسي ٢ و٣ لتر. لا مجموعة مستقلة لطب النساء في الكتالوج.\nجناح النساء."
      },
      "keywords": "gynecology 2 L 3 L"
    },
    {
      "id": "cat-anesthesia-icu",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-bag/",
        "en": "/en/products/suction-bag/",
        "ar": "/arabic/كيس-الشفط/"
      },
      "text": {
        "fa": "ملزومات بیهوشی و ICU\nکیسه ۲ لیتری برای CCU/ICU، رگولاتور بزرگسال VR-A1 و کودکان VR-B1، فیلتر آنتی‌باکتریال و قطع‌کننده جریان، نگهدارنده لوله تراشه.\nCCU/ICU، اتاق عمل، مدار وکیوم.",
        "en": "Anesthesia and ICU consumables\n2 L liner for CCU/ICU, adult regulator VR-A1 and paediatric VR-B1, antibacterial and flow-stopper filters, endotracheal-tube holder.\nCCU/ICU, operating room, vacuum circuit.",
        "ar": "مستهلكات التخدير وICU\nكيس ٢ لتر لـ CCU/ICU، منظّم الكبار VR-A1 والأطفال VR-B1، الفلتر المضاد للبكتيريا وقاطع التدفق، وحامل أنبوب القصبة.\nCCU/ICU وغرفة العمليات ودارة الفراغ."
      },
      "keywords": "anesthesia-icu 2 L"
    },
    {
      "id": "cat-general-consumables",
      "section": "catalog",
      "url": {
        "fa": "/products/connectors/",
        "en": "/en/products/connections/",
        "ar": "/arabic/الوصلات/"
      },
      "text": {
        "fa": "ملزومات عمومی\nرسیور یکبارمصرف ۶۰۰ میلی‌لیتر (پلی‌پروپیلن)، اتصال T، کانکتور، شلنگ سیلیکونی، شیر ON/OFF، گیره مخزن. Splash-Vac روی سایر محصولات است.\nجمع‌آوری اولیه، اتصالات مدار ساکشن، شمارش ابزار.",
        "en": "General consumables\n600 ml disposable kidney dish (polypropylene), T connector, connector, silicone hose, ON/OFF valve, canister clamp. Splash-Vac is on the other-products page.\nFirst collection, suction-circuit connectors, instrument counting.",
        "ar": "مستهلكات عامة\nوعاء كلوي ٦٠٠ مل (بولي بروبيلين)، وصلة T، وصلة، خرطوم سيليكون، صمام تشغيل/إيقاف، مشبك الخزان. Splash-Vac في صفحة المنتجات الأخرى.\nالجمع الأولي، وصلات دارة الشفط، عدّ الأدوات."
      },
      "keywords": "general-consumables 600 ml"
    },
    {
      "id": "sol-fluid",
      "section": "solutions",
      "url": {
        "fa": "/solutions/fluid-management/",
        "en": "/en/solutions/fluid-management/",
        "ar": "/arabic/الحلول/fluid-management/"
      },
      "text": {
        "fa": "۱. مدیریت مایعات و ترشحات بیمارستانی\nاز جمع‌آوری مایعات تا مدیریت یکپارچه سیستم ساکشن\nمدیریت مایعات و ترشحات بیمارستانی، یکی از فرایندهای حساس در حفظ بهداشت، ایمنی و کارایی مراکز درمانی است. تماس با مایعات آلوده، شست‌وشوی تجهیزات چندبارمصرف، مصرف منابع و مدیریت پسماند، از چالش‌های این حوزه به شمار می‌روند.\nآبادیس به‌عنوان نخستین و بزرگ‌ترین تولیدکننده کیسه ساکشن یکبارمصرف در ایران، با رویکردی پیشگام در توسعه این محصول، مسیر خود را برای ارائه راهکاری جامع در مدیریت مایعات بیمارستانی آغاز کرد.\nاین مسیر با تکمیل سیستم ساکشن، توسعه انواع فیلتر، مخازن، رگولاتورها، پایه و ترولی و سایر تجهیزات مرتبط ادامه یافت تا اجزای مختلف فرایند جمع‌آوری مایعات در قالب یک سیستم هماهنگ در اختیار مراکز درمانی قرار گیرند.",
        "en": "1. Hospital fluid and secretion management\nFrom fluid collection to an integrated suction system\nManaging hospital fluids and secretions is one of the sensitive processes in keeping a care centre hygienic, safe and efficient. Contact with contaminated fluids, washing reusable equipment, the use of resources and waste handling are among the challenges of this field.\nAbadis, the first and largest manufacturer of disposable suction liner bags in Iran, took a pioneering approach to this product and began its path toward a complete solution for hospital fluid management.\nThe path continued by completing the suction system and developing filters, canisters, regulators, stands, trolleys and other related equipment, so that the parts of fluid collection are available to care centres as one coordinated system.",
        "ar": "١. إدارة السوائل والإفرازات في المستشفى\nمن جمع السوائل إلى إدارة متكاملة لنظام الشفط\nإدارة السوائل والإفرازات في المستشفى من العمليات الحساسة في حفظ النظافة والسلامة وكفاءة المراكز العلاجية. التلامس مع السوائل الملوثة، وغسل التجهيزات المتعددة الاستعمال، واستهلاك الموارد، وإدارة النفايات، من تحديات هذا المجال.\nآباديس، بصفتها أول وأكبر منتج لكيس الشفط ذي الاستعمال الواحد في إيران، وبمنهج ريادي في تطوير هذا المنتج، بدأت مسارها لتقديم حل شامل لإدارة السوائل في المستشفى.\nاستمر هذا المسار باكتمال نظام الشفط وتطوير أنواع الفلاتر والخزانات والمنظمات والقواعد والترولي وسائر التجهيزات المرتبطة، حتى صارت أجزاء جمع السوائل في متناول المراكز العلاجية ضمن نظام واحد منسجم."
      },
      "keywords": "fluid solution راهکار"
    },
    {
      "id": "sol-airway",
      "section": "solutions",
      "url": {
        "fa": "/solutions/airway-care/",
        "en": "/en/solutions/airway-care/",
        "ar": "/arabic/الحلول/airway-care/"
      },
      "text": {
        "fa": "۲. ایمنی و مراقبت از راه هوایی\nتوسعه راهکارهای تخصصی برای مراقبت ایمن‌تر از بیماران\nمراقبت از راه هوایی و مدیریت ترشحات، از جنبه‌های مهم مراقبت بیماران در بخش‌های ویژه و سایر محیط‌های درمانی است. بهداشت دهان، تثبیت تجهیزات و کاهش خطرات مرتبط با فرایندهای مراقبت، نیازمند استفاده از محصولات تخصصی و روش‌های استاندارد است.\nآبادیس با بهره‌گیری از تجربیات خود در مدیریت ترشحات و توسعه تجهیزات پزشکی، مرحله جدیدی از فعالیت‌های تحقیق و توسعه را در حوزه ایمنی و مراقبت از راه هوایی آغاز کرده است.\nتوسعه محصولاتی همچون مسواک ساکشن، فیکسر لوله تراشه و تجهیزات مرتبط، بخشی از این مسیر است.",
        "en": "2. Airway safety and care\nDeveloping specialist solutions for safer patient care\nAirway care and secretion management are an important part of looking after patients in intensive units and other care settings. Oral hygiene, securing equipment and reducing the risks tied to care all need specialist products and standard methods.\nUsing its experience in secretion management and medical-device development, Abadis has opened a new stage of research and development in airway safety and care.\nDeveloping products such as the suction toothbrush, the endotracheal-tube fixer and related equipment is part of this path.",
        "ar": "٢. سلامة الطريق الهوائي والعناية به\nتطوير حلول تخصصية لرعاية أكثر أماناً للمرضى\nالعناية بالطريق الهوائي وإدارة الإفرازات من جوانب رعاية المرضى المهمة في الأقسام الخاصة وسائر البيئات العلاجية. صحة الفم، وتثبيت التجهيزات، وتقليل المخاطر المرتبطة بإجراءات الرعاية، تحتاج إلى منتجات تخصصية وطرق معيارية.\nاستفادت آباديس من خبرتها في إدارة الإفرازات وتطوير التجهيزات الطبية، وبدأت مرحلة جديدة من البحث والتطوير في سلامة الطريق الهوائي والعناية به.\nتطوير منتجات مثل فرشاة الشفط ومثبّت أنبوب القصبة والتجهيزات المرتبطة جزء من هذا المسار."
      },
      "keywords": "airway solution راهکار"
    },
    {
      "id": "sol-infection-waste",
      "section": "solutions",
      "url": {
        "fa": "/solutions/contamination-control/",
        "en": "/en/solutions/contamination-control/",
        "ar": "/arabic/الحلول/contamination-control/"
      },
      "text": {
        "fa": "۳. کنترل آلودگی و مدیریت پسماند\nفناوری مواد؛ افقی جدید در توسعه راهکارهای پایدار\nکنترل آلودگی و مدیریت پسماندهای بیمارستانی، از چالش‌های مهم نظام سلامت و حفاظت از محیط زیست است. افزایش مصرف تجهیزات یکبارمصرف و ضرورت مدیریت ایمن پسماندها، نیاز به توسعه فناوری‌ها و راهکارهای جدید را بیش از گذشته آشکار می‌کند.\nآبادیس در ادامه مسیر نوآوری خود، تحقیق و توسعه در حوزه فناوری مواد و راهکارهای نوین کنترل آلودگی و مدیریت پسماند را از زمینه‌های آینده فعالیت خود قرار داده است.\nمطالعه و توسعه محصولات مبتنی بر پلی‌وینیل الکل (PVA)، فیلم‌های محلول در آب و فناوری‌های مرتبط، بخشی از این رویکرد آینده‌نگر است.",
        "en": "3. Contamination control and waste management\nMaterials technology; a new horizon for sustainable solutions\nContamination control and hospital-waste management are important challenges for the health system and for protecting the environment. Higher use of disposable equipment, and the need to handle waste safely, make the case for new technologies and solutions clearer than before.\nContinuing its innovation path, Abadis has made research and development in materials technology, and in new contamination-control and waste-management solutions, part of its future work.\nStudying and developing products based on polyvinyl alcohol (PVA), water-soluble films and related technologies is part of this forward-looking approach.",
        "ar": "٣. السيطرة على التلوث وإدارة النفايات\nتقنية المواد؛ أفق جديد في تطوير الحلول المستدامة\nالسيطرة على التلوث وإدارة نفايات المستشفى من التحديات المهمة للنظام الصحي ولحماية البيئة. ارتفاع استهلاك التجهيزات ذات الاستعمال الواحد، وضرورة الإدارة الآمنة للنفايات، يُظهران الحاجة إلى تقنيات وحلول جديدة أكثر من قبل.\nفي امتداد مسار ابتكارها، جعلت آباديس البحث والتطوير في تقنية المواد وحلول السيطرة على التلوث وإدارة النفايات من مجالات عملها المستقبلية.\nدراسة وتطوير منتجات قائمة على كحول البولي فينيل (PVA)، والأفلام الذوّابة في الماء والتقنيات المرتبطة، جزء من هذا المنهج المتطلع إلى المستقبل."
      },
      "keywords": "infection-waste solution راهکار"
    },
    {
      "id": "calculator",
      "section": "calculator",
      "url": {
        "fa": "/dial-practical/",
        "en": "/en/calculator/",
        "ar": "/arabic/الحوسبة/"
      },
      "text": {
        "fa": "محاسبه‌گر دایال عملی تا ۱۵٬۰۰۰ عمل در سال. خروجی: لیتر آب، تومان هزینه شست‌وشو و ضدعفونی، ساعت کادر درمان. بدون CO₂ و بدون کیلوگرم پلاستیک.",
        "en": "The dial-practical calculator caps at 15,000 surgeries a year. Outputs: litres of water, toman of wash and disinfectant cost, staff hours. No CO₂ and no plastic kilograms.",
        "ar": "حاسبة dial-practical حتى ١٥٬٠٠٠ عملية في السنة. المخرجات: لترات الماء، وكلفة الغسل والتعقيم بالتومان، وساعات الطاقم. بلا CO₂ وبلا كيلوغرامات بلاستيك."
      },
      "keywords": "calculator water cost hours 15000 co2 dial-practical صرفه"
    },
    {
      "id": "csr",
      "section": "csr",
      "url": {
        "fa": "/csr/",
        "en": "/en/csr/",
        "ar": "/arabic/csr/"
      },
      "text": {
        "fa": "در ۱۳۹۵ بیش از ۷۵ آتش‌سوزی حدود ۹۵۰ هکتار از جنگل زاگرس را از بین برد. آبادیس با ایده‌پردازان نواندیش فردا (Dpaper) به ازای هر عضو خانواده مراکز درمانی (آن زمان بیش از ۴۰۰ مرکز) یک نهال بلوط کاشت و هدف ۱۰۰۰ نهال تا اردیبهشت ۱۴۰۳ بود. ۱۵ اسفند ۱۴۰۲ همایش نجات زاگرس با حدود ۸۰۰ شرکت‌کننده. ۳۰ تیر ۱۴۰۳ کارزار درخواست نجات زاگرس. دیوار افتخار بیمارستان‌ها: /zagros-names/4-mix/. گونه بلوط ایرانی در صفحه زنده نام برده نشده است.",
        "en": "In 1395 more than 75 fires destroyed about 950 hectares of Zagros forest. With Dpaper, Abadis planted one oak per member of its family of care centres (then 400+) and aimed at 1,000 saplings by Ordibehesht 1403. The 15 Esfand 1402 conference had about 800 participants. On 30 Tir 1403 Abadis signed the Save Zagros campaign. Hospital wall of honour: /zagros-names/4-mix/. The live page does not name Quercus brantii.",
        "ar": "في ١٣٩٥ دمّر أكثر من ٧٥ حريقًا نحو ٩٥٠ هكتارًا من غابات زاغروس. زرعت آباديس مع Dpaper بلوطة عن كل مركز في عائلتها (أكثر من ٤٠٠ حينها) بهدف ١٠٠٠ غرسة حتى أرديبهشت ١٤٠٣. مؤتمر ١٥ اسفند ١٤٠٢ بنحو ٨٠٠ مشارك. جدار التكريم: /zagros-names/4-mix/."
      },
      "keywords": "zagros oak tree csr نجات زاگرس بلوط"
    },
    {
      "id": "faq-01",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "آیا باید بعد از هر بار مصرف مخازن ساکشن آبادیس را عوض کرد ؟\nخیر، مخازن ثابت نیاز به تعویض بعد از هر بار مصرف را ندارند.",
        "en": "Do Abadis suction canisters have to be replaced after every use?\nNo. The rigid canisters do not need to be replaced after every use.",
        "ar": "هل يجب استبدال خزانات الشفط من آباديس بعد كل استخدام؟\nلا. الخزانات الثابتة لا تحتاج إلى استبدال بعد كل استخدام."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-02",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "کیسه های ساکشن یکبار مصرف از چه موادی ساخته شده اند؟\nکیسه ساکشن از مواد پلی اتیلن (PE) و مخازن ثابت از پلی کربنات ساخته شده است.",
        "en": "What are the disposable suction liners made of?\nThe liner is polyethylene (PE). The rigid canister is polycarbonate.",
        "ar": "ممّ تُصنع أكياس الشفط ذات الاستعمال الواحد؟\nالكيس من البولي إيثيلين (PE) والخزان الثابت من البولي كربونات."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-03",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "فیلتر قطع کننده کیسه ساکشن آبادیس چه وظیفه ای دارد؟\nاین فیلتر ها سبب جلوگیری از سرریز شدن مایعات ساکشن شده به محیط اطراف می گردد.",
        "en": "What does the shutoff filter on the Abadis suction liner do?\nIt stops suctioned fluid from overflowing into the surroundings.",
        "ar": "ما وظيفة فلتر قطع التدفق في كيس الشفط؟\nيمنع طفح السوائل المسحوبة إلى المحيط."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-04",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "آیا فیلترهای قطع کننده تولید داخل ایران می باشند؟\nشرکت مخازن طبی آبادیس به عنوان اولین تولید کننده این فیلتر ها در ایران می باشد.",
        "en": "Are the shutoff filters made in Iran?\nAbadis Medical is the first manufacturer of these filters in Iran.",
        "ar": "هل فلاتر قطع التدفق مصنّعة في إيران؟\nشركة خزانات آباديس الطبية هي أول منتج لهذه الفلاتر في إيران."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-05",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "پودر جاذب (جامدکننده) در کیسه های ساکشن آبادیس چیست؟\nپودر جاذب موجود درکیسه های ساکشن آبادیس سبب ژله ای شدن مواد مایع درون کیسه ها می شود که این امر موجب حمل آسان و همچنین در صورت سرریز شدن یا پاره شدن کیسه باعث جمع آوری بهتر مایعات درون کیسه می گردد.طبق گزارش منابع بین المللی استفاده از پودر جاذب تا ۳ برابر هزینه های امحا زباله های بیمارستانی را کاهش می دهد.",
        "en": "What is the absorbent (solidifying) powder in Abadis liners?\nIt gels the liquid inside the liner so the bag is easier to carry, and if the liner overflows or tears the fluid is contained better. International sources report that absorbent powder can cut hospital-waste disposal costs by up to three times.",
        "ar": "ما هو المسحوق الماص (المُصلِّب) في أكياس آباديس؟\nيحوّل السائل داخل الكيس إلى هلام فيسهل الحمل، وإذا طفح الكيس أو تمزق يُجمع السائل بصورة أفضل. تفيد مصادر دولية أن المسحوق الماص يخفض كلفة التخلص من نفايات المستشفى حتى ثلاثة أضعاف."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-06",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "زمانی که کیسه های ساکشن شروع به استفاده می گردد، بعد از چه مدتی باید آن ها را تعویض کرد؟\nکیسه های ساکشن را پس از پر شدن کامل می توان تعویض کرد و حتما برای کنترل عفونت بهتر کیسه های ساکشن بیماران مختلف با یکدیگر جا به جا نشوند.",
        "en": "Once a liner is in use, when should it be changed?\nChange it when it is full. Do not move one patient’s liner to another patient.",
        "ar": "متى يُستبدل كيس الشفط بعد بدء الاستخدام؟\nيمكن استبداله بعد امتلائه. لا يُنقل كيس مريض إلى مريض آخر."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-07",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "در چه صورتی کیسه ساکشن آبادیس از گارانتی خارج می گردد؟\n۱) از کیسه متناسب با سایز مخزن استفاده نشود.\n۲) حداقل هر ۲۴ ساعت یکبار کیسه ها در صورت استفاده تعویض نگردد.\n۳) از کیسه ها بیش تر از یکبار استفاده شود.\nدر صورتی که از کیسه ساکشن های آبادیس به شیوه صحیح که در مواردبالا ذکر شده است استفاده نگردد این محصول از وارانتی خارج می شود.",
        "en": "When does an Abadis suction liner leave warranty?\n1) The liner does not match the canister size. 2) A liner in use is not changed at least every 24 hours. 3) A liner is used more than once. Use outside these rules voids the warranty.",
        "ar": "متى يخرج كيس الشفط من الضمان؟\n١) عدم استخدام كيس يناسب حجم الخزان. ٢) عدم استبدال الكيس المستخدم مرة كل ٢٤ ساعة على الأقل. ٣) استخدام الكيس أكثر من مرة. خلاف ذلك يُسقط الضمان."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-08",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "شیوه صحیح شست و شوی مخازن ساکشن آبادیس چگونه است ؟\n۱) برای شست و شوی مخازن ساکشن به نسبت ۱ به ۱۰ از مواد ضدعفونی کننده و آب استفاده گردد.\n۲) مخازن ساکشن را به مدت ۱۰ دقیقه در محلول ذکر شده در بالا بغلتانید؛ دقت شود بیش تر از زمان ذکر شده نباید مخزن ها را در محلول قرار داد زیرا سبب آسیب رسیدن به مخازن می گردد.\n۳) سپس مخزن را روی یک حوله تمیز و خشک قرار دهید و اجازه دهید مخازن کاملا خشک شوند.\n۴) مخازن ساکشن آبادیس تا دمای ۱۲۰ درجه قابلیت شست و شو در اتوکلاو را دارند.\n۵) در صورت وجود هر گونه ترک یا شکستگی مخزن باید تعویض گردد.\nنحوه شست و شوی مخازن تنها به صورت بالا مورد قبول می باشد و در صورتی که شست و شو بدین صورت انجام نگردد از وارانتی خارج می شود.\n*این نکته را در نظر داشته باشید مخازن ساکشن آبادیس تنها در صورت وجود آلودگی نیاز به شست و شو دارند.",
        "en": "How should Abadis suction canisters be washed?\n1) Disinfectant to water, 1:10. 2) Roll the canister in that solution for 10 minutes — not longer, or the canister can be damaged. 3) Dry it on a clean towel. 4) Autoclave washing is possible up to 120°C. 5) Replace a cracked or broken canister. Any other wash voids the warranty. Wash only when the canister is contaminated.",
        "ar": "ما الطريقة الصحيحة لغسل خزانات الشفط؟\n١) مطهّر إلى ماء بنسبة ١ إلى ١٠. ٢) دحرجة الخزان في المحلول ١٠ دقائق لا أكثر. ٣) التجفيف على منشفة نظيفة. ٤) يمكن الغسل في الأوتوكلاف حتى ١٢٠ درجة. ٥) يُستبدل الخزان إذا تشقق أو انكسر. أي غسل آخر يُسقط الضمان. الغسل فقط عند وجود تلوث."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-09",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "طول عمر فیلتر آنتی باکتریال چقدر است؟\nزمانی که کاغذ درون فیلتر آنتی باکتریال تغییر رنگ دهد باید فیلتر تعویض گردد و در صورتی که هر ۶ ماه فیلتر تعویض شود مطلوب ترین عملکرد را خواهیم داشت.",
        "en": "How long does the antibacterial filter last?\nReplace it when the paper inside changes colour. Replacing it every 6 months gives the best performance.",
        "ar": "ما عمر الفلتر المضاد للبكتيريا؟\nيُستبدل عندما يتغير لون الورق داخله. الاستبدال كل ٦ أشهر يعطي أفضل أداء."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-10",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "طول عمر فیلتر قطع کننده جریان چقدر است ؟\nزمانی که مایعات به سطح فیلتر نفوذ کنند یا افت فشار ساکشن رخ دهد باید فیلتر تعویض گردد و بهتر است برای عملکرد صحیح هر ماه فیلتر قطع کننده جریان تعویض شود",
        "en": "How long does the flow-stopper filter last?\nReplace it when liquid reaches its surface or suction pressure drops. For correct operation, replace it every month.",
        "ar": "ما عمر فلتر قطع التدفق؟\nيُستبدل عندما يصل السائل إلى سطحه أو ينخفض ضغط الشفط. والأفضل استبداله كل شهر."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-11",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "آیا گیره مخزن دیواری و پرتابل قابل شست و شو است؟\nبله،گیره مخزن دیواری و پرتابل در هر دو نوع فلزی و پلاستیکی قابل شست و شو تا حداکثر دمای ۹۵ درجه می باشند.",
        "en": "Can the wall and portable canister clamps be washed?\nYes. Both the metal and plastic versions can be washed up to 95°C.",
        "ar": "هل يمكن غسل مشبك الخزان الجداري والمحمول؟\nنعم. النوعان المعدني والبلاستيكي يُغسلان حتى ٩٥ درجة كحد أقصى."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-12",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "در چه صورتی پایه ساکشن پرتابل از گارانتی خارج می گردد؟\nپایه ساکشن پرتابل آبادیس در صورتی که ضربه شدید به آن وارد شود از گارانتی خارج می شود.",
        "en": "When does the portable suction base leave warranty?\nA heavy impact voids the warranty.",
        "ar": "متى تخرج قاعدة الشفط المحمولة من الضمان؟\nإذا تلقت ضربة شديدة."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-13",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "در چه صورتی مخازن ساکشن آبادیس از گارانتی خارج می گردد؟\nمخزن ساکشن آبادیس در صورتی که آسیب ببیند و به آن ضربه وارد شود از گارانتی خارج می گردد.",
        "en": "When does an Abadis canister leave warranty?\nIf it is damaged or struck.",
        "ar": "متى يخرج خزان الشفط من الضمان؟\nإذا تضرر أو تعرّض لضربة."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-14",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "در چه صورتی رگولاتور آبادیس از گارانتی خارج می گردد؟\nرگولاتور آبادیس در صورتی که ضربه به آن وارد شود و دستگاه آسیب ببیند از گارانتی خارج می شود.",
        "en": "When does an Abadis regulator leave warranty?\nIf it is struck and the device is damaged.",
        "ar": "متى يخرج المنظّم من الضمان؟\nإذا تعرّض لضربة وتضرر الجهاز."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-15",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "وارانتی محصولات شرکت مخازن طبی آبادیس به چه صورت می باشد؟\nنام محصول\nوضعیت وارانتی\n\nکیسه ساکشن\nکیسه های ساکشن یکبار مصرف آبادیس تا ۱ سال پس از تاریخ فروش در صورت بروز مشکل امکان تعویض رایگان دارند.\n\nمخزن ساکشن\nمخازن ساکشن آبادیس تا ۱ سال پس از تاریخ فروش در صورت بروز مشکل امکان تعویض رایگان  دارند.\n\nپایه ساکشن پرتابل\nپایه ساکشن پرتابل آبادیس در صورت بروز مشکل تا ۶ ماه پس از خرید امکان تعویض رایگان دارد و تا ۱ سال پس از آن تعمیرات به صورت رایگان صورت میگیرد و بعد از آن تاریخ تعمیر با هزینه امکان پذیر می باشد.\n\nگیره مخزن دیواری\nگیره مخزن دیواری آبادیس در صورت بروز مشکل تا ۳ سال امکان تعویض رایگان دارد.\n\nگیره مخزن پرتابل\nگیره مخزن پرتابل آبادیس در صورت بروز مشکل تا ۳ سال امکان تعویض رایگان دارد.\n\nاتصال T شکل\nاتصال Tشکل در صورت خرابی دارای وارانتی مادام العمر تعویض به صورت رایگان می باشد.\n\nکانکتور\nکانکتور آبادیس در صورت خرابی دارای وارانتی مادام العمر تعویض به صورت رایگان می باشد.\n\nرگولاتور\nرگولاتور آبادیس تا ۶ ماه در صورت بروز مشکل امکان تعویض دارد و تا ۱ سال پس از آن تعمیر به صورت رایگان صورت میگیرد؛ و بعد از آن مشمول هزینه می باشد.\n\nساکشن دیواری\nساکشن دیواری تا ۶ ماه در صورت بروز مشکل امکان تعویض دارد و تا ۱ سال پس از آن تعمیر به صورت رایگان صورت میگیرد؛ و بعد از آن مشمول هزینه می باشد.",
        "en": "What is the Abadis product warranty?\nSuction liner: free replacement up to 1 year after the sale date if there is a fault. Suction canister: the same, 1 year. Portable base: free replacement for 6 months, then free repair up to 1 year, then paid repair. Wall clamp and portable clamp: free replacement for 3 years. T connector and connector: lifetime free replacement. Regulator and wall suction: free replacement for 6 months, free repair up to 1 year, then paid.",
        "ar": "كيف يكون ضمان منتجات آباديس؟\nكيس الشفط والخزان: استبدال مجاني حتى سنة من تاريخ البيع عند وجود عيب. القاعدة المحمولة: استبدال مجاني ٦ أشهر ثم إصلاح مجاني حتى سنة ثم إصلاح مدفوع. مشبك الجدار والمشبك المحمول: استبدال مجاني ٣ سنوات. وصلة T والوصلة: استبدال مجاني مدى الحياة. المنظّم والشفط الجداري: استبدال ٦ أشهر ثم إصلاح مجاني حتى سنة ثم مدفوع."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-16",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "ساکشن تیوب آبادیس چند نوع است؟\n3 نوع: CH25، CH30،  CH35",
        "en": "How many Abadis suction-tube sizes are there?\nThree: CH25, CH30 and CH35.",
        "ar": "كم نوعًا لأنبوب الشفط؟\nثلاثة: CH25 وCH30 وCH35."
      },
      "keywords": "راهنمای فنی"
    },
    {
      "id": "faq-17",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "تعداد کیسه ساکشن یکبار مصرف آبادیس در هر کارتن چند عدد است؟\nدر هر کارتن بسته بندی کیسه های ساکشن یکبار مصرف برای هر ۳ سایز 45 عدد می باشد.\nکیسه ساکشن یکبار مصرف با فیلتر مکانیکی در هر کارتن 30 عدد قرار دارد.",
        "en": "How many liners are in a carton?\n45 liners per carton for each of the three sizes. A liner with a mechanical filter is packed 30 per carton.",
        "ar": "كم كيس شفط في الكرتون؟\n٤٥ كيسًا لكل سعة من السعات الثلاث. الكيس بفلتر ميكانيكي: ٣٠ في الكرتون."
      },
      "keywords": "راهنمای باربری"
    },
    {
      "id": "faq-18",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "سایز کیسه ساکشن های یکبار مصرف آبادیس چند لیتر است؟\nکیسه های ساکشن یکبار مصرف آبادیس در سه سایز یک، دو و سه لیتری تولید می شود.",
        "en": "Which volumes do Abadis disposable liners come in?\n1 litre, 2 litres and 3 litres.",
        "ar": "ما سعات أكياس الشفط؟\n١ لتر و٢ لتر و٣ لترات."
      },
      "keywords": "راهنمای باربری"
    },
    {
      "id": "faq-19",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "ابعاد کارتن های محصولات آبادیس چقدر است؟\n– ابعاد کارتن ۱ لیتری۵۷/۵*۴۲/۵*۴۴\n– ابعاد کارتن ۲ لیتری ۵۷/۵*۴۲/۵*۴۴\n– ابعاد کارتن ۳ لیتری ۴۹*۴۹*۴۹\n_ ابعاد کارتن ساکشن تیوب 59*44.5*43.5",
        "en": "What are the carton dimensions?\n1 L and 2 L liners: 57.5 × 42.5 × 44 cm. 3 L: 49 × 49 × 49 cm. Suction tube: 59 × 44.5 × 43.5 cm.",
        "ar": "ما أبعاد الكراتين؟\n١ و٢ لتر: ٥٧٫٥ × ٤٢٫٥ × ٤٤ سم. ٣ لتر: ٤٩ × ٤٩ × ٤٩ سم. أنبوب الشفط: ٥٩ × ٤٤٫٥ × ٤٣٫٥ سم."
      },
      "keywords": "راهنمای باربری"
    },
    {
      "id": "faq-20",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "در هریک از وسایل نقلیه چه تعداد کارتن کیسه ساکشن قرار می گیرد ؟\nردیف\nوسیله نقلیه\nنام محصول\nابعاد کارتن\nتعداد کارتن\n\n1\nوانت\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n50\n\n2\nوانت\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n50\n\n3\nوانت\nکیسه ساکشن 3 لیتری\n49*49*49\n50\n\n4\nنیسان\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n52\n\n5\nنیسان\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n52\n\n6\nنیسان\nکیسه ساکشن 3 لیتری\n49*49*49\n52\n\n7\nخاور\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n200\n\n8\nخاور\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n200\n\n9\nخاور\nکیسه ساکشن 3 لیتری\n49*49*49\n200\n\n10\nکانتینر 20 فوت\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n298\n\n11\nکانتینر 20 فوت\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n298\n\n12\nکانتینر 20 فوت\nکیسه ساکشن 3 لیتری\n49*49*49\n272\n\n13\nکانتینر 40 فوت\nکیسه ساکشن 1 لیتری\n44*5/42*5/57\n596\n\n14\nکانتینر 40 فوت\nکیسه ساکشن 2 لیتری\n44*5/42*5/57\n596\n\n15\nکانتینر 40 فوت\nکیسه ساکشن 3 لیتری\n49*49*49\n544\n\n16\nوانت\nرسیور پزشکی\n5/35*5/24*49\n126\n\n17\nنیسان\nرسیور پزشکی\n5/35*5/24*49\n131\n\n18\nخاور\nرسیور پزشکی\n5/35*5/24*49\n504\n\n19\nکانتینر 20 فوت\nرسیور پزشکی\n5/35*5/24*49\n751\n\n20\nکانتینر 40 فوت\nرسیور پزشکی\n5/35*5/24*49\n1502\n\n21\nوانت\nساکشن تیوب\n43.5*44.5*59\n53\n\n22\nنیسان\nساکشن تیوب\n43.5*44.5*59\n55\n\n23\nخاور\nساکشن تیوب\n43.5*44.5*59\n215\n\n24\nکانتینر 20 فوت\nساکشن تیوب\n43.5*44.5*59\n320\n\n25\nکانتینر 40 فوت\nساکشن تیوب\n43.5*44.5*59\n641",
        "en": "Published table on the Persian FAQ (not retyped)\nThe full table is stored verbatim in answer.fa and on /faq/. Digits are the live-site figures.",
        "ar": "جدول منشور في الأسئلة الشائعة بالفارسية\nالجدول الكامل محفوظ حرفيًا في answer.fa وعلى /faq/."
      },
      "keywords": "راهنمای باربری"
    },
    {
      "id": "faq-21",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "تعداد ساکشن تیوب آبادیس در هر کارتن چند عدد است؟\nتعداد 100 عدد ساکشن تیوب در هر کارتن موجود است.",
        "en": "How many suction tubes are in a carton?\n100 suction tubes per carton.",
        "ar": "كم أنبوب شفط في الكرتون؟\n١٠٠ أنبوب في الكرتون."
      },
      "keywords": "راهنمای باربری"
    },
    {
      "id": "faq-22",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "برای درخواست نمونه از محصولات شرکت مخازن طبی آبادیس چه مراحلی باید طی شود؟\nشما می توانید با استفاده از تکمیل فرم ارتباط با ما درخواست خود را مطرح کنید یا با واحد نصب و راه اندازی شرکت مخازن طبی آبادیس تماس حاصل فرمایید.",
        "en": "How do I request a product sample?\nSend the contact form, or call the installation and commissioning unit.",
        "ar": "كيف أطلب عيّنة من المنتجات؟\nعبر نموذج اتصل بنا، أو بالاتصال بوحدة التركيب والتشغيل."
      },
      "keywords": "راهنمای سفارش"
    },
    {
      "id": "faq-23",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "مراحل خرید محصولات شرکت مخازن طبی آبادیس چگونه است؟\n۱- تکمیل فرم ارتباط با ما یا تماس با کارشناسان فروش و ثبت درخواست\n۲- تاییدیه پیش فاکتور توسط مشتری\n۳- واریز وجه\n۴- ارسال کالا",
        "en": "What are the steps to buy Abadis products?\n1) Contact form or a call to sales, and the request is registered. 2) The customer confirms the proforma. 3) Payment. 4) Dispatch.",
        "ar": "ما خطوات شراء منتجات آباديس؟\n١) نموذج الاتصال أو الاتصال بمندوبي المبيعات وتسجيل الطلب. ٢) اعتماد الفاتورة الأولية. ٣) الدفع. ٤) الشحن."
      },
      "keywords": "راهنمای سفارش"
    },
    {
      "id": "faq-24",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "آیا شرکت مخازن طبی آبادیس در دیگر استان های کشور دارای نمایندگی است؟\nبله، برای دیدن لیست نمایندگان به صفحه نمایندگان مراجعه شود",
        "en": "Does Abadis have distributors in other provinces?\nYes. The distributor list is on the representatives page.",
        "ar": "هل لآباديس ممثلون في المحافظات؟\nنعم. قائمة الممثلين في صفحة الممثلين."
      },
      "keywords": "راهنمای سفارش"
    },
    {
      "id": "faq-25",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "کد محصولات شرکت مخازن طبی آبادیس\nردیف\nنام محصول\nکد محصول\nمدل محصول\nGTIN\nHSCODE\nISIC\nIRC\nشناسه سامانه جامع تجارت\nایران کد\n\n1\nکیسه با پودر نهایی 1 لیتری\n0401111\nSB-HF11\n06269319800013\n90189090\n3311513815\n6952056777153306\n2900053300028\n2132131931980001\n\n2\nکیسه بدون پودر نهایی 1 لیتری\n0401011\nSB-HF10\n06269319800136\n90189090\n3311513815\n7817505042353929\n2900053300028\n2162590931980001\n\n3\nکیسه با پودر نهایی 2 لیتری\n0401112\nSB-HF21\n06269319800020\n90189090\n3311513815\n9647935197253589\n2900053300035\n2132131931980002\n\n4\nکیسه بدون پودر نهایی 2 لیتری\n0401012\nSB-HF20\n06269319800167\n90189090\n3311513815\n4383099410749165\n2900053300035\n2162590931980004\n\n5\nکیسه با پودر اولیه 2 لیتری\n0401102\nSB-21\n06269319800143\n90189090\n3311513815\n5826314295044204\n2900053300035\n2162590931980002\n\n6\nکیسه با پودر فیلتر مکانیکی 2 لیتری\n0401132\nSB-MF21\n06269319800150\n90189090\n3311513815\n4111380328256244\n2900053300035\n2162590931980003\n\n7\nکیسه با پودر نهایی 3 لیتری\n0401113\nSB-HF31\n06269319800037\n90189090\n3311513815\n6579214989949869\n2900053300066\n2132131931980003\n\n8\nکیسه بدون پودر نهایی 3 لیتری\n0401013\nSB-HF30\n06269319800112\n90189090\n3311513815\n7600653363719319\n2900053300066\n2162590931980007\n\n9\nکیسه با پودر اولیه 3 لیتری\n0401103\nSB-31\n06269319800181\n90189090\n3311513815\n3226257467113524\n2900053300066\n2162590931980005\n\n10\nکیسه با پودر فیلتر مکانیکی 3 لیتری\n0401133\nSB-MF31\n06269319800198\n90189090\n3311513815\n2707894365287680\n2900053300066\n2162590931980006\n\n11\nکیسه با پودر DF فیلتر 3 لیتری\n0401123\nSB-DF31\n06269319800174\n90189090\n3311513815\n3011241869977602\n2900053300066\n2132131931980006\n\n12\nکیسه پر پودر نهایی 3 لیتری\n0401213\nSB-HF32\n06269319800129\n90189090\n3311513815\n9787915172873298\n2900053300066\n2162590931980008\n\n13\nمخزن ساکشن یک لیتری آبادیس نهایی\n0402011\nVC-11\nفاقد کد\n90189099\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n14\nساکشن دیواری یک لیتری\n0402201\nVR-A1\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n15\nمخزن ساکشن مستقیم دو لیتری نهایی\n0402012\nفاقد مدل\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n16\nمخزن ساکشن دو لیتری حاوی شلنگ و اتصالات\n0402102\nVC-21\nفاقد کد\n90189099\nفاقد کد\nفاقد کد\nفاقد کد\n2132131931980008\n\n17\nساکشن دیواری دو لیتری\n0402202\nVR-A1\n06269319800044\nفاقد کد\nفاقد کد\n5589973959635434\nفاقد کد\nفاقد کد\n\n18\nمخزن ساکشن مستقیم سه لیتری نهایی\n0402013\nفاقد مدل\nفاقد کد\nفاقد کد\n90189099\nفاقد کد\nفاقد کد\nفاقد کد\n\n19\nمخزن ساکشن سه لیتری حاوی شلنگ و اتصالات\n0402103\nVC-31\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n20\nساکشن دیواری سه لیتری\n0402203\nVR-A1\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n\n21\nفیلتر آنتی باکتریال\n040501\nAF-01\n6269319800068\nفاقد کد\n3311513618\nفاقد کد\nفاقد کد\n5393100931980003\n\n22\nفیلتر قطع کننده جریان\n040502\nFS-01\n6269319800051\nفاقد کد\n3311513618\n7247246926340267\nفاقد کد\n5393100931980004\n\n23\nساکشن تیوب 25 شفاف\n0406001\nST001\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n24\nساکشن تیوب 25 شفاف با فینگر تیپ\n0406011\nST101\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n25\nساکشن تیوب 25 شیاردار\n0406101\nST011\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n26\nساکشن تیوب 25 شیاردار با فینگر تیپ\n0406111\nST111\n06269319800211\nفاقد کد\nفاقد کد\n2873394498692508\nفاقد کد\n2132132931980004\n\n27\nساکشن تیوب 30 شفاف\n0406002\nST002\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n28\nساکشن تیوب 30 شفاف با فینگر تیپ\n0406012\nST102\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n29\nساکشن تیوب 30 شیاردار\n0406102\nST012\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n30\nساکشن تیوب 30 شیاردار با فینگر تیپ\n0406112\nST112\n06269319800228\nفاقد کد\nفاقد کد\n6552352225443215\nفاقد کد\n2132132931980005\n\n31\nساکشن تیوب 35 شفاف\n0406003\nST003\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n32\nساکشن تیوب 35 شفاف با فینگر تیپ\n0406013\nST103\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n33\nساکشن تیوب 35 شیاردار\n0406103\nST013\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n34\nساکشن تیوب 35 شیاردار با فینگر تیپ\n0406113\nST113\n06269319800235\nفاقد کد\nفاقد کد\n3442860757893744\nفاقد کد\n2132132931980006\n\n35\nمسواک ساکشن یکبار مصرف\n040401\nSTB-A1\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n2162520931980001\n\n36\nنگهدارنده لوله تراشه پزشکی\n040402\nFT-A1\n6269319800075\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n2133211931980001\n\n37\nرسیور پزشکی یکبار مصرف\n040403\nKD-01\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\nفاقد کد\n2132159931980001",
        "en": "Published table on the Persian FAQ (not retyped)\nThe full table is stored verbatim in answer.fa and on /faq/. Digits are the live-site figures.",
        "ar": "جدول منشور في الأسئلة الشائعة بالفارسية\nالجدول الكامل محفوظ حرفيًا في answer.fa وعلى /faq/."
      },
      "keywords": "راهنمای سفارش"
    },
    {
      "id": "faq-26",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "نحوه نصب کیسه های ساکشن یکبار مصرف آبادیس چگونه است؟\n1- مطابق شکل لوله سیلیکونی را از رگولاتور یا دستگاه ساکشن به اتصال T شکل روی مخزن متصل می نماییم .\n2- از طرف دیگر اتصال T شکل لوله سیلیکونی را به اتصال کانکشن متصل کرده و کانکشن را روی قسمت وکیوم روی درب متصل می نماییم.\n3- ساکشن تیوب ( لوله ساکشن) به قسمت patient ( بیمار) متصل کرده و از ساکشن تیوب ( لوله ساکشن) عملیات ساکشن را انجام می دهد.",
        "en": "How is a disposable liner installed?\n1) Connect the silicone tube from the regulator or suction unit to the T connector on the canister. 2) From the other side of the T, connect silicone tube to the connector and seat that connector on the vacuum port of the lid. 3) Connect the suction tube to the patient port and suction through that tube.",
        "ar": "كيف يُركَّب كيس الشفط؟\n١) وصل الخرطوم السيليكوني من المنظّم أو جهاز الشفط إلى وصلة T على الخزان. ٢) من الجهة الأخرى لوصلة T إلى الوصلة ثم إلى منفذ الفراغ على الغطاء. ٣) وصل أنبوب الشفط بمنفذ المريض والشفط عبره."
      },
      "keywords": "راهنمای نصب"
    },
    {
      "id": "faq-27",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "در حین نصب کیسه های ساکشن آبادیس به چه نکاتی برای جلوگیری از افت فشار و نشتی باید توجه کرد ؟\nاز اتصالات زیر اطمینان حاصل فرمایید :\n1- از اتصال گیره T شکل روی مخزن\n2-اتصال و عدم نشتی در شلنگ های سیلیکونی مربوط به دستگاه ساکشن و گیره T شکل\n۳-اتصال لوله ساکشن به بیمار",
        "en": "What should be checked during installation to avoid pressure loss and leaks?\nCheck: 1) the T clamp on the canister, 2) the silicone hoses between the suction unit and the T clamp, with no leak, 3) the suction tube connection to the patient.",
        "ar": "ما الذي يُفحص عند التركيب لتفادي هبوط الضغط والتسرب؟\n١) مشبك T على الخزان. ٢) خراطيم السيليكون بين الجهاز ومشبك T من دون تسرب. ٣) وصل أنبوب الشفط بالمريض."
      },
      "keywords": "راهنمای نصب"
    },
    {
      "id": "faq-28",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "آیا کیسه های ساکشن یکبار مصرف آبادیس با یکدیگر سری می شوند؟\nبله، باتوجه به تصویر زیر می توان سری کرد:\n1- مطابق شکل لوله سیلیکونی را از رگولاتور یا دستگاه ساکشن به اتصال T شکل روی مخزن دارای کیسه ساکشن اولیه (pre) متصل می نماییم .\n2- از طرف دیگر اتصال T شکل لوله سیلیکونی را به مخزن بعدی که حاوی کیسه ی Final ( یا نهایی) و دارای فیلتر قطع کننده می باشد متصل می کنیم\n3- از طرف دیگر گیره T شکل همین مخزن با لوله سیلیکونی به قسمت وکیوم روی درب متصل میکنیم .\n۴- از اتصال بیمار روی درب همین مخزن به قسمت وکیوم مخزن قبلی متصل می نماییم.\n5- ساکشن تیوب ( لوله ساکشن) به قسمت patient ( بیمار) متصل کرده و از ساکشن تیوب ( لوله ساکشن) عملیات ساکشن را انجام می دهیم",
        "en": "Can Abadis liners be connected in series?\nYes. Connect the regulator to the T on the first (pre) canister, then from that T to the next canister which holds the final liner and the shutoff filter, then from that T to the vacuum port on the lid, then from the patient port of that canister back to the vacuum of the previous one, and the suction tube to the patient port.",
        "ar": "هل يمكن وصل أكياس الشفط على التسلسل؟\nنعم. المنظّم إلى وصلة T للخزان الأول (pre)، ثم إلى الخزان التالي الذي فيه الكيس النهائي وفلتر القطع، ثم إلى منفذ الفراغ على الغطاء، ثم من منفذ المريض في هذا الخزان إلى فراغ الخزان السابق، وأنبوب الشفط إلى منفذ المريض."
      },
      "keywords": "راهنمای نصب"
    },
    {
      "id": "faq-29",
      "section": "faq",
      "url": {
        "fa": "/faq/",
        "en": "/en/faqs/",
        "ar": "/arabic/پرسش-های-متداول/"
      },
      "text": {
        "fa": "چند عدد کیسه ساکشن را با هم می توان سری کرد؟\nحداکثر چهار کیسه ساکشن یکبار مصرف را روی پایه ترولی می توان با همدیگر سری کرد.",
        "en": "How many liners can be connected in series?\nUp to four disposable liners can be connected together on the trolley base.",
        "ar": "كم كيسًا يمكن وصلها معًا؟\nأربعة أكياس كحد أقصى على قاعدة الترولي."
      },
      "keywords": "راهنمای نصب"
    },
    {
      "id": "flow-tender",
      "section": "support",
      "url": {
        "fa": "/contact/",
        "en": "/en/contact-us/",
        "ar": "/arabic/اتصل-بنا/"
      },
      "text": {
        "fa": "برای مناقصه و خرید بیمارستانی از کجا شروع کنیم؟\n۱) فرم ارتباط با ما یا تماس با فروش، داخلی ۱۱، شماره ۰۲۱۹۲۰۰۱۰۱۷. ۲) تأیید پیش‌فاکتور. ۳) واریز. ۴) ارسال. کاتالوگ در مرکز دانلود است. کد کالاها در پرسش‌های متداول جدول شده‌اند.",
        "en": "Where does a hospital tender or purchase start?\n1) Contact form or sales, extension 11, 02192001017. 2) Confirm the proforma. 3) Pay. 4) Dispatch. Catalogues are in Downloads. Product codes are tabulated on the FAQ.",
        "ar": "من أين يبدأ شراء المستشفى أو المناقصة؟\n١) نموذج الاتصال أو المبيعات، التحويلة 11، الرقم 02192001017. ٢) اعتماد الفاتورة الأولية. ٣) الدفع. ٤) الشحن. الكتالوجات في مركز التنزيل. رموز المنتجات في الأسئلة الشائعة."
      },
      "keywords": "tender مناقصه procurement خرید proforma"
    },
    {
      "id": "flow-distributor",
      "section": "support",
      "url": {
        "fa": "/dealers/",
        "en": "/en/representatives/",
        "ar": "/arabic/قائمة-الممثلين/"
      },
      "text": {
        "fa": "چطور نماینده یا پوشش استانی را پیدا کنیم؟\nلیست نمایندگان در /dealers/ است. برای استان بدون نماینده، با شرکت تماس بگیرید.",
        "en": "How do I find a distributor?\nThe distributor list is at /en/representatives/. For a province without a distributor, call the company.",
        "ar": "كيف أجد الممثل؟\nقائمة الممثلين في صفحة الممثلين. للمحافظة بلا ممثل، اتصلوا بالشركة."
      },
      "keywords": "distributor نماینده نمایندگی dealer"
    },
    {
      "id": "flow-sample",
      "section": "support",
      "url": {
        "fa": "/contact/",
        "en": "/en/contact-us/",
        "ar": "/arabic/اتصل-بنا/"
      },
      "text": {
        "fa": "درخواست نمونه چطور ثبت می‌شود؟\nفرم ارتباط با ما، یا تماس با واحد نصب و راه‌اندازی. این عین متن پرسش متداول سایت است.",
        "en": "How do I request a sample?\nUse the contact form, or call the installation and commissioning unit. That is the live FAQ wording.",
        "ar": "كيف أطلب عيّنة؟\nعبر نموذج اتصل بنا أو بالاتصال بوحدة التركيب والتشغيل. هذا نص الأسئلة الشائعة."
      },
      "keywords": "sample نمونه demo"
    },
    {
      "id": "flow-sizing",
      "section": "support",
      "url": {
        "fa": "/products/suction-bag/",
        "en": "/en/products/suction-bag/",
        "ar": "/arabic/كيس-الشفط/"
      },
      "text": {
        "fa": "کدام حجم کیسه را انتخاب کنیم؟\n۱ لیتر برای آمبولانس، دندانپزشکی، چشم و کودکان. ۲ لیتر برای آندوسکوپی، گوارش، ICU و اورژانس. ۳ لیتر برای اتاق عمل و جراحی‌های با حجم مایع بیشتر. کیسه باید با سایز مخزن یکی باشد وگرنه از گارانتی خارج می‌شود.",
        "en": "Which liner volume should we choose?\n1 L for ambulance, dentistry, eyes and children. 2 L for endoscopy, gastroenterology, ICU and emergency. 3 L for the operating room and higher fluid volumes. The liner must match the canister size or the warranty is void.",
        "ar": "أي سعة كيس نختار؟\n١ لتر للإسعاف والأسنان والعيون والأطفال. ٢ لتر للتنظير والجهاز الهضمي وICU والطوارئ. ٣ لتر للعمليات والحجوم الأكبر. يجب أن يطابق الكيس حجم الخزان وإلا سقط الضمان."
      },
      "keywords": "size 1l 2l 3l حجم لیتر sizing"
    },
    {
      "id": "page-suction-bag",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-bag/"
      },
      "text": {
        "fa": "کیسه ساکشن یکبارمصرف پیشتاز مد (۱، ۲ و ۳ لیتری — با پودر جاذب، بدون پودر، فیلتر هیدروفوبیک و مکانیکی) (/products/suction-bag/):\nخانه\n›\nمحصولات\n› کیسه ساکشن\nکیسه ساکشن\nآبادیس\nیک، دو و سه لیتری — با پودر ژل‌کننده، فیلتر هیدروفوبیک و سازگاری کامل با دستگاه‌های ساکشن بیمارستانی\nکیسه ساکشن یکبار مصرف\nتولید شرکت دانش‌بنیان مخازن طبی آبادیس برای کنترل عفونت و ایمنی جریان کار در مراکز درمانی\nکیسه‌های ساکشن آبادیس در حجم‌های یک، دو و سه لیتری تولید می‌شوند و دارای سه نوع فیلتراسیون هیدروفوبیک، دوئال و مکانیکی هستند.\nویژگی‌های مشترک: پودر ژل‌کننده، جلوگیری از سرریز مایعات، سازگاری با کلیه دستگاه‌های ساکشن، سیستم حفاظت از ساکشن مرکزی.\nقابل نصب به‌صورت تکی و سری روی پایه ثابت (دیواری) و پرتابل — نصب و خدمات پس از فروش رایگان.\n۰۱\nفیلتر هیدروفوبیک\nجلوگیری از سرریز مایعات و حفاظت از پمپ و سیستم ساکشن مرکزی.\n۰۲\nپودر ژل‌کننده\nتبدیل مایع به ژل برای حمل ایمن‌تر و کاهش ریسک نشت.\n۰۳\nسازگاری کامل\nسازگار با کلیه دستگاه‌های ساکشن پرتابل و سانترال.\nچرا آبادیس؟\nارزش افزوده‌های کیسه ساکشن یکبار مصرف\nکاهش هزینه‌ها\nکاهش هزینه‌های مربوط به مواد شست‌و‌شو، مصرف آب، برق و منابع انسانی\nمدیریت زباله‌های بیمارستانی و عفونی\nباعث جمع‌آوری بهتر زباله‌های مایع و عفونی می‌گردد.\nبازیافت پذیر\nباعث کاهش حجم زباله‌های بیمارستانی و حفظ محیط‌زیست می‌گردد.\nاستفاده آسان\nحذف فعالیت‌های مربوط به شست‌و‌شوی مخازن و استفاده راحت برای جمع‌آوری ضایعات حین عمل\nکارخانه دانش‌بنیان تجهیزات پزشکی آبادیس در سال ۱۳۹۷ با بهره‌گیری از پیشرفته‌ترین تجهیزات و ماشین‌آلات و با همکاری نیروهای متخصص راه‌اندازی شد. این کارخانه با ظرفیت تولید سالانه ۵ میلیون کیسه ساکشن یکبارمصرف، به‌عنوان بزرگ‌ترین تولیدکننده این محصولات در منطقه خاورمیانه شناخته می‌شود.\nکاهش هزینه ها\nارائه محصولات با کیفیت\nارتباط مستمر آبادیس با مراکز درمانی\nارسال رایگان\nتحویل در کوتاه ترین زمان ممکن\nمشخصات در یک نگاه\nمدل‌ها\n۱ لیتری\n(کدهای ۰۴۰۱۱۱۱، ۰۴۰۱۰۱۱)،\n۲ لیتری\n(۴ مدل)،\n۳ لیتری\n(۷ مدل) — جدول کامل کد محصول و IRC در هر بخش\nظرفیت\n۱، ۲ و ۳ لیتر\nابعاد کیسه\nقطر ۱۱ سانتی‌متر؛ ارتفاع: ۱ لیتری ۱۵٫۵، ۲ لیتری ۲۴٫۵ و ۳ لیتری ۳۹ سانتی‌متر (طبق نقشهٔ ابعاد محصول)\nابعاد کارتن\n۱ و ۲ لیتری: ۵۷.۵ × ۴۲.۵ × ۴۴ cm · ۳ لیتری: ۴۹ × ۴۹ × ۴۹ cm · معمولاً ۴۵ عدد در کارتن (فیلتر مکانیکی: ۳۰ عدد)\nسازگاری\nسازگار با کلیه دستگاه‌های ساکشن پرتابل و سانترال؛ نصب تکی و سری روی پایه ثابت (دیواری) و پرتابل\nفیلتراسیون\nهیدروفوبیک، دوئال و مکانیکی؛ با یا بدون پودر ژل‌کننده\nلوازم جانبی\nفیلترها\n،\nپایه و نگهدارنده\n،\nاتصالات\n،\nمخزن\nگواهی‌ها\nIMED، ISO، CE\nکاتالوگ و راهنما\nکاتالوگ فارسی (PDF)\n،\nCatalogue (EN, PDF)\n،\nراهنمای استفاده کاربر نهایی\nکیسه ساکشن ۱ لیتری\n۱ L\nمناسب بخش‌های اورژانس سبک، آمبولانس، دندانپزشکی، چشم و کودکان\nحجم ساکشن:\nیک لیتر\nقطر: ۱۱ cm\nارتفاع: ۱۵.۵ cm\nکارتن: ۴۵ عدد\nابعاد کارتن: ۵۷.۵ × ۴۲.۵ × ۴۴\nمشخصات: پودر ژل‌کننده، فیلتر هیدروفوبیک، سازگار با کلیه دستگاه‌های ساکشن، حفاظت از ساکشن مرکزی\nانواع فیلترهای کیسه‌های نهایی: فیلترهای استفاده‌شده در کیسه‌های آبادیس در ۳ نوع تولید می‌شود که موجب جلوگیری از سرریز مایعات می‌گردد:\nفیلترها\nبرای مشاهده نحوه استفاده از کیسه ساکشن ها به این\nصفحه\nمراجعه نمایید.\nکد محصول\nIRC\nسایز\nنوع فیلتر\nپودر\nرنگ درب\n۰۴۰۱۱۱۱\n6952056777153306\nیک لیتری\nهیدروفوبیک\n\n۰۴۰۱۰۱۱\n7817505042353929\nیک لیتری\nهیدروفوبیک\n×\nموارد مصرف\nآمبولانس\nعفونی\nدندانپزشکی\nچشم\nکودکان\nکیسه ساکشن ۲ لیتری\nحجم ۲ لیتر تکی · تا ۸ لیتر سری یک‌ردیفه\nقطر ۱۱ cm · ارتفاع ۲۴.۵ cm\nفیلتر هیدروفوبیک / مکانیکی\n۴۵ عدد در هر کارتن\nجدول کدهای ۲ لیتری\nکیسه ساکشن ۲ لیتری\n۲ L\nحجم ساکشن: ۲ لیتر تکی · تا ۸ لیتر سری یک‌ردیفه · تا ۱۶ لیتر سری دو‌ردیفه روی یک پایه\nقطر: ۱۱ cm\nارتفاع: ۲۴.۵ cm\nکارتن: ۴۵ عدد\nابعاد کارتن: ۵۷.۵ × ۴۲.۵ × ۴۴\nمشخصات: پودر ژل‌کننده، فیلتر هیدروفوبیک (جلوگیری از سرریز)، سازگار با کلیه دستگاه‌های ساکشن، سیستم حفاظت از ساکشن مرکزی\nانواع فیلترهای کیسه‌های نهایی: فیلترهای استفاده‌شده در کیسه‌های آبادیس در ۳ نوع تولید می‌شود که موجب جلوگیری از سرریز مایعات می‌گردد:\nفیلترها\nبرای مشاهده نحوه استفاده از کیسه ساکشن ها به این\nصفحه\nمراجعه نمایید.\nکد محصول\nIRC\nسایز\nنوع فیلتر\nپودر\nرنگ درب\n۰۴۰۱۱۱۲\n9647935197253589\nدو لیتری\nهیدروفوبیک\n\n۰۴۰۱۱۰۲\n5826314295044204\nدو لیتری\n×\n\n۰۴۰۱۰۱۲\n4383099410749165\nدو لیتری\nهیدروفوبیک\n×\n۰۴۰۱۱۳۲\n4111380328256244\nدو لیتری\nمکانیکی\n\nموارد مصرف\nریه و آندوسکوپی\nگوارش\nCCU / ICU\nعفونی\nبخش مردان\nبخش زنان\nNICU / PICU\nاورژانس\nECT\nکیسه ساکشن ۳ لیتری\n۳ L\nمناسب بخش جراحی و عمل‌های طولانی با حجم مایع بالاتر\nحجم ساکشن:\n۳ لیتر در حالت تکی، تا ۱۲ لیتر در حالت سری یک ردیفه بر روی پایه\nمشخصات: دارای پودر ژل‌کننده، فیلتر هیدروفوبیک(جلوگیری از سر ریز مایعات)، سازگار با کلیه دستگاه‌های ساکشن، دارای سیستم حفاظت از ساکشن مرکزی\nقطر: ۱۱ cm\nارتفاع: ۳۹ cm\nسایز: سه لیتری\nکارتن: ۴۵ عدد\nابعاد کارتن: ۴۹ × ۴۹ × ۴۹\nانواع فیلترهای کیسه‌های نهایی: فیلترهای استفاده‌شده در کیسه‌های آبادیس در ۳ نوع تولید می‌شود که موجب جلوگیری از سرریز مایعات می‌گردد:\nفیلترها\nبرای مشاهده نحوه استفاده از کیسه ساکشن ها به این\nصفحه\nمراجعه نمایید.\nکیسه ساکشن استریل:\nکیسه ساکشن استریل آبادیس مناسب برای عمل‌های لیپوساکشن و سایر عمل‌های جراحی حساس است.\nمزایا:\nقابلیت نمونه برداری ایمن از مایعات جمع آوری شده.\nمکش قوی و بالا.\nتولید شده در کلین روم 100,000 مطابق با الزامات تجهیزات پزشکی.\nاستریل و آماده استفاده در اتاق عمل.\nکد محصول\nIRC\nسایز\nنوع فیلتر\nپودر\nاستریل\nرنگ درب\n۰۴۰۱۱۱۳\n6579214989949869\nسه لیتری\nهیدروفوبیک\n\n×\n۰۴۰۱۱۰۳\n3226257467113524\nسه لیتری\n×\n\n×\n۰۴۰۱۰۱۳\n7600653363719319\nسه لیتری\nهیدروفوبیک\n×\n۰۴۰۱۱۲۳\n3011241869977602\nسه لیتری\nDual\n\n×\n۰۴۰۱۱۳۳\n2707894365287680\nسه لیتری\nمکانیکی\n\n×\n۰۴۰۱۲۱۳\n9787915172873298\nسه لیتری\nهیدروفوبیک\n\n×\n۰۴۰۱۱۱۳-۲\n_\nسه لیتری\nهیدروفوبیک\n\nموارد مصرف\nعفونی\nاتاق عمل\nقلب و عروق\nبخش مردان\nبخش زنان\nعمل لیپوساکشن\nجراحی\nگوارش\nICU\nفیلترها\nفیلتر آنتی‌باکتریال، فیلتر قطع‌کننده جریان و فیلتر متخلخل\nبسته‌بندی و باربری\nدر هر کارتن کیسه‌های ساکشن یکبار مصرف برای هر سه سایز معمولاً ۴۵ عدد است (فیلتر مکانیکی: ۳۰ عدد در کارتن)\n۱ و ۲ لیتری:\nکارتن ۵۷.۵ × ۴۲.۵ × ۴۴ cm\n۳ لیتری:\nکارتن ۴۹ × ۴۹ × ۴۹ cm\nکاتالوگ کیسه ساکشن (PDF)\nراهنمای استفاده کاربر نهایی\nمرکز دانلود\nآماده سفارش برای مرکز درمانی شما\nبرای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.\nتماس با فروش\nدرخواست نمونه در واتس‌اپ\nدرخواست قیمت / همکاری صادراتی\nراهکارهای مرتبط\nمدیریت مایعات و ترشحات\nسیستم‌های ساکشن بیمارستانی"
      },
      "keywords": "کیسه ساکشن یکبار مصرف پیشتاز مد ۱ لیتری ۲ لیتری ۳ لیتری پودر جاذب فیلتر هیدروفوبیک بدون پودر با پودر مزایای کیسه ساکشن کیسه ساکشن یکبارمصرف پیشتاز مد (۱، ۲ و ۳ لیتری — با پودر جاذب، بدون پودر، فیلتر هیدروفوبیک و مکانیکی)"
    },
    {
      "id": "page-canister",
      "section": "catalog",
      "url": {
        "fa": "/products/canister/"
      },
      "text": {
        "fa": "مخازن ساکشن پلی‌کربنات نشکن (۱، ۲ و ۳ لیتری) آبادیس (/products/canister/):\nخانه\n›\nمحصولات\n› مخازن ساکشن\nمخازن ساکشن\nمخازن ساکشن، ساکشن دیواری، ظرف جمع آوری نمونه، دستگاه تزریق چربی (جمع‌آوری چربی)\nکاتالوگ جامع آبادیس (PDF)\nمخازن ساکشن\nساکشن دیواری\nظرف جمع آوری نمونه\nدستگاه تزریق چربی (جمع‌آوری چربی)\nمخازن ساکشن\nمخزن ساکشن محفظه ای از جنس پلی کربنات برای قرار گرفتن کیسه ساکشن یکبار مصرف می باشد.\nموارد استفاده\nقابل نصب بر روی هر پایه ثابت، کنسول های تخت بیمارستان، دیوار و کلیه دستگاه های ساکشن پرتابل.\nحجم ساکشن\nیک لیتری، ۲ لیتری، ۳ لیتری\nنوع جنس\nپلی کربنات شفاف\nویژگی ها\nمقاوم در برابر شکستگی با قابلیت شستشو و اتوکلاو، سبک و مدرج\nبرای مشاهده نحوه استفاده از مخازن ساکشن به این صفحه مراجعه نمایید .\nنام کالا\nکد کالا\nمخزن ساکشن یک لیتری آبادیس نهایی\n0402011\nمخزن ساکشن مستقیم دو لیتری نهایی\n۰۴۰۲۰۱۲\nمخزن ساکشن مستقیم سه لیتری نهایی\n0402013\nمخزن ساکشن دو لیتری حاوی شیلنک و اتصالات\n۰۴۰۲۱۰۲\nمخزن ساکشن سه لیتری حاوی شیلنک و اتصالات\n۰۴۰۲۱۰۳\nساکشن دیواری\nمکان استفاده محصول\nساکشن دیواری در هر بخشی از بیمارستان که دارای وکیوم سانترال است قابل استفاده می باشد.\nاجزای محصول\nساکشن دیواری شامل یک عدد رگولاتور فلزی ،فیلتر مسدود شونده هنگام عبور مایعات، مخزن ساکشن به همراه اتصالات و گیره دیواری برای نصب بر روی کنسول می باشد.\nویژگی های محصول\n• اجزای اصلی ساکشن دیواری از جنس فلز و برنج می باشد.\n• دارای نمایشگر عقربه ای با پارامترهای BAR و mmHg است.\n• دارای دکمه فشاری REG / OFF به منظور قطع و یا وصل کردن سریع وکیوم در حین استفاده می باشد.\n• مقاومت در برابر ضربه و عدم شکستگی محصول در مدت زمان طولانی کارکرد\n• دارای ولوم جهت تنظیم مقدار وکیوم دلخواه و رسیدن به حداکثر میزان وکیوم ممکن فقط با ۱/۵ دور چرخش\n• پشتیبانی از تمامی کانکتور های موجود به منظور اتصال ساکشن دیواری به آتلت\n• دارای بازه کاری منفی ۰ الی ۱ بار\n• دارای آبکاری نیکل کروم به منظور افزایش عمر محصول در مقابل مایعات و هوا\n• بدون استفاده از دیافراگم به منظور بالا بردن عمر محصول\n• دارای کاربری آسان هنگام استفاده از ساکشن دیواری\n• دارای گارانتی پنج سال خرابی عملکرد محصول\nنام کالا\nکد کالا\nساکشن دیواری یک لیتری مدل VR-A1\n0402201\nساکشن دیواری دو لیتری مدل VR-A1\n0402202\nساکشن دیواری سه لیتری مدل VR-A1\n0402203\nظرف جمع آوری نمونه\nتصویر این محصول در نسخهٔ آرشیوشدهٔ سایت موجود نبود\nمحفظه نمونه گیری(Collection Cup)\nظرف نمونه‌برداری Collection Cup آبادیس، برای جمع‌آوری و جداسازی ذرات موجود در مایعات ساکشن طراحی شده است. این محصول امکان برداشت نمونه را بدون تماس مستقیم با مایع جمع‌آوری‌شده فراهم می‌کند و از آلودگی، نشت و خطاهای احتمالی در فرآیند نمونه‌برداری جلوگیری می‌نماید.\nمزایا\nمناسب برای جمع‌آوری ذرات\nاز مایعات تخلیه‌شده در فرایندهای پزشکی.\nجداکننده ایمن\nکه مانع تماس کاربر با مایع و ذرات می‌شود.\nطراحی شده برای استفاده یک‌بارمصرف\nبه‌منظور ارتقای ایمنی، کاهش آلودگی و حفظ استانداردهای کنترل عفونت.\nکاربردها\nاتاق عمل\nنمونه‌برداری از مایعات حاوی ذرات\nجمع‌آوری نمونه برای بررسی آزمایشگاهی و پاتولوژی\nسیستم‌های ساکشن بیمارستانی مجهز به کیسه ساکشن یک‌بارمصرف\nنام کالا\nکد کالا\nمحفظه نمونه گیری(Collection Cup)\n0402300\nدستگاه تزریق چربی (جمع‌آوری چربی)\nتصویر این محصول در نسخهٔ آرشیوشدهٔ سایت موجود نبود\nدستگاه تزریق چربی آبادیس، سامانه‌ای متصل‌شونده به دستگاه لیپوساکشن است که چربی برداشت‌شده را در یک مخزن مدرج و بسته جمع‌آوری می‌کند. پس از پایان مرحله لیپوساکشن و آماده‌سازی چربی، خروجی مخزن به بخش پمپ تزریق دستگاه متصل شده و چربی از طریق شیلنگ و کانولای مخصوص به ناحیه گیرنده انتقال می‌یابد. به این ترتیب، مراحل برداشت و تزریق مجدد چربی در یک گردش‌کار یکپارچه و در همان جلسه جراحی انجام می‌شوند.\nویژگی‌های محصول\nقابل اتصال به بخش پمپ تزریق دستگاه لیپوساکشن\nانتقال چربی در یک مدار بسته و کنترل‌شده\nمناسب برای انتقال و تزریق چربی پس از لیپوساکشن\nکاهش انتقال‌های دستی و جابه‌جایی چربی میان ظروف مختلف\nمحدودکردن تماس چربی برداشت‌شده با محیط\nامکان کنترل جریان تزریق از طریق پمپ دستگاه\nکمک به پیوستگی فرایند برداشت، آماده‌سازی و تزریق چربی\nنام کالا\nکد کالا\nدستگاه تزریق چربی\nسایر محصولات آبادیس\nکیسه های ساکشن\nپایه و نگهدارنده\nفیلتر\nآبادیس\nساکشن تیوب\nاتصالات\nسایر محصولات\nآماده سفارش برای مرکز درمانی شما\nبرای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.\nتماس با فروش\nدرخواست نمونه در واتس‌اپ\nدرخواست قیمت / همکاری صادراتی\nراهکارهای مرتبط\nمدیریت مایعات و ترشحات\nسیستم‌های ساکشن بیمارستانی"
      },
      "keywords": "مخزن ساکشن ثابت پلی کربنات نشکن ۱ لیتری ۲ لیتری ۳ لیتری مدرج شفاف مخازن ساکشن پلی‌کربنات نشکن (۱، ۲ و ۳ لیتری) آبادیس"
    },
    {
      "id": "page-suction-tube",
      "section": "catalog",
      "url": {
        "fa": "/products/suction-tube/"
      },
      "text": {
        "fa": "ساکشن تیوب (لوله رابط ساکشن CH25، CH30، CH35 شفاف و شیاردار با و بدون فینگرتیپ) (/products/suction-tube/):\nخانه\n›\nمحصولات\n› ساکشن تیوب\nساکشن تیوب\nلوله ساکشن (Suction Tube)، فینگر تیپ (رابط ساکشن)\nکاتالوگ ساکشن تیوب (PDF)\nکاتالوگ جامع آبادیس (PDF)\nلوله ساکشن (Suction Tube)\nفینگر تیپ (رابط ساکشن)\nلوله ساکشن (Suction Tube)\nساکشن تیوب\nلوله ساکشن (Suction Tube) آبادیس یکی از تجهیزات ضروری در سیستم‌های ساکشن پزشکی است که برای تخلیه خون، ترشحات و مایعات در طول فرآیندهای جراحی و درمانی مورد استفاده قرار می‌گیرد. استفاده از این لوله موجب\nافزایش وضوح دید جراح\nشده و با هدایت سریع مایعات، از\nنفوذ آلودگی و انتشار عفونت\nبه سایر بخش‌های بدن جلوگیری می‌کند.\nموارد مصرف ساکشن تیوب:\nتمیز نگه‌داشتن زخم برای مشاهده دقیق محل خونریزی و جلوگیری از انتقال عفونت\nتخلیه و پاک‌سازی حفره‌های آبسه\nکاربرد در جراحی‌های سینه، شکم و حفره‌های داخلی\nمناسب جهت تخلیه بافت‌های آسیب‌دیده مغزی یا تومورهای نرم\nکمک به کمپرس کردن رگ خونریزی‌کننده\nقابل استفاده در عمل‌های زیبایی: لیپوساکشن، لیپولیزر، لیپوماتیک\nمناسب برای کلینیک‌های دندان‌پزشکی\nقابل استفاده همراه با فینگرتیپ، کاتتر ساکشن و سایر تجهیزات مرتبط\nویژگی‌ها و مزایا:\nساخته‌شده از PVC مدیکال‌گرید\nبا بالاترین سطح ایمنی\nاستریل\nو مناسب برای استفاده در اتاق عمل و بخش‌های تخصصی\nدارای دو مدل\nشفاف\n(برای مشاهده مسیر حرکت مایعات)\nشیار‌دار\n(برای جلوگیری از خم‌شدگی و انسداد)\nانعطاف‌پذیری کنترل‌شده\nبرای کاهش آسیب به بافت‌های حساس\nاتصال ایمن و بدون نشت\nبه انواع تجهیزات ساکشن\nسازگار با سیستم‌های ساکشن بیمارستانی و کلینیکی\nسطح داخلی صاف برای پیشگیری از گرفتگی و تسهیل جریان یکنواخت\nسایز، رنگ‌بندی و سفارشی‌سازی:\nساکشن تیوب آبادیس در سه سایز استاندارد تولید می‌شود:\n۲۵\n– رنگ آبی\n۳۰\n– رنگ طوسی\n۳۵\n– رنگ مشکی\nطول استاندارد\n۲ متر\nقابلیت سفارشی‌سازی\nامکان تولید در طول‌های مختلف بر اساس نیاز مراکز درمانی\nموجود در سایزهای ویژه مطابق درخواست مشتری\nبسته‌بندی محصول:\nبسته‌بندی در\nدایکات ۲۵ عددی\nتعداد در هر کارتن: ۱۰۰ عدد\nابعاد کارتن:\n۵۸ × ۴۲ × ۴۱ سانتی‌متر\nبسته‌بندی مقاوم و مناسب برای انبارداری و حمل‌ونقل\nکد کالا\nنام کالا\n0406001\nساکشن تیوب 25 شفاف\n0406002\nساکشن تیوب 30 شفاف\n0406003\nساکشن تیوب 35 شفاف\n0406101\nساکشن تیوب 25 شیاردار\n0406102\nساکشن تیوب 30 شیاردار\n0406103\nساکشن تیوب 35 شیاردار\nفینگر تیپ (رابط ساکشن)\nفینگرتیپ (رابط ساکشن) یک قطعه کوچک و کاربردی در سیستم‌های ساکشن پزشکی است که امکان کنترل دقیق میزان مکش را برای کادر درمانی فراهم می‌کند. این محصول بین لوله ساکشن و سایر تجهیزات ساکشن مانند سوند نلاتون و کاتتر ساکشن قرار گرفته و عملکردی دقیق و قابل تنظیم را ارائه می‌دهد.\nاین محصول در جراحی‌های عمومی، پلاستیک، مغز و اعصاب و دندانپزشکی مورد استفاده قرار می‌گیرد و به بهبود عملکرد ساکشن و کاهش آسیب به بافت‌های حساس کمک می‌کند.\nویژگی‌ها و مزایا:\nکنترل بهینه مکش\nتنها با قرار دادن یا برداشتن انگشت روی دریچه مخصوص\nطراحی ارگونومیک\nبرای استفاده طولانی‌مدت\nکاهش خطر\nآسیب به بافت‌های نرم در حین ساکشن\nقابل استفاده\nبا انواع لوله‌های ساکشن\nاتصال ایمن\nبه انواع لوله‌های ساکشن و جلوگیری از نشت مایعات\nکاربری آسان\nبرای تنظیم سریع و موثر فشار مکش بدون نیاز به خاموش و روشن کردن دستگاه ساکشن\nساختار مدیکال گرید\n، قابل استفاده در جراحی‌های عمومی، دندانپزشکی و مراقبت‌های ویژه\nجنس و سایز:\nفینگرتیپ از\nپلی‌وینیل کلراید (PVC) پزشکی\nساخته شده و در دو سایز\nبزرگ و کوچک\nمتناسب با انواع لوله‌های ساکشن عرضه می‌شود.\nکد کالا\nنام کالا\n040602\nفینگرتیپ (رابط ساکشن)\nسایر محصولات آبادیس\nکیسه های ساکشن\nپایه و نگهدارنده\nفیلتر\nمخزن\nاتصالات\nسایر محصولات\nآماده سفارش برای مرکز درمانی شما\nبرای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.\nتماس با فروش\nدرخواست نمونه در واتس‌اپ\nدرخواست قیمت / همکاری صادراتی\nراهکارهای مرتبط\nسیستم‌های ساکشن بیمارستانی\nمدیریت مایعات و ترشحات"
      },
      "keywords": "ساکشن تیوب لوله ساکشن رابط ساکشن فینگرتیپ شفاف شیاردار ch25 ch30 ch35 pvc مدیکال گرید ساکشن تیوب (لوله رابط ساکشن CH25، CH30، CH35 شفاف و شیاردار با و بدون فینگرتیپ)"
    },
    {
      "id": "page-filters",
      "section": "catalog",
      "url": {
        "fa": "/products/filters/"
      },
      "text": {
        "fa": "فیلترهای ساکشن (فیلتر قطع‌کننده جریان هیدروفوبیک، فیلتر آنتی‌باکتریال و فیلتر متخلخل) (/products/filters/):\nخانه\n›\nمحصولات\n› فیلتر ها\nفیلتر ها\nفیلتر آنتی باکتریال، فیلتر قطع کننده جریان (مسدود شونده)، فیلتر متخلخل\nکاتالوگ فیلترها (PDF)\nکاتالوگ جامع آبادیس (PDF)\nفیلتر آنتی باکتریال\nفیلتر قطع کننده جریان (مسدود شونده)\nفیلتر متخلخل\nفیلتر آنتی باکتریال\nفيلتر آنتی باکتریال بین مسیر شلنگ ساکشن تا مخزن قرار می‌گیرد و از خروج ميکروارگانيزم‌ها، میکروب‌ها و باکتری‌ها به طرف منبع ساکشن جلوگيري مي‌کند و بدين ترتيب محيط به ميکروارگانيزم‌هاي خطرناک داخل مايعات ساکشن آلوده نمي‌شود. همچنین این فیلتر توانايي فيلتراسيون ميکروارگانيزم‌ها تا ۰.۰۳ ميکرون را داراست. اين ويژگي از انتشار عفونت‌هاي خطرناک در بخش مراقبت ويژه يا اتاق جراحي جلوگيري مي‌کند و ريسک ابتلاي بيمار را به عفونت‌های بیمارستانی تا حد زيادي کاهش مي‌دهد. جهت جلوگیری از انتقال عفونت باید بعد از ترخیص بیمار فیلتر تعویض گردد.\nکاربردها:\nقابل استفاده بر روی انواع ساکشن پرتابل و بیمارستانی می‌باشد.\nاز این فیلتر برای محافظت بیمار در برابر باکتری ها و آلودگی ها استفاده می‌شود.\nمزایا:\nسبب جلوگیری از انتشار میکروارگانیزم‌ها به محیط اطراف می‌گردد.\nدارای قابلیت فیلتراسیون میکروب‌ها و باکتری ها تا ٪۹۹.۹۹ می‌باشد.\nقابلیت رویت و تعویض راحت فیلتر را دارد.\nطول عمر فیلتر آنتی باکتریال:\nزمانی که کاغذ درون فیلتر آنتی باکتریال تغییر رنگ دهد باید فیلتر تعویض گردد و در صورتی که هر ۶ ماه فیلتر تعویض شود بهترین عملکرد را خواهیم داشت.\nنام کالا\nکد کالا\nفیلتر آنتی باکتریال\n040501\nفیلتر قطع کننده جریان (مسدود شونده)\nکیسه‌های ساکشن یکبار مصرف دارای یک فیلتر برای جلوگیری از سرریز شدن مایعات ساکشن شده است این فیلترها مکانیزم مهمی برای جلوگیری از انتشار مایعات آلوده است که از موادی با جنس آبگریز یا هیدروفوبیک ساخته شده که با رسیدن مایعات به سطح فیلتر عمل ساکشن را قطع می‌کند و مانع از آسیب زدن به دستگاه ساکشن می‌شود.\nفیلتر داخلی از فیلترهای تولید شده متخلخل آبادیس است و جنس قاب فیلتر قطع کننده جریان (مسدود شونده) از پلی کربنات می‌باشد.\nکاربردها:\nقابل استفاده در انواع ساکشن پرتابل و بیمارستانی می‌باشد.\nجهت جلوگیری از سرریز شدن مایعات ساکشن شده استفاده می‌گردد.\nجهت جلوگیری از انتشار مایعات آلوده و عفونی استفاده می‌شود.\nمزایا:\nمانع از خروج گازهای سمی در الکتروسرجری و دود الکتروکوتر می‌گردد.\nسبب جلوگیری از خرابی دستگاه ساکشن و افزایش طول عمر دستگاه ساکشن می‌شود.\nطول عمر فیلتر قطع کننده جریان (مسدود شونده):\nزمانی که مایعات به سطح فیلتر نفوذ کنند یا افت فشار ساکشن رخ دهد باید فیلتر تعویض گردد و بهتر است برای عملکرد صحیح هر ماه فیلتر قطع کننده جریان تعویض شود.\nنام کالا\nکد کالا\nفیلتر قطع کننده جریان (مسدود شونده)\n۰۴۰۵۰۲\nفیلتر متخلخل\nفیلترهای متخلخل\nبه طور گسترده در تجهیزات پزشکی و آزمایشگاهی مورد استفاده قرار می‌گیرند؛ و جنس این فیلترها از پلی اتیلن سنگین (UHMW-PE) می‌باشد.\nفیلترهای متخلخل به محض مرطوب شدن منافذ آن‌ها توسط دانه‌های پلیمری متورم شده و بسته می‌شود و از خروج مایعات جلوگیری می‌نماید.\nویژگی های فیلتر متخلخل:\nفیلتراسیون بالا و پایدار\nعملکرد سریع\nفیلترکننده باکتری‌ها تا 99.99%\nنام کالا\nکد کالا\nفیلتر متخلخل\n011103\nسایر محصولات آبادیس\nکیسه های ساکشن\nپایه و نگهدارنده\nآبادیس\nساکشن تیوب\nمخزن\nاتصالات\nسایر محصولات\nآماده سفارش برای مرکز درمانی شما\nبرای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.\nتماس با فروش\nدرخواست نمونه در واتس‌اپ\nدرخواست قیمت / همکاری صادراتی\nراهکارهای مرتبط\nکنترل آلودگی و حفاظت از سیستم ساکشن\nسیستم‌های ساکشن بیمارستانی"
      },
      "keywords": "فیلتر ساکشن فیلتر قطع کننده جریان هیدروفوبیک فیلتر آنتی باکتریال متخلخل مکانیکی محافظ وکیوم فیلترهای ساکشن (فیلتر قطع‌کننده جریان هیدروفوبیک، فیلتر آنتی‌باکتریال و فیلتر متخلخل)"
    },
    {
      "id": "page-connectors",
      "section": "catalog",
      "url": {
        "fa": "/products/connectors/"
      },
      "text": {
        "fa": "اتصالات ساکشن (اتصال T، کانکتور، فینگرتیپ، شیر ON/OFF، شلنگ سیلیکونی) (/products/connectors/):\nخانه\n›\nمحصولات\n› اتصالات\nاتصالات\nاتصالات T شکل، کانکتور، شلنگ سیلیکونی، رگولاتور، شیر ON/OFF، سری شلنگ و اتصالات\nکاتالوگ جامع آبادیس (PDF)\nاتصالات T شکل\nکانکتور\nشلنگ سیلیکونی\nرگولاتور\nشیر ON/OFF\nسری شلنگ و اتصالات\nاتصالات T شکل\nاتصال T شکل\nقطعه ای است که میزان جریان و وکیوم را بین کیسه و مخزن یکسان می کند تا از جمع شدن کیسه به سمت بالا جلوگیری گردد.\nکاربرد\nدر مخزن های 2 و 3 لیتری به علت حجم بیش تر برای تبادل وکیوم داخل کیسه و مخزن از اتصال T کمک میگیریم.\nجنس\nاتصال T شکل از جنس پلی استال می باشد.\nنام کالا\nکد کالا\nاتصال T شکل\n030402\nکانکتور\nآداپتوری است که روی درب کیسه متصل شده و از طریق ارتباط شلنگ سیلیکونی به اتصال T شکل وکیوم را برقرار می کند.\nکاربرد\nبرای برقرار کردن وکیوم از دستگاه پرتابل یا رگولاتور به کیسه ساکشن مورد استفاده قرار می گیرد.\nجنس\nکانکتور های آبادیس از جنس پلی اتیلن می باشند.\nنام کالا\nکد کالا\nکانکتور\n030403\nشلنگ سیلیکونی\nبرای متصل کردن کیسه ساکشن یکبار مصرف به دستگاه ساکشن و اتصال T شکل از شلنگ سیلیکونی استفاده می شود\nنام کالا\nکد کالا\nشلنگ سیلیکونی 13*7\n050101\nرگولاتور\nقطعه ای است مابین خروجی وکیوم و مخزن ساکشن که به وسیله آن میزان وکیوم را می توان تنظیم و کنترل نمود.\nاجزاء\nگیج فشار منفی، ولوم و شیر ON/OFF می باشد.\nجنس\nرگولاتور آبادیس از جنس برنج می باشد.\nنام کالا\nکد کالا\nرگولاتور بزرگسال آبادیس VR-A1\n060301\nرگولاتور کودکان آبادیس VR-B1\n060302\nشیر ON/OFF\nشیر ON/OFF قطعه ای برای قطع و وصل کردن جریان وکیوم به مخزن ساکشن می باشد.\nجنس\nشیر ON/OFF در دو نوع پلاستیکی و فلزی موجود می باشد.\nنام کالا\nکد کالا\nشیرON/OFF کرومیک\n050104\nشیرON/OFF پلاستیکی\n050105\nسری شلنگ و اتصالات\nبرای برقرار کردن جریان وکیوم از خروجی رگولاتور به کیسه ساکشن از سری شلنگ و اتصالات استفاده می شود.\nاجزاء\nشلنگ سیلیکونی سایز 13*7 ، اتصال T شکل ، کانکتور\nنام کالا\nکد کالا\nشلنگ حاوی اتصال T و کانکتور\n050103\nسایر محصولات آبادیس\nکیسه های ساکشن\nپایه و نگهدارنده\nفیلتر\nآبادیس\nساکشن تیوب\nمخزن\nسایر محصولات\nآماده سفارش برای مرکز درمانی شما\nبرای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.\nتماس با فروش\nدرخواست نمونه در واتس‌اپ\nدرخواست قیمت / همکاری صادراتی\nراهکارهای مرتبط\nسیستم‌های ساکشن بیمارستانی\nمدیریت مایعات و ترشحات"
      },
      "keywords": "اتصالات ساکشن اتصال تی t-connector کانکتور فینگرتیپ شیر قطع و وصل on off شلنگ سیلیکونی اتصالات ساکشن (اتصال T، کانکتور، فینگرتیپ، شیر ON/OFF، شلنگ سیلیکونی)"
    },
    {
      "id": "page-stand",
      "section": "catalog",
      "url": {
        "fa": "/products/stand/"
      },
      "text": {
        "fa": "پایه و نگهدارنده‌های مخزن ساکشن (گیره دیواری، پایه پرتابل، ترولی چرخدار سری ۴ مخزنه ۱۲ لیتری) (/products/stand/):\nخانه\n›\nمحصولات\n› پایه و نگهدارنده ها\nپایه و نگهدارنده ها\nپایه ساکشن پرتابل (ترولی)، گیره و مخزن دیواری، پشت گیره مخزن پرتابل\nراهنمای نصب روی پایه ترولی (PDF)\nراهنمای نصب روی پایه پرتابل (PDF)\nراهنمای نصب روی کنسول (PDF)\nکاتالوگ جامع آبادیس (PDF)\nپایه ساکشن پرتابل (ترولی)\nگیره و مخزن دیواری\nپشت گیره مخزن پرتابل\nپایه ساکشن پرتابل (ترولی)\nپایه ساکشن پرتابل آبادیس به عنوان هلدر نگهدارنده مخزن ساکشن استفاده می‌شود، و به سیستم وکیوم سانترال بیمارستان متصل می‌گردد.\nمزایا\nقابلیت نگه داشتن حداکثر ۴ عدد مخزن ۳ لیتری (۱۲ لیتر) به طور همزمان را دارد.\nقابلیت نصب رگولاتور و شیر ON/OFF را دارا می‌باشد.\nبسیار سبک و راحت برای جا به جایی می‌باشد.\nکد کالا\nنام کالا\n060401\nپایه ساکشن پرتابل کوتاه (ترولی) آبادیس\n060402\nپایه ساکشن پرتابل بلند (ترولی) آبادیس\nگیره و مخزن دیواری\nگیره مخزن دیواری​\nگیره مخزن دیواری برای نگه داشتن مخزن ساکشن بر روی دیوار و کنسول مورد استفاده قرار می‌گیرد و در ۲ نوع پلاستیکی و فلزی می‌باشد همچنین گیره مخزن دیواری آبادیس قابلیت شست و شو تا دمای ۹۵ درجه را داراست.\nکد کالا\nنام کالا\n060503\nگیره مخزن (پلاستیکی)\nپشت گیره مخزن پرتابل\nپشت‌گیره مخزن پرتابل آبادیس در کنار گیره مخزن دیواری قرار می‌گیرد و با اتصال به آن، امکان نصب و نگهداری مخزن ساکشن روی دستگاه‌های ساکشن پرتابل بیمارستانی را فراهم می‌کند. این قطعه از جنس پلاستیک مقاوم تولید شده و به تثبیت مناسب مخزن روی دستگاه و جلوگیری از جابه‌جایی آن هنگام استفاده یا حمل دستگاه کمک می‌کند.\nپشت‌گیره مخزن پرتابل آبادیس قابلیت شست‌وشو در دمای حداکثر ۹۵ درجه سانتی‌گراد را دارد و برای استفاده در بیمارستان‌ها و سایر مراکز درمانی مناسب است.\nابعاد محصول\nعرض: ۲٫۵ سانتی‌متر\nطول: ۵٫۳ سانتی‌متر\nکد کالا\nنام کالا\n060504\nپشت گیره مخزن پرتابل (پلاستیکی)\nسایر محصولات آبادیس\nکیسه های ساکشن\nفیلتر\nآبادیس\nساکشن تیوب\nمخزن\nاتصالات\nسایر محصولات\nآماده سفارش برای مرکز درمانی شما\nبرای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.\nتماس با فروش\nدرخواست نمونه در واتس‌اپ\nدرخواست قیمت / همکاری صادراتی\nراهکارهای مرتبط\nسیستم‌های ساکشن بیمارستانی"
      },
      "keywords": "پایه ساکشن نگهدارنده گیره دیواری کلامپ ترولی چرخدار اتصال سری چهار مخزن ۱۲ لیتر پایه و نگهدارنده‌های مخزن ساکشن (گیره دیواری، پایه پرتابل، ترولی چرخدار سری ۴ مخزنه ۱۲ لیتری)"
    },
    {
      "id": "page-other-products",
      "section": "catalog",
      "url": {
        "fa": "/products/other/"
      },
      "text": {
        "fa": "سایر محصولات آبادیس (رگولاتور ساکشن بزرگسال VR-A1 و اطفال VR-B1، مسواک ساکشن، فیکسر لوله تراشه، رسیور ۶۰۰ میلی‌لیتر، پودر جاذب) (/products/other/):\nخانه\n›\nمحصولات\n› سایر محصولات\nسایر محصولات\nمسواک ساکشن یکبارمصرف، نگهدارنده لوله تراشه، رسیور پزشکی یکبارمصرف، مکش سطحی چند منظوره (Splash-Vac)​\nکاتالوگ نگهدارنده لوله تراشه (PDF)\nکاتالوگ جامع آبادیس (PDF)\nمسواک ساکشن یکبارمصرف\nنگهدارنده لوله تراشه\nرسیور پزشکی یکبارمصرف\nمکش سطحی چند منظوره (Splash-Vac)​\nدر حال تحقیق و توسعه\nمحصولات PVA (مواد پلیمری زیست‌تخریب‌پذیر)\nفناوری مواد و محصولات آینده. هنوز صفحه محصول مستقل ندارد و فقط از همین مدخل به راهکار در حال توسعه وصل می‌شود.\nراهکار مدیریت پسماند و PVA\nمسواک ساکشن یکبارمصرف\nمسواک ساکشن یکبار مصرف نوع خاصی از مسواک است که اغلب در بیماران پزشکی که قادر به حفظ بهداشت مناسب دهان خود نیستند استفاده می شود. مسواک ساکشن از طریق لوله ساکشن به دستگاه ساکشن متصل شده و از این طریق عمل ساکشن صورت می پذیرد؛ همچنین مطالعات نشان داده است که استفاده منظم از آن مزایای سلامتی پایداری دارد.\nنگهدارنده لوله تراشه\nبرای محکم کردن لوله تراشه در یک موقعیت مناسب در دهان بیمار از فیکسر (نگهدارنده لوله تراشه) استفاده می شود که سبب بهبود آسایش بیمار می گردد.\nویژگی­ های محصول\n۱- عملکرد ایمن\n۲- استفاده آسان\n۳- دارای بند قابل تنظیم\n۴- ارتقای کنترل عفونت بیمارستانی\n۵- جلوگیری از زخم شدن لب و دهان بیمار\n۶- حذف هزینه های مربوط به گاز و مواد ضدعفونی کننده\n۷- آسایش بیماران را به همراه می آورد\nمشخصات محصول و لوله های تراشه ای که می توان از آنها استفاده کرد.\nطراحی شده برای مطابقت با لوله ­های تراشه، که قطر داخلی (I.D) آنها در محدوده­ی 0/6 تا 0/9میلی متر و قطر خارجی (O.D) در محدوده­ی ۸/۷ میلی متر تا ۱۲/۷ میلی متر می­باشد. لطفا توجه نمایید که لوله­ های تراشه مطابق با محدوده ­های فیکسر (نگهدارنده لوله تراشه) هستند.\nرسیور پزشکی یکبارمصرف\nرسیور پزشکی یکبار مصرف ظرفی مدرج ، کم عمق و ظاهری کلیوی که در بیمارستان ها ، مراکز درمانی و کلینیک های دندانپزشکی و زیبایی جهت موارد زیر مورد استفاده قرار می گیرد :\nنگهداری نمونه های دریافت شده از بدن بیماران برای بررسی های آزمایشگاهی\nنگهداری و جابه جایی ابزار های جراحی در حین عمل\nنگهداری پانسمان های بدن بیماران\nجهت شست و شوی ابزار های جراحی با آب استریل\nنگهداری استریل ابزار ها\nآسان تر کردن شمارش\nموجودی ابزار ها در صورت عدم استفاده\nمزایا\nیکبار مصرف بودن\nسبک بودن محصول ( امکان جا به جایی آسان)\nقابل اتوکلاو\nافزایش کنترل عفونت بیمارستانی\nجنس\nپلاستیک نو ( پلی پروپیلن ) و قابلیت اتوکلاو را دارد\nظرفیت\n600CC\nابعاد کارتن رسیور پزشکی یکبار مصرف : 35/5*24/5*49\nتعداد در کارتن : ۴۰۰ عدد\nمکش سطحی چند منظوره (Splash-Vac)​\nتصویر این محصول در نسخهٔ آرشیوشدهٔ سایت موجود نبود\nمکش سطحی چندمنظوره جراحی یک تجهیز تخصصی جهت جمع‌آوری انواع مایعات، مو، چربی و ضایعات پاتولوژیک از سطح زمین در محیط‌های استریل مانند اتاق عمل، کلینیک‌های جراحی و بخش‌های مراقبت ویژه است.\nاین دستگاه با اتصال مستقیم به سیستم ساکشن مرکزی یا پرتابل، امکان پاک‌سازی سریع محیط‌های درمانی را بدون نیاز به دخالت دست فراهم می‌کند و مانع پخش آلودگی در اطراف محل جراحی می‌گردد.\nمزایا\nپاک سازی سریع و کامل حجم زیادی از مایعات از کف اتاق عمل و یا کلینیک\nدارای شلنگ انعطاف‌پذیر\nقابلیت اتصال به ساکشن مرکزی یا پرتابل\nسایر محصولات آبادیس\nکیسه های ساکشن\nپایه و نگهدارنده\nفیلتر\nآبادیس\nساکشن تیوب\nمخزن\nاتصالات\nآماده سفارش برای مرکز درمانی شما\nبرای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.\nتماس با فروش\nدرخواست نمونه در واتس‌اپ\nدرخواست قیمت / همکاری صادراتی\nراهکارهای مرتبط\nایمنی و مراقبت از راه هوایی\nکنترل آلودگی و مدیریت پسماند\nآینده / در حال توسعه"
      },
      "keywords": "رگولاتور ساکشن وکیوم بزرگسال اطفال vr-a1 vr-b1 مسواک ساکشن فیکسر نگهدارنده لوله تراشه رسیور ۶۰۰ پودر جاذب لیپوساکشن سایر محصولات آبادیس (رگولاتور ساکشن بزرگسال VR-A1 و اطفال VR-B1، مسواک ساکشن، فیکسر لوله تراشه، رسیور ۶۰۰ میلی‌لیتر، پودر جاذب)"
    },
    {
      "id": "page-academy-phases",
      "section": "academy",
      "url": {
        "fa": "/academy/"
      },
      "text": {
        "fa": "صفحه آکادمی آبادیس (فاز ۱ صنعتی و منابع انسانی، فاز ۲ آزمون و مصاحبه هوشمند و MBTI، فاز ۳ تگ‌های شغلی) (/academy/):\nمحتوای تأییدشده — فقط خواندنی\nآکادمی آبادیس\nدرگاه سه‌مرحله‌ای آموزش، استخدام و گروه‌های شغلی. بازدید فقط‌خواندنی است.\nهمه\nصنعتی — مبتنی بر تجربه\nداخلی — آموزش HR ویژن\nفاز ۲ — استخدام و آزمون‌ها\nفاز ۳ — تگ‌ها و گروه‌های شغلی هوشمند\nماژول‌های بالینی و میدانی\nمطالعات موردی بیمارستانی\nعیب‌یابی دستگاه\nراهنمای میدانی کنترل عفونت\nشرح شغل\nویدیوی آشنایی و آموزش بدو ورود\nپایگاه دانش فنی داخلی\nآزمون فنی و شغلی\nپیش‌نمایش MBTI\nپیش‌نمایش گردش‌کار مصاحبه هوش مصنوعی\nتگ محتوا\nتگ شغلی هوش مصنوعی\nفیلتر گروه‌های شغلی روی دوره، ویدیو و ارزیابی\nفاز ۱ — استقرار\nصنعتی — مبتنی بر تجربه\nداخلی — آموزش HR ویژن\nخلاصه قانون تجارت آبادیس\nاین مجموعه یک راهنمای جامع و کاربردی از مهم‌ترین مقررات قانون تجارت ایران است که با هدف ارتقای شفافیت، انطباق حقوقی و نظم سازمانی تهیه شده است. در این راهنما موارد زیر به‌طور خلاصه ارائه شده‌اند:\nالزامات تأسیس شرکت‌های سهامی و مسئولیت محدود\nساختار و اختیارات مجامع عمومی (مؤسس، عادی، فوق‌العاده)\nوظایف و مسئولیت‌های هیئت‌مدیره و بازرس\nمقررات افزایش و کاهش سرمایه\nقواعد انحلال و الزامات قانونی مرتبط\nحدنصاب‌ها، مهلت‌ها و فرآیندهای ضروری حقوقی\nگردآوری و تدوین:\nواحد حقوقی شرکت دانش‌بنیان مخازن طبی آبادیس\nدستورالعمل حسابرسی بیمه تأمین اجتماعی\nاین دستورالعمل کاربردی توسط\nواحد مالی شرکت دانش‌بنیان مخازن طبی آبادیس\nگردآوری شده و به مدیران کمک می‌کند تا ریسک جرایم بیمه‌ای را کاهش داده و اسناد خود را مطابق الزامات سازمان تأمین اجتماعی مدیریت کنند.\nمهم‌ترین نکات کلیدی حسابرسی بیمه:\nحسابرسی بیمه‌ای فقط بررسی لیست بیمه نیست؛ بلکه شامل\nتمام هزینه‌ها، قراردادها، حمل‌ونقل، ساخت‌وساز و دفاتر قانونی\nاست.\nوجود دفاتر قانونی پلمپ‌شده برای جلوگیری از\nعلی‌الرأس شدن\nضروری است.\nدفاتر باید تا\n۱۰ سال\nنگهداری شوند (طبق توافق جدید:\n۱ سال\n).\nدر دستورالعمل رسمی، نرخ‌های بیمه برای هزینه‌ها مشخص است:\n۳۰٪ – ۱۶٪ – ۷٪\n.\nتنها\nهزینه‌های پرداخت‌شده\nمشمول بیمه هستند، نه ذخایر یا هزینه‌های پرداخت‌نشده.\nلیست بیمه باید با اسناد هزینه هم‌خوانی داشته باشد و اقلام\nمشمول/معاف\nتفکیک شوند.\nکارکرد کارکنان تا سقف قانونی روزانه مشمول بیمه است.\nخرید کالا بیمه ندارد، اما\nتمام حق‌الزحمه‌ها\nمشمول هستند.\nدریافت\nمفاصاحساب پیمانکاران\nضروری است.\nدر اسناد مالی، مبلغ کالا و حق‌الزحمه باید\nجداگانه درج\nشود.\nهمکاری مناسب با حسابرسان تأمین اجتماعی باعث تعیین ضرایب منصفانه‌تر می‌شود.\nگردآوری:\nواحد مالی شرکت دانش‌بنیان مخازن طبی آبادیس\nفاز ۲ — استخدام و آزمون‌ها\nفاز ۳ — تگ‌ها و گروه‌های شغلی هوشمند"
      },
      "keywords": "آکادمی آبادیس آموزش بیمارستانی فاز ۱ فاز ۲ فاز ۳ آزمون آنلاین تست شخصیت mbti مصاحبه هوشمند تگ شغلی صفحه آکادمی آبادیس (فاز ۱ صنعتی و منابع انسانی، فاز ۲ آزمون و مصاحبه هوشمند و MBTI، فاز ۳ تگ‌های شغلی)"
    },
    {
      "id": "page-sustainability-sdgs",
      "section": "csr",
      "url": {
        "fa": "/sdgs/"
      },
      "text": {
        "fa": "آرشیو تاریخی — معیار سال ۱۴۰۵ نیست. اگر در متن زیر «۱۰ میلیون لیتر» یا «۲۲ میلیون لیتر» (از جمله صرفه‌جویی کل تا پایان ۱۴۰۲) آمده، آن رقم تاریخچه گزارش قبلی است. معیار جاری سال ۱۴۰۵: صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر.\nصفحه توسعه پایدار در مخازن طبی آبادیس (صرفه‌جویی آب، کاهش پسماند عفونی و استانداردهای زیست‌محیطی) (/sdgs/):\nخانه\n› توسعه پایدار\nتوسعه پایدار\nشرکت دانش‌بنیان مخازن طبی آبادیس ، به‌عنوان پیشرو در تولید کیسه‌های ساکشن یک‌بارمصرف در ایران، متعهد است فعالیت‌های خود را در راستای اهداف توسعه پایدار سازمان ملل متحد (UN SDGs) هدایت کند. ما باور داریم که توسعه صنعتی تنها زمانی ارزشمند است که در کنار ارتقای سلامت جامعه، منجر به حفظ منابع طبیعی، کاهش اثرات زیست‌محیطی و ترویج فرهنگ مصرف مسئولانه شود.\nسند تعهد شرکت دانش‌بنیان مخازن طبی آبادیس به اهداف توسعه پایدار سازمان ملل (UN SDGs)\nشرکت دانش‌بنیان\nمخازن طبی آبادیس\n، به‌عنوان پیشرو در تولید\nکیسه‌های ساکشن یک‌بارمصرف\nدر ایران، متعهد است فعالیت‌های خود را در راستای\nاهداف توسعه پایدار سازمان ملل متحد\n(UN SDGs)\nهدایت کند.\nما باور داریم که توسعه صنعتی تنها زمانی ارزشمند است که در کنار ارتقای سلامت جامعه، منجر به\nحفظ منابع طبیعی، کاهش اثرات زیست‌محیطی و ترویج فرهنگ مصرف مسئولانه\nشود.\nاهداف کلیدی و هم‌سویی با SDGs\nسلامت و تندرستی\n(SDG 3)\nبهبود ایمنی بیماران و کادر درمان از طریق حذف تماس مستقیم با مایعات عفونی.\nارتقای بهداشت محیط بیمارستان و کاهش خطر عفونت‌های بیمارستانی.\nآب پاک و بهداشت\n(SDG 6)\nحذف فرآیند شست‌وشوی مخازن ساکشن سنتی و صرفه‌جویی چشمگیر در مصرف آب.\nاین صرفه‌جویی به‌صورت\nمقیاس‌پذیر\nمحاسبه می‌شود: به ازای هر کیسه مصرفی، به‌طور میانگین\n۲۵\nلیتر آب ذخیره\nمی‌شود.\nبا توجه به مصرف روزانه هزاران کیسه در بیمارستان‌های کشور، میزان صرفه‌جویی به‌طور پیوسته در حال افزایش است و تا\nپایان سال\n۱۴۰۲\n، بیش از\n۲۸\nمیلیون لیتر آب\nاز مصرف غیرضروری جلوگیری شده و در سال‌های اخیر به\nمیانگین صرفه‌جویی سالانه حدود\n۱۰\nمیلیون لیتر\nرسیده‌ایم.\nانرژی پاک و مقرون‌به‌صرفه\n(SDG 7)\nبا حذف نیاز به شست‌وشو، استریل‌سازی و خشک‌کردن مخازن سنتی، مصرف انرژی الکتریکی، بخار و مواد ضدعفونی‌کننده به‌طور چشمگیری کاهش یافته است.\nاین اقدام منجر به\nکاهش ردپای کربنی\nو مصرف انرژی غیرتجدیدپذیر در بیمارستان‌ها می‌شود.\nکار شایسته و رشد اقتصادی\n(SDG 8)\nایجاد\nفرصت‌های شغلی پایدار\nدر حوزه تولید، کنترل کیفیت و صادرات محصولات دانش‌بنیان.\nتوسعه ظرفیت تولید تا\nحدود دو میلیون عدد کیسه ساکشن در سال\n۱۴۰۲\n.\nتقویت توان داخلی در تولید تجهیزات پزشکی و\nکاهش وابستگی به واردات\n.\nصنعت، نوآوری و زیرساخت\n(SDG 9)\nبومی‌سازی فناوری تولید کیسه ساکشن و توسعه زیرساخت‌های تولیدی در داخل کشور.\nگسترش صادرات به کشورهای منطقه شامل\nعمان، عراق\nو برنامه‌ریزی برای حضور در\nبازار آسیای مرکزی\n.\nمصرف و تولید مسئولانه\n(SDG 12)\nجایگزینی فرآیندهای پرمصرف با راه‌حل‌های ایمن‌تر و کارآمدتر.\nاجرای پروژه‌ی\nبدون کاتالوگ کاغذی\nاز نمایشگاه‌های\nایران هلث ۱۴۰۱\nدر این اقدام، تمام محتوای چاپی حذف و به‌صورت کاتالوگ دیجیتال با QR Code ارائه شد.\nبازدیدکنندگان با امضای «دیوار تعهد بدون کاغذ»، حمایت خود را از این حرکت اعلام کردند. و در آبادیس کاتالوگی از سال ۱۴۰۱ چاپ نشده است.\nاقدام برای اقلیم\n(SDG 13)\nاجرای پروژه‌های\nمسئولیت اجتماعی شرکت\n(CSR)\nاز جمله طرح\nدرختکاری زاگرس سبز\nبا هدف احیای مناطق جنگلی آسیب‌دیده.\nهدف‌گذاری برای\nکاشت سالانه حداقل\n۱۰۰۰\nاصله درخت\nدر مناطق غربی کشور تا سال ۱۴۰۶.\nتاریخ تنظیم سند: اسفند ۱۴۰۱\nاقدامات انجام‌شده تا پایان سال ۱۴۰۲\nتولید حدود\n۲\nمیلیون عدد کیسه ساکشن یکبار مصرف\nدر سال برای بیمارستان‌های سراسر کشور.\nجلوگیری از ورود سالانه هزاران لیتر مایعات عفونی به سیستم فاضلاب از طریق طراحی ایمن‌تر.\nدستیابی به\nصرفه‌جویی کل\n۲۲\nمیلیون لیتر آب\nتا پایان سال ۱۴۰۲ و تداوم رشد آن با نرخ سالانه ۱۰ میلیون لیتر.\nشروع پروژه کاشت نهال در زاگرس\nایجاد بیش از\n۵۰\nشغل مستقیم تخصصی\nدر بخش‌های تولید، کنترل کیفی و تحقیق و توسعه.\nحضور فعال در پروژه‌های پژوهشی با محوریت توسعه پایدار و\nهوش تجاری\n(BI)\nبرای اندازه‌گیری تأثیر واقعی در صرفه‌جویی منابع.\nهمکاری با شرکت\nویراکام\nبرای تحلیل داده‌های پایداری در قالب\nداشبورد\nBI\nمحیط زیستی\n.\nتعهد آینده (از سال ۱۴۰۳ به بعد)\nشرکت آبادیس متعهد است مسیر نوآوری پایدار را با قدرت ادامه دهد از طریق:\nگسترش\nصادرات سبز\nبه کشورهای منطقه.\nایجاد\nزیرساخت آموزشی\nبرای بیمارستان‌ها در زمینه مصرف بهینه منابع.\nگسترش پروژه‌ی\nزاگرس سبز\nبه سایر استان‌ها.\nانتشار\nگزارش سالانه پایداری\n(Abadis Sustainability Report)\nاز سال\n۱۴۰۳\nبه‌صورت منظم و مستند.\nگزارشات\nبرای مشاهده اولین گزارش توسعه پایدار شرکت دانش بنیان مخازن طبی آبادیس تا پایان سال ۱۴۰۳ روی این\nلینک\nکلیک نمایید."
      },
      "keywords": "توسعه پایدار محیط زیست اهداف توسعه پایدار سازمان ملل sdgs صرفه جویی آب کاهش پسماند عفونی حکمرانی سبز صفحه توسعه پایدار در مخازن طبی آبادیس (صرفه‌جویی آب، کاهش پسماند عفونی و استانداردهای زیست‌محیطی)"
    },
    {
      "id": "page-careers",
      "section": "company",
      "url": {
        "fa": "/careers/"
      },
      "text": {
        "fa": "صفحه فرصت‌های شغلی و استخدام در شرکت دانش‌بنیان مخازن طبی آبادیس (/careers/):\nخانه\n› فرصت‌های شغلی / همکاری با ما\nفرصت‌های شغلی / همکاری با ما\nجای شما در آبادیس خالیست...\nموقعیت‌های شغلی\nکارشناس فروش\nفعال\nتاریخ انتشار: ۱۴۰۵/۰۷/۰۱ · تاریخ انقضاء: ۱۴۰۵/۰۷/۳۰\nمشاهده موقعیت ←\nمنشی\nمنقضی شده\nتاریخ انتشار: ۱۴۰۳/۰۴/۱۳ · تاریخ انقضاء: ۱۴۰۳/۰۴/۳۱\nمشاهده موقعیت ←\nکارشناس تحقیق و توسعه\nمنقضی شده\nتاریخ انتشار: ۱۴۰۳/۰۳/۱۹ · تاریخ انقضاء: ۱۴۰۳/۰۵/۳۱\nمشاهده موقعیت ←\nکارشناس صادرات\nمنقضی شده\nتاریخ انتشار: ۱۴۰۲/۱۰/۰۴ · تاریخ انقضاء: ۱۴۰۲/۱۱/۳۰\nمشاهده موقعیت ←\nکارشناس تحقیقات بازار\nمنقضی شده\nتاریخ انتشار: ۱۴۰۲/۰۸/۰۱ · تاریخ انقضاء: ۱۴۰۲/۱۰/۳۰\nمشاهده موقعیت ←\nکارشناس تضمین کیفیت\nمنقضی شده\nتاریخ انتشار: ۱۴۰۲/۰۴/۰۱ · تاریخ انقضاء: ۱۴۰۲/۰۵/۳۱\nمشاهده موقعیت ←\nارسال رزومه عمومی / خارج از ردیف‌های شغلی فعلی\nثبت درخواست\nپیش‌نمایش: این فرم پس از اتصال به سرور سایت فعال می‌شود؛ فعلاً با ارسال، ایمیل آماده به info@abadis-med.com باز می‌شود.\nLeave blank\nعنوان شغلی *\nانتخاب کنید\nارسال رزومه عمومی / خارج از ردیف‌های شغلی فعلی\nمدیرعامل\nمدیر فروش\nمدیر بازرگانی\nمدیر حسابداری\nمدیر مالی\nمدیر منابع انسانی\nمدیر محصول\nمدیر کارخانه\nسرپرست فنی کارخانه\nحسابداری ارشد\nحسابداری فروش\nکارشناس فروش\nانباردار\nاپراتور دستگاه تزریق\nکارشناس دستگاه تزریق\nتحصیلدار\nکارشناس نصب و راه اندازی\nکارشناس پشتیبان فروش\nمسئول دفتر\nمنشی\nکارمند وصول\nمشخصات فردی *\nنام\nنام خانوادگی\nنام پدر\nوضعیت نظام وظیفه\nتاریخ تولد *\nمحل تولد\nشماره شناسنامه\nمحل صدور\nوضعیت تاهل *\nانتخاب کنید\nمجرد\nمتاهل\nآیا بیماری خاص و یا سابقه بستری شدن در بیمارستان دارید؟ *\nانتخاب کنید\nبلی\nخیر\nآدرس محل سکونت *\nتلفن ثابت *\nتلفن همراه *\nسوابق تحصیلی *\nمقطع تحصیلی\nنام موسسه آموزشی\nنوع مدرک آموزشی\nنام گرایش یا رشته\nزمان آموزش (شروع - خاتمه)\nمعدل\nافزودن ردیف\nسوابق کاری *\nبرای اضافه کردن ردیف روی «افزودن ردیف» کلیک کنید.\nنام سازمان\nعنوان شغل\nمدت همکاری(شروع-خاتمه)\nآخرین دریافتی\nنام مدیر\nتلفن تماس\nعلت قطع همکاری\nافزودن ردیف\nآخرین حقوق دریافتی *\nحقوق درخواستی *\nطریق مراجعه به شرکت جهت استخدام *\nانتظار شما از محیط کارتان چیست؟ (به ترتیب شماره گذاری فرمایید) *\nبه هر مورد عددی از ۱ تا ۸ بدهید (بدون تکرار).\nامنیت شغلی\nمحیط آرام\nهمکاران\nنزدیکی محل\nپیشرفت شغلی\nمرتبط با تحصیلات\nدرآمد\nپرستیژ\nشغل فعلی *\nچنانچه در حال حاضر مشاغل دیگری دارید نسبت به تکمیل این بخش اقدام نمایید.\nنام سازمان\nعنوان شغل\nمدت همکاری(شروع-خاتمه)\nآخرین دریافتی\nنام مدیر\nتلفن تماس\nعلت قطع همکاری\nافزودن ردیف\nآشنایی با زبان های خارجی\nانگلیسی\nآلمانی\nاسپانیایی\nسایر زبان ها\nآشنایی با کامپیوتر *\nبرای اضافه کردن ردیف روی «افزودن ردیف» کلیک کنید.\nنوع نرم افزار\nمیزان آشنایی (متوسط-خوب-عالی)\nتوضیحات\nافزودن ردیف\nدر مورد توانایی، مهارت ها و شغل مناسب و ایده آل خود در یک پارا گراف توضیح دهید ؟\nثبت درخواست"
      },
      "keywords": "استخدام فرصت های شغلی ارسال رزومه همکاری با آبادیس کار در آبادیس منابع انسانی صفحه فرصت‌های شغلی و استخدام در شرکت دانش‌بنیان مخازن طبی آبادیس"
    },
    {
      "id": "page-install-guide",
      "section": "support",
      "url": {
        "fa": "/install-guide/"
      },
      "text": {
        "fa": "صفحه راهنمای نصب و راه‌اندازی مخازن و کیسه‌های ساکشن آبادیس (نصب تکی، اتصال سری و راهنمای کاربر نهایی) (/install-guide/):\nخانه\n› راهنمای نصب\nراهنمای نصب\nراهنمای نصب مخازن\nمشاهده راهنما ←\nراهنمای استفاده کاربر نهایی\nمشاهده راهنما ←\nپرسش های متداول\nمرکز دانلود\nمحصولات"
      },
      "keywords": "راهنمای نصب آموزش نصب طریقه نصب کیسه ساکشن اتصال سری مخازن فیلم آموزشی کاربر نهایی صفحه راهنمای نصب و راه‌اندازی مخازن و کیسه‌های ساکشن آبادیس (نصب تکی، اتصال سری و راهنمای کاربر نهایی)"
    },
    {
      "id": "page-downloads",
      "section": "support",
      "url": {
        "fa": "/downloads/"
      },
      "text": {
        "fa": "صفحه دانلود کاتالوگ‌ها، بروشورها و مستندات فنی محصولات مخازن طبی آبادیس (/downloads/):\nخانه\n› مرکز دانلود\nمرکز دانلود\nکاتالوگ‌ها و راهنماهای محصولات مخازن طبی آبادیس\nساکشن تیوب\nدانلود کاتالوگ (PDF) ↓\nراهنمای نصب بر روی کنسول\nدانلود کاتالوگ (PDF) ↓\nراهنمای نصب بر روی پایه ترولی\nدانلود کاتالوگ (PDF) ↓\nراهنمای نصب بر روی پایه پرتابل\nدانلود کاتالوگ (PDF) ↓\nکاتالوگ جامع آبادیس\nدانلود کاتالوگ (PDF) ↓\nکیسه ساکشن یکبار مصرف\nدانلود کاتالوگ (PDF) ↓\nنگهدارنده لوله تراشه\nدانلود کاتالوگ (PDF) ↓\nفیلترهای مخازن طبی آبادیس\nدانلود کاتالوگ (PDF) ↓\nساکشن دیواری بزرگسال\nدانلود کاتالوگ (PDF) ↓\nفایل‌ها مستقیماً از سرور abadis-med.com دریافت می‌شوند."
      },
      "keywords": "دانلود کاتالوگ بروشور فایل pdf دفترچه راهنما مشخصات فنی صفحه دانلود کاتالوگ‌ها، بروشورها و مستندات فنی محصولات مخازن طبی آبادیس"
    },
    {
      "id": "page-customers-green-family",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "صفحه مشتریان ما و خانواده سبز آبادیس (نقشه ۱٬۲۸۴ بیمارستان و مرکز جراحی در ۳۱ استان کشور) (/customers/):\nخانه\n› مشتریان ما\nمشتریان ما\nلیست مراکز درمانی که به خانواده سبز آبادیس پیوستند\n۱۵۵ مرکز درمانی\nبیمارستان باهنر کرمان\nوب سایت مجموعه\nدی کلینیک ولنجک\nوب سایت مجموعه\nمرکز جراحی میرداماد\nوب سایت مجموعه\nبیمارستان مهرگان قزوین\nوب سایت مجموعه\nبیمارستان الزهرا اصفهان\nوب سایت مجموعه\nبیمارستان مادر مشهد\nوب سایت مجموعه\nبیمارستان میلاد ارومیه\nوب سایت مجموعه\nمرکز جراحی پارسیان کاشان\nوب سایت مجموعه\nبیمارستان سوم شعبان\nوب سایت مجموعه\nبیمارستان خیریه صدیقه الزهرا\nوب سایت مجموعه\nبیمارستان نیکان سپید\nوب سایت مجموعه\nکلینیک زخم التیام\nوب سایت مجموعه\nبیمارستان چشم پزشکی بینا\nوب سایت مجموعه\nپژوهشگاه رویان\nوب سایت مجموعه\nمرکز ناباروری مام\nوب سایت مجموعه\nبیمارستان فیض اصفهان\nوب سایت مجموعه\nبیمارستان حضرت فاطمه کرمان\nوب سایت مجموعه\nبیمارستان جم\nوب سایت مجموعه\nبیمارستان بهارلو\nوب سایت مجموعه\nبیمارستان فرشچیان همدان\nوب سایت مجموعه\nکلینیک مرکزی شهر\nوب سایت مجموعه\nدرمانگاه شبانه روزی درنیان\nوب سایت مجموعه\nمرکز جراحی دکتر خیرخواه\nوب سایت مجموعه\nبیمارستان یاس\nوب سایت مجموعه\nبیمارستان سورنا\nوب سایت مجموعه\nبیمارستان شهید شوریده\nوب سایت مجموعه\nبیمارستان مهرآیین لواسان\nوب سایت مجموعه\nبیمارستان محب مهر\nوب سایت مجموعه\nبیمارستان مرکز طبی کودکان\nوب سایت مجموعه\nبیمارستان نجمیه\nوب سایت مجموعه\nبیمارستان توس\nوب سایت مجموعه\nبیمارستان کودکان بهرامی\nوب سایت مجموعه\nبیمارستان بقیه الله اعظم\nوب سایت مجموعه\nبیمارستان چشم پزشکی دکتر جوادی\nوب سایت مجموعه\nبیمارستان پیامبران تهران\nوب سایت مجموعه\nمرکز جراحی فاطمه زهرا (س) شهرری\nوب سایت مجموعه\nبیمارستان بیستون کرمانشاه\nوب سایت مجموعه\nموسسه خیریه محک\nوب سایت مجموعه\nمرکز جراحی محدود نیاوران\nوب سایت مجموعه\nمرکز درمانی و جراحی درمان بهار\nوب سایت مجموعه\nبیمارستان شهید دکتر رهنمون\nوب سایت مجموعه\nبیمارستان ولیعصر تبریز\nوب سایت مجموعه\nبیمارستان میلاد اصفهان\nوب سایت مجموعه\nمرکز پزشکی آموزشی و درمانی مهدیه\nوب سایت مجموعه\nبیمارستان دکتر مسیح دانشوری\nوب سایت مجموعه\nبیمارستان مادران\nوب سایت مجموعه\nبیمارستان کودکان مفید\nوب سایت مجموعه\nبیمارستان فوق تخصصی غرضی اصفهان\nوب سایت مجموعه\nمرکز درمانی شهید چمران اصفهان\nوب سایت مجموعه\nبیمارستان بازرگانان\nوب سایت مجموعه\nبیمارستان ایرانشهر\nوب سایت مجموعه\nبیمارستان امید ارومیه\nوب سایت مجموعه\nمرکز آموزش درمانی افضلی پور کرمان\nوب سایت مجموعه\nبیمارستان آسیا\nوب سایت مجموعه\nبیمارستان آراد\nوب سایت مجموعه\nبیمارستان آپادانا\nوب سایت مجموعه\nبیمارستان سعدی\nوب سایت مجموعه\nبیمارستان میلاد\nوب سایت مجموعه\nبیمارستان موقوفه گودرز\nوب سایت مجموعه\nبیمارستان مادر و کودک غدیر\nوب سایت مجموعه\nبیمارستان عارفیان\nوب سایت مجموعه\nبیمارستان شهید محلاتی تبریز\nوب سایت مجموعه\nبیمارستان شهریار\nوب سایت مجموعه\nبیمارستان سیدالشهدا یزد\nوب سایت مجموعه\nمرکز آموزشی درمانی حضرت زینب\nوب سایت مجموعه\nبیمارستان دکتر مجیبیان یزد\nوب سایت مجموعه\nبیمارستان شهید چمران شیراز\nوب سایت مجموعه\nبیمارستان بهبود\nوب سایت مجموعه\nبیمارستان بعثت\nوب سایت مجموعه\nبیمارستان دکتر امامی\nوب سایت مجموعه\nمجتمع درمانی آزادی\nوب سایت مجموعه\nمرکزپزشکی پانزده خرداد\nوب سایت مجموعه\nبیمارستان آتیه\nوب سایت مجموعه\nبیمارستان تهران\nوب سایت مجموعه\nبیمارستان شمال\nوب سایت مجموعه\nبیمارستان پاسارگاد\nوب سایت مجموعه\nبیمارستان شفا ساری\nوب سایت مجموعه\nبیمارستان نیکان غرب\nوب سایت مجموعه\nبیمارستان آریا\nوب سایت مجموعه\nبیمارستان فوق تخصصی مهر اهواز\nوب سایت مجموعه\nایرانیان\nوب سایت مجموعه\nبیمارستان سید الشهدا\nوب سایت مجموعه\nبیمارستان امام خمینی کنگان\nوب سایت مجموعه\nبیمارستان سوانح و سوختگی گناوه\nوب سایت مجموعه\nبیمارستان امام حسین\nوب سایت مجموعه\nمرکز پزشکی سهند\nوب سایت مجموعه\nبیمارستان سلامت فردا\nوب سایت مجموعه\nبیمارستان بانک ملی\nوب سایت مجموعه\nبیمارستان مهرگان\nوب سایت مجموعه\nبیمارستان شهید هاشمی نژاد\nوب سایت مجموعه\nبیمارستان نور شهریار\nوب سایت مجموعه\nبیمارستان غیاثی\nوب سایت مجموعه\nپبیمارستان شهید صدوقی یزد\nوب سایت مجموعه\nبیمارستان دکتر میر\nوب سایت مجموعه\nمرکز آموزش درمانی نمازی\nوب سایت مجموعه\nکلینیک رازی\nوب سایت مجموعه\nدرمانگاه پوست و مو پری سیما\nوب سایت مجموعه\nبیمارستان امید\nوب سایت مجموعه\nبیمارستان شهید صدوقی اصفهان\nوب سایت مجموعه\nکلینیک شیان\nوب سایت مجموعه\nمرکز پزشکی حج و زیارت\nوب سایت مجموعه\nبیمارستان اقبال\nوب سایت مجموعه\nمرکز آموزشی درمانی امام خمینی\nوب سایت مجموعه\nبیمارستان شهید صادق گنجی براز جان\nوب سایت مجموعه\nبیمارستان تخصصی پارسا\nوب سایت مجموعه\nبیمارستان پاستورنو\nوب سایت مجموعه\nبیمارستان تهران پارس\nوب سایت مجموعه\nبیمارستان فوق تخصصی لاله\nوب سایت مجموعه\nبیمارستان فوق تخصصی صارم\nوب سایت مجموعه\nمرکز جراحی محدود شقایق\nوب سایت مجموعه\nبیمارستان علوی\nوب سایت مجموعه\nبیمارستان شهید مطهری\nوب سایت مجموعه\nبیمارستان فوق تخصصی شفا\nوب سایت مجموعه\nبیمارستان تریتا\nوب سایت مجموعه\nبیمارستان تخصصی و فوق تخصصی دنا\nوب سایت مجموعه\nبیمارستان بین المللی میلاد فردا\nوب سایت مجموعه\nبیمارستان مدنی کرج\nوب سایت مجموعه\nبیمارستان فوق تخصصی مدائن\nوب سایت مجموعه\nبیمارستان قلب الزهرا\nوب سایت مجموعه\nبیمارستان شهید دکتر فقیهی\nوب سایت مجموعه\nبیمارستان فوق تخصصی آبان\nوب سایت مجموعه\nبیمارستان ابن سینا\nوب سایت مجموعه\nبیمارستان البرز\nوب سایت مجموعه\nبیمارستان الغدیر\nوب سایت مجموعه\nکلینیک جراحی آلفا\nوب سایت مجموعه\nبیمارستان بهمن\nوب سایت مجموعه\nبیمارستان پارسیان\nوب سایت مجموعه\nمرکز پزشکی شهدا تجریش\nوب سایت مجموعه\nبیمارستان فوق تخصصی تخت جمشید\nوب سایت مجموعه\nبیمارستان امیرالمومنین\nوب سایت مجموعه\nبیمارستان دادگستری\nوب سایت مجموعه\nبیمارستان دی\nوب سایت مجموعه\nبیمارستان قلب و عروق شهید رجایی\nوب سایت مجموعه\nبیمارستان شهید رجایی کرج\nوب سایت مجموعه\nعرفان سلامت\nوب سایت مجموعه\nبیمارستان فوق تخصصی خاتم الانبیا\nوب سایت مجموعه\nبیمارستان کمالی کرج\nوب سایت مجموعه\nبیمارستان کیان\nوب سایت مجموعه\nهتل بیمارستان گاندی\nوب سایت مجموعه\nبیمارستان شهرام\nوب سایت مجموعه\nبیمارستان تخصصی شهید دکتر لواسانی\nوب سایت مجموعه\nبیمارستان عرفان نیایش\nوب سایت مجموعه\nبیمارستان عرفان\nوب سایت مجموعه\nبیمارستان فرمانیه\nوب سایت مجموعه\nبیمارستان مهراد\nوب سایت مجموعه\nبیمارستان تخصصی مهر\nوب سایت مجموعه\nبیمارستان مفرح\nوب سایت مجموعه\nکسرا\nوب سایت مجموعه\nبیمارستان امام خمینی\nوب سایت مجموعه\nبیمارستان نیکان\nوب سایت مجموعه\nبیمارستان تندیس\nوب سایت مجموعه\nبیمارستان فوق تخصصی نور افشار\nوب سایت مجموعه\nبیمارستان شهید مصطفی خمینی\nوب سایت مجموعه\nبیمارستان محب کوثر\nوب سایت مجموعه\nبیمارستان جماران\nوب سایت مجموعه\nموردی یافت نشد.\nخانواده سبز آبادیس\n۱٬۲۴۲ بیمارستان و ۴۲ مرکز جراحی روی نقشه و در جدول."
      },
      "keywords": "مشتریان ما خانواده سبز آبادیس لیست بیمارستان ها مراکز جراحی 1242 1284 استان ها صفحه مشتریان ما و خانواده سبز آبادیس (نقشه ۱٬۲۸۴ بیمارستان و مرکز جراحی در ۳۱ استان کشور)"
    },
    {
      "id": "site-news-archive",
      "section": "company",
      "url": {
        "fa": "/news/",
        "en": "/en/latest-news/"
      },
      "text": {
        "fa": "فهرست کامل همه 102 خبر و رویداد رسمی شرکت دانش‌بنیان مخازن طبی آبادیس (صفحه /news/):\n• گزارش تصویری از حضور آبادیس در ایران هلث 1398 (/news/1001/)\n• شرکت مخازن طبی آبادیس دانش بنیان شد! (/news/10182/)\n• حضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401 (/news/10187/)\n• مصاحبه تیم آبادیس در ایران هلث ۹۸ (/news/1022/)\n• مصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸ (/news/1029/)\n• بازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398 (/news/1036/)\n• مصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس (/news/1056/)\n• رو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت (/news/10707/)\n• حضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401 (/news/10719/)\n• قرعه کشی بزرگ روز پرستار ۹۸ آبادیس (/news/1122/)\n• برندگان قرعه کشی روز پرستار سال ۹۸ (/news/1124/)\n• حضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401 (/news/11453/)\n• رونمایی از محصول جدید آبادیس در حوزه فیلتراسیون (/news/11467/)\n• طراحی جدیدی از اکسسوری‌های آبادیس (/news/11498/)\n• فعالیت های آبادیس در بحران کرونا (/news/1162/)\n• رونمایی آبادیس از کیسه ساکشن با فیلتر مکانیکی (/news/12626/)\n• دعوت نامه حضور در کنگره کنترل عفونت 1401 (/news/13234/)\n• گزارش کنگره کنترل عفونت 1401 (/news/13840/)\n• انتخاب آبادیس به عنوان فعال‌ترین شرکت تجهیزات پزشکی (/news/14506/)\n• بیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402 (/news/14748/)\n• دیدار معاونت بازرگانی آبادیس با مدیران اتاق بازرگانی عمان (/news/14844/)\n• حضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398 (/news/14895/)\n• حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان (/news/14923/)\n• آغاز سال تحصیلی 1402در آبادیس (/news/15009/)\n• گزارش حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان 2023 (/news/15027/)\n• لزوم استفاده از کیسه ساکشن یکبار مصرف اثبات شد! (/news/15101/)\n• انتشار و چاپ مقاله آبادیس در ژورنال ISI (/news/15123/)\n• مراسم نکوداشت پروفسور ولی الله محرابی (/news/15300/)\n• دعوت نامه آبادیس در یازدهمین کنگره کنترل عفونت (/news/15358/)\n• روز پرستار سال 1402 آبادیس (/news/15479/)\n• گزارش کنگره کنترل عفونت ۱۴۰۲ (/news/15495/)\n• حضور آبادیس در دومین نمایشگاه سلامت بنیان (/news/15799/)\n• گزارش حضور آبادیس در دومین نمایشگاه سلامت بنیان (/news/15833/)\n• نجات زاگرس،‌مسئولیت اجتماعی آبادیس (/news/16094/)\n• مصاحبه شرکت پیام گستر با مدیران آبادیس (/news/16121/)\n• گزارش کنگره کنترل عفونت ۱۳۹۷ (/news/16162/)\n• نظرسنجی آبادیس از ایران هلث 1403 (/news/16198/)\n• مجمع عمومی عادی سالیانه انجمن آمدال (/news/16300/)\n• مجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران (/news/16311/)\n• جلسات مدیران آبادیس با رؤسای بیمارستان‌های ایران (/news/16638/)\n• نظرسنجی آبادیس از ایران مد ۱۴۰۳ (/news/16880/)\n• روز پرستار سال 1403 آبادیس (/news/16906/)\n• دعوت نامه آبادیس از دوازدهمین کنگره کنترل عفونت (/news/16916/)\n• حضور آبادیس در کنگره بین المللی ایران کلین 1403 (/news/16921/)\n• جلسه همفکری جهت بهبود کنگره کنترل عفونت در آمدال (/news/17014/)\n• گفت‌وگوی تیترکوتاه با مدیرعامل شرکت مخازن طبی آبادیس درباره نمایشگاه ایران کلین (/news/17024/)\n• حمایت آبادیس از کارزار مطالبات معوق تجهیزات پزشکی (/news/17068/)\n• گزارش حضور آبادیس در کنگره کنترل عفونت ۱۴۰۳ (/news/17077/)\n• گفت‌وگوی سرکار خانم دکتر محرز درباره نمایشگاه ایران کلین (/news/17128/)\n• گزارش حضور شرکت مخازن طبی آبادیس در ایران کلین ۲۰۲۵ (/news/17173/)\n• مجمع و انتخابات انجمن آمدال (/news/17194/)\n• مصاحبه مدیران آبادیس با گروه تمپا (/news/17214/)\n• نظرات دکتر رئیسی معاون وزارت بهداشت در خصوص کیسه ساکشن یکبار مصرف: پیشگیری بهتر از درمان (/news/17277/)\n• حفاظت از محیط زیست و کنترل عفونت؛ دستاوردهای آبادیس در مصاحبه با صداوسیما (/news/17283/)\n• چالش‌های مالی در صنعت تجهیزات پزشکی؛ رئیس هیئت مدیره آبادیس از مشکلات می‌گوید (/news/17291/)\n• انتخابات اتحادیه بازرگانان تجهیزات پزشکی ایران (/news/17297/)\n• دکتر محمدنژاد: وسایل یکبار مصرف، راهکار اصلی کاهش عفونت بیمارستانی (/news/17302/)\n• هزار درخت بلوط، هزار امید برای نجات زاگرس (/news/17448/)\n• معرفی کدینگ محصولات آبادیس (/news/17663/)\n• تحلیل کیفی نمایشگاه‌های ایران مد و ایران هلث 1403 (/news/17688/)\n• برای زندگی ایستاده‌ایم؛ ارسال ۸ خاور تجهیزات پزشکی در سه روز اول جنگ (/news/17738/)\n• مذاکرات بین المللی آبادیس در ایران هلث 1404 (/news/17760/)\n• صرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبادیس (/news/17912/)\n• انتشار مقاله مخازن طبی آبادیس در Medium (/news/17929/)\n• بازخورد کار آماری آبادیس درباره نمایشگاه‌های ایران هلث و ایرانمد ۱۴۰۳ در سایت خبری تمپا (/news/17970/)\n• آبادیس واسط همکاری نمایشگاه ایران‌مد و بلوط دالاهو (/news/18088/)\n• گفت‌وگوی مدیرعامل شرکت دانش‌بنیان آبادیس در برنامه «تا ثریا» رادیو سلامت (/news/18108/)\n• گفت‌وگوی کامل رادیو سلامت با مدیرعامل آبادیس در برنامه «تا ثریا» (/news/18112/)\n• بررسی سرمایه های انسانی در آبادیس (/news/18140/)\n• دعوت به نشست تخصصی تولید پایدار در شرایط بحرانی و نوسانات ارزی (/news/18169/)\n• اولین گزارش اقدامات توسعه پایدار آبادیس منتشر شد (/news/18195/)\n• سومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد (/news/18205/)\n• برگزاری مجمع عمومی عادی انجمن شرکت‌های مهندسی پزشکی در نمایشگاه ایران‌مد (/news/18210/)\n• مجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار شد (/news/18213/)\n• مجمع اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران برگزار شد (/news/18217/)\n• گرامیداشت روز پرستار سال ۱۴۰۴ (/news/18235/)\n• مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس حکمرانی سبز ارائه شد (/news/18415/)\n• وبینار آموزشی “نقش هوش مصنوعی و هوش تجاری در صنعت تجهیزات پزشکی” برگزار می‌شود (/news/18446/)\n• چرا «مخازن طبی آبادیس» در هیچ‌یک از نمایشگاه‌ها و کنگره‌های سال ۱۴۰۴ حضور پیدا نکرد؟ (/news/18474/)\n• انتشار کتاب «تاریخ شفاهی صنعت تجهیزات پزشکی ایران» (/news/18478/)\n• مصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده» (/news/18537/)\n• پروانه بهره برداری جدید آبادیس صادر گردید (/news/18554/)\n• انتشار مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس بین‌المللی (/news/18586/)\n• آبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز توقف (/news/18693/)\n• اعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی (/news/18779/)\n• آغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد (/news/18804/)\n• ۱۷ مرداد؛ روز خبرنگار گرامی باد (/news/18810/)\n• آبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد (/news/19204/)\n• استخدام کارشناس فروش در شرکت دانش‌بنیان مخازن طبی آبادیس (/news/19271/)\n• آبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجاری شد (/news/19280/)\n• آبادیس اجرای بازاریابی نسل چهارم و پنجم را تکمیل کرد (/news/19284/)\n• اخذ گواهی CE اتحادیه اروپا (/news/3524/)\n• محصولات جدید آبادیس رونمایی شد (/news/3704/)\n• رونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون (/news/4968/)\n• گزارش نمایشگاه بین المللی ایران هلث 1397 (/news/535/)\n• برندگان روز پرستار سال ۱۴۰۰ آبادیس (/news/5985/)\n• مصاحبه مدیران مخازن طبی آبادیس با مدیرنس (/news/6708/)\n• مصاحبه مدیران آبادیس با خبرگزاری فارس (/news/8008/)\n• دعوت نامه نمایشگاه ایران هلث 1401 (/news/9013/)\n• مصاحبه مدیران آبادیس با خبرگزاری اخبار رسمی (/news/9036/)\n• گزارش نمایشگاه ایران هلث 1401 (/news/9354/)\n• رونمایی از فیکسر لوله تراشه آبادیس (/news/994/)"
      },
      "keywords": "اخبار آخرین اخبار آرشیو کامل اخبار رویدادهای آبادیس نمایشگاه ایران هلث ایران مد کنگره کنترل عفونت"
    },
    {
      "id": "site-articles-archive",
      "section": "academy",
      "url": {
        "fa": "/articles/",
        "en": "/en/blog/"
      },
      "text": {
        "fa": "فهرست کامل همه 112 مقاله علمی و تخصصی وب‌سایت مخازن طبی آبادیس (صفحه /articles/):\n• دستگاه ساکشن در کنار پزشکان، مبارزهای درمانی هستند (/articles/1041/)\n• انواع دستگاه ساکشن (/articles/1050/)\n• چگونه کرونا را از سرماخوردگی و آنفلوانزا تشخیص دهیم؟ (/articles/1133/)\n• تاریخچه و نکات بهداشتی مهم در پیشگیری و کنترل ویروس کرونا ۲۰۱۹ (/articles/1140/)\n• مخزن ساکشن چیست و انواع آن | شرکت تجهیزات پزشکی مخازن طبی آبادیس (/articles/11455/)\n• بهبود اثرات زیست محیطی با استفاده از کیسه ساکشن یکبار مصرف (/articles/14956/)\n• باتل ساکشن یکبار مصرف در ایران: آیا مقرون به صرفه است؟ (/articles/15088/)\n• مقایسه‌ی‌ نانو-واکسن ها و واکسن های بر پایه‌ی mRNA در پیش گیری و کنترل مقاومت میکروبی (/articles/15731/)\n• بررسی آلودگی های قارچی به ويژه عوامل موكورال (قارچ سياه) در هوای بخش های بستری بيماران مبتلا به كرونا در شهر مشهد در سال 1400 (/articles/15748/)\n• دستورالعمل اجرایی نحوه ضدعفونی ابزار و تجهيزات پزشكی (/articles/15757/)\n• بررسی علل ایجاد پریتونیت در بخش دیالیز صفاقی مرکز آموزشی درمانی الزهرا (س) (/articles/15766/)\n• نظام مراقبت عفونت های بیمارستانی و پیشگیری و کنترل عفونت های ناشی از ارایه خدمات سلامت (/articles/15774/)\n• لوله ساکشن (ساکشن تیوب) چیست؟ (/articles/15884/)\n• پروتکل جامع فرآیند ضد عفونی با نور فرابنفش UVC (/articles/15898/)\n• سیستم شستشوی بیمار و ضدعفونی‌کننده تجھیزات با استفاده از سیستم ونتوری (/articles/16051/)\n• آشنایی با اتحادیه‌ها و تشکل‌های تجهیزات پزشکی (/articles/16135/)\n• الگوی مقاومت آنتی بیوتیکی باکتری‌های جدا شده از عفونت های بیمارستانی (/articles/16170/)\n• اجرا و رعایت توصیه نامه های بهداشتی ارائه خدمات دندانپزشکی در زمان پاندمی کووید ۱۹ (/articles/16173/)\n• فیلترهای متخلخل در صنعت پزشکی (/articles/16208/)\n• بررسی مشكلات استفاده از وسايل حفاظت فردى در كادر درمانی بيمارستان دكتر مسيح دانشورى (/articles/16244/)\n• ارزيابي و تحليل مواجهات شغلی کادر درمانی بيمارستان حجت كوه كمری مرند در 6 ماهه اول 1402 (/articles/16273/)\n• رسیور پزشکی چیست؟ (/articles/16317/)\n• حذف آنتی‌بیوتیک ونکومایسین با استفاده از روش فتوکاتالیستی (/articles/16340/)\n• کلاس خطر تجهیزات پزشکی چیست ؟ (/articles/16394/)\n• بررسی فراوانی پنومونی ناشی از ونتیلاتور به تفکیک نوع میکروارگانیسم در بخش‌های مراقبت‌های ویژه مرکز آموزشی درمانی شهید باهنر کرمان (/articles/16419/)\n• میزان دانش مراقبت در پیشگیری و کنترل پنومونی ناشی از ونتیلاتور پرستاران ICU مراکز آموزشی درمانی و بیمارستان‌های گیلان در سال 1402 (/articles/16427/)\n• رسانه ها در صنعت سلامت، دارو و تجهیزات پزشکی (/articles/16430/)\n• پودر جاذب در صنعت تجهیزات پزشکی (/articles/16437/)\n• مديريت پسماند هاى عفونی بيمارستان (/articles/16445/)\n• طراحی و اجرای دستورالعمل مدیریت مصرف ونکومایسین در بخش ارتوپدی (/articles/16452/)\n• فیلم PVA در صنعت تجهیزات پزشکی (/articles/16714/)\n• بررسی شاخص‌های میکروبی و شیمیایی آب ورودی به دستگاه همودیالیز در بیمارستان امام رضا (ع) مشهد (/articles/16727/)\n• بررسی میزان رعایت بهداشت دست کارکنان درمانی در بیمارستان تأمین اجتماعی زاهدان درسال ۱۴۰۲ (/articles/16744/)\n• معرفی سایت های اینترنتی خرید آنلاین تجهیزات پزشکی (/articles/16752/)\n• ایزو در صنعت تجهیزات پزشکی (/articles/16765/)\n• ارزیابی مقایسه‌ای مدیریت مصرف آنتی بیوتیک‌های پرهزینه در ۶ ماهه اول سال ۱۴۰۱ و ۱۴۰۲ (/articles/16786/)\n• وسایل‌ یکبار مصرف پزشکی‌ و استانداردهای‌ فرآوری‌ مجدد ایمن‌ و پایداری‌ در محیط‌های‌ بهداشتی‌ (/articles/16791/)\n• برترین شرکت‌های تجهیزات پزشکی جهان براساس نوآوری در سال ۲۰۲۴ (/articles/16798/)\n• منسوجات پزشکی چیست؟ (/articles/16804/)\n• تبعیت از دستورالعمل های پیشگیری کننده از انتقال کووید-19 در اتاق عمل (/articles/16849/)\n• ارتقا فرايند بیولوژيک تصفیه خانه فاضلاب بیمارستان خیريه غیاثی (/articles/16856/)\n• فیلتر متخلخل و انواع آن (فلزی ،پلیمری،PTFE) (/articles/16870/)\n• کنترل عفونت در دندانپزشکی (/articles/16927/)\n• تجهیزات و ملزومات پزشکی (/articles/17000/)\n• شاخص‌های کنترل عفونت بیمارستانی (/articles/17226/)\n• شرکت‌های دانش‌بنیان در صنعت تجهیزات پزشکی ایران (/articles/17269/)\n• صرفه‌جویی در مصرف آب با کیسه‌های ساکشن یکبار مصرف آبادیس (/articles/17305/)\n• تجهیزات پزشکی مصرفی و ملزومات پزشکی مصرفی (/articles/17402/)\n• فینگرتیپ (رابط ساکشن) چیست؟ (/articles/17425/)\n• دستاوردهای شرکت مخازن طبی آبادیس در توسعه کیسه ساکشن یکبار مصرف (/articles/17431/)\n• معرفی رشته مهندسی پزشکی (/articles/17488/)\n• توسعه پایدار در تجهیزات پزشکی؛ گامی به‌سوی حفظ محیط زیست (/articles/17496/)\n• معرفی رشته پرستاری | بازار کار، دانشگاه‌ها، مهاجرت (/articles/17551/)\n• محصولات و تجهیزات پزشکی پلیمری (/articles/17561/)\n• چرا کیسه ساکشن یکبار مصرف می‌تواند جان بیماران را نجات دهد؟ (/articles/17588/)\n• اولین گزارش توسعه پایدار شرکت دانش‌بنیان مخازن طبی آبادیس تا پایان سال ۱۴۰۳ (/articles/17605/)\n• طبقه بندی تجهیزات پزشکی T1 تا T4 و فرصت‌های تولید داخل (/articles/17748/)\n• لیبل اصالت در تجهیزات پزشکی (/articles/17756/)\n• کاربرد PVC مدیکال گرید در تولید لوله ساکشن (/articles/17781/)\n• نحوه شست و شوی مخازن ساکشن ثابت و مدیریت ایمن کیسه‌های ساکشن یکبار مصرف در مراکز درمانی (/articles/17796/)\n• استانداردهای موجود در تولید کیسه ساکشن یکبار مصرف (/articles/17936/)\n• استانداردهای موجود در تولید ساکشن تیوب پزشکی (/articles/17949/)\n• کیسه ساکشن یکبار مصرف استریل چیست؟ (/articles/17992/)\n• فیلترهای آبادیس؛ حداکثر ایمنی در کنترل عفونت در سیستم‌های ساکشن بیمارستانی‎ (/articles/18409/)\n• نقش صنایع دانش‌بنیان در تحقق حکمرانی سبز (/articles/18410/)\n• رویدادها و نمایشگاه‌های حوزه سلامت و تجهیزات پزشکی ایران (/articles/18499/)\n• فیکسر لوله تراشه؛ ایمنی بیشتر، مراقبت آسان‌تر (/articles/18529/)\n• ساکشن پرتابل آمبولانسی و اهمیت استفاده از مخازن و کیسه‌های ساکشن یکبار مصرف استاندارد (/articles/18540/)\n• نمایشگاه‌های تجهیزات پزشکی جهان (/articles/18568/)\n• طراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی: مطالعه موردی آبادیس (/articles/18578/)\n• ویروس هانتا چیست؟ (/articles/18597/)\n• نقش کیسه ساکشن یک‌بارمصرف در کاهش خطر انتقال هانتاویروس در مراکز درمانی (/articles/18609/)\n• ساکشن دیواری چیست؟ (/articles/18681/)\n• 20 ژورنال معتبر تجهیزات پزشکی (/articles/18699/)\n• ساکشن مرکزی یا ساکشن پرتابل؟ راهنمای جامع انتخاب سیستم ساکشن برای مراکز درمانی (/articles/18736/)\n• نقش کیسه ساکشن یکبار مصرف در مدیریت پسماند عفونی بیمارستانی (/articles/18758/)\n• چست تیوب چیست؟ (/articles/18761/)\n• فیلتر آنتی‌باکتریال و فیلتر هیدروفوبیک چیست؟ (/articles/18768/)\n• اکستنشن تیوب چیست؟ (/articles/18772/)\n• قیمت کیسه ساکشن یکبار مصرف؛ هر آنچه مدیران خرید مراکز درمانی باید بدانند (/articles/18786/)\n• سوند نلاتون چیست؟ (/articles/18793/)\n• راهنمای خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی (/articles/18814/)\n• لوله هوا (ایروی) چیست؟ (/articles/18824/)\n• دستگاه تزریق چربی چیست؟ (/articles/18883/)\n• راهنمای نصب مخازن (/articles/2615/)\n• کنترل عفونت بیمارستانی در دوران پسا کرونا (/articles/3341/)\n• خطرات ناشی از استفاده مخزن های ساکشن دائم (/articles/3404/)\n• اصول و مبانی کنترل عفونت های بیمارستانی (/articles/3489/)\n• اصول و مبانی کنترل عفونت های بیمارستانی ( قسمت2) (/articles/3691/)\n• پیشگیری و کنترل عفونت‌ های بیمارستانی (/articles/382/)\n• کیسه ساکشن یکبار مصرف (/articles/393/)\n• مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت اول) (/articles/452/)\n• مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت سوم) (/articles/467/)\n• گیره T شکل (/articles/516/)\n• زباله های بیمارستانی (/articles/6370/)\n• استفاده از تجهیزات و محصولات بیمارستانی با کیفیت (/articles/709/)\n• انواع عفونت‌های بیمارستانی (/articles/713/)\n• معرفی متداول ترین پاتوژن ها | تعریف پاتوژن (/articles/716/)\n• تعریف عفونت های بیمارستانی و انواع آن (/articles/719/)\n• معرفی کیسه ساکشن یکبارمصرف (/articles/738/)\n• مبارزه با خطرات ناشی از عفونت (کنترل عفونت) با مدیریت هوشمند پسماند مایعات (/articles/7439/)\n• زباله های پلاستیکی معضل قدیمی و افزایشی بهداشت جهانی (/articles/7451/)\n• کیسه ساکشن چیست؟ تمامی اطلاعات در رابطه با کیسه ساکشن (/articles/7643/)\n• معرفی سایت‌های معتبر مهندسی پزشکی (/articles/773/)\n• رگولاتور ساکشن چیست؟ نحوه کارکرد و ویژگی‌های آن (/articles/7890/)\n• انواع فیلترهای کیسه ساکشن به همراه توضیحات و کاربردهای آن‌ها (/articles/7930/)\n• فیکسر - نگهدارنده لوله تراشه (/articles/910/)\n• کیسه‌ هاى یکبار مصرف ساکشن (/articles/945/)\n• کنترل عفونت در بیمارستان (/articles/9724/)\n• پسماندهای عفونی بیمارستانی (/articles/9920/)\n• تصفیه فاضلاب بیمارستانی با استفاده از فناوری­های نوظهور که باید بشناسید (/articles/9939/)\n• امحا زباله های بیمارستانی مهم ترین مسائل مربوط به مدیریت پسماندها (/articles/9953/)"
      },
      "keywords": "مقالات لیست کامل مقالات علمی آموزشی کنترل عفونت بیمارستانی تجهیزات پزشکی"
    },
    {
      "id": "page-home-full",
      "section": "company",
      "url": {
        "fa": "/"
      },
      "text": {
        "fa": "صفحه اصلی وب‌سایت شرکت دانش‌بنیان مخازن طبی آبادیس (/):\nشرکت دانش‌بنیان مخازن طبی آبادیس\nدرباره ما بیشتر بدانید...\nپس از سال ها برنامه ریزی و ادامه دادن جریان ایجاد شده و با پویایی و تغییرات سیستم مدیریتی در سال ۲۰۱۷ شرکت دانش بنیان مخازن طبی آبادیس را بنا نهادیم تا هم تولید کیسه ساکشن یکبار مصرف آبادیس را آغاز کنیم و هم با اهداف خود در حوزه کنترل عفونت بیمارستانی و تجهیزات پزشکی گام های محکم تری برداریم ؛ و فهمیدیم که ما برای اثر گذاری آمده ایم…\nدریافت کاتالوگ\nدرخواست قیمت / همکاری صادراتی\nآشنایی با ما\nدرباره مجموعه دانش بنیان آبادیس بیشتر بدانید ...\nشرکت دانش‌بنیان مخازن طبی آبادیس با تکیه بر دانش روز و ارائه محصولات و راهکارهای نوآورانه در مدیریت سیالات و زباله‌های عفونی بیمارستانی، گام‌های موثری در راستای کنترل عفونت‌های بیمارستانی و دستیابی به توسعه پایدار برداشته است. هدف ما اثرگذاری واقعی در بهبود سلامت مراکز درمانی و حفاظت از محیط زیست است.\nاهداف ما:\n۱. مدیریت بهینه زباله‌های عفونی و مایع بیمارستانی\n۲. کاهش و کنترل عفونت‌های ناشی از زباله‌ها و سیالات بیمارستانی\n۳. فرهنگ‌سازی برای استفاده حداکثری از راهکارها و محصولات ما در مراکز درمانی و بیمارستان‌ها\nبیشتر بخوانید ←\nجای ویدیوی معرفی آبادیس (فایل ویدیو در انتظار)\nما به اندازه یک سرانگشت اثر می‌گذاریم،\nبه شما\nبه طبیعت\nبه جهان\nاثر آبادیس، همین حالا\n۰\nلیتر آب صرفه‌جویی‌شده از ابتدای سال ۱۴۰۵ (تخمینی)\n۱٬۲۸۴\nمرکز درمانی\nتعداد مشتری فعال\n۱۱٬۱۱۲\nنفر\nتعداد کاربر\n۹۸.۹۹\nدرصد\nمیزان رضایت مشتریان\n۰.۰۰۱۸\nدرصد\nمیزان خرابی محصول\nچرا آبادیس؟\nارزش افزوده‌های کیسه ساکشن یکبار مصرف\n۵ میلیون\nظرفیت تولید سالانه کیسه ساکشن یکبارمصرف\n۹۸.۹۹٪\nمیزان رضایت مشتریان\n۰.۰۰۱۸٪\nمیزان خرابی محصول\nکاهش هزینه‌ها\nکاهش هزینه‌های مربوط به مواد شست‌و‌شو، مصرف آب، برق و منابع انسانی\nکاهش هزینه‌ها\nکاهش هزینه‌های مربوط به مواد شست‌و‌شو، مصرف آب، برق و منابع انسانی\nمدیریت زباله‌های بیمارستانی و عفونی\nباعث جمع‌آوری بهتر زباله‌های مایع و عفونی می‌گردد.\nبازیافت پذیر\nباعث کاهش حجم زباله‌های بیمارستانی و حفظ محیط‌زیست می‌گردد.\nاستفاده آسان\nحذف فعالیت‌های مربوط به شست‌و‌شوی مخازن و استفاده راحت برای جمع‌آوری ضایعات حین عمل\nکارخانه دانش‌بنیان تجهیزات پزشکی آبادیس در سال ۱۳۹۷ با بهره‌گیری از پیشرفته‌ترین تجهیزات و ماشین‌آلات و با همکاری نیروهای متخصص راه‌اندازی شد. این کارخانه با ظرفیت تولید سالانه ۵ میلیون کیسه ساکشن یکبارمصرف، به‌عنوان بزرگ‌ترین تولیدکننده این محصولات در منطقه خاورمیانه شناخته می‌شود.\nکاهش هزینه ها\nارائه محصولات با کیفیت\nارتباط مستمر آبادیس با مراکز درمانی\nارسال رایگان\nتحویل در کوتاه ترین زمان ممکن\nراهکار و محصول\nاز محصولات تخصصی ساکشن تا راهکارهای نوآورانه برای مراقبت ایمن‌تر و کارآمدتر\nمحصولات، راهکارها، کاربردها و نوآوری\n— فلسفه راهکارها\nبر اساس محصول\nبر اساس راهکار\nکیسه‌های ساکشن\nمدل‌های ۱، ۲ و ۳ لیتری\nساکشن تیوب\nلوله‌ها و رابط‌های ساکشن\nفیلترها\nانواع فیلترهای حفاظتی\nمخازن\nمخازن و سیستم‌های دیواری\nپایه و نگهدارنده\nترولی، پایه و گیره‌ها\nاتصالات\nکانکتورها، رگولاتورها و شیرها\nسایر محصولات\nرسیور و محصولات تخصصی مرتبط\nفعال\nمدیریت مایعات و ترشحات\nجمع‌آوری ایمن و کارآمد مایعات بیمارستانی\nفعال\nسیستم‌های ساکشن بیمارستانی\nراهکارهای ثابت، دیواری و پرتابل\nفعال\nکنترل آلودگی و حفاظت از سیستم ساکشن\nفیلتراسیون و حفاظت از مدار وکیوم\nفعال\nایمنی و مراقبت از راه هوایی\nمحصولات تخصصی مراقبت از بیمار\nفعال\nمراقبت‌های ویژه و بیهوشی\nICU با ساکشن دیواری\nفعال\nکارایی اتاق عمل\nپکیج اتاق عمل پرتابل\nآینده / در حال توسعه\nکنترل آلودگی و مدیریت پسماند\nفناوری مواد و محصولات آینده\nمشاهده محصولات ←\nمشاهده همه راهکارها ←\nمحاسبه‌گر صرفه‌جویی\nنجات زاگرس\nمقاله و اخبار\nآخرین اخبار\nمقالات\nخبر\n۱ مهر ۱۴۰۵\nاستخدام کارشناس فروش در شرکت دانش‌بنیان مخازن طبی آبادیس\nشرکت دانش‌بنیان مخازن طبی آبادیس برای تکمیل تیم فروش خود از علاقه‌مندان به فعالیت در حوزه تجهیزات پزشکی دعوت به همکاری می‌کند. اگر در برقراری ارتباط با مشتریان و پیگیری امور فروش توانمند هست…\nادامه مطلب ←\nخبر\n۱۴ شهریور ۱۴۰۵\nآبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد\nشرکت دانش‌بنیان مخازن طبی آبادیس، در پاسخ به فراخوان انجمن صنفی کارفرمایی تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی، مجموعه‌ای جامع از پیشنهادهای اص…\nادامه مطلب ←\nخبر\n۱۷ مرداد ۱۴۰۵\n۱۷ مرداد؛ روز خبرنگار گرامی باد\nخبرنگاران، روایتگران آگاهی و حقیقت‌اند؛ کسانی که با مسئولیت‌پذیری، دقت و تعهد، پلی میان واقعیت‌های جامعه و افکار عمومی می‌سازند. شرکت مخازن طبی آبادیس ضمن تبریک ۱۷ مرداد، روز خبرنگار، از تلا…\nادامه مطلب ←\nخبر\n۱۵ مرداد ۱۴۰۵\nآغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد\nدر پی حادثه ناشی از انفجار مخزن تینر در شهرک صنعتی شمس‌آباد، با وجود تعطیلی کارخانه، تیم مدیریت آبادیس در همان ساعات اولیه در محل حاضر شد و فرآیند ارزیابی دقیق خسارات را آغاز کرد. پس از برآو…\nادامه مطلب ←\nخبر\n۳۱ تیر ۱۴۰۵\nاعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی\nشرکت مخازن طبی آبادیس همواره بر این باور بوده است که تشکل‌های صنفی، زمانی می‌توانند نقش واقعی خود را ایفا کنند که بر پایه شفافیت، پاسخگویی، استقلال، دفاع از منافع تولیدکنندگان و تحول مستمر ا…\nادامه مطلب ←\nخبر\n۲۰ فروردین ۱۴۰۵\nآبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز توقف\n«تولید، پخش و خدمت‌رسانی ۱۰۰ درصدی آبادیس به مراکز درمانی کشور با همراهی مثال‌زدنی کارکنان و شبکه توزیع در سراسر ایران» در روزهایی که کشور با شرایط ویژه و نگرانی‌های ناشی از جنگ رمضان روبه‌ر…\nادامه مطلب ←\nمقاله\n۲۹ مرداد ۱۴۰۵\nدستگاه تزریق چربی چیست؟\nچکیده دستگاه تزریق چربی عنوانی عمومی برای سامانه‌ای است که چربی برداشت‌شده در جریان لیپوساکشن را جمع‌آوری کرده و پس از آماده‌سازی، به کمک پمپ و از طریق یک مسیر کنترل‌شده به کانولای تزریق منت…\nادامه مطلب ←\nمقاله\n۱۸ مرداد ۱۴۰۵\nلوله هوا (ایروی) چیست؟\nلوله هوا (ایروی) چیست؟ راهنمای انتخاب سایز و استفاده ایمن در مراکز درمانی حفظ باز بودن راه هوایی یکی از نخستین اولویت‌ها در مراقبت از بیماران بدحال، بیهوش یا دچار کاهش سطح هوشیاری است. در چن…\nادامه مطلب ←\nمقاله\n۷ مرداد ۱۴۰۵\nراهنمای خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی\nچکیده کیسه ساکشن یکبار مصرف یکی از تجهیزات مهم برای جمع‌آوری ترشحات، خون و سایر مایعات بدن در بیمارستان‌ها و مراکز درمانی است. انتخاب درست این محصول می‌تواند به کاهش تماس کادر درمان با ترشحا…\nادامه مطلب ←\nمقاله\n۵ مرداد ۱۴۰۵\nسوند نلاتون چیست؟\nمقدمه تخلیه ایمن و مؤثر ادرار یکی از مهم‌ترین اقدامات در مراقبت از بسیاری از بیماران بستری و سرپایی است. در شرایطی مانند احتباس ادرار، برخی بیماری‌های نورولوژیک، آسیب‌ها"
      },
      "keywords": "صفحه اصلی خانه آبادیس چرا آبادیس آمار اثرگذاری صفحه اصلی وب‌سایت شرکت دانش‌بنیان مخازن طبی آبادیس"
    },
    {
      "id": "page-about-full",
      "section": "company",
      "url": {
        "fa": "/about/"
      },
      "text": {
        "fa": "صفحه آشنایی با ما (درباره ما) — مأموریت، چشم‌انداز، اهداف، ارزش‌ها، چرا آبادیس و گواهینامه‌ها (/about/):\nخانه\n› آشنایی با ما\nآشنایی با\nآبادیس\nما به اندازه یک سرانگشت اثر می‌گذاریم،\nبه شما\nبه طبیعت\nبه جهان\nدرباره ما بیشتر بدانید...\nشرکت دانش‌بنیان مخازن طبی آبادیس با نگاهی علمی، نوآورانه و دغدغه‌مند در صنعت تجهیزات پزشکی فعالیت می‌کند و به‌عنوان مجموعه‌ای پیشگام و پیشرو در تولید محصولات تخصصی کنترل عفونت، گام‌های مؤثری در ارتقای بهداشت، ایمنی و بهره‌وری مراکز درمانی برداشته است.\nآبادیس با تکیه بر دانش مهندسی، فناوری‌های نوین و شناخت نیازهای مراکز درمانی، مسیر خود را از تولید یک محصول موفق آغاز کرده و امروز با رویکردی راهکارمحور، به‌سوی توسعه مجموعه‌ای از راهکارهای تخصصی برای مراقبت ایمن‌تر و کارآمدتر حرکت می‌کند.\nماموریت\nماموریت ما\nمأموریت آبادیس، ارائه راهکارها و محصولات تخصصی برای مدیریت بهینه مایعات و ترشحات، مدیریت هوشمند و بهینه ضایعات و زباله‌های بیمارستانی، کمک به جلوگیری از انتشار عفونت‌ها و ارتقای ایمنی و کارایی مراکز درمانی است.\nآبادیس با نگاهی علمی و بهره‌گیری از فناوری‌های پیشرفته، نوآوری مستمر، مدیریت هوشمند و سرمایه انسانی متخصص، توسعه راهکارهای پایدار را با هدف حفاظت از سلامت بیماران و کادر درمان، کاهش هزینه‌های عملیاتی، صرفه‌جویی در منابع و حفاظت از محیط زیست دنبال می‌کند.\nچشم‌انداز\nچشم‌انداز ما\nچشم‌انداز آبادیس، حفظ جایگاه پیشگام و پیشرو در صنعت تجهیزات پزشکی ایران و تبدیل‌شدن به یکی از توسعه‌دهندگان برجسته راهکارهای تخصصی مراقبت بیمارستانی در بازارهای منطقه‌ای و بین‌المللی است.\nآبادیس در پنج‌ساله سوم رشد و توسعه خود، حرکت از یک محصول موفق به مجموعه‌ای از راهکارهای تخصصی را بر پایه سه محور راهبردی دنبال می‌کند:\nتوسعه بازار و صادرات\n— حفظ و گسترش جایگاه پیشرو در سیستم‌های ساکشن، تکمیل سبد محصولات و توسعه بازارهای بین‌المللی.\nتوسعه محصولات تخصصی\n— طراحی و تجاری‌سازی محصولات جدید در حوزه ایمنی و مراقبت از راه هوایی، از جمله مسواک ساکشن، فیکسر لوله تراشه و تجهیزات مرتبط.\nتوسعه فناوری‌های آینده\n— تبدیل تحقیقات حوزه فناوری مواد و\nPVA\nبه راهکارهای عملیاتی و محصولات نوین در کنترل آلودگی و مدیریت پسماند.\nآینده آبادیس بر پیوند دانش، نوآوری، مدیریت هوشمند و توسعه پایدار استوار است؛ آینده‌ای که در آن رشد کسب‌وکار با اثرگذاری واقعی بر سلامت انسان و محیط زیست همراه خواهد بود.\nاهداف\nاهداف ما\nآبادیس با نگاه علمی، مدیریت هوشمند، کیفیت بالا و نوآوری مستمر، اهداف خود را بر پایه رشد پایدار، توسعه فناوری و اثرگذاری واقعی دنبال می‌کند.\nرهبری بازار و صادرات\n— حفظ جایگاه پیشرو در سیستم‌های ساکشن، توسعه بازارهای بین‌المللی و ایجاد همکاری‌های پایدار.\nتوسعه محصولات و راهکارها\n— تکمیل سبد محصولات و توسعه راهکارهای تخصصی برای ایمنی مراقبت، کنترل عفونت و مدیریت مایعات بیمارستانی.\nتحقیق و توسعه\n— تبدیل دانش و فناوری مواد، از جمله\nPVA\n، به محصولات کاربردی و راهکارهای نوین و پایدار برای مدیریت پسماند.\nمدیریت هوشمند\n— توسعه هوش تجاری، تحلیل داده‌ها و کاربردهای هوش مصنوعی برای افزایش بهره‌وری، تصمیم‌گیری دقیق و بهبود فرایندهای سازمانی.\nسرمایه انسانی و آکادمی آبادیس\n— توسعه برنامه‌های آموزشی و راه‌اندازی آکادمی آبادیس با هدف توانمندسازی سرمایه انسانی، ارتقای دانش فعالان حوزه تجهیزات پزشکی و کمک به پیشرفت این صنعت.\nتوسعه پایدار و مسئولیت اجتماعی\n— کاهش مصرف منابع، حفاظت از محیط زیست و گسترش فرهنگ اثرگذاری و مسئولیت‌پذیری در خانواده سبز آبادیس.\nارزش‌ها\nتعهد ما\nاثرگذاری واقعی، بنیان تعهد آبادیس است.\nاین باور، مبنای شکل‌گیری خانواده سبز آبادیس است؛ خانواده‌ای متشکل از سرمایه انسانی شرکت، متخصصان، نمایندگان و مراکز درمانی همراه که پیشرفت صنعت سلامت را در کنار مسئولیت‌پذیری اجتماعی و حفاظت از محیط زیست دنبال می‌کنند.\nکمک به کنترل عفونت‌های بیمارستانی و ارتقای ایمنی بیماران و کادر درمان\nمدیریت هوشمند و بهینه ضایعات بیمارستانی و کاهش خطرات ناشی از آلودگی\nحفاظت از محیط زیست، صرفه‌جویی در منابع و حرکت بر مبنای توسعه پایدار\nتوسعه راهکارهای علمی و نوآورانه برای مراقبت ایمن‌تر و کارآمدتر\nحمایت از پزشکان، پرستاران، متخصصان تجهیزات پزشکی و فعالان حوزه سلامت\nرشد و توانمندسازی سرمایه انسانی و گسترش فرهنگ یادگیری، همکاری و مسئولیت‌پذیری\nآبادیس باور دارد اثرگذاری واقعی از اقدامات کوچک آغاز می‌شود و با همراهی خانواده سبز آبادیس، می‌تواند به ساختن آینده‌ای سالم‌تر و پایدارتر کمک کند.\nچرا آکادمی\nسرمایه انسانی و آکادمی آبادیس: توسعه برنامه‌های آموزشی و راه‌اندازی آکادمی آبادیس با هدف توانمندسازی سرمایه انسانی، ارتقای دانش فعالان حوزه تجهیزات پزشکی و کمک به پیشرفت این صنعت.\nچرا آکادمی\nدستاوردها و توانمندی‌ها\nآبادیس به‌عنوان نخستین و بزرگ‌ترین تولیدکننده کیسه ساکشن یک‌بارمصرف در ایران، با اتکا به سوابق مجوزهای تولید وزارت صنعت، معدن و تجارت، توان تولید واقعی و حضور گسترده در بازار، جایگاهی ممتاز در صنعت تجهیزات پزشکی کشور به دست آورده است.\nامروز آبادیس با سهم حدود ۹۰ درصدی از بازار داخلی کیسه ساکشن، پوشش فروش در ۳۱ استان و عرضه سبد متنوع محصولات خود به بیش از ۱۰۰۰ مشتری، نقشی پیشرو در توسعه سیستم‌های ساکشن بیمارستانی ایفا می‌کند.\nتکمیل سیستم ساکشن با محصولاتی شامل کیسه ساکشن، ساکشن تیوب، انواع فیلتر، مخازن، رگولاتورها، پایه و ترولی، اتصالات و تجهیزات جانبی، از مهم‌ترین دستاوردهای این مجموعه است.\nزیرساخت‌های مدرن تولید، سیستم‌های کنترل کیفیت، شبکه نمایندگان، توسعه صادرات و سرمایه انسانی متخصص آبادیس، پشتوانه رشد و پیشرفت این شرکت هستند.\nآبادیس همچنین با بهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و توسعه کاربردهای هوش مصنوعی (AI)، در مسیر مدیریت و سازماندهی هوشمندتر، افزایش بهره‌وری و تصمیم‌گیری دقیق‌تر حرکت می‌کند.\nتاریخچه و پیشینه مجموعه دانش بنیان آبادیس\nکیسه‌های ساکشن یک‌بارمصرف از دهه ۱۹۹۰ در کشورهای توسعه‌یافته مورد استفاده قرار گرفتند. در ایران، از سال ۲۰۱۰ میلادی، فرهنگ‌سازی استفاده از این محصول توسط مدیران و بنیان‌گذاران شرکت ابزار درمان پرشیا آغاز شد.\nتجربه فعالیت در حوزه واردات و تأمین تجهیزات پزشکی، شناخت نیازهای مراکز درمانی و باور به توان تولید داخلی، زمینه‌ساز تأسیس شرکت مخازن طبی آبادیس در سال ۱۳۹۶ شد.\nمرحله ابتدایی؛ پیشگامی در مدیریت مایعات و ترشحات\nآبادیس فعالیت خود را با تولید کیسه ساکشن یک‌بارمصرف آغاز کرد و با توسعه ظرفیت تولید و فرهنگ‌سازی، به نخستین و بزرگ‌ترین تولیدکننده این محصول در ایران تبدیل شد. این مسیر با تکمیل سیستم ساکشن و توسعه تیوب، انواع فیلتر، مخزن، رگولاتور و تجهیزات جانبی ادامه یافت.\nمرحله کنونی؛ توسعه ایمنی و مراقبت از راه هوایی\nآبادیس با تکیه بر تجربیات صنعتی، توانمندی‌های دانش‌بنیان و رویکردی راهکارمحور، توسعه محصولات تخصصی جدید از جمله مسواک ساکشن، فیکسر لوله تراشه و تجهیزات مرتبط را در دستور کار قرار داده است.\nمرحله آینده؛ نوآوری در فناوری مواد و مدیریت پسماند\nتحقیق و توسعه مح"
      },
      "keywords": "درباره ما آشنایی با ما ماموریت چشم انداز اهداف ارزش ها تعهدات چرا آبادیس گواهینامه ها مجوزها پروانه بهره برداری ثبت اختراع imed صفحه آشنایی با ما (درباره ما) — مأموریت، چشم‌انداز، اهداف، ارزش‌ها، چرا آبادیس و گواهینامه‌ها"
    },
    {
      "id": "page-contact-full",
      "section": "company",
      "url": {
        "fa": "/contact/"
      },
      "text": {
        "fa": "صفحه ارتباط با ما — شماره‌های تماس، داخلی‌ها، فکس، کدپستی، آدرس دفتر مرکزی قیطریه و کارخانه شمس‌آباد (/contact/):\nخانه\n› ارتباط با ما\nبا ما در ارتباط\nباشید...\nبرای لیست قیمت، نمونه، نمایندگی و هماهنگی نصب با تیم مخازن طبی آبادیس تماس بگیرید.\nراه‌های ارتباطی\nمرکز تماس:\n02192001017\nتلفن تماس:\n02122671845\n|\n02122205502\n02122215503\n|\n02122218910\nفکس:\n02141425555\n| داخلی 28544\nپست الکترونیک:\ninfo@abadis-med.com\nواتس‌اپ:\n+989100145809\nاینستاگرام:\nabadismedical.co\nتلگرام:\nt.me/abadis_med\nآپارات:\naparat.com/abadismed\nیوتیوب:\nyoutube.com/abadis\nایکس:\ntwitter.com/abadismed\nفیسبوک:\nfb.com/AbadisMedCo\nلینکدین:\nabadis-medical-co\nپینترست:\nنشانی رسمی پینترست در آبادیس منتشر نشده است\nدفتر مرکزی:\nایران، تهران، قیطریه، خیابان اندرزگو، پلاک 104، واحد2\nکارخانه:\nایران،تهران،شهرک صنعتی شمس آباد، بلوار گلستان، کوچه گلشن ۱۹،پلاک۱۷\nلیست نمایندگان\nصفحهٔ فعلی ارتباط با ما\nفرم درخواست\nLeave blank\nنام و نام خانوادگی\nمرکز درمانی / شرکت\nتلفن تماس\nموضوع\nاستعلام قیمت\nدرخواست نمونه\nنمایندگی و همکاری\nصادرات\nپشتیبانی و نصب\nپیام\nارسال درخواست\nاین پیش‌نمایش سرور فرم ندارد؛ با زدن دکمه، ایمیل آماده در برنامهٔ ایمیل شما باز می‌شود.\nساعات کاری\nشنبه تا سه شنبه\n7:30 الی 16:30\nچهارشنبه ها\n7:30 الی 15:30\nشب یلدا\n7:30 الی 16:0۰\nچهارشنبه سوری\n7:30 الی ۱6:00\nروزهای تعطیل\nعید نوروز\n۱ الی ۱۳ فروردین\nپایان سال\n۲۷ الی ۲۹ اسفند\nدفتر مرکزی\nداخلی ها:\nمدیریت: 12\nفروش و پشتیبانی فروش: 11\nمالی: ۳۲\nکدپستی:\n۱۹۳۵۸۳۹۶۸۳\nکارخانه\nکدپستی:\n۱۸۳۴۱۶۵۷۷۶\nشبکه های اجتماعی:\nhttps://yek.link/abadis.med\nواتس‌اپ\nاینستاگرام\nتلگرام\nآپارات\nیوتیوب\nایکس\nفیسبوک\nلینکدین\nموقعیت دفتر مرکزی روی نقشه\nمسیریابی با نشان\n·\nGoogle Maps\n·\nWaze"
      },
      "keywords": "ارتباط با ما تماس با ما شماره تلفن فکس کدپستی آدرس دفتر مرکزی قیطریه اندرزگو کارخانه شمس آباد داخلی ۱۱ ۱۲ ۳۲ ۲۸۵۴۴ صفحه ارتباط با ما — شماره‌های تماس، داخلی‌ها، فکس، کدپستی، آدرس دفتر مرکزی قیطریه و کارخانه شمس‌آباد"
    },
    {
      "id": "page-products-hub-full",
      "section": "catalog",
      "url": {
        "fa": "/products/"
      },
      "text": {
        "fa": "صفحه جامع محصولات و راهکارهای آبادیس (بر اساس محصول و بر اساس راهکار) (/products/):\nخانه\n› محصولات\nمحصولات و راهکارهای آبادیس\nاز محصولات تخصصی ساکشن تا راهکارهای نوآورانه برای مراقبت ایمن‌تر و کارآمدتر\nبر اساس محصول\nدسته‌بندی فعلی حفظ شود\nکیسه‌های ساکشن\nساکشن تیوب\nفیلترها\nمخازن\nپایه و نگهدارنده\nاتصالات\nسایر محصولات\nبر اساس راهکار\nمسیر جدید مشتری\nمدیریت مایعات و ترشحات\nسیستم‌های ساکشن بیمارستانی\nکنترل آلودگی و حفاظت از سیستم ساکشن\nایمنی و مراقبت از راه هوایی\nمراقبت‌های ویژه و بیهوشی\nکارایی اتاق عمل\nکنترل آلودگی و مدیریت پسماند\nآینده / در حال توسعه\nیک محصول می‌تواند در چند راهکار حضور داشته باشد. برای مثال فیلتر در سیستم ساکشن و راهکار کنترل آلودگی کاربرد دارد، اما صفحه اصلی معرفی فیلتر فقط یک بار ساخته می‌شود.\nبر اساس محصول\nبر اساس راهکار\nوضعیت تجاری\nآینده / در حال توسعه\nدر حال تحقیق و توسعه\nکیسه‌های ساکشن\nمدل‌های ۱، ۲ و ۳ لیتری\nساکشن تیوب\nلوله‌ها و رابط‌های ساکشن\nفیلترها\nانواع فیلترهای حفاظتی\nمخازن\nمخازن و سیستم‌های دیواری\nپایه و نگهدارنده\nترولی، پایه و گیره‌ها\nاتصالات\nکانکتورها، رگولاتورها و شیرها\nسایر محصولات\nرسیور و محصولات تخصصی مرتبط\nاین هفت عنوان وضعیتی یکسانی ندارند. سه حوزه نخست بر محصولات موجود متکی‌اند؛ حوزه مراقبت راه هوایی متناسب با محصولات واقعاً قابل عرضه فعال است و فناوری مواد و PVA در بخش «در حال توسعه» معرفی می‌شود.\nفعال\nمدیریت مایعات و ترشحات\nجمع‌آوری ایمن و کارآمد مایعات بیمارستانی\nفعال\nسیستم‌های ساکشن بیمارستانی\nراهکارهای ثابت، دیواری و پرتابل\nفعال\nکنترل آلودگی و حفاظت از سیستم ساکشن\nفیلتراسیون و حفاظت از مدار وکیوم\nفعال\nایمنی و مراقبت از راه هوایی\nمحصولات تخصصی مراقبت از بیمار\nفعال\nمراقبت‌های ویژه و بیهوشی\nICU با ساکشن دیواری\nفعال\nکارایی اتاق عمل\nپکیج اتاق عمل پرتابل\nآینده / در حال توسعه\nکنترل آلودگی و مدیریت پسماند\nفناوری مواد و محصولات آینده"
      },
      "keywords": "صفحه محصولات بر اساس محصول بر اساس راهکار دسته بندی محصولات صفحه جامع محصولات و راهکارهای آبادیس (بر اساس محصول و بر اساس راهکار)"
    },
    {
      "id": "page-solutions-hub",
      "section": "solutions",
      "url": {
        "fa": "/solutions/"
      },
      "text": {
        "fa": "صفحه اصلی راهکارهای تخصصی آبادیس (مدیریت مایعات، سیستم‌های ساکشن، کنترل آلودگی، مراقبت راه هوایی، مدیریت پسماند PVA) (/solutions/):\nخانه\n› راهکارها\nمحصولات و راهکارهای آبادیس\nاز محصولات تخصصی ساکشن تا راهکارهای نوآورانه برای مراقبت ایمن‌تر و کارآمدتر\nمقدمه\nراهکارهای تخصصی آبادیس\nراهکارهای تخصصی برای مراقبت ایمن‌تر و کارآمدتر\nدر آبادیس باور داریم آینده صنعت تجهیزات پزشکی تنها در تولید محصولات بیشتر نیست، بلکه در توسعه راهکارهایی است که به نیازهای واقعی مراکز درمانی پاسخ دهند.\nما با تکیه بر دانش مهندسی، تجربه صنعتی، فناوری‌های نوین و شناخت فرایندهای بیمارستانی، در مسیر ارائه راهکارهایی گام برمی‌داریم که به افزایش ایمنی بیماران و کادر درمان، کنترل عفونت‌های بیمارستانی، بهبود بهره‌وری و حفاظت از محیط زیست کمک کنند.\nاین رویکرد، از مدیریت مایعات و ترشحات بیمارستانی آغاز شده و امروز به حوزه‌های جدیدی از مراقبت تخصصی و فناوری مواد گسترش می‌یابد.\nمحصولات · راهکارها · کاربردها · نوآوری\nمحصولات:\nما چه چیزی تولید و عرضه می‌کنیم؟\nراهکارها:\nاین محصولات در کنار هم چه مسئله‌ای را حل می‌کنند؟\nکاربردها:\nاین راهکارها در کدام بخش‌های بیمارستان استفاده می‌شوند؟\nنوآوری:\nآبادیس برای حل مسئله آینده روی چه فناوری‌هایی کار می‌کنند؟\nتفاوت دو مسیر\nویژگی\nمحصولات\nراهکارها\nرویکرد\nکاربردی و تجاری\nمفهومی و راهبردی\nتصاویر\nعکس واقعی محصول\nتصاویر مفهومی، علمی و سیستمی\nمحتوا\nمشخصات، مدل‌ها، کاتالوگ\nمسئله، فناوری، مزیت و نتیجه\nلحن\nدقیق و فنی\nالهام‌بخش و علمی\nمسیر کاربر\nاستعلام و سفارش\nکشف راهکار و سپس مشاهده محصولات\nآینده شرکت\nمحصولات آماده عرضه\nمحصولات موجود و مسیر توسعه\nگروه‌بندی راهکارها\nمحصولات مرتبط\nراهکار\nصفحه\nکیسه ساکشن یکبارمصرف، مخزن ساکشن، اتصالات، پایه و نگهدارنده، ساکشن تیوب، فیلتر\nمدیریت مایعات و ترشحات\n·\nسیستم‌های ساکشن بیمارستانی\nبراش و فیکسر\nایمنی و مراقبت از راه هوایی (بهداشت دهان)\nایمنی و مراقبت از راه هوایی\nکیسه زباله PVA\nکنترل آلودگی و مدیریت پسماند\nکنترل آلودگی و حفاظت از سیستم ساکشن\n·\nکنترل آلودگی و مدیریت پسماند\nسیستم‌های ساکشن بیمارستانی زیر مدیریت مایعات و ترشحات قرار دارند. حفاظت از مدار ساکشن و مدیریت پسماند PVA هر دو در راهکار کنترل آلودگی و مدیریت پسماند خوانده می‌شوند.\nگروه‌بندی کلی محصولات\n۱\nکیسه ساکشن یکبارمصرف\nمدیریت مایعات و ترشحات\n·\nسیستم‌های ساکشن بیمارستانی\n۲\nمخزن ساکشن\nمدیریت مایعات و ترشحات\n·\nسیستم‌های ساکشن بیمارستانی\n۳\nپایه و نگهدارنده‌ها\nمدیریت مایعات و ترشحات\n·\nسیستم‌های ساکشن بیمارستانی\n۴\nاتصالات\nمدیریت مایعات و ترشحات\n·\nسیستم‌های ساکشن بیمارستانی\n۵\nفیلتر\nمدیریت مایعات و ترشحات\n·\nسیستم‌های ساکشن بیمارستانی\n۶\nساکشن تیوب\nمدیریت مایعات و ترشحات\n·\nسیستم‌های ساکشن بیمارستانی\n۷\nبهداشت دهان\nایمنی و مراقبت از راه هوایی\n۸\nسایر محصولات\nایمنی و مراقبت از راه هوایی\n·\nکنترل آلودگی و مدیریت پسماند\nفناوری و نوآوری؛ پیونددهنده راهکارهای آبادیس\nدر آبادیس، نوآوری تنها به توسعه یک محصول جدید محدود نمی‌شود؛ بلکه بخشی از نگاه ما به تولید، مدیریت و آینده کسب‌وکار است.\nبهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و ظرفیت‌های هوش مصنوعی (AI)، در کنار تحقیق و توسعه و زیرساخت‌های تولید، به ما کمک می‌کند تصمیم‌گیری، برنامه‌ریزی و فرایندهای سازمانی خود را بهبود بخشیم.\nما با رویکردی علمی و مبتنی بر یادگیری مستمر، تلاش می‌کنیم پیوند میان تجربه صنعتی، فناوری و نیازهای واقعی مراکز درمانی را تقویت کنیم.\nراهکارهایی برای سلامت انسان و آینده زمین\nتعهد آبادیس به توسعه پایدار، بخشی جدایی‌ناپذیر از نگاه ما به نوآوری و تولید است.\nدر\nخانواده سبز آبادیس\n، تلاش می‌کنیم توسعه صنعت سلامت با مسئولیت‌پذیری اجتماعی، مدیریت هوشمند منابع و حفاظت از محیط زیست همراه باشد.\nما به اثرگذاری واقعی باور داریم؛ اثری که از یک محصول آغاز می‌شود و می‌تواند به بهبود فرایندهای مراقبت، کاهش مصرف منابع و ساختن آینده‌ای پایدارتر کمک کند.\nبر اساس محصول\nدسته‌بندی فعلی حفظ شود\nکیسه‌های ساکشن\nساکشن تیوب\nفیلترها\nمخازن\nپایه و نگهدارنده\nاتصالات\nسایر محصولات\nبر اساس راهکار\nمسیر جدید مشتری\nمدیریت مایعات و ترشحات\nسیستم‌های ساکشن بیمارستانی\nکنترل آلودگی و حفاظت از سیستم ساکشن\nایمنی و مراقبت از راه هوایی\nمراقبت‌های ویژه و بیهوشی\nکارایی اتاق عمل\nکنترل آلودگی و مدیریت پسماند\nآینده / در حال توسعه\nیک محصول می‌تواند در چند راهکار حضور داشته باشد. برای مثال فیلتر در سیستم ساکشن و راهکار کنترل آلودگی کاربرد دارد، اما صفحه اصلی معرفی فیلتر فقط یک بار ساخته می‌شود.\nبر اساس محصول\nبر اساس راهکار\nوضعیت تجاری\nآینده / در حال توسعه\nدر حال تحقیق و توسعه\nکیسه‌های ساکشن\nمدل‌های ۱، ۲ و ۳ لیتری\nساکشن تیوب\nلوله‌ها و رابط‌های ساکشن\nفیلترها\nانواع فیلترهای حفاظتی\nمخازن\nمخازن و سیستم‌های دیواری\nپایه و نگهدارنده\nترولی، پایه و گیره‌ها\nاتصالات\nکانکتورها، رگولاتورها و شیرها\nسایر محصولات\nرسیور و محصولات تخصصی مرتبط\nاین هفت عنوان وضعیتی یکسانی ندارند. سه حوزه نخست بر محصولات موجود متکی‌اند؛ حوزه مراقبت راه هوایی متناسب با محصولات واقعاً قابل عرضه فعال است و فناوری مواد و PVA در بخش «در حال توسعه» معرفی می‌شود.\nفعال\nمدیریت مایعات و ترشحات\nجمع‌آوری ایمن و کارآمد مایعات بیمارستانی\nفعال\nسیستم‌های ساکشن بیمارستانی\nراهکارهای ثابت، دیواری و پرتابل\nفعال\nکنترل آلودگی و حفاظت از سیستم ساکشن\nفیلتراسیون و حفاظت از مدار وکیوم\nفعال\nایمنی و مراقبت از راه هوایی\nمحصولات تخصصی مراقبت از بیمار\nفعال\nمراقبت‌های ویژه و بیهوشی\nICU با ساکشن دیواری\nفعال\nکارایی اتاق عمل\nپکیج اتاق عمل پرتابل\nآینده / در حال توسعه\nکنترل آلودگی و مدیریت پسماند\nفناوری مواد و محصولات آینده"
      },
      "keywords": "صفحه راهکارها راهکارهای تخصصی آبادیس فلسفه راهکارها درخواست راهکار مناسب مرکز درمانی من صفحه اصلی راهکارهای تخصصی آبادیس (مدیریت مایعات، سیستم‌های ساکشن، کنترل آلودگی، مراقبت راه هوایی، مدیریت پسماند PVA)"
    },
    {
      "id": "page-sol-fluid-management",
      "section": "solutions",
      "url": {
        "fa": "/solutions/fluid-management/"
      },
      "text": {
        "fa": "راهکار مدیریت مایعات و ترشحات بیمارستانی (جمع‌آوری مدار بسته، ایمنی، کارایی و صرفه‌جویی) (/solutions/fluid-management/):\nخانه\n›\nراهکارها\n› مدیریت مایعات و ترشحات\nمدیریت مایعات و ترشحات\nجمع‌آوری ایمن و کارآمد مایعات بیمارستانی\nفعال\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\n۱. مدیریت مایعات و ترشحات بیمارستانی\nHospital Fluid & Secretion Management\nاز جمع‌آوری مایعات تا مدیریت یکپارچه سیستم ساکشن\nمدیریت مایعات و ترشحات بیمارستانی، یکی از فرایندهای حساس در حفظ بهداشت، ایمنی و کارایی مراکز درمانی است. تماس با مایعات آلوده، شست‌وشوی تجهیزات چندبارمصرف، مصرف منابع و مدیریت پسماند، از چالش‌های این حوزه به شمار می‌روند.\nآبادیس به‌عنوان نخستین و بزرگ‌ترین تولیدکننده کیسه ساکشن یکبارمصرف در ایران، با رویکردی پیشگام در توسعه این محصول، مسیر خود را برای ارائه راهکاری جامع در مدیریت مایعات بیمارستانی آغاز کرد.\nاین مسیر با تکمیل سیستم ساکشن، توسعه انواع فیلتر، مخازن، رگولاتورها، پایه و ترولی و سایر تجهیزات مرتبط ادامه یافت تا اجزای مختلف فرایند جمع‌آوری مایعات در قالب یک سیستم هماهنگ در اختیار مراکز درمانی قرار گیرند.\nراهکارهای آبادیس در این حوزه بر چهار اصل استوارند:\nایمنی:\nکمک به کاهش تماس کادر درمان با مایعات و ترشحات آلوده و پشتیبانی از فرایندهای کنترل عفونت.\nکارایی:\nتسهیل جمع‌آوری مایعات، کاهش مراحل آماده‌سازی و شست‌وشو و بهبود فرایندهای کاری.\nبهره‌وری اقتصادی:\nکمک به مدیریت هزینه‌های عملیاتی، منابع انسانی و مصرف تجهیزات.\nتوسعه پایدار:\nکاهش نیاز به شست‌وشوی مخازن و فراهم‌کردن امکان صرفه‌جویی در مصرف آب، متناسب با شرایط استفاده.\nآبادیس با توسعه این راهکارها، در تلاش است مدیریت مایعات بیمارستانی را از یک فعالیت صرفاً عملیاتی به فرایندی ایمن‌تر، کارآمدتر و قابل ارزیابی تبدیل کند.\nکشف راهکارهای مدیریت مایعات\n|\nمحاسبه صرفه‌جویی آب و هزینه\nفناوری و نوآوری؛ پیونددهنده راهکارهای آبادیس\nدر آبادیس، نوآوری تنها به توسعه یک محصول جدید محدود نمی‌شود؛ بلکه بخشی از نگاه ما به تولید، مدیریت و آینده کسب‌وکار است.\nبهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و ظرفیت‌های هوش مصنوعی (AI)، در کنار تحقیق و توسعه و زیرساخت‌های تولید، به ما کمک می‌کند تصمیم‌گیری، برنامه‌ریزی و فرایندهای سازمانی خود را بهبود بخشیم.\nما با رویکردی علمی و مبتنی بر یادگیری مستمر، تلاش می‌کنیم پیوند میان تجربه صنعتی، فناوری و نیازهای واقعی مراکز درمانی را تقویت کنیم.\nراهکارهایی برای سلامت انسان و آینده زمین\nتعهد آبادیس به توسعه پایدار، بخشی جدایی‌ناپذیر از نگاه ما به نوآوری و تولید است.\nدر\nخانواده سبز آبادیس\n، تلاش می‌کنیم توسعه صنعت سلامت با مسئولیت‌پذیری اجتماعی، مدیریت هوشمند منابع و حفاظت از محیط زیست همراه باشد.\nما به اثرگذاری واقعی باور داریم؛ اثری که از یک محصول آغاز می‌شود و می‌تواند به بهبود فرایندهای مراقبت، کاهش مصرف منابع و ساختن آینده‌ای پایدارتر کمک کند.\nنکات\nمسئله:\nجمع‌آوری مایعات و ترشحات، با چالش تماس با آلودگی، شست‌وشوی مخازن و صرف زمان و منابع همراه است.\nراهکار آبادیس:\nارائه یک سیستم هماهنگ برای جمع‌آوری و انتقال ایمن‌تر مایعات، متناسب با نیاز هر بخش.\nاجزای راهکار:\nکیسه ساکشن، مخزن، تیوب، فیلتر هیدروفوبیک، استاپ‌فلو، رگولاتور، پایه و ترولی.\nکاربردها:\nاتاق عمل، مراقبت‌های ویژه، اورژانس و سایر بخش‌های نیازمند ساکشن، متناسب با مشخصات تجهیزات.\nمزیت‌ها:\nکاهش تماس با ترشحات، سهولت تعویض کیسه و کاهش نیاز به شست‌وشوی مخزن.\nارزش اقتصادی:\nامکان کاهش مصرف آب و مواد ضدعفونی‌کننده و زمان آماده‌سازی؛ قابل برآورد با محاسبه‌گر آبادیس و شرایط واقعی هر مرکز.\n۱. معرفی مسئله\nنیاز مراکز درمانی به ساکشن مطمئن، ایمن و متناسب با شرایط استفاده. در این راهکار مسئله، جمع‌آوری مایعات و ترشحات حین عمل یا مراقبت است، بدون شست‌وشوی مکرر مخزن و بدون بازماندن مدار.\n۲. معرفی راهکار\nسیستم ساکشن آبادیس در این راهکار کیسه یکبارمصرف را داخل مخزن می‌نشاند، تیوب و اتصالات مدار بیمار را به همان مجموعه می‌رسانند و درِ کیسه با فیلتر هیدروفوبیک از سرریز به سمت خلأ محافظت می‌کند. هر جزء صفحه اصلی خودش را دارد.\n۳. اجزای راهکار\nکیسه‌های ساکشن\nمخازن\nساکشن تیوب\nاتصالات\nرسیور پزشکی\n۴. کاربردها\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU)\nاورژانس (ER)\nبخش‌های بستری، جایی که حجم مایع و دفعات تعویض کیسه با مدل ۱، ۲ یا ۳ لیتری جور درمی‌آید\n۵. مزیت‌ها\nایمنی مدار بسته و کاهش تماس با مایع\nنصب روی پایه دیواری یا پرتابل، تکی یا سری\nمدیریت مایعات با پودر ژل‌کننده داخل کیسه\nحذف بخش بزرگی از شست‌وشوی مخزن\n۶. ارزش اقتصادی\nمحاسبه‌گر صرفه‌جویی و نسخه عملی آن، گردش‌کار کیسه یکبارمصرف را با شست‌وشوی مخزن چندبارمصرف مقایسه می‌کنند: آب، ماده شوینده، زمان نیروی انسانی و انرژی. عدد به تعداد تخت، نوع بخش و الگوی مصرف همان مرکز بستگی دارد.\n۶. ارزش اقتصادی\ndial-practical\n۷. انتخاب سیستم\nپکیج اتاق عمل پرتابل\n— ترولی، کیسه ساکشن، تیوب و اتصالات\nپکیج ساکشن دیواری\n— مخزن یا ساکشن دیواری، کیسه و فیلتر درِ کیسه\nپکیج سری / آبشاری\n— چند کیسه روی یک پایه، برای حجم بالاتر در یک نوبت\n۸. تماس با فروش\nدرخواست مشاوره، نمونه، کاتالوگ یا پیشنهاد فنی و تجاری. فرم زیر سفارش قطعی ثبت نمی‌کند؛ خلاصه را برای واحد فروش می‌فرستد.\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nکاتالوگ جامع\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nبخش بیمارستان\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU / CCU)\nاورژانس (ER)\nبخش‌های بستری و جنرال\nکلینیک / مرکز جراحی محدود\nکل بیمارستان (تجهیز جامع)\nمیزان مصرف تقریبی\nتعداد تخت\nتعداد عمل ماهانه\nمصرف تقریبی کیسه‌های ساکشن در ماه\nنوع سیستم ساکشن\nساکشن مرکزی دیواری\nساکشن پرتابل و ترولی\nسیستم ترکیبی (دیواری + پرتابل)\nنیاز به مشاوره کارشناسی\nنام مرکز درمانی\nنام درخواست‌کننده\nشماره تماس / واتساپ\nثبت و دیدن خلاصه\nبستن\nخلاصه پیکربندی\nارسال در واتساپ واحد فروش\nارسال ایمیل به فروش"
      },
      "keywords": "راهکار مدیریت مایعات و ترشحات بیمارستانی جمع آوری مایعات ساکشن مدار بسته راهکار مدیریت مایعات و ترشحات بیمارستانی (جمع‌آوری مدار بسته، ایمنی، کارایی و صرفه‌جویی)"
    },
    {
      "id": "page-sol-hospital-suction",
      "section": "solutions",
      "url": {
        "fa": "/solutions/hospital-suction-systems/"
      },
      "text": {
        "fa": "راهکار سیستم‌های ساکشن بیمارستانی (ثابت دیواری، پرتابل و اتصال سری ترولی اتاق عمل) (/solutions/hospital-suction-systems/):\nخانه\n›\nراهکارها\n› سیستم‌های ساکشن بیمارستانی\nسیستم‌های ساکشن بیمارستانی\nراهکارهای ثابت، دیواری و پرتابل\nفعال\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nسیستم‌های ساکشن بیمارستانی زیر راهکار مدیریت مایعات و ترشحات قرار دارند.\n۱. مدیریت مایعات و ترشحات بیمارستانی\nHospital Fluid & Secretion Management\nاز جمع‌آوری مایعات تا مدیریت یکپارچه سیستم ساکشن\nمدیریت مایعات و ترشحات بیمارستانی، یکی از فرایندهای حساس در حفظ بهداشت، ایمنی و کارایی مراکز درمانی است. تماس با مایعات آلوده، شست‌وشوی تجهیزات چندبارمصرف، مصرف منابع و مدیریت پسماند، از چالش‌های این حوزه به شمار می‌روند.\nآبادیس به‌عنوان نخستین و بزرگ‌ترین تولیدکننده کیسه ساکشن یکبارمصرف در ایران، با رویکردی پیشگام در توسعه این محصول، مسیر خود را برای ارائه راهکاری جامع در مدیریت مایعات بیمارستانی آغاز کرد.\nاین مسیر با تکمیل سیستم ساکشن، توسعه انواع فیلتر، مخازن، رگولاتورها، پایه و ترولی و سایر تجهیزات مرتبط ادامه یافت تا اجزای مختلف فرایند جمع‌آوری مایعات در قالب یک سیستم هماهنگ در اختیار مراکز درمانی قرار گیرند.\nراهکارهای آبادیس در این حوزه بر چهار اصل استوارند:\nایمنی:\nکمک به کاهش تماس کادر درمان با مایعات و ترشحات آلوده و پشتیبانی از فرایندهای کنترل عفونت.\nکارایی:\nتسهیل جمع‌آوری مایعات، کاهش مراحل آماده‌سازی و شست‌وشو و بهبود فرایندهای کاری.\nبهره‌وری اقتصادی:\nکمک به مدیریت هزینه‌های عملیاتی، منابع انسانی و مصرف تجهیزات.\nتوسعه پایدار:\nکاهش نیاز به شست‌وشوی مخازن و فراهم‌کردن امکان صرفه‌جویی در مصرف آب، متناسب با شرایط استفاده.\nآبادیس با توسعه این راهکارها، در تلاش است مدیریت مایعات بیمارستانی را از یک فعالیت صرفاً عملیاتی به فرایندی ایمن‌تر، کارآمدتر و قابل ارزیابی تبدیل کند.\nکشف راهکارهای مدیریت مایعات\n|\nمحاسبه صرفه‌جویی آب و هزینه\nفناوری و نوآوری؛ پیونددهنده راهکارهای آبادیس\nدر آبادیس، نوآوری تنها به توسعه یک محصول جدید محدود نمی‌شود؛ بلکه بخشی از نگاه ما به تولید، مدیریت و آینده کسب‌وکار است.\nبهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و ظرفیت‌های هوش مصنوعی (AI)، در کنار تحقیق و توسعه و زیرساخت‌های تولید، به ما کمک می‌کند تصمیم‌گیری، برنامه‌ریزی و فرایندهای سازمانی خود را بهبود بخشیم.\nما با رویکردی علمی و مبتنی بر یادگیری مستمر، تلاش می‌کنیم پیوند میان تجربه صنعتی، فناوری و نیازهای واقعی مراکز درمانی را تقویت کنیم.\nراهکارهایی برای سلامت انسان و آینده زمین\nتعهد آبادیس به توسعه پایدار، بخشی جدایی‌ناپذیر از نگاه ما به نوآوری و تولید است.\nدر\nخانواده سبز آبادیس\n، تلاش می‌کنیم توسعه صنعت سلامت با مسئولیت‌پذیری اجتماعی، مدیریت هوشمند منابع و حفاظت از محیط زیست همراه باشد.\nما به اثرگذاری واقعی باور داریم؛ اثری که از یک محصول آغاز می‌شود و می‌تواند به بهبود فرایندهای مراقبت، کاهش مصرف منابع و ساختن آینده‌ای پایدارتر کمک کند.\nنکات\nمسئله:\nجمع‌آوری مایعات و ترشحات، با چالش تماس با آلودگی، شست‌وشوی مخازن و صرف زمان و منابع همراه است.\nراهکار آبادیس:\nارائه یک سیستم هماهنگ برای جمع‌آوری و انتقال ایمن‌تر مایعات، متناسب با نیاز هر بخش.\nاجزای راهکار:\nکیسه ساکشن، مخزن، تیوب، فیلتر هیدروفوبیک، استاپ‌فلو، رگولاتور، پایه و ترولی.\nکاربردها:\nاتاق عمل، مراقبت‌های ویژه، اورژانس و سایر بخش‌های نیازمند ساکشن، متناسب با مشخصات تجهیزات.\nمزیت‌ها:\nکاهش تماس با ترشحات، سهولت تعویض کیسه و کاهش نیاز به شست‌وشوی مخزن.\nارزش اقتصادی:\nامکان کاهش مصرف آب و مواد ضدعفونی‌کننده و زمان آماده‌سازی؛ قابل برآورد با محاسبه‌گر آبادیس و شرایط واقعی هر مرکز.\n۱. معرفی مسئله\nنیاز مراکز درمانی به ساکشن مطمئن، ایمن و متناسب با شرایط استفاده. اینجا مسئله، چیدن خود سیستم است: خروجی دیواری، دستگاه پرتابل، یا ترکیبی از هر دو، با پایه‌ای که مخزن و کیسه را سر جایش نگه می‌دارد.\n۲. معرفی راهکار\nاجزای آبادیس در این راهکار کنار هم یک سیستم قابل سفارش می‌سازند: پایه یا ترولی، گیره دیواری، مخزن، کیسه، تیوب، رگولاتور و فیلتر حفاظتی. صفحه هیچ‌کدام تکرار نمی‌شود؛ از اینجا فقط به صفحه اصلی همان قطعه می‌روید.\n۳. اجزای راهکار\nپایه ساکشن پرتابل (ترولی)\nساکشن دیواری\nکیسه‌های ساکشن\nفیلترها\nرگولاتور\nمکش سطحی چندمنظوره (Splash-Vac)\n۴. کاربردها\nاتاق عمل با ست پرتابل\nICU با ساکشن دیواری\nاورژانس\nبخش‌هایی که هم خروجی دیواری دارند و هم به ترولی سیار نیاز دارند\n۵. مزیت‌ها\nیک زبان مشترک بین ست دیواری و ست پرتابل\nنصب و جابه‌جایی با ترولی و گیره\nحفاظت مدار با فیلتر و کیسه\nامکان سری کردن کیسه روی همان پایه\n۶. ارزش اقتصادی\nصرفه‌جویی این راهکار همان فرض محاسبه‌گر است: کمتر شستن مخزن، وقتی کیسه یکبارمصرف جای تخلیه و شست‌وشو را می‌گیرد. انتخاب دیواری یا پرتابل هزینه تجهیزات را عوض می‌کند و در فرم فروش جدا می‌شود.\n۶. ارزش اقتصادی\ndial-practical\n۷. انتخاب سیستم\nپکیج اتاق عمل پرتابل\n— ترولی، مخزن، کیسه، تیوب و اتصالات\nپکیج ساکشن دیواری ICU\n— ساکشن دیواری، کیسه، فیلتر و رگولاتور\nپکیج ترکیبی\n— خروجی دیواری به‌علاوه ترولی سیار برای جابه‌جایی بین تخت‌ها\n۸. تماس با فروش\nدرخواست مشاوره، نمونه، کاتالوگ یا پیشنهاد فنی و تجاری. فرم زیر سفارش قطعی ثبت نمی‌کند؛ خلاصه را برای واحد فروش می‌فرستد.\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nکاتالوگ جامع\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nبخش بیمارستان\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU / CCU)\nاورژانس (ER)\nبخش‌های بستری و جنرال\nکلینیک / مرکز جراحی محدود\nکل بیمارستان (تجهیز جامع)\nمیزان مصرف تقریبی\nتعداد تخت\nتعداد عمل ماهانه\nمصرف تقریبی کیسه‌های ساکشن در ماه\nنوع سیستم ساکشن\nساکشن مرکزی دیواری\nساکشن پرتابل و ترولی\nسیستم ترکیبی (دیواری + پرتابل)\nنیاز به مشاوره کارشناسی\nنام مرکز درمانی\nنام درخواست‌کننده\nشماره تماس / واتساپ\nثبت و دیدن خلاصه\nبستن\nخلاصه پیکربندی\nارسال در واتساپ واحد فروش\nارسال ایمیل به فروش"
      },
      "keywords": "راهکار سیستم های ساکشن بیمارستانی ساکشن دیواری پرتابل مرکزی اتصال سری راهکار سیستم‌های ساکشن بیمارستانی (ثابت دیواری، پرتابل و اتصال سری ترولی اتاق عمل)"
    },
    {
      "id": "page-sol-contamination-control",
      "section": "solutions",
      "url": {
        "fa": "/solutions/contamination-control/"
      },
      "text": {
        "fa": "راهکار کنترل آلودگی و حفاظت از سیستم ساکشن و مدار وکیوم مرکزی (/solutions/contamination-control/):\nخانه\n›\nراهکارها\n› کنترل آلودگی و حفاظت از سیستم ساکشن\nکنترل آلودگی و حفاظت از سیستم ساکشن\nفیلتراسیون و حفاظت از مدار وکیوم\nفعال\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nحفاظت از مدار ساکشن کنار راهکار کنترل آلودگی و مدیریت پسماند خوانده می‌شود.\n۳. کنترل آلودگی و مدیریت پسماند\nContamination Control & Waste Management\nفناوری مواد؛ افقی جدید در توسعه راهکارهای پایدار\nکنترل آلودگی و مدیریت پسماندهای بیمارستانی، از چالش‌های مهم نظام سلامت و حفاظت از محیط زیست است. افزایش مصرف تجهیزات یکبارمصرف و ضرورت مدیریت ایمن پسماندها، نیاز به توسعه فناوری‌ها و راهکارهای جدید را بیش از گذشته آشکار می‌کند.\nآبادیس در ادامه مسیر نوآوری خود، تحقیق و توسعه در حوزه فناوری مواد و راهکارهای نوین کنترل آلودگی و مدیریت پسماند را از زمینه‌های آینده فعالیت خود قرار داده است.\nمطالعه و توسعه محصولات مبتنی بر پلی‌وینیل الکل (PVA)، فیلم‌های محلول در آب و فناوری‌های مرتبط، بخشی از این رویکرد آینده‌نگر است.\nاین مسیر بر سه اصل استوار است:\nنوآوری در مواد:\nبررسی قابلیت‌های مواد پیشرفته برای کاربردهای تخصصی پزشکی و بیمارستانی.\nمدیریت پسماند:\nتوسعه راهکارهایی با هدف بهبود فرایندهای جمع‌آوری، نگهداری و مدیریت پسماندهای مرتبط.\nپایداری:\nتوجه به مصرف منابع و ارزیابی اثرات محیط‌زیستی در طراحی و توسعه محصولات آینده.\nما معتقدیم ترکیب دانش مهندسی، تحقیق و توسعه و شناخت نیازهای مراکز درمانی می‌تواند زمینه‌ساز نسل جدیدی از محصولات تخصصی پزشکی باشد.\nآشنایی با فناوری‌ها و برنامه‌های توسعه آینده آبادیس\nفناوری و نوآوری؛ پیونددهنده راهکارهای آبادیس\nدر آبادیس، نوآوری تنها به توسعه یک محصول جدید محدود نمی‌شود؛ بلکه بخشی از نگاه ما به تولید، مدیریت و آینده کسب‌وکار است.\nبهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و ظرفیت‌های هوش مصنوعی (AI)، در کنار تحقیق و توسعه و زیرساخت‌های تولید، به ما کمک می‌کند تصمیم‌گیری، برنامه‌ریزی و فرایندهای سازمانی خود را بهبود بخشیم.\nما با رویکردی علمی و مبتنی بر یادگیری مستمر، تلاش می‌کنیم پیوند میان تجربه صنعتی، فناوری و نیازهای واقعی مراکز درمانی را تقویت کنیم.\nراهکارهایی برای سلامت انسان و آینده زمین\nتعهد آبادیس به توسعه پایدار، بخشی جدایی‌ناپذیر از نگاه ما به نوآوری و تولید است.\nدر\nخانواده سبز آبادیس\n، تلاش می‌کنیم توسعه صنعت سلامت با مسئولیت‌پذیری اجتماعی، مدیریت هوشمند منابع و حفاظت از محیط زیست همراه باشد.\nما به اثرگذاری واقعی باور داریم؛ اثری که از یک محصول آغاز می‌شود و می‌تواند به بهبود فرایندهای مراقبت، کاهش مصرف منابع و ساختن آینده‌ای پایدارتر کمک کند.\nنکات\nمسئله:\nجابه‌جایی اقلام آلوده و مدیریت پسماندهای بیمارستانی، نیازمند کنترل تماس، تفکیک مناسب و مصرف مسئولانه منابع است.\nراهکار آبادیس:\nتحقیق و توسعه در فناوری مواد و محصولات یکبارمصرف برای بهبود فرایندهای کنترل آلودگی و مدیریت اقلام آلوده.\nاجزای راهکار:\nرسیور یکبارمصرف برای جمع‌آوری اولیه؛ فیلم‌ها و کیسه‌های محلول در آب مبتنی بر PVA در مسیر تحقیق و توسعه، با کاربرد وابسته به طراحی و اعتبارسنجی.\nکاربردها:\nجمع‌آوری اولیه ترشحات و اقلام مصرف‌شده حین مراقبت؛ کاربردهای آینده برای جابه‌جایی اقلام آلوده، متناسب با محصول نهایی.\nمزیت‌ها:\nکاهش نیاز به شست‌وشوی ظروف چندبارمصرف و کمک به سامان‌دهی جمع‌آوری و جابه‌جایی اقلام آلوده.\nارزش اقتصادی:\nامکان کاهش زمان شست‌وشو، مصرف آب و مواد شوینده؛ ارزیابی صرفه اقتصادی و اثر محیط‌زیستی بر اساس چرخه مصرف هر محصول.\n۱. معرفی مسئله\nنیاز مراکز درمانی به ساکشن مطمئن، ایمن و متناسب با شرایط استفاده. در این راهکار مسئله، رسیدن مایع یا آلودگی به مدار وکیوم و به ساکشن مرکزی است.\n۲. معرفی راهکار\nفیلتر آنتی‌باکتریال، فیلتر قطع‌کننده جریان و فیلتر متخلخل کنار فیلتر هیدروفوبیک درِ کیسه کار می‌کنند. هر فیلتر صفحه خودش را در خانواده فیلترها دارد و کیسه هم فقط یک آدرس دارد.\n۳. اجزای راهکار\nفیلتر آنتی‌باکتریال\nفیلتر قطع‌کننده جریان\nفیلتر متخلخل\nکیسه‌های ساکشن\n۴. کاربردها\nاتاق عمل\nICU و هر جا چند مصرف‌کننده به یک خط وکیوم وصل‌اند\nاورژانس\nبخش‌هایی که ساکشن مرکزی باید از سرریز مایع محافظت شود\n۵. مزیت‌ها\nحفاظت از پمپ و خط ساکشن مرکزی\nقطع جریان وقتی مایع به فیلتر مسدودشونده می‌رسد\nکاهش باز شدن مدار برای تخلیه\nانتخاب فیلتر بر اساس همین صفحات محصول، نه یک صفحه تکراری\n۶. ارزش اقتصادی\nاثر اقتصادی این راهکار در محاسبه‌گر از مسیر کاهش شست‌وشو و کاهش مواجهه دیده می‌شود، نه از یک عدد جدا برای خود فیلتر. فرض‌ها همان فرض‌های صفحه محاسبه‌گر و نسخه عملی آن است.\n۶. ارزش اقتصادی\ndial-practical\n۷. انتخاب سیستم\nحفاظت خط وکیوم\n— فیلتر آنتی‌باکتریال به‌اضافه کیسه با فیلتر هیدروفوبیک\nقطع سرریز\n— فیلتر قطع‌کننده جریان روی همان مدار\nمدار با فیلتر متخلخل\n— جایی که مشخصات فنی فیلتر متخلخل با دستگاه جور است\n۸. تماس با فروش\nدرخواست مشاوره، نمونه، کاتالوگ یا پیشنهاد فنی و تجاری. فرم زیر سفارش قطعی ثبت نمی‌کند؛ خلاصه را برای واحد فروش می‌فرستد.\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nکاتالوگ جامع\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nبخش بیمارستان\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU / CCU)\nاورژانس (ER)\nبخش‌های بستری و جنرال\nکلینیک / مرکز جراحی محدود\nکل بیمارستان (تجهیز جامع)\nمیزان مصرف تقریبی\nتعداد تخت\nتعداد عمل ماهانه\nمصرف تقریبی کیسه‌های ساکشن در ماه\nنوع سیستم ساکشن\nساکشن مرکزی دیواری\nساکشن پرتابل و ترولی\nسیستم ترکیبی (دیواری + پرتابل)\nنیاز به مشاوره کارشناسی\nنام مرکز درمانی\nنام درخواست‌کننده\nشماره تماس / واتساپ\nثبت و دیدن خلاصه\nبستن\nخلاصه پیکربندی\nارسال در واتساپ واحد فروش\nارسال ایمیل به فروش"
      },
      "keywords": "راهکار کنترل آلودگی و حفاظت از سیستم ساکشن فیلتراسیون مدار وکیوم مرکزی راهکار کنترل آلودگی و حفاظت از سیستم ساکشن و مدار وکیوم مرکزی"
    },
    {
      "id": "page-sol-airway-care",
      "section": "solutions",
      "url": {
        "fa": "/solutions/airway-care/"
      },
      "text": {
        "fa": "راهکار ایمنی و مراقبت از راه هوایی (پروتکل دهانشویه کلرهگزیدین با مسواک ساکشن، پیشگیری از VAP و تثبیت لوله تراشه) (/solutions/airway-care/):\nخانه\n›\nراهکارها\n› ایمنی و مراقبت از راه هوایی\nایمنی و مراقبت از راه هوایی\nمحصولات تخصصی مراقبت از بیمار\nفعال\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\n۲. ایمنی و مراقبت از راه هوایی\nAirway Safety & Care\nتوسعه راهکارهای تخصصی برای مراقبت ایمن‌تر از بیماران\nمراقبت از راه هوایی و مدیریت ترشحات، از جنبه‌های مهم مراقبت بیماران در بخش‌های ویژه و سایر محیط‌های درمانی است. بهداشت دهان، تثبیت تجهیزات و کاهش خطرات مرتبط با فرایندهای مراقبت، نیازمند استفاده از محصولات تخصصی و روش‌های استاندارد است.\nآبادیس با بهره‌گیری از تجربیات خود در مدیریت ترشحات و توسعه تجهیزات پزشکی، مرحله جدیدی از فعالیت‌های تحقیق و توسعه را در حوزه ایمنی و مراقبت از راه هوایی آغاز کرده است.\nتوسعه محصولاتی همچون مسواک ساکشن، فیکسر لوله تراشه و تجهیزات مرتبط، بخشی از این مسیر است.\nرویکرد آبادیس در این حوزه بر سه محور متمرکز است:\nایمنی بیمار:\nتوسعه محصولاتی که به انجام ایمن‌تر فرایندهای مراقبت کمک کنند.\nسهولت مراقبت:\nتوجه به طراحی کاربردی و نیازهای پزشکان و پرستاران در محیط‌های بالینی.\nنوآوری تخصصی:\nبهره‌گیری از دانش مهندسی و شناخت نیازهای درمانی برای توسعه محصولات جدید.\nهدف ما گسترش توانمندی‌های تخصصی آبادیس و مشارکت مؤثرتر در ارتقای کیفیت مراقبت بیمارستانی است.\nآشنایی با مسیر توسعه محصولات مراقبت از راه هوایی\nفناوری و نوآوری؛ پیونددهنده راهکارهای آبادیس\nدر آبادیس، نوآوری تنها به توسعه یک محصول جدید محدود نمی‌شود؛ بلکه بخشی از نگاه ما به تولید، مدیریت و آینده کسب‌وکار است.\nبهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و ظرفیت‌های هوش مصنوعی (AI)، در کنار تحقیق و توسعه و زیرساخت‌های تولید، به ما کمک می‌کند تصمیم‌گیری، برنامه‌ریزی و فرایندهای سازمانی خود را بهبود بخشیم.\nما با رویکردی علمی و مبتنی بر یادگیری مستمر، تلاش می‌کنیم پیوند میان تجربه صنعتی، فناوری و نیازهای واقعی مراکز درمانی را تقویت کنیم.\nراهکارهایی برای سلامت انسان و آینده زمین\nتعهد آبادیس به توسعه پایدار، بخشی جدایی‌ناپذیر از نگاه ما به نوآوری و تولید است.\nدر\nخانواده سبز آبادیس\n، تلاش می‌کنیم توسعه صنعت سلامت با مسئولیت‌پذیری اجتماعی، مدیریت هوشمند منابع و حفاظت از محیط زیست همراه باشد.\nما به اثرگذاری واقعی باور داریم؛ اثری که از یک محصول آغاز می‌شود و می‌تواند به بهبود فرایندهای مراقبت، کاهش مصرف منابع و ساختن آینده‌ای پایدارتر کمک کند.\nنکات\nمسئله:\nمراقبت دهان و راه هوایی بیماران نیازمند مدیریت ترشحات، تثبیت مناسب لوله تراشه و دسترسی به ابزارهای کاربردی است.\nراهکار آبادیس:\nتوسعه مجموعه‌ای از محصولات مکمل برای تسهیل مراقبت دهان و کمک به ایمنی راه هوایی.\nاجزای راهکار:\nمسواک ساکشن، سواب دهانی، فیکسر لوله تراشه و ملزومات مرتبط؛ متناسب با وضعیت توسعه و عرضه هر محصول.\nکاربردها:\nمراقبت از بیماران بستری، به‌ویژه بیماران دارای لوله تراشه، مطابق دستورالعمل مصرف هر محصول.\nمزیت‌ها:\nسهولت مراقبت دهان، کمک به جمع‌آوری ترشحات و تثبیت لوله تراشه.\nارزش اقتصادی:\nکمک به مدیریت زمان مراقبت و مصرف ملزومات؛ قابل ارزیابی بر اساس الگوی مصرف و فرایندهای هر مرکز.\n۱. معرفی مسئله\nنیاز مراکز درمانی به ساکشن مطمئن، ایمن و متناسب با شرایط استفاده. این راهکار فقط به اندازه محصولاتی فعال است که واقعاً عرضه می‌شوند: مسواک ساکشن و نگهدارنده لوله تراشه، به‌اضافه تیوبی که مدار را وصل می‌کند.\n۲. معرفی راهکار\nمسواک ساکشن از راه تیوب به دستگاه ساکشن وصل می‌شود. نگهدارنده لوله تراشه لوله را در وضعیت مناسب دهان نگه می‌دارد. هر دو روی صفحه سایر محصولات می‌مانند و اینجا فقط به همان آدرس لینک می‌شوند.\n۳. اجزای راهکار\nمسواک ساکشن\nنگهدارنده لوله تراشه\nساکشن تیوب\n۴. کاربردها\nICU و مراقبت از بیمار اینتوبه\nاورژانس\nاتاق عمل، وقتی بهداشت دهان یا تثبیت لوله تراشه لازم است\nبخش‌های بستری با همین دو قلم\n۵. مزیت‌ها\nبهداشت دهان همراه با ساکشن، بدون یک صفحه محصول تازه\nتثبیت لوله تراشه با بند قابل تنظیم\nکاهش زخم لب و دهان، همان‌طور که در صفحه نگهدارنده آمده است\nسفارش فقط برای اقلام قابل عرضه\n۶. ارزش اقتصادی\nاین راهکار عدد صرفه‌جویی مستقل ندارد. اگر کیسه ساکشن هم در همان مرکز مصرف شود، فرض آب و شست‌وشو را باید در محاسبه‌گر دید، نه در این صفحه.\n۶. ارزش اقتصادی\ndial-practical\n۷. انتخاب سیستم\nپکیج مراقبت راه هوایی\n— مسواک ساکشن، نگهدارنده لوله تراشه و ساکشن تیوب\nفقط بهداشت دهان\n— مسواک ساکشن به‌اضافه تیوب\nفقط تثبیت لوله\n— نگهدارنده لوله تراشه\n۸. تماس با فروش\nدرخواست مشاوره، نمونه، کاتالوگ یا پیشنهاد فنی و تجاری. فرم زیر سفارش قطعی ثبت نمی‌کند؛ خلاصه را برای واحد فروش می‌فرستد.\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nکاتالوگ جامع\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nبخش بیمارستان\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU / CCU)\nاورژانس (ER)\nبخش‌های بستری و جنرال\nکلینیک / مرکز جراحی محدود\nکل بیمارستان (تجهیز جامع)\nمیزان مصرف تقریبی\nتعداد تخت\nتعداد عمل ماهانه\nمصرف تقریبی کیسه‌های ساکشن در ماه\nنوع سیستم ساکشن\nساکشن مرکزی دیواری\nساکشن پرتابل و ترولی\nسیستم ترکیبی (دیواری + پرتابل)\nنیاز به مشاوره کارشناسی\nنام مرکز درمانی\nنام درخواست‌کننده\nشماره تماس / واتساپ\nثبت و دیدن خلاصه\nبستن\nخلاصه پیکربندی\nارسال در واتساپ واحد فروش\nارسال ایمیل به فروش"
      },
      "keywords": "راهکار ایمنی و مراقبت از راه هوایی مسواک ساکشن فیکسر لوله تراشه پنومونی vap کلرهگزیدین راهکار ایمنی و مراقبت از راه هوایی (پروتکل دهانشویه کلرهگزیدین با مسواک ساکشن، پیشگیری از VAP و تثبیت لوله تراشه)"
    },
    {
      "id": "page-sol-waste-pva",
      "section": "solutions",
      "url": {
        "fa": "/solutions/waste-management-pva/"
      },
      "text": {
        "fa": "راهکار کنترل آلودگی و مدیریت پسماند با فناوری مواد و فیلم‌های محلول در آب PVA (/solutions/waste-management-pva/):\nخانه\n›\nراهکارها\n› کنترل آلودگی و مدیریت پسماند\nکنترل آلودگی و مدیریت پسماند\nفناوری مواد و محصولات آینده\nآینده / در حال توسعه\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\n۳. کنترل آلودگی و مدیریت پسماند\nContamination Control & Waste Management\nفناوری مواد؛ افقی جدید در توسعه راهکارهای پایدار\nکنترل آلودگی و مدیریت پسماندهای بیمارستانی، از چالش‌های مهم نظام سلامت و حفاظت از محیط زیست است. افزایش مصرف تجهیزات یکبارمصرف و ضرورت مدیریت ایمن پسماندها، نیاز به توسعه فناوری‌ها و راهکارهای جدید را بیش از گذشته آشکار می‌کند.\nآبادیس در ادامه مسیر نوآوری خود، تحقیق و توسعه در حوزه فناوری مواد و راهکارهای نوین کنترل آلودگی و مدیریت پسماند را از زمینه‌های آینده فعالیت خود قرار داده است.\nمطالعه و توسعه محصولات مبتنی بر پلی‌وینیل الکل (PVA)، فیلم‌های محلول در آب و فناوری‌های مرتبط، بخشی از این رویکرد آینده‌نگر است.\nاین مسیر بر سه اصل استوار است:\nنوآوری در مواد:\nبررسی قابلیت‌های مواد پیشرفته برای کاربردهای تخصصی پزشکی و بیمارستانی.\nمدیریت پسماند:\nتوسعه راهکارهایی با هدف بهبود فرایندهای جمع‌آوری، نگهداری و مدیریت پسماندهای مرتبط.\nپایداری:\nتوجه به مصرف منابع و ارزیابی اثرات محیط‌زیستی در طراحی و توسعه محصولات آینده.\nما معتقدیم ترکیب دانش مهندسی، تحقیق و توسعه و شناخت نیازهای مراکز درمانی می‌تواند زمینه‌ساز نسل جدیدی از محصولات تخصصی پزشکی باشد.\nآشنایی با فناوری‌ها و برنامه‌های توسعه آینده آبادیس\nفناوری و نوآوری؛ پیونددهنده راهکارهای آبادیس\nدر آبادیس، نوآوری تنها به توسعه یک محصول جدید محدود نمی‌شود؛ بلکه بخشی از نگاه ما به تولید، مدیریت و آینده کسب‌وکار است.\nبهره‌گیری از هوشمندی کسب‌وکار، هوش تجاری (BI)، تحلیل داده‌ها و ظرفیت‌های هوش مصنوعی (AI)، در کنار تحقیق و توسعه و زیرساخت‌های تولید، به ما کمک می‌کند تصمیم‌گیری، برنامه‌ریزی و فرایندهای سازمانی خود را بهبود بخشیم.\nما با رویکردی علمی و مبتنی بر یادگیری مستمر، تلاش می‌کنیم پیوند میان تجربه صنعتی، فناوری و نیازهای واقعی مراکز درمانی را تقویت کنیم.\nراهکارهایی برای سلامت انسان و آینده زمین\nتعهد آبادیس به توسعه پایدار، بخشی جدایی‌ناپذیر از نگاه ما به نوآوری و تولید است.\nدر\nخانواده سبز آبادیس\n، تلاش می‌کنیم توسعه صنعت سلامت با مسئولیت‌پذیری اجتماعی، مدیریت هوشمند منابع و حفاظت از محیط زیست همراه باشد.\nما به اثرگذاری واقعی باور داریم؛ اثری که از یک محصول آغاز می‌شود و می‌تواند به بهبود فرایندهای مراقبت، کاهش مصرف منابع و ساختن آینده‌ای پایدارتر کمک کند.\nنکات\nمسئله:\nجابه‌جایی اقلام آلوده و مدیریت پسماندهای بیمارستانی، نیازمند کنترل تماس، تفکیک مناسب و مصرف مسئولانه منابع است.\nراهکار آبادیس:\nتحقیق و توسعه در فناوری مواد و محصولات یکبارمصرف برای بهبود فرایندهای کنترل آلودگی و مدیریت اقلام آلوده.\nاجزای راهکار:\nرسیور یکبارمصرف برای جمع‌آوری اولیه؛ فیلم‌ها و کیسه‌های محلول در آب مبتنی بر PVA در مسیر تحقیق و توسعه، با کاربرد وابسته به طراحی و اعتبارسنجی.\nکاربردها:\nجمع‌آوری اولیه ترشحات و اقلام مصرف‌شده حین مراقبت؛ کاربردهای آینده برای جابه‌جایی اقلام آلوده، متناسب با محصول نهایی.\nمزیت‌ها:\nکاهش نیاز به شست‌وشوی ظروف چندبارمصرف و کمک به سامان‌دهی جمع‌آوری و جابه‌جایی اقلام آلوده.\nارزش اقتصادی:\nامکان کاهش زمان شست‌وشو، مصرف آب و مواد شوینده؛ ارزیابی صرفه اقتصادی و اثر محیط‌زیستی بر اساس چرخه مصرف هر محصول.\n۱. معرفی مسئله\nنیاز مراکز درمانی به ساکشن مطمئن، ایمن و متناسب با شرایط استفاده، در افق دورتر به جنس خود ظرف و پسماند عفونی هم مربوط می‌شود. محصولات PVA هنوز قابل سفارش نیستند.\n۲. معرفی راهکار\nآنچه امروز برای مدیریت پسماند مایع عرضه می‌شود همان کیسه ساکشن یکبارمصرف است. فناوری مواد و PVA در حال تحقیق و توسعه است و صفحه محصول جداگانه‌ای ندارد؛ مدخلش روی سایر محصولات به همین راهکار برمی‌گردد.\n۳. اجزای راهکار\nدر حال تحقیق و توسعه\nمحصولات PVA (مواد پلیمری زیست‌تخریب‌پذیر)\nکیسه‌های ساکشن\n۴. کاربردها\nهنوز به‌عنوان بسته قابل سفارش برای OR یا ICU معرفی نمی‌شود\nموضوع تحقیق: پسماند عفونی و مواد زیست‌تخریب‌پذیر\nتا زمان عرضه، جمع‌آوری مایع با کیسه ساکشن فعلی انجام می‌شود\n۵. مزیت‌ها\nجدا ماندن وعده آینده از فهرست قابل سفارش\nلینک به کیسه فعلی برای نیاز امروز مرکز\nیک مدخل PVA، بدون ساختن آدرس محصول تکراری\n۶. ارزش اقتصادی\nبرای PVA عدد صرفه‌جویی منتشر نشده است. هر برآوردی برای کیسه فعلی باید از محاسبه‌گر و نسخه عملی آن خوانده شود، با همان فرض آب، شوینده و زمان نیروی انسانی.\n۶. ارزش اقتصادی\ndial-practical\n۷. انتخاب سیستم\nبسته قابل سفارش نیست\n— تا پیش از اتمام تحقیق و توسعه، پیکربندی PVA برای فروش تعریف نشده است\nنیاز امروز\n— کیسه ساکشن ۱، ۲ و ۳ لیتری از صفحه اصلی خودش\nادامه کار\n— درخواست مشاوره تا واحد فروش موضوع را در مسیر توسعه ثبت کند\n۸. تماس با فروش\nدرخواست مشاوره، نمونه، کاتالوگ یا پیشنهاد فنی و تجاری. فرم زیر سفارش قطعی ثبت نمی‌کند؛ خلاصه را برای واحد فروش می‌فرستد.\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nکاتالوگ جامع\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nبخش بیمارستان\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU / CCU)\nاورژانس (ER)\nبخش‌های بستری و جنرال\nکلینیک / مرکز جراحی محدود\nکل بیمارستان (تجهیز جامع)\nمیزان مصرف تقریبی\nتعداد تخت\nتعداد عمل ماهانه\nمصرف تقریبی کیسه‌های ساکشن در ماه\nنوع سیستم ساکشن\nساکشن مرکزی دیواری\nساکشن پرتابل و ترولی\nسیستم ترکیبی (دیواری + پرتابل)\nنیاز به مشاوره کارشناسی\nنام مرکز درمانی\nنام درخواست‌کننده\nشماره تماس / واتساپ\nثبت و دیدن خلاصه\nبستن\nخلاصه پیکربندی\nارسال در واتساپ واحد فروش\nارسال ایمیل به فروش"
      },
      "keywords": "راهکار کنترل آلودگی و مدیریت پسماند فیلم محلول در آب pva پلی وینیل الکل فناوری مواد راهکار کنترل آلودگی و مدیریت پسماند با فناوری مواد و فیلم‌های محلول در آب PVA"
    },
    {
      "id": "page-sol-or-efficiency",
      "section": "solutions",
      "url": {
        "fa": "/solutions/or-efficiency/"
      },
      "text": {
        "fa": "راهکار کارایی اتاق عمل (آماده‌سازی سریع بین جراحی‌ها و اتصال سری ۱۲ لیتری) (/solutions/or-efficiency/):\nخانه\n›\nراهکارها\n› کارایی اتاق عمل\nکارایی اتاق عمل\nپکیج اتاق عمل پرتابل\nفعال\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\n۱. معرفی مسئله\nنیاز مراکز درمانی به ساکشن مطمئن، ایمن و متناسب با شرایط استفاده. در این راهکار مسئله، جمع‌آوری مایعات و ترشحات حین عمل یا مراقبت است، بدون شست‌وشوی مکرر مخزن و بدون بازماندن مدار.\n۲. معرفی راهکار\nسیستم ساکشن آبادیس در این راهکار کیسه یکبارمصرف را داخل مخزن می‌نشاند، تیوب و اتصالات مدار بیمار را به همان مجموعه می‌رسانند و درِ کیسه با فیلتر هیدروفوبیک از سرریز به سمت خلأ محافظت می‌کند. هر جزء صفحه اصلی خودش را دارد.\n۳. اجزای راهکار\nپایه ساکشن پرتابل (ترولی)\nکیسه‌های ساکشن\nساکشن تیوب\nاتصالات\nمخازن\n۴. کاربردها\nاتاق عمل (OR)\nاتاق عمل با ست پرتابل\nاتاق عمل، وقتی بهداشت دهان یا تثبیت لوله تراشه لازم است\n۵. مزیت‌ها\nایمنی مدار بسته و کاهش تماس با مایع\nنصب روی پایه دیواری یا پرتابل، تکی یا سری\nنصب و جابه‌جایی با ترولی و گیره\nحذف بخش بزرگی از شست‌وشوی مخزن\n۶. ارزش اقتصادی\nمحاسبه‌گر صرفه‌جویی و نسخه عملی آن، گردش‌کار کیسه یکبارمصرف را با شست‌وشوی مخزن چندبارمصرف مقایسه می‌کنند: آب، ماده شوینده، زمان نیروی انسانی و انرژی. عدد به تعداد تخت، نوع بخش و الگوی مصرف همان مرکز بستگی دارد.\n۶. ارزش اقتصادی\ndial-practical\n۷. انتخاب سیستم\nپکیج اتاق عمل پرتابل\n— ترولی، کیسه ساکشن، تیوب و اتصالات\nپکیج اتاق عمل پرتابل\n— ترولی، مخزن، کیسه، تیوب و اتصالات\n۸. تماس با فروش\nدرخواست مشاوره، نمونه، کاتالوگ یا پیشنهاد فنی و تجاری. فرم زیر سفارش قطعی ثبت نمی‌کند؛ خلاصه را برای واحد فروش می‌فرستد.\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nکاتالوگ جامع\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nبخش بیمارستان\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU / CCU)\nاورژانس (ER)\nبخش‌های بستری و جنرال\nکلینیک / مرکز جراحی محدود\nکل بیمارستان (تجهیز جامع)\nمیزان مصرف تقریبی\nتعداد تخت\nتعداد عمل ماهانه\nمصرف تقریبی کیسه‌های ساکشن در ماه\nنوع سیستم ساکشن\nساکشن مرکزی دیواری\nساکشن پرتابل و ترولی\nسیستم ترکیبی (دیواری + پرتابل)\nنیاز به مشاوره کارشناسی\nنام مرکز درمانی\nنام درخواست‌کننده\nشماره تماس / واتساپ\nثبت و دیدن خلاصه\nبستن\nخلاصه پیکربندی\nارسال در واتساپ واحد فروش\nارسال ایمیل به فروش"
      },
      "keywords": "راهکار کارایی اتاق عمل جراحی سنگین اتصال سری ترولی راهکار کارایی اتاق عمل (آماده‌سازی سریع بین جراحی‌ها و اتصال سری ۱۲ لیتری)"
    },
    {
      "id": "page-sol-icu-anesthesia",
      "section": "solutions",
      "url": {
        "fa": "/solutions/icu-anesthesia/"
      },
      "text": {
        "fa": "راهکار مراقبت‌های ویژه (ICU/CCU) و بیهوشی (/solutions/icu-anesthesia/):\nخانه\n›\nراهکارها\n› مراقبت‌های ویژه و بیهوشی\nمراقبت‌های ویژه و بیهوشی\nICU با ساکشن دیواری\nفعال\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\n۱. معرفی مسئله\nنیاز مراکز درمانی به ساکشن مطمئن، ایمن و متناسب با شرایط استفاده. اینجا مسئله، چیدن خود سیستم است: خروجی دیواری، دستگاه پرتابل، یا ترکیبی از هر دو، با پایه‌ای که مخزن و کیسه را سر جایش نگه می‌دارد.\n۲. معرفی راهکار\nاجزای آبادیس در این راهکار کنار هم یک سیستم قابل سفارش می‌سازند: پایه یا ترولی، گیره دیواری، مخزن، کیسه، تیوب، رگولاتور و فیلتر حفاظتی. صفحه هیچ‌کدام تکرار نمی‌شود؛ از اینجا فقط به صفحه اصلی همان قطعه می‌روید.\n۳. اجزای راهکار\nساکشن دیواری\nکیسه‌های ساکشن\nفیلترها\nرگولاتور\nمسواک ساکشن\nنگهدارنده لوله تراشه\n۴. کاربردها\nICU با ساکشن دیواری\nICU و مراقبت از بیمار اینتوبه\nاورژانس\nبخش‌هایی که ساکشن مرکزی باید از سرریز مایع محافظت شود\n۵. مزیت‌ها\nیک زبان مشترک بین ست دیواری و ست پرتابل\nحفاظت مدار با فیلتر و کیسه\nبهداشت دهان همراه با ساکشن، بدون یک صفحه محصول تازه\nتثبیت لوله تراشه با بند قابل تنظیم\n۶. ارزش اقتصادی\nصرفه‌جویی این راهکار همان فرض محاسبه‌گر است: کمتر شستن مخزن، وقتی کیسه یکبارمصرف جای تخلیه و شست‌وشو را می‌گیرد. انتخاب دیواری یا پرتابل هزینه تجهیزات را عوض می‌کند و در فرم فروش جدا می‌شود.\n۶. ارزش اقتصادی\ndial-practical\n۷. انتخاب سیستم\nپکیج ساکشن دیواری ICU\n— ساکشن دیواری، کیسه، فیلتر و رگولاتور\nپکیج مراقبت راه هوایی\n— مسواک ساکشن، نگهدارنده لوله تراشه و ساکشن تیوب\n۸. تماس با فروش\nدرخواست مشاوره، نمونه، کاتالوگ یا پیشنهاد فنی و تجاری. فرم زیر سفارش قطعی ثبت نمی‌کند؛ خلاصه را برای واحد فروش می‌فرستد.\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nکاتالوگ جامع\nاستعلام قیمت\nدرخواست راهکار مناسب مرکز درمانی من\nبخش بیمارستان\nاتاق عمل (OR)\nمراقبت‌های ویژه (ICU / CCU)\nاورژانس (ER)\nبخش‌های بستری و جنرال\nکلینیک / مرکز جراحی محدود\nکل بیمارستان (تجهیز جامع)\nمیزان مصرف تقریبی\nتعداد تخت\nتعداد عمل ماهانه\nمصرف تقریبی کیسه‌های ساکشن در ماه\nنوع سیستم ساکشن\nساکشن مرکزی دیواری\nساکشن پرتابل و ترولی\nسیستم ترکیبی (دیواری + پرتابل)\nنیاز به مشاوره کارشناسی\nنام مرکز درمانی\nنام درخواست‌کننده\nشماره تماس / واتساپ\nثبت و دیدن خلاصه\nبستن\nخلاصه پیکربندی\nارسال در واتساپ واحد فروش\nارسال ایمیل به فروش"
      },
      "keywords": "راهکار مراقبت های ویژه و بیهوشی icu ccu راهکار مراقبت‌های ویژه (ICU/CCU) و بیهوشی"
    },
    {
      "id": "page-csr-zagros",
      "section": "csr",
      "url": {
        "fa": "/csr/"
      },
      "text": {
        "fa": "صفحه مسئولیت اجتماعی آبادیس — پویش نجات زاگرس و کاشت درختان بلوط به نام بیمارستان‌ها (/csr/):\nپویش نجات زاگرس · کاشت نهال بلوط\nنجات زاگرس،‌مسئولیت اجتماعی آبادیس\nکاشت نهال بلوط در ارتفاعات زاگرس؛ تا مکانی به نام آبادیس و به یاد صنعت سلامت کشور ثبت شود.\nداستان پویش\nصفحهٔ فعلی پویش \n+\n۰\nمرکز درمانی\nمراکز درمانی همراه آبادیس\n+\n۱٬۲۸۴\nمرکز درمانی\n+۱۰۰۰\nنهال بلوط تا اردیبهشت ۱۴۰۳\n+۱۰۰۰\nمرکز درمانی؛ اعضای خانواده آبادیس\n۸۰۰\nنفر شرکت‌کننده در همایش نجات زاگرس\nزاگرس\nجنگل‌های زاگرس به‌عنوان یکی از مهم‌ترین ذخایر اکولوژیکی کشور، طی سال‌های گذشته به دلایل متعددی از جمله آتش‌سوزی‌های گسترده، کشاورزی غیر اصولی و فعالیت‌های انسانی، دچار خسارت‌های جبران‌ناپذیری شده‌اند. طبق آمار، تنها در سال ۱۳۹۵ بیش از ۷۵ مورد آتش‌سوزی منجر به نابودی حدود ۹۵۰ هکتار از جنگل‌های زاگرس شد.\nهمایش نجات زاگرس فرصتی است برای طرح یک راهکار عملیاتی، ویژه ی جنگل‌های زاگرس در راستای حفظ و نگهداری و احیاء جنگل های سوخته و جوان سازی جنگل های کهنسال. این راهکار از طریق کاشت هزارن نهال بلوط شروع می شود.\nبدین جهت آبادیس قدم بزرگی در راستای مسئولیت اجتماعی خود برداشت و با همکاری شرکت ایده‌پردازان نواندیش فردا با نام تجاری (\nDpaper\n) برای نجات زاگرس به تعداد اعضای خانواده خود که بیش از ۱۰۰۰ مرکز درمانی می باشد؛ با کاشت بلوط در روز درختکاری اثرگذاری خود را به طبیعت اثبات کرد و تا اردیبهشت سال 1403 به تعداد 1000 عدد می‌رساند تا در ارتفاعات زاگرس مکانی به نام آبادیس و به یاد صنعت سلامت کشور ثبت شود.\nهمایش نجات زاگرس\nدر تاریخ سه‌شنبه ۱۵ اسفندماه ۱۴۰۲، همزمان با روز درختکاری، همایش نجات زاگرس با حضور فعالان محیط زیست، متخصصان حوزه منابع طبیعی و حامیان این حرکت مردمی در مرکز همایش‌های بین‌المللی دانشگاه علم و فرهنگ برگزار شد. این رویداد به‌صورت حضوری و آنلاین و با مشارکت حدود ۸۰۰ نفر از علاقه‌مندان و کنشگران حوزه محیط زیست برگزار گردید.\nعلاوه بر شرکت مخازن طبی آبادیس، شرکت شاتل، دیگر برندهای فعال بخش خصوصی و جمعی از هنرمندان مطرح کشور نیز از حامیان این رویداد و پروژه بزرگ کاشت بلوط در زاگرس بودند.\nدر این همایش، بزرگانی که دغدغه حفاظت از محیط زیست را دارند، به سخنرانی و تبادل نظر پرداختند و تأکید کردند که مشارکت صنایع در پویش‌های محیط‌زیستی، گامی مهم در جهت توسعه پایدار است.\nمدیران مخازن طبی آبادیس به پاس همکاری با مراکز درمانی از سال‌های گذشته و همچنین اهدای لوح کاشت نهال بلوط در زاگرس به نام بیمارستان‌های پیشرو در کنترل عفونت به صورت حضوری با روسا و مدیران بیمارستان‌ها دیدار کردند.\nاین دیدارها مورد استقبال فراوان رؤسای بیمارستان‌ها قرار گرفت؛ و رؤسای بیمارستان‌ها برای همراهی و همدلی، پویش آبادیس در راستای حفظ محیط زیست و نجات زاگرس را حمایت کردند.\nمسیر پویش\nروز درختکاری\nآغاز کاشت بلوط به تعداد اعضای خانواده آبادیس؛ بیش از ۱۰۰۰ مرکز درمانی.\n۱۵ اسفند ۱۴۰۲\nهمایش نجات زاگرس در مرکز همایش‌های بین‌المللی دانشگاه علم و فرهنگ، با مشارکت حدود ۸۰۰ نفر.\nاردیبهشت ۱۴۰۳\nرساندن شمار نهال‌ها به 1000 عدد در ارتفاعات زاگرس.\n۳۰ تیر ۱۴۰۳\nحمایت آبادیس از کارزار درخواست نجات زاگرس؛ مدیران و پرسنل آبادیس این کارزار را امضا نمودند.\nکارزار درخواست نجات زاگرس\nهچنین مجموعه آبادیس حامی کارزار درخواست نجات زاگرس که توسط انجمن‌های دوستدار طبیعت در تاریخ ۳۰ تیر ماه ۱۴۰۳ آغاز شده است؛ می‌باشد. مدیران مجموعه آبادیس و پرسنل آن از این کارزار حمایت کرده و این کارزار را امضا نمودند.\nمتن کارزار درخواست نجات زاگرس\nجناب آقای دکتر پزشکیان ریاست محترم جمهوری اسلامی ایران\nبا سلام و احترام و تبریک انتخاب شایسته جنابعالی به ریاست دولت چهاردهم،\nقطعاً استحضار دارید که «زاگرس»، این کهن زیستگاه تمدن ایرانی، در معرض خطر جدی نابودی قرار دارد. آتش‌سوزی‌های مهلک و پیاپی از کهگیلویه و بویراحمد و لرستان تا کرمانشاه و کردستان و آذربایجان، هر ساله هزاران میلیارد تومان خسارت به منابع ملی کشور وارد می‌آورد. با توجه به وابستگی حیات طبیعی ایران به جنگل‌های زاگرس، اثرات مخرب این آتش‌سوزی‌ها به‌ویژه در این جنگل‌ها مشهودتر است.\n۱. ذخایر زیرزمینی آب زاگرس، اصلی‌ترین منابع آبی کشور را تشکیل می‌دهند و نفوذ و تجمع آب در این لایه‌ها به واسطه جنگل‌ها و پوشش گیاهی زاگرس ممکن می‌شود.\n۲. جنگل‌های زاگرس به عنوان فیلتر طبیعی برای جلوگیری از وزش غبار به ایران مرکزی و تعدیل‌کننده اکوسیستم حرارتی و رطوبتی کشور عمل می‌کنند. این جنگل‌ها جذب‌کننده ابرهای باران‌زا به تمام پهنه کشور هستند و ارزش آنها به عنوان بخشی از سرمایه ملی و ذخیرگاه حیاتی و گیاهی و جانوری کشور غیرقابل انکار است. هم‌اکنون یک چهارم از سکونتگاه‌های شهری و روستایی ایران در دامنه‌ها و دشت‌های میانی زاگرس از آذربایجان تا خلیج فارس استقرار یافته‌اند.\nاز شما و دولت دانش‌محور جنابعالی تقاضا داریم به‌طور فوری و کارشناسانه به این مسأله ورود کنید. برای همفکری با شما و دولت محترم، رئوس پیشنهادات ما به شرح زیر است:\n۱. تجهیز ادارات منابع طبیعی استان‌های حوزه زاگرس به ادوات و تجهیزات پیشرفته برای مقابله سریع با حریق.\n۲. تهیه و تأمین هواپیماها و هلی‌کوپترهای آب‌پاش از شرکت‌های داخلی و خارجی در فصل تابستان که در آماده‌باش کامل برای ادارات منابع طبیعی یا مدیریت بحران استان‌ها، به ویژه استان کرمانشاه، قرار گیرد.\n۳. استفاده فوری از هلی‌کوپترهای در اختیار هلال‌احمر، هوانیروز و سپاه برای اطفاء حریق جنگل‌ها و تجهیز آنها در اختیار ادارات کل منابع طبیعی و سرجنگلداری قرار داده شود.\n۴. به عنوان یک طرح اضطراری و پیشتاز، لازم است تعداد کافی پست‌های اطفاء حریق و حفاظت از جنگل‌ها با قابلیت پوشش منطقه‌ای و تجهیزات کافی در مناطق خطرزا احداث شود. در مرحله اول، احداث ۱۰ پست در استان کرمانشاه ضروری به نظر می‌رسد.\n۵. سازماندهی روستانشینان منطقه و تأمین تجهیزات لازم برای واکنش و مقابله سریع با آتش‌سوزی‌ها و به رسمیت شناختن این تشکل‌ها که به تجربه کارآیی خود را اثبات کرده‌اند، از جمله اقدامات اساسی و پیشگام خواهد بود.\n۶. لازم است نقشه پهنه‌بندی خطر آتش‌سوزی برای استان کرمانشاه (و سایر استان‌های حوزه زاگرس) تهیه شده و چگونگی واکنش و دسترسی سریع به این مناطق در هنگام بروز خطر آموزش داده شود.\n۷. ادارات کل منابع طبیعی با همکاری مدیریت بحران استان باید برنامه ویژه مدیریت بحران آتش‌سوزی جنگل‌های زاگرس را طی مطالعات تخصصی تهیه کرده و در آن ضمن پیش‌بینی و پیش‌نگری کافی، چگونگی اجرای اقدامات اطفاء و ایجاد موانع فیزیکی در مسیر حریق‌ها را ارائه دهند.\n۸. و سرانجام، علت اصلی آتش‌سوزی‌ها خشکسالی و کمبود رطوبت در پهنه زاگرس است. با انتقال شاخه کوچکی از طرح انتقال آب سیروان سردسیری به حوزه زاگرس و ایجاد مقداری رطوبت، حیات گیاهی پوشش سبز زاگرس تداوم بهتری خواهد یافت. این پیشنهاد لازم است توسط وزارت نیرو، وزارت جهاد کشاورزی و سازمان جنگل‌ها و مراتع کشور مورد مطالعه و اجرایی قرار گیرد.\nدر پایان، ما دست در دست شما برای نجات ایران رنجور و خسته، آماده هستیم.\nبا احترام و امید به اقدام مؤثر\nما به اندازه ی"
      },
      "keywords": "مسئولیت اجتماعی پویش نجات زاگرس کاشت درخت بلوط جنگل های زاگرس دیوار افتخار صفحه مسئولیت اجتماعی آبادیس — پویش نجات زاگرس و کاشت درختان بلوط به نام بیمارستان‌ها"
    },
    {
      "id": "hospitals-province-آذربایجان-شرقی",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان آذربایجان شرقی در نقشه خانواده سبز آبادیس (مجموعاً 57 مرکز شامل 57 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: Ostad Alinasab Hospital (تبریز)، بیمارستان (Khodaafarin)، بیمارستان ٢٩ بهمن (تبریز)، بیمارستان آیت الله کوه کمری (مرند)، بیمارستان استاد شهریار (بستان آباد)، بیمارستان استاد عالی نسب (Tabriz)، بیمارستان الزهرا (Tabriz)، بیمارستان الغدیر ناجا (تبریز)، بیمارستان امام حسین (هریز)، بیمارستان امام حسین (ع) (هشترود)، بیمارستان امام خمینی (عجب شیر)، بیمارستان امام خمینی (اسکو)، بیمارستان امام خمینی (Sarab)، بیمارستان امام خمینی ( قدیمی) (Sarab)، بیمارستان امام خمینی (ره) (بناب)، بیمارستان امام خمینی سراب ( جدید) (Sarab)، بیمارستان امام رضا (تبریز)، بیمارستان امام سجاد (Tabriz)، بیمارستان امام سجاد (دانشگاه آزاد) (Tabriz)، بیمارستان امام علی (تبریز)، بیمارستان امام علی(ع) (مراغه)، بیمارستان امید باسمنج (باسمنج)، بیمارستان امیرالمومنین چاراویماق (Charuymaq)، بیمارستان بابک (تبریز)، بیمارستان باقرالعلوم (اهر)، بیمارستان برکت امام خمینی (Mianeh)، بیمارستان برکت امام خمینی (Mianeh)، بیمارستان تخصصی اعصاب و روان فجر (Tabriz)، بیمارستان چشم پزشکی نیکوکاری (تبریز)، بیمارستان خاتم‌الانبیاء (ص) (میانه)، بیمارستان خصوصی در حال ساخت (مراغه)، بیمارستان خصوصی شمس تبریز (تبریز)، بیمارستان خصوصی نجات (تیریز)، بیمارستان دکتر ساجدی (هادیشهر)، بیمارستان دولتی بندرشرفخانه (شرافخانه)، بیمارستان رازی (تبریز)، بیمارستان رازی (Marand)، بیمارستان زکریا (Tabriz)، بیمارستان سینا (Maragheh)، بیمارستان شفا (تبریز)، بیمارستان شهدا (تبریز)، بیمارستان شهریار (تبریز)، بیمارستان شهید بهشتی (Maragheh)، بیمارستان شهید بهشتی زنان زایمان و کودکان (Maragheh)، بیمارستان شهید محلاتی (تبریز)، بیمارستان شهید مدنی (تبریز)، بیمارستان شهید مدنی آذرشهر (Azarshahr)، بیمارستان طالقانی (تبریز)، بیمارستان علامه جعفری (ورزقان)، بیمارستان علوی (Tabriz)، بیمارستان فارابی (ملکان)، بیمارستان فاطمیه شبستر (شبستر)، بیمارستان فوق تخصصی کودکان شهدای بناب (بناب)، بیمارستان کلیوی امیرالمؤمنین (تبریز)، بیمارستان کودکان زهرا مردانی آذری (تبریز)، بیمارستان ولیعصر تبریز (تبریز)، ساختمان بیمارستان (بناب)"
      },
      "keywords": "بیمارستان های استان آذربایجان شرقی مراکز درمانی آذربایجان شرقی مشتریان آبادیس در آذربایجان شرقی خانواده سبز آذربایجان شرقی Ostad Alinasab Hospital بیمارستان بیمارستان ٢٩ بهمن بیمارستان آیت الله کوه کمری بیمارستان استاد شهریار بیمارستان استاد عالی نسب بیمارستان الزهرا بیمارستان الغدیر ناجا بیمارستان امام حسین بیمارستان امام حسین (ع) بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی ( قدیمی) بیمارستان امام خمینی (ره) بیمارستان امام خمینی سراب ( جدید) بیمارستان امام رضا بیمارستان امام سجاد بیمارستان امام سجاد (دانشگاه آزاد) بیمارستان امام علی بیمارستان امام علی(ع) بیمارستان امید باسمنج بیمارستان امیرالمومنین چاراویماق بیمارستان بابک بیمارستان باقرالعلوم بیمارستان برکت امام خمینی بیمارستان برکت امام خمینی بیمارستان تخصصی اعصاب و روان فجر بیمارستان چشم پزشکی نیکوکاری بیمارستان خاتم‌الانبیاء (ص) بیمارستان خصوصی در حال ساخت بیمارستان خصوصی شمس تبریز بیمارستان خصوصی نجات بیمارستان دکتر ساجدی بیمارستان دولتی بندرشرفخانه بیمارستان رازی بیمارستان رازی بیمارستان زکریا بیمارستان سینا بیمارستان شفا بیمارستان شهدا بیمارستان شهریار بیمارستان شهید بهشتی بیمارستان شهید بهشتی زنان زایمان و کودکان بیمارستان شهید محلاتی بیمارستان شهید مدنی بیمارستان شهید مدنی آذرشهر بیمارستان طالقانی بیمارستان علامه جعفری بیمارستان علوی بیمارستان فارابی بیمارستان فاطمیه شبستر بیمارستان فوق تخصصی کودکان شهدای بناب بیمارستان کلیوی امیرالمؤمنین بیمارستان کودکان زهرا مردانی آذری بیمارستان ولیعصر تبریز ساختمان بیمارستان"
    },
    {
      "id": "hospitals-province-آذربایجان-غربی",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان آذربایجان غربی در نقشه خانواده سبز آبادیس (مجموعاً 44 مرکز شامل 43 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: Haji Omaran Hospital (Piranshahr)، بیمارستان 164 تختی _مهر امام علی (Takab)، بیمارستان آذربایجان (ارومیه)، بیمارستان آموزشی و درمانی امام خمینی (ارومیه)، بیمارستان آیت‌الله طالقانی (ارومیه)، بیمارستان ارتش (ارومیه)، بیمارستان امام خمینی (سردشت)، بیمارستان امام خمینی (پیرانشهر)، بیمارستان امام خمینی (Mahabad)، بیمارستان امام خمینی (نقده)، بیمارستان امام خمینی (نقده)، بیمارستان امام خمینی (خوی)، بیمارستان امام خمینی سردشت (سردشت)، بیمارستان امام خمینی شهرستان چایپاره (قره ضیاالدین)، بیمارستان امید (Urumia)، بیمارستان باروق (باروق)، بیمارستان بهشتی (Chaldoran)، بیمارستان تامین اجتماعی (Miandoab)، بیمارستان تامین اجتماعی امام رضا (ارومیه)، بیمارستان جامع زنان و زایمان کوثر (Urumia)، بیمارستان حضرت فاطمه الزهرا (س) (میاندوآب)، بیمارستان خاتم الانبیاء (سلماس)، بیمارستان خیریه آیت الله خویی (خوی)، بیمارستان دکتر صولتی (ارومیه)، بیمارستان رازی (Urumia)، بیمارستان شفا (Urumia)، بیمارستان شمس (Urumia)، بیمارستان شهدا (Takab)، بیمارستان شهید دکتر قلی پور (بوکان)، بیمارستان شهید راثی (شاهین دژ)، بیمارستان شهید سلیمانی (Piranshahr)، بیمارستان شهید عارفیان (ارومیه)، بیمارستان شهید مدنی (خوی)، بیمارستان شهید مطهری (ارومیه)، بیمارستان عباسی (میاندوآب)، بیمارستان فاطمه الزهرا (نقده)، بیمارستان فجر ماکو (Maku)، بیمارستان قدس (Maku)، بیمارستان قمر بنی هاشم (Khoy)، بیمارستان میرآوه (Sardasht)، بیمارستان میلاد (Urumia)، بیمارستان نبی اکرم (اشنویه)، محوطه بیمارستان (Poldasht)\n• مراکز جراحی: مرکز جراحی دکتر تیزرو (Urumia)"
      },
      "keywords": "بیمارستان های استان آذربایجان غربی مراکز درمانی آذربایجان غربی مشتریان آبادیس در آذربایجان غربی خانواده سبز آذربایجان غربی Haji Omaran Hospital بیمارستان 164 تختی _مهر امام علی بیمارستان آذربایجان بیمارستان آموزشی و درمانی امام خمینی بیمارستان آیت‌الله طالقانی بیمارستان ارتش بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی سردشت بیمارستان امام خمینی شهرستان چایپاره بیمارستان امید بیمارستان باروق بیمارستان بهشتی بیمارستان تامین اجتماعی بیمارستان تامین اجتماعی امام رضا بیمارستان جامع زنان و زایمان کوثر بیمارستان حضرت فاطمه الزهرا (س) بیمارستان خاتم الانبیاء بیمارستان خیریه آیت الله خویی بیمارستان دکتر صولتی بیمارستان رازی بیمارستان شفا بیمارستان شمس بیمارستان شهدا بیمارستان شهید دکتر قلی پور بیمارستان شهید راثی بیمارستان شهید سلیمانی بیمارستان شهید عارفیان بیمارستان شهید مدنی بیمارستان شهید مطهری بیمارستان عباسی بیمارستان فاطمه الزهرا بیمارستان فجر ماکو بیمارستان قدس بیمارستان قمر بنی هاشم بیمارستان میرآوه بیمارستان میلاد بیمارستان نبی اکرم محوطه بیمارستان مرکز جراحی دکتر تیزرو"
    },
    {
      "id": "hospitals-province-اردبیل",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان اردبیل در نقشه خانواده سبز آبادیس (مجموعاً 20 مرکز شامل 17 بیمارستان و 3 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان آرتا (Ardabil)، بیمارستان ارس (Parsabad)، بیمارستان امام خمینی (Ardabil)، بیمارستان امام خمینی (پارس آباد)، بیمارستان امام خمینی (Namin)، بیمارستان امام خمینی (خلخال)، بیمارستان امام خمینی (ره) نمین (Namin)، بیمارستان امام خمینی کوثر (Kowsar)، بیمارستان امام رضا (ع) (Ardabil)، بیمارستان تامین اجتماعی سبلان (Ardabil)، بیمارستان تخصصی روانپزشکی ایثار (اردبیل)، بیمارستان تخصصی قائم (Ardabil)، بیمارستان دکتر شهید سیدحسین فاطمی (Ardabil)، بیمارستان شهدای پارس آباد (پارس آباد)، بیمارستان علی اصغر (اردبیل)، بیمارستان ولایت (گرمی)، بیمارستان ولیعصر عج (Meshginshahr)\n• مراکز جراحی: مرکز جراحی آراد (Ardabil)، مرکز جراحی تخصصی و فوق‌تخصصی چشم پزشکی نور (Ardabil)، مرکز جراحی حافظ (Ardabil)"
      },
      "keywords": "بیمارستان های استان اردبیل مراکز درمانی اردبیل مشتریان آبادیس در اردبیل خانواده سبز اردبیل بیمارستان آرتا بیمارستان ارس بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی (ره) نمین بیمارستان امام خمینی کوثر بیمارستان امام رضا (ع) بیمارستان تامین اجتماعی سبلان بیمارستان تخصصی روانپزشکی ایثار بیمارستان تخصصی قائم بیمارستان دکتر شهید سیدحسین فاطمی بیمارستان شهدای پارس آباد بیمارستان علی اصغر بیمارستان ولایت بیمارستان ولیعصر عج مرکز جراحی آراد مرکز جراحی تخصصی و فوق‌تخصصی چشم پزشکی نور مرکز جراحی حافظ"
    },
    {
      "id": "hospitals-province-اصفهان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان اصفهان در نقشه خانواده سبز آبادیس (مجموعاً 83 مرکز شامل 82 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: (بیمارستان ساعی( شیر و خورشید سابق (Khomeinishahr)، بیمارستان  شریعتی (Isfahan)، بیمارستان ۵۷۷ ارتش (Isfahan)، بیمارستان ۵۷۷ ارتش (Isfahan)، بیمارستان آفتاب (Khorobiyabanak)، بیمارستان آیت الله کاشانی (Isfahan)، بیمارستان آیت الله گلپایگانی (Golpayegan)، بیمارستان اخوان (کاشان)، بیمارستان اسپادانا (Isfahan)، بیمارستان اصفهان (Isfahan)، بیمارستان الزهرا (Isfahan)، بیمارستان امام حسن مجتبی (Aran-o-Bidgol)، بیمارستان امام حسین (Golpayegan)، بیمارستان امام حسین_تخصصی کودکان (Isfahan)، بیمارستان امام خمینی (Isfahan)، بیمارستان امام خمینی فلاورجان (Falavarjan)، بیمارستان امیرالمومنین (Isfahan)، بیمارستان امیرالمومنین (Shahreza)، بیمارستان امین (Isfahan)، بیمارستان بوعلی چادگان (Chadegan)، بیمارستان بهشتی (Ardestan)، بیمارستان بهنیا (Tiran-o-Korun)، بیمارستان تخصصی اعصاب و روان شهید مدرس (Najafabad)، بیمارستان تخصصی رز (Isfahan)، بیمارستان تخصصی روانپزشکی شهید رجایی اصفهان (Najafabad)، بیمارستان تخصصی عسکریه (Isfahan)، بیمارستان تخصصی نگاه (Najafabad)، بیمارستان ثامن (Aran-o-Bidgol)، بیمارستان جوادالائمه (ع) (Aran-o-Bidgol)، بیمارستان حجتیه (Isfahan)، بیمارستان حشمتیه حبیبیان (Nain)، بیمارستان حضرت زینب (Isfahan)، بیمارستان حضرت محمد (Shahinshahro Meymeh)، بیمارستان خاتم الانبیا (Natanz)، بیمارستان خانواده (Isfahan)، بیمارستان خورشید (Isfahan)، بیمارستان در دست ساخت (Nain)، بیمارستان رسول اکرم (Fereydunshahr)، بیمارستان زنان و زایمان شبیه خوانی (Kashan)، بیمارستان زواره (Ardestan)، بیمارستان ساغر یغمایی (Khorobiyabanak)، بیمارستان سپاهان (Isfahan)، بیمارستان سعدی (Isfahan)، بیمارستان سوانح سوختگی امام موسی کاظم (Isfahan)، بیمارستان سید الشهدا (Aran-o-Bidgol)، بیمارستان سیدالشهدا (Semirom)، بیمارستان سیدالشهدا (امید) (اصفهان)، بیمارستان سینا (Isfahan)، بیمارستان سینا (Mobarakeh)، بیمارستان شهدا (Dehaghan)، بیمارستان شهدای لنجان (Lenjan)، بیمارستان شهید بهشتی (Isfahan)، بیمارستان شهید بهشتی کاشان (Kashan)، بیمارستان شهید چمران (Isfahan)، بیمارستان شهید رجایی (Faridan)، بیمارستان صدوقی (Isfahan)، بیمارستان صدیقه طاهره (Isfahan)، بیمارستان عیسی بن مریم (اصفهان)، بیمارستان غرضی (Isfahan)، بیمارستان فارابی (Isfahan)، بیمارستان فاطمه زهرا (Najafabad)، بیمارستان فاطمیه (Khansar)، بیمارستان فاطمیه بادرود (Natanz)، بیمارستان فردوس (Isfahan)، بیمارستان فیض (Isfahan)، بیمارستان قهدریجان (Falavarjan)، بیمارستان کوشک (Khomeinishahr)، بیمارستان گلدیس (Shahin Shahr)، بیمارستان متینی (Kashan)، بیمارستان محمد رسول الله (Mobarakeh)، بیمارستان مطهری (Lenjan)، بیمارستان منتظری (Najafabad)، بیمارستان مهرگان (Isfahan)، بیمارستان میرک زاده (Ardestan)، بیمارستان میلاد (Kashan)، بیمارستان میلاد (Isfahan)، بیمارستان نفت (Isfahan)، بیمارستان نقوی (Kashan)، بیمارستان نهم دی منظریه (Khomeinishahr)، بیمارستان زهرای مرضیه (Isfahan)، بیمارستان یثربی (Kashan)، محل احداث بیمارستان امام رضا ع (Tiran-o-Korun)\n• مراکز جراحی: مرکز جراحی حضرت ام البنین (Isfahan)"
      },
      "keywords": "بیمارستان های استان اصفهان مراکز درمانی اصفهان مشتریان آبادیس در اصفهان خانواده سبز اصفهان (بیمارستان ساعی( شیر و خورشید سابق بیمارستان  شریعتی بیمارستان ۵۷۷ ارتش بیمارستان ۵۷۷ ارتش بیمارستان آفتاب بیمارستان آیت الله کاشانی بیمارستان آیت الله گلپایگانی بیمارستان اخوان بیمارستان اسپادانا بیمارستان اصفهان بیمارستان الزهرا بیمارستان امام حسن مجتبی بیمارستان امام حسین بیمارستان امام حسین_تخصصی کودکان بیمارستان امام خمینی بیمارستان امام خمینی فلاورجان بیمارستان امیرالمومنین بیمارستان امیرالمومنین بیمارستان امین بیمارستان بوعلی چادگان بیمارستان بهشتی بیمارستان بهنیا بیمارستان تخصصی اعصاب و روان شهید مدرس بیمارستان تخصصی رز بیمارستان تخصصی روانپزشکی شهید رجایی اصفهان بیمارستان تخصصی عسکریه بیمارستان تخصصی نگاه بیمارستان ثامن بیمارستان جوادالائمه (ع) بیمارستان حجتیه بیمارستان حشمتیه حبیبیان بیمارستان حضرت زینب بیمارستان حضرت محمد بیمارستان خاتم الانبیا بیمارستان خانواده بیمارستان خورشید بیمارستان در دست ساخت بیمارستان رسول اکرم بیمارستان زنان و زایمان شبیه خوانی بیمارستان زواره بیمارستان ساغر یغمایی بیمارستان سپاهان بیمارستان سعدی بیمارستان سوانح سوختگی امام موسی کاظم بیمارستان سید الشهدا بیمارستان سیدالشهدا بیمارستان سیدالشهدا (امید) بیمارستان سینا بیمارستان سینا بیمارستان شهدا بیمارستان شهدای لنجان بیمارستان شهید بهشتی بیمارستان شهید بهشتی کاشان بیمارستان شهید چمران بیمارستان شهید رجایی بیمارستان صدوقی بیمارستان صدیقه طاهره بیمارستان عیسی بن مریم بیمارستان غرضی بیمارستان فارابی"
    },
    {
      "id": "hospitals-province-البرز",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان البرز در نقشه خانواده سبز آبادیس (مجموعاً 32 مرکز شامل 31 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: Shahid Bahonar Hospital (Karaj)، بیمارستان آرام (Karaj)، بیمارستان آرین (Karaj)، بیمارستان اجتماعی هشتگرد (Savojbolagh)، بیمارستان البرز (Karaj)، بیمارستان امام جعفر صادق (هشتگرد)، بیمارستان امام حسن مجتبی(ع) (Nazarabad)، بیمارستان امام حسین (محمد شهر)، بیمارستان امام خمینی (Karaj)، بیمارستان امام علی (ع) کرج (کرج)، بیمارستان به آفرین (Fardis)، بیمارستان تخت جمشید (کرج)، بیمارستان تخصصی و وفوق تخصصی خورشید (Karaj)، بیمارستان ثارالله (مهرشهر)، بیمارستان دام پزشکی ارم (mehrshahr, karaj)، بیمارستان دام های بزرگ دانشگاه آزاد کرج (Nazarabad)، بیمارستان سردار شهید قاسم سلیمانی فردیس (Fardis)، بیمارستان شریعتی (Karaj)، بیمارستان شهید رجایی (Karaj)، بیمارستان صد تخت‌خوابی کمالشهر (Savojbolagh)، بیمارستان طالقان (Taleghan)، بیمارستان فاطمه الزهرا(س) اشتهارد (Eshtehard)، بیمارستان قائم (Karaj)، بیمارستان کسری (Karaj)، بیمارستان کمالی (Karaj)، بیمارستان کوثر (Karaj)، بیمارستان کوثر (Karaj)، بیمارستان مدنی (Karaj)، بیمارستان مریم (کرج)، بیمارستان نیمه کاره (Savojbolagh)، بیمارستان وزایشگاه کسری (Karaj)\n• مراکز جراحی: مرکز جراحی مهر (Karaj)"
      },
      "keywords": "بیمارستان های استان البرز مراکز درمانی البرز مشتریان آبادیس در البرز خانواده سبز البرز Shahid Bahonar Hospital بیمارستان آرام بیمارستان آرین بیمارستان اجتماعی هشتگرد بیمارستان البرز بیمارستان امام جعفر صادق بیمارستان امام حسن مجتبی(ع) بیمارستان امام حسین بیمارستان امام خمینی بیمارستان امام علی (ع) کرج بیمارستان به آفرین بیمارستان تخت جمشید بیمارستان تخصصی و وفوق تخصصی خورشید بیمارستان ثارالله بیمارستان دام پزشکی ارم بیمارستان دام های بزرگ دانشگاه آزاد کرج بیمارستان سردار شهید قاسم سلیمانی فردیس بیمارستان شریعتی بیمارستان شهید رجایی بیمارستان صد تخت‌خوابی کمالشهر بیمارستان طالقان بیمارستان فاطمه الزهرا(س) اشتهارد بیمارستان قائم بیمارستان کسری بیمارستان کمالی بیمارستان کوثر بیمارستان کوثر بیمارستان مدنی بیمارستان مریم بیمارستان نیمه کاره بیمارستان وزایشگاه کسری مرکز جراحی مهر"
    },
    {
      "id": "hospitals-province-ایلام",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان ایلام در نقشه خانواده سبز آبادیس (مجموعاً 18 مرکز شامل 18 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Sirvan)، بیمارستان امام حسین مهران (Mehran)، بیمارستان امام خمینی (Ilam)، بیمارستان امام رضا (Eyvan)، بیمارستان امام رضا(ع) (Malekshahi)، بیمارستان امام علی (سرابله)، بیمارستان تامین اجتماعی (شهدای زاگرس) (Ilam)، بیمارستان دامپزشکی رشنوادی (Ilam)، بیمارستان رازی ایلام (Ilam)، بیمارستان رسول اکرم (Abdanan)، بیمارستان شهدای دهلران (دهلران)، بیمارستان طالقانی (Ilam)، بیمارستان قائم (Ilam)، بیمارستان کوثر (Ilam)، بیمارستان لومار (Sirvan)، بیمارستان مصطفی خمینی (Ilam)، بیمارستان مصطفی خمینی (Ilam)، بیمارستان ولیعصر (عج) (Darreh Shahr)"
      },
      "keywords": "بیمارستان های استان ایلام مراکز درمانی ایلام مشتریان آبادیس در ایلام خانواده سبز ایلام بیمارستان بیمارستان امام حسین مهران بیمارستان امام خمینی بیمارستان امام رضا بیمارستان امام رضا(ع) بیمارستان امام علی بیمارستان تامین اجتماعی (شهدای زاگرس) بیمارستان دامپزشکی رشنوادی بیمارستان رازی ایلام بیمارستان رسول اکرم بیمارستان شهدای دهلران بیمارستان طالقانی بیمارستان قائم بیمارستان کوثر بیمارستان لومار بیمارستان مصطفی خمینی بیمارستان مصطفی خمینی بیمارستان ولیعصر (عج)"
    },
    {
      "id": "hospitals-province-بوشهر",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان بوشهر در نقشه خانواده سبز آبادیس (مجموعاً 19 مرکز شامل 19 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان امام حسین (Tangestan)، بیمارستان امام خمینی (Kangan)، بیمارستان امام هادی (Dayyer)، بیمارستان امیرالمومنین (Ganaveh)، بیمارستان امیرالمومنین نهاجا (Bushehr)، بیمارستان بقیه الله اعظم دیلم (Deylam)، بیمارستان تأمین اجتماعی (Bushehr)، بیمارستان تنگ ارم (Dashtestan)، بیمارستان توحید جم (Jam)، بیمارستان خلیج فارس (Bushehr)، بیمارستان خلیج فارس (بوشهر)، بیمارستان زینبیه خورموج (Dashti)، بیمارستان سوانح سوختگی (Ganaveh)، بیمارستان شهید سلیمانی (Asaluyeh)، بیمارستان قلب (Bushehr)، بیمارستان گنجی (Dashtestan)، بیمارستان مهر (Dashtestan)، بیمارستان نبی اکرم (Asaluyeh)، بیمارستان هفده شهریور (Dashtestan)"
      },
      "keywords": "بیمارستان های استان بوشهر مراکز درمانی بوشهر مشتریان آبادیس در بوشهر خانواده سبز بوشهر بیمارستان امام حسین بیمارستان امام خمینی بیمارستان امام هادی بیمارستان امیرالمومنین بیمارستان امیرالمومنین نهاجا بیمارستان بقیه الله اعظم دیلم بیمارستان تأمین اجتماعی بیمارستان تنگ ارم بیمارستان توحید جم بیمارستان خلیج فارس بیمارستان خلیج فارس بیمارستان زینبیه خورموج بیمارستان سوانح سوختگی بیمارستان شهید سلیمانی بیمارستان قلب بیمارستان گنجی بیمارستان مهر بیمارستان نبی اکرم بیمارستان هفده شهریور"
    },
    {
      "id": "hospitals-province-تهران",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان تهران در نقشه خانواده سبز آبادیس (مجموعاً 209 مرکز شامل 197 بیمارستان و 12 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۱۲ بهمن (شهرقدس)، بیمارستان ۱۵ خرداد (تهران)، بیمارستان ۱۵ خرداد (Varamin)، بیمارستان ۵۰۲ ارتش (Tehran)، بیمارستان ۵۰۵ ارتش (Shemiranat)، بیمارستان آبان (تهران)، بیمارستان آتیه (تهران)، بیمارستان آراد (Tehran)، بیمارستان آرمان (Tehran)، بیمارستان آریا (Tehran)، بیمارستان آزادی (Tehran)، بیمارستان آسیا (Tehran)، بیمارستان آیت ا...طالقانی(ره) (Tehran)، بیمارستان آیت الله کاشانی (تهران)، بیمارستان آیت‌الله اشرفی اصفهانی (Tehran)، بیمارستان ابن‌سینا (Tehran)، بیمارستان اختر (Tehran)، بیمارستان اسلامشهر (Islamshahr)، بیمارستان اقبال (Tehran)، بیمارستان اکبر آبادی (Tehran)، بیمارستان البرز (Tehran)، بیمارستان الغدیر (Tehran)، بیمارستان امام حسین (Baharestan)، بیمارستان امام حسین(ع) (Tehran)، بیمارستان امام خمینی شهریار (Shahriar)، بیمارستان امام خمینی فیروزکوه (Firuzkuh)، بیمارستان امام رضا (Islamshahr)، بیمارستان امام رضا / ۵۰۱ ارتش (Tehran)، بیمارستان امام سجاد (شهریار)، بیمارستان امام سجاد ناجا (Tehran)، بیمارستان امید (Tehran)، بیمارستان امیراعلم (تهران)، بیمارستان امیرالمؤمنین (Tehran)، بیمارستان انصار الغدیر (Pardis)، بیمارستان انصاری (Tehran)، بیمارستان ایرانشهر (Tehran)، بیمارستان ایرانمهر (Tehran)، بیمارستان اعصاب و روان ایرانیان (Tehran)، بیمارستان بابک (Tehran)، بیمارستان بازرگانان (Tehran)، بیمارستان بانک ملی ایران (Tehran)، بیمارستان باهر (تهران)، بیمارستان برکت (Tehran)، بیمارستان بعثت نهاجا (تهران)، بیمارستان بقیه الله الاعظم (Tehran)، بیمارستان بوعلی (Tehran)، بیمارستان بهارلو (Tehran)، بیمارستان بهمن (Tehran)، بیمارستان بیماری‌های خاص شرق تهران (Tehran)، بیمارستان پارسیان (Tehran)، بیمارستان پاستور نو (Tehran)، بیمارستان پیامبران (Tehran)، بیمارستان تامین اجتماعی شهریار (Shahriar)، بیمارستان تأمین اجتماعی چهاردانگه (چهاردانگه)، بیمارستان تخصصی پردیسان (Pardis)، بیمارستان تخصصی چشم پزشکی بینا (تهران)، بیمارستان تخصصی شهید سلیمانی (قدس)، بیمارستان تریتا (Tehran)، بیمارستان تندیس (تهران)، بیمارستان توس (Tehran)، بیمارستان تهران (Tehran)، بیمارستان تهرانپارس (Tehran)، بیمارستان جامع بانوان آرش (Tehran)، بیمارستان جرجانی (Tehran)، بیمارستان جم (Tehran)، بیمارستان چشم پزشکی دکتر مسعود جوادی (شهر تهران)، بیمارستان چشم پزشکی نور (Tehran)، بیمارستان حضرت فاطمه زهرا (س) (Robat-Karim)، بیمارستان حضرت فاطمه زهرا (س) (Damavand)، بیمارستان حضرت فاطمه زهرا (س) (Damavand)، بیمارستان حضرت فاطمه ص (Damavand)، بیمارستان خاتم الانبیاء (تهران)، بیمارستان خانواده ارتش (Tehran)، بیمارستان خصوصی امام زمان عج (Islamshahr)، بیمارستان خیریه امام علی (Islamshahr)، بیمارستان خیریه حضرت صدیقه زهرا (Tehran)، بیمارستان دادگستری (تهران)، بيمارستان دامپزشکی تخصصی پرندگان سانا (Tehran)، بیمارستان در حال احداث حضرت عبدالعظیم (Rey)، بیمارستان در دست ساخت پیشوا (Pishva)، بیمارستان دکتر سپیر (Tehran)، بیمارستان دکتر شریعتی (Tehran)، بیمارستان دکترمعیری (Tehran)، بیمارستان دی (Tehran)، بیمارستان رازی تخصصی پوست (Tehran)، بیمارستان رسالت (Tehran)، بیمارستان رسول اکرم (Tehran)، بیمارستان روانپزشکی ایران /نواب صفوی (Tehran)، بیمارستان روانپزشکی دلارام سینا (Tehran)، بیمارستان روانپزشکی رازی (Rey)، بیمارستان روانپزشکی رضایی (Tehran)، بیمارستان روانپزشکی صدر (Tehran)، بیمارستان روانپزشکی میمنت (Tehran)، بیمارستان روزبه (تخصصی اعصاب و روان) (شهر تهران)، بیمارستان زعیم (شریف آباد)، بیمارستان ساسان (Tehran)، بیمارستان سرطان برکت (تهران)، بیمارستان سلامت فردا (Tehran)، بیمارستان سوم شعبان (Tehran)، بیمارستان سوم شعبان دماوند (دماوند)، بیمارستان سیدالشهدا (Tehran)، بيمارستان سينا (تهران)، بيمارستان سينا (تهران)، بیمارستان شریعت رضوی (Tehran)، بیمارستان شفا یحیائیان (Tehran)، بیمارستان شهدا لواسان (Shemiranat)، بیمارستان شهدای پاکدشت (Pakdasht)، بیمارستان شهدای تجریش (Tehran)، بیمارستان شهدای سلامت ملارد (ملارد)، بیمارستان شهدای گمنام (Tehran)، بیمارستان شهدای هفتم تیر (شهر ری)، بیمارستان شهدای یافت آباد (Tehran)، بيمارستان شهرام (Tehran)، بیمارستان شهریار (Tehran)، بیمارستان شهید باهنر (Tehran)، بیمارستان شهید چمران (Tehran)، بیمارستان شهید دکتر لواسانی (Tehran)، بیمارستان شهید ستاری (قرچک)، بیمارستان شهید صنیع خانی (Tehran)، بیمارستان شهید لبافی نژاد (Tehran)، بیمارستان شهید مدرس (Tehran)، بیمارستان صدر (به آفرین) (تهران)، بیمارستان طرفه (Tehran)، بیمارستان عرفان (Tehran)، بيمارستان عرفان نيايش (Tehran)، بیمارستان علوم مغز و اعصاب ایران (Tehran)، بیمارستان عیوض زاده (سورنا) (تهران)، بیمارستان غیاثی (Tehran)، بیمارستان فارابی (Tehran)، بیمارستان فجر (شهر تهران)، بیمارستان فرمانیه (Tehran)، بیمارستان فرهیختگان (Tehran)، بیمارستان فوق تخصصی صارم (تهران)، بیمارستان فوق تخصصی گلستان نداجا (Tehran)، بیمارستان فوق تخصصی محک (Shemiranat)، بیمارستان فوق تخصصی نور شهریار (Shahriar)، بیمارستان فوق تخصصی نیکان غرب و چشم آفتاب (تهران)، بیمارستان فوق‌تخصصی چشم آفتاب (Tehran)، بیمارستان فیروزآبادی (Tehran)، بیمارستان طالقانی کودک (تهران)، بیمارستان قلب تهران (Tehran)، بیمارستان قلب جماران (Tehran)، بیمارستان قلب شهید رجایی (Tehran)، بیمارستان قمر بنی هاشم (Tehran)، بیمارستان کسری (تهران)، بیمارستان کودکان بهرامی (Tehran)، بیمارستان کودکان تهران (Tehran)، بیمارستان کودکان حضرت علی اصغر (Tehran)، بیمارستان کودکان حکیم (تهران)، بیمارستان کودکان شهید محمدحسین فهمیده (تهران)، بیمارستان کودکان مفید (Tehran)، بیمارستان کیان (Tehran)، بیمارستان لاله (Tehran)، بیمارستان لقمان حکیم (Tehran)، بیمارستان لولاگر (Tehran)، بیمارستان مادران (Tehran)، بیمارستان محب کوثر (Tehran)، بیمارستان محب مهر (تهران)، بیمارستان محک ،کودکان سرطانی (Tehran)، بیمارستان مدائن (Tehran)، بیمارستان مردم (Tehran)، بیمارستان مرکز طبی کودکان (Tehran)، بیمارستان مروستی (Tehran)، بیمارستان مسیح دانشوری (Shemiranat)، بیمارستان مصطفی خمینی (تهران)، بیمارستان مفتح (Varamin)، بیمارستان مفرح (Tehran)، بیمارستان موقوفه نور افشار (Shemiranat)، بیمارستان مهدیه (Tehran)، بیمارستان مهر (Tehran)، بیمارستان مهر ایرانیان (Robat-Karim)، بیمارستان مهرآیین لواسان (Shemiranat)، بیمارستان مهراد (Tehran)، بیمارستان میلاد (Tehran)، بیمارستان میلاد شهریار (Shahriar)، بیمارستان نجمیه (تهران)، بیمارستان نور (شهر ری)، بیمارستان نهاد ریاست جمهوری (Tehran)، بیمارستان نیکان (تهران)، بیمارستان نیکان سپید (Tehran)، بیمارستان و زایشگاه پاسارگاد (Tehran)، بیمارستان ولی عصر عج (Tehran)، بیمارستان ولیعصر(عج)فراجا (تهران)، بیمارستان هاجر (Tehran)، بیمارستان هاشمی رفسنجانی (Tehran)، بیمارستان هاشمی نژاد (Tehran)، بیمارستان هدایت (Tehran)، بیمارستان هوشمند مهدی (Tehran)، بیمارستان یاس سپید (Tehran)، بیمارستان یاس;مجتمع بیمارستانی یاس (دانشگاه علوم پزشکی تهران) (تهران)، ساختمان شمارهٔ ۱ بیمارستان رسول اکرم (Tehran)، ساختمان شماره ۳ بیمارستان (Tehran)، فیزیوتراپی بیمارستان توس (تهران)، مجتمع بیمارستانی امام خمینی (تهران)، مرکز تصویربرداری پزشکی بیمارستان ساسان (Tehran)، مرکز دیالیز بیمارستان لبافی نژاد (تهران)، persianpet veterinary hospital (تهران)\n• مراکز جراحی: مرکز جراحی زیبایی ساوی (تهران)، مرکز جراحی سعادت آباد (Tehran)، مرکز جراحی سهند (Tehran)، مرکز جراحی شبانه روزی محدود سلامت غرب چشم (تهران)، مرکز جراحی شفا (Tehran)، مرکز جراحی فک وصورت ایران (Tehran)، مرکز جراحی محدود ارم (تهران)، مرکز جراحی محدود خیریه حضرت زینب (Tehran)، مرکز جراحی محدود گاندی (Tehran)، مرکز جراحی محدود نوین دیدگان (Tehran)، مرکز جراحی و پلی کلینیک تخصصی ماد (Tehran)، مرکزجراحی مادر (Tehran)"
      },
      "keywords": "بیمارستان های استان تهران مراکز درمانی تهران مشتریان آبادیس در تهران خانواده سبز تهران بیمارستان ۱۲ بهمن بیمارستان ۱۵ خرداد بیمارستان ۱۵ خرداد بیمارستان ۵۰۲ ارتش بیمارستان ۵۰۵ ارتش بیمارستان آبان بیمارستان آتیه بیمارستان آراد بیمارستان آرمان بیمارستان آریا بیمارستان آزادی بیمارستان آسیا بیمارستان آیت ا...طالقانی(ره) بیمارستان آیت الله کاشانی بیمارستان آیت‌الله اشرفی اصفهانی بیمارستان ابن‌سینا بیمارستان اختر بیمارستان اسلامشهر بیمارستان اقبال بیمارستان اکبر آبادی بیمارستان البرز بیمارستان الغدیر بیمارستان امام حسین بیمارستان امام حسین(ع) بیمارستان امام خمینی شهریار بیمارستان امام خمینی فیروزکوه بیمارستان امام رضا بیمارستان امام رضا / ۵۰۱ ارتش بیمارستان امام سجاد بیمارستان امام سجاد ناجا بیمارستان امید بیمارستان امیراعلم بیمارستان امیرالمؤمنین بیمارستان انصار الغدیر بیمارستان انصاری بیمارستان ایرانشهر بیمارستان ایرانمهر بیمارستان اعصاب و روان ایرانیان بیمارستان بابک بیمارستان بازرگانان بیمارستان بانک ملی ایران بیمارستان باهر بیمارستان برکت بیمارستان بعثت نهاجا بیمارستان بقیه الله الاعظم بیمارستان بوعلی بیمارستان بهارلو بیمارستان بهمن بیمارستان بیماری‌های خاص شرق تهران بیمارستان پارسیان بیمارستان پاستور نو بیمارستان پیامبران بیمارستان تامین اجتماعی شهریار بیمارستان تأمین اجتماعی چهاردانگه بیمارستان تخصصی پردیسان بیمارستان تخصصی چشم پزشکی بینا بیمارستان تخصصی شهید سلیمانی بیمارستان تریتا بیمارستان تندیس بیمارستان توس"
    },
    {
      "id": "hospitals-province-خراسان-جنوبی",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان خراسان جنوبی در نقشه خانواده سبز آبادیس (مجموعاً 19 مرکز شامل 19 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان آتشدست (Nehbandan)، بیمارستان امام رضا (ع) (Birjand)، بیمارستان امام رضا(ع) بشرویه (Boshruyeh)، بیمارستان امام علی (Sarayan)، بیمارستان ایران مهر (Birjand)، بیمارستان بوعلی ارتش (Birjand)، بیمارستان تأمین اجتماعی (Birjand)، بیمارستان حضرت رسول (شهر فردوس)، بیمارستان حضرت قائم (Khusf)، بیمارستان خاتم الانبیا (Darmian)، بیمارستان رازی (Birjand)، بیمارستان شهدا (Qaen)، بیمارستان شهید دکتر چمران (شهر فردوس)، بیمارستان شهید سید مصطفی خمینی (Tabas)، بیمارستان علی ابن ابیطالب (سربیشه)، بیمارستان کوثر (Zirkouh)، بیمارستان گازار (Birjand)، بیمارستان میلاد ۳ (حضرت ابوالفضل) (بیرجند)، بیمارستان ولیعصر (Birjand)"
      },
      "keywords": "بیمارستان های استان خراسان جنوبی مراکز درمانی خراسان جنوبی مشتریان آبادیس در خراسان جنوبی خانواده سبز خراسان جنوبی بیمارستان آتشدست بیمارستان امام رضا (ع) بیمارستان امام رضا(ع) بشرویه بیمارستان امام علی بیمارستان ایران مهر بیمارستان بوعلی ارتش بیمارستان تأمین اجتماعی بیمارستان حضرت رسول بیمارستان حضرت قائم بیمارستان خاتم الانبیا بیمارستان رازی بیمارستان شهدا بیمارستان شهید دکتر چمران بیمارستان شهید سید مصطفی خمینی بیمارستان علی ابن ابیطالب بیمارستان کوثر بیمارستان گازار بیمارستان میلاد ۳ (حضرت ابوالفضل) بیمارستان ولیعصر"
    },
    {
      "id": "hospitals-province-خراسان-رضوی",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان خراسان رضوی در نقشه خانواده سبز آبادیس (مجموعاً 83 مرکز شامل 81 بیمارستان و 2 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۲۰۰ تختخوابی امام حسین (Torbat-e-Heydarieh)، بیمارستان ۲۲ بهمن (Nishapur)، بیمارستان ٢٢ بهمن (Khaf)، بیمارستان ۲۲ بهمن خواف (Khaf)، بيمارستان ٢٢بهمن (Mashhad)، بیمارستان ۵۴۰ تختخوابی (Mashhad)، بیمارستان ۵۵۰ ارتش (Mashhad)، بیمارستان ۵۵۱ ارتش (Torbat-e-Heydarieh)، بیمارستان آریا (Mashhad)، بیمارستان آموزشی تخصصی و فوق تخصصی روانپزشکی ابن سینا (Mashhad)، بیمارستان آیت الله مدنی (Bajestan)، بیمارستان ارتش (Torbat-e-Jam)، بیمارستان ارتش (Torbat-e-Jam)، بیمارستان ام البنین (Mashhad)، بیمارستان امام حسن (Bajestan)، بیمارستان امام حسن مجتبی (Kalat)، بیمارستان امام حسین (Mashhad)، بیمارستان امام خمینی (Fariman)، بیمارستان امام خمینی (Dargaz)، بیمارستان امام رضا (مشهد)، بیمارستان امام رضا(ع) (Mahvelat)، بیمارستان امام زمان (Mashhad)، بیمارستان امام سجاد (Mashhad)، بیمارستان امداد بهشتی (سبزوار)، بیمارستان امدادی شهید کامیاب (Mashhad)، بیمارستان امید (Mashhad)، بیمارستان انکولوژی عباس ناظران (Mashhad)، بیمارستان پاستور نو (مشهد)، بیمارستان پانزده خرداد (Gonabad)، بیمارستان تخصصی چشم پزشکی خاتم الانبیا (Mashhad)، بیمارستان تخصصی قلب و عروق جوادالائمه (Mashhad)، بیمارستان ثامن الائمه (Chenaran)، بیمارستان ثامن الائمه فراجا (مشهد)، بیمارستان حضرت ابوالفضل (Kashmar)، بیمارستان حضرت زهرا (Fariman)، بیمارستان حضرت زهرا (Rashtkhar)، بیمارستان حکیم (نیشابور)، بیمارستان حیوانات خانگی و پرندگان زینتی سجاد (شهر مشهد)، بیمارستان خاتم الانبیا (Bakharz)، بیمارستان خاتم الانبیا خلیل آباد (خلیل آباد)، بیمارستان خاتم الانبیاء (Taybad)، بیمارستان دکتر حجازی (Mashhad)، بیمارستان دکتر علی شریعتی (Torghabe-o-Shandiz)، بیمارستان دکتر محمد واسعی (Sabzevar)، بیمارستان رازی (Torbat-e-Heydarieh)، بیمارستان زنان و زایشگاه شهدا (Quchan)، بیمارستان سجادیه (Torbat-e-Jam)، بیمارستان سینا (Mashhad)، بیمارستان شهید مدرس (Kashmar)، بیمارستان شهیدان مبینی - زنان و زایمان (سبزوار)، بیمارستان طالقانی (مشهد)، بیمارستان علامه بهلول گنابادی (Gonabad)، بیمارستان علوی (Mashhad)، بیمارستان فارابی (Mashhad)، بیمارستان فوق تخصص چشم بینا (Mashhad)، بیمارستان فوق تخصصی ارولوژی ایرانیان (Mashhad)، بیمارستان فوق تخصصی حشمتیه سبزوار (Sabzevar)، بیمارستان فوق تخصصی رضوی (مشهد)، بیمارستان فوق تخصصی کودکان اکبر (شهر مشهد)، بیمارستان فوق تخصصی کودکان دکتر مرتضی شیخ (مشهد)، بیمارستان قائم (Mashhad)، بیمارستان قمر بنی هاشم (Nishapur)، بیمارستان قمر بنی هاشم (Jowayin)، بیمارستان لائین نو (Kalat)، بیمارستان لقمان حکیم (Sarakhs)، بیمارستان مادر (Mashhad)، بیمارستان محمد واسعی (Sabzevar)، بیمارستان منتصریه (Mashhad)، بیمارستان موسی بن جعفر (Mashhad)، بیمارستان موسی بن جعفر (Quchan)، بیمارستان مهر (Mashhad)، بیمارستان مهر مادر (Torbat-e-Jam)، بیمارستان مهرگان (Mashhad)، بیمارستان نهم دی (Torbat-e-Heydarieh)، بیمارستان و زایشگاه بنت الهدی (Mashhad)، بیمارستان و زایشگاه جوادالائمه (Mashhad)، بیمارستان ولی عصر عج (Joghatai)، بیمارستان ولیعصر (Bardaskan)، بیمارستان هاشمی نژاد (Mashhad)، بیمارستان هفده شهریور (شهر مشهد)، بیمارستان روح الامین (نیشابور)\n• مراکز جراحی: مرکز جراحی محدود آریا (Sabzevar)، مرکز جراحی محدود ارمغان تندرستی (Mashhad)"
      },
      "keywords": "بیمارستان های استان خراسان رضوی مراکز درمانی خراسان رضوی مشتریان آبادیس در خراسان رضوی خانواده سبز خراسان رضوی بیمارستان ۲۰۰ تختخوابی امام حسین بیمارستان ۲۲ بهمن بیمارستان ٢٢ بهمن بیمارستان ۲۲ بهمن خواف بيمارستان ٢٢بهمن بیمارستان ۵۴۰ تختخوابی بیمارستان ۵۵۰ ارتش بیمارستان ۵۵۱ ارتش بیمارستان آریا بیمارستان آموزشی تخصصی و فوق تخصصی روانپزشکی ابن سینا بیمارستان آیت الله مدنی بیمارستان ارتش بیمارستان ارتش بیمارستان ام البنین بیمارستان امام حسن بیمارستان امام حسن مجتبی بیمارستان امام حسین بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام رضا بیمارستان امام رضا(ع) بیمارستان امام زمان بیمارستان امام سجاد بیمارستان امداد بهشتی بیمارستان امدادی شهید کامیاب بیمارستان امید بیمارستان انکولوژی عباس ناظران بیمارستان پاستور نو بیمارستان پانزده خرداد بیمارستان تخصصی چشم پزشکی خاتم الانبیا بیمارستان تخصصی قلب و عروق جوادالائمه بیمارستان ثامن الائمه بیمارستان ثامن الائمه فراجا بیمارستان حضرت ابوالفضل بیمارستان حضرت زهرا بیمارستان حضرت زهرا بیمارستان حکیم بیمارستان حیوانات خانگی و پرندگان زینتی سجاد بیمارستان خاتم الانبیا بیمارستان خاتم الانبیا خلیل آباد بیمارستان خاتم الانبیاء بیمارستان دکتر حجازی بیمارستان دکتر علی شریعتی بیمارستان دکتر محمد واسعی بیمارستان رازی بیمارستان زنان و زایشگاه شهدا بیمارستان سجادیه بیمارستان سینا بیمارستان شهید مدرس بیمارستان شهیدان مبینی - زنان و زایمان بیمارستان طالقانی بیمارستان علامه بهلول گنابادی بیمارستان علوی بیمارستان فارابی بیمارستان فوق تخصص چشم بینا بیمارستان فوق تخصصی ارولوژی ایرانیان بیمارستان فوق تخصصی حشمتیه سبزوار بیمارستان فوق تخصصی رضوی بیمارستان فوق تخصصی کودکان اکبر بیمارستان فوق تخصصی کودکان دکتر مرتضی شیخ"
    },
    {
      "id": "hospitals-province-خراسان-شمالی",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان خراسان شمالی در نقشه خانواده سبز آبادیس (مجموعاً 14 مرکز شامل 13 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ارتش (Bojnurd)، بیمارستان امام حسن (Bojnurd)، بیمارستان امام خمینی (شیروان)، بیمارستان امام خمینی (Esfarayen)، بیمارستان امام رضا (ع) (Bojnurd)، بیمارستان امام علی (Bojnurd)، بیمارستان بنت الهدی (Bojnurd)، بیمارستان پورسینا (Maneh-o-Samalqan)، بیمارستان تامین اجتماعی (Jajrom)، بیمارستان ثامن الائمه تامین اجتماعی (Bojnurd)، بیمارستان جوادالائمه (Jajrom)، بیمارستان خاتم الانبیا (Shirvan)، بیمارستان شهدای فاروج (Faroj)\n• مراکز جراحی: مرکز جراحی و درمانگاه تخصصی جواد الائمه سپاه (بجنورد)"
      },
      "keywords": "بیمارستان های استان خراسان شمالی مراکز درمانی خراسان شمالی مشتریان آبادیس در خراسان شمالی خانواده سبز خراسان شمالی بیمارستان ارتش بیمارستان امام حسن بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام رضا (ع) بیمارستان امام علی بیمارستان بنت الهدی بیمارستان پورسینا بیمارستان تامین اجتماعی بیمارستان ثامن الائمه تامین اجتماعی بیمارستان جوادالائمه بیمارستان خاتم الانبیا بیمارستان شهدای فاروج مرکز جراحی و درمانگاه تخصصی جواد الائمه سپاه"
    },
    {
      "id": "hospitals-province-خوزستان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان خوزستان در نقشه خانواده سبز آبادیس (مجموعاً 70 مرکز شامل 69 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: Sina Hospital (Mahshahr)، بیمارستان ۱۵۶ تختوابی شهید طباطبایی باغ‌ملک (Baghmalek)، بیمارستان ۱۷ شهریور تأمین اجتماعی آبادان (Abadan)، بیمارستان ۲۲ بهمن (Masjed-Soleyman)، بیمارستان ۵۸۰ ارتش (Dezful)، بیمارستان آیت الله نبوی (Dezful)، بیمارستان ابوذر (Ahvaz)، بیمارستان اروند (Ahvaz)، بیمارستان اشرفی اصفهانی (آغاجاری)، بیمارستان افشار (Dezful)، بیمارستان امام حسن مجتبی(ع) (Dezful)، بیمارستان امام خمینی (Abadan)، بیمارستان امام خمینی (Ahvaz)، بیمارستان امام خمینی (Ramhormoz)، بیمارستان امام رضا (Andimeshk)، بیمارستان امام رضا (Omidiyeh)، بیمارستان امام علی (Andimeshk)، بیمارستان امام موسی کاظم (Mahshahr)، بیمارستان امید (Lali)، بیمارستان امیرالمومنین (Ahvaz)، بیمارستان امیرکبیر (Ahvaz)، بیمارستان امیرمومنین (Ahvaz)، بیمارستان باغچه‌بان شهیون (Dezful)، بیمارستان باغچه‌بان شهیون (کوی بازارگه)، بیمارستان بوستان اهواز (Ahvaz)، بیمارستان تامین اجتماعی دزفول (Dezful)، بیمارستان تخصصی و فوق تخصصی آریا (Ahvaz)، بیمارستان حاجیه معرفی (بندر ماهشهر)، بیمارستان حضرت زینب (Abadan)، بیمارستان خاتم الانبیا (Shushtar)، بیمارستان دار الشفاء امام رضا (Abadan)، بیمارستان دارخوین (Khorramshahr)، بیمارستان در حال ساخت شهدای شوش (Shush)، بیمارستان دکتر بقایی (Ahvaz)، بیمارستان دکتر گنجویان دزفول (Dezful)، بیمارستان دهدز (Izeh)، بیمارستان رازی (Ahvaz)، بیمارستان رسول اکرم (Ramshir)، بیمارستان زنان و زایمان فریده بهبهانی (Behbahan)، بیمارستان سوانح و سوختگی دانشگاه جندی شاپور (Ahvaz)، بیمارستان سوم خرداد (Khorramshahr)، بیمارستان سینا (Karoun)، بیمارستان شفا (Masjed-Soleyman)، بیمارستان شهدا (Izeh)، بیمارستان شهدا تامین اجتماعی (شوشتر)، بیمارستان شهدای هندیجان (Hendijan)، بیمارستان شهید بقایی ۲ (شفا) (Ahvaz)، بیمارستان شهید بهشتی (Abadan)، بیمارستان شهید چمران (سوسنگرد)، بیمارستان شهید زاده (Behbahan)، بیمارستان شهید مصطفی خمینی- بیمارستان تامین اجتماعی (Behbahan)، بیمارستان شهید معرفی نژاد (شادگان)، بیمارستان صحرایی امام حسین ( ع ) (Khorramshahr)، بیمارستان صنایع پتروشیمی (Mahshahr)، بیمارستان طالقانی (Abadan)، بیمارستان علامه کرمی (Ahvaz)، بیمارستان فاطمه الزهرا (Ahvaz)، بیمارستان فوق تخصصی آپادانا (Ahvaz)، بیمارستان قلعه سرد (Izeh)، بیمارستان گلستان (Ahvaz)، بیمارستان مادر (Ramhormoz)، بیمارستان مرکز دیالیز ویژه خوزستان (Ahvaz)، بیمارستان مهر (Ahvaz)، بیمارستان نظام مافی (Shush)، بیمارستان نفت (Ahvaz)، بیمارستان و زایشگاه الهادی (Shushtar)، بیمارستان ولیعصر (Khorramshahr)، بیمارستان ولیعصر (بهبهان)، بیمارستان یا زهرا (دزفول)\n• مراکز جراحی: مرکز جراحی مهرگان (Behbahan)"
      },
      "keywords": "بیمارستان های استان خوزستان مراکز درمانی خوزستان مشتریان آبادیس در خوزستان خانواده سبز خوزستان Sina Hospital بیمارستان ۱۵۶ تختوابی شهید طباطبایی باغ‌ملک بیمارستان ۱۷ شهریور تأمین اجتماعی آبادان بیمارستان ۲۲ بهمن بیمارستان ۵۸۰ ارتش بیمارستان آیت الله نبوی بیمارستان ابوذر بیمارستان اروند بیمارستان اشرفی اصفهانی بیمارستان افشار بیمارستان امام حسن مجتبی(ع) بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام رضا بیمارستان امام رضا بیمارستان امام علی بیمارستان امام موسی کاظم بیمارستان امید بیمارستان امیرالمومنین بیمارستان امیرکبیر بیمارستان امیرمومنین بیمارستان باغچه‌بان شهیون بیمارستان باغچه‌بان شهیون بیمارستان بوستان اهواز بیمارستان تامین اجتماعی دزفول بیمارستان تخصصی و فوق تخصصی آریا بیمارستان حاجیه معرفی بیمارستان حضرت زینب بیمارستان خاتم الانبیا بیمارستان دار الشفاء امام رضا بیمارستان دارخوین بیمارستان در حال ساخت شهدای شوش بیمارستان دکتر بقایی بیمارستان دکتر گنجویان دزفول بیمارستان دهدز بیمارستان رازی بیمارستان رسول اکرم بیمارستان زنان و زایمان فریده بهبهانی بیمارستان سوانح و سوختگی دانشگاه جندی شاپور بیمارستان سوم خرداد بیمارستان سینا بیمارستان شفا بیمارستان شهدا بیمارستان شهدا تامین اجتماعی بیمارستان شهدای هندیجان بیمارستان شهید بقایی ۲ (شفا) بیمارستان شهید بهشتی بیمارستان شهید چمران بیمارستان شهید زاده بیمارستان شهید مصطفی خمینی- بیمارستان تامین اجتماعی بیمارستان شهید معرفی نژاد بیمارستان صحرایی امام حسین ( ع ) بیمارستان صنایع پتروشیمی بیمارستان طالقانی بیمارستان علامه کرمی بیمارستان فاطمه الزهرا بیمارستان فوق تخصصی آپادانا بیمارستان قلعه سرد بیمارستان گلستان"
    },
    {
      "id": "hospitals-province-زنجان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان زنجان در نقشه خانواده سبز آبادیس (مجموعاً 17 مرکز شامل 16 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۲۲۰ تختخواب الغدیر (Abhar)، بیمارستان آیت الله موسوی (زنجان)، بیمارستان ارتش زنجان (Zanjan)، بیمارستان امام حسین ع (زنجان)، بیمارستان امدادی (Abhar)، بیمارستان امید (Abhar)، بیمارستان امیر مومنین (Khodabandeh)، بیمارستان ایثار (Eejrud)، بیمارستان بوعلی سینا (Khorramdarreh)، بیمارستان بهمن (Zanjan)، بیمارستان دکتر بهشتی (Zanjan)، بیمارستان رازی (Mahneshan)، بیمارستان شفیعیه (Zanjan)، بیمارستان شهدا طارم (Tarom)، بيمارستان و زايشگاه حكيم هيدجی (Zanjan)، بیمارستان ولیعصر (زنجان)\n• مراکز جراحی: مرکز جراحی محدود امام علی (ع) (Zanjan)"
      },
      "keywords": "بیمارستان های استان زنجان مراکز درمانی زنجان مشتریان آبادیس در زنجان خانواده سبز زنجان بیمارستان ۲۲۰ تختخواب الغدیر بیمارستان آیت الله موسوی بیمارستان ارتش زنجان بیمارستان امام حسین ع بیمارستان امدادی بیمارستان امید بیمارستان امیر مومنین بیمارستان ایثار بیمارستان بوعلی سینا بیمارستان بهمن بیمارستان دکتر بهشتی بیمارستان رازی بیمارستان شفیعیه بیمارستان شهدا طارم بيمارستان و زايشگاه حكيم هيدجی بیمارستان ولیعصر مرکز جراحی محدود امام علی (ع)"
    },
    {
      "id": "hospitals-province-سمنان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان سمنان در نقشه خانواده سبز آبادیس (مجموعاً 13 مرکز شامل 13 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان امام حسین (Aradan)، بیمارستان امام حسین (Shahrud)، بیمارستان امام رضا میامی (Meyami)، بیمارستان امیرالمومنین (Semnan)، بیمارستان تامین اجتماعی شفا (Semnan)، بیمارستان تخصصی دامپزشکی (Garmsar)، بیمارستان تخصصی و فوق تخصصی بهار (Shahrud)، بیمارستان خاتم الانبیا (Shahrud)، بیمارستان فوق تخصصی سینا (Semnan)، بیمارستان کوثر (Semnan)، بیمارستان معتمدی (Garmsar)، بیمارستان ولایت (Damghan)، ساختمان بیمارستان (Garmsar)"
      },
      "keywords": "بیمارستان های استان سمنان مراکز درمانی سمنان مشتریان آبادیس در سمنان خانواده سبز سمنان بیمارستان امام حسین بیمارستان امام حسین بیمارستان امام رضا میامی بیمارستان امیرالمومنین بیمارستان تامین اجتماعی شفا بیمارستان تخصصی دامپزشکی بیمارستان تخصصی و فوق تخصصی بهار بیمارستان خاتم الانبیا بیمارستان فوق تخصصی سینا بیمارستان کوثر بیمارستان معتمدی بیمارستان ولایت ساختمان بیمارستان"
    },
    {
      "id": "hospitals-province-سیستان-و-بلوچستان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان سیستان و بلوچستان در نقشه خانواده سبز آبادیس (مجموعاً 39 مرکز شامل 35 بیمارستان و 4 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Sibo Soran)، بیمارستان ۲۲ بهمن (Nikshahr)، بیمارستان 540 تختخوابی ایرانشهر (Iranshahr)، بیمارستان امام خمینی (Khash)، بیمارستان امام رضا(ع) دلگان (Dalgan)، بیمارستان امام علی (Chabahar)، بیمارستان امام علی ع (زاهدان)، بیمارستان انقلاب مهرستان (Mehrestan)، بیمارستان ایران (Iranshahr)، بیمارستان ایرانمهر (Saravan)، بیمارستان بوعلی (Zahedan)، بیمارستان بهاران (Zahedan)، بیمارستان پارس (Zahedan)، بیمارستان پارس (زاهدان)، بیمارستان پیامبر اعظم ص (Zahedan)، بیمارستان تامین اجتماعی (Zahedan)، بیمارستان تامین اجتماعی زاهدان (Zahedan)، بیمارستان جدید چابهار (Chabahar)، بیمارستان جنرال چابهار (Chabahar)، بیمارستان چشم الزهرا (Zahedan)، بیمارستان خاتم الانبیا (Iranshahr)، بیمارستان خاتم الانبیا (Zahedan)، بیمارستان خیریه الزهرا (Nimrouz)، بیمارستان دارالشفا (Mirjaveh)، بیمارستان دی (Zahedan)، بیمارستان رازی سراوان (Saravan)، بیمارستان رازی سراوان (سراوان)، بیمارستان زهک (Zehak)، بیمارستان علی ابن ابی طالب (Nimrouz)، بیمارستان کودکان علی اصغر (Zahedan)، بیمارستان محمد رسول الله (Nikshahr)، بیمارستان نبی اکرم ص (Zahedan)، بیمارستان نیرو دریایی کنارک (Konarak)، بیمارستان ولایت (Sarbaz)، hospital (Saravan)\n• مراکز جراحی: مرکز جراحی آریا (زاهدان)، مرکز جراحی امام حسین (Zahedan)، مرکز جراحی شفا (زاهدان)، مرکز جراحی محدود نبوت (Zahedan)"
      },
      "keywords": "بیمارستان های استان سیستان و بلوچستان مراکز درمانی سیستان و بلوچستان مشتریان آبادیس در سیستان و بلوچستان خانواده سبز سیستان و بلوچستان بیمارستان بیمارستان ۲۲ بهمن بیمارستان 540 تختخوابی ایرانشهر بیمارستان امام خمینی بیمارستان امام رضا(ع) دلگان بیمارستان امام علی بیمارستان امام علی ع بیمارستان انقلاب مهرستان بیمارستان ایران بیمارستان ایرانمهر بیمارستان بوعلی بیمارستان بهاران بیمارستان پارس بیمارستان پارس بیمارستان پیامبر اعظم ص بیمارستان تامین اجتماعی بیمارستان تامین اجتماعی زاهدان بیمارستان جدید چابهار بیمارستان جنرال چابهار بیمارستان چشم الزهرا بیمارستان خاتم الانبیا بیمارستان خاتم الانبیا بیمارستان خیریه الزهرا بیمارستان دارالشفا بیمارستان دی بیمارستان رازی سراوان بیمارستان رازی سراوان بیمارستان زهک بیمارستان علی ابن ابی طالب بیمارستان کودکان علی اصغر بیمارستان محمد رسول الله بیمارستان نبی اکرم ص بیمارستان نیرو دریایی کنارک بیمارستان ولایت hospital مرکز جراحی آریا مرکز جراحی امام حسین مرکز جراحی شفا مرکز جراحی محدود نبوت"
    },
    {
      "id": "hospitals-province-فارس",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان فارس در نقشه خانواده سبز آبادیس (مجموعاً 114 مرکز شامل 112 بیمارستان و 2 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Shiraz)، بیمارستان آنکولوژی امیر (شیراز)، بیمارستان اردیبهشت (Shiraz)، بیمارستان استاد مطهری (Jahrom)، بیمارستان اعصاب و روان بوستان (Shiraz)، بیمارستان اعصاب و روان دکتر رحمانیان (Jahrom)، بیمارستان اعصاب و روان محرری (Shiraz)، بیمارستان امام جعفر صادق (Pasargad)، بیمارستان امام حسن (Darab)، بیمارستان امام حسن عسکری (زرقان)، بیمارستان امام حسین سپیدان (سپیدان)، بیمارستان امام حسین(ع) (Fasa)، بیمارستان امام خمینی (Estahban)، بیمارستان امام خمینی (Abadeh)، بیمارستان امام رضا (Marvdasht)، بیمارستان امام رضا (Larestan)، بیمارستان امام سجاد (Kazerun)، بیمارستان امام علی (Darab)، بیمارستان امام علی کازرون (کازرون)، بیمارستان امام محمد باقر (Qir-o-Karzin)، بیمارستان امام موسی کاظم (Zarrindasht)، بیمارستان امام هادی (Neyriz)، بیمارستان امام هادی (ع) (Farashband)، بیمارستان امیدوار اوز (Larestan)، بیمارستان امیرالمؤمنین علی (گراش)، بیمارستان ایران (Shiraz)، بیمارستان بعثت (Lamerd)، بیمارستان بعثت (Shiraz)، بیمارستان بیضا (Sepidan)، بیمارستان بین المللی تپش (Shiraz)، بیمارستان پارس (شیراز)، بیمارستان پرتو (Shiraz)، بیمارستان پردیس (کازرون)، بیمارستان پیمانیه (Jahrom)، بیمارستان پیوند اعضا ابوعلی سینا (Shiraz)، بیمارستان تامین اجتماعی فراشبند (Farashband)، بیمارستان تخصصی و فوق تخصصی دکتر میر حسینی (دی) (Shiraz)، بیمارستان جنت (Shiraz)، بیمارستان جواد ائمه (Kherameh)، بیمارستان چشم بینایی گستر (Shiraz)، بیمارستان چشم پزشکی خدادوست (شیراز)، بیمارستان چمران (شیراز)، بیمارستان حاج محمد اسماعیل امتیاز (شیراز)، بیمارستان حافظ (شیراز)، بیمارستان حسن آباد (حسن آباد)، بیمارستان حضرت علی اصغر (Larestan)، بیمارستان حضرت علی اصغر شیراز (Shiraz)، بیمارستان حضرت مهدی (Marvdasht)، بیمارستان حضرت ولی عصر (عج) بوانات (بوانات)، بیمارستان حضرت ولیعصر (Arsanjan)، بیمارستان خاتم الانبیا (Jahrom)، بیمارستان خاتم الانبیا (Shiraz)، بیمارستان خلیلی (Shiraz)، بیمارستان دستغیب (Shiraz)، بیمارستان دکتر امامی (Shiraz)، بیمارستان دکتر علی شریعتی (Fasa)، بیمارستان دکتر میر (Shiraz)، بیمارستان دنا (Shiraz)، بیمارستان دوزه (Jahrom)، بیمارستان راهپیما (Larestan)، بیمارستان رسول اعظم (Shiraz)، بیمارستان رسول اعظم (Shiraz)، بیمارستان روان‌پزشکی ابن‌سینا (شیراز)، بیمارستان روانپزشکی جنت (Shiraz)، بیمارستان حضرت زینب (Shiraz)، بیمارستان سوانح سوختگى امیرالمؤمنین (Shiraz)، بیمارستان سید الشهدا (Larestan)، بیمارستان سیدالشهدا (Khorrambid)، بیمارستان سیدالشهداء (Jahrom)، بیمارستان شفا (Shiraz)، بیمارستان شهدا (Bavanat)، بیمارستان شهدا (Neyriz)، بیمارستان شهدا (Sarvestan)، بیمارستان شهدای رستم (Rostam)، بیمارستان شهدای سلامت بنیاد برکت (Neyriz)، بیمارستان شهدای کردیان (Jahrom)، بیمارستان شهدای کردیان (Jahrom)، بیمارستان شهریار (شیراز)، بیمارستان شهید بهشتی (شیراز)، بیمارستان شهید دوران (Shiraz)، بیمارستان شهید رضازاده (Kazerun)، بیمارستان شهید فقیهی (شیراز)، بیمارستان شهید مطهری (Marvdasht)، بیمارستان شهید مظفری (Shiraz)، بیمارستان صدیقی (Mehr)، بیمارستان علامرودشت (Lamerd)، بیمارستان علوی (Shiraz)، بیمارستان علوی (Shiraz)، بیمارستان فاطمه الزهرا (Mehr)، بیمارستان فاطمه زهرا (کوار)، بیمارستان قائم (فیروزآباد)، بیمارستان قدیم رجایی (Kazerun)، بیمارستان قلب ابوطالبی (Jahrom)، بیمارستان قلب الزهرا (شیراز)، بیمارستان کوثر (Shiraz)، بیمارستان لامرد (مرکز درمانی آموزشی حاج محمود حاج حیدر) (Lamerd)، بیمارستان مادر و کودک شوشتری (Shiraz)، بیمارستان مرکزی شیراز(MRI) (Shiraz)، بیمارستان مسلمین (Shiraz)، بیمارستان مطهری (Jahrom)، بیمارستان نمازی (Shiraz)، بیمارستان ولی عصر (اقلید)، بیمارستان ولی عصر (Neyriz)، بیمارستان ولی عصر (Shiraz)، بیمارستان ولی عصر (عج) (Khorrambid)، بیمارستان ولیعصر (Fasa)، بیمارستان ولیعصر (Kazerun)، بیمارستان ولیعصر (حاج محمود حاج حیدر) (Lamerd)، بیمارستان ولیعصر داریون (Shiraz)، بیمارستان ولیعصرممسنی (Mamasani)، مجتمع بیمارستانی برادران خواجه‌جهرمی (Jahrom)، محل بیمارستان حسینی الهاشمی (Shiraz)\n• مراکز جراحی: مرکز جراحی محدود امید (Jahrom)، مرکز جراحی محدود و درمانگاه شبانه روزی ایرانیان (Jahrom)"
      },
      "keywords": "بیمارستان های استان فارس مراکز درمانی فارس مشتریان آبادیس در فارس خانواده سبز فارس بیمارستان بیمارستان آنکولوژی امیر بیمارستان اردیبهشت بیمارستان استاد مطهری بیمارستان اعصاب و روان بوستان بیمارستان اعصاب و روان دکتر رحمانیان بیمارستان اعصاب و روان محرری بیمارستان امام جعفر صادق بیمارستان امام حسن بیمارستان امام حسن عسکری بیمارستان امام حسین سپیدان بیمارستان امام حسین(ع) بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام رضا بیمارستان امام رضا بیمارستان امام سجاد بیمارستان امام علی بیمارستان امام علی کازرون بیمارستان امام محمد باقر بیمارستان امام موسی کاظم بیمارستان امام هادی بیمارستان امام هادی (ع) بیمارستان امیدوار اوز بیمارستان امیرالمؤمنین علی بیمارستان ایران بیمارستان بعثت بیمارستان بعثت بیمارستان بیضا بیمارستان بین المللی تپش بیمارستان پارس بیمارستان پرتو بیمارستان پردیس بیمارستان پیمانیه بیمارستان پیوند اعضا ابوعلی سینا بیمارستان تامین اجتماعی فراشبند بیمارستان تخصصی و فوق تخصصی دکتر میر حسینی (دی) بیمارستان جنت بیمارستان جواد ائمه بیمارستان چشم بینایی گستر بیمارستان چشم پزشکی خدادوست بیمارستان چمران بیمارستان حاج محمد اسماعیل امتیاز بیمارستان حافظ بیمارستان حسن آباد بیمارستان حضرت علی اصغر بیمارستان حضرت علی اصغر شیراز بیمارستان حضرت مهدی بیمارستان حضرت ولی عصر (عج) بوانات بیمارستان حضرت ولیعصر بیمارستان خاتم الانبیا بیمارستان خاتم الانبیا بیمارستان خلیلی بیمارستان دستغیب بیمارستان دکتر امامی بیمارستان دکتر علی شریعتی بیمارستان دکتر میر بیمارستان دنا بیمارستان دوزه بیمارستان راهپیما"
    },
    {
      "id": "hospitals-province-قزوین",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان قزوین در نقشه خانواده سبز آبادیس (مجموعاً 16 مرکز شامل 16 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۲۲ بهمن (قزوین)، بیمارستان ۵۵۳ ارتش (Qazvin)، بیمارستان امیر المومنین تامین اجتماعی (تاکستان)، بیمارستان امیرالمومنین بوئین زهرا (Buin-Zahra)، بیمارستان بوعلی سینا (Qazvin)، بیمارستان خصوصی ولی عصر (عج) (آبیک)، بیمارستان در دست تجهیز(فعلا راه اندازی نشده است) (Qazvin)، بیمارستان رحیمیان (الوند)، بیمارستان زکریای رازی (Qazvin)، بیمارستان شفا (تاکستان)، بیمارستان شهدا (آبیک)، بیمارستان شهید رجایی (Qazvin)، بیمارستان قدس (Qazvin)، بیمارستان مهرگان (Qazvin)، بیمارستان ولایت (Qazvin)، مرکز همودیالیز بیمارستان بوعلی (Qazvin)"
      },
      "keywords": "بیمارستان های استان قزوین مراکز درمانی قزوین مشتریان آبادیس در قزوین خانواده سبز قزوین بیمارستان ۲۲ بهمن بیمارستان ۵۵۳ ارتش بیمارستان امیر المومنین تامین اجتماعی بیمارستان امیرالمومنین بوئین زهرا بیمارستان بوعلی سینا بیمارستان خصوصی ولی عصر (عج) بیمارستان در دست تجهیز(فعلا راه اندازی نشده است) بیمارستان رحیمیان بیمارستان زکریای رازی بیمارستان شفا بیمارستان شهدا بیمارستان شهید رجایی بیمارستان قدس بیمارستان مهرگان بیمارستان ولایت مرکز همودیالیز بیمارستان بوعلی"
    },
    {
      "id": "hospitals-province-قم",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان قم در نقشه خانواده سبز آبادیس (مجموعاً 15 مرکز شامل 15 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان الزهرا (Qom)، بیمارستان امام رضا (ع) (Qom)، بیمارستان امیرالمؤمنین (ع) (Qom)، بیمارستان تخصصی و فوق تخصصی نور (Qom)، بیمارستان شهدا (Qom)، بیمارستان شهدا (Qom)، بیمارستان شهید بهشتی (Qom)، بیمارستان علی ابن ابیطالب (Qom)، بیمارستان کامکار (Qom)، بیمارستان گلپایگانی (Qom)، بیمارستان مادر (Qom)، بیمارستان نکویی فرقانی (Qom)، بیمارستان و زایشگاه ایزدی (Qom)، بیمارستان ولی عصر (قم)، مجمع بیمارستانی خاتم (Qom)"
      },
      "keywords": "بیمارستان های استان قم مراکز درمانی قم مشتریان آبادیس در قم خانواده سبز قم بیمارستان الزهرا بیمارستان امام رضا (ع) بیمارستان امیرالمؤمنین (ع) بیمارستان تخصصی و فوق تخصصی نور بیمارستان شهدا بیمارستان شهدا بیمارستان شهید بهشتی بیمارستان علی ابن ابیطالب بیمارستان کامکار بیمارستان گلپایگانی بیمارستان مادر بیمارستان نکویی فرقانی بیمارستان و زایشگاه ایزدی بیمارستان ولی عصر مجمع بیمارستانی خاتم"
    },
    {
      "id": "hospitals-province-لرستان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان لرستان در نقشه خانواده سبز آبادیس (مجموعاً 30 مرکز شامل 30 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۱۷ شهریور (Aligudarz)، بیمارستان ۵۲۵ ارتش (Khorramabad)، بیمارستان آیت اله بروجردی (بروجرد)، Ibn Sina Hospital (نور آباد)، بیمارستان اعصاب و روان مهر (شهر خرم‌آباد)، بیمارستان امام جعفر صادق (ع) (Aligudarz)، بیمارستان امام خمینی (پلدختر)، بیمارستان امام خمینی (Kuhdasht)، بیمارستان امام خمینی (سراب دوره)، بیمارستان امام خمینی (بروجرد)، بیمارستان امام خمینی (Aligudarz)، بیمارستان امام خمینی (الشتر)، بیمارستان امام علی (Azna)، بیمارستان ایران (Khorramabad)، بیمارستان بیماری های خاص (Borujerd)، بیمارستان تامین اجتماعی 256 تخت خوابی خرم آباد (خرم آباد)، بیمارستان تأمین اجتماعی کوثر (بروجرد)، بیمارستان توحید (Khorramabad)، بیمارستان دامپزشکی (Khorramabad)، بیمارستان در حال ساخت رازی (Kuhdasht)، بیمارستان شهدای عشایر (Khorramabad)، بیمارستان شهدای هفت تیر (دورود)، بیمارستان شهید آیت الله مدنی (Khorramabad)، بیمارستان شهید چمران (بروجرد)، بیمارستان شهید ولیان (Aligudarz)، بیمارستان عسلیان (Khorramabad)، بیمارستان فوق تخصصی شفا (Khorramabad)، بیمارستان مهرگان (Khorramabad)، بیمارستان نرگس (دورود)، بیمارستان نیایش (Khorramabad)"
      },
      "keywords": "بیمارستان های استان لرستان مراکز درمانی لرستان مشتریان آبادیس در لرستان خانواده سبز لرستان بیمارستان ۱۷ شهریور بیمارستان ۵۲۵ ارتش بیمارستان آیت اله بروجردی Ibn Sina Hospital بیمارستان اعصاب و روان مهر بیمارستان امام جعفر صادق (ع) بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام علی بیمارستان ایران بیمارستان بیماری های خاص بیمارستان تامین اجتماعی 256 تخت خوابی خرم آباد بیمارستان تأمین اجتماعی کوثر بیمارستان توحید بیمارستان دامپزشکی بیمارستان در حال ساخت رازی بیمارستان شهدای عشایر بیمارستان شهدای هفت تیر بیمارستان شهید آیت الله مدنی بیمارستان شهید چمران بیمارستان شهید ولیان بیمارستان عسلیان بیمارستان فوق تخصصی شفا بیمارستان مهرگان بیمارستان نرگس بیمارستان نیایش"
    },
    {
      "id": "hospitals-province-مازندران",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان مازندران در نقشه خانواده سبز آبادیس (مجموعاً 62 مرکز شامل 57 بیمارستان و 5 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان آیت الله خامنه ای عباس آباد (Abbasabad)، بیمارستان آیت الله طالقانی (چالوس)، بیمارستان احمدنژاد کتالم (Ramsar)، بیمارستان البرز (Amol)، بیمارستان امام حسین نکا (Neka)، بیمارستان امام خمینی (نور)، بیمارستان امام خمینی (Amol)، بیمارستان امام خمینی (Feredunkenar)، بیمارستان امام خمینی (Behshahr)، بیمارستان امام خمینی (ره) (Sari)، بیمارستان امام خمینی نور (نور)، بیمارستان امام رضا (Chalus)، بیمارستان امام رضا (Amol)، بیمارستان امام سجاد (Ramsar)، بیمارستان امام علی آمل (پائین خیابان لیتکوه)، بیمارستان امیر مازندرانی (Sari)، بیمارستان بوعلی (Sari)، بیمارستان بهشتی نوشهر (Noshahr)، بیمارستان تامین اجتماعی بوعلی نکا (Neka)، بیمارستان تامین اجتماعی رازی (Chalus)، بیمارستان تخصصی چشم میناگر (Babol)، بیمارستان ثامن ائمه (Galugah)، بیمارستان حکمت (Sari)، بیمارستان خاتم الانبیا بهشهر (بهشهر)، بیمارستان خصوصی شهسوار (Tonekabon)، بیمارستان دکتر امیدی (Behshahr)، بیمارستان دکتر بهشتی (Babol)، بیمارستان رازی (قائمشهر)، بیمارستان روانپزشکی و سوختگی زارع (Sari)، بیمارستان روحانی (Babol)، بیمارستان زنان و زایمان حضرت زینب (Babolsar)، بیمارستان سپاه (Juybar)، بیمارستان شفا (Sari)، بیمارستان شفا (بابلسر)، بیمارستان شمال (Amol)، بیمارستان شمال (Amol)، بیمارستان شهدا (Behshahr)، بیمارستان شهدای زیرآب (Savadkuh)، بیمارستان شهریور (Babol)، بیمارستان شهید رجایی (Tonekabon)، بیمارستان شهید فکوری (جویبار)، بیمارستان عزیزی (Juybar)، بیمارستان قائم (کلاردشت)، بیمارستان قائم (قائم شهر)، بیمارستان کودکان امیرکلا شفیع زاده (امیرکلا)، بیمارستان مهر (Behshahr)، بیمارستان مهرگان (Babol)، بیمارستان میلاد نور (Miandorud)، بیمارستان نیما یوشیج (Qaemshahr)، بیمارستان نیمه شعبان (Sari)، بیمارستان ولایت (Sari)، بیمارستان ولیعصر (قائمشهر)، بیمارستان هفده شهریور (آمل)، بیمارستان هفده شهریور (Babol)، بیمارستان یحیی نژاد (Babol)، مرکز دیالیز بیمارستان چالوس (Chalus)، مرکز قلب مازندران-بیمارستان حضرت فاطمه زهرا (Sari)\n• مراکز جراحی: مرکز جراحی آریا (Amol)، مرکز جراحی قائم (قائمشهر)، مرکز جراحی قائم نور (نور)، مرکز جراحی محدود سینا (بابل)، مرکز جراحی محدود ولیعصر (بابل)"
      },
      "keywords": "بیمارستان های استان مازندران مراکز درمانی مازندران مشتریان آبادیس در مازندران خانواده سبز مازندران بیمارستان آیت الله خامنه ای عباس آباد بیمارستان آیت الله طالقانی بیمارستان احمدنژاد کتالم بیمارستان البرز بیمارستان امام حسین نکا بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی (ره) بیمارستان امام خمینی نور بیمارستان امام رضا بیمارستان امام رضا بیمارستان امام سجاد بیمارستان امام علی آمل بیمارستان امیر مازندرانی بیمارستان بوعلی بیمارستان بهشتی نوشهر بیمارستان تامین اجتماعی بوعلی نکا بیمارستان تامین اجتماعی رازی بیمارستان تخصصی چشم میناگر بیمارستان ثامن ائمه بیمارستان حکمت بیمارستان خاتم الانبیا بهشهر بیمارستان خصوصی شهسوار بیمارستان دکتر امیدی بیمارستان دکتر بهشتی بیمارستان رازی بیمارستان روانپزشکی و سوختگی زارع بیمارستان روحانی بیمارستان زنان و زایمان حضرت زینب بیمارستان سپاه بیمارستان شفا بیمارستان شفا بیمارستان شمال بیمارستان شمال بیمارستان شهدا بیمارستان شهدای زیرآب بیمارستان شهریور بیمارستان شهید رجایی بیمارستان شهید فکوری بیمارستان عزیزی بیمارستان قائم بیمارستان قائم بیمارستان کودکان امیرکلا شفیع زاده بیمارستان مهر بیمارستان مهرگان بیمارستان میلاد نور بیمارستان نیما یوشیج بیمارستان نیمه شعبان بیمارستان ولایت بیمارستان ولیعصر بیمارستان هفده شهریور بیمارستان هفده شهریور بیمارستان یحیی نژاد مرکز دیالیز بیمارستان چالوس مرکز قلب مازندران-بیمارستان حضرت فاطمه زهرا مرکز جراحی آریا مرکز جراحی قائم مرکز جراحی قائم نور"
    },
    {
      "id": "hospitals-province-مرکزی",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان مرکزی در نقشه خانواده سبز آبادیس (مجموعاً 28 مرکز شامل 26 بیمارستان و 2 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان آیت الله خوانساری (Arak)، بیمارستان امام خمینی (Mahallat)، بیمارستان امام خمینی (خمین)، بیمارستان امام خمینی (اراک)، بیمارستان امام رضا (Zarandieh)، بیمارستان امام سجاد (Ashtian)، بیمارستان امام صادق (ع) (Delijan)، بیمارستان امام علی (Komeijan)، بیمارستان امیرالمومنین ع (Arak)، بیمارستان امیرکبیر (Arak)، بیمارستان تامین اجتماعی (Shazand)، بیمارستان تخصصی و فوق تخصصی پرتوی و سوانح سوختگی (Arak)، بیمارستان حضرت فاطمه (Saveh)، بیمارستان حضرت فاطمه الزهرا (Khomein)، بیمارستان خصوصی قدس (Arak)، بیمارستان زینب کبرا (Khomein)، بیمارستان سینا (Arak)، بیمارستان شهدای آسیابک (Zarandieh)، بیمارستان شهید چمران (Saveh)، بیمارستان طالقانی (Arak)، بیمارستان فرهنگ خسروانی فراهان (Farahan)، بیمارستان فوق تخصصی زنان و زایمان سینا رضایی آشتیانی (Arak)، بیمارستان مهر (Khondab)، بیمارستان والفجر (Tafresh)، بیمارستان ولیعصر (Arak)، مجتمع بیمارستانی شهید مدرس و هفده شهریور (Saveh)\n• مراکز جراحی: مرکز جراحی دی (Saveh)، مرکز جراحی‌های محدود امام جواد (ع) (Arak)"
      },
      "keywords": "بیمارستان های استان مرکزی مراکز درمانی مرکزی مشتریان آبادیس در مرکزی خانواده سبز مرکزی بیمارستان آیت الله خوانساری بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام رضا بیمارستان امام سجاد بیمارستان امام صادق (ع) بیمارستان امام علی بیمارستان امیرالمومنین ع بیمارستان امیرکبیر بیمارستان تامین اجتماعی بیمارستان تخصصی و فوق تخصصی پرتوی و سوانح سوختگی بیمارستان حضرت فاطمه بیمارستان حضرت فاطمه الزهرا بیمارستان خصوصی قدس بیمارستان زینب کبرا بیمارستان سینا بیمارستان شهدای آسیابک بیمارستان شهید چمران بیمارستان طالقانی بیمارستان فرهنگ خسروانی فراهان بیمارستان فوق تخصصی زنان و زایمان سینا رضایی آشتیانی بیمارستان مهر بیمارستان والفجر بیمارستان ولیعصر مجتمع بیمارستانی شهید مدرس و هفده شهریور مرکز جراحی دی مرکز جراحی‌های محدود امام جواد (ع)"
    },
    {
      "id": "hospitals-province-هرمزگان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان هرمزگان در نقشه خانواده سبز آبادیس (مجموعاً 23 مرکز شامل 22 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان بقیه الله الاعظم بشاگرد (بشاگرد)، بيمارستان بندرمقام (Bandar-Lengeh)، بیمارستان بین المللی کیش (Bandar-Lengeh)، بیمارستان پارس (Abumusa)، بیمارستان پارس بوموسی (Abumusa)، بیمارستان پیامبر اعظم (Qeshm)، بیمارستان جناح (Bastak)، بیمارستان حضرت ابوالفضل (Minab)، بیمارستان خاتم الانبیا (Jask)، بیمارستان خلیج فارس (بندرعباس)، بیمارستان خلیج فارس (Qeshm)، بیمارستان دوم میناب(درحال ساخت) (Minab)، بیمارستان رازی (Bastak)، بیمارستان رستمانی پارسیان (شهر پارسیان)، بیمارستان سیدعبدالباقی نیاپور (بندر خمیر)، بیمارستان شهدای بندر لنگه (بندر لنگه)، بیمارستان علی ابن ابی طالب (Rudan)، بیمارستان فارابی (Bastak)، بیمارستان فارابی (بستک)، بیمارستان فاطمه زهرا (Hajiabad)، بیمارستان قشم (Qeshm)، بیمارستان کیش (Bandar-Lengeh)\n• مراکز جراحی: مرکز جراحی رازی (Bandar-Abbas)"
      },
      "keywords": "بیمارستان های استان هرمزگان مراکز درمانی هرمزگان مشتریان آبادیس در هرمزگان خانواده سبز هرمزگان بیمارستان بقیه الله الاعظم بشاگرد بيمارستان بندرمقام بیمارستان بین المللی کیش بیمارستان پارس بیمارستان پارس بوموسی بیمارستان پیامبر اعظم بیمارستان جناح بیمارستان حضرت ابوالفضل بیمارستان خاتم الانبیا بیمارستان خلیج فارس بیمارستان خلیج فارس بیمارستان دوم میناب(درحال ساخت) بیمارستان رازی بیمارستان رستمانی پارسیان بیمارستان سیدعبدالباقی نیاپور بیمارستان شهدای بندر لنگه بیمارستان علی ابن ابی طالب بیمارستان فارابی بیمارستان فارابی بیمارستان فاطمه زهرا بیمارستان قشم بیمارستان کیش مرکز جراحی رازی"
    },
    {
      "id": "hospitals-province-همدان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان همدان در نقشه خانواده سبز آبادیس (مجموعاً 27 مرکز شامل 27 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۵۵۷ ارتش (Hamadan)، بیمارستان آیت الله بهاری (بهار)، بیمارستان آیت الله علیمرادیان (نهاوند)، بیمارستان اکباتان (Hamadan)، بیمارستان امام حسن (Famenin)، بیمارستان امام حسین (ملایر)، بیمارستان امام رضا (Kabudarahang)، بیمارستان بعثت (همدان)، بیمارستان بوعلی (Hamadan)، بیمارستان بهشتی (Hamadan)، بیمارستان تامین اجتماعی آتیه (Hamadan)، بیمارستان حضرت امیرالمومنین -ع (Asadabad)، بیمارستان حضرت قائم (عج) (اسدآباد)، بیمارستان سوانح سوختگی در حال ساخت (Malayer)، بیمارستان شهید بهشتی (Hamadan)، بیمارستان شهید حیدری (Nahavand)، بیمارستان شهید سلیمانی (تویسرکان)، بیمارستان غرضی (Malayer)، بیمارستان فاطمیه (همدان)، بیمارستان فخریه (Malayer)، بیمارستان قدوسی (نهاوند)، بیمارستان قلب و عروق فرشچیان (Hamadan)، بیمارستان لقمان (ملایر)، بیمارستان قائم (Hamadan)، بیمارستان مهر (Malayer)، بیمارستان ولیعصر (Razan)، بیمارستان ولیعصر (Tuyserkan)"
      },
      "keywords": "بیمارستان های استان همدان مراکز درمانی همدان مشتریان آبادیس در همدان خانواده سبز همدان بیمارستان ۵۵۷ ارتش بیمارستان آیت الله بهاری بیمارستان آیت الله علیمرادیان بیمارستان اکباتان بیمارستان امام حسن بیمارستان امام حسین بیمارستان امام رضا بیمارستان بعثت بیمارستان بوعلی بیمارستان بهشتی بیمارستان تامین اجتماعی آتیه بیمارستان حضرت امیرالمومنین -ع بیمارستان حضرت قائم (عج) بیمارستان سوانح سوختگی در حال ساخت بیمارستان شهید بهشتی بیمارستان شهید حیدری بیمارستان شهید سلیمانی بیمارستان غرضی بیمارستان فاطمیه بیمارستان فخریه بیمارستان قدوسی بیمارستان قلب و عروق فرشچیان بیمارستان لقمان بیمارستان قائم بیمارستان مهر بیمارستان ولیعصر بیمارستان ولیعصر"
    },
    {
      "id": "hospitals-province-چهارمحال-و-بختیاری",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان چهارمحال و بختیاری در نقشه خانواده سبز آبادیس (مجموعاً 15 مرکز شامل 15 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Kuhrang)، بیمارستان آیت الله کاشانی (Shahrekord)، بیمارستان ارجمند (Lordegan)، بیمارستان امام جواد (Kiaar)، بیمارستان امام رضا (اردل)، بیمارستان امام سجاد (Kuhrang)، بیمارستان پارسیان (Shahrekord)، بیمارستان تامین اجتماعی امام علی (Shahrekord)، بیمارستان تامین اجتماعی امام علی فرخ شهر (Shahrekord)، بیمارستان رسالت (Shahrekord)، بیمارستان روانپزشکی سینا (Farsan)، بیمارستان سید الشهدا (Farsan)، بیمارستان شهدا (Lordegan)، بیمارستان و زایشگاه هاجر (Shahrekord)، بیمارستان ولی عصر بروجن (Borujen)"
      },
      "keywords": "بیمارستان های استان چهارمحال و بختیاری مراکز درمانی چهارمحال و بختیاری مشتریان آبادیس در چهارمحال و بختیاری خانواده سبز چهارمحال و بختیاری بیمارستان بیمارستان آیت الله کاشانی بیمارستان ارجمند بیمارستان امام جواد بیمارستان امام رضا بیمارستان امام سجاد بیمارستان پارسیان بیمارستان تامین اجتماعی امام علی بیمارستان تامین اجتماعی امام علی فرخ شهر بیمارستان رسالت بیمارستان روانپزشکی سینا بیمارستان سید الشهدا بیمارستان شهدا بیمارستان و زایشگاه هاجر بیمارستان ولی عصر بروجن"
    },
    {
      "id": "hospitals-province-کردستان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان کردستان در نقشه خانواده سبز آبادیس (مجموعاً 28 مرکز شامل 27 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۵۰ تختی شهید قاضی (Sannandaj)، بیمارستان آریا (Sannandaj)، بیمارستان امام (Divandarreh)، بیمارستان امام حسین (Bijar)، بیمارستان امام خمینی (Saqqez)، بیمارستان بعثت (Sannandaj)، بیمارستان بوعلی سینا (Marivan)، بیمارستان پیامبر رحمت ۵۲۴ ارتش (Sannandaj)، بیمارستان تامین اجتماعی (Sannandaj)، بیمارستان تأمین اجتماعی (Saqqez)، بیمارستان توحید (شهر سنندج)، بیمارستان دکتر سیدالشهدائی (Sannandaj)، بیمارستان رازی (Baneh)، Shafa Hospital (سقز)، بیمارستان سینا کامیاران (کامیاران)، بیمارستان شهدا (Dehgolan)، بیمارستان شهدا (Dehgolan)، بیمارستان شهدا هفت تیر (بیجار)، بیمارستان شهر کانیسور (Baneh)، بیمارستان شهید بهشتی (قروه)، بیمارستان شهید چمران (Sarvabad)، بیمارستان صلاح الدین ایوبی (بانه)، بیمارستان صلوات آباد (سنندج)، بیمارستان فجر (Marivan)، بیمارستان قدس (sanandaj)، بیمارستان کوثر (Sannandaj)، مرکز رادیوتراپی بیمارستان توحید (Sannandaj)\n• مراکز جراحی: مرکز جراحی قلب شهید بروجردی (Sannandaj)"
      },
      "keywords": "بیمارستان های استان کردستان مراکز درمانی کردستان مشتریان آبادیس در کردستان خانواده سبز کردستان بیمارستان ۵۰ تختی شهید قاضی بیمارستان آریا بیمارستان امام بیمارستان امام حسین بیمارستان امام خمینی بیمارستان بعثت بیمارستان بوعلی سینا بیمارستان پیامبر رحمت ۵۲۴ ارتش بیمارستان تامین اجتماعی بیمارستان تأمین اجتماعی بیمارستان توحید بیمارستان دکتر سیدالشهدائی بیمارستان رازی Shafa Hospital بیمارستان سینا کامیاران بیمارستان شهدا بیمارستان شهدا بیمارستان شهدا هفت تیر بیمارستان شهر کانیسور بیمارستان شهید بهشتی بیمارستان شهید چمران بیمارستان صلاح الدین ایوبی بیمارستان صلوات آباد بیمارستان فجر بیمارستان قدس بیمارستان کوثر مرکز رادیوتراپی بیمارستان توحید مرکز جراحی قلب شهید بروجردی"
    },
    {
      "id": "hospitals-province-کرمان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان کرمان در نقشه خانواده سبز آبادیس (مجموعاً 49 مرکز شامل 49 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۱۲ فروردین کهنوج (Kahnuj)، بیمارستان آیت الله کاشانی (Baft)، بیمارستان آیت الله کاشانی (Jiroft)، بیمارستان آیت الله هاشمی رفسنجانی (Rigan)، بیمارستان ابوعلی سینا (Zarand)، بیمارستان ارتش (Kerman)، بیمارستان ارجمند (Kerman)، بیمارستان افضلی‌پور (Kerman)، بیمارستان افلاطونیان (Bam)، بیمارستان امام حسین (Arzuiyeh)، بیمارستان امام حسین (ع) (Manujan)، بیمارستان امام خمینی (Jiroft)، بیمارستان امام خمینی (Jiroft)، بیمارستان امام خمینی رابر (رابر)، بیمارستان امام رضا (Sirjan)، بیمارستان امام علی تامین اجتماعی زرند (Zarand)، بیمارستان بیماری های خاص (Shahr-e-Babak)، بیمارستان پاستور (Bam)، بیمارستان پیامبر اعظم (Kerman)، بیمارستان تامین اجتماعی (Sirjan)، بیمارستان تخصصی بیماری‌های خاص (Rafsanjan)، بیمارستان تخصصی حیوانات خانگی تیمار (کرمان)، بیمارستان تخصصی فاطمه الزهرا سیرجان (Sirjan)، بیمارستان جواد الائمه (Normashir)، بیمارستان حضرت فاطمه (Kerman)، بیمارستان خاتم الانبیا (Baft)، بیمارستان دامپزشکی الفا (شهر رفسنجان)، بیمارستان در دست ساخت (Rafsanjan)، بیمارستان راضیه فیروز (Kerman)، بیمارستان سیدالشهدا (Kerman)، بیمارستان سیدالشهدا (Kerman)، بیمارستان سیدالشهداء (Roudbar-e-Jonub)، بیمارستان شفا (Kerman)، بیمارستان شهدای قلعه گنج (Ghaleye-Ganj)، بیمارستان شهید باهنر (Kerman)، بیمارستان شهید بهشتی (Kerman)، بیمارستان علی ابن ابیطالب (Ravar)، بیمارستان علی ابن ابیطالب (Rafsanjan)، بیمارستان علی ابن ابیطالب شهرستان فهرج (Fahraj)، بیمارستان غرضی (سیرجان)، بیمارستان قائم (Bardsir)، بیمارستان قائم (Jiroft)، بیمارستان مادر (جیرفت)، بیمارستان مرادی (Rafsanjan)، بیمارستان مهرگان (Kerman)، بیمارستان نوریه (کرمان)، بیمارستان و مرکز بهداشت (Rigan)، بیمارستان ولیعصر (Shahr-e-Babak)، بیمارستان ولیعصر (Anar)"
      },
      "keywords": "بیمارستان های استان کرمان مراکز درمانی کرمان مشتریان آبادیس در کرمان خانواده سبز کرمان بیمارستان ۱۲ فروردین کهنوج بیمارستان آیت الله کاشانی بیمارستان آیت الله کاشانی بیمارستان آیت الله هاشمی رفسنجانی بیمارستان ابوعلی سینا بیمارستان ارتش بیمارستان ارجمند بیمارستان افضلی‌پور بیمارستان افلاطونیان بیمارستان امام حسین بیمارستان امام حسین (ع) بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام خمینی رابر بیمارستان امام رضا بیمارستان امام علی تامین اجتماعی زرند بیمارستان بیماری های خاص بیمارستان پاستور بیمارستان پیامبر اعظم بیمارستان تامین اجتماعی بیمارستان تخصصی بیماری‌های خاص بیمارستان تخصصی حیوانات خانگی تیمار بیمارستان تخصصی فاطمه الزهرا سیرجان بیمارستان جواد الائمه بیمارستان حضرت فاطمه بیمارستان خاتم الانبیا بیمارستان دامپزشکی الفا بیمارستان در دست ساخت بیمارستان راضیه فیروز بیمارستان سیدالشهدا بیمارستان سیدالشهدا بیمارستان سیدالشهداء بیمارستان شفا بیمارستان شهدای قلعه گنج بیمارستان شهید باهنر بیمارستان شهید بهشتی بیمارستان علی ابن ابیطالب بیمارستان علی ابن ابیطالب بیمارستان علی ابن ابیطالب شهرستان فهرج بیمارستان غرضی بیمارستان قائم بیمارستان قائم بیمارستان مادر بیمارستان مرادی بیمارستان مهرگان بیمارستان نوریه بیمارستان و مرکز بهداشت بیمارستان ولیعصر بیمارستان ولیعصر"
    },
    {
      "id": "hospitals-province-کرمانشاه",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان کرمانشاه در نقشه خانواده سبز آبادیس (مجموعاً 33 مرکز شامل 32 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Solas-e-Babajani)، بیمارستان ۵۲۰ ارتش (Kermanshah)، بیمارستان ۹۶ تختخوابی سنقر (Sonqor)، بیمارستان آیت الله طالقانی (Kermanshah)، بیمارستان الزهرا گیلان غرب (Gilan-e-Gharb)، بیمارستان امام حسین (کرمانشاه)، بیمارستان امام خمینی (Islamabad-e-Gharb)، بیمارستان امام خمینی (Kermanshah)، بیمارستان امام رضا (Kermanshah)، بیمارستان امام رضا (کرمانشاه)، بیمارستان امام رضا (Ravansar)، بیمارستان بیستون (Kermanshah)، بیمارستان چمران (Kangavar)، بیمارستان حضرت ابوالفضل (Kermanshah)، بیمارستان حضرت رسول (Javanrud)، بیمارستان حضرت معصومه تامین اجتماعی (Kermanshah)، بیمارستان حیوانات خانگی دکتر خسروآبادی (Kermanshah)، بیمارستان دکتر محمد کرمانشاهی -فوق تخصصی کودکان (Kermanshah)، بیمارستان دکتر مرادیان (Kermanshah)، بیمارستان دکتر معاون (Sahneh)، بیمارستان سجاد (Kermanshah)، بیمارستان سینا (Kermanshah)، بیمارستان شهدا (Kermanshah)، بیمارستان شهدا (سرپل ذهاب)، بیمارستان شهداهرسین (هرسین)، بیمارستان فارابی (Kermanshah)، بیمارستان فوق تخصصی بیستون (Kermanshah)، بیمارستان قدس پاوه_(جدید) (Paveh)، بیمارستان قدس پاوه_(قدیم) (Paveh)، بیمارستان قصر شیرین (Qasr-e-Shirin)، بیمارستان قلب امام علی (Kermanshah)، بیمارستان معتضدی (Kermanshah)\n• مراکز جراحی: مرکز جراحی نور (Kermanshah)"
      },
      "keywords": "بیمارستان های استان کرمانشاه مراکز درمانی کرمانشاه مشتریان آبادیس در کرمانشاه خانواده سبز کرمانشاه بیمارستان بیمارستان ۵۲۰ ارتش بیمارستان ۹۶ تختخوابی سنقر بیمارستان آیت الله طالقانی بیمارستان الزهرا گیلان غرب بیمارستان امام حسین بیمارستان امام خمینی بیمارستان امام خمینی بیمارستان امام رضا بیمارستان امام رضا بیمارستان امام رضا بیمارستان بیستون بیمارستان چمران بیمارستان حضرت ابوالفضل بیمارستان حضرت رسول بیمارستان حضرت معصومه تامین اجتماعی بیمارستان حیوانات خانگی دکتر خسروآبادی بیمارستان دکتر محمد کرمانشاهی -فوق تخصصی کودکان بیمارستان دکتر مرادیان بیمارستان دکتر معاون بیمارستان سجاد بیمارستان سینا بیمارستان شهدا بیمارستان شهدا بیمارستان شهداهرسین بیمارستان فارابی بیمارستان فوق تخصصی بیستون بیمارستان قدس پاوه_(جدید) بیمارستان قدس پاوه_(قدیم) بیمارستان قصر شیرین بیمارستان قلب امام علی بیمارستان معتضدی مرکز جراحی نور"
    },
    {
      "id": "hospitals-province-کهگیلویه-و-بویراحمد",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان کهگیلویه و بویراحمد در نقشه خانواده سبز آبادیس (مجموعاً 14 مرکز شامل 12 بیمارستان و 2 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Dena)، بیمارستان امام خمینی (Kohgeluyeh)، بیمارستان امام سجاد (Yasooj)، بیمارستان بعثت (Gachsaran)، بیمارستان بی بی حکیمه خاتون (Gachsaran)، بیمارستان رجایی (Gachsaran)، بیمارستان شهدای گمنام (Yasooj)، بیمارستان شهید بهشتی (Yasooj)، بیمارستان شهید بهشتی (Yasooj)، بیمارستان شهید رجایی (Yasooj)، بیمارستان شهید سلیمانی شهرستان بهمئی (Bahmai)، بیمارستان نرگسی (Gachsaran)\n• مراکز جراحی: مرکز جراحی محدود سپاه فتح (Yasooj)، مرکز جراحی محدود سپاه فتح (Yasooj)"
      },
      "keywords": "بیمارستان های استان کهگیلویه و بویراحمد مراکز درمانی کهگیلویه و بویراحمد مشتریان آبادیس در کهگیلویه و بویراحمد خانواده سبز کهگیلویه و بویراحمد بیمارستان بیمارستان امام خمینی بیمارستان امام سجاد بیمارستان بعثت بیمارستان بی بی حکیمه خاتون بیمارستان رجایی بیمارستان شهدای گمنام بیمارستان شهید بهشتی بیمارستان شهید بهشتی بیمارستان شهید رجایی بیمارستان شهید سلیمانی شهرستان بهمئی بیمارستان نرگسی مرکز جراحی محدود سپاه فتح مرکز جراحی محدود سپاه فتح"
    },
    {
      "id": "hospitals-province-گلستان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان گلستان در نقشه خانواده سبز آبادیس (مجموعاً 31 مرکز شامل 31 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Minudasht)، بیمارستان ۵ آذر (Gorgan)، بیمارستان آل جلیل (Aqqala)، بیمارستان آل جلیل (Aqqala)، بیمارستان امام خمینی (Bandar-e-Torkaman)، بیمارستان امام رضا (Ramian)، بیمارستان امیرالمؤمنین (کردکوی)، بیمارستان بسکی (Gonbad-e-Kavus)، بیمارستان بقیه الله الاعظم (علی آباد کتول)، بیمارستان پیامبر اعظم (gonbad-e qabus)، بیمارستان تخصصی اطفال طالقانی (Gonbad-e-Kavus)، بیمارستان تخصصی بندرگز (Bandar-e-Gaz)، بیمارستان حضرت رسول (ص) (Kolaleh)، بیمارستان حضرت معصومه (Azadshahr)، بیمارستان حکیم جرجانی (Gorgan)، بیمارستان خاتم الانبیا (تامین اجتماعی) (گنبد کاووس)، بیمارستان دزیانی (Gorgan)، بیمارستان شهدا (Gonbad-e-Kavus)، بیمارستان شهدا (Gonbad-e-Kavus)، بیمارستان شهدا بندرگز (Bandar-e-Gaz)، بیمارستان صیاد شیرازی (Gorgan)، بیمارستان صیاد شیرازی (Gorgan)، بیمارستان طالقانی (Gonbad-e-Kavus)، بیمارستان طالقانی (اطفال) (Gorgan)، بیمارستان علوی (Maravehtapeh)، بیمارستان فاطمه زهرا (Minudasht)، بیمارستان فلسفی (Gorgan)، بیمارستان قایم (Aliabad)، بیمارستان مسعود (Gorgan)، بیمارستان مطهری (Gonbad-e-Kavus)، بیمارستان منطقه ای ارتش (Gorgan)"
      },
      "keywords": "بیمارستان های استان گلستان مراکز درمانی گلستان مشتریان آبادیس در گلستان خانواده سبز گلستان بیمارستان بیمارستان ۵ آذر بیمارستان آل جلیل بیمارستان آل جلیل بیمارستان امام خمینی بیمارستان امام رضا بیمارستان امیرالمؤمنین بیمارستان بسکی بیمارستان بقیه الله الاعظم بیمارستان پیامبر اعظم بیمارستان تخصصی اطفال طالقانی بیمارستان تخصصی بندرگز بیمارستان حضرت رسول (ص) بیمارستان حضرت معصومه بیمارستان حکیم جرجانی بیمارستان خاتم الانبیا (تامین اجتماعی) بیمارستان دزیانی بیمارستان شهدا بیمارستان شهدا بیمارستان شهدا بندرگز بیمارستان صیاد شیرازی بیمارستان صیاد شیرازی بیمارستان طالقانی بیمارستان طالقانی (اطفال) بیمارستان علوی بیمارستان فاطمه زهرا بیمارستان فلسفی بیمارستان قایم بیمارستان مسعود بیمارستان مطهری بیمارستان منطقه ای ارتش"
    },
    {
      "id": "hospitals-province-گیلان",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان گیلان در نقشه خانواده سبز آبادیس (مجموعاً 43 مرکز شامل 42 بیمارستان و 1 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان ۲۲ آبان (Lahijan)، بیمارستان ۳۱ خرداد (Rudbar)، بیمارستان آریا (Rasht)، بیمارستان الزهرا (Rasht)، بیمارستان امام حسن مجتبی (Fuman)، بیمارستان امام خمینی (Some'e-Sara)، بیمارستان امام رضا شفت (Shaft)، بیمارستان امیرالمؤمنین (Rasht)، بیمارستان امیرالمؤمنین (Rasht)، بیمارستان امینی (Langrud)، بیمارستان بین المللی قائم (Rasht)، بیمارستان پورسینا (Rasht)، بیمارستان تأمین اجتماعی کومله (Langrud)، بیمارستان تخصصی و فوق تخصصی پارس (Rasht)، بیمارستان توتونکاران (Rasht)، بیمارستان حسین پور لنگرود (Langrud)، بیمارستان دکتر بهشتی (Astara)، بیمارستان دکتر پیروز (Lahijan)، بیمارستان دکتر طاهری (Talesh)، بیمارستان رازی (Rasht)، بیمارستان رسالت (Masal)، بیمارستان رسول اکرم (Rasht)، بیمارستان سیدالشهدا لاهیجان (Lahijan)، بیمارستان شفا (Lahijan)، بیمارستان شهدا (Rezvanshahr)، بیمارستان شهدای رضوانشهر (Rezvanshahr)، بیمارستان شهید املاکی کومله (بیمارستان تامین اجتماعی) (Langrud)، بیمارستان شهید انصاری (Rudsar)، بیمارستان شهید انصاری (Rudsar)، بیمارستان شهید بهشتی انزلی (بندرانزلی)، بیمارستان شهید نورانی (Talesh)، بیمارستان شهید نورانی (Talesh)، بیمارستان غدیر (سیاهکل)، بیمارستان فامیلی (Rasht)، بیمارستان کوثر (آستانه اشرفیه)، بیمارستان کودکان ۱۷ شهریور رشت (Rasht)، بیمارستان گلسار رشت (رشت)، بیمارستان میلاد (Lahijan)، بیمارستان میلاد لاهیجان (Lahijan)، بیمارستان نیکوکار املش (Amlash)، بیمارستان ولی عصر (Rasht)، بیمارستان ولیعصر(ع) (Rudbar)\n• مراکز جراحی: مرکز جراحی محدود امام رضا (چهارفریضه)"
      },
      "keywords": "بیمارستان های استان گیلان مراکز درمانی گیلان مشتریان آبادیس در گیلان خانواده سبز گیلان بیمارستان ۲۲ آبان بیمارستان ۳۱ خرداد بیمارستان آریا بیمارستان الزهرا بیمارستان امام حسن مجتبی بیمارستان امام خمینی بیمارستان امام رضا شفت بیمارستان امیرالمؤمنین بیمارستان امیرالمؤمنین بیمارستان امینی بیمارستان بین المللی قائم بیمارستان پورسینا بیمارستان تأمین اجتماعی کومله بیمارستان تخصصی و فوق تخصصی پارس بیمارستان توتونکاران بیمارستان حسین پور لنگرود بیمارستان دکتر بهشتی بیمارستان دکتر پیروز بیمارستان دکتر طاهری بیمارستان رازی بیمارستان رسالت بیمارستان رسول اکرم بیمارستان سیدالشهدا لاهیجان بیمارستان شفا بیمارستان شهدا بیمارستان شهدای رضوانشهر بیمارستان شهید املاکی کومله (بیمارستان تامین اجتماعی) بیمارستان شهید انصاری بیمارستان شهید انصاری بیمارستان شهید بهشتی انزلی بیمارستان شهید نورانی بیمارستان شهید نورانی بیمارستان غدیر بیمارستان فامیلی بیمارستان کوثر بیمارستان کودکان ۱۷ شهریور رشت بیمارستان گلسار رشت بیمارستان میلاد بیمارستان میلاد لاهیجان بیمارستان نیکوکار املش بیمارستان ولی عصر بیمارستان ولیعصر(ع) مرکز جراحی محدود امام رضا"
    },
    {
      "id": "hospitals-province-یزد",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز جراحی استان یزد در نقشه خانواده سبز آبادیس (مجموعاً 29 مرکز شامل 29 بیمارستان و 0 مرکز جراحی — صفحه /customers/):\n• بیمارستان‌ها: بیمارستان (Abarkuh)، بیمارستان آیت الله خاتمی (Khatam)، بیمارستان افشار (Yazd)، بیمارستان امام جعفرصادق(ع) (میبد)، بیمارستان بهمن (Yazd)، بیمارستان حضرت ولیعصر بافق (Bafq)، بیمارستان حکیم بهابادی (Bahabad)، بیمارستان خاتم الانبیاء ابرکوه (ابرکوه)، بیمارستان خصوصی شاه ولی (Yazd)، بیمارستان روانپزشکی موسی بن جعفر (Taft)، بیمارستان سوختگی (Yazd)، بیمارستان سید الشهدا یزد (yazd)، بیمارستان سیدالشهدا (Yazd)، بیمارستان شهدای کارگر تامین اجتماعی (Yazd)، بیمارستان شهید بهشتی (Taft)، بیمارستان شهید رهنمون (فرخی) (Yazd)، بیمارستان شهید صدوقی (Yazd)، بیمارستان صنعت (Yazd)، بیمارستان صنعت (Yazd)، بیمارستان ضیایی (Ardekan)، بيمارستان فاطمه الزهرا (Yazd)، بیمارستان فاطمه زهرا (Mehriz)، بیمارستان فرزان اردکان (Ardekan)، بیمارستان قلب افشار (Yazd)، بیمارستان گودرز (yazd)، بیمارستان مادر (Yazd)، بیمارستان مجیبیان (Yazd)، بیمارستان مجیبیان (Yazd)، بیمارستان مرتاض (Yazd)"
      },
      "keywords": "بیمارستان های استان یزد مراکز درمانی یزد مشتریان آبادیس در یزد خانواده سبز یزد بیمارستان بیمارستان آیت الله خاتمی بیمارستان افشار بیمارستان امام جعفرصادق(ع) بیمارستان بهمن بیمارستان حضرت ولیعصر بافق بیمارستان حکیم بهابادی بیمارستان خاتم الانبیاء ابرکوه بیمارستان خصوصی شاه ولی بیمارستان روانپزشکی موسی بن جعفر بیمارستان سوختگی بیمارستان سید الشهدا یزد بیمارستان سیدالشهدا بیمارستان شهدای کارگر تامین اجتماعی بیمارستان شهید بهشتی بیمارستان شهید رهنمون (فرخی) بیمارستان شهید صدوقی بیمارستان صنعت بیمارستان صنعت بیمارستان ضیایی بيمارستان فاطمه الزهرا بیمارستان فاطمه زهرا بیمارستان فرزان اردکان بیمارستان قلب افشار بیمارستان گودرز بیمارستان مادر بیمارستان مجیبیان بیمارستان مجیبیان بیمارستان مرتاض"
    },
    {
      "id": "featured-customers-list",
      "section": "company",
      "url": {
        "fa": "/customers/"
      },
      "text": {
        "fa": "لیست بیمارستان‌ها و مراکز درمانی منتخب صفحه «مشتریان ما» در وب‌سایت رسمی آبادیس (155 مرکز درمانی منتخب — /customers/):\nبیمارستان باهنر کرمان، دی کلینیک ولنجک، مرکز جراحی میرداماد، بیمارستان مهرگان قزوین، بیمارستان الزهرا اصفهان، بیمارستان مادر مشهد، بیمارستان میلاد ارومیه، مرکز جراحی پارسیان کاشان، بیمارستان سوم شعبان، بیمارستان خیریه صدیقه الزهرا، بیمارستان نیکان سپید، کلینیک زخم التیام، بیمارستان چشم پزشکی بینا، پژوهشگاه رویان، مرکز ناباروری مام، بیمارستان فیض اصفهان، بیمارستان حضرت فاطمه کرمان، بیمارستان جم، بیمارستان بهارلو، بیمارستان فرشچیان همدان، کلینیک مرکزی شهر، درمانگاه شبانه روزی درنیان، مرکز جراحی دکتر خیرخواه، بیمارستان یاس، بیمارستان سورنا، بیمارستان شهید شوریده، بیمارستان مهرآیین لواسان، بیمارستان محب مهر، بیمارستان مرکز طبی کودکان، بیمارستان نجمیه، بیمارستان توس، بیمارستان کودکان بهرامی، بیمارستان بقیه الله اعظم، بیمارستان چشم پزشکی دکتر جوادی، بیمارستان پیامبران تهران، مرکز جراحی فاطمه زهرا (س) شهرری، بیمارستان بیستون کرمانشاه، موسسه خیریه محک، مرکز جراحی محدود نیاوران، مرکز درمانی و جراحی درمان بهار، بیمارستان شهید دکتر رهنمون، بیمارستان ولیعصر تبریز، بیمارستان میلاد اصفهان، مرکز پزشکی آموزشی و درمانی مهدیه، بیمارستان دکتر مسیح دانشوری، بیمارستان مادران، بیمارستان کودکان مفید، بیمارستان فوق تخصصی غرضی اصفهان، مرکز درمانی شهید چمران اصفهان، بیمارستان بازرگانان، بیمارستان ایرانشهر، بیمارستان امید ارومیه، مرکز آموزش درمانی افضلی پور کرمان، بیمارستان آسیا، بیمارستان آراد، بیمارستان آپادانا، بیمارستان سعدی، بیمارستان میلاد، بیمارستان موقوفه گودرز، بیمارستان مادر و کودک غدیر، بیمارستان عارفیان، بیمارستان شهید محلاتی تبریز، بیمارستان شهریار، بیمارستان سیدالشهدا یزد، مرکز آموزشی درمانی حضرت زینب، بیمارستان دکتر مجیبیان یزد، بیمارستان شهید چمران شیراز، بیمارستان بهبود، بیمارستان بعثت، بیمارستان دکتر امامی، مجتمع درمانی آزادی، مرکزپزشکی پانزده خرداد، بیمارستان آتیه، بیمارستان تهران، بیمارستان شمال، بیمارستان پاسارگاد، بیمارستان شفا ساری، بیمارستان نیکان غرب، بیمارستان آریا، بیمارستان فوق تخصصی مهر اهواز، ایرانیان، بیمارستان سید الشهدا، بیمارستان امام خمینی کنگان، بیمارستان سوانح و سوختگی گناوه، بیمارستان امام حسین، مرکز پزشکی سهند، بیمارستان سلامت فردا، بیمارستان بانک ملی، بیمارستان مهرگان، بیمارستان شهید هاشمی نژاد، بیمارستان نور شهریار، بیمارستان غیاثی، پبیمارستان شهید صدوقی یزد، بیمارستان دکتر میر، مرکز آموزش درمانی نمازی، کلینیک رازی، درمانگاه پوست و مو پری سیما، بیمارستان امید، بیمارستان شهید صدوقی اصفهان، کلینیک شیان، مرکز پزشکی حج و زیارت، بیمارستان اقبال، مرکز آموزشی درمانی امام خمینی، بیمارستان شهید صادق گنجی براز جان، بیمارستان تخصصی پارسا، بیمارستان پاستورنو، بیمارستان تهران پارس، بیمارستان فوق تخصصی لاله، بیمارستان فوق تخصصی صارم، مرکز جراحی محدود شقایق، بیمارستان علوی، بیمارستان شهید مطهری، بیمارستان فوق تخصصی شفا، بیمارستان تریتا، بیمارستان تخصصی و فوق تخصصی دنا، بیمارستان بین المللی میلاد فردا، بیمارستان مدنی کرج، بیمارستان فوق تخصصی مدائن، بیمارستان قلب الزهرا، بیمارستان شهید دکتر فقیهی، بیمارستان فوق تخصصی آبان، بیمارستان ابن سینا، بیمارستان البرز، بیمارستان الغدیر، کلینیک جراحی آلفا، بیمارستان بهمن، بیمارستان پارسیان، مرکز پزشکی شهدا تجریش، بیمارستان فوق تخصصی تخت جمشید، بیمارستان امیرالمومنین، بیمارستان دادگستری، بیمارستان دی، بیمارستان قلب و عروق شهید رجایی، بیمارستان شهید رجایی کرج، عرفان سلامت، بیمارستان فوق تخصصی خاتم الانبیا، بیمارستان کمالی کرج، بیمارستان کیان، هتل بیمارستان گاندی، بیمارستان شهرام، بیمارستان تخصصی شهید دکتر لواسانی، بیمارستان عرفان نیایش، بیمارستان عرفان، بیمارستان فرمانیه، بیمارستان مهراد، بیمارستان تخصصی مهر، بیمارستان مفرح، کسرا، بیمارستان امام خمینی، بیمارستان نیکان، بیمارستان تندیس، بیمارستان فوق تخصصی نور افشار، بیمارستان شهید مصطفی خمینی، بیمارستان محب کوثر، بیمارستان جماران"
      },
      "keywords": "مشتریان ما لیست مشتریان بیمارستان های طرف قرارداد آبادیس بیمارستان باهنر کرمان دی کلینیک ولنجک مرکز جراحی میرداماد بیمارستان مهرگان قزوین بیمارستان الزهرا اصفهان بیمارستان مادر مشهد بیمارستان میلاد ارومیه مرکز جراحی پارسیان کاشان بیمارستان سوم شعبان بیمارستان خیریه صدیقه الزهرا بیمارستان نیکان سپید کلینیک زخم التیام بیمارستان چشم پزشکی بینا پژوهشگاه رویان مرکز ناباروری مام بیمارستان فیض اصفهان بیمارستان حضرت فاطمه کرمان بیمارستان جم بیمارستان بهارلو بیمارستان فرشچیان همدان کلینیک مرکزی شهر درمانگاه شبانه روزی درنیان مرکز جراحی دکتر خیرخواه بیمارستان یاس بیمارستان سورنا بیمارستان شهید شوریده بیمارستان مهرآیین لواسان بیمارستان محب مهر بیمارستان مرکز طبی کودکان بیمارستان نجمیه بیمارستان توس بیمارستان کودکان بهرامی بیمارستان بقیه الله اعظم بیمارستان چشم پزشکی دکتر جوادی بیمارستان پیامبران تهران مرکز جراحی فاطمه زهرا (س) شهرری بیمارستان بیستون کرمانشاه موسسه خیریه محک مرکز جراحی محدود نیاوران مرکز درمانی و جراحی درمان بهار بیمارستان شهید دکتر رهنمون بیمارستان ولیعصر تبریز بیمارستان میلاد اصفهان مرکز پزشکی آموزشی و درمانی مهدیه بیمارستان دکتر مسیح دانشوری بیمارستان مادران بیمارستان کودکان مفید بیمارستان فوق تخصصی غرضی اصفهان مرکز درمانی شهید چمران اصفهان بیمارستان بازرگانان بیمارستان ایرانشهر بیمارستان امید ارومیه مرکز آموزش درمانی افضلی پور کرمان بیمارستان آسیا بیمارستان آراد بیمارستان آپادانا بیمارستان سعدی بیمارستان میلاد بیمارستان موقوفه گودرز بیمارستان مادر و کودک غدیر بیمارستان عارفیان بیمارستان شهید محلاتی تبریز بیمارستان شهریار بیمارستان سیدالشهدا یزد مرکز آموزشی درمانی حضرت زینب بیمارستان دکتر مجیبیان یزد بیمارستان شهید چمران شیراز بیمارستان بهبود بیمارستان بعثت بیمارستان دکتر امامی مجتمع درمانی آزادی مرکزپزشکی پانزده خرداد بیمارستان آتیه بیمارستان تهران بیمارستان شمال بیمارستان پاسارگاد بیمارستان شفا ساری بیمارستان نیکان غرب بیمارستان آریا بیمارستان فوق تخصصی مهر اهواز ایرانیان بیمارستان سید الشهدا بیمارستان امام خمینی کنگان بیمارستان سوانح و سوختگی گناوه بیمارستان امام حسین مرکز پزشکی سهند بیمارستان سلامت فردا بیمارستان بانک ملی بیمارستان مهرگان بیمارستان شهید هاشمی نژاد بیمارستان نور شهریار بیمارستان غیاثی پبیمارستان شهید صدوقی یزد بیمارستان دکتر میر مرکز آموزش درمانی نمازی کلینیک رازی درمانگاه پوست و مو پری سیما بیمارستان امید بیمارستان شهید صدوقی اصفهان کلینیک شیان مرکز پزشکی حج و زیارت بیمارستان اقبال مرکز آموزشی درمانی امام خمینی بیمارستان شهید صادق گنجی براز جان بیمارستان تخصصی پارسا بیمارستان پاستورنو بیمارستان تهران پارس بیمارستان فوق تخصصی لاله بیمارستان فوق تخصصی صارم مرکز جراحی محدود شقایق بیمارستان علوی بیمارستان شهید مطهری بیمارستان فوق تخصصی شفا بیمارستان تریتا بیمارستان تخصصی و فوق تخصصی دنا بیمارستان بین المللی میلاد فردا بیمارستان مدنی کرج بیمارستان فوق تخصصی مدائن بیمارستان قلب الزهرا بیمارستان شهید دکتر فقیهی بیمارستان فوق تخصصی آبان بیمارستان ابن سینا بیمارستان البرز بیمارستان الغدیر کلینیک جراحی آلفا بیمارستان بهمن بیمارستان پارسیان مرکز پزشکی شهدا تجریش بیمارستان فوق تخصصی تخت جمشید بیمارستان امیرالمومنین بیمارستان دادگستری بیمارستان دی بیمارستان قلب و عروق شهید رجایی بیمارستان شهید رجایی کرج عرفان سلامت بیمارستان فوق تخصصی خاتم الانبیا بیمارستان کمالی کرج بیمارستان کیان هتل بیمارستان گاندی بیمارستان شهرام بیمارستان تخصصی شهید دکتر لواسانی بیمارستان عرفان نیایش بیمارستان عرفان بیمارستان فرمانیه بیمارستان مهراد بیمارستان تخصصی مهر بیمارستان مفرح کسرا بیمارستان امام خمینی بیمارستان نیکان بیمارستان تندیس بیمارستان فوق تخصصی نور افشار بیمارستان شهید مصطفی خمینی بیمارستان محب کوثر بیمارستان جماران"
    },
    {
      "id": "zagros-wall-of-honor-1",
      "section": "csr",
      "url": {
        "fa": "/zagros-names/4-mix/",
        "en": "/csr/",
        "ar": "/csr/"
      },
      "text": {
        "fa": "اسامی بیمارستان‌ها و مراکز درمانی ثبت‌شده در «دیوار افتخار پویش نجات زاگرس» آبادیس (بخش 1 از مراکز اهدای نهال بلوط — صفحه /zagros-names/4-mix/ و /csr/):\nآیت الله کاشانی، نیکان غرب، بیمارستان سپیر تهران، دادگستری تهران، امیدتهران، بانک ملی تهران، مرکز درمانی آموزشی و پژوهشی سینا (تهران)، شرکت نفت تهران، باهر تهران، مرکز پزشکی شوریده، عیوض زاده تهران( سورنا)، الوند تهران، نجمیه تهران، امیر اعلم تهران، سجاد تهران (سلامت پخش)، شهید دکتر معیری تهران، شفایحیائیان تهران، شهیداکبرآبادی تهران، سوم شعبان تهران، خیریه ولیعصر تهران، سیدالشهدا(ع) تهران، شهیدآیت اله اشرفی اصفهانی تهران، بازرگانان (شهید اندرزگو) تهران، مهدیه تهران، مریم، رازی(پوست)تهران، طرفه تهران، هشترودیان تهران، مدائن تهران، لقمان حکیم تهران، فارابی تهران، بیمارستان شهید سردار سلیمانی شهر قدس، کودکان شهید حسین فهمیده تهران، پارسا تهران، بهارلو تهران، آزادی تهران، شهریارتهران، بابک تهران، اقبال تهران، لولاگرتهران، البرز تهران، ضیائیان تهران، غیاثی تهران، شهدای یافت آباد تهران، شهیدفیاض بخش تهران، شهید مهدی شریعت رضوی تهران، صارم تهران، دکتر شریعتی تهران، مرکز قلب تهران، ۵۰۱ ارتش تهران، مهر تهران، پارس تهران، ساسان تهران، آریا تهران، شهیدمصطفی خمینی تهران، امام خمینی (ره) تهران، انستیتوکانسر، ولیعصر (عج) تهران، مرکز طبی کودکان تهران، حضرت فاطمه (س) تهران، دی تهران، بقیه ا… الاعظم (عج) تهران، حضرت رسول اکرم (ص) تهران، میلاد تهران، لاله تهران، آتیه تهران، پیامبران تهران، ابن سینا تهران، آسیا تهران، پاستورنو تهران، کسری تهران، مهرگان تهران، امام سجاد(ع) تهران، کودکان مفید تهران، آراد تهران، پاسارگاد تهران، ایرانشهر تهران(طبیبان مهر)، ۵۰۲ ارتش تهران، مادران تهران، حضرت زینب (س) تهران، تهران کلینیک تهران، مهراد تهران، تهران تهران، جم تهران، آپادانا تهران، کودکان تهران، صدر(به افرین ) تهران، فیروزگر تهران، توس تهران، بیمارستان یاس، ابان تهران، پانزده خرداد تهران، امام حسین (ع) تهران، ۵۰4 تهران، بهرامی تهران، تهرانپارس تهران، آرش تهران، رسالت تهران، قمربنی هاشم تهران، شهید لبافی نژاد تهران، گلستان تهران، الغدیر تهران، شهید دکتر چمران تهران، خانواده تهران، امیرالمومنین جوادیه تهران، شهدا تجریش تهران، فجر تهران، شهید دکتر لواسانی تهران، مردم تهران، مفرح تهران، فیروزآبادی ری تهران، شهدای هفتم تیر تهران، شهید باهنر تهران، کیان تهران، جواهری تهران، حضرت علی اصغر (ع) تهران، شهیدهاشمی نژادتهران، هدایت تهران، ایرانمهر تهران(مهر آفرین)، مرکزآموزشی پژوهشی ودرمانی دکترمسیح دانشوری، اختر تهران، آیت الله طالقانی تهران، بیمارستان قلب جماران، ولیعصر(عج) ناجا تهران، شهید مطهری تهران، خاتم الانبیا ء (ص) تهران، پارسیان تهران، شهید مدرس تهران، عرفان تهران، ارشادتهران، امام رضااسلامشهر، تامین اجتماعی شهریار، پانزده خرداد مهدیشهر سمنان، شهید دکتر محمد مفتح ورامین، زعیم پاکدشت، شفای پردیس، فاطمه الزهرا (س) رباط کریم، امام سجاد(ع) شهریار، سوم شعبان دماوند، امام خمینی فیروزکوه، نورافشار، بوعلی تهران، بینا تهران، باب الحوائج، امام زمان (ع) اسلامشهر، قلب شهید رجائی، بیمارستان خیریه (محک)۱۰۰ تختی ویژه کودکان سرطانی، بعثت تهران، حضرت فاطمه الزهرا (س) دماوند، محب مهر، یاس سپید تهران، رفیده، ۵۰۵ ارتش تهران، صدیقه زهرا(س)، رامتین تهران، ۵۰۳ ارتش تهران، فرمانیه تهران، بهمن تهران، نیکان تهران، گاندی، محب کوثر، تریتا، شهدای پاکدشت، بیمارستان امام سجاد ناجا، بیمارستان بین المللی آرمان تهران، بیمارستان نور شهریار، شهید عارفیان ارومیه، مرکز آموزشی – درمانی رازی ارومیه (روانپزشکی سابق)، دکتر صولتی ارومیه، شفا ارومیه، شهید مطهری ارومیه، ۵۲۳ارتش ارومیه، مرکز آموزشی درمانی امام خمینی(ره) ارومیه، آذربایجان ارومیه، آیت اله طالقانی ارومیه، کلینیک وِیژه قدس، سیدالشهدا(ع) ارومیه، امام رضا(ع) ارومیه، امام خمینی(ره) نقده، نبی اکرم(ص) اشنویه، شهید مدنی خوی، ۲۵۰تختخوابی خوی، قمر بنی هاشم خوی، امام خمینی(ره) پیرانشهر، امام خمینی(ره) چایپاره، قدس ماکو، فجر ماکو، شهید بهشتی چالدران، شهدا شوط، امام خمینی(ره) پلدشت، خاتم الانبیاء(ص) سلماس، امام خمینی(ره) مهاباد، شهید قلیپور بوکان، امام خمینی (ره) سردشت، حضرت فاطمه(س) میاندوآب، عباسی میاندوآب، شهیدراثی شاهین دژ، شهداء تکاب، حضرت فاطمه زهرا (س) نقده، بیمارستان امید ارومیه، بیمارستان بین الملی ارومیه، بیمارستان شهید عارفیان ارومیه، کودکان تبریز، زکریای تبریز، نورنجات تبریز، عالی نسب تبریز، شمس تبریز، الزهرا(س) تبریز، علوی تبریز، چشم نیکوکاری تبریز، شهریار تبریز، روانپزشکی فجر تبریز، امام سجاد(ع)دانشگاه آزاد تبریز، ولی عصر تبریز، سینا تبریز، ۵۲۲ ارتش تبریز، قلب و عروق شهید مدنی تبریز، امام رضا ( ع ) تبریز، ۲۹بهمن تبریز، شهداء تبریز، رازی تبریز، شفا تبریز، شهید محلاتی تبریز، امیرالمومنین (ع) تبریز، باباباغی تبریز، طالقانی تبریز، امام خمینی (ره) میانه، خاتم الانبیا میانه، امام خمینی ( ره ) اسکو، شهید مدنی آذرشهر"
      },
      "keywords": "دیوار افتخار زاگرس اسامی بیمارستان های پویش نجات زاگرس درخت بلوط آیت الله کاشانی نیکان غرب بیمارستان سپیر تهران دادگستری تهران امیدتهران بانک ملی تهران مرکز درمانی آموزشی و پژوهشی سینا (تهران) شرکت نفت تهران باهر تهران مرکز پزشکی شوریده عیوض زاده تهران( سورنا) الوند تهران نجمیه تهران امیر اعلم تهران سجاد تهران (سلامت پخش) شهید دکتر معیری تهران شفایحیائیان تهران شهیداکبرآبادی تهران سوم شعبان تهران خیریه ولیعصر تهران سیدالشهدا(ع) تهران شهیدآیت اله اشرفی اصفهانی تهران بازرگانان (شهید اندرزگو) تهران مهدیه تهران مریم رازی(پوست)تهران طرفه تهران هشترودیان تهران مدائن تهران لقمان حکیم تهران فارابی تهران بیمارستان شهید سردار سلیمانی شهر قدس کودکان شهید حسین فهمیده تهران پارسا تهران بهارلو تهران آزادی تهران شهریارتهران بابک تهران اقبال تهران لولاگرتهران البرز تهران ضیائیان تهران غیاثی تهران شهدای یافت آباد تهران شهیدفیاض بخش تهران شهید مهدی شریعت رضوی تهران صارم تهران دکتر شریعتی تهران مرکز قلب تهران ۵۰۱ ارتش تهران مهر تهران پارس تهران ساسان تهران آریا تهران شهیدمصطفی خمینی تهران امام خمینی (ره) تهران انستیتوکانسر ولیعصر (عج) تهران مرکز طبی کودکان تهران حضرت فاطمه (س) تهران دی تهران بقیه ا… الاعظم (عج) تهران حضرت رسول اکرم (ص) تهران میلاد تهران لاله تهران آتیه تهران پیامبران تهران ابن سینا تهران آسیا تهران پاستورنو تهران کسری تهران مهرگان تهران امام سجاد(ع) تهران کودکان مفید تهران آراد تهران پاسارگاد تهران ایرانشهر تهران(طبیبان مهر) ۵۰۲ ارتش تهران مادران تهران حضرت زینب (س) تهران تهران کلینیک تهران مهراد تهران تهران تهران جم تهران آپادانا تهران کودکان تهران صدر(به افرین ) تهران فیروزگر تهران توس تهران بیمارستان یاس ابان تهران پانزده خرداد تهران امام حسین (ع) تهران ۵۰4 تهران بهرامی تهران تهرانپارس تهران آرش تهران رسالت تهران قمربنی هاشم تهران شهید لبافی نژاد تهران گلستان تهران الغدیر تهران شهید دکتر چمران تهران خانواده تهران امیرالمومنین جوادیه تهران شهدا تجریش تهران فجر تهران شهید دکتر لواسانی تهران مردم تهران مفرح تهران فیروزآبادی ری تهران شهدای هفتم تیر تهران شهید باهنر تهران کیان تهران جواهری تهران حضرت علی اصغر (ع) تهران شهیدهاشمی نژادتهران هدایت تهران ایرانمهر تهران(مهر آفرین) مرکزآموزشی پژوهشی ودرمانی دکترمسیح دانشوری اختر تهران آیت الله طالقانی تهران بیمارستان قلب جماران ولیعصر(عج) ناجا تهران شهید مطهری تهران خاتم الانبیا ء (ص) تهران پارسیان تهران شهید مدرس تهران عرفان تهران ارشادتهران امام رضااسلامشهر تامین اجتماعی شهریار پانزده خرداد مهدیشهر سمنان شهید دکتر محمد مفتح ورامین زعیم پاکدشت شفای پردیس فاطمه الزهرا (س) رباط کریم امام سجاد(ع) شهریار سوم شعبان دماوند امام خمینی فیروزکوه نورافشار بوعلی تهران بینا تهران باب الحوائج امام زمان (ع) اسلامشهر قلب شهید رجائی بیمارستان خیریه (محک)۱۰۰ تختی ویژه کودکان سرطانی بعثت تهران حضرت فاطمه الزهرا (س) دماوند محب مهر یاس سپید تهران رفیده ۵۰۵ ارتش تهران صدیقه زهرا(س) رامتین تهران ۵۰۳ ارتش تهران فرمانیه تهران بهمن تهران نیکان تهران گاندی محب کوثر تریتا شهدای پاکدشت بیمارستان امام سجاد ناجا بیمارستان بین المللی آرمان تهران بیمارستان نور شهریار شهید عارفیان ارومیه مرکز آموزشی – درمانی رازی ارومیه (روانپزشکی سابق) دکتر صولتی ارومیه شفا ارومیه شهید مطهری ارومیه ۵۲۳ارتش ارومیه مرکز آموزشی درمانی امام خمینی(ره) ارومیه آذربایجان ارومیه آیت اله طالقانی ارومیه کلینیک وِیژه قدس سیدالشهدا(ع) ارومیه امام رضا(ع) ارومیه امام خمینی(ره) نقده نبی اکرم(ص) اشنویه شهید مدنی خوی ۲۵۰تختخوابی خوی قمر بنی هاشم خوی امام خمینی(ره) پیرانشهر امام خمینی(ره) چایپاره قدس ماکو فجر ماکو شهید بهشتی چالدران شهدا شوط امام خمینی(ره) پلدشت خاتم الانبیاء(ص) سلماس امام خمینی(ره) مهاباد شهید قلیپور بوکان امام خمینی (ره) سردشت حضرت فاطمه(س) میاندوآب عباسی میاندوآب شهیدراثی شاهین دژ شهداء تکاب حضرت فاطمه زهرا (س) نقده بیمارستان امید ارومیه بیمارستان بین الملی ارومیه بیمارستان شهید عارفیان ارومیه کودکان تبریز زکریای تبریز نورنجات تبریز عالی نسب تبریز شمس تبریز الزهرا(س) تبریز علوی تبریز چشم نیکوکاری تبریز شهریار تبریز روانپزشکی فجر تبریز امام سجاد(ع)دانشگاه آزاد تبریز ولی عصر تبریز سینا تبریز ۵۲۲ ارتش تبریز قلب و عروق شهید مدنی تبریز امام رضا ( ع ) تبریز ۲۹بهمن تبریز شهداء تبریز رازی تبریز شفا تبریز شهید محلاتی تبریز امیرالمومنین (ع) تبریز باباباغی تبریز طالقانی تبریز امام خمینی (ره) میانه خاتم الانبیا میانه امام خمینی ( ره ) اسکو شهید مدنی آذرشهر"
    },
    {
      "id": "zagros-wall-of-honor-2",
      "section": "csr",
      "url": {
        "fa": "/zagros-names/4-mix/",
        "en": "/csr/",
        "ar": "/csr/"
      },
      "text": {
        "fa": "اسامی بیمارستان‌ها و مراکز درمانی ثبت‌شده در «دیوار افتخار پویش نجات زاگرس» آبادیس (بخش 2 از مراکز اهدای نهال بلوط — صفحه /zagros-names/4-mix/ و /csr/):\nامام خمینی (ره) شبستر، فاطمیه (س) شبستر، خامنه شبستر، رازی مرند، دکتر ساجدی هادیشهر-جلفا، باقرالعلوم اهر، امام حسین (ع) هریس، امام خمینی (ره) کلیبر، امام خمینی (ره) سراب، استادشهریار بستان آباد، بو علی سینا مراغه، شهید دکتر بهشتی مراغه، بهبود تبریز، حضرت امیرالمومنین علی(ع) مراغه، امام خمینی (ره) عجبشیر، امام خمینی (ره) بناب، شهدای بناب، فارابی ملکان، امام حسین (ع) هشترود، علامه جعفری ورزقان، ۵۲۱ارتش مراغه، دکتر لک دندانپزشکی تبریز، امیرالمومنین چاراویماق، کوه کمری مرند، ۵۲۷ ارتش سراب، الغدیر تبریز، اسدابادی تبریز، آزمایشگاههای استان، ارتا اردبیل، بوعلی اردبیل، علوی اردبیل، سبلان اردبیل، امام خمینی ( ره ) نمین، امام خمینی(ره) خلخال، دکتر فاطمی اردبیل، ایثار اردبیل، امام خمینی (ره) اردبیل، ولایت گرمی، ولیعصر(عج) مشکین شهر، امام خمینی (ره) بیله سوار، ارس پارس آباد، امام خمینی ره پارس اباد، بیمارستان تخصصی و فوق تخصصی قائم (عج)، کلینیک کوثر، کلینیک اقماری فردوس اردبیل، کلینیک شهرستان کوثر، کلینیک توحید اردبیل، کلینیک مرکز درمان بستر شهرستان نیر، امام رضا اردبیل، کلینیک شهرستان سرعین، بیمارستان‌ 22آبان لاهیجان، بیمارستان‌ گلسار رشت، بیمارستان‌ الزهرا رشت، بیمارستان‌ امیرالمو منین رشت، بیمارستان‌ امینی لنگرود، بیمارستان‌ انصاری رودسر، بیمارستان‌ بهشتی آستارا، بیمارستان‌ بهشتی انزلی، بیمارستان‌ حشمت رشت، بیمارستان‌ رازی رشت، بیمارستان‌ سلامت، بیمارستان‌ شفا رشت، بیمارستان‌ طاهری تالش، بیمارستان‌ كوثر آستانه، بیمارستان‌ نورانی تالش، بیمارستان‌ هفده شهریور رشت، بیمارستان‌ ولیعصر رودبار، بیمارستان‌ ولیعصر عج رشت، بیمارستان‌  سوانح سوختگی و جراحی ترمیمی ولایت رشت، بیمارستان‌  سیدالشهدا، بیمارستان‌ پورسینا، بیمارستان‌ 31 خرداد منجیل، بیمارستان‌ امام حسن مجتبی، بیمارستان‌ توتونکاران، بیمارستان‌ فامیلی، بیمارستان رسالت ماسال، بیمارستان‌ حضرت رسول اکرم (ص) تامین اجتماعی رشت، بیمارستان 17 شهریور آمل، بیمارستان 17 شهریور بابلكنار، بیمارستان احمد نژاد كتالم، بیمارستان امام حسین، بیمارستان امام خمینی بهشهر، بیمارستان امام خمینی ساری، بیمارستان امام خمینی فریدونكنار، بیمارستان امام خمینی نور، بیمارستان امام رضا آمل، بیمارستان امام سجاد رامسر، بیمارستان امام علی آمل، بیمارستان امیدی بهشهر، بیمارستان بابل كلینیك، بیمارستان بوعلی سینا ساری، بیمارستان بوعلی نكا، بیمارستان حاج عزیزی جویبار، بیمارستان حضرت زینب بابلسر، بیمارستان رازی چالوس، بیمارستان رازی قائمشهر، بیمارستان زارع ساری، بیمارستان ش بهشتی نوشهر، بیمارستان ش-رجایی بابلسر، بیمارستان ش-رجایی تنكابن، بیمارستان شفا بابلسر، بیمارستان شهدا زیراب، بیمارستان شهدا محمود آباد، بیمارستان شهدای بهشهر، بیمارستان شهیدبهشتی بابل، بیمارستان طالقانی چالوس، بیمارستان فاطمه الزهرا بابل، بیمارستان فاطمه الزهرا ساری، بیمارستان كودكان امیركلا بابل، بیمارستان یحیی نژاد بابل، بیمارستان ولیعصر قائمشهر، بیمارستان مهرگان بابل، بیمارستان کودکان امیرکلا، بیمارستان شمال آمل، بیمارستان مهر بهشهر، بیمارستان شفا ساری، بیمارستان امام خمینی آمل، اميرالمومنين (ع) کردکوي، مسعود گرگان، شهداء بندر گز، امام خميني (ره) بندر ترکمن، آيت الله طالقاني گرگان، كلينيك ويژه دزياني، دکتر موسوي گرگان، پنجم آذر گرگان، فلسفي گرگان، حكيم جرجاني گرگان، حاج آقي آل جليل آق قلا، قائم (عج) علي آباد کتول، امام رضا (ع) خان به بين، شهداء گنبدكاوس، دكتر بسكي گنبد كاوس، برزويه گنبد کاوس، خاتم الانبياءگنبدکاوس، شهيد مطهري گنبد کاوس، فاطمه الزهرا(س) مينودشت، حضرت رسول اکرم «ص» کلاله، بقيه ا..اعظم (عج) علي آباد، 200تخت خوابي خصوصي پارسيان گرگان، پيامبر اعظم (ص) گنبد، درمانگاه تخصصي مركز بهداشتي درماني سيمين شهر، صياد شيرازي گرگان، آيت ا.. طالقاني گنبد كاووس، شهداء بندر گز(جديد)، فاطمه الزهرا(س) مينودشت (جديد)، حضرت معصومه(س) آزاد شهر، درمانگاه تخصصي پايگاه بهداشت ضميمه گميشان، كلينيك تخصصي شهداء12 دي، درمانگاه شبانه روزي عمومي قائم(عج)، مركز درمان بستر لقمان حكيم، قلب شفا گلستان، بیمارستان ۳۲۰تختخوابی آموزشی بجنورد، بیمارستان ۵۰تختخوابی نظامی، بنت الهدی بجنورد، امام علی(ع) بجنورد، امام رضا(ع) بجنورد، ثامن الائمه(ع)بجنورد، جوادالائمه جاجرم، امام خمینی شیروان، امام خمینی اسفراین، بیمارستان شهدای فاروج، بیمارستان پورسینا مانه و سملقان، بیمارستان ۲۰۰تختخوابی شیروان، بیمارستان ۳۲ تختخوابی راز، علوی مشهد، طالقانی تربت جام، دکتر علی شریعتی مشهد، جدید خواف، فاطمیه مشهد، کلینیک ویژه دانشگاه علوم پزشکی سبزوار، دکتر قرائی تربت حیدریه(غیر فعال)، امام خمینی درگز، مادرمشهد، امام حسن مجتبی(ع) کلات، گوهرشاد مشهد، سینا مشهد، موسی بن جعفر (ع) مشهد، آریا مشهد، امام رضا (ع) مشهد، فوق تخصصی کودکان دکتر شیخ مشهد، بیمارستان تخصصی زنان و زایمان ام البنین مشهد، بنت الهدی مشهد، ۲۲ بهمن نیشابور، امام زمان (عج) مشهد، امام هادی(ع) مشهد، جوادالائمه مشهد، آیت اله طالقانی، شهید هاشمی نژاد مشهد، امام حسین (ع) مشهد، بیمارستان خیریه امام سجاد (ع) مشهد، ۲۲بهمن مشهد، سوانح شهید کامیاب مشهد، قائم (عج) مشهد، ۵۵۰ مشهد، ثامن الائمه (ع) ناجا مشهد، ۱۷شهریور مشهد، امید مشهد، مهر حضرت عباس، جوادالائمه قلب وعروق مشهد، فارابی مشهد، بیمارستان و زایشگاه پاستورنو مشهد، مهرگان مشهد، مرکز آموزشی پ‍ژوهشی درمانی و روانپزشکی ابن سینا، حکیم نیشابور، ثامن الائمه (ع) چناران، تخصصی چشم خاتم الانبیاء (ص)مشهد، فوق تخصصی رضوی مشهد، قمربنی هاشم نیشابور، لقمان حکیم سرخس، امام خمینی (ره) فریمان، بیمارستان تک نخصصی زنان شهدا قوچان، موسی بن جعفر (ع) قوچان، طالقانی درگز، تامین اجتماعی تربت حیدریه(فعال)، نهم دی تربت حیدریه(فعال)، ۲۲بهمن خواف، ۵۵۵ منطقه ای ارتش تربت جام، سجادیه تربت جام، خاتم الانبیاء (ص)تایباد، شهیدان مبینی سبزوار، امدادشهیددکتربهشتی سبزوار، شهیدمدرس کاشمر، محمد واسعی سبزوار، قمربنی هاشم(ع) جوین سبزوار، ولیعصر(عج) جغتای، حضرت ابوالفضل کاشمر، ولیعصر (عج) بردسکن، ۲۲ بهمن گناباد، ۱۵ خرداد بیدخت، آیت الله مدنی بجستان"
      },
      "keywords": "دیوار افتخار زاگرس اسامی بیمارستان های پویش نجات زاگرس درخت بلوط امام خمینی (ره) شبستر فاطمیه (س) شبستر خامنه شبستر رازی مرند دکتر ساجدی هادیشهر-جلفا باقرالعلوم اهر امام حسین (ع) هریس امام خمینی (ره) کلیبر امام خمینی (ره) سراب استادشهریار بستان آباد بو علی سینا مراغه شهید دکتر بهشتی مراغه بهبود تبریز حضرت امیرالمومنین علی(ع) مراغه امام خمینی (ره) عجبشیر امام خمینی (ره) بناب شهدای بناب فارابی ملکان امام حسین (ع) هشترود علامه جعفری ورزقان ۵۲۱ارتش مراغه دکتر لک دندانپزشکی تبریز امیرالمومنین چاراویماق کوه کمری مرند ۵۲۷ ارتش سراب الغدیر تبریز اسدابادی تبریز آزمایشگاههای استان ارتا اردبیل بوعلی اردبیل علوی اردبیل سبلان اردبیل امام خمینی ( ره ) نمین امام خمینی(ره) خلخال دکتر فاطمی اردبیل ایثار اردبیل امام خمینی (ره) اردبیل ولایت گرمی ولیعصر(عج) مشکین شهر امام خمینی (ره) بیله سوار ارس پارس آباد امام خمینی ره پارس اباد بیمارستان تخصصی و فوق تخصصی قائم (عج) کلینیک کوثر کلینیک اقماری فردوس اردبیل کلینیک شهرستان کوثر کلینیک توحید اردبیل کلینیک مرکز درمان بستر شهرستان نیر امام رضا اردبیل کلینیک شهرستان سرعین بیمارستان‌ 22آبان لاهیجان بیمارستان‌ گلسار رشت بیمارستان‌ الزهرا رشت بیمارستان‌ امیرالمو منین رشت بیمارستان‌ امینی لنگرود بیمارستان‌ انصاری رودسر بیمارستان‌ بهشتی آستارا بیمارستان‌ بهشتی انزلی بیمارستان‌ حشمت رشت بیمارستان‌ رازی رشت بیمارستان‌ سلامت بیمارستان‌ شفا رشت بیمارستان‌ طاهری تالش بیمارستان‌ كوثر آستانه بیمارستان‌ نورانی تالش بیمارستان‌ هفده شهریور رشت بیمارستان‌ ولیعصر رودبار بیمارستان‌ ولیعصر عج رشت بیمارستان‌  سوانح سوختگی و جراحی ترمیمی ولایت رشت بیمارستان‌  سیدالشهدا بیمارستان‌ پورسینا بیمارستان‌ 31 خرداد منجیل بیمارستان‌ امام حسن مجتبی بیمارستان‌ توتونکاران بیمارستان‌ فامیلی بیمارستان رسالت ماسال بیمارستان‌ حضرت رسول اکرم (ص) تامین اجتماعی رشت بیمارستان 17 شهریور آمل بیمارستان 17 شهریور بابلكنار بیمارستان احمد نژاد كتالم بیمارستان امام حسین بیمارستان امام خمینی بهشهر بیمارستان امام خمینی ساری بیمارستان امام خمینی فریدونكنار بیمارستان امام خمینی نور بیمارستان امام رضا آمل بیمارستان امام سجاد رامسر بیمارستان امام علی آمل بیمارستان امیدی بهشهر بیمارستان بابل كلینیك بیمارستان بوعلی سینا ساری بیمارستان بوعلی نكا بیمارستان حاج عزیزی جویبار بیمارستان حضرت زینب بابلسر بیمارستان رازی چالوس بیمارستان رازی قائمشهر بیمارستان زارع ساری بیمارستان ش بهشتی نوشهر بیمارستان ش-رجایی بابلسر بیمارستان ش-رجایی تنكابن بیمارستان شفا بابلسر بیمارستان شهدا زیراب بیمارستان شهدا محمود آباد بیمارستان شهدای بهشهر بیمارستان شهیدبهشتی بابل بیمارستان طالقانی چالوس بیمارستان فاطمه الزهرا بابل بیمارستان فاطمه الزهرا ساری بیمارستان كودكان امیركلا بابل بیمارستان یحیی نژاد بابل بیمارستان ولیعصر قائمشهر بیمارستان مهرگان بابل بیمارستان کودکان امیرکلا بیمارستان شمال آمل بیمارستان مهر بهشهر بیمارستان شفا ساری بیمارستان امام خمینی آمل اميرالمومنين (ع) کردکوي مسعود گرگان شهداء بندر گز امام خميني (ره) بندر ترکمن آيت الله طالقاني گرگان كلينيك ويژه دزياني دکتر موسوي گرگان پنجم آذر گرگان فلسفي گرگان حكيم جرجاني گرگان حاج آقي آل جليل آق قلا قائم (عج) علي آباد کتول امام رضا (ع) خان به بين شهداء گنبدكاوس دكتر بسكي گنبد كاوس برزويه گنبد کاوس خاتم الانبياءگنبدکاوس شهيد مطهري گنبد کاوس فاطمه الزهرا(س) مينودشت حضرت رسول اکرم «ص» کلاله بقيه ا..اعظم (عج) علي آباد 200تخت خوابي خصوصي پارسيان گرگان پيامبر اعظم (ص) گنبد درمانگاه تخصصي مركز بهداشتي درماني سيمين شهر صياد شيرازي گرگان آيت ا.. طالقاني گنبد كاووس شهداء بندر گز(جديد) فاطمه الزهرا(س) مينودشت (جديد) حضرت معصومه(س) آزاد شهر درمانگاه تخصصي پايگاه بهداشت ضميمه گميشان كلينيك تخصصي شهداء12 دي درمانگاه شبانه روزي عمومي قائم(عج) مركز درمان بستر لقمان حكيم قلب شفا گلستان بیمارستان ۳۲۰تختخوابی آموزشی بجنورد بیمارستان ۵۰تختخوابی نظامی بنت الهدی بجنورد امام علی(ع) بجنورد امام رضا(ع) بجنورد ثامن الائمه(ع)بجنورد جوادالائمه جاجرم امام خمینی شیروان امام خمینی اسفراین بیمارستان شهدای فاروج بیمارستان پورسینا مانه و سملقان بیمارستان ۲۰۰تختخوابی شیروان بیمارستان ۳۲ تختخوابی راز علوی مشهد طالقانی تربت جام دکتر علی شریعتی مشهد جدید خواف فاطمیه مشهد کلینیک ویژه دانشگاه علوم پزشکی سبزوار دکتر قرائی تربت حیدریه(غیر فعال) امام خمینی درگز مادرمشهد امام حسن مجتبی(ع) کلات گوهرشاد مشهد سینا مشهد موسی بن جعفر (ع) مشهد آریا مشهد امام رضا (ع) مشهد فوق تخصصی کودکان دکتر شیخ مشهد بیمارستان تخصصی زنان و زایمان ام البنین مشهد بنت الهدی مشهد ۲۲ بهمن نیشابور امام زمان (عج) مشهد امام هادی(ع) مشهد جوادالائمه مشهد آیت اله طالقانی شهید هاشمی نژاد مشهد امام حسین (ع) مشهد بیمارستان خیریه امام سجاد (ع) مشهد ۲۲بهمن مشهد سوانح شهید کامیاب مشهد قائم (عج) مشهد ۵۵۰ مشهد ثامن الائمه (ع) ناجا مشهد ۱۷شهریور مشهد امید مشهد مهر حضرت عباس جوادالائمه قلب وعروق مشهد فارابی مشهد بیمارستان و زایشگاه پاستورنو مشهد مهرگان مشهد مرکز آموزشی پ‍ژوهشی درمانی و روانپزشکی ابن سینا حکیم نیشابور ثامن الائمه (ع) چناران تخصصی چشم خاتم الانبیاء (ص)مشهد فوق تخصصی رضوی مشهد قمربنی هاشم نیشابور لقمان حکیم سرخس امام خمینی (ره) فریمان بیمارستان تک نخصصی زنان شهدا قوچان موسی بن جعفر (ع) قوچان طالقانی درگز تامین اجتماعی تربت حیدریه(فعال) نهم دی تربت حیدریه(فعال) ۲۲بهمن خواف ۵۵۵ منطقه ای ارتش تربت جام سجادیه تربت جام خاتم الانبیاء (ص)تایباد شهیدان مبینی سبزوار امدادشهیددکتربهشتی سبزوار شهیدمدرس کاشمر محمد واسعی سبزوار قمربنی هاشم(ع) جوین سبزوار ولیعصر(عج) جغتای حضرت ابوالفضل کاشمر ولیعصر (عج) بردسکن ۲۲ بهمن گناباد ۱۵ خرداد بیدخت آیت الله مدنی بجستان"
    },
    {
      "id": "zagros-wall-of-honor-3",
      "section": "csr",
      "url": {
        "fa": "/zagros-names/4-mix/",
        "en": "/csr/",
        "ar": "/csr/"
      },
      "text": {
        "fa": "اسامی بیمارستان‌ها و مراکز درمانی ثبت‌شده در «دیوار افتخار پویش نجات زاگرس» آبادیس (بخش 3 از مراکز اهدای نهال بلوط — صفحه /zagros-names/4-mix/ و /csr/):\nمنتصریه (فوق تخصصی دیالیز وپیوند اعضا)، جدید زاوه، جدید باخرز، امام حسین (در دست ساخت )، حشمتیه، خلیل آباد، حضرت زهرا (س) رشتخوار، جدید مه ولات، جدید صالح آباد، حجازی مشهد، اطفال اکبر مشهد، مرکز درمانی شبانه روزی فیروزه، بیمارستان ۵۴۰ امام رضا، بیمارستان ناظران، کلینیک سولان، بیمارستان بینا، بیمارستان 550 ارتش مشهد، بیمارستان مهر مشهد، ۵۰-۵۵۲ ارتش بیرجند، شهدا قائن، شهیدآتشدست نهبندان، علی ابن ابیطالب (ع) سربیشه، شهید دکترچمران فردوس، امام علی (ع) سرایان، امام رضا بیرجند، شهید دکتر رحیمی بیرجند، مهر بیرجند، بیمارستان خاتم الانبیا (ص)درمیان، ولیعصر (عج) بیرجند، شفا بشرویه، شهید سید مصطفی خمینی طبس، مرکز جامع درمان بیماران خاص، بیمارستان کوثر، کلنیک تخصصی ویژه عصر دانشگاه، ولیعصر(عج) شهربابک، افضلی پور کرمان، بیمارستان آیت الله هاشمی رفسنجانی، حضرت فاطمه (س) کرمان، شهید دکتر محمدجواد باهنر کرمان، ارجمند کرمان، الزهرا (س) کرمان، آیت الله کاشانی کرمان، راضیه فیروزکرمان، سیدالشهدا (ع) ناجا کرمان، شفا کرمان، شهید بهشتی کرمان، علی ابن اابیطالب(ع) راور، پاستور بم، نیک نفس رفسنجان (فعال)، سینا زرند، افلاطو نیان بم، مرادی رفسنجان (فعال)، حضرت علی ابن ابیطالب رفسنجان (فعال)، ولیعصر(عج) انار-رفسنجان، امام علی (ع) زرند، غرضی سیر جان، امام رضا (ع) سیرجان، قائم (عج) بردسیر، خاتم الانبیاء (ص) بافت، آیت الله کاشانی جیرفت، امام خمینی (ره) جیرفت، دوازده فروردین کهنوج، امام حسین (ع) ارتش کرمان، امام خمینی رابر، پیامبر اعظم (ص)، امام حسین (ع)، مهرگان کرمان، کلینیک جوادالائمه، کلینیک ویژه مدرس، کلینیک هلال احمر، کلینیک بعثت، رودبار، امام حسین (ع) منوجان، امام حسین (ع)ارزوئیه، بیمارستان قائم، کلینیک تخصصی امام رضا، نوریه کرمان، افضل الدین ابوحامد کوهبنانی، شهدای قلعه گنج، جواد الائمه(ع)، عنبرآباد، سید الشهداء رودبار جنوب، امام خمینی، آزمایشگاه دانشکده پزشکی رفسنجان، مراکز بهداشتی و درمانی شهری و روستایی شبکه بهداشت و درمان انار، کلینیک ثامن الحجج، ولایت سیرجان، مراکز بهداشتی و درمانی شهری و روستایی حوزه معاونت بهداشتی، مرکز طبی کودکان، بیمارستان دکترعلی شریعتی فسا، بیمارستان حضرت ولی عصر (عج) فسا، شهید بهشتی شیراز، پرهیزگار(مشیر)شیراز، شهیدایت اله دستغیب شیراز، پارس شیراز، کسری شیراز، شفا شیراز، فقیهی شیراز، امامی شیراز، ایران ناجا شیراز، شهر شیراز، مسلمین.ف.بهی.ندسا.شیراز، علوی شیراز، حضرت علی اصغر شیراز، ۵۷۶ شیراز، میر حسینی شیراز، فاتح نژاد شیراز، ابن سینا شیراز، حضرت زینب(س)، سلمان فارسی شیراز، شهید دوران شیراز، قطب الدین شیرازی – شیراز، قلب الزهرا(س)وکودکان شهید حجازی شیراز، شهید مظفری عادل آباد شیراز، مادر و کودک شوشتری، جنّت شیراز، دکتر میر شیراز، خدادوست شیراز، بعثت شیراز، دنا شیراز، کوثر شیراز، انکولوژی امیر شیراز، خلیلی شیراز، فرهمند فر شیراز، حافظ شیراز، چمران شیراز، حاج محمد اسماعیل امتیاز و مرکز فوریتهای جراحی شهید رجایی، ابوعلی سینا (پیوند) شیراز، نمازی شیراز، اردیبهشت شیراز، مرکزی شیراز ( ام آر آی) شیراز، سوانح سوختگی و ترمیمی امیر المومنین(ع) شیراز، خاتم انبیا ء شیراز، ولیعصر(عج) کازرون، امام سجاد (ع) خشت و کنار تخته کازرون، جواد الائمه(ع) خرامه، شهدای سروستان، ولیعصر (عج ) ممسنی، امام حسین (ع) سپیدان، شهید مطهری مرودشت، کوار- شیراز، امام جعفر صادق (ع) پاسارگاد، حضرت ولیعصر (عج)ارسنجان، ولیعصر (عج) اقلید، امام خمینی آباده، ولی عصر (عج) خرم بید، ولی عصر بوانات، استاد مطهری جهرم، پیمانیه جهرم، مرکز آموزشی و درمانی امام رضا (ع) لارستان، امیدوار اوز لار، ولیعصر(ع) لامرد، علی اصغر (ع) بیرم (لار)، بعثت اشکنان لامرد، امیر المو منین علی (ع) گراش، نبی اکرم (ص)خنج، فاطمه الزهرا (س) مهر، امام خمینی استهبان، حضرت قائم (عج) فیروزآباد، امام محمد باقر (ع ) قیرو کارزین، امام هادی فراشبند، امام حسن مجتبی (ع) داراب، امام موسی کاظم زرین دشت، شهدای نیریز، درمانگاه تخصصی فاطمیه، خاتم الانبیاشهر خفر، اعصاب و روان استاد محرری، مادر و کودک غدیر، کلینیک ویژه هنری، امام حسن عسکری (ع) زرقان، ۲۰۰ تختخوابی جهرم، امام هادی(ع) آباده طشک، کلینیک تخصصی و فوق تخصصی شهید مطهری و امام رضا(ع)، کلینیک تخصصی و فوق تخصصی چشم پزشکی پوستچی، کلینیک تخصصی و فوق تخصصی احمد نادر کاظمی، درمانگاه تخصصی حمزه، قمربنی هاشم(ع)، درمانگاه تخصصی ولیعصر(عج)، مرکز بهداشتی درمانی شبانه روزی شهید نیکنام مصیری، بیمارستان شهریار شیراز، کلینیک مهر، کلینیک مهرگان، بیمارستان و زایشگاه کوثر ایلام، حضرت قائم (عج) ایلام، آیت اله طالقانی ایلام، شهید مصطفی خمینی ایلام، امام خمینی (ره) ایلام، امام رضا (ع) ایوان، امام علی (ع) شیروان چرداول، ولیعصر (عج)دره شهر، حضرت رسول اکرم ((ص)) آبدانان، امام حسین مهران، شهدای دهلران، شبکه بهداشت و درمان بدره، کلینیک ویژه شماره ۱ دانشگاه، کلینیک ویژه شماره ۲ دانشگاه، شبکه بهداشت و درمان ملکشاهی، شفای سمنان، فاطمیه سمنان، ۱۱ محرم دامغان، مرکز آموزشی درمانی امیرالمومنین سمنان، امام ره گرمسار، خاتم الانبیاء شاهرود، فاطمیه شاهرود، امام حسین ( ع ‍) شاهرود، برادران رضائی دامغان، مرکز آموزشی پژوهشی درمانی کوثر(سمنان)، شهدای پانزده خرداد ورامین، امام حسین (ع) ارادان، سینا سمنان، ولایت دامغان، امام رضا (ع )، مجموعه کلینیک های ویژه، کلینیک تخصصی برادران رضایی دامغان، بهار شاهرود، معتمدی گرمسار، مرکز بهداشت کوهرنگ، کلینیک تخصصی و فوق تخصصی دانشکده علوم پزشکی، هاجر شهرکرد، آیت اله کاشانی شهرکرد، رسالت چالشتر، امام علی (ع)(شهرکرد)، سیدالشهداء فارسان، سینا جونقان(شهرستان فارسان )، ولیعصر(عج) بروجن، سی و دو تختخوابی امام رضا(ع)اردل، سی ودو تختخوابی امام جواد(ع)ناغان(شهرستان کیار)، شهدا لردگان، کلینیک تخصصی و فوق تخصصی امام علی (ع) شهرکرد، پلی کلینیک تخصصی وفوق تخصصی امام رضا (ع) شهرکرد"
      },
      "keywords": "دیوار افتخار زاگرس اسامی بیمارستان های پویش نجات زاگرس درخت بلوط منتصریه (فوق تخصصی دیالیز وپیوند اعضا) جدید زاوه جدید باخرز امام حسین (در دست ساخت ) حشمتیه خلیل آباد حضرت زهرا (س) رشتخوار جدید مه ولات جدید صالح آباد حجازی مشهد اطفال اکبر مشهد مرکز درمانی شبانه روزی فیروزه بیمارستان ۵۴۰ امام رضا بیمارستان ناظران کلینیک سولان بیمارستان بینا بیمارستان 550 ارتش مشهد بیمارستان مهر مشهد ۵۰-۵۵۲ ارتش بیرجند شهدا قائن شهیدآتشدست نهبندان علی ابن ابیطالب (ع) سربیشه شهید دکترچمران فردوس امام علی (ع) سرایان امام رضا بیرجند شهید دکتر رحیمی بیرجند مهر بیرجند بیمارستان خاتم الانبیا (ص)درمیان ولیعصر (عج) بیرجند شفا بشرویه شهید سید مصطفی خمینی طبس مرکز جامع درمان بیماران خاص بیمارستان کوثر کلنیک تخصصی ویژه عصر دانشگاه ولیعصر(عج) شهربابک افضلی پور کرمان بیمارستان آیت الله هاشمی رفسنجانی حضرت فاطمه (س) کرمان شهید دکتر محمدجواد باهنر کرمان ارجمند کرمان الزهرا (س) کرمان آیت الله کاشانی کرمان راضیه فیروزکرمان سیدالشهدا (ع) ناجا کرمان شفا کرمان شهید بهشتی کرمان علی ابن اابیطالب(ع) راور پاستور بم نیک نفس رفسنجان (فعال) سینا زرند افلاطو نیان بم مرادی رفسنجان (فعال) حضرت علی ابن ابیطالب رفسنجان (فعال) ولیعصر(عج) انار-رفسنجان امام علی (ع) زرند غرضی سیر جان امام رضا (ع) سیرجان قائم (عج) بردسیر خاتم الانبیاء (ص) بافت آیت الله کاشانی جیرفت امام خمینی (ره) جیرفت دوازده فروردین کهنوج امام حسین (ع) ارتش کرمان امام خمینی رابر پیامبر اعظم (ص) امام حسین (ع) مهرگان کرمان کلینیک جوادالائمه کلینیک ویژه مدرس کلینیک هلال احمر کلینیک بعثت رودبار امام حسین (ع) منوجان امام حسین (ع)ارزوئیه بیمارستان قائم کلینیک تخصصی امام رضا نوریه کرمان افضل الدین ابوحامد کوهبنانی شهدای قلعه گنج جواد الائمه(ع) عنبرآباد سید الشهداء رودبار جنوب امام خمینی آزمایشگاه دانشکده پزشکی رفسنجان مراکز بهداشتی و درمانی شهری و روستایی شبکه بهداشت و درمان انار کلینیک ثامن الحجج ولایت سیرجان مراکز بهداشتی و درمانی شهری و روستایی حوزه معاونت بهداشتی مرکز طبی کودکان بیمارستان دکترعلی شریعتی فسا بیمارستان حضرت ولی عصر (عج) فسا شهید بهشتی شیراز پرهیزگار(مشیر)شیراز شهیدایت اله دستغیب شیراز پارس شیراز کسری شیراز شفا شیراز فقیهی شیراز امامی شیراز ایران ناجا شیراز شهر شیراز مسلمین.ف.بهی.ندسا.شیراز علوی شیراز حضرت علی اصغر شیراز ۵۷۶ شیراز میر حسینی شیراز فاتح نژاد شیراز ابن سینا شیراز حضرت زینب(س) سلمان فارسی شیراز شهید دوران شیراز قطب الدین شیرازی – شیراز قلب الزهرا(س)وکودکان شهید حجازی شیراز شهید مظفری عادل آباد شیراز مادر و کودک شوشتری جنّت شیراز دکتر میر شیراز خدادوست شیراز بعثت شیراز دنا شیراز کوثر شیراز انکولوژی امیر شیراز خلیلی شیراز فرهمند فر شیراز حافظ شیراز چمران شیراز حاج محمد اسماعیل امتیاز و مرکز فوریتهای جراحی شهید رجایی ابوعلی سینا (پیوند) شیراز نمازی شیراز اردیبهشت شیراز مرکزی شیراز ( ام آر آی) شیراز سوانح سوختگی و ترمیمی امیر المومنین(ع) شیراز خاتم انبیا ء شیراز ولیعصر(عج) کازرون امام سجاد (ع) خشت و کنار تخته کازرون جواد الائمه(ع) خرامه شهدای سروستان ولیعصر (عج ) ممسنی امام حسین (ع) سپیدان شهید مطهری مرودشت کوار- شیراز امام جعفر صادق (ع) پاسارگاد حضرت ولیعصر (عج)ارسنجان ولیعصر (عج) اقلید امام خمینی آباده ولی عصر (عج) خرم بید ولی عصر بوانات استاد مطهری جهرم پیمانیه جهرم مرکز آموزشی و درمانی امام رضا (ع) لارستان امیدوار اوز لار ولیعصر(ع) لامرد علی اصغر (ع) بیرم (لار) بعثت اشکنان لامرد امیر المو منین علی (ع) گراش نبی اکرم (ص)خنج فاطمه الزهرا (س) مهر امام خمینی استهبان حضرت قائم (عج) فیروزآباد امام محمد باقر (ع ) قیرو کارزین امام هادی فراشبند امام حسن مجتبی (ع) داراب امام موسی کاظم زرین دشت شهدای نیریز درمانگاه تخصصی فاطمیه خاتم الانبیاشهر خفر اعصاب و روان استاد محرری مادر و کودک غدیر کلینیک ویژه هنری امام حسن عسکری (ع) زرقان ۲۰۰ تختخوابی جهرم امام هادی(ع) آباده طشک کلینیک تخصصی و فوق تخصصی شهید مطهری و امام رضا(ع) کلینیک تخصصی و فوق تخصصی چشم پزشکی پوستچی کلینیک تخصصی و فوق تخصصی احمد نادر کاظمی درمانگاه تخصصی حمزه قمربنی هاشم(ع) درمانگاه تخصصی ولیعصر(عج) مرکز بهداشتی درمانی شبانه روزی شهید نیکنام مصیری بیمارستان شهریار شیراز کلینیک مهر کلینیک مهرگان بیمارستان و زایشگاه کوثر ایلام حضرت قائم (عج) ایلام آیت اله طالقانی ایلام شهید مصطفی خمینی ایلام امام خمینی (ره) ایلام امام رضا (ع) ایوان امام علی (ع) شیروان چرداول ولیعصر (عج)دره شهر حضرت رسول اکرم ((ص)) آبدانان امام حسین مهران شهدای دهلران شبکه بهداشت و درمان بدره کلینیک ویژه شماره ۱ دانشگاه کلینیک ویژه شماره ۲ دانشگاه شبکه بهداشت و درمان ملکشاهی شفای سمنان فاطمیه سمنان ۱۱ محرم دامغان مرکز آموزشی درمانی امیرالمومنین سمنان امام ره گرمسار خاتم الانبیاء شاهرود فاطمیه شاهرود امام حسین ( ع ‍) شاهرود برادران رضائی دامغان مرکز آموزشی پژوهشی درمانی کوثر(سمنان) شهدای پانزده خرداد ورامین امام حسین (ع) ارادان سینا سمنان ولایت دامغان امام رضا (ع ) مجموعه کلینیک های ویژه کلینیک تخصصی برادران رضایی دامغان بهار شاهرود معتمدی گرمسار مرکز بهداشت کوهرنگ کلینیک تخصصی و فوق تخصصی دانشکده علوم پزشکی هاجر شهرکرد آیت اله کاشانی شهرکرد رسالت چالشتر امام علی (ع)(شهرکرد) سیدالشهداء فارسان سینا جونقان(شهرستان فارسان ) ولیعصر(عج) بروجن سی و دو تختخوابی امام رضا(ع)اردل سی ودو تختخوابی امام جواد(ع)ناغان(شهرستان کیار) شهدا لردگان کلینیک تخصصی و فوق تخصصی امام علی (ع) شهرکرد پلی کلینیک تخصصی وفوق تخصصی امام رضا (ع) شهرکرد"
    },
    {
      "id": "zagros-wall-of-honor-4",
      "section": "csr",
      "url": {
        "fa": "/zagros-names/4-mix/",
        "en": "/csr/",
        "ar": "/csr/"
      },
      "text": {
        "fa": "اسامی بیمارستان‌ها و مراکز درمانی ثبت‌شده در «دیوار افتخار پویش نجات زاگرس» آبادیس (بخش 4 از مراکز اهدای نهال بلوط — صفحه /zagros-names/4-mix/ و /csr/):\nشهید دکتر بهشتی زنجان، مرکزآموزشی درمانی تخصصی وفوق تخصصی آیت اله موسوی زنجان، ولیعصر (عج) زنجان، امام حسین (ع) زنجان، رازی ماه نشان، امدادی ابهر، امید ابهر، بوعلی سیناخرمدره، امیرالمؤمنین (ع) خدابنده، شهدای طارم، بیمارستان ۵۵۴ منطقه ای ارتش، ایثار، بهمن، کلینیک ویژه هفت تیر، کلینیک والفجر گچساران، امام خمینی دهدشت کهکیلویه، بهداشت و درمان صنعت نفت گچساران(بعثت)، شهیدرجائی گچساران، سلمان یاسوج، شهید بهشتی یاسوج، امام سجاد(ع) یاسوج، بیمارستان شهید قربانعلی جلیل، مرکز درمان بستر باشت، بیمارستان دانشگاه آزاد، بیمارستان شهداء گمنام، بیمارستان شهدا، بیمارستان بی بی حکیمیه گچساران، دکتر شهامت، مرکز درمان بستر لنده، مرکز درمان بستر بهمئی، مرکز درمان بستر چرام، بیمارستان امید یاسوج، بیمارستان مهر گچساران، مرکز درمان بستر دنا، ۲۰۰ تختخوابی یاسوج، بیمارستان ۶۴ تخت خوابی گچساران، زاگرس، کلینیک امام سجاد (ع) دهدشت، بیمارستان شهید رجایی یاسوج، بیمارستان ۹۶ تخت خوابی در حال ساخت، کلینیک شهید مفتح، مرکز آموزشی درمانی کودکان حضرت امام حسین(ع) اصفهان، فاطمیه بادرود، شهدای دهاقان، عیسی بن مریم (ع) اصفهان، سینا اصفهان، اصفهان اصفهان، مهرگان اصفهان، احمدیه اصفهان، امام موسی کاظم (ع) اصفهان، نور و حضرت علی اصغر(ع ) اصفهان، امین اصفهان، فیض اصفهان، ایت الله صدوقی اصفهان، امیرالمؤمنین (ع) اصفهان، زهرای مرضیه (س) اصفهان، حضرت زهرای اصفهان، شهید بابائی اصفهان، سپاهان اصفهان، شهید دکتر چمران اصفهان، مجتمع تخصصی و فوق تخصصی فارابی، حجتیه اصفهان، دکتر علی شریعتی اصفهان، الزهرا(س)اصفهان، ۵۷۷ ارتش اصفهان، تخصصی خانواده اصفهان، شهدای هفتم تیر زندان مرکزی اصفهان، سعدی اصفهان، ایت الله کاشانی اصفهان، شهید بهشتی اصفهان، سیدالشهداء (ع) اصفهان، دکتر غرضی اصفهان، امیرالمومنین شهرضا، جرجانی اصفهان، عسگریه اصفهان، گلدیس شاهین شهر، حضرت محمد ( ص ) میمه، امام خمینی (ره)جرقویه اصفهان، شهید دکتر بهشتی اردستان، حشمتیه نایین، ساعی خمینی شهر، شهیدرجائی داران(فریدن)، امام خمینی سمیرم، شهید اشرفی اصفهانی خمینی شهر، امام خمینی (ره) فلاورجان، شهدای لنجان -لنجان، شهید مطهری لنجان، محمدرسول الله(ص)مبارکه، شهید محمد منتظری نجف اباد، فاطمه الزهرا (س) نجف آباد، بهنیا تیران و کرون، آیت اله مدرس نجف آباد، شهید رجایی گلدشت نجف آباد، حضرت رسول اکرم (ص) فریدونشهر، صاحب الزمان شهرضا، حضرت سجاد شهرضا، سیدالشهدای سمیرم، سانتر جراحی نقوی کاشان، سانتر روانپزشکی کارگرنژاد کاشان، میلادکاشان، سانتر زنان و زایمان شبیه خوانی کاشان، ساختمان (مرکز ) امام علی از مجتمع بیمارستانی شهید دکتر بهشتی، شهید بهشتی کاشان، سانتر چشم و ENT متینی کاشان، سیدالشهداء آران و بیدگل، سانتر زنان و زایمان شهید رجایی آران و بیدگل، خاتم الانبیا نطنز، امام حسین(ع) گلپایگان، فاطمیه خوانسار، ۹۶ تختخوابی آران و بیدگل، شهید یغمایی، چادگان، میلاد اصفهان، بیمارستان جم، بیمارستان زینب، ورزنه( شرق اصفهان)، بیمارستان دکتر کریمی، بهارستان، شبکه بویین میاندشت، ۴۴ تختخوابی ثامن، شفا (کلیشاد و سودرجان)، کلینیک های ویژه دانشگاه علوم پزشکی اصفهان، بیمارستان آیت الله صدوقی اصفهان، بوعلی زاهدان، بیماران خاص حضرت علی اصغر (ع) زاهدان، نبی اکرم (ص) زاهدان، امام خمینی خاش (بیمارستان)، ۲۲ بهمن نیکشهر، خاتم الانبیاء (ص) زاهدان، بیمارستان فوق تخصصی چشم پزشکی الزهرا زاهدان، علی ابن ابیطالب (ع )زاهدان، تامین اجتماعی زاهدان، مرکزآموزشی تحقیقاتی ودرمانی روانپزشکی بهاران زاهدان، امام خمینی زابل، امیرالمومنین علی (ع) زابل، سیدالشهداء(ع) زهک، امام خمینی(ره)خاش، ایران ایرانشهر، خاتم الانبیاء (ص )ایرانشهر، ۱۷ شهریور ایرانشهر (زایشگاه )، رازی سراوان، سینا چابهار، امام علی (ع) چابهار، بی نام کنارک، ولایت سرباز، هامون (تامین اجتماعی)، پیامبر اعظم(ص)، بیمارستان شهداء هیرمند، کلینیک ویژه عدالت دانشگاه، ام لیلا (غیردولتی)، امام رضا(ع) (غیردولتی)، مجتمع درمانی پیامبر اعظم (ص)(بیمارستان شهید محمدی)، خلیج فارس، کودکان، صاحب الزمان(عج)، خاتم الانبیا (ص)، سید الشهدا، شهدا، عبدالباقی نیاپور، فارابی، بقیه الله الاعظم (عج)، رستمانی، فاطمه الزهرا (س)، امام علی (ع)، امام سجاد (ع)، کیش، حضرت ابوالفضل (ع)، شهید گنجی ( ۱۷ شهریور)، بیمارستان قائم بوشهر، بیمارستان امام هادی دیر، امیرالمومنین (ع) نهاجا بوشهر، سلمان فارسی (تامین اجتماعی بوشهر)، سوانح و سوختگی شهرستان گناوه، امیرالمومنین گناوه، بیمارستان زینبیه خورموج، خلیج فارس خارک-بوشهر، تخصصی زنان و زایمان مهر برازجان، امام خمینی کنگان، توحید جم، تک تخصصی قلب بوشهر، شهدای خلیج فارس بوشهر، امام حسین(ع)اهرم، خاتم الانبیاء نداجا بوشهر، ۳۲ تختخوابی نبی اکرم عسلویه، بقیه الله الاعظم(عج) دیلم، بنت الهدی بوشهر، امیرالمومنین اهواز، شهدا ی هندیجان، کلینیک ویژه گنجویان، کلینیک ویژه افشار، مادر رامهرمز، سلامت اهواز، رازی اهواز، آیت اله طالقانی اهواز، گلستان اهواز، مرکز آموزشی درمانی امام خمینی (ره) اهواز، فریده بهبهانی بهبهان، شهید چمران دشت آزادگان، شفا -مرکز اموزشی درمانی شفا اهواز، روانپزشکی بوستان اهواز، شهید بقایی اهواز، امیر کبیر اهواز، آیت الله کرمی اهواز، اپادانااهواز، ۵۷۸ ارتش اهواز، ابوذر اهواز، بزرگ نفت اهواز، مهر اهواز، آریا اهواز، اروند اهواز، فاطمه الزهرا(س) اهواز، سینا اهواز، آیت الله طالقانی آبادان، شهید بهشتی آبادان، امام خمینی (ره) صنعت نفت آبادان، ۱۷ شهریور آبادان، مصطفی خمینی بهبهان، دکتر شهیدزاده بهبهان، شهیدایرانپور امیدیه، حاجیه نرگس معرفی ماهشهر، صنایع پتروشیمی ماهشهر، زایشگاه راه زینب (س)بندرامام خمینی (ماهشهر)، اشرفی اصفهانی آغاجاری (بهبهان)، امام رضا امیدیه، امام خمینی رامهرمز، شهدا ایذه، شهید طبا طبا ئی باغملک، ولی عصر(عج )خرمشهر، شهید معرفی زاده شادگان، خاتم الانبیاء (ص)شوشتر"
      },
      "keywords": "دیوار افتخار زاگرس اسامی بیمارستان های پویش نجات زاگرس درخت بلوط شهید دکتر بهشتی زنجان مرکزآموزشی درمانی تخصصی وفوق تخصصی آیت اله موسوی زنجان ولیعصر (عج) زنجان امام حسین (ع) زنجان رازی ماه نشان امدادی ابهر امید ابهر بوعلی سیناخرمدره امیرالمؤمنین (ع) خدابنده شهدای طارم بیمارستان ۵۵۴ منطقه ای ارتش ایثار بهمن کلینیک ویژه هفت تیر کلینیک والفجر گچساران امام خمینی دهدشت کهکیلویه بهداشت و درمان صنعت نفت گچساران(بعثت) شهیدرجائی گچساران سلمان یاسوج شهید بهشتی یاسوج امام سجاد(ع) یاسوج بیمارستان شهید قربانعلی جلیل مرکز درمان بستر باشت بیمارستان دانشگاه آزاد بیمارستان شهداء گمنام بیمارستان شهدا بیمارستان بی بی حکیمیه گچساران دکتر شهامت مرکز درمان بستر لنده مرکز درمان بستر بهمئی مرکز درمان بستر چرام بیمارستان امید یاسوج بیمارستان مهر گچساران مرکز درمان بستر دنا ۲۰۰ تختخوابی یاسوج بیمارستان ۶۴ تخت خوابی گچساران زاگرس کلینیک امام سجاد (ع) دهدشت بیمارستان شهید رجایی یاسوج بیمارستان ۹۶ تخت خوابی در حال ساخت کلینیک شهید مفتح مرکز آموزشی درمانی کودکان حضرت امام حسین(ع) اصفهان فاطمیه بادرود شهدای دهاقان عیسی بن مریم (ع) اصفهان سینا اصفهان اصفهان اصفهان مهرگان اصفهان احمدیه اصفهان امام موسی کاظم (ع) اصفهان نور و حضرت علی اصغر(ع ) اصفهان امین اصفهان فیض اصفهان ایت الله صدوقی اصفهان امیرالمؤمنین (ع) اصفهان زهرای مرضیه (س) اصفهان حضرت زهرای اصفهان شهید بابائی اصفهان سپاهان اصفهان شهید دکتر چمران اصفهان مجتمع تخصصی و فوق تخصصی فارابی حجتیه اصفهان دکتر علی شریعتی اصفهان الزهرا(س)اصفهان ۵۷۷ ارتش اصفهان تخصصی خانواده اصفهان شهدای هفتم تیر زندان مرکزی اصفهان سعدی اصفهان ایت الله کاشانی اصفهان شهید بهشتی اصفهان سیدالشهداء (ع) اصفهان دکتر غرضی اصفهان امیرالمومنین شهرضا جرجانی اصفهان عسگریه اصفهان گلدیس شاهین شهر حضرت محمد ( ص ) میمه امام خمینی (ره)جرقویه اصفهان شهید دکتر بهشتی اردستان حشمتیه نایین ساعی خمینی شهر شهیدرجائی داران(فریدن) امام خمینی سمیرم شهید اشرفی اصفهانی خمینی شهر امام خمینی (ره) فلاورجان شهدای لنجان -لنجان شهید مطهری لنجان محمدرسول الله(ص)مبارکه شهید محمد منتظری نجف اباد فاطمه الزهرا (س) نجف آباد بهنیا تیران و کرون آیت اله مدرس نجف آباد شهید رجایی گلدشت نجف آباد حضرت رسول اکرم (ص) فریدونشهر صاحب الزمان شهرضا حضرت سجاد شهرضا سیدالشهدای سمیرم سانتر جراحی نقوی کاشان سانتر روانپزشکی کارگرنژاد کاشان میلادکاشان سانتر زنان و زایمان شبیه خوانی کاشان ساختمان (مرکز ) امام علی از مجتمع بیمارستانی شهید دکتر بهشتی شهید بهشتی کاشان سانتر چشم و ENT متینی کاشان سیدالشهداء آران و بیدگل سانتر زنان و زایمان شهید رجایی آران و بیدگل خاتم الانبیا نطنز امام حسین(ع) گلپایگان فاطمیه خوانسار ۹۶ تختخوابی آران و بیدگل شهید یغمایی چادگان میلاد اصفهان بیمارستان جم بیمارستان زینب ورزنه( شرق اصفهان) بیمارستان دکتر کریمی بهارستان شبکه بویین میاندشت ۴۴ تختخوابی ثامن شفا (کلیشاد و سودرجان) کلینیک های ویژه دانشگاه علوم پزشکی اصفهان بیمارستان آیت الله صدوقی اصفهان بوعلی زاهدان بیماران خاص حضرت علی اصغر (ع) زاهدان نبی اکرم (ص) زاهدان امام خمینی خاش (بیمارستان) ۲۲ بهمن نیکشهر خاتم الانبیاء (ص) زاهدان بیمارستان فوق تخصصی چشم پزشکی الزهرا زاهدان علی ابن ابیطالب (ع )زاهدان تامین اجتماعی زاهدان مرکزآموزشی تحقیقاتی ودرمانی روانپزشکی بهاران زاهدان امام خمینی زابل امیرالمومنین علی (ع) زابل سیدالشهداء(ع) زهک امام خمینی(ره)خاش ایران ایرانشهر خاتم الانبیاء (ص )ایرانشهر ۱۷ شهریور ایرانشهر (زایشگاه ) رازی سراوان سینا چابهار امام علی (ع) چابهار بی نام کنارک ولایت سرباز هامون (تامین اجتماعی) پیامبر اعظم(ص) بیمارستان شهداء هیرمند کلینیک ویژه عدالت دانشگاه ام لیلا (غیردولتی) امام رضا(ع) (غیردولتی) مجتمع درمانی پیامبر اعظم (ص)(بیمارستان شهید محمدی) خلیج فارس کودکان صاحب الزمان(عج) خاتم الانبیا (ص) سید الشهدا شهدا عبدالباقی نیاپور فارابی بقیه الله الاعظم (عج) رستمانی فاطمه الزهرا (س) امام علی (ع) امام سجاد (ع) کیش حضرت ابوالفضل (ع) شهید گنجی ( ۱۷ شهریور) بیمارستان قائم بوشهر بیمارستان امام هادی دیر امیرالمومنین (ع) نهاجا بوشهر سلمان فارسی (تامین اجتماعی بوشهر) سوانح و سوختگی شهرستان گناوه امیرالمومنین گناوه بیمارستان زینبیه خورموج خلیج فارس خارک-بوشهر تخصصی زنان و زایمان مهر برازجان امام خمینی کنگان توحید جم تک تخصصی قلب بوشهر شهدای خلیج فارس بوشهر امام حسین(ع)اهرم خاتم الانبیاء نداجا بوشهر ۳۲ تختخوابی نبی اکرم عسلویه بقیه الله الاعظم(عج) دیلم بنت الهدی بوشهر امیرالمومنین اهواز شهدا ی هندیجان کلینیک ویژه گنجویان کلینیک ویژه افشار مادر رامهرمز سلامت اهواز رازی اهواز آیت اله طالقانی اهواز گلستان اهواز مرکز آموزشی درمانی امام خمینی (ره) اهواز فریده بهبهانی بهبهان شهید چمران دشت آزادگان شفا -مرکز اموزشی درمانی شفا اهواز روانپزشکی بوستان اهواز شهید بقایی اهواز امیر کبیر اهواز آیت الله کرمی اهواز اپادانااهواز ۵۷۸ ارتش اهواز ابوذر اهواز بزرگ نفت اهواز مهر اهواز آریا اهواز اروند اهواز فاطمه الزهرا(س) اهواز سینا اهواز آیت الله طالقانی آبادان شهید بهشتی آبادان امام خمینی (ره) صنعت نفت آبادان ۱۷ شهریور آبادان مصطفی خمینی بهبهان دکتر شهیدزاده بهبهان شهیدایرانپور امیدیه حاجیه نرگس معرفی ماهشهر صنایع پتروشیمی ماهشهر زایشگاه راه زینب (س)بندرامام خمینی (ماهشهر) اشرفی اصفهانی آغاجاری (بهبهان) امام رضا امیدیه امام خمینی رامهرمز شهدا ایذه شهید طبا طبا ئی باغملک ولی عصر(عج )خرمشهر شهید معرفی زاده شادگان خاتم الانبیاء (ص)شوشتر"
    },
    {
      "id": "zagros-wall-of-honor-5",
      "section": "csr",
      "url": {
        "fa": "/zagros-names/4-mix/",
        "en": "/csr/",
        "ar": "/csr/"
      },
      "text": {
        "fa": "اسامی بیمارستان‌ها و مراکز درمانی ثبت‌شده در «دیوار افتخار پویش نجات زاگرس» آبادیس (بخش 5 از مراکز اهدای نهال بلوط — صفحه /zagros-names/4-mix/ و /csr/):\nالهادی شوشتر، پایگاه چهارم شکاری دزفول، ۵۸۰ ارتش دزفول، دکتر گنجویان دزفول، آیت الله نبوی دزفول، نظام مافی شوش، امام علی (ع) اندیمشک، امام خمنی شرکت نفت مسجدسلیمان، ۲۲ بهمن مسجد سلیمان، امید لالی، شفا مسجد سلیمان، شهداء شوشتر، رسول اکرم رامشیر، شهدای هندیجان، کلینیک ویژه نظام مافی، امام موسی کاظم (ع)ماهشهر، ۱۰۰ تختخوابی رامهرمز، کارون، کلینیک ویژه نگین ۱، بیمارستان خصوصی شفا، تخصصی زنان باختر خرم آباد، شجاع خرم آباد، ایران خرم آباد، بیمارستان ۵۲۵ منطقه ای ارتش خرم آباد، بیمارستان نرگس دورود، بیمارستان شهید آیت الله مدنی خرم آباد، اعصاب و روان پل کرگانه خرم آباد، شهدای عشایر خرم آباد، حضرت ابو الفضل العباس(ع)خرم آباد، بیمارستان توحید خرم آباد، زنان و زایمان خیریه حاج کریم عسلی خرم آباد، بیمارستان تامین اجتماعی خرم آباد، ابن سینادلفان (نورآباد)، بیمارستان امام خمینی ره کوهدشت، امام خمینی (ره)پلدختر، امام جعفر صادق (ع) الیگودرز، امام علی (ع) ازنا، بیمارستان شهدای هفتم تیر دورود (مجتمع هفتم تیر وسید مصطفی خمینی)، سید مصطفی خمینی دورود(با شهدای هفتم تیر ادغام شده)، امام خمینی سپید دشت، امام خمینی سلسله(الشتر)، شهید دکتر چمران بروجرد، امام خمینی بروجرد، بیمارستان کوثر بروجرد، شهید سید فخرالدین رحیمی، بیمارستان آیت الله بروجردی، شهید علیرضا ولیان، بیمارستان فوق تخصصی شهید رحیمی، بیمارستان ۹۶ تختخوابی مهرگان، جایگزین عشایر، کلینیک ویژه نگین ۲، کلینیک ویژه بعثت، امام خمینی (ره) دوره چگنی، امام خمینی کرج، قائم (عج) کرج، مرکز آموزشی درمانی شهید آیت اله مدنی، کسری کرج، البرز کرج، کمالی، حضرت علی (ع)، بیمارستان شهید محمد جواد باهنر کرج، دکترعلی شریعتی، شهیدرجائی، امام حسن مجتبی (ع)، امام جعفر صادق (ع)، بیمارستان ثارالله، تخت جمشید، کلینیک ویژه تخصصی عصر دانشگاه، مرکز درمان بستر شهید البرزی طالقان، بیمارستان امام حسین محمد شهر کرج، شهید دکتر بهشتی کرمانشاه، امام رضا (ع) کرمانشاه، شهدا کرمانشاه، امام حسین (ع) کرمانشاه، رازی کرمانشاه، ۵۲۰ کرمانشاه، شهداء هرسین، امام خمینی (ره) سنقر، بیمارستان شهدا سرپل ذهاب، امام علی (ع) – کرمانشاه، بیمارستان آیت الله طالقانی، حضرت معصومه (س) کرمانشاه، بیمارستان بیستون کرمانشاه، امام خمینی (ره) کرمانشاه، شهید فهمیده کرمانشاه، معتضدی کرمانشاه، سجاد کرمانشاه، سینا کرمانشاه، چهارمین شهید محراب کرمانشاه، بیمارستان فارابی کرمانشاه، شهید چمران کنگاور، دکتر معاون صحنه، امام خمینی (ره) اسلام آباد غرب، حضرت ابوالفضل العباس(ع) قصرشیرین، الزهراء (س) گیلان غرب، قدس پاوه، حضرت رسول (ص) جوانرود، مرکز آموزشی درمانی فوق تخصصی دکتر محمد کرمانشاهی، کلینیک ویژه مادر، کلینیک فوق تخصصی دانشگاه(مهدیه۱)، کلینیک ویژه دانشگاه مهدیه ۲(هلال احمر)، بیمارستان مهر، بیمارستان آیت اله بهاری، بیمارستان اكباتان، بیمارستان امام حسن (ع)، بیمارستان بعثت همدان، بیمارستان بهشتی دانشگاهی، بیمارستان بوعلی، بیمارستان آتیه، بیمارستان دکتر غرضی، بیمارستان امام رضا كبودراهنگ، بیمارستان شهید حیدری نهاوند، بیمارستان ولیعصررزن، بیمارستان فرشچیان، بیمارستان نیروهای مسلح نزاجا  557 ارتش، بیمارستان علیمرادیان نهاوند، بیمارستان ولیعصر تویسركان، بیمارستان فاطمیه، بیمارستان امیر المومنین، بیمارستان خیریه شهید مطهری، بیمارستان مهرگان، بیمارستان شهداء آبیک، بیمارستان شفاء تاکستان، بیمارستان ولایت قزوین، بیمارستان تخصصی ولیعصر، بیمارستان تامین اجتماعی امیرالمومنین تاکستان، بیمارستان امیرالمومنین(ع)بوئین زهرا، بیمارستان خیریه رحیمیان البرز، بیمارستان 22 بهمن قزوین، بیمارستان تخصصی اطفال قدس قزوین، بیمارستان آیت الله گلپایگانی قم، بیمارستان امام رضا تامین اجتماعی قم، بیمارستان حضرت علی ابن ابیطالب (ع) قم، بیمارستان حضرت ولی عصر (عج) قم، مرکز آموزشی درمانی کامکار - عرب نیا قم، مرکز آموزشی درمانی نکویی- هدایتی -فرقانی قم، مرکز آموزشی درمانی شهید بهشتی قم، مرکز آموزشی درمانی ایزدی قم، مرکز آموزشی درمانی حضرت فاطمه معصومه (س) قم، بیمارستان امیرالمومنین اراک، بیمارستان امام خمینی اراک، بیمارستان امام خمینی محلات، بیمارستان سینا، بیمارستان قدس، بیمارستان ولیعصر، بیمارستان آیت الله خوانساری اراک، بیمارستان حضرت فاطمه(س) ساوه، بیمارستان تامین اجتماعی شازند، بیمارستان امام سجاد (ع) آشتیان، بیمارستان والفجر تفرش، بیمارستان شهدای آسیابک- زرندیه، دکتر مجیبیان، بیمارستان شهید بهشتی تفت، بیمارستان فاطمه الزهرا، مادر، مرتاض، سیدالشهدا، بیمارستان شهید صدوقی یزد، بیمارستان شهدای محراب (سوانح سوختگی) یزد، بیمارستان سیدرضا شاه ولی یزد، بیمارستان شهید رهنمون یزد، بیمارستان موقوفه گودرز یزد، بیمارستان شهدای کارگر یزد، بیمارستان بهمن یزد، بیمارستان افشار یزد، بیمارستان شهداء دهگلان، بیمارستان صلاح الدین ایوبی بانه، بیمارستان تامین اجتماعی سقز، بیمارستان تامین اجتماعی سننددج، بیمارستان امام خمینی (ره) سقز، بیمارستان بوعلی مریوان، بیمارستان فجر مریوان، بیمارستان شهید بهشتی قروه، بیمارستان امام حسین(ع)بیجار، بیمارستان امام خمینی (ره ) دیواندره، بیمارستان امام خمینی (ره) ایلام، بیمارستان شهید مصطفی خمینی ایلام، بیمارستان آیت الله طالقانی ایلام، بیمارستان حضرت قائم (عج) ایلام، بیمارستان شهدای دهلران، بیمارستان حضرت رسول اکرم (ص) آبدانان، بیمارستان ولیعصر (عج)دره شهر، بیمارستان امام علی (ع) شیروان چرداول، کلینیک تخصصی چهره نگار، کلینیک زیبایی پری سیما، کلینیک دکتر آرش نجف بیگی، کلینیک پوست و مو آوینا، کلینیک زیبایی دکتر شاهین بهجو، کلینیک زیبایی مرسی، کلینیک تخصصی دکتر رادمنش، کلینیک زیبایی کیمیا، کلینیک گدن رویال، کلینیک تصویر جوانی، کلینیک زیبایی سمیرا کرباسیون، کلینیک زیبایی دکتر مهناز جمالی پور، کلینیک زیبایی دکتر آناهیتا والی، کلینیک زیبایی دکتر شعله فلاحت پیشه، کلینیک زیبایی آتریسا، کلینیک زیبایی یاس، کلینیک زیبایی دکتر مهدی سبکتکین، پرتال تغذیه ایرانیان، كلينيک مارينا، کلینیک کاشت مو و زیبایی جردن، کلینیک تخصصی سمر، مركز مراقبت های پوست و مو کیمیا، کلینیک پوست، مو و زیبایی سلین، کلینیک تخصصی پوست و مو پرنیان، کلینیک کاشت مو، زیبایی و لیزر ایرسا، کلینیک پوست، مو و زیبایی دیادورا، کلینیک تخصصی پوست و کاشت مو دکتر بهروز وارث، کلینیک پارسا مهر زیبایی لیزر جوانسازی لاغری کاشت مو، مرکز مراقبت های پوستی رخ افسان، مرکز مراقبت پوست تالگو طوبی، کلینیک جراحی دکتر محمد جاویدی پارسیجانی، كلينيک تخصصی و فوق تخصصی ليان، کلینیک پوست، مو و زیبایی دکتر سید حسن حسینی، کلینیک زیبایی به سیما، کلینیک فوق تخصصی پوست، مو و زیبایی ارم، مرکز تخصصی سیب سرخ، کلینیک تخصصی پوست و موی راشا، کلینیک کاشت مو، لیزر و زیبایی مدرن، پلی کلینیک دکتر هدایت حسینی(شیراز)، کلینیک زیبایی هارمونی، کلینیک تخصصی پوست و مو نیک آفرید، کلینیک زیبایی مهر آرا پرند، کلینیک زیبایی افشار، کلینیک زیبایی مامی زاده، کلینیک سِلین، دلتا لیزر، مرکز جراحی محدود نگاره"
      },
      "keywords": "دیوار افتخار زاگرس اسامی بیمارستان های پویش نجات زاگرس درخت بلوط الهادی شوشتر پایگاه چهارم شکاری دزفول ۵۸۰ ارتش دزفول دکتر گنجویان دزفول آیت الله نبوی دزفول نظام مافی شوش امام علی (ع) اندیمشک امام خمنی شرکت نفت مسجدسلیمان ۲۲ بهمن مسجد سلیمان امید لالی شفا مسجد سلیمان شهداء شوشتر رسول اکرم رامشیر شهدای هندیجان کلینیک ویژه نظام مافی امام موسی کاظم (ع)ماهشهر ۱۰۰ تختخوابی رامهرمز کارون کلینیک ویژه نگین ۱ بیمارستان خصوصی شفا تخصصی زنان باختر خرم آباد شجاع خرم آباد ایران خرم آباد بیمارستان ۵۲۵ منطقه ای ارتش خرم آباد بیمارستان نرگس دورود بیمارستان شهید آیت الله مدنی خرم آباد اعصاب و روان پل کرگانه خرم آباد شهدای عشایر خرم آباد حضرت ابو الفضل العباس(ع)خرم آباد بیمارستان توحید خرم آباد زنان و زایمان خیریه حاج کریم عسلی خرم آباد بیمارستان تامین اجتماعی خرم آباد ابن سینادلفان (نورآباد) بیمارستان امام خمینی ره کوهدشت امام خمینی (ره)پلدختر امام جعفر صادق (ع) الیگودرز امام علی (ع) ازنا بیمارستان شهدای هفتم تیر دورود (مجتمع هفتم تیر وسید مصطفی خمینی) سید مصطفی خمینی دورود(با شهدای هفتم تیر ادغام شده) امام خمینی سپید دشت امام خمینی سلسله(الشتر) شهید دکتر چمران بروجرد امام خمینی بروجرد بیمارستان کوثر بروجرد شهید سید فخرالدین رحیمی بیمارستان آیت الله بروجردی شهید علیرضا ولیان بیمارستان فوق تخصصی شهید رحیمی بیمارستان ۹۶ تختخوابی مهرگان جایگزین عشایر کلینیک ویژه نگین ۲ کلینیک ویژه بعثت امام خمینی (ره) دوره چگنی امام خمینی کرج قائم (عج) کرج مرکز آموزشی درمانی شهید آیت اله مدنی کسری کرج البرز کرج کمالی حضرت علی (ع) بیمارستان شهید محمد جواد باهنر کرج دکترعلی شریعتی شهیدرجائی امام حسن مجتبی (ع) امام جعفر صادق (ع) بیمارستان ثارالله تخت جمشید کلینیک ویژه تخصصی عصر دانشگاه مرکز درمان بستر شهید البرزی طالقان بیمارستان امام حسین محمد شهر کرج شهید دکتر بهشتی کرمانشاه امام رضا (ع) کرمانشاه شهدا کرمانشاه امام حسین (ع) کرمانشاه رازی کرمانشاه ۵۲۰ کرمانشاه شهداء هرسین امام خمینی (ره) سنقر بیمارستان شهدا سرپل ذهاب امام علی (ع) – کرمانشاه بیمارستان آیت الله طالقانی حضرت معصومه (س) کرمانشاه بیمارستان بیستون کرمانشاه امام خمینی (ره) کرمانشاه شهید فهمیده کرمانشاه معتضدی کرمانشاه سجاد کرمانشاه سینا کرمانشاه چهارمین شهید محراب کرمانشاه بیمارستان فارابی کرمانشاه شهید چمران کنگاور دکتر معاون صحنه امام خمینی (ره) اسلام آباد غرب حضرت ابوالفضل العباس(ع) قصرشیرین الزهراء (س) گیلان غرب قدس پاوه حضرت رسول (ص) جوانرود مرکز آموزشی درمانی فوق تخصصی دکتر محمد کرمانشاهی کلینیک ویژه مادر کلینیک فوق تخصصی دانشگاه(مهدیه۱) کلینیک ویژه دانشگاه مهدیه ۲(هلال احمر) بیمارستان مهر بیمارستان آیت اله بهاری بیمارستان اكباتان بیمارستان امام حسن (ع) بیمارستان بعثت همدان بیمارستان بهشتی دانشگاهی بیمارستان بوعلی بیمارستان آتیه بیمارستان دکتر غرضی بیمارستان امام رضا كبودراهنگ بیمارستان شهید حیدری نهاوند بیمارستان ولیعصررزن بیمارستان فرشچیان بیمارستان نیروهای مسلح نزاجا  557 ارتش بیمارستان علیمرادیان نهاوند بیمارستان ولیعصر تویسركان بیمارستان فاطمیه بیمارستان امیر المومنین بیمارستان خیریه شهید مطهری بیمارستان مهرگان بیمارستان شهداء آبیک بیمارستان شفاء تاکستان بیمارستان ولایت قزوین بیمارستان تخصصی ولیعصر بیمارستان تامین اجتماعی امیرالمومنین تاکستان بیمارستان امیرالمومنین(ع)بوئین زهرا بیمارستان خیریه رحیمیان البرز بیمارستان 22 بهمن قزوین بیمارستان تخصصی اطفال قدس قزوین بیمارستان آیت الله گلپایگانی قم بیمارستان امام رضا تامین اجتماعی قم بیمارستان حضرت علی ابن ابیطالب (ع) قم بیمارستان حضرت ولی عصر (عج) قم مرکز آموزشی درمانی کامکار - عرب نیا قم مرکز آموزشی درمانی نکویی- هدایتی -فرقانی قم مرکز آموزشی درمانی شهید بهشتی قم مرکز آموزشی درمانی ایزدی قم مرکز آموزشی درمانی حضرت فاطمه معصومه (س) قم بیمارستان امیرالمومنین اراک بیمارستان امام خمینی اراک بیمارستان امام خمینی محلات بیمارستان سینا بیمارستان قدس بیمارستان ولیعصر بیمارستان آیت الله خوانساری اراک بیمارستان حضرت فاطمه(س) ساوه بیمارستان تامین اجتماعی شازند بیمارستان امام سجاد (ع) آشتیان بیمارستان والفجر تفرش بیمارستان شهدای آسیابک- زرندیه دکتر مجیبیان بیمارستان شهید بهشتی تفت بیمارستان فاطمه الزهرا مادر مرتاض سیدالشهدا بیمارستان شهید صدوقی یزد بیمارستان شهدای محراب (سوانح سوختگی) یزد بیمارستان سیدرضا شاه ولی یزد بیمارستان شهید رهنمون یزد بیمارستان موقوفه گودرز یزد بیمارستان شهدای کارگر یزد بیمارستان بهمن یزد بیمارستان افشار یزد بیمارستان شهداء دهگلان بیمارستان صلاح الدین ایوبی بانه بیمارستان تامین اجتماعی سقز بیمارستان تامین اجتماعی سننددج بیمارستان امام خمینی (ره) سقز بیمارستان بوعلی مریوان بیمارستان فجر مریوان بیمارستان شهید بهشتی قروه بیمارستان امام حسین(ع)بیجار بیمارستان امام خمینی (ره ) دیواندره بیمارستان امام خمینی (ره) ایلام بیمارستان شهید مصطفی خمینی ایلام بیمارستان آیت الله طالقانی ایلام بیمارستان حضرت قائم (عج) ایلام بیمارستان شهدای دهلران بیمارستان حضرت رسول اکرم (ص) آبدانان بیمارستان ولیعصر (عج)دره شهر بیمارستان امام علی (ع) شیروان چرداول کلینیک تخصصی چهره نگار کلینیک زیبایی پری سیما کلینیک دکتر آرش نجف بیگی کلینیک پوست و مو آوینا کلینیک زیبایی دکتر شاهین بهجو کلینیک زیبایی مرسی کلینیک تخصصی دکتر رادمنش کلینیک زیبایی کیمیا کلینیک گدن رویال کلینیک تصویر جوانی کلینیک زیبایی سمیرا کرباسیون کلینیک زیبایی دکتر مهناز جمالی پور کلینیک زیبایی دکتر آناهیتا والی کلینیک زیبایی دکتر شعله فلاحت پیشه کلینیک زیبایی آتریسا کلینیک زیبایی یاس کلینیک زیبایی دکتر مهدی سبکتکین پرتال تغذیه ایرانیان كلينيک مارينا کلینیک کاشت مو و زیبایی جردن کلینیک تخصصی سمر مركز مراقبت های پوست و مو کیمیا کلینیک پوست، مو و زیبایی سلین کلینیک تخصصی پوست و مو پرنیان کلینیک کاشت مو، زیبایی و لیزر ایرسا کلینیک پوست، مو و زیبایی دیادورا کلینیک تخصصی پوست و کاشت مو دکتر بهروز وارث کلینیک پارسا مهر زیبایی لیزر جوانسازی لاغری کاشت مو مرکز مراقبت های پوستی رخ افسان مرکز مراقبت پوست تالگو طوبی کلینیک جراحی دکتر محمد جاویدی پارسیجانی كلينيک تخصصی و فوق تخصصی ليان کلینیک پوست، مو و زیبایی دکتر سید حسن حسینی کلینیک زیبایی به سیما کلینیک فوق تخصصی پوست، مو و زیبایی ارم مرکز تخصصی سیب سرخ کلینیک تخصصی پوست و موی راشا کلینیک کاشت مو، لیزر و زیبایی مدرن پلی کلینیک دکتر هدایت حسینی(شیراز) کلینیک زیبایی هارمونی کلینیک تخصصی پوست و مو نیک آفرید کلینیک زیبایی مهر آرا پرند کلینیک زیبایی افشار کلینیک زیبایی مامی زاده کلینیک سِلین دلتا لیزر مرکز جراحی محدود نگاره"
    },
    {
      "id": "zagros-wall-of-honor-6",
      "section": "csr",
      "url": {
        "fa": "/zagros-names/4-mix/",
        "en": "/csr/",
        "ar": "/csr/"
      },
      "text": {
        "fa": "اسامی بیمارستان‌ها و مراکز درمانی ثبت‌شده در «دیوار افتخار پویش نجات زاگرس» آبادیس (بخش 6 از مراکز اهدای نهال بلوط — صفحه /zagros-names/4-mix/ و /csr/):\nمرکز جراحی محدود و سرپائی صحت، مرکز جراحی کاملیا، مرکز جراحی پارسیان کاشان، مرکز جراحی کسری اصفهان، مرکز جراحی محدود بهار، مرکز جراحی آلفا، مرکز جراحی شایان، مرکز جراحی گاندی، مرکز جراحی نیاوران، مرکز جراحی شقایق، مرکز جراحی ابن سینا، جراحی محدود وسرپائی ودرمان ناباروری رویان، مرکز جراحی محدود جوادالائمه، مرکز جراحی محدود فرهنگیان، مرکزجراحی محدودوسرپائی شقایق، ناباروی ابن سینا، نیمه شعبان، هلال ایران، مرکز جراحی محدود ۱۲امام، مرکز جراحی محدود پارک، مرکز جراحی محدود نیمه شعبان، مرکزجراحی محدود ستاریان، مرکزجراحی محدود آذین، مرکزجراحی محدود نظریان، مرکز جراحی فاطمه الزهرا استان یزد، بیمارستان شهید آیت اله مدنی(شرکت صادقین طب پارت)، شرکت تجهیز دارو زنوزی (بیمارستان امام زین العابدین کربلا)، شرکت پرگاس آرمان سلامت(بیمارستان شهید رجایی کرج)، شرکت پرگاس آرمان سلامت (بیمارستان کمالی کرج)، شرکت فردوس درمان تهران ( بیمارستان فرمانیه)، بیمارستان پارسا، بیمارستان امام سجاد(ع)فراجا، بیمارستان کمالی کرج (مرکز بهداشت کرج)، مجموعه پزشکی سلامت مدیکو، شرکت پرتو روشن (بیمارستان تندیس)، شرکت امید بخشان حیات(بیمارستان فرهیختگان)، مرکز جراحی محدود و سرپایی بهار، بیمارستان  توحید (خرم آباد )، شقایق فتح ( مرکز جراحی محدود شقایق)، داروخانه بیمارستان تندیس، شرکت پرشیا طب روز ( مرکز جراحی شایان )، شرکت سهند طب نیکان، شرکت سلامت ایده نیکان، شرکت سنجش سلامت عرفان (عرفان سلامت)، شرکت رهاورد سلامت لواسان(بیمارستان مهر آیین لواسان)، قائم، صدیقه زهرا، عدل، مهر پرند، مرکز سرطان فاطمه هاشمی، مام، مهدی کلینیک، برکت، مرکز جراحی نسیم، شرکت هلال فارمد(تهران)، داروخانه بیمارستان آسیا(دکتر عبداللطیف خلیلی جهرمی )، مطب جناب آقای دکتر حسین بهنیا، محیا کاوش ایرانیان، شرکت فرحان تجهیز گستر، شرکت آوان بیوتک، کلینیک تخصصی پوست و مو دکتر میر حاجی (آقای علی کوشکی)، مطب دکتر حسین رسولی نوذری(زخم)، کلینیک پوست و مو دکتر عزت اله علیخانی، کلینیک پوست و مو آقای دکتر رضا عبایی، مطب دکتر پارسا بهنیا، شرکت مهندسی پزشکی فنون طب فرتاک، آقای دهقان(مطب دندانپزشکی دکتر میرزایی)، شرکت اوشن کاسپین(درمانگاه پتروشیمی جم )، شرکت الین تجهیز فرداد گستر، کلینیک زیبایی پرند، مرکز جراحی پیروز، بیمارستان سید الشهدا بازار، بیمارستان امید تهران، بیمارستان سلامت فردا، بیمارستان ثارالله کرج، مرکز جراحی آرمان سیستم آتی نگر، مرکز جراحی شیخ بهایی، کلینیک شیان، بیمارستان اعصاب و روان ایرانیان، مرکز جراحی سهروردی، دارالشفای کوثر، مرکز جراحی تندیس شهریار"
      },
      "keywords": "دیوار افتخار زاگرس اسامی بیمارستان های پویش نجات زاگرس درخت بلوط مرکز جراحی محدود و سرپائی صحت مرکز جراحی کاملیا مرکز جراحی پارسیان کاشان مرکز جراحی کسری اصفهان مرکز جراحی محدود بهار مرکز جراحی آلفا مرکز جراحی شایان مرکز جراحی گاندی مرکز جراحی نیاوران مرکز جراحی شقایق مرکز جراحی ابن سینا جراحی محدود وسرپائی ودرمان ناباروری رویان مرکز جراحی محدود جوادالائمه مرکز جراحی محدود فرهنگیان مرکزجراحی محدودوسرپائی شقایق ناباروی ابن سینا نیمه شعبان هلال ایران مرکز جراحی محدود ۱۲امام مرکز جراحی محدود پارک مرکز جراحی محدود نیمه شعبان مرکزجراحی محدود ستاریان مرکزجراحی محدود آذین مرکزجراحی محدود نظریان مرکز جراحی فاطمه الزهرا استان یزد بیمارستان شهید آیت اله مدنی(شرکت صادقین طب پارت) شرکت تجهیز دارو زنوزی (بیمارستان امام زین العابدین کربلا) شرکت پرگاس آرمان سلامت(بیمارستان شهید رجایی کرج) شرکت پرگاس آرمان سلامت (بیمارستان کمالی کرج) شرکت فردوس درمان تهران ( بیمارستان فرمانیه) بیمارستان پارسا بیمارستان امام سجاد(ع)فراجا بیمارستان کمالی کرج (مرکز بهداشت کرج) مجموعه پزشکی سلامت مدیکو شرکت پرتو روشن (بیمارستان تندیس) شرکت امید بخشان حیات(بیمارستان فرهیختگان) مرکز جراحی محدود و سرپایی بهار بیمارستان  توحید (خرم آباد ) شقایق فتح ( مرکز جراحی محدود شقایق) داروخانه بیمارستان تندیس شرکت پرشیا طب روز ( مرکز جراحی شایان ) شرکت سهند طب نیکان شرکت سلامت ایده نیکان شرکت سنجش سلامت عرفان (عرفان سلامت) شرکت رهاورد سلامت لواسان(بیمارستان مهر آیین لواسان) قائم صدیقه زهرا عدل مهر پرند مرکز سرطان فاطمه هاشمی مام مهدی کلینیک برکت مرکز جراحی نسیم شرکت هلال فارمد(تهران) داروخانه بیمارستان آسیا(دکتر عبداللطیف خلیلی جهرمی ) مطب جناب آقای دکتر حسین بهنیا محیا کاوش ایرانیان شرکت فرحان تجهیز گستر شرکت آوان بیوتک کلینیک تخصصی پوست و مو دکتر میر حاجی (آقای علی کوشکی) مطب دکتر حسین رسولی نوذری(زخم) کلینیک پوست و مو دکتر عزت اله علیخانی کلینیک پوست و مو آقای دکتر رضا عبایی مطب دکتر پارسا بهنیا شرکت مهندسی پزشکی فنون طب فرتاک آقای دهقان(مطب دندانپزشکی دکتر میرزایی) شرکت اوشن کاسپین(درمانگاه پتروشیمی جم ) شرکت الین تجهیز فرداد گستر کلینیک زیبایی پرند مرکز جراحی پیروز بیمارستان سید الشهدا بازار بیمارستان امید تهران بیمارستان سلامت فردا بیمارستان ثارالله کرج مرکز جراحی آرمان سیستم آتی نگر مرکز جراحی شیخ بهایی کلینیک شیان بیمارستان اعصاب و روان ایرانیان مرکز جراحی سهروردی دارالشفای کوثر مرکز جراحی تندیس شهریار"
    },
    {
      "id": "news-item-1001",
      "section": "news",
      "url": {
        "fa": "/news/1001/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش تصویری از حضور آبادیس در ایران هلث 1398 (/news/1001/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش تصویری از حضور آبادیس در ایران هلث 1398\nگزارش تصویری از حضور آبادیس در ایران هلث 1398\nخبر\n۲۰ خرداد ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nبیست و دومین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ 19 الی 22 خرداد ماه سال 1398 از ساعت 10 الی 18 برگزار گردید و بیش از 20000 نفر از این نمایشگاه بازدید به عمل آوردند.\nگزارش تصویری از روز اول حضور\nشرکت مخازن طبی آبادیس\nتاریخ انتشار: ۲۰ خرداد ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۴ خرداد ۱۳۹۸\nمصاحبه تیم آبادیس در ایران هلث ۹۸\nمدیریت مخازن طبی آبادیس از زحمات تمامی همکاران خود در ایام نمایشگاه کمال تشکر و قدردانی را دارد. امید است این تیم با اهداف خود موفقیت های بیشتری را برای اعتلا و ارتقای صنعت تجهیزات پزشکی کشو…\nادامه مطلب ←\n۱۹ خرداد ۱۳۹۸\nرونمایی از فیکسر لوله تراشه آبادیس\nمحصول جدید آبادیس با عنوان فیکسر لوله تراشه در اولین روز از بیست و دومین نمایشگاه بین المللی تجهیزات پزشکی داروئی و آزمایشگاهی رونمایی گردید و موردتوجه بازدیدکنندگان قرار گرفت.\nادامه مطلب ←\n۲۴ مرداد ۱۳۹۷\nگزارش کنگره کنترل عفونت ۱۳۹۷\nهشتمین کنگره تخصصی و دومین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی در تاریخ ۲۱ و ۲۲ مرداد سال ۱۳۹۷، از ساعت ۸ صبح الی ۶ بعد از ظهر در سالن همایش های رازی‌ توسط دان…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار گزارش تصویری از حضور آبادیس در ایران هلث 1398"
    },
    {
      "id": "news-item-10182",
      "section": "news",
      "url": {
        "fa": "/news/10182/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: شرکت مخازن طبی آبادیس دانش بنیان شد! (/news/10182/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› شرکت مخازن طبی آبادیس دانش بنیان شد!\nشرکت مخازن طبی آبادیس دانش بنیان شد!\nخبر\n۴ مهر ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nشرکت مخازن طبی آبادیس\nفعال در حوزه کنترل عفونت بیمارستانی و بزرگترین تولید کننده\nکیسه ساکشن یکبار مصرف\nدر ایران با لطف و عنایت خداوند و تلاش های شبانه روزی\nمجموعه آبادیس\nاز جمله شرکت های دانش بنیان در حوزه تجهیزات پزشکی گردیده است.\nآبادیس\nبه عنوان جوانترین شرکت فعال در حوزه تجهیزات پزشکی امید دارد در این راه قدم‌های بزرگتری را در ارتقای محصولات دانش بنیان این صنعت بردارد.\nتاریخ انتشار: ۴ مهر ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۴ مهر ۱۴۰۱\nحضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401\nهجدهمین نمایشگاه بین المللی تخصصی پزشکی ایران-تبریز با حضور بیش از 130 غرفه و 80 تولید کننده تخصصی فعال در حوزه (تجهیزات پزشکی، دندانپزشکی، دارویی و آزمایشگاهی تبریز) از تاریخ بیست و پنجم مر…\nادامه مطلب ←\n۱۸ خرداد ۱۴۰۱\nگزارش نمایشگاه ایران هلث 1401\nبیست و سومین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ ۳ الی ۶ خرداد ماه از ساعت ۹ الی ۱۶ برگزار گر…\nادامه مطلب ←\n۱۱ خرداد ۱۴۰۱"
      },
      "keywords": "خبر اخبار شرکت مخازن طبی آبادیس دانش بنیان شد!"
    },
    {
      "id": "news-item-10187",
      "section": "news",
      "url": {
        "fa": "/news/10187/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401 (/news/10187/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401\nحضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401\nخبر\n۴ مهر ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nهجدهمین نمایشگاه بین المللی تخصصی پزشکی ایران-تبریز با حضور بیش از 130 غرفه و 80 تولید کننده تخصصی فعال در حوزه (تجهیزات پزشکی، دندانپزشکی، دارویی و آزمایشگاهی تبریز) از تاریخ بیست و پنجم مرداد الی بیست و هشتم مرداد ماه ۱۴۰۱ از ساعت ۱۱ الی ۱۸ در سالن های پروین اعتصامی و آذربایجان برگزار گردید.\nشرکت تجهیزات پزشکی نیک طب\nنماینده محترم استان آذربایجان شرقی\nشرکت مخازن طبی آبادیس\nدر این نمایشگاه و در غرفه 144-142 نیز حضور به عمل رسانید.\nتاریخ انتشار: ۴ مهر ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۵ مهر ۱۴۰۱\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران(ISOMEE) مجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران که یکی از تشکل‌های تجهیزات پزشکی ایر…\nادامه مطلب ←\n۴ مهر ۱۴۰۱\nشرکت مخازن طبی آبادیس دانش بنیان شد!\nشرکت مخازن طبی آبادیس فعال در حوزه کنترل عفونت بیمارستانی و بزرگترین تولید کننده کیسه ساکشن یکبار مصرف در ایران با لطف و عنایت خداوند و تلاش های شبانه روزی مجموعه آبادیس از جمله شرکت های دان…\nادامه مطلب ←\n۱۸ خرداد ۱۴۰۱\nگزارش نمایشگاه ایران هلث 1401\nبیست و سومین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ ۳ الی ۶ خرداد ماه از ساعت ۹ الی ۱۶ برگزار گر…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار حضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401"
    },
    {
      "id": "news-item-1022",
      "section": "news",
      "url": {
        "fa": "/news/1022/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه تیم آبادیس در ایران هلث ۹۸ (/news/1022/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه تیم آبادیس در ایران هلث ۹۸\nمصاحبه تیم آبادیس در ایران هلث ۹۸\nخبر\n۲۴ خرداد ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nمدیریت\nمخازن طبی آبادیس\nاز زحمات تمامی همکاران خود در ایام نمایشگاه کمال تشکر و قدردانی را دارد. امید است این تیم با اهداف خود موفقیت های بیشتری را برای اعتلا و ارتقای صنعت تجهیزات پزشکی کشور بردارد.\nتاریخ انتشار: ۲۴ خرداد ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۳۰ خرداد ۱۳۹۸\nمصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸\nبازتاب خبری حضور مخازن طبی آبادیس در نمایشگاه ایران هلث ۹۸ در رادیو ایران-برنامه رهاورد. با رونمایی از فیکسر لوله تراشه و افتتاح طرح صندوق ایده های آبادیس\nادامه مطلب ←\n۲۰ خرداد ۱۳۹۸\nگزارش تصویری از حضور آبادیس در ایران هلث 1398\nبیست و دومین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ 19 الی 22 خرداد ماه سال 1398 از ساعت 10 الی …\nادامه مطلب ←\n۱۹ خرداد ۱۳۹۸\nرونمایی از فیکسر لوله تراشه آبادیس\nمحصول جدید آبادیس با عنوان فیکسر لوله تراشه در اولین روز از بیست و دومین نمایشگاه بین المللی تجهیزات پزشکی داروئی و آزمایشگاهی رونمایی گردید و موردتوجه بازدیدکنندگان قرار گرفت.\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار مصاحبه تیم آبادیس در ایران هلث ۹۸"
    },
    {
      "id": "news-item-1029",
      "section": "news",
      "url": {
        "fa": "/news/1029/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸ (/news/1029/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸\nمصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸\nخبر\n۳۰ خرداد ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nبازتاب خبری حضور\nمخازن طبی آبادیس\nدر نمایشگاه ایران هلث ۹۸ در رادیو ایران-برنامه رهاورد. با رونمایی از\nفیکسر لوله تراشه\nو افتتاح طرح صندوق ایده های آبادیس\nhttps://abadis-med.com/wp-content/uploads/2019/06/Voice.mp4\nتاریخ انتشار: ۳۰ خرداد ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲ تیر ۱۳۹۸\nبازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398\nدر این گزارش، مدیرنس بیست و دومین نمایشگاه بین المللی ایران هلث که در خرداد 1398 برگزار شده را پوشش میدهد. در این گزارش مدیرنس با مدیران شرکت مخازن طبی آبادیس در غرفه آبادیس مصاحبه می‌کند؛ و…\nادامه مطلب ←\n۲۴ خرداد ۱۳۹۸\nمصاحبه تیم آبادیس در ایران هلث ۹۸\nمدیریت مخازن طبی آبادیس از زحمات تمامی همکاران خود در ایام نمایشگاه کمال تشکر و قدردانی را دارد. امید است این تیم با اهداف خود موفقیت های بیشتری را برای اعتلا و ارتقای صنعت تجهیزات پزشکی کشو…\nادامه مطلب ←\n۲۰ خرداد ۱۳۹۸\nگزارش تصویری از حضور آبادیس در ایران هلث 1398\nبیست و دومین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ 19 الی 22 خرداد ماه سال 1398 از ساعت 10 الی …\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار مصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸"
    },
    {
      "id": "news-item-1036",
      "section": "news",
      "url": {
        "fa": "/news/1036/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: بازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398 (/news/1036/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› بازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398\nبازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398\nخبر\n۲ تیر ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nدر این گزارش، مدیرنس بیست و دومین نمایشگاه بین المللی ایران هلث که در خرداد 1398 برگزار شده را پوشش میدهد. در این گزارش مدیرنس با مدیران\nشرکت مخازن طبی آبادیس\nدر غرفه آبادیس مصاحبه می‌کند؛ و مدیران آبادیس از تاریخچه و\nمحصولات\nجدیدشان در ایران هلث ۱۳۹۸ توضیح می‌دهند.\nتاریخ انتشار: ۲ تیر ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۴ تیر ۱۳۹۸\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک مخازن طبی آبادیس\nادامه مطلب ←\n۳۰ خرداد ۱۳۹۸\nمصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸\nبازتاب خبری حضور مخازن طبی آبادیس در نمایشگاه ایران هلث ۹۸ در رادیو ایران-برنامه رهاورد. با رونمایی از فیکسر لوله تراشه و افتتاح طرح صندوق ایده های آبادیس\nادامه مطلب ←\n۲۴ خرداد ۱۳۹۸\nمصاحبه تیم آبادیس در ایران هلث ۹۸\nمدیریت مخازن طبی آبادیس از زحمات تمامی همکاران خود در ایام نمایشگاه کمال تشکر و قدردانی را دارد. امید است این تیم با اهداف خود موفقیت های بیشتری را برای اعتلا و ارتقای صنعت تجهیزات پزشکی کشو…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار بازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398"
    },
    {
      "id": "news-item-1056",
      "section": "news",
      "url": {
        "fa": "/news/1056/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس (/news/1056/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس\nخبر\n۲۴ تیر ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک\nمخازن طبی آبادیس\nتاریخ انتشار: ۲۴ تیر ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۶ مهر ۱۳۹۸\nآبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجاری شد\nشرکت مخازن طبی آبادیس در راستای اجرای برنامه تحول دیجیتال خود، سامانه هوش تجاری (BI) را راه‌اندازی کرد و به نخستین شرکت فعال در صنعت تجهیزات پزشکی ایران تبدیل شد که فرایندهای مدیریتی و تصمیم…\nادامه مطلب ←\n۲ تیر ۱۳۹۸\nبازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398\nدر این گزارش، مدیرنس بیست و دومین نمایشگاه بین المللی ایران هلث که در خرداد 1398 برگزار شده را پوشش میدهد. در این گزارش مدیرنس با مدیران شرکت مخازن طبی آبادیس در غرفه آبادیس مصاحبه می‌کند؛ و…\nادامه مطلب ←\n۳۰ خرداد ۱۳۹۸\nمصاحبه آبادیس با رادیو ایران در ایران هلث ۹۸\nبازتاب خبری حضور مخازن طبی آبادیس در نمایشگاه ایران هلث ۹۸ در رادیو ایران-برنامه رهاورد. با رونمایی از فیکسر لوله تراشه و افتتاح طرح صندوق ایده های آبادیس\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار مصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس"
    },
    {
      "id": "news-item-10707",
      "section": "news",
      "url": {
        "fa": "/news/10707/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: رو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت (/news/10707/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› رو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت\nرو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت\nخبر\n۲۱ آبان ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nمخازن طبی آبادیس\nجهت تکمیل سبد محصول خود در حوزه کنترل عفونت بیمارستانی\nرسیور پزشکی یکبار مصرف\nرا در چرخه تولید محصولات خود قرار داده است.\nرسیور پزشکی یکبار مصرف\nظرفی مدرج، کم عمق و ظاهری کلیوی که در بیمارستان ها، مراکز درمانی و کلینیک های دندانپزشکی و زیبایی جهت موارد زیر مورد استفاده قرار می گیرد:\nنگهداری نمونه های دریافت شده از بدن بیماران برای بررسی‌های آزمایشگاهی\nنگهداری و جابه جایی ابزار های جراحی در حین عمل\nنگهداری پانسمان‌های بدن بیماران\nجهت شست و شوی ابزار های جراحی با آب استریل\nنگهداری استریل ابزار ها\nآسان تر کردن شمارش موجودی ابزارها در صورت عدم استفاده\nبرای دیدن اطلاعات بیش‌تر درباره این محصول به این\nصفحه\nمراجعه فرمایید.\nتاریخ انتشار: ۲۱ آبان ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۱ آبان ۱۴۰۱\nحضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401\nهفدمین نمایشگاه بین المللی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی مشهد با حضور 17 شرکت از استان مشهد و 51 شرکت از استان های خراسان شمالی ، خراسان جنوبی ، تهران ، یزد ، اصفهان ، تبریز در تاریخ…\nادامه مطلب ←\n۲۵ مهر ۱۴۰۱\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران(ISOMEE) مجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران که یکی از تشکل‌های تجهیزات پزشکی ایر…\nادامه مطلب ←\n۴ مهر ۱۴۰۱\nحضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401\nهجدهمین نمایشگاه بین المللی تخصصی پزشکی ایران-تبریز با حضور بیش از 130 غرفه و 80 تولید کننده تخصصی فعال در حوزه (تجهیزات پزشکی، دندانپزشکی، دارویی و آزمایشگاهی تبریز) از تاریخ بیست و پنجم مر…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار رو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت"
    },
    {
      "id": "news-item-10719",
      "section": "news",
      "url": {
        "fa": "/news/10719/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401 (/news/10719/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401\nحضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401\nخبر\n۲۱ آبان ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nهفدمین نمایشگاه بین‌المللی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی مشهد با حضور 17 شرکت از استان مشهد و 51 شرکت از استان‌های خراسان شمالی، خراسان جنوبی، تهران، یزد، اصفهان، تبریز در تاریخ 26 الی 29 مهر ماه از ساعت 10 الی 17 در مرکز نمایشگاه‌های بین‌المللی مشهد برگزار گردید.\nشرکت کیمیا گران طب سلامت\n، نماینده محترم استان خراسان رضوی\nشرکت مخازن طبی آبادیس\nنیز در این نمایشگاه در سالن بهار غرفه11 حضور به عمل رسانیدند.\nتاریخ انتشار: ۲۱ آبان ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۱ آذر ۱۴۰۱\nحضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401\nپنجمین نمایشگاه تخصصی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و بیمارستانی گیلان با حضور معاون غذا و دارو، مدير تجهيزات پزشکی دانشگاه علوم پزشکی گيلان، جانشين معاون اقتصادی استانداری گيلان، مع…\nادامه مطلب ←\n۲۱ آبان ۱۴۰۱\nرو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت\nمخازن طبی آبادیس جهت تکمیل سبد محصول خود در حوزه کنترل عفونت بیمارستانی رسیور پزشکی یکبار مصرف را در چرخه تولید محصولات خود قرار داده است. رسیور پزشکی یکبار مصرف ظرفی مدرج، کم عمق و ظاهری کل…\nادامه مطلب ←\n۲۵ مهر ۱۴۰۱\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران(ISOMEE) مجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران که یکی از تشکل‌های تجهیزات پزشکی ایر…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار حضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401"
    },
    {
      "id": "news-item-1122",
      "section": "news",
      "url": {
        "fa": "/news/1122/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: قرعه کشی بزرگ روز پرستار ۹۸ آبادیس (/news/1122/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› قرعه کشی بزرگ روز پرستار ۹۸ آبادیس\nقرعه کشی بزرگ روز پرستار ۹۸ آبادیس\nخبر\n۱۲ دی ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nقرعه کشی بزرگ\nآبادیس\nروز پرستار سال ۹۸ برگزار شد …\nشما را به دیدن فیلم کامل قرعه کشی دعوت می نماییم .\nتاریخ انتشار: ۱۲ دی ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۲ دی ۱۳۹۸\nبرندگان قرعه کشی روز پرستار سال ۹۸\nادامه مطلب ←\n۶ مهر ۱۳۹۸\nآبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجاری شد\nشرکت مخازن طبی آبادیس در راستای اجرای برنامه تحول دیجیتال خود، سامانه هوش تجاری (BI) را راه‌اندازی کرد و به نخستین شرکت فعال در صنعت تجهیزات پزشکی ایران تبدیل شد که فرایندهای مدیریتی و تصمیم…\nادامه مطلب ←\n۲۴ تیر ۱۳۹۸\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک مخازن طبی آبادیس\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار قرعه کشی بزرگ روز پرستار ۹۸ آبادیس"
    },
    {
      "id": "news-item-1124",
      "section": "news",
      "url": {
        "fa": "/news/1124/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: برندگان قرعه کشی روز پرستار سال ۹۸ (/news/1124/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› برندگان قرعه کشی روز پرستار سال ۹۸\nبرندگان قرعه کشی روز پرستار سال ۹۸\nخبر\n۱۲ دی ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nتاریخ انتشار: ۱۲ دی ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۵ بهمن ۱۳۹۸\nحضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398\nچهاردهمین نمایشگاه بین المللی صنایع و تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و خدمات وابسته در تاریخ 2 الی 5 بهمن ماه سال 1398 از ساعت15 الی 21 با حضور بیش از 110 شرکت داخلی و تعدادی از نماین…\nادامه مطلب ←\n۱۲ دی ۱۳۹۸\nقرعه کشی بزرگ روز پرستار ۹۸ آبادیس\nقرعه کشی بزرگ آبادیس روز پرستار سال ۹۸ برگزار شد … شما را به دیدن فیلم کامل قرعه کشی دعوت می نماییم .\nادامه مطلب ←\n۶ مهر ۱۳۹۸\nآبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجاری شد\nشرکت مخازن طبی آبادیس در راستای اجرای برنامه تحول دیجیتال خود، سامانه هوش تجاری (BI) را راه‌اندازی کرد و به نخستین شرکت فعال در صنعت تجهیزات پزشکی ایران تبدیل شد که فرایندهای مدیریتی و تصمیم…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار برندگان قرعه کشی روز پرستار سال ۹۸"
    },
    {
      "id": "news-item-11453",
      "section": "news",
      "url": {
        "fa": "/news/11453/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401 (/news/11453/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401\nحضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401\nخبر\n۲۱ آذر ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nپنجمین نمایشگاه تخصصی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و بیمارستانی گیلان با حضور معاون غذا و دارو، مدير تجهيزات پزشکی دانشگاه علوم پزشکی گيلان، جانشين معاون اقتصادی استانداری گيلان، معاون صنعت و معدن استان گیلان در تاریخ 9 الی 12 آذرماه 1401 از ساعت 11 الی 17 در نمایشگاه بین المللی گیلان برگزار گردید .\nشرکت تجهیزات پزشکی نیک طب\nنماینده محترم\nشرکت مخان طبی آبادیس\nدر استان گیلان نیز در این نمایشگاه در جزیره دوم، غرفه اول حضور به عمل رسانید.\nتاریخ انتشار: ۲۱ آذر ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۱ آذر ۱۴۰۱\nرونمایی از محصول جدید آبادیس در حوزه فیلتراسیون\nمخازن طبی آبادیس با شریک تجاری خود شرکت دانش بنیان گوهران گستر نادین تنها تولیدکننده فیلترهای قطع‌کننده هیدروفوبیک و متخلخل در ایران و خاورمیانه پس از دو سال تلاش بی‌وقفه تیم تحقیق و توسعه خ…\nادامه مطلب ←\n۲۱ آبان ۱۴۰۱\nحضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401\nهفدمین نمایشگاه بین المللی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی مشهد با حضور 17 شرکت از استان مشهد و 51 شرکت از استان های خراسان شمالی ، خراسان جنوبی ، تهران ، یزد ، اصفهان ، تبریز در تاریخ…\nادامه مطلب ←\n۲۱ آبان ۱۴۰۱\nرو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت\nمخازن طبی آبادیس جهت تکمیل سبد محصول خود در حوزه کنترل عفونت بیمارستانی رسیور پزشکی یکبار مصرف را در چرخه تولید محصولات خود قرار داده است. رسیور پزشکی یکبار مصرف ظرفی مدرج، کم عمق و ظاهری کل…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار حضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401"
    },
    {
      "id": "news-item-11467",
      "section": "news",
      "url": {
        "fa": "/news/11467/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: رونمایی از محصول جدید آبادیس در حوزه فیلتراسیون (/news/11467/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› رونمایی از محصول جدید آبادیس در حوزه فیلتراسیون\nرونمایی از محصول جدید آبادیس در حوزه فیلتراسیون\nخبر\n۲۱ آذر ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nمخازن طبی آبادیس\nبا شریک تجاری خود شرکت دانش بنیان گوهران گستر نادین تنها تولیدکننده\nفیلترهای قطع‌کننده هیدروفوبیک و متخلخل\nدر ایران و خاورمیانه پس از دو سال تلاش بی‌وقفه تیم تحقیق و توسعه خود موفق به تولید این فیلترها در سطح صنعتی و تولید انبوه گردیده‌است.\nو حال ایران عزیز جز پنج کشور تولیدکننده این فیلترها در جهان معرفی می‌شود.\nاین دستاورد بزرگ را به همه هم وطنان و مخصوصا دست اندر کاران صنعت تجهیزات پزشکی کشور تبریک و تهنیت می گوییم.\nفیلتراسیون\nتاریخ انتشار: ۲۱ آذر ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۱ آذر ۱۴۰۱\nطراحی جدیدی از اکسسوری‌های آبادیس\nشرکت مخازن طبی آبادیس در راستای کاربری آسان‌تر استفاده از محصولات خود در حوزه کنترل عفونت بیمارستانی طراحی جدیدی را از 4 محصول شیر ON/OFF، گیره مخزن دیواری، گیره مخزن پرتابل و پایه ساکشن پرت…\nادامه مطلب ←\n۲۱ آذر ۱۴۰۱\nحضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401\nپنجمین نمایشگاه تخصصی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و بیمارستانی گیلان با حضور معاون غذا و دارو، مدير تجهيزات پزشکی دانشگاه علوم پزشکی گيلان، جانشين معاون اقتصادی استانداری گيلان، مع…\nادامه مطلب ←\n۲۱ آبان ۱۴۰۱\nحضور آبادیس در نمایشگاه تجهیزات پزشکی مشهد 1401\nهفدمین نمایشگاه بین المللی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی مشهد با حضور 17 شرکت از استان مشهد و 51 شرکت از استان های خراسان شمالی ، خراسان جنوبی ، تهران ، یزد ، اصفهان ، تبریز در تاریخ…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار رونمایی از محصول جدید آبادیس در حوزه فیلتراسیون"
    },
    {
      "id": "news-item-11498",
      "section": "news",
      "url": {
        "fa": "/news/11498/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: طراحی جدیدی از اکسسوری‌های آبادیس (/news/11498/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› طراحی جدیدی از اکسسوری‌های آبادیس\nطراحی جدیدی از اکسسوری‌های آبادیس\nخبر\n۲۱ آذر ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nشرکت مخازن طبی آبادیس\nدر راستای کاربری آسان‌تر استفاده از\nمحصولات\nخود در حوزه کنترل عفونت بیمارستانی طراحی جدیدی را از 4 محصول\nشیر ON/OFF\n،\nگیره مخزن دیواری\n،\nگیره مخزن پرتابل\nو\nپایه ساکشن پرتابل\nانجام داده است.\nشیر ON/OFF\nقطعه‌ای برای قطع و وصل کردن جریان وکیوم به مخزن ساکشن می‌باشد.\nبرای کسب اطلاعات بیشتر درباره این محصول به این\nصفحه\nمراجعه نمایید.\nشیر ON/OFF\nگیره مخزن دیواری\nبرای نگه داشتن مخزن ساکشن بر روی دیوار و کنسول مورد استفاده قرار می‌گیرد.\nبرای کسب اطلاعات بیشتر درباره این محصول به این\nصفحه\nمراجعه نمایید.\nگیره مخزن دیواری\nگیره مخزن پرتابل\nنگهدارنده مخزن ساکشن بر روی دستگاه‌های پرتابل و برقی است.\nبرای کسب اطلاعات بیشتر درباره این محصول به این\nصفحه\nمراجعه نمایید.\nگیره مخزن پرتابل\nپایه ساکشن پرتابل\nبه عنوان هلدر نگهدارنده مخزن ساکشن استفاده می‌شود، و به سیستم وکیوم سانترال بیمارستان متصل می‌گردد.\nبرای کسب اطلاعات بیشتر درباره این محصول به این\nصفحه\nمراجعه نمایید.\nپایه ساکشن پرتابل\nتاریخ انتشار: ۲۱ آذر ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۴ دی ۱۴۰۱\nرونمایی آبادیس از کیسه ساکشن با فیلتر مکانیکی\nکیسه ساکشنی جدید از مخازن طبی آبادیس مناسب برای عمل‌های ارتوپدی و مغز و اعصاب شرکت دانش بنیان مخازن طبی آبادیس محصول جدید خود با نام “کیسه ساکشن یکبار مصرف با فیلتر مکانیکی“ را روانه بازار ک…\nادامه مطلب ←\n۲۱ آذر ۱۴۰۱\nرونمایی از محصول جدید آبادیس در حوزه فیلتراسیون\nمخازن طبی آبادیس با شریک تجاری خود شرکت دانش بنیان گوهران گستر نادین تنها تولیدکننده فیلترهای قطع‌کننده هیدروفوبیک و متخلخل در ایران و خاورمیانه پس از دو سال تلاش بی‌وقفه تیم تحقیق و توسعه خ…\nادامه مطلب ←\n۲۱ آذر ۱۴۰۱\nحضور آبادیس در نمایشگاه تجهیزات پزشکی گیلان 1401\nپنجمین نمایشگاه تخصصی تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و بیمارستانی گیلا"
      },
      "keywords": "خبر اخبار طراحی جدیدی از اکسسوری‌های آبادیس"
    },
    {
      "id": "news-item-1162",
      "section": "news",
      "url": {
        "fa": "/news/1162/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: فعالیت های آبادیس در بحران کرونا (/news/1162/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› فعالیت های آبادیس در بحران کرونا\nفعالیت های آبادیس در بحران کرونا\nخبر\n۲۵ فروردین ۱۳۹۹\nزمان مطالعه: ۱ دقیقه\nشرکت مخازن طبی آبادیس\nبه عنوان یکی از تولید‌کنندگان حوزه تجهیزات پزشکی در بحران کرونا سعی بر این داشت طبق وظیفه و تکلیف خود در کنار مراکز درمانی کشور حضور داشته باشد؛ و\nآبادیس\nنه تنها واحد نصب تجهیزات مربوط به تولیدات اصلی خود یعنی\nکیسه ساکشن\nرا در مراکز درمانی تعطیل نکرده‌است بلکه با توجه به ضرورت کنترل عفونت و جلوگیری از انتقال ویروس در تمامی این مدت (حتی در پانزده روز اول فروردین ماه) با قدرت به کار خود ادامه داد.\nو پس از تلاش‌های شبانه روزی به تولید شیلد‌های محافظ صورت برای حافظان سلامت کشور روی آورده‌است.\nو با توجه به این مسئولیت اجتماعی سعی بر این داشت تولیدی ارائه دهد که برای تمامی مردم خود نیز قابل استفاده باشد و با گروهی از ایده پردازان جوان کشور و گروه تحقیق و‌ توسعه خود به تولیدات جدیدی که بعدها اعلام خواهد شد، برنامه ریزی هایی را انجام داده‌است.\nاز دیگر فعالیت‌های\nآبادیس\nدر این روزهای سخت کشور، اهدای اقلام مورد نیاز مراکز درمانی به خیریه های فعال در این حوزه و همچنین ارسال ماسک و مواد ضدعفونی کننده به مناطق محروم کشور بوده‌است.\nآبادیس\nامید دارد با همکاری ملت عزیز ایران و همچنین لطف الهی کرونا را شکست خواهیم داد.\n#همه‌با‌هم #کروناراشکست_میدهیم\nتاریخ انتشار: ۲۵ فروردین ۱۳۹۹\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۳۱ شهریور ۱۴۰۰\nاخذ گواهی CE اتحادیه اروپا\nبا نهایت افتخار اخذ گواهی CE اتحادیه اروپا برای مخازن طبی آبادیس به عنوان اولین تولیدکننده کیسه ساکشن یک بار مصرف ایرانی را به همه دست اندرکاران مجموعه آبادیس، همکاران و مشتریان عزیز تبریک م…\nادامه مطلب ←\n۵ بهمن ۱۳۹۸\nحضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398\nچهاردهمین نمایشگاه بین المللی صنایع و تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و خدمات وابسته در تاریخ 2 الی 5 بهمن ماه سال 1398 از ساعت15 الی 21 با حضور بیش از 110 شرکت داخلی و تعدا"
      },
      "keywords": "خبر اخبار فعالیت های آبادیس در بحران کرونا"
    },
    {
      "id": "news-item-12626",
      "section": "news",
      "url": {
        "fa": "/news/12626/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: رونمایی آبادیس از کیسه ساکشن با فیلتر مکانیکی (/news/12626/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› رونمایی آبادیس از کیسه ساکشن با فیلتر مکانیکی\nرونمایی آبادیس از کیسه ساکشن با فیلتر مکانیکی\nخبر\n۴ دی ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nکیسه ساکشنی جدید از مخازن طبی آبادیس\nمناسب برای عمل‌های ارتوپدی و مغز و اعصاب\nشرکت دانش بنیان مخازن طبی آبادیس\nمحصول جدید خود با نام “\nکیسه ساکشن یکبار مصرف با فیلتر مکانیکی\n“ را روانه بازار کرد.\nاین محصول با داشتن حداکثر فشار ممکن دستگاه ساکشن، موجب کاهش افت فشار شده و برای جراحی‌های ارتوپدی و مغز و اعصاب که پزشکان و جراحان عزیز نیازمند حداکثر فشار ساکشن می‌باشند، مناسب می‌باشد.\nبرای اطلاعات بیشتر‌از این محصول به این\nصفحه\nمراجعه فرمایید. همچنین میتوانید کاتالوگ زیر را\nدانلود\nفرمایید.\nتاریخ انتشار: ۴ دی ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۷ دی ۱۴۰۱\nدعوت نامه حضور در کنگره کنترل عفونت 1401\nپس از 5 سال تلاش مستمر، به لطف خداوند وهمراهی شما عزیزان گرانقدر، توانستیم با بیشترین اثر‌گذاری در حوزه کنترل عفونت مراکز درمانی، در حفاظت از محیط زیست کوشا و اثرگذار باشیم. در همین راستا شر…\nادامه مطلب ←\n۲۱ آذر ۱۴۰۱\nطراحی جدیدی از اکسسوری‌های آبادیس\nشرکت مخازن طبی آبادیس در راستای کاربری آسان‌تر استفاده از محصولات خود در حوزه کنترل عفونت بیمارستانی طراحی جدیدی را از 4 محصول شیر ON/OFF، گیره مخزن دیواری، گیره مخزن پرتابل و پایه ساکشن پرت…\nادامه مطلب ←\n۲۱ آذر ۱۴۰۱\nرونمایی از محصول جدید آبادیس در حوزه فیلتراسیون\nمخازن طبی آبادیس با شریک تجاری خود شرکت دانش بنیان گوهران گستر نادین تنها تولیدکننده فیلترهای قطع‌کننده هیدروفوبیک و متخلخل در ایران و خاورمیانه پس از دو سال تلاش بی‌وقفه تیم تحقیق و توسعه خ…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار رونمایی آبادیس از کیسه ساکشن با فیلتر مکانیکی"
    },
    {
      "id": "news-item-13234",
      "section": "news",
      "url": {
        "fa": "/news/13234/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: دعوت نامه حضور در کنگره کنترل عفونت 1401 (/news/13234/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› دعوت نامه حضور در کنگره کنترل عفونت 1401\nدعوت نامه حضور در کنگره کنترل عفونت 1401\nخبر\n۱۷ دی ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nپس از 5 سال تلاش مستمر، به لطف خداوند وهمراهی شما عزیزان گرانقدر، توانستیم با بیشترین اثر‌گذاری در حوزه کنترل عفونت مراکز درمانی، در حفاظت از محیط زیست کوشا و اثرگذار باشیم.\nدر همین راستا\nشرکت مخازن طبی آبادیس\nشما را به بازدید از غرفه خود در کنگره کنترل عفونت و همچنین دستاورد‌های خود در کارگاه\nبررسی و تاثیر کیسه ساکشن یکبار مصرف در پساب و پسماند های عفونی بیمارستانی\nدعوت می‌نماید.\nمحل برگزاری: سالن همایش‌های رازی، غرفه 47\nتاریخ برگزاری: 25 و 26 دی ماه 1401\nبرای مشاهده\nگزارش دهمین کنگره کنترل عفونت\nبه این\nصفحه\nمراجعه نمایید.\nتاریخ انتشار: ۱۷ دی ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۹ بهمن ۱۴۰۱\nگزارش کنگره کنترل عفونت 1401\nدهمین کنگره تخصصی و چهارمین کنگره بین المللی استاندارد های تجهیزات پزشکی و مواد حوزه کنترل عفونت و استریلیزاسیون در تاریخ 25 و 26 دی ماه 1401در سالن همایش‌های رازی از ساعت 8 الی 17 برگزار گر…\nادامه مطلب ←\n۴ دی ۱۴۰۱\nرونمایی آبادیس از کیسه ساکشن با فیلتر مکانیکی\nکیسه ساکشنی جدید از مخازن طبی آبادیس مناسب برای عمل‌های ارتوپدی و مغز و اعصاب شرکت دانش بنیان مخازن طبی آبادیس محصول جدید خود با نام “کیسه ساکشن یکبار مصرف با فیلتر مکانیکی“ را روانه بازار ک…\nادامه مطلب ←\n۲۱ آذر ۱۴۰۱\nطراحی جدیدی از اکسسوری‌های آبادیس\nشرکت مخازن طبی آبادیس در راستای کاربری آسان‌تر استفاده از محصولات خود در حوزه کنترل عفونت بیمارستانی طراحی جدیدی را از 4 محصول شیر ON/OFF، گیره مخزن دیواری، گیره مخزن پرتابل و پایه ساکشن پرت…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار دعوت نامه حضور در کنگره کنترل عفونت 1401"
    },
    {
      "id": "news-item-13840",
      "section": "news",
      "url": {
        "fa": "/news/13840/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش کنگره کنترل عفونت 1401 (/news/13840/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش کنگره کنترل عفونت 1401\nگزارش کنگره کنترل عفونت 1401\nخبر\n۹ بهمن ۱۴۰۱\nزمان مطالعه: ۳ دقیقه\nدهمین کنگره تخصصی و چهارمین کنگره بین المللی استاندارد های تجهیزات پزشکی و مواد حوزه کنترل عفونت و استریلیزاسیون\nدر تاریخ 25 و 26 دی ماه 1401در سالن همایش‌های رازی از ساعت 8 الی 17 برگزار گردید؛‌ و حدود 54 شرکت تجهیزات پزشکی فعال در این حوزه در این کنگره حضور داشتند و حدود 3000 نفر از این‌ کنگره بازدید کردند.\nدر تاریخ های 25 و 26 دی ماه 1401 باتوجه به برودت هوا و ادامه وضعیت کمبود گاز در برخی از شهرهای کشورمان و لزوم تمهید تصمیلات ضروری برای کاهش میزان مصرف گاز و همچنین تعطیلی مدارس و ادارجات، امکان تعطیلی دهمین کنگره کنترل عفونت نیز می‌رفت که با درایت برگزار کنندگان و سالن همایش‌های رازی به بهترین شکل برگزار گردید؛ ولی این مشکلات موجب شد تا این کنگره با کاهش بازدید‌کنندگان همراه باشد.\nشرکت مخازن طبی آبادیس\nفعال در حوزه کنترل عفونت بیمارستانی در این کنگره نیز حضور به عمل رسانید‌،‌ و غرفه آبادیس مورد بازدید و توجه تعداد بسیار زیادی از مسئولین کنترل عفونت و کارشناسان بهداشت و محیط بیمارستان‌ها و دیگر افراد کادر درمان قرار گرفت.\nهمچنین کارگاه آموزشی شرکت مخازن طبی آبادیس در روز دوشنبه 26 ام دی ماه از ساعت 9:30 الی 10:30 با عنوان ”\nبهبود اثرات زیست محیطی ناشی از پساب های عفونی بیمارستان ها با استفاده از کیسه های ساکشن یکبار مصرف\n” با حضور 50 نفر از شرکت کنندگان برگزار گردید، و در این کارگاه به بررسی و مقایسه مخازن دائمی و کیسه‌های ساکشن یکبار مصرف از لحاظ اثرات زیست محیطی،‌کنترل عفونت‌،‌هزینه‌ها و دیگر ویژگی‌ها نیز پرداخته شد.\nدر همان روز (26 دی ماه) مقاله علمی با عنوان بهبود اثرات زیست محیطی ناشی از پساب های عفونی بیمارستان ها با استفاده از کیسه های ساکشن یکبار مصرف توسط سرکار خانم نیلوفر شرفی مسئول واحد تحقیق و توسعه شرکت مخازن طبی آبادیس ارائه گردید.\nدر ساعت‌های پایانی کنگره کنترل عفونت و در سالن اصلی قرعه‌کشی آبادیس برگزار گردید و 10 نفر از بازدید‌کنندگان "
      },
      "keywords": "خبر اخبار گزارش کنگره کنترل عفونت 1401"
    },
    {
      "id": "news-item-14506",
      "section": "news",
      "url": {
        "fa": "/news/14506/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: انتخاب آبادیس به عنوان فعال‌ترین شرکت تجهیزات پزشکی (/news/14506/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› انتخاب آبادیس به عنوان فعال‌ترین شرکت تجهیزات پزشکی\nانتخاب آبادیس به عنوان فعال‌ترین شرکت تجهیزات پزشکی\nخبر\n۲۴ اسفند ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nآبادیس\nبا انتخاب فعالین حوزه تجهیزات پزشکی در نظرسنجی سایت مدیرنس با اکثریت آرا به‌عنوان تاثیرگذارترین شرکت تجهیزات پزشکی در حوزه شبکه‌های اجتماعی انتخاب شد.\nاین نظر‌سنجی در اسفند ماه ۱۴۰۱ در سایت مدیرنس انجام شد و بالای هزار و سیصد نفر در جمیع نظر سنجی‌ها در آن شرکت کردند.\nدر این رای‌گیری برترین‌های شبکه‌های‌اجتماعی در حوزه تجهیزات پزشکی در حوزه‌های مختلف به‌شرح زیر انتخاب شدند:\nچهره تاثیرگذار شبکه‌های اجتماعی: جناب آقای دکتر محمد‌جعفر حسینی‌شیرازی (دیگر کاندیدها: آقای رضا ذاکر، آقای مجتبی خشامی، آقای داریوش سنقری، آقای اسحاق عامری)\nمهندس پزشک فعال در شبکه‌های اجتماعی‌: سرکارخانم نگین شهرکی (دیگر کاندیدها: آقای مهدی عربیه، خانم لیلا چوپانیان، آقای رامین حسنی، خانم سما غلامی، خانم فاطمه قائدی، متینه خان‌زاده)\nفعال‌ترین صفحه اینستاگرام: مجموعه مدیرنس\nفعال‌ترین شرکت تجهیزات پزشکی:\nشرکت مخازن طبی آبادیس\n(دیگر کاندید‌ها: تجهیزات پزشکی رئوف، شرکت تهران جراح نوین، پیشتاز طب زمان، زمهریر، فنون طب فرتاک، مدار سلامت، دندانپزشکی ریونیز)\nتاریخ انتشار: ۲۴ اسفند ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۶ خرداد ۱۴۰۲\nبیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402\nدرد دلی با بزرگترها ما،شرکت دانش بنیان مخازن طبی آبادیس، یک شرکت جوان هستیم که این سالها به عنوان تولیدکننده‌ی پویا و نوآور با انگیزه کارمون شروع کردیم. خیلی مواقع همین بزرگترهایی که در جمع …\nادامه مطلب ←\n۹ بهمن ۱۴۰۱\nگزارش کنگره کنترل عفونت 1401\nدهمین کنگره تخصصی و چهارمین کنگره بین المللی استاندارد های تجهیزات پزشکی و مواد حوزه کنترل عفونت و استریلیزاسیون در تاریخ 25 و 26 دی ماه 1401در سالن همایش‌های رازی از ساعت 8 الی 17 برگزار گر…\nادامه مطلب ←\n۱۷ دی ۱۴۰۱\nدعوت نامه حضور در کنگره کنترل عفونت 1401\nپس از 5 سال تلا"
      },
      "keywords": "خبر اخبار انتخاب آبادیس به عنوان فعال‌ترین شرکت تجهیزات پزشکی"
    },
    {
      "id": "news-item-14748",
      "section": "news",
      "url": {
        "fa": "/news/14748/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: بیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402 (/news/14748/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› بیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402\nبیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402\nخبر\n۶ خرداد ۱۴۰۲\nزمان مطالعه: ۳ دقیقه\nدرد دلی با بزرگترها\nما،\nشرکت دانش بنیان مخازن طبی آبادیس\n، یک شرکت جوان هستیم که این سالها به عنوان تولیدکننده‌ی پویا و نوآور با انگیزه کارمون شروع کردیم.\nخیلی مواقع همین بزرگترهایی که در جمع ما هستند (چه عزیزان حاضر در انجمن چه عزیزان در اتحادیه) برای ما هم الهام بخش بودند هم موجب انگیزه و کمک برای رشد ما شدند، تا جایی که برای ادای دین برنامه ریزی‌هایی برای حضور فعال در همه\nتشکلهای وابسته به تجهیزات پزشکی\nرا با رویکردهای نو با هدف ارتقای این صنعت در سر می‌پروراندیم که شامل یک برنامه پیشنهادی چند ده صفحه‌ای بود.\nولی این روزها که به اندازه کافی صنعت ما درگیر دولتی بازی و مشکلاتی که مسبب آنها بخش خصوصی نیست شده است،خودمان دشمن بدتری از تحریم و بی کفایتی مسئولان و رانت های دولتی هستیم. یک سری ناملایماتی از خودی‌ها نه تنها باعث از بین رفتن انگیزه می شود بلکه گویا بر مبنای منطق مشت نمونه خروار، نشان‌دهنده اوضاع جامعه ماست.\nهیچ کس هم برکت “منافع جمعی” و “خیر جمعی” را نمی‌فهمد تا وقتی که “منفعت شخصی“و “خیر فردی“ الویت امور می‌شود. گروهی هستیم که نمی‌توانیم پشت هم برای منافع همدیگر مقاومت کنیم تا صنعتمان قدرتمند شود.\nچند نفر چند نفر با هم گروه شدیم و با انتخاب نام های بزرگ و دهان پرکن برای تیم کشی های کوچکمان (از لحاظ تعداد) مدعی خدمت و اتحاد می‌شویم. انجمن فِلان، اتحادیه بَهمان، تولید کننده‌ی صادر کننده، بازرگانِ وارد کننده‌ی متخصص.\nحال ما هم برایمان سوال شده که چرا اختلاف ریشه‌ای ولی نامجهول و نامعلوم تشکل‌های صنف به ویژه انجمن و اتحادیه را هیچ بزرگتری در صنعت تجهیزات پزشکی تمایل به حل کردنش نداشت (که شاید منافع افراد و گروه ها هم در همین اختلافات و واگرایی ها باشد)؟ سوال داریم که آیا نمی‌توانیم یک تشکل یکپارچه و متحد که تعداد اعضایش میتواند بالای هزار شرکت برسد را با عنوان اتحادیه تجهیزات پزشکی که با چهار کارگروه"
      },
      "keywords": "خبر اخبار بیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402"
    },
    {
      "id": "news-item-14844",
      "section": "news",
      "url": {
        "fa": "/news/14844/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: دیدار معاونت بازرگانی آبادیس با مدیران اتاق بازرگانی عمان (/news/14844/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› دیدار معاونت بازرگانی آبادیس با مدیران اتاق بازرگانی عمان\nدیدار معاونت بازرگانی آبادیس با مدیران اتاق بازرگانی عمان\nخبر\n۳۰ خرداد ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\nنوید حسنعلی، معاونت بازرگانی\nمخازن طبی آبادیس\nدر روز دوشنبه مورخ ۱۵ خرداد ماه ۱۴۰۲ در دیداری که در محل اتاق بازرگانی عمان در مسقط با آقای فیصل عبدالله و آقای رشید عامر داشت از فرصت‌ها و موانع تجارت در تجهیزات پزشکی با عمان سخن گفت. و ایشان پس از این دیدار، همکاری راهبردی در تأمین تجهیزات پزشکی از ایران به عمان را در برنامه صادراتی آبادیس قرار داده است. امید است در این راستا همکاری‌های بین‌المللی آبادیس برای صادرات تجهیزات پزشکی با موفقیت همراه باشد.\nتاریخ انتشار: ۳۰ خرداد ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۸ شهریور ۱۴۰۲\nحضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان\nنمایشگاه بین‌المللی تجهیزات پزشکی ازبکستان در تاشکند یکی از رویدادهای برجسته در حوزه بهداشت و درمان در منطقه آسیای مرکزی است. این نمایشگاه سالانه برگزار می‌شود\nادامه مطلب ←\n۶ خرداد ۱۴۰۲\nبیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402\nدرد دلی با بزرگترها ما،شرکت دانش بنیان مخازن طبی آبادیس، یک شرکت جوان هستیم که این سالها به عنوان تولیدکننده‌ی پویا و نوآور با انگیزه کارمون شروع کردیم. خیلی مواقع همین بزرگترهایی که در جمع …\nادامه مطلب ←\n۲۴ اسفند ۱۴۰۱\nانتخاب آبادیس به عنوان فعال‌ترین شرکت تجهیزات پزشکی\nآبادیس با انتخاب فعالین حوزه تجهیزات پزشکی در نظرسنجی سایت مدیرنس با اکثریت آرا به‌عنوان تاثیرگذارترین شرکت تجهیزات پزشکی در حوزه شبکه‌های اجتماعی انتخاب شد. این نظر‌سنجی در اسفند ماه ۱۴۰۱ د…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار دیدار معاونت بازرگانی آبادیس با مدیران اتاق بازرگانی عمان"
    },
    {
      "id": "news-item-14895",
      "section": "news",
      "url": {
        "fa": "/news/14895/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398 (/news/14895/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398\nحضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398\nخبر\n۵ بهمن ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nچهاردهمین نمایشگاه بین المللی صنایع و تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و خدمات وابسته در تاریخ 2 الی 5 بهمن ماه سال 1398 از ساعت15 الی 21 با حضور بیش از 110 شرکت داخلی و تعدادی از نمایندگان خارجی در پل تاریخی شهرستان اصفهان برگزار گردید.\nشرکت مخازن طبی آبادیس\nنیز در این نمایشگاه حضور به عمل رسانید و غرفه آبادیس در سالن میرداماد غرفه 215 مورد بازدید عموم قرار گرفت.\nغرفه شرکت مخازن طبی آبادیس در نمایشگاه تجهیزات پزشکی اصفهان\nآبادیس\nاز تمامی همکاران و عزیزان همیشه همراه ما برای شرکت در نمایشگاه اصفهان که در تاریخ ۲ تا ۵ بهمن از ساعت ۱۵ تا ۲۱ برگزار میگردد ، دعوت به عمل می آورد.\nتاریخ انتشار: ۵ بهمن ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۵ فروردین ۱۳۹۹\nفعالیت های آبادیس در بحران کرونا\nمخازن طبی آبادیس به عنوان یکی از تولید کنندگان حوزه تجهیزات پزشکی در بحران کرونا سعی بر این داشت طبق وظیفه و تکلیف خود در کنار مراکز درمانی کشور حضور...\nادامه مطلب ←\n۱۲ دی ۱۳۹۸\nبرندگان قرعه کشی روز پرستار سال ۹۸\nادامه مطلب ←\n۱۲ دی ۱۳۹۸\nقرعه کشی بزرگ روز پرستار ۹۸ آبادیس\nقرعه کشی بزرگ آبادیس روز پرستار سال ۹۸ برگزار شد … شما را به دیدن فیلم کامل قرعه کشی دعوت می نماییم .\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار حضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398"
    },
    {
      "id": "news-item-14923",
      "section": "news",
      "url": {
        "fa": "/news/14923/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان (/news/14923/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان\nحضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان\nخبر\n۱۸ شهریور ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\nنمایشگاه بین‌المللی تجهیزات پزشکی ازبکستان در تاشکند یکی از رویدادهای برجسته در حوزه بهداشت و درمان در منطقه آسیای مرکزی است. این نمایشگاه سالانه برگزار می‌شود و به عنوان یک پلتفرم حیاتی برای تبادل اطلاعات و دانش، نمایش محصولات و تکنولوژی‌های نوین در زمینه پزشکی و بهداشتی عمومی عمل می‌کند. با حضور متخصصان، کارشناسان و شرکت‌های برجسته در صنعت بهداشت و درمان، این نمایشگاه فرصتی برای شناخت بهترین شیوه‌ها و تجهیزات پزشکی را ارائه می‌دهد. همچنین، این رویداد به توسعه صنعت تجهیزات پزشکی، بهداشت و بهبود کیفیت مراقبت از بیماران در ازبکستان و مناطق مجاور کمک می‌کند و نقش مهمی در افزایش توانمندی‌های صنعت تجهیزات پزشکی منطقه دارد.\nبه اطلاع می‌رساند؛\nشرکت دانش بنیان مخازن طبی آبادیس\nبه عنوان اولین تولید کننده\nکیسه ساکشن یکبار مصرف\nدر خاورمیانه در پانزدهمین نمایشگاه بین المللی تجهیزات پزشکی ازبکستان در تاریخ ۲۹ الی ۳۱ شهریور ماه ۱۴۰۲ در تاشکند ازبکستان حضور خواهد داشت.\nمحل: پاویون شرکت های دانش بنیان ایران\nتاریخ: ۲۹ الی ۳۱ شهریور ۱۴۰۲\nتاریخ انتشار: ۱۸ شهریور ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱ مهر ۱۴۰۲\nآغاز سال تحصیلی 1402در آبادیس\n“حال خوش مهر “امسال رسمی را بنا نهادیم برای آغاز سال تحصیلی فرزندانمان در آبادیس.\nادامه مطلب ←\n۳۰ خرداد ۱۴۰۲\nدیدار معاونت بازرگانی آبادیس با مدیران اتاق بازرگانی عمان\nنوید حسنعلی، معاونت بازرگانی مخازن طبی آبادیس در روز دوشنبه مورخ ۱۵ خرداد ماه ۱۴۰۲ در دیداری که در محل اتاق بازرگانی عمان در مسقط با آقای فیصل عبدالله و آقای رشید عامر داشت از فرصت‌ها و موان…\nادامه مطلب ←\n۶ خرداد ۱۴۰۲\nبیانیه مدیران آبادیس در مورد نمایشگاه ایران هلث 1402\nدرد دلی با بزرگترها ما،شرکت دانش بنیان مخازن طبی آبادیس، یک شرکت جوان هستیم که این سالها به عنوان تولیدکننده‌ی پویا و ن"
      },
      "keywords": "خبر اخبار حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان"
    },
    {
      "id": "news-item-15009",
      "section": "news",
      "url": {
        "fa": "/news/15009/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: آغاز سال تحصیلی 1402در آبادیس (/news/15009/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› آغاز سال تحصیلی 1402در آبادیس\nآغاز سال تحصیلی 1402در آبادیس\nخبر\n۱ مهر ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\n“حال خوش مهر “\nامسال رسمی را بنا نهادیم برای آغاز سال تحصیلی فرزندانمان در\nآبادیس\n.\nامید است “آینده” برای آنان باشد،\nبرای “ایران”\nتاریخ انتشار: ۱ مهر ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۵ مهر ۱۴۰۲\nگزارش حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان 2023\nشرکت دانش بنیان مخازن طبی آبادیس با حضور در این نمایشگاه علاوه بر ارائه محصولات خود با تجهیز دو مرکز درمانی و آشنایی با شرکت های توزیع کننده توانست اقدامات اولیه برای حضور گسترده و تجهیز کلی…\nادامه مطلب ←\n۱۸ شهریور ۱۴۰۲\nحضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان\nنمایشگاه بین‌المللی تجهیزات پزشکی ازبکستان در تاشکند یکی از رویدادهای برجسته در حوزه بهداشت و درمان در منطقه آسیای مرکزی است. این نمایشگاه سالانه برگزار می‌شود\nادامه مطلب ←\n۳۰ خرداد ۱۴۰۲\nدیدار معاونت بازرگانی آبادیس با مدیران اتاق بازرگانی عمان\nنوید حسنعلی، معاونت بازرگانی مخازن طبی آبادیس در روز دوشنبه مورخ ۱۵ خرداد ماه ۱۴۰۲ در دیداری که در محل اتاق بازرگانی عمان در مسقط با آقای فیصل عبدالله و آقای رشید عامر داشت از فرصت‌ها و موان…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار آغاز سال تحصیلی 1402در آبادیس"
    },
    {
      "id": "news-item-15027",
      "section": "news",
      "url": {
        "fa": "/news/15027/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان 2023 (/news/15027/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان 2023\nگزارش حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان 2023\nخبر\n۱۵ مهر ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\nپانزدهمین نمایشگاه بین المللی تجهیزات پزشکی و دارویی ازبکستان\nدر تاریخ های 29 الی 31 شهریور ماه 1402 در شهر تاشکند ازبکستان برگزار گردید و در این نمایشگاه 27 شرکت ایرانی که شامل 15 شرکت دانش بنیان بودند حضور به عمل رساندند.\nدر طی این نمایشگاه معاون درمان وزیر بهداشت کشور ازبکستان نیز از غرفه و محصولات\nشرکت دانش بنیان مخازن طبی آبادیس\nبازدید کردند.\nشرکت دانش بنیان مخازن طبی آبادیس\nبا حضور در این نمایشگاه علاوه بر ارائه محصولات خود با تجهیز دو مرکز درمانی و آشنایی با شرکت‌های توزیع کننده توانست اقدامات اولیه برای حضور گسترده و تجهیز کلیه مراکز درمانی کشور ازبکستان را انجام دهد.\nدر همین راستا جلساتی هم با پارک فناوری شهر تاشکند و همچنین جلسات منظم با وزارت بهداشت و رایزن اقتصادی سفارت ایران در کشور ازبکستان تشکیل گردید.\nامیداست بتوانیم با حضور در کشور های همسایه پرچم ایران را در حوزه کنترل عفونت و بهداشت محیط برافراشته نماییم.\nبازتاب خبری از\nحضور شرکت دانش بنیان آبادیس در نمایشگاه بین المللی تجهیزات پزشکی ازبکستان ۲۰۲۳\n:\nصندوق نوآوری و شکوفایی\nآغاز به کار پاویون اختصاصی شرکت های دانش بنیان در نمایشگاه بین المللی تجهیزات پزشکی ازبکستان در صندوق نوآوری و شکوفایی\nخبرگزاری تسنیم\nخبرگزاری صداوسیما\nخبرگزاری دانشجو\nنیوزروم\nتریبون نیوز\nتاریخ انتشار: ۱۵ مهر ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۸ مهر ۱۴۰۲\nلزوم استفاده از کیسه ساکشن یکبار مصرف اثبات شد!\nدر مقاله “آیا باتل ساکشن یکبار مصرف در ایران مقرون به صرفه است؟\" که در نشريه پرستاري قلب و عروق چاپ گردید؛ دکتر محمدنژاد با توجه به تجربه خود در محیط بالینی، در این مقاله مروری، مسایل مربوط …\nادامه مطلب ←\n۱ مهر ۱۴۰۲\nآغاز سال تحصیلی 1402در آبادیس\n“حال خوش مهر “امسال رسمی را بنا نهادیم برای آغاز سال تحصیلی فرزندانم"
      },
      "keywords": "خبر اخبار گزارش حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان 2023"
    },
    {
      "id": "news-item-15101",
      "section": "news",
      "url": {
        "fa": "/news/15101/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: لزوم استفاده از کیسه ساکشن یکبار مصرف اثبات شد! (/news/15101/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› لزوم استفاده از کیسه ساکشن یکبار مصرف اثبات شد!\nلزوم استفاده از کیسه ساکشن یکبار مصرف اثبات شد!\nخبر\n۱۸ مهر ۱۴۰۲\nزمان مطالعه: ۳ دقیقه\nدر مقاله “\nآیا باتل ساکشن یکبار مصرف در ایران مقرون به صرفه است؟\n” که در نشريه پرستاری قلب و عروق چاپ گردید؛ دکتر محمدنژاد با توجه به تجربه خود در محیط بالینی، در این مقاله مروری، مسایل مربوط به ساکشن به عنوان یکی از چالش‌های اساسی در مراقبت و کنترل عفونت بیمارستانی و مقرون به صرفه بودن باتل ساکشن یک بار مصرف در ایران را مورد بحث و بررسی قرار داده است.\nوی در این مقاله با استفاده از جستجوی مقالات در پایگاه­ های داده ­ای معتبر بین المللی و ایران\n،\nباتل ساکشن یکبار مصرف\nدر پنج محور\nکنترل و پیشگیری عفونت بیمارستانی\n،\nمدیریت مصرف آب\n، سهولت در کاربرد،\nمدیریت پسماند\n، و بارمالی مورد ارزیابی قرار داد.\nمحور های مورد مطالعه\n:\n۱. کنترل و پیشگیری عفونت بیمارستانی:\nمحمدنژاد اظهار کرد؛ عفونت‌های بیمارستانی علت اصلی مرگ و ناتوانی قابل پیشگیری در بین بیماران بستری در بیمارستان است. با توجه به مراکز کنترل و پیشگیری از بیماری (CDC)، عوارض یا عفونت‌های ثانویه به کاشت دستگاه یا جراحی به عنوان عفونت بیمارستانی شناخته می‌شود. به طور خاص، CDC عفونت‌های محل جراحی، عفونت جریان خون مرتبط با خط مرکزی، عفونت‌های دستگاه ادراری مرتبط با کاتتر و پنومونی‌های مرتبط با ونتیلاتور را نظارت می‌کند. وجود لوله تراشه شانس پنومونی مرتبط با ونتیلاتور را افزایش می‌دهد، زیرا مکانیسم‌های دفاعی طبیعی مجاری هوایی بیماران را کاهش می‌دهد. پنومونی بیمارستانی یک عارضه شایع در بیماران بستری در بخش مراقبت های ویژه (ICU) است. از ساکشن داخل تراشه در پاکسازی مجاری هوایی از ترشحات در بیماران تحت تهویه مکانیکی استفاده می‌شود. انجام دقیق ساکشن برای جلوگیری از پنومونی مرتبط با تهویه از اهمیت بالایی برخوردار است.\nدر مطالعه ای که با هدف ” تاثیر\nباتل ساکشن یکبار مصرف\nدر ساکشن داخل تراشه عفونت\nCOVID-19\nو قرار گرفتن در معرض پرستاران” انجام شد نشان داد که استفاده از بطری‌های ساکشن ی"
      },
      "keywords": "خبر اخبار لزوم استفاده از کیسه ساکشن یکبار مصرف اثبات شد!"
    },
    {
      "id": "news-item-15123",
      "section": "news",
      "url": {
        "fa": "/news/15123/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: انتشار و چاپ مقاله آبادیس در ژورنال ISI (/news/15123/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› انتشار و چاپ مقاله آبادیس در ژورنال ISI\nانتشار و چاپ مقاله آبادیس در ژورنال ISI\nخبر\n۲۹ مهر ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\nمقاله\nبهبود اثرات زیست محیطی ناشی از پساب های عفونی بیمارستان ها با استفاده از کیسه ساکشن یکبار مصرف\nکه توسط سرکارخانم نیلوفر شرفی و آقایان نوید و علیرضا حسنعلی نوشته شده بود؛ در ۲۴ مهر ۱۴۰۲ در مجله\nBiomedical\nAnd Allied Research\nبه انتشار در آمد.\nاین مقاله در\nدهمین کنگره کنترل عفونت\nکه در دی ماه سال ۱۴۰۱ برگزار شده بود؛ توسط خانم نیلوفر شرفی در کارگاه آموزشی شرکت مخازن طبی آبادیس که به بررسی و مقایسه مخازن دائمی و کیسه ساکشن یکبار مصرف از نظر اثرات زیست محیطی، کنترل عفونت، هزینه‌ها و سایر ویژگی‌ها پرداخته شده بود؛ ارائه گردید.\nمجموعه\nدانش بنیان آبادیس\n، انتشار این مقاله را در\nژورنال ISI\nبه مدیران و سرکارخانم شرفی تبریک می‌گوید.\nبرای مشاهده کامل این مقاله\nدر مجله Biomedical And Allied Research در اینجا\nکلیک\nکنید.\nتاریخ انتشار: ۲۹ مهر ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۰ آبان ۱۴۰۲\nمراسم نکوداشت پروفسور ولی الله محرابی\nشرکت دانش بنیان مخازن طبی آبادیس به عنوان حامی کودکان و چهره‌های ماندگار پزشکی، در روز پنج شنبه 18 آبان 1402 در مراسم نکوداشت دکتر ولی الله محرابی به عنوان حامی پزشکان و کادر درمان حضور داشت…\nادامه مطلب ←\n۱۸ مهر ۱۴۰۲\nلزوم استفاده از کیسه ساکشن یکبار مصرف اثبات شد!\nدر مقاله “آیا باتل ساکشن یکبار مصرف در ایران مقرون به صرفه است؟\" که در نشريه پرستاري قلب و عروق چاپ گردید؛ دکتر محمدنژاد با توجه به تجربه خود در محیط بالینی، در این مقاله مروری، مسایل مربوط …\nادامه مطلب ←\n۱۵ مهر ۱۴۰۲\nگزارش حضور آبادیس در نمایشگاه تجهیزات پزشکی ازبکستان 2023\nشرکت دانش بنیان مخازن طبی آبادیس با حضور در این نمایشگاه علاوه بر ارائه محصولات خود با تجهیز دو مرکز درمانی و آشنایی با شرکت های توزیع کننده توانست اقدامات اولیه برای حضور گسترده و تجهیز کلی…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار انتشار و چاپ مقاله آبادیس در ژورنال ISI"
    },
    {
      "id": "news-item-15300",
      "section": "news",
      "url": {
        "fa": "/news/15300/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مراسم نکوداشت پروفسور ولی الله محرابی (/news/15300/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مراسم نکوداشت پروفسور ولی الله محرابی\nمراسم نکوداشت پروفسور ولی الله محرابی\nخبر\n۲۰ آبان ۱۴۰۲\nزمان مطالعه: ۳ دقیقه\nمراسم نکوداشت دکتر ولی الله محرابی\nدکتر ولی الله محرابی می فرماید: ” آن که با دستش کار می‌کند یک خلاق، آن که با مغزش کار می‌کند یک عالم و آن که با قلبش کار می‌کند یک هنرمند است و جراح کسی است که دست، مغز و قلبش را به کار می‌گیرد تا به کمک انسانی بیاید.”\nدکتر ولی الله محرابی در سال ۱۳۱۶ در منطقه ای سرسبز به نام سلمبار چشم به جهان گشود. او برای ورود به دانشکده پزشکی دانشگاه تهران در امتحانات ورودی شرکت نمود؛ ولی آرزوی ورود به دانشکده پزشکی تحقق نیافت؛ و برای تحصیل در رشته پزشکی عازم استانبول ترکیه شد. قبل از سوار شدن به اتوبوس به مقصد ترکیه، بار دیگر به جلوی سر در دانشگاه تهران رفت و با خود عهد بست اگر امروز به عنوان «دانشجو»به دانشگاه تهران وارد نشد؛ روزی به عنوان «استاد» وارد این مکان مقدس خواهد شد. وی تحصیلات پزشکی خود را در ترکیه پشت سر گذاشت و بعد از فارغ التحصیلی به آلمان مهاجرت نمود و در مکتب بزرگترین جراحان آن زمان در بیمارستان سنت یوهانس بن در رشته جراحی عمومی و بیهوشی تحصیلات خود را تکمیل نموده و بعد از ٣۴ ماه به دانشگاه فرانکفورت رفته و در رشته تروماتولوژی تحصیلات خود را ادامه داد.\nپروفسور ولی الله محرابی پدر جراحی اطفال ایران\nپروفسور ولی الله محرابی بنیان گذار جراحی اطفال در ایران، در سال 1359 نخستین آکادمی جراحی کودکان ایران را در بیمارستان فوق تخصصی کودکان بهرامی راه اندازی نمود. با همت عالی ایشان در دپارتمان فوق تخصصی رشته جراحی کودکان تا کنون 120 جراح کودک تربیت شده است.\nکیک کتاب های دکتر محرابی برای قدردانی از ایشان\nخانواده محترم پرفسور ولی الله محرابی\nدر کارنامه استاد جوایز و تقدیرنامه های بسیاری به چشم می خورد و لقب\nپدر جراحی کودکان\nبه پاس خدمات ارزنده ایشان به ایشان اهدا گردیده است.\nکتاب تاریخ مصور پزشکی در جهان در 10 جلد و کتاب جراحی کودکان حاصل سال ها تجربه گرانبهای دکتر محرابی است.\nپرفسور محرابی در طول 50 سال خدمت خو"
      },
      "keywords": "خبر اخبار مراسم نکوداشت پروفسور ولی الله محرابی"
    },
    {
      "id": "news-item-15358",
      "section": "news",
      "url": {
        "fa": "/news/15358/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: دعوت نامه آبادیس در یازدهمین کنگره کنترل عفونت (/news/15358/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› دعوت نامه آبادیس در یازدهمین کنگره کنترل عفونت\nدعوت نامه آبادیس در یازدهمین کنگره کنترل عفونت\nخبر\n۱۴ آذر ۱۴۰۲\nزمان مطالعه: ۳ دقیقه\nشرکت دانش بنیان مخازن طبی آبادیس\nاز شما سروران گرامی برای بازدید از غرفه و\nدستاوردهایش\nدر یازدهمین کنگره تخصصی و پنجمین کنگره بین المللی کنترل عفونت و استریلیزاسیون، مواد و تجهیزات پزشکی دعوت می نماید.\nزمان برگزاری: 28 و 29 آذر ساعت 8 الی 18\nمکان برگزاری:\nدانشگاه علوم پزشکی ایران، سالن همایش های رازی\n، غرفه 51\nپیام رئیس دانشگاه علوم پزشکی شهید بهشتی و رئیس کنگره\n:\nدانشگاه علوم پزشکی شهید بهشتی در مسیر دستیابی به جایگاه برتر در میان دانشگاه‌های جهان اسلام و همسو با اهداف عالیه نظام مقدس اسلامی و چشم انداز علمی کشور،‌برنامه ای منسجم و مناسب را طراحی و آغاز نموده است. بی شک بهره گیری از افکار و نظرات اندیشمندان و صاحب نظران علمی داخلی و خارجی نقشی موثر و بی بدیل در نیل به این مقصود ایفا می کند و برای این دانشگاه بسی مغتنم خواهد بود. از این روی بسیار مفتخریم که برگزاری یازدهمین كنگره تخصصی و پنجمین کنگره بین المللی کنترل عفونت و استریلیزاسیون‌،‌مواد و تجهیزات پزشکی را در تاريخ 28 الی 29 آذر ماه 1402 به همراه جشنواره انتخاب آثار و تحقیقات برتر حوزه کنترل عفونت و کارگاه‌های تخصصی در مرکز همایشهای بین المللی رازی اعلان و از اساتید،‌دانش پژوهان و همکاران محترم برای حضور ارزشمندشان در این همایش علمی دعوت کنیم.‌با همه پیشرفت هایی که در علم پزشکی اتفاق افتاده بیماری های عفونی هنوز هم از جمله خطرناک ترین بیماری های تهدید کننده جان بشر به شمار می آیند،‌به گونه ای که پیشگیری وکنترل عفونت های بیمارستانی هم اکنون به یکی از دغدغه‌های اصلی مراکز درمانی تبدیل شده است.هدف این کنگره یکپارچه سازی و هماهنگی بین کلیه دستگاه‌ها و نهادهای مرتبط و فعال در حوزه کنترل عفونت و استریلیزاسیون به منظور ایجاد یک عزم ملی می باشد.این كنگره با حمایت دانشگاه علوم پزشکی شهید بهشتی،انجمن کنترل عفونت و مجمع خیرین سلامت کشور و با همکاری معاونت‌های بهداشت‌،‌درمان"
      },
      "keywords": "خبر اخبار دعوت نامه آبادیس در یازدهمین کنگره کنترل عفونت"
    },
    {
      "id": "news-item-15479",
      "section": "news",
      "url": {
        "fa": "/news/15479/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: روز پرستار سال 1402 آبادیس (/news/15479/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› روز پرستار سال 1402 آبادیس\nروز پرستار سال 1402 آبادیس\nخبر\n۲۸ آبان ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\nشرکت دانش بنیان مخازن طبی آبادیس\nطبق رسم هرساله روز پرستار را در تاریخ 28 آبان 1402 مصادف با ولادت حضرت زینب(س)‌جشن گرفت. بعد از دوران کرونا و سال گذشته که آبادیس دلتنگ لبخند پرستاران عزیزمان بود و در طی این سال ها به انتظار لبخند آنها ماند؛ امسال دیدار دوباره لبخند پرستاران را جشن گرفت.\nقرعه‌کشی روز پرستار آبادیس در بستر اینستاگرام انجام شد؛ بدین صورت که پرستاران عزیز می‌بایست زیر پست مربوطه کامنت‌های خود را می‌گذاشتند و در روز یکشنبه 28 آبان در لایو اینستاگرام از میان 4588 کامنت قرعه‌کشی انجام شد.\nاسامی برندگان قرعه کشی روز پرستار\nمخازن طبی آبادیس\nبه شرح زیر می‌باشد:\nبرنده کارت هدیه 5 میلیون تومانی روز پرستار:\nسرکار خانم الهه حسنعلی: پرستار بیمارستان سینا تهران\nبرندگان کارت هدیه 1 میلیون تومانی دیجی کالا روز پرستار 1402:\nسرکار خانم معصومه گودرزی: پرستار بیمارستان امیرالمومنین جوادیه تهران\nسرکار خانم آی‌سن قره: پرستار بیمارستان مهراد\nسرکار خانم ماندانا پیرآلمانی: پرستار بیمارستان طالقانی\nسرکار خانم مریم نیک افعال: پرستار بیمارستان گلسار رشت\nسرکار خانم مونا طریقی اکبرپور: پرستار بیمارستان مدنی کرج\nتاریخ انتشار: ۲۸ آبان ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۴ آذر ۱۴۰۲\nدعوت نامه آبادیس در یازدهمین کنگره کنترل عفونت\nشرکت دانش بنیان مخازن طبی آبادیس از شما سرواران گرامی برای بازدید از غرفه و دستاوردهایش در یازدهمین کنگره تخصصی و پنجمین کنگره بین المللی کنترل عفونت و استریلیزاسیون، مواد و تجهیزات پزشکی دع…\nادامه مطلب ←\n۲۰ آبان ۱۴۰۲\nمراسم نکوداشت پروفسور ولی الله محرابی\nشرکت دانش بنیان مخازن طبی آبادیس به عنوان حامی کودکان و چهره‌های ماندگار پزشکی، در روز پنج شنبه 18 آبان 1402 در مراسم نکوداشت دکتر ولی الله محرابی به عنوان حامی پزشکان و کادر درمان حضور داشت…\nادامه مطلب ←\n۲۹ مهر ۱۴۰۲\nانتشار و چاپ مقاله آبادیس در ژور"
      },
      "keywords": "خبر اخبار روز پرستار سال 1402 آبادیس"
    },
    {
      "id": "news-item-15495",
      "section": "news",
      "url": {
        "fa": "/news/15495/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش کنگره کنترل عفونت ۱۴۰۲ (/news/15495/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش کنگره کنترل عفونت ۱۴۰۲\nگزارش کنگره کنترل عفونت ۱۴۰۲\nخبر\n۲ دی ۱۴۰۲\nزمان مطالعه: ۶ دقیقه\nیازدهمین کنگره تخصصی و پنجمین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی\nدر تاریخ 28 و 29 آذرماه 1402 از ساعت 8 صبح الی 6 بعدازظهر،‌در سالن همایش های بین المللی رازی توسط دانشگاه علوم پزشکی شهید بهشتی برگزار گردید.\nهدف این کنگره یکپارچه سازی و هماهنگی بین کلیه دستگاه‌ها و نهادهای مرتبط و فعال در حوزه کنترل عفونت و استریلیزاسیون به منظور ایجاد یک عزم ملی می باشد؛‌در همین راستا در این کنگره تازه ترین دستاوردها،‌درحوزه کنترل عفونت واستریلیزاسیون،‌مواد و تجهیزات پزشکی مورد بحث و تحلیل صاحب نظران قرار گرفت.\nگزارش ویدیویی از حضور\nشرکت دانش بنیان مخازن طبی آبادیس\nدر یازدهمین کنگره کنترل عفونت و استیریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی\nدر مراسم افتتاحیه‌ی‌کنگره،239 مقاله و 173 پوستر دریافت گردیده‌است که از بین آنها ارائه‌ی 51 مقاله در سالن شماره یک،‌9 کارگاه و 2 مقاله با پانل در سالن شماره دو برگزار شد.\nکنگره کنترل عفونت با ثبت نام 1800 نفر برگزار گردید و بالای 2500 نفر بازدید کننده به همراه داشت؛‌در نمایشگاه این کنگره 29 شرکت تجهیزات پزشکی با محصولاتی در حوزه کنترل عفونت و استریلیزاسیون حضور‌به‌هم‌رسانیدند.\nشرکت دانش بنیان مخازن طبی آبادیس\nدر یازدهمین کنگره کنترل عفونت در غرفه 51 نیز حضور داشت و در کنار دیگر همکاران،‌محصولات خود را در حوزه\nپیشگیری از ابتلا به عفونت‌های بیمارستانی\nارائه نمود.\nبه گزارش روابط عمومی دانشگاه علوم پزشکی شهید بهشتی دکتر زالی رئیس کنگره و دانشگاه علوم پزشکی شهید بهشتی در مراسم افتتاحیه روز سه شنبه 28 آذر ماه اظهار داشتند:” 70 درصد عفونت های بیمارستانی ناشی از مداخلات بهداشتی و درمانی با ساده ترین روش‌ها قابل پیشگیری هستند و می توانند بخش زیادی از بار مالی ناشی از عفونت‌های بیمارستانی را کاهش دهند.”\nوی ایجاد نظام ملی مراقبت پیوسته سلامت در حوزه عفونت‌های بیمارستانی را ضروری برشمرد و ارتقا،‌توسعه و تخمین نظام مراقبت ملی ک"
      },
      "keywords": "خبر اخبار گزارش کنگره کنترل عفونت ۱۴۰۲"
    },
    {
      "id": "news-item-15799",
      "section": "news",
      "url": {
        "fa": "/news/15799/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حضور آبادیس در دومین نمایشگاه سلامت بنیان (/news/15799/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حضور آبادیس در دومین نمایشگاه سلامت بنیان\nحضور آبادیس در دومین نمایشگاه سلامت بنیان\nخبر\n۲۰ دی ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\nبه گزارش خبرگزاری دانشجو‌،‌سید حیدر محمدی‌،‌رئیس سازمان غذا و دارو در نشست خبری دومین نمایشگاه محصولات دانش‌بنیان حوزه غذا دارو و تجهیزات پزشکی اظهار داشت: “سال گذشته نمایشگاه سلامت بنیان با هدف به اشتراک گذاشتن داشته‌ها در حوزه سلامت و دارو با حضور مخاطبان و ذی نفعان برگزار شد و معتقدم در این نمایشگاه توانستیم از شرکت‌های دانش بنیان دعوت کنیم و آخرین دستاورد‌های آن‌ها را به عرصه ظهور بگذاریم.”\nمحمدی با بیان اینکه سال گذشته ۹۰ شرکت در این نمایشگاه حضور داشتند گفت: “در مقایسه با نخستین رویداد‌،‌مشارکت شرکت‌های دانش‌بنیان در دومین رویداد سلامت محور بیش از ۶۰ درصد افزایش داشته است؛‌ این استقبال نشان می‌دهد که هم تعداد شرکت‌های فعال در حوزه سلامت افزایش پیدا کرده و هم اینکه تمایل شرکت‌ها جهت حضور در این رویداد بزرگ افزایش پیدا کرده است”.‌وی در ادامه از حضور ۱۶۶ شرکت در دومین نمایشگاه دانش بنیان‌های سلامت از ۲۴ لغایت ۲۶ دی‌ماه ۱۴۰۲ در محل مصلی تهران خبر داد.\nشرکت دانش بنیان مخازن طبی آبادیس\nبا افتخار حضور خود را در دومین نمایشگاه سلامت بنیان اعلام می‌کند؛ و شما سروران گرامی را به بازدید از غرفه آبادیس به شماره C24 در مصلی تهران دعوت می نماید.\nزمان برگزاری: ۲۴ الی ۲۶ دی ماه ۱۴۰۲ ساعت ۹ الی ۱۷\nمکان برگزاری: تهران‌،‌\nمصلی امام خمینی (ره)‌\n،‌غرفه C21\nمنتظر حضور سبزتان هستیم.\nبرای مشاهده\nگزارش دومین نمایشگاه سلامت بنیان\nکلیک کنید.\nتاریخ انتشار: ۲۰ دی ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۶ دی ۱۴۰۲\nگزارش حضور آبادیس در دومین نمایشگاه سلامت بنیان\nدومین نمایشگاه محصولات دانش بنیان حوزه غذا،‌دارو و تجهیزات پزشکی از تاریخ 24 الی 26 دی ماه 1402 از ساعت 9 صبح الی 5 بعدازظهر،‌در مصلای امام خمینی (ره) برگزار گردید. نمایشگاه سلامت بنیان فرصت…\nادامه مطلب ←\n۲ دی ۱۴۰۲\nگزارش کنگره کنترل عفونت ۱۴۰۲\nیازدهمی"
      },
      "keywords": "خبر اخبار حضور آبادیس در دومین نمایشگاه سلامت بنیان"
    },
    {
      "id": "news-item-15833",
      "section": "news",
      "url": {
        "fa": "/news/15833/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش حضور آبادیس در دومین نمایشگاه سلامت بنیان (/news/15833/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش حضور آبادیس در دومین نمایشگاه سلامت بنیان\nگزارش حضور آبادیس در دومین نمایشگاه سلامت بنیان\nخبر\n۲۶ دی ۱۴۰۲\nزمان مطالعه: ۱ دقیقه\nدومین نمایشگاه محصولات دانش بنیان حوزه غذا،‌دارو و تجهیزات پزشکی\nاز تاریخ 24 الی 26 دی ماه 1402 از ساعت 9 صبح الی 5 بعدازظهر،‌در مصلای امام خمینی (ره) برگزار گردید.\nنمایشگاه سلامت بنیان فرصتی برای به نمایش گذاشتن دستاوردها و یافته‌های تمامی شرکت‌های دانش بنیان در حوزه‌ی سلامت است.\nشرکت دانش بنیان مخازن طبی آبادیس\nدر دومین نمایشگاه سلامت بنیان در غرفه C21 نیز حضور داشت و در سومین روز از نمایشگاه مورخ 26 دی ماه 1402 جناب آقای دکتر سید حیدر محمدی معاون وزیر و رئیس سازمان غذا و دارو،‌به همراه جناب آقای مهندس شاهمرادی مدیرکل اداره تجهیزات پزشکی از غرفه آبادیس بازدید کردند.\nتاریخ انتشار: ۲۶ دی ۱۴۰۲\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۵ اسفند ۱۴۰۲\nنجات زاگرس،‌مسئولیت اجتماعی آبادیس\nنجات زاگرس فرصتی برای طرح یک راهکار عملیاتی، برای جنگل‌های زاگرس در راستای حفظ و نگهداری و احیاء جنگل های سوخته است.\nادامه مطلب ←\n۲۰ دی ۱۴۰۲\nحضور آبادیس در دومین نمایشگاه سلامت بنیان\nشرکت دانش بنیان مخازن طبی آبادیس با افتخار حضور خود را در دومین نمایشگاه سلامت بنیان اعلام می‌کند؛‌و شما سروران گرامی را به بازدید از غرفه آبادیس به شماره C24 در مصلی تهران دعوت می نماید.\nادامه مطلب ←\n۲ دی ۱۴۰۲\nگزارش کنگره کنترل عفونت ۱۴۰۲\nیازدهمین کنگره تخصصی و پنجمین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی در تاریخ 28 و 29 آذرماه 1402 از ساعت 8 صبح الی 6 بعدازظهر،‌در سالن همایش های بین المللی رازی …\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار گزارش حضور آبادیس در دومین نمایشگاه سلامت بنیان"
    },
    {
      "id": "news-item-16094",
      "section": "news",
      "url": {
        "fa": "/news/16094/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: نجات زاگرس،‌مسئولیت اجتماعی آبادیس (/news/16094/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› نجات زاگرس،‌مسئولیت اجتماعی آبادیس\nنجات زاگرس،‌مسئولیت اجتماعی آبادیس\nخبر\n۱۵ اسفند ۱۴۰۲\nزمان مطالعه: ۵ دقیقه\nجنگل‌های زاگرس به‌عنوان یکی از مهم‌ترین ذخایر اکولوژیکی کشور، طی سال‌های گذشته به دلایل متعددی از جمله آتش‌سوزی‌های گسترده، کشاورزی غیر اصولی و فعالیت‌های انسانی، دچار خسارت‌های جبران‌ناپذیری شده‌اند. طبق آمار، تنها در سال ۱۳۹۵ بیش از ۷۵ مورد آتش‌سوزی منجر به نابودی حدود ۹۵۰ هکتار از جنگل‌های زاگرس شد.\nهمایش نجات زاگرس فرصتی است برای طرح یک راهکار عملیاتی، ویژه ی جنگل‌های زاگرس در راستای حفظ و نگهداری و احیاء جنگل های سوخته و جوان سازی جنگل های کهنسال. این راهکار از طریق کاشت هزارن نهال بلوط شروع می شود.\nبدین جهت\nآبادیس\nقدم بزرگی در راستای\nمسئولیت اجتماعی\nخود برداشت و با همکاری شرکت ایده‌پردازان نواندیش فردا با نام تجاری (Dpaper) برای نجات زاگرس به تعداد اعضای خانواده خود که بیش از 400 مرکز درمانی می باشد؛ با کاشت بلوط در روز درختکاری اثرگذاری خود را به طبیعت اثبات کرد و تا اردیبهشت سال 1403 به تعداد 1000 عدد می‌رساند تا در ارتفاعات زاگرس مکانی به نام\nآبادیس\nو به یاد صنعت سلامت کشور ثبت شود.\nبرای مشاهده شناسنامه بلوط‌ها به لینک زیر مراجعه نمایید.\nدر تاریخ سه‌شنبه ۱۵ اسفندماه ۱۴۰۲، همزمان با روز درختکاری، همایش نجات زاگرس با حضور فعالان محیط زیست، متخصصان حوزه منابع طبیعی و حامیان این حرکت مردمی در مرکز همایش‌های بین‌المللی دانشگاه علم و فرهنگ برگزار شد. این رویداد به‌صورت حضوری و آنلاین و با مشارکت حدود ۸۰۰ نفر از علاقه‌مندان و کنشگران حوزه محیط زیست برگزار گردید.\nعلاوه بر شرکت مخازن طبی آبادیس، شرکت شاتل، دیگر برندهای فعال بخش خصوصی و جمعی از هنرمندان مطرح کشور نیز از حامیان این رویداد و پروژه بزرگ کاشت بلوط در زاگرس بودند.\nدر این همایش، بزرگانی که دغدغه حفاظت از محیط زیست را دارند، به سخنرانی و تبادل نظر پرداختند و تأکید کردند که مشارکت صنایع در پویش‌های محیط‌زیستی، گامی مهم در جهت توسعه پایدار است.\nمدیران مخازن طبی آبادیس\nبه پاس همکاری با "
      },
      "keywords": "خبر اخبار نجات زاگرس،‌مسئولیت اجتماعی آبادیس"
    },
    {
      "id": "news-item-16121",
      "section": "news",
      "url": {
        "fa": "/news/16121/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه شرکت پیام گستر با مدیران آبادیس (/news/16121/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه شرکت پیام گستر با مدیران آبادیس\nمصاحبه شرکت پیام گستر با مدیران آبادیس\nخبر\n۲۱ فروردین ۱۴۰۳\nزمان مطالعه: ۱ دقیقه\nشرکت پیام گستر در اولین قسمت از فصل اول کمپین CRM TALK به\nشرکت مخازن طبی آبادیس\nآمدند و با مدیران این مجموعه آقایان نوید و علیرضا حسنعلی مصاحبه کردند.\nدر این مصاحبه علیرضا حسنعلی مدیرعامل شرکت مخازن طبی آبادیس به چالش‌های یکپارچه سازی و مدیریت ارتباطات در صنعت تجهیزات پزشکی، معیارهای انتخاب CRM مناسب برای این صنعت و تجربه‌های ارزشمند شرکت آبادیس در مسیر پیاده سازی CRM اشاره کردند.\nدر ادامه نوید حسنعلی معاونت بازرگانی و فروش شرکت مخازن طبی آبادیس اشاره به این موضوع داشتند که قابلیت ردیابی ثبت دیتا در پیام گستر سبب سهولت در تارگت گذاری ها و ایجاد گزارش‌های منظم برای این مجموعه گردیده است.\nمجموعه پیام گستر،\nشرکت مخازن طبی آبادیس\nرا به عنوان مشتری اثربخش معرفی کردند.\nمشاهده این همکاری در سایت پیام گستر\nتاریخ انتشار: ۲۱ فروردین ۱۴۰۳\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۵ اردیبهشت ۱۴۰۳\nنظرسنجی آبادیس از ایران هلث 1403\nبیست‌و‌پنجمین نمایشگاه بین‌المللی ایران هلث در تاریخ 29 اردیبهشت الی 1 خرداد 1403 از ساعت ۸ الی ۱۵ در محل دائمی نمایشگاه بین المللی برگزار می‌گردد. به نقل از آیمد ۹۰ در این نمایشگاه ۷۰۲ شرکت…\nادامه مطلب ←\n۱۵ اسفند ۱۴۰۲\nنجات زاگرس،‌مسئولیت اجتماعی آبادیس\nنجات زاگرس فرصتی برای طرح یک راهکار عملیاتی، برای جنگل‌های زاگرس در راستای حفظ و نگهداری و احیاء جنگل های سوخته است.\nادامه مطلب ←\n۲۶ دی ۱۴۰۲\nگزارش حضور آبادیس در دومین نمایشگاه سلامت بنیان\nدومین نمایشگاه محصولات دانش بنیان حوزه غذا،‌دارو و تجهیزات پزشکی از تاریخ 24 الی 26 دی ماه 1402 از ساعت 9 صبح الی 5 بعدازظهر،‌در مصلای امام خمینی (ره) برگزار گردید. نمایشگاه سلامت بنیان فرصت…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار مصاحبه شرکت پیام گستر با مدیران آبادیس"
    },
    {
      "id": "news-item-16162",
      "section": "news",
      "url": {
        "fa": "/news/16162/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش کنگره کنترل عفونت ۱۳۹۷ (/news/16162/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش کنگره کنترل عفونت ۱۳۹۷\nگزارش کنگره کنترل عفونت ۱۳۹۷\nخبر\n۲۴ مرداد ۱۳۹۷\nزمان مطالعه: ۳ دقیقه\nهشتمین کنگره تخصصی و دومین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی در تاریخ ۲۱ و ۲۲ مرداد سال ۱۳۹۷، از ساعت ۸ صبح الی ۶ بعد از ظهر در سالن همایش های رازی‌ توسط دانشگاه علوم پزشکی ایران برگزار گردید.\nشعار این کنگره عزم ملی برای شکل گیری نظام یکپارچه رصد،‌پیشگیری و کنترل عفونت در راستای چشم انداز ۱۴۰۴ بود.\nاهداف هشتمین کنگره کنترل عفونت به شرح ذیل تعریف شده بود:\nکاهش عفونت‌های ناشی از مراقبت و خدمات سلامت\nارتقاء سطح سلامت جامعه با ارایه جدیدترین دستاوردهای پژوهشی و علمی\nیکپارچه سازی و هماهنگی دستگاه‌ها ونهادهای فعال درحوزه پیشگیری و کنترل عفونت\nدر این کنگره ۸۱ عنوان مقاله در محورهای اصلی توسط ۲۳۷ پژوهشگر ارائه شد.\nدر مراسم افتتاحيه هشتمین کنگره تخصصی و دومین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی دبیر علمی کنگره جناب آقای دکتر رضا شاه قدمی، دبیر اجرایی کنگره جناب آقای مهندس محمد طهماسبي و رئيس دانشگاه علوم پزشکی ايران جناب آقای دکتر مسعود ناصری‌پور حضور داشتند.\nدکتر شاه قدمی در مراسم افتتاحیه روز یکشنبه 21 مرداد ماه اظهار داشتند: “کنترل عفونت يک فعاليت چند بخشی است که نيازمند همراهي تمامي بخش‌ها و ارگان‌های فعال در اين حوزه است. در واقع افزايش روحيه مسئوليت پذيري و پاسخگويی می‌تواند به کنترل بيشتر عفونت‌های بيمارستانی منجر شود.”\nدر جلسه افتتاحیه، آقای دکتر مسعود ناصری پور به موضوع عفونت‌های بیمارستانی پرداختند و بیان کردند که برای مقابله با این مسئله، لازم است اطلاعات دقیقی جمع‌آوری و برنامه‌ریزی مناسبی انجام شود. او تأکید کرد که برنامه ملی برای ثبت و ارزیابی بیماری‌های عفونی ضروری است و نیازمند کنترل جامع و نظامی یکپارچه است. همچنین، اهمیت استریل‌سازی وسایل و تجهیزات پزشکی را نیز بیان کرد و تأکید کرد که تدوین استانداردهای پزشکی، ارتقاء گایدلاین‌های مربوطه و تأمین منابع مالی و انسانی از موارد اساسی برا"
      },
      "keywords": "خبر اخبار گزارش کنگره کنترل عفونت ۱۳۹۷"
    },
    {
      "id": "news-item-16198",
      "section": "news",
      "url": {
        "fa": "/news/16198/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: نظرسنجی آبادیس از ایران هلث 1403 (/news/16198/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› نظرسنجی آبادیس از ایران هلث 1403\nنظرسنجی آبادیس از ایران هلث 1403\nخبر\n۲۵ اردیبهشت ۱۴۰۳\nزمان مطالعه: ۵ دقیقه\nبیست‌و‌پنجمین نمایشگاه بین‌المللی ایران هلث در تاریخ 29 اردیبهشت الی 1 خرداد 1403 از ساعت ۸ الی ۱۵ در محل دائمی نمایشگاه بین المللی برگزار می‌گردد. به نقل از آیمد ۹۰ در این نمایشگاه ۷۰۲ شرکت حضور دارند؛ و همچنین شرکت‌های خارجی از ۱۴ کشور دنیا در ایران هلث ۲۰۲۴ حضور خواهند داشت.\nایران هلث ۲۰۲۴ با رویکرد توجه به شرکت‌های دانش‌بنیان حوزه سلامت و با محوریت پارک فناوری پردیس برگزار می‌شود. به نقل از دنیای اقتصاد هدف اصلی این نمایشگاه ارتقاء سطح دانش فنی و علمی در حوزه بهداشت و درمان، ارائه راهکارهای نوین برای بهبود خدمات پزشکی و دندانپزشکی، معرفی تجهیزات پزشکی و آزمایشگاهی پیشرفته، ارتقاء کیفیت و ایمنی محصولات دارویی، جذب سرمایه‌گذاری و افزایش همکاری‌های بین‌المللی در زمینه صنایع بهداشت و درمان است.\nافتتاحیه ایران هلث ۲۵ با حضور معاون علمی و فناوری رئیس جمهوری،‌رئیس سازمان غذا و دارو، معاون وزیر صنعت و تجارت روسیه و متخصصین صنعت تجهیزات پزشکی کشور در محل دائمی نمایشگاه‌های بین‌المللی تهران برگزار شد. ایران هلث ۱۴۰۳ حدود ۲۰۰ میهمان خارجی داشته است.\nبه نقل از پارک فناوری پردیس، دهقانی فیروز‌آبادی،معاون علمی،فناوری و اقتصاد دانش‌بنیان رئیس‌جمهور در آیین افتتاح نمایشگاه بیان کرد:امروز صنعت سلامت بسیار توانمند است. اگر مانعی برای این صنعت ایجاد نکنیم،‌ افق‌های بزرگی برای کشور ترسیم خواهد کرد. درطی دوران مختلف سیاست توسعه سلامت و امنیت موردتوجه همه دولت‌هاقرارگرفته است. نتیجه این توجه باعث شده که توان زیرساختی عظیم و برنامه حمایتی قوی در این دو حوزه ایجاد شود.در این دوره نیزحمایت از اقتصاد دانش‌بنیان و توجه به حوزه‌های راهبردی امنیت و سلامت مورد توجه قرار گرفته است.بیشترین حمایت مالی،‌تسهیلات و تنظیم‌گری معاونت علمی نیز مربوط به حوزه سلامت‌است.\nوی افزود: اگر دو اقدام اساسی درکشور اجرایی شود،قطعا اتفاقات کلانی دراین حوزه رخ خواهدداد.‌ اقدام اول،‌این است ک"
      },
      "keywords": "خبر اخبار نظرسنجی آبادیس از ایران هلث 1403"
    },
    {
      "id": "news-item-16300",
      "section": "news",
      "url": {
        "fa": "/news/16300/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مجمع عمومی عادی سالیانه انجمن آمدال (/news/16300/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مجمع عمومی عادی سالیانه انجمن آمدال\nمجمع عمومی عادی سالیانه انجمن آمدال\nخبر\n۳۱ خرداد ۱۴۰۳\nزمان مطالعه: ۱ دقیقه\nمجمع عمومی عادی سالیانه انجمن تولید‌کنندگان و صادر‌کنندگان تجهیزات و ملزومات پزشکی،‌دندانپزشکی،‌آزمایشگاهی و دارویی\nانجمن تولید‌کنندگان و صادر‌کنندگان تجهیزات و ملزومات پزشکی،‌دندانپزشکی،‌آزمایشگاهی و دارویی که یکی از ت\nشکل‌های صنعت تجهیزات پزشکی\nاست؛ نوبت اول مجمع عمومی عادی سالیانه خود را در روز چهارشنبه ۳۰ خرداد ۱۴۰۳ برگزار نمود.\nنوبت اول مجمع عمومی عادی سالیانه انجمن تولید‌کنندگان در نوبت اول در روز چهارشنبه ۳۰ خرداد ۱۴۰۳،‌در دفتر انجمن به آدرس تهران،خیابان سید‌جمال‌ الدین اسد‌آبادی(یوسف آباد)، خیابان ۶۴ شرقی،‌پلاک 10/1 به حد نصاب رسید و براساس ماده ۱۱ و ماده ۱۲ اساسنامه در موعد قانونی با حضور نماینده محترم وزارت کار رسمیت یافت.\nدر این جلسه مدیرعامل مخازن طبی آبادیس و معاونت بازرگانی آن،‌آقایان علیرضا و نوید حسنعلی حضور داشتند.\nبعد از تعیین هیئت رئیسه جلسه آقای … به عنوان رئیس و آقای … به عنوان دبیر و منشی جلسه آقای مهندس رجبی موارد زیر به سمع و نظر حاضرین رسید.\nگزارش عملکرد هیئت مدیره توسط دبیر انجمن سرکارخانم قاسمی\nگزارش مالی توسط خزانه‌دار جناب آقای ضیایی\nگزارش بازرس اصلی انجمن جناب آقای دکتر خسرو حیدری\nگزارش بازرس علی البدل انجمن جناب آقای ریاحی\nسپس طی آن نسبت به تصویب گزارش مالی و جایگزینی بازرس علی البدل به جای بازرس اصلی رای‌گیری شد؛ که طی آن گزارش مالی تصویب شد و جناب آقای دکتر ریاحی جایگزین بازرس اصلی جناب آقای دکتر خسرو حیدری گردید.\nمدیران م\nخازن طبی آبادیس\nاز زحمات جناب آقای دکتر خسرو حیدری تقدیر به عمل آوردند و با آرزوی موفقیت ایشان در\nتشکل‌های دیگر\nبه خصوص مرآت و همکاری با شرکت معظم احیا درمان پیشرفته را در دستور کار خود قرار دادند.\nتاریخ انتشار: ۳۱ خرداد ۱۴۰۳\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۶ مهر ۱۴۰۳\nنظرسنجی آبادیس از ایران مد ۱۴۰۳\nدومین نمایشگاه بین‌المللی ایران مد در ح"
      },
      "keywords": "خبر اخبار مجمع عمومی عادی سالیانه انجمن آمدال"
    },
    {
      "id": "news-item-16311",
      "section": "news",
      "url": {
        "fa": "/news/16311/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران (/news/16311/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات…\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران\nخبر\n۲۵ مهر ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nمجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران(ISOMEE)\nمجمع فوق العاده\nاتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران\nکه یکی از\nتشکل‌های تجهیزات پزشکی ایران\nاست؛ در تاریخ ۲۳ مهر ماه ۱۴۰۱ در سالن همایش های تشکل های اتاق بازرگانی ایران برگزار گردید؛ و در این مجمع مدیرعامل\nمخازن طبی آبادیس\nو معاونت بازرگانی آن،‌آقایان علیرضا و نوید حسنعلی حضور داشتند.\nدر این مجمع علاوه بر گزارش هیئت مدیره،‌دبیر و خزانه دار اتحادیه نسبت به دوره جدید هیئت مدیره رای‌گیری گردید:\nجناب آقای عبدالرضا یعقوب زاده طاری به عنوان رئیس هیئت مدیره\nجناب آقای محمدرضا کمپانی به عنوان نایب رئیس اول هیئت مدیره\nجناب آقای سعید باغبانی جاوید به عنوان نایب رئیس دوم هیئت مدیره\nجناب آقای محمدرضا محمد به عنوان خزانه دار\nجناب آقای محمد گلستانی به عنوان عضو اصلی هیئت مدیره\nجناب آقای امیرحسین عسکری راد به عنوان عضو اصلی هیئت مدیره\nجناب آقای مهدی رضا گلستانی به عنوان عضو اصلی هیئت مدیره\nسرکارخانم ساقی باقری‌نیا به عنوان دبیر\nتاریخ انتشار: ۲۵ مهر ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۱ آبان ۱۴۰۱\nرو نمایی از محصول جدید آبادیس در حوزه کنترل عفونت\nمخازن طبی آبادیس جهت تکمیل سبد محصول خود در حوزه کنترل عفونت بیمارستانی رسیور پزشکی یکبار مصرف را در چرخه تولید محصولات خود قرار داده است. رسیور پزشکی یکبار مصرف ظرفی مدرج، کم عمق و ظاهری کل…\nادامه مطلب ←\n۴ مهر ۱۴۰۱\nحضور نماینده آبادیس در نمایشگاه تجهیزات پزشکی تبریز 1401\nهجدهمین نمایشگاه بین المللی تخصصی پزشکی ایران-تبریز با حضور بیش از 130 غرفه و 80 تولید کننده تخصصی فعال در حوزه (تجهیزات پزشکی، دندانپزشکی، دارویی و آزمایشگاهی تبریز) از تاریخ بیست و پنجم مر…\nادامه مطلب ←\n۴ مهر ۱۴۰۱\nشرکت مخازن طبی آبادیس"
      },
      "keywords": "خبر اخبار مجمع فوق العاده اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی ایران"
    },
    {
      "id": "news-item-16638",
      "section": "news",
      "url": {
        "fa": "/news/16638/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: جلسات مدیران آبادیس با رؤسای بیمارستان‌های ایران (/news/16638/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› جلسات مدیران آبادیس با رؤسای بیمارستان‌های ایران\nجلسات مدیران آبادیس با رؤسای بیمارستان‌های ایران\nخبر\n۲۶ فروردین ۱۴۰۴\nزمان مطالعه: ۲۳ دقیقه\nجلسات مدیران آبادیس با رؤسای بیمارستان‌های ایران در راستای حفاظت از محیط زیست\nامروزه گرمایش زمین یکی از بزرگترین چالش‌های زیست‌محیطی است که به دلیل افزایش گازهای گلخانه‌ای ناشی از فعالیت‌های انسانی مانند سوخت‌های فسیلی، جنگل‌زدایی و صنعتی شدن زندگی روزمره رخ می‌دهد. این پدیده منجر به تغییرات آب‌وهوایی گسترده، ذوب شدن یخ‌های قطبی، افزایش سطح دریاها و نابودی جنگل‌ها، آتش سوزی جنگل‌ها، خشک شدن رودها و تالاب‌ها می‌شود. تلاش برای حفاظت از تنوع زیستی و جنگل‌ها، به همراه آموزش و آگاهی‌بخشی عمومی، می‌تواند نقش مهمی در کاهش اثرات منفی گرمایش زمین و تضمین آینده‌ای پایدار برای نسل‌های آتی ایفا کند.\nزاگرس، به عنوان یکی از مهم‌ترین رشته‌کوه‌های ایران، نقش حیاتی در تأمین منابع آبی، حفظ تنوع زیستی و پایداری اکوسیستم‌های منطقه‌ای دارد. این منطقه با چالش‌های جدی نظیر جنگل‌زدایی، آتش‌سوزی‌ جنگل‌ها و بهره‌برداری بی‌رویه از منابع طبیعی روبه‌رو است که تهدیدی جدی برای محیط زیست و معیشت جوامع محلی محسوب می‌شود. نجات زاگرس نیازمند یک رویکرد جامع و هماهنگ است که شامل حفاظت از جنگل‌ها، بازسازی اراضی تخریب‌شده، توسعه شیوه‌های کشاورزی پایدار و افزایش آگاهی عمومی درباره اهمیت این منطقه است. اقدامات موثر در این زمینه می‌تواند به حفظ و بهبود وضعیت زاگرس، تضمین منابع آبی و حفظ تنوع زیستی آن کمک شایانی کند.\nمجموعه\nآبادیس\nحامی کارزار درخواست نجات زاگرس که توسط انجمن‌های دوستدار طبیعت در تاریخ ۳۰ تیر ماه ۱۴۰۳ آغاز شده است؛ می‌باشد. مدیران مجموعه\nآبادیس\nو پرسنل آن از این کارزار حمایت کرده و این\nکارزار\nرا امضا نمودند.\nآبادیس\nدر راستای شعار و\nمسئولیت اجتماعی\nخود با همکاری شرکت ایده‌پردازان نواندیش فردا قدم بزرگی در حفظ و\nنجات زاگرس\nبرداشت.\nشرکت مخازن طبی آبادیس\nبه تعداد\nاعضای خانواده خود\nکه بیش از 400 مرکز درمانی می‌باشد؛ با کاشت بلوط در روز درختکار"
      },
      "keywords": "خبر اخبار جلسات مدیران آبادیس با رؤسای بیمارستان‌های ایران"
    },
    {
      "id": "news-item-16880",
      "section": "news",
      "url": {
        "fa": "/news/16880/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: نظرسنجی آبادیس از ایران مد ۱۴۰۳ (/news/16880/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› نظرسنجی آبادیس از ایران مد ۱۴۰۳\nنظرسنجی آبادیس از ایران مد ۱۴۰۳\nخبر\n۲۶ مهر ۱۴۰۳\nزمان مطالعه: ۶ دقیقه\nدومین نمایشگاه بین‌المللی ایران مد در حوزه‌های تخصصی تولید و تامین تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و ملزومات دارویی در تاریخ ۱۹ الی ۲۲ مهر ماه ۱۴۰۳ از ساعت ۱۰ الی ۱۷ در محل نمایشگاه بین المللی شهر آفتاب تهران برگزار می‌گردد.\nبه نقل از کمک رسان ایران مد، مزیت اصلی این نمایشگاه بازدیدکننده‌های تخصصی و سالن‌های بهم پیوسته است.\nدر افتتاحیه نمایشگاه ایران مد ۲۰۲۴، روز پنج شنبه ۱۹ مهر ۱۴۰۳، جناب آقای دکتر سعیدلو رییس انجمن تولیدکنندگان تجهیزات پزشکی سخنرانی نمودند. به نقل از آیمد ۹۰ ایشان بیان کردند این نمایشگاه فرصتی است که محصولات داخلی و جهانی با یکدیگر مقایسه شود و توان تولیدکنندگان داخلی برای جهان به نمایش گذاشته شود.دکتر سعیدلو در ادامه صحبت‌های خود با اشاره به چالش‌های اخیر تولیدکنندگان گفت: «قطعی برق در برخی از شهرک‌های صنعتی طی تابستان گذشته، خسارات زیادی به تولیدکنندگان وارد کرد.» وی همچنین با ابراز نگرانی نسبت به آینده افزود: «پیش‌بینی می‌شود که در زمستان امسال با کمبود گاز مواجه شویم؛ بنابراین باید هرچه زودتر برای این مشکل راه‌حلی پیدا کنیم تا از آسیب‌های احتمالی جلوگیری شود.»\nدر ادامه مراسم افتتاحیه نائب رییس اتحادیه بازرگانان تجهیزات پزشکی جناب آقای ابوالفتح صانعی اظهار داشتند تامین تجهیزات پزشکی یک مسئله حیاتی است. ایشان در ادامه سخنرانی خویش از کاهش هزینه‌های درمان با استفاده از فناوری‌ها و تجهیزات پزشکی جدید صحبت نمودند. به نقل\nبه نقل از درمانا، جناب آقای تقدسی‌نژاد مدیر عامل شرکت شهر آفتاب در افتتاحیه نمایشگاه از حضور پرشور شرکت‌های دانش بنیان در نمایشگاه ایران مد ۱۴۰۳ خبر داد. ایشان اعلام نمود؛ تعداد شرکت‌های دانش بنیان در این دوره از ۱۶۰ شرکت‌کننده سال قبل به ۲۵۰ شرکت کننده رسیده است.\nبه نقل از آيمد ۹۰ جناب آقای مهندس شاهمرادی، مدیرکل اداره تجهیزات پزشکی، در افتتاحیه نمایشگاه ایران مد با اشاره به چالش‌های متعدد، نکات مهم"
      },
      "keywords": "خبر اخبار نظرسنجی آبادیس از ایران مد ۱۴۰۳"
    },
    {
      "id": "news-item-16906",
      "section": "news",
      "url": {
        "fa": "/news/16906/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: روز پرستار سال 1403 آبادیس (/news/16906/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› روز پرستار سال 1403 آبادیس\nروز پرستار سال 1403 آبادیس\nخبر\n۲۶ آبان ۱۴۰۳\nزمان مطالعه: ۱ دقیقه\nشرکت دانش بنیان مخازن طبی آبادیس\nبه رسم هر ساله خود در روز پنج شنبه 17 آبان ماه 1403 روز پرستار را برای قدردانی از زحمات و فداکاری‌های بی پایان پرستاران عزیز جشن گرفت؛ و به همین مناسبت قرعه کشی را برگزار کرد.\nاین قرعه کشی در بستر اینستاگرام و از میان 12000 کامنت به صورت لایو برگزار گردید.\nپرستاری، نجات جان ها در سکوت است.\nاسامی برندگان کارت هدیه 5 میلیون تومانی قرعه کشی روز پرستار 1403 :\nجناب آقای منوچهر تفاضلی : پرستار بیمارستان سینا تهران\nجناب آقای ابوالفضل یزدانی : پرستار بیمارستان داراب فارس\nسرکار خانم کبری محمدیان : پرستار بیمارستان\nبرنده کارت هدیه 1 میلیون تومانی قرعه کشی روز پرستار 1403:\nسرکار خانم سمیرا آقائی پرستار بیمارستان میلاد لاهیجان\nتاریخ انتشار: ۲۶ آبان ۱۴۰۳\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۷ آبان ۱۴۰۳\nجلسه همفکری جهت بهبود کنگره کنترل عفونت در آمدال\nجلسه هم‌فکری در راستای بهبود دوازدهمین کنگره تخصصی کنترل عفونت و استریلیزاسیون، مواد و تجهیزات پزشکی در دفتر انجمن تولید‌کنندگان و صادر‌کنندگان تجهیزات و ملزومات پزشکی،‌دندانپزشکی،‌آزمایشگاه…\nادامه مطلب ←\n۲۶ مهر ۱۴۰۳\nنظرسنجی آبادیس از ایران مد ۱۴۰۳\nدومین نمایشگاه بین‌المللی ایران مد در حوزه‌های تخصصی تولید و تامین تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و ملزومات دارویی در تاریخ ۱۹ الی ۲۲ مهر ماه ۱۴۰۳ از ساعت ۱۰ الی ۱۷ در محل ن…\nادامه مطلب ←\n۳۱ خرداد ۱۴۰۳\nمجمع عمومی عادی سالیانه انجمن آمدال\nمجمع عمومی عادی سالیانه انجمن تولید‌کنندگان و صادر‌کنندگان تجهیزات و ملزومات پزشکی،‌دندانپزشکی،‌آزمایشگاهی و دارویی انجمن تولید‌کنندگان و صادر‌کنندگان تجهیزات و ملزومات پزشکی،‌دندانپزشکی،‌آز…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار روز پرستار سال 1403 آبادیس"
    },
    {
      "id": "news-item-16916",
      "section": "news",
      "url": {
        "fa": "/news/16916/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: دعوت نامه آبادیس از دوازدهمین کنگره کنترل عفونت (/news/16916/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› دعوت نامه آبادیس از دوازدهمین کنگره کنترل عفونت\nدعوت نامه آبادیس از دوازدهمین کنگره کنترل عفونت\nخبر\n۱۸ آذر ۱۴۰۳\nزمان مطالعه: ۲ دقیقه\nشرکت دانش بنیان مخازن طبی آبادیس\nپیشرو در صنعت کنترل عفونت بیمارستانی و بزرگترین تولید کننده کیسه ساکشن یکبار مصرف در ایران مفتخر است شما سرور گرامی را به بازدید از غرفه خود در دوازدهمین کنگره تخصصی کنترل عفونت و استریلیزاسیون مواد و تجهیزات پزشکی دعوت نماید.\nزمان برگزاری: ۲۷ و ۲۸ آذر ماه ۱۴۰۳ از ساعت ۸:۳۰ الی ۱۷\nمکان برگزاری:\nدانشگاه علوم پزشکی ایران، سالن همایش های رازی\n، غرفه ۵۱ و ۵۲\nدوازدهمین کنگره تخصصی و ششمین کنگره بین المللی کنترل عفونت و استریلیزاسیون مواد و تجهیزات پزشکی در تاریخ 27 و 28 آذرماه 1403 در سالن همایش های بین المللی رازی دانشگاه علوم پزشکی ایران با حمایت دانشگاه علوم پزشکی شهید بهشتی، مجمع خیرین سلامت کشور، و با همکاری معاونت‌ های بهداشت و درمان و توسعه وزارت بهداشت، درمان و آموزش پزشکی، سازمان غذا و دارو، سازمان جهانی بهداشت، مرکز تحقیقات بیماری‌های عفونی و گرمسیری، مرکز مدیریت بیمارستانی و تعالی خدمات بالینی، انجمن کنترل عفونت، مرکز سلامت محیط و کار، مرکز مدیریت بیماری‌های واگیر، مرکز نظارت و اعبتار بخشی امور درمان، دفتر توسعه منابع فیزیکی و امور عمرانی وزارت بهداشت، دفتر ارزیابی فناوری تدوین استاندارد و تعرفه سلامت، دانشگاه علوم پزشکی ایران، دانشگاه علوم پزشکی تهران، اداره کل استاندارد استان تهران، سازمان تامین اجتماعی، سازمان حفاظت محیط زیست، شهرداری تهران، پژوهشگاه استاندارد، سازمان جهانی استریل، سازمان پژوهش های علمی و صنعتی ایران و آزمایشگاه مرجع سلامت برگزار می‌گردد.\nاهداف کنگره:\nکاهش عفونت‌های ناشی از مراقبت و خدمات سلامت.\nارتقاء سطح سلامت جامعه با ارایه جدیدترین دستاوردهای پژوهشی و علمی.\nیکپارچه سازی و هماهنگی دستگاه‌ها ونهادهای فعال درحوزه پیشگیری و کنترل عفونت.\nشعار کنگره کنترل عفونت 1403:\nعزم ملی جهت شکل گیری نظام یکپارچه پیشگیری وکنترل عفونت در راستای چشم انداز 1404.\nبرای اطلاع از بر"
      },
      "keywords": "خبر اخبار دعوت نامه آبادیس از دوازدهمین کنگره کنترل عفونت"
    },
    {
      "id": "news-item-16921",
      "section": "news",
      "url": {
        "fa": "/news/16921/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حضور آبادیس در کنگره بین المللی ایران کلین 1403 (/news/16921/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حضور آبادیس در کنگره بین المللی ایران کلین 1403\nحضور آبادیس در کنگره بین المللی ایران کلین 1403\nخبر\n۱۲ آذر ۱۴۰۳\nزمان مطالعه: ۱ دقیقه\nاولین دوره نمایشگاه بین المللی ایران کلین 2025 و اولین کنگره جامع پیشگیری از عفونت‌های بیمارستانی و ارتقاء کیفیت خدمات بهداشتی و استریلیزاسیون در تاریخ\n۲۶\nتا ۲۸ دی‌ ماه ۱۴۰۳\nدر\nهتل المپیک تهران\nبرگزار می‌گردد.\nشرکت دانش بنیان مخازن طبی آبادیس فعال در حوزه کنترل عفونت بیمارستانی در اولین دوره از نمایشگاه ایران کلین در کنار دیگر شرکت‌های فعال در این حوزه حضور به عمل می‌رساند.\nزمان برگزاری: ۲۶ الی ۲۸ دی ماه ۱۴۰۳ از ساعت ۹ الی ۱۷\nمکان برگزاری:\nهتل المپیک تهران\n، غرفه C10\nاهداف نمایشگاه ایران کلین:\nنمایش به روز ترین دستگاه‌ها و ماشین آلات نظافت صنعتی\nنمایش به روز ترین محصولات شوینده با مصارف عمومی و صنعتی\nنمایش به روز ترین دستگاه‌ها و ماشین آلات نظافت شهری\nمعرفی محصولات با فناوری‌های نوین\nارائه راهکارهای نوین برای نظافت و بهداشت در مصارف خانگی، بیمارستانی، هتلی و شهر نشینی\nایجاد فرصتی برای تبادل نظر و تعامل بین فعالان صنعت نظافت و شوینده\nتوسعه بازار و افزایش صادرات محصولات ایرانی\nمخاطبان نمایشگاه ایران کلین:\nتولیدکنندگان مواد شوینده و بهداشتی\nتولیدکنندگان ماشین آلات و تجهیزات نظافتی صنعتی\nمراکز تجاری و خدماتی\nشرکت‌های خدماتی نظافتی\nبیمارستان‌ها، هتل‌ها و مراکز اقامتی\nشهرداری‌ها و سازمان‌های متولی نظافت شهری\nعموم مردم\nرستوران‌ها و آشپزخانه‌های صنعتی\nباشگاه های ورزشی و کلینیک‌های زیبایی\nمتخصصین بهداشت محیط کار و پشتیبانی سازمان‌ها و شرکت‌ها\nناوگان حمل و نقل (هوایی، دریایی و زمینی)\nسازمان محیط زیست\nفرودگاه‌ها، ایستگاه های راه آهن و پایانه مسافربری\nدر روز دوشنبه ۱۲ آذر ماه ۱۴۰۳ ستاد برگزاری نمایشگاه ایران کلین با مدیرعامل مجموعه مخازن طبی آبادیس جناب آقای مهندس علیرضا حسنعلی اولین\nمصاحبه‌\nرا در خصوص زمینه فعالیت مجموعه آبادیس درحوزه کنترل و پیشگیری عفونت و همچنین حضور آبادیس نمایشگاه ایران کلین انجام دادند.\nبرای مشاهده کامل گزا"
      },
      "keywords": "خبر اخبار حضور آبادیس در کنگره بین المللی ایران کلین 1403"
    },
    {
      "id": "news-item-17014",
      "section": "news",
      "url": {
        "fa": "/news/17014/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: جلسه همفکری جهت بهبود کنگره کنترل عفونت در آمدال (/news/17014/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› جلسه همفکری جهت بهبود کنگره کنترل عفونت در آمدال\nجلسه همفکری جهت بهبود کنگره کنترل عفونت در آمدال\nخبر\n۲۷ آبان ۱۴۰۳\nزمان مطالعه: ۱ دقیقه\nجلسه هم‌فکری در راستای بهبود دوازدهمین کنگره تخصصی کنترل عفونت و استریلیزاسیون، مواد و تجهیزات پزشکی در دفتر انجمن تولید‌کنندگان و صادر‌کنندگان تجهیزات و ملزومات پزشکی،‌دندانپزشکی،‌آزمایشگاهی و دارویی\nجلسه همفکری در راستای بهبود کنگره کنترل عفونت در انجمن تولیدکنندگان با حضور مدیران شرکت‌های فعال در حوزه کنترل عفونت با دبیر علمی کنگره کنترل عفونت جناب آقای دکتر شاه قدمی و همچنین دبیر اجرایی کنگره کنترل عفونت جناب آقای مهندس طهماسبی در روز شنبه 26 آبان ماه 1403، در محل دفتر انجمن تهران تشکیل گردید.\nدر این جلسه معاونت بازرگانی\nشرکت دانش بنیان مخازن طبی آبادیس\n، مهندس نوید حسنعلی به همراه آقای مهندس غلامین مدیریت شرکت توسن تجهیز، آقای مهندس کلهر مدیریت شرکت آلتون و همچنین مدیران شرکت‌های به‌بان شیمی، چالیان طب، سازگر و برخی دیگر از شرکت‌های فعال در حوزه کنترل عفونت حضور داشتند.\nدر این جلسه نقاط قوت و ضعف کنگره تخصصی کنترل عفونت و استریلیزاسیون، مواد و تجهیزات پزشکی در سال‌های گذشته مطرح شد؛ و همچنین متخصصین این حوزه راهکارهایی جهت بهبود کنگره کنترل عفونت ارائه دادند.\nتاریخ انتشار: ۲۷ آبان ۱۴۰۳\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۸ آبان ۱۴۰۳\nگفت‌وگوی سرکار خانم دکتر محرز درباره نمایشگاه ایران کلین\nهم‌زمانی نمایشگاه ایران کلین و کنگره کنترل عفونت؛ گامی مؤثر به سوی بیمارستان‌های ایمن‌تر در گفت‌وگو با دکتر مینو محرز، متخصص بیماری‌های عفونی، اهمیت برگزاری هم‌زمان نمایشگاه ایران کلین و کنگ…\nادامه مطلب ←\n۲۶ آبان ۱۴۰۳\nروز پرستار سال 1403 آبادیس\nشرکت دانش بنیان مخازن طبی آبادیس به رسم هر ساله خود در روز پنج شنبه 17 آبان ماه 1403 روز پرستار را برای قدردانی از زحمات و فداکاری‌های بی پایان پرستاران عزیز جشن گرفت؛ و به همین مناسبت قرعه …\nادامه مطلب ←\n۲۶ مهر ۱۴۰۳\nنظرسنجی آبادیس از ایرا"
      },
      "keywords": "خبر اخبار جلسه همفکری جهت بهبود کنگره کنترل عفونت در آمدال"
    },
    {
      "id": "news-item-17024",
      "section": "news",
      "url": {
        "fa": "/news/17024/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گفت‌وگوی تیترکوتاه با مدیرعامل شرکت مخازن طبی آبادیس درباره نمایشگاه ایران کلین (/news/17024/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گفت‌وگوی تیترکوتاه با مدیرعامل شرکت مخازن طبی آبادیس درباره …\nگفت‌وگوی تیترکوتاه با مدیرعامل شرکت مخازن طبی آبادیس درباره نمایشگاه ایران کلین\nخبر\n۱۳ آذر ۱۴۰۳\nزمان مطالعه: ۵ دقیقه\nدر روز دوشنبه ۱۲ آذر ماه ۱۴۰۳، تیتر کوتاه با مدیرعامل\nشرکت دانش بنیان مخازن طبی آبادیس\nجناب آقای مهندس علیرضا حسنعلی اولین مصاحبه‌ را در خصوص زمینه فعالیت مجموعه آبادیس درحوزه کنترل و پیشگیری عفونت و همچنین\nحضور آبادیس نمایشگاه ایران کلین\nانجام دادند. در ادامه متن کامل این گفت و گو را مطالعه فرمایید.\nدر گفت‌وگوی تیترکوتاه با مدیرعامل شرکت مخازن طبی آبادیس مطرح شد:\nنمایشگاه ایران کلین از سیستم پیشرفته هوش تجاری استفاده کند\nعلیرضا حسنعلی گفت: از تصمیم گیران سلامت کشور در این حوزه انتظار داریم تا در کنگره های تخصصی حوزه سلامت شهری شرکت کنند و از مقالات و دانش های بروز که در این کنگره ها ارائه می‌شود نهایت استفاده را ببرند و در راستای توسعه و تغییرات اساسی در این صنعت از آن ها بهره مند شوند.\nشرکت دانش بنیان مخازن طبی آبادیس با نگاه نو در صنعت تجهیزات پزشکی آمده است تا گامی اثر گذار در کنترل عفونت های بیمارستانی بردارد. ماموریت شرکت دانش بنیان مخازن طبی آبادیس ارائه راهکارها و محصولات تخصصی در این حوزه با نگاهی متمرکز بر روی مدیریت هوشمند زباله های بیمارستانی و جلوگیری از انتشار عفونت های احتمالی پس از عمل برای بیماران است و چشم انداز آبادیس کنترل و حذف عفونت های مرتبط با جمع آوری ضایعات حین و ‌پس از عمل و همچنین تحقیق و توسعه برای تولید محصولات مرتبط با کنترل عفونت در مراکز درمانی در راستای توسعه پایدار است.\nشرکت دانش بنیان مخازن طبی آبادیس در ایران به عنوان بزرگترین تولیدکننده کیسه ساکشن یک بار مصرف بیش از ۴۷۵ مرکز درمانی را تا تاریخ انتشار این خبر تجهیز کرده (آمار به‌روز سال ۱۴۰۵: ۱٬۲۸۴ مرکز درمانی فعال و ۱٬۲۸۴ مرکز در ۳۱ استان) و هم اکنون با ایجاد زیر ساخت مناسب نرم افزاری و سخت افزاری و با بهره گیری از نیروهای کارآمد در واحد تولیدی و شبکه توزیع و فروش خود، آماده صادرات به کشورهای خاورمیانه، حوزه قفقاز، شمال آفریقا و امریکای مرکزی است.\nبه همین منظور و "
      },
      "keywords": "خبر اخبار گفت‌وگوی تیترکوتاه با مدیرعامل شرکت مخازن طبی آبادیس درباره نمایشگاه ایران کلین"
    },
    {
      "id": "news-item-17068",
      "section": "news",
      "url": {
        "fa": "/news/17068/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حمایت آبادیس از کارزار مطالبات معوق تجهیزات پزشکی (/news/17068/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حمایت آبادیس از کارزار مطالبات معوق تجهیزات پزشکی\nحمایت آبادیس از کارزار مطالبات معوق تجهیزات پزشکی\nخبر\n۵ دی ۱۴۰۳\nزمان مطالعه: ۳ دقیقه\nدرخواست آبادیس از جامعه صنعت سلامت کشور\nهمکاران عزیز و ارجمند، مدیران محترم شرکت‌ها، دانشگاه‌ها، هیئت مدیره تمامی تشکل‌ها، پرسنل محترم، رسانه‌های محترم و تمامی فعالان صنعت سلامت و تجهیزات پزشکی:\nصنعت تجهیزات پزشکی، یکی از ارکان حیاتی نظام سلامت کشور است که وظیفه تأمین ابزار و تجهیزات لازم برای نجات جان بیماران و بهبود کیفیت زندگی را بر عهده دارد. اما متأسفانه، شرکت‌های فعال در این صنعت به دلیل معوقات انباشته و تأخیر در پرداخت‌ها، با چالش‌های جدی مواجه هستند که بقای این صنعت را به خطر انداخته است.\nاکنون زمان آن رسیده که برای دفاع از حقوق خود و حفظ این بخش حیاتی، یک‌صدا و متحد شویم. کارزار وصول معوقات شرکت‌های تجهیزات پزشکی فرصتی است برای نشان دادن اتحاد و مطالبه‌گری در جهت احقاق حقوقمان. این اقدام کوچک اما مهم می‌تواند گامی مؤثر برای اصلاح وضعیت موجود باشد.\nما از شما مدیران محترم شرکت‌ها، رؤسای دانشگاه‌ها، و تمامی فعالان این حوزه دعوت می‌کنیم تا با امضای این کارزار، صدای جمعی خود را به گوش مسئولان برسانیم. با مشارکت و همبستگی همه ما، می‌توانیم برای یک‌بار هم که شده، یک حرکت ملی و تأثیرگذار انجام دهیم و حق خود را از این مسیر پیگیری کنیم.\nاین امضا، کوچک‌ترین اقدامی است که می‌توانیم برای رسیدن به حقوقمان انجام دهیم. بیایید با هم پشت یکدیگر بایستیم و ثابت کنیم که اتحاد، قوی‌ترین ابزار برای رسیدن به اهداف بزرگ است.\nاز شما خواهشمندیم که این کارزار را امضا کنید و با به اشتراک گذاشتن آن در رسانه‌ها و شبکه‌های اجتماعی، در گسترش این حرکت سهیم باشید.\nبرای امضا و حمایت از کارزار به\nلینک\nزیر مراجعه فرمایید.\nامضای شما چه تأثیری دارد؟\n نمایش ویژه\nپس از امضای هزار نفر، این مطالبه برای ۲۴ ساعت در صفحه اصلی کارزار با برچسب ویژه نمایش داده می‌شود.\n ثبت رسمی مطالبه\nدر صورت رسیدن به ۲ هزار امضا، مطالبه شما در دبیرخانه سازمان مورد نظر ث"
      },
      "keywords": "خبر اخبار حمایت آبادیس از کارزار مطالبات معوق تجهیزات پزشکی"
    },
    {
      "id": "news-item-17077",
      "section": "news",
      "url": {
        "fa": "/news/17077/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش حضور آبادیس در کنگره کنترل عفونت ۱۴۰۳ (/news/17077/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش حضور آبادیس در کنگره کنترل عفونت ۱۴۰۳\nگزارش حضور آبادیس در کنگره کنترل عفونت ۱۴۰۳\nخبر\n۳۰ آذر ۱۴۰۳\nزمان مطالعه: ۹ دقیقه\nگزارش تصویری از حضور شرکت دانش بنیان مخازن طبی آبادیس در دوازدهمین کنگره تخصصی و ششمین کنگره بین المللی کنترل عفونت و استریلیزاسیون مواد، تجهیزات پزشکی:\nدوازدهمین کنگره تخصصی و ششمین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌ و‌ تجهیزات پزشکی\nدر تاریخ ۲۷ و ۲۸ آذرماه ۱۴۰۳ از ساعت ۸:۳۰ صبح الی ۶ بعدازظهر،‌در سالن همایش‌های بین المللی رازی،دانشگاه علوم پزشکی ایران برگزار گردید.\nدوازدهمین کنگره تخصصی کنترل عفونت\nبا حضور\n۱۲۷۵\nبازدیدکننده\nاز جمله مدیران بیمارستان‌ها، پزشکان، پرستاران، کارشناسان کنترل عفونت، کارشناسان بهداشت محیط و بهداشت حرفه‌ای، مسئولین CSR و CSSD برگزار شد. در این کنگره\n۲۹\nشرکت\nغرفه داشتند و فرصتی برای معرفی محصولات و خدمات خود به مخاطبان این صنعت یافتند.\nهدف کنگره کنترل عفونت ۱۴۰۳ کاهش عفونت‌های ناشی از مراقبت و خدمات سلامت، ارتقاء سطح سلامت جامعه با ارایه جدیدترین دستاوردهای پژوهشی و علمی و یکپارچه سازی و هماهنگی دستگاه‌ها ونهادهای فعال درحوزه پیشگیری و کنترل عفونت بود.\nگزارش دوربین سلامت از دوازدهمین کنگره تخصصی و ششمین کنگره بین المللی کنترل عفونت و استریلیزاسیون، مواد و تجهیزات پزشکی:\nمراسم افتتاحیه این کنگره در روز سه شنبه ۲۷ آذر ۱۴۰۳ در سالن یک مرکز همایش‌های رازی از ساعت ۸:۳۰ الی ۱۰:۳۰ برگزار شد. در مراسم افتتاحیه جناب آقایان دکتر شاهقدمی، دکتر نوروزی، دکتر زالی، دکتر شهریاری، دکتر انصاری، دکتر رئیسی، دکتر عبادی، دکتر واعظی، دکتر جندقی و سرکار خانم دکتر قربانی در راستای اهداف و شعار کنگره سخنرانی نمودند.\nمصاحبه جناب آقای دکتر شاهقدمی دبیر علمی کنگره کنترل عفونت در برنامه مثبت سلامت شبکه سلامت سیما:\nدر مراسم افتتاحیه دوازدهمین کنگره تخصصی کنترل عفونت دکتر علیرضا زالی، رئیس دانشگاه علوم پزشکی شهید بهشتی، بر لزوم تدوین سند ملی برای پیشگیری و کاهش عفونت‌های بیمارستانی تأکید کرد. وی شست‌وشوی صحیح دست‌ه"
      },
      "keywords": "خبر اخبار گزارش حضور آبادیس در کنگره کنترل عفونت ۱۴۰۳"
    },
    {
      "id": "news-item-17128",
      "section": "news",
      "url": {
        "fa": "/news/17128/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گفت‌وگوی سرکار خانم دکتر محرز درباره نمایشگاه ایران کلین (/news/17128/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گفت‌وگوی سرکار خانم دکتر محرز درباره نمایشگاه ایران کلین\nگفت‌وگوی سرکار خانم دکتر محرز درباره نمایشگاه ایران کلین\nخبر\n۲۸ آبان ۱۴۰۳\nزمان مطالعه: ۳ دقیقه\nهم‌زمانی نمایشگاه ایران کلین و کنگره کنترل عفونت؛ گامی مؤثر به سوی بیمارستان‌های ایمن‌تر\nدر گفت‌وگو با دکتر مینو محرز، متخصص بیماری‌های عفونی، اهمیت برگزاری هم‌زمان نمایشگاه ایران کلین و کنگره جامع پیشگیری از عفونت‌های بیمارستانی برای ارتقای کیفیت خدمات بهداشتی و کنترل بهتر عفونت‌ها بررسی شد.\nدکتر مینو محرز در این گفتگو تاکید کرد: هم‌زمانی برگزاری این دو رویداد فرصتی طلایی برای بهبود کیفیت خدمات درمانی و پیشگیری از عفونت‌ها به ویژه در محیط‌های بیمارستانی فراهم می‌آورد.\nاو افزود: نادیده گرفتن خطرات عفونت‌های بیمارستانی و مصرف بی‌رویه آنتی‌بیوتیک‌ها می‌تواند پیامدهای فاجعه‌آمیزی برای سلامت عمومی داشته باشد. افزایش مقاومت میکروبی در نتیجه استفاده غیرضروری از آنتی‌بیوتیک‌ها، درمان عفونت‌ها را دشوارتر می‌کند و این امر به تهدیدهای جدی‌تری برای بیماران به‌ویژه در بیمارستان‌ها منجر می‌شود. این روند می‌تواند باعث افزایش مرگ‌ومیر ناشی از عفونت‌های مقاوم به درمان شود، به‌طوری‌که حتی عمل‌های جراحی ساده نیز به خطر بیفتند.\nبحران‌های بهداشتی در صورت ادامه روند کنونی\nدکتر محرز در ادامه هشدار داد که در صورت عدم اصلاح روندهای درمانی و کنترل عفونت‌ها، شاهد بحران‌های بهداشتی گسترده‌تری خواهیم بود که فشار مضاعفی بر سیستم‌های درمانی و جامعه وارد می‌آورد.\nاو گفت: «پیشگیری از عفونت، به‌ویژه عفونت‌های بیمارستانی، از درمان آن مهم‌تر است. بیمارستان‌ها باید پروتکل‌های بهداشتی را به دقت رعایت کنند و مصرف آنتی‌بیوتیک‌ها به حداقل برساند. برگزاری کنگره جامع پیشگیری از عفونت‌ها کمک خواهد کرد که تمرکز بیشتری بر کنترل عفونت‌ها و پیشگیری از وقوع آنها داشته باشیم تا تنها درمان عفونت‌ها.\nافزایش مرگ و میر ناشی از عفونت‌های مقاوم به درمان\nاین متخصص بیماری‌های عفونی اضافه کرد: مرگ‌ومیر ناشی از عفونت‌های مقاوم به درمان به شدت در حال افزایش ا"
      },
      "keywords": "خبر اخبار گفت‌وگوی سرکار خانم دکتر محرز درباره نمایشگاه ایران کلین"
    },
    {
      "id": "news-item-17173",
      "section": "news",
      "url": {
        "fa": "/news/17173/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش حضور شرکت مخازن طبی آبادیس در ایران کلین ۲۰۲۵ (/news/17173/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش حضور شرکت مخازن طبی آبادیس در ایران کلین ۲۰۲۵\nگزارش حضور شرکت مخازن طبی آبادیس در ایران کلین ۲۰۲۵\nخبر\n۲۹ دی ۱۴۰۳\nزمان مطالعه: ۱۸ دقیقه\nشرکت دانش بنیان مخازن طبی آبادیس\n، اولین و بزرگترین تولیدکننده\nکیسه ساکشن یکبار مصرف\nدر ایران، در اولین کنگره جامع پیشگیری از عفونت‌های بیمارستانی و ارتقای کیفیت خدمات بهداشتی، تجهیزات پزشکی و استریلیزاسیون و نمایشگاه تخصصی ایران کلین ۲۰۲۵ که در تاریخ ۲۶ تا ۲۸ دی‌ماه ۱۴۰۳ در هتل المپیک تهران برگزار شد، حضور فعال و چشم‌گیری داشت.\nاین کنگره با حضور متخصصان، دانشگاهیان و فعالان حوزه سلامت، همزمان با برگزاری\nنمایشگاه بین‌المللی ایران کلین\n، فرصت مناسبی برای شرکت‌ها و متخصصان فراهم کرد تا دستاوردها و نوآوری‌های خود را در حوزه کنترل عفونت، پیشگیری از عفونت‌های بیمارستانی، بهبود کیفیت خدمات بهداشتی و استریلیزاسیون به نمایش بگذارند.\nشعار این کنگره\n“\nکنترل عفونت، آینده‌ای بدون بحران\n“\nبود؛ از این رو کنگره با هدف ارتقای سطح آگاهی و آموزش در زمینه‌های مختلف کنترل عفونت، پیشگیری از بیماری‌های نوپدید و بازپدید، فناوری‌های نوین در گندزدایی تجهیزات پزشکی، مدیریت بحران‌های زیستی و ایمنی کادر درمان برگزار شد. از جمله محورهای اصلی این کنگره می‌توان به موارد زیر اشاره کرد:\nنظام مراقبت سندرومیک و رویکرد به بیماری‌های نوپدید و بازپدید\nاستراتژی‌های مراقبت و ایزولاسیون بیماران پرخطر\nاصول و فناوری‌ها در گندزدایی تجهیزات پزشکی و ضدعفونی محیط\nمقاومت میکروبی و استراتژی‌های مدیریت بهینه مصرف آنتی‌بیوتیک‌ها\nکاربرد هوش مصنوعی در پیشگیری و کنترل عفونت\nبازدید از نمایشگاه مجازی ایران کلین\nاگر موفق به بازدید حضوری از نمایشگاه ایران کلین نشده‌اید،\nنمایشگاه مجازی ایران کلین\nبه شما این امکان را می‌دهد تا از طریق اینترنت به تمام بخش‌ها و غرفه‌های نمایشگاه دسترسی داشته باشید. برای بازدید آنلاین اینجا\nکلیک\nکنید.\nبه نقل از\nتیتر کوتاه\n، مراسم افتتاحیه کنگره در تاریخ ۲۶ دی‌ماه با حضور مقام‌های برجسته دولتی و متخصصان حوزه سلامت برگزار شد. از جمله سخنرانا"
      },
      "keywords": "خبر اخبار گزارش حضور شرکت مخازن طبی آبادیس در ایران کلین ۲۰۲۵"
    },
    {
      "id": "news-item-17194",
      "section": "news",
      "url": {
        "fa": "/news/17194/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مجمع و انتخابات انجمن آمدال (/news/17194/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مجمع و انتخابات انجمن آمدال\nمجمع و انتخابات انجمن آمدال\nخبر\n۲ بهمن ۱۴۰۳\nزمان مطالعه: ۴ دقیقه\nمجمع و انتخابات انجمن صنفی تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی (آمدال)\nانتخابات انجمن صنفی تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی (AMEDAL) در روز دوشنبه 1 بهمن 1403 در اتاق اصناف تهران برگزار شد. این رویداد با حضور 90 عضو از مجموع 415 عضو انجمن رسمیت یافت و در فضایی پرانرژی و مشارکت‌محور برگزار گردید. نتیجه این انتخابات، مشخص شدن اعضای جدید هیئت مدیره و بازرس‌های انجمن بود.\nکاندیدای این دوره از انتخابات\nانجمن آمدال\nشامل خانم ها قاسمی و یزدانی، آقایان اطیابی، براتی، سعیدلو، روحی نیاسر، ضیائی، عرفانیان شهابی، علایی طباطبایی، محمدی، مرتضوی، مستعلی پور، معروفی، مفیدی شمیرانی، واحدی، ریاحی و شاهمرادی مقدم بودند. رقابت میان این افراد نشان‌دهنده حضور چهره‌های برجسته و متخصص در صنعت تجهیزات پزشکی است.\nاعضای هیئت مدیره منتخب انجمن آمدال\nدر این دوره، اعضای هیئت مدیره منتخب\nانجمن آمدال\nشامل خانم قاسمی، آقایان ضیایی، سعیدلو، مستعلی‌پور، مفیدی، معروفی و براتی هستند. آقای مصطفی ریاحی نیز با 66 رأی به عنوان بازرس اصلی و آقای شاهمرادی با 29 رأی به عنوان بازرس علی‌البدل انتخاب شدند.\nدستاوردهای انجمن آمدال در دوره دوازدهم\nسرکارخانم مریم قاسمی، دبیر انجمن، در گزارشی عملکرد هیئت مدیره دوره دوازدهم (1401 تا 1403) را تشریح کرد. او به برگزاری 82 جلسه هیئت مدیره و 230 جلسه برون‌سازمانی اشاره کرد و از امضای تفاهم‌نامه‌ای برای برگزاری نمایشگاه ایران مِد به مدت پنج سال خبر داد.\nافتتاح شوروم دائمی تجهیزات پزشکی، برگزاری پاویون انجمن در نمایشگاه‌های آلمان و روسیه از دیگر دستاوردهای این دوره بود. همچنین ثبت شرکت تعاونی تولیدکنندگان برای تأمین مواد اولیه اعضای انجمن، یکی از گام‌های اساسی در راستای حمایت از تولیدکنندگان بوده است.\nآغاز فعالیت شرکت تعاونی انجمن برای تأمین مواد اولیه\nجناب آقای مصطفی ر"
      },
      "keywords": "خبر اخبار مجمع و انتخابات انجمن آمدال"
    },
    {
      "id": "news-item-17214",
      "section": "news",
      "url": {
        "fa": "/news/17214/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه مدیران آبادیس با گروه تمپا (/news/17214/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه مدیران آبادیس با گروه تمپا\nمصاحبه مدیران آبادیس با گروه تمپا\nخبر\n۱۳ دی ۱۴۰۳\nزمان مطالعه: ۶ دقیقه\nمصاحبه مدیران شرکت مخازن طبی آبادیس با گروه تمپا: چالش‌ها و مطالبات صنعت تجهیرات پزشکی\nچهارشنبه، ۱۲ دی ۱۴۰۳،\nشرکت مخازن طبی آبادیس\nمیزبان\nتیم رسانه‌ای گروه تمپا\nبود تا درباره مشکلات و چالش‌های اساسی صنعت تجهیزات پزشکی ایران گفت‌وگویی صریح و صمیمی با مدیران این مجموعه داشته باشند. در این مصاحبه که توسط\nمجتبی خشامی\nانجام شد، نوید حسنعلی (رئیس هیئت‌مدیره) و علیرضا حسنعلی (مدیرعامل) به ارائه دیدگاه‌ها و دغدغه‌های خود پرداختند.\nمدیران این شرکت دانش‌بنیان که از فعالان پیشرو در زمینه تولید\nکیسه‌ ساکشن یکبار مصرف\nهستند، در این گفت‌وگو به مشکلات ناشی از\nمطالبات معوقه شرکت‌های تجهیزات پزشکی\n، چالش‌های حذف ارز ترجیحی و همچنین نمایشگاه‌ها و تشکل‌های تجهیزات پزشکی پرداختند.\nدر شرایطی که بسیاری از شرکت‌های تجهیزات پزشکی با مشکل وصول مطالبات خود دست و پنجه نرم می‌کنند،\nشرکت مخازن طبی آبادیس\nنه‌تنها این موضوع را به‌عنوان یکی از اولویت‌های خود قرار داده، بلکه با حمایت از یک کارزار جمعی سعی کرده است توجه عموم فعالان صنعت و نهادهای مسئول را به این موضوع جلب کند.\nمدیران شرکت توضیح دادند که این روزها درگیر فعالیت‌هایی گسترده برای جلب توجه به مسئله مطالبات معوقه هستند. این فعالیت‌ها شامل ارتباط با انجمن‌ها، رسانه‌ها و فعالیت‌های مداوم در شبکه‌های اجتماعی است.\nدر این مصاحبه، مهندس نوید حسنعلی، رئیس هیئت‌مدیره\nشرکت مخازن طبی آبادیس\n، توضیحاتی درباره این کارزار و روند شکل‌گیری آن ارائه کرد. به گفته وی، این حرکت کاملاً مستقل و خودجوش و بدون وابستگی به جناح‌ها و انجمن‌ها آغاز شده است. تاکنون بیش از ۱۶۰۰ نفر این کارزار را امضا کرده‌اند و هدف آن رسیدن به ۲۰۰۰ امضا است. با تحقق این هدف، مطالبه مذکور به‌صورت رسمی در دبیرخانه وزارت بهداشت ثبت خواهد شد و امکان پیگیری قانونی آن فراهم می‌شود.\nمهندس حسنعلی تأکید کرد که\nمطالبات معوقه شرکت‌های تجهیزات پزشکی\nیکی از موضوعات کلیدی است که"
      },
      "keywords": "خبر اخبار مصاحبه مدیران آبادیس با گروه تمپا"
    },
    {
      "id": "news-item-17277",
      "section": "news",
      "url": {
        "fa": "/news/17277/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: نظرات دکتر رئیسی معاون وزارت بهداشت در خصوص کیسه ساکشن یکبار مصرف: پیشگیری بهتر از درمان (/news/17277/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› نظرات دکتر رئیسی معاون وزارت بهداشت در خصوص کیسه ساکشن یکبار…\nنظرات دکتر رئیسی معاون وزارت بهداشت در خصوص کیسه ساکشن یکبار مصرف: پیشگیری بهتر از درمان\nخبر\n۳۰ دی ۱۴۰۳\nزمان مطالعه: ۲ دقیقه\nدکتر رئیسی، معاون بهداشت وزارت بهداشت، در حاشیه همایش سه‌روزه\nایران کلین\nبه چالش‌های موجود در\nکنترل عفونت بیمارستانی\nو مصرف آنتی‌بیوتیک‌ها اشاره کرد و گفت:\n“بررسی‌ها نشان می‌دهد یکی از دلایل مشکلات حوزه بهداشت و درمان، عدم رعایت کنترل عفونت در بیمارستان‌ها و مصرف غیرمنطقی آنتی‌بیوتیک‌ها در سطح جهان است. این مسئله منجر به افزایش مقاومت میکروبی و در نهایت، آسیب به فرآیند درمان و پیشگیری از بیماری‌ها می‌شود.”\nوی با تأکید بر اهمیت نقش شرکت‌های دانش‌بنیان حوزه سلامت در حل این مشکلات افزود:\n“در کنار همایش ایران کلین، نمایشگاهی اختصاصی برگزار شده که در آن شرکت‌های دانش‌بنیان ایرانی، که عملکرد بسیار خوبی دارند، اقداماتی را در جهت کنترل عفونت‌های بیمارستانی انجام داده‌اند. به‌جای استفاده گسترده از مواد ضدعفونی‌کننده، می‌توان از\nمحصولات دانش‌بنیان یک‌بارمصرف\nبهره برد که\nانتقال عفونت\nرا کاهش می‌دهند و از مقاومت میکروبی ناشی از استفاده مکرر مواد ضدعفونی‌کننده جلوگیری می‌کنند.”\nدکتر رئیسی در ادامه به مزایای اقتصادی این تغییر رویکرد اشاره کرد و گفت:\n“در حال حاضر، بسیاری از تجهیزات بیمارستانی به‌صورت دائمی استفاده و به‌طور مداوم ضدعفونی می‌شوند. اما در طول زمان، به دلیل ایجاد مقاومت آنتی‌بیوتیکی و کاهش اثربخشی مواد ضدعفونی‌کننده، این روش هزینه‌های درمانی را افزایش می‌دهد.\nشرکت‌های دانش‌بنیان\nبا تولید تجهیزات یک‌بارمصرف، که پیش از این امکان‌پذیر نبود، توانسته‌اند گام بزرگی در کاهش این هزینه‌ها بردارند.”\nوی افزود:\n“بررسی‌های انجام‌شده نشان می‌دهد که استفاده از\nمحصولات دانش‌بنیان در حوزه کنترل عفونت\n، از نظر هزینه اثربخشی فوق‌العاده مطلوب است و می‌تواند در آینده میلیون‌ها دلار در مصرف آنتی‌بیوتیک‌ها و مواد ضدعفونی‌کننده صرفه‌جویی کند. این موضوع، علاوه بر بهبود کیفیت خدمات درمانی، بار"
      },
      "keywords": "خبر اخبار نظرات دکتر رئیسی معاون وزارت بهداشت در خصوص کیسه ساکشن یکبار مصرف: پیشگیری بهتر از درمان"
    },
    {
      "id": "news-item-17283",
      "section": "news",
      "url": {
        "fa": "/news/17283/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: حفاظت از محیط زیست و کنترل عفونت؛ دستاوردهای آبادیس در مصاحبه با صداوسیما (/news/17283/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› حفاظت از محیط زیست و کنترل عفونت؛ دستاوردهای آبادیس در مصاحب…\nحفاظت از محیط زیست و کنترل عفونت؛ دستاوردهای آبادیس در مصاحبه با صداوسیما\nخبر\n۱ دی ۱۴۰۳\nزمان مطالعه: ۲ دقیقه\nتحولی بزرگ در کنترل عفونت بیمارستانی و حفاظت از محیط زیست با کیسه‌های ساکشن یک‌بارمصرف آبادیس\n۹ میلیون لیتر کاهش پساب عفونی به محیط زیست با محصولات دانش‌بنیان آبادیس\nنوید حسنعلی، معاونت بازرگانی و فروش و رئیس هیئت مدیره\nشرکت مخازن طبی آبادیس\n، در گفت‌وگو با صداوسیما در حاشیه کنگره کنترل عفونت ۱۴۰۳ اعلام کرد:\n“\nشرکت آبادیس\n، به‌عنوان اولین و بزرگ‌ترین تولیدکننده\nکیسه‌های ساکشن یکبارمصرف\nدر ایران، تاکنون توانسته از ورود نزدیک به ۹ میلیون لیتر پساب عفونی به محیط زیست جلوگیری کند. این دستاورد، نه‌تنها گامی مهم در کنترل عفونت بیمارستانی است، بلکه نقشی کلیدی در\nحفاظت از محیط زیست\nو منابع آبی کشور دارد.”\nصرفه‌جویی میلیون‌ها لیتر آب و مواد ضدعفونی‌کننده\nیکی دیگر از مزایای استفاده از\nکیسه‌های ساکشن یکبارمصرف آبادیس\n، کاهش چشمگیر مصرف آب و مواد ضدعفونی‌کننده در مراکز درمانی است. حسنعلی در ادامه افزود:\n“با استفاده از این محصول، تاکنون نزدیک به ۳۴ میلیون لیتر آب و ۴ میلیون لیتر مواد ضدعفونی‌کننده صرفه‌جویی شده است. این کاهش مصرف، ضمن کمک به حفظ منابع طبیعی، هزینه‌های بیمارستان‌ها را کاهش داده و کیفیت کنترل عفونت را افزایش داده است.”\nتحولی بزرگ در کنترل عفونت بیمارستانی\nبررسی‌های انجام‌شده در بیمارستان‌های مجهز به\nکیسه‌های ساکشن آبادیس\nنشان داده که میزان عفونت‌های بیمارستانی به‌طور قابل‌توجهی کاهش یافته است. حسنعلی تأکید کرد:\n“کشت‌های عفونی قبل و بعد از استفاده از کیسه‌های ساکشن آبادیس نشان‌دهنده کاهش چشمگیر شاخص‌های عفونت بیمارستانی است. این تحول، گام مهمی در بهبود استانداردهای بهداشتی مراکز درمانی کشور محسوب می‌شود.”\nمسئولیت اجتماعی: کاشت درختان بلوط در زاگرس به نام بیمارستان‌ها\nشرکت مخازن طبی آبادیس در راستای\nمسئولیت اجتماعی\nخود و به پاس همکاری مراکز درمانی در استفاده از محصولات دانش‌بنیان، "
      },
      "keywords": "خبر اخبار حفاظت از محیط زیست و کنترل عفونت؛ دستاوردهای آبادیس در مصاحبه با صداوسیما"
    },
    {
      "id": "news-item-17291",
      "section": "news",
      "url": {
        "fa": "/news/17291/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: چالش‌های مالی در صنعت تجهیزات پزشکی؛ رئیس هیئت مدیره آبادیس از مشکلات می‌گوید (/news/17291/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› چالش‌های مالی در صنعت تجهیزات پزشکی؛ رئیس هیئت مدیره آبادیس …\nچالش‌های مالی در صنعت تجهیزات پزشکی؛ رئیس هیئت مدیره آبادیس از مشکلات می‌گوید\nخبر\n۳ بهمن ۱۴۰۳\nزمان مطالعه: ۲ دقیقه\nتحول در کنترل عفونت بیمارستانی؛ نوآوری آبادیس و چالش‌های پیش‌روی صنعت تجهیزات پزشکی\nنوید حسنعلی، معاونت بازرگانی و فروش و رئیس هیئت مدیره\nشرکت دانش‌بنیان مخازن طبی آبادیس\n، در حاشیه\nایران کلین ۲۰۲۵\nدر گفت‌وگو با\nاکوایران\nاز دستاوردهای این شرکت در حوزه\nکنترل عفونت بیمارستانی\nو چالش‌های پیش‌روی صنعت تجهیزات پزشکی سخن گفت.\nقدردانی از مراکز درمانی با کاشت درخت در زاگرس\nشرکت مخازن طبی آبادیس، به عنوان\nاولین و بزرگ‌ترین تولیدکننده کیسه‌های ساکشن یکبار مصرف در ایران\n، نقش مهمی در کنترل عفونت بیمارستانی و مدیریت سیالات پزشکی ایفا کرده است. نوید حسنعلی در این مصاحبه اظهار داشت:\n“ما در\nآبادیس\nهمواره تلاش کرده‌ایم با ارائه محصولات دانش‌بنیان، از انتشار سیالات عفونی در محیط زیست جلوگیری کنیم. در همین راستا و به پاس قدردانی از مراکزی که از محصولات ما استفاده می‌کنند، اقدام به\nکاشت درخت در منطقه زاگرس\nبه نام تک‌تک این مراکز کرده‌ایم. همچنین، روند رشد و توسعه این نهال‌ها را با این مراکز به اشتراک می‌گذاریم تا نقش آن‌ها در\nحفاظت از محیط زیست\nبه‌وضوح دیده شود.”\nچالش بزرگ صنعت تجهیزات پزشکی؛ وصول مطالبات و تأمین نقدینگی\nحسنعلی در ادامه به یکی از مهم‌ترین مشکلات صنعت تجهیزات پزشکی اشاره کرد:\n“یکی از بزرگ‌ترین چالش‌های ما، که متأسفانه کل صنعت تجهیزات پزشکی را درگیر کرده، بحث\nوصول مطالبات و پرداخت معوقات\nاز سوی مراکز درمانی، به‌ویژه بیمارستان‌های دولتی است. ارائه محصولات باکیفیت و تجهیز مراکز درمانی با بالاترین استانداردها نیازمند تأمین مالی پایدار است، اما تأخیر در پرداخت مطالبات، فشار زیادی بر شرکت‌های فعال در این حوزه وارد می‌کند.”\nوی همچنین از راه‌اندازی یک\nکارزار اجتماعی\nبرای حل این مشکل خبر داد و گفت:\n“برای عبور از این چالش، کارزاری را راه‌اندازی کرده‌ایم تا همه شرکت‌های تجهیزات پزشکی در کن"
      },
      "keywords": "خبر اخبار چالش‌های مالی در صنعت تجهیزات پزشکی؛ رئیس هیئت مدیره آبادیس از مشکلات می‌گوید"
    },
    {
      "id": "news-item-17297",
      "section": "news",
      "url": {
        "fa": "/news/17297/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: انتخابات اتحادیه بازرگانان تجهیزات پزشکی ایران (/news/17297/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› انتخابات اتحادیه بازرگانان تجهیزات پزشکی ایران\nانتخابات اتحادیه بازرگانان تجهیزات پزشکی ایران\nخبر\n۱۸ بهمن ۱۴۰۳\nزمان مطالعه: ۳ دقیقه\nانتخابات سرنوشت‌ساز اتحادیه بازرگانان تجهیزات پزشکی ایران برگزار شد\nانتخابات\nاتحادیه بازرگانان تجهیزات پزشکی ایران\n، رویدادی کلیدی برای فعالان این صنعت، روز چهارشنبه ۱۷ بهمن ۱۴۰۳ با مشارکت گسترده اعضا برگزار شد. این انتخابات که در فضایی پرشور و رقابتی انجام گرفت، تعیین‌کننده اعضای جدید هیئت‌مدیره و بازرس اتحادیه برای دوره آینده بود. این رویداد نقش مهمی در آینده صنعت تجهیزات پزشکی، ملزومات پزشکی ایفا خواهد کرد.\nدبیر اتحادیه، مصطفی وجداندار، در نشست «سلامت ایران» در روز دوشنبه ۱۵ بهمن ماه ۱۴۰۳ ضمن دعوت از رسانه‌های تخصصی برای پوشش خبری این رویداد، تأکید کرد که انتخابات امسال با مشارکت فعال اعضا و نامزدهایی از میان مدیران برجسته شرکت‌های تجهیزات پزشکی برگزار خواهد شد. وی افزود: «تمام اعضای هیئت‌مدیره فعلی، به همراه تعدادی دیگر از اعضا، برای حضور در این انتخابات اعلام نامزدی کرده‌اند.» اتحادیه که هم‌اکنون ۲۰۰ عضو فعال دارد، در سال‌های اخیر رشد ۱۰ درصدی را تجربه کرده و فعالیت‌های جمعی بیشتری را در مقایسه با دوره‌های گذشته به اجرا گذاشته است.\nسه دستاورد کلیدی اتحادیه در سه سال اخیر\nوجداندار در ادامه به سه اقدام برجسته اتحادیه در سال‌های اخیر اشاره کرد:\nپیگیری حساب‌های باز و حل‌وفصل برخی پرونده‌ها از طریق شکایت قانونی\nبرگزاری نمایشگاه بین‌المللی ایران مِد به عنوان بستری برای توسعه صنعت\nحضور مؤثر در مجامع مختلف و نمایندگی اتاق تهران و اتاق ایران\nفهرست نهایی نامزدهای انتخابات\nفهرست نهایی نامزدهای تأیید صلاحیت شده برای انتخابات هیئت‌مدیره اتحادیه بازرگانان تجهیزات پزشکی ایران به شرح زیر اعلام شد:\n۱- محمد اسلامی‌پور (شرکت مبنا طب پارس) ۲- شایان امینی (شرکت تهران آئورت) ۳- عباس براتی (شرکت ایران فارمیس) ۴- حسن بیداری‌فرد (شرکت راهیان طب صبا) ۵- حسین رضوانی (شرکت سارینا دنا تجارت) ۶- ابوالفتح صانعی (شرکت مدیریت تجهیزات پزشکی ایران س"
      },
      "keywords": "خبر اخبار انتخابات اتحادیه بازرگانان تجهیزات پزشکی ایران"
    },
    {
      "id": "news-item-17302",
      "section": "news",
      "url": {
        "fa": "/news/17302/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: دکتر محمدنژاد: وسایل یکبار مصرف، راهکار اصلی کاهش عفونت بیمارستانی (/news/17302/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› دکتر محمدنژاد: وسایل یکبار مصرف، راهکار اصلی کاهش عفونت بیما…\nدکتر محمدنژاد: وسایل یکبار مصرف، راهکار اصلی کاهش عفونت بیمارستانی\nخبر\n۱۸ بهمن ۱۴۰۳\nزمان مطالعه: ۲ دقیقه\nدکتر محمدنژاد\n، متخصص کنترل عفونت، در واکنش به\nمصاحبه جناب آقای دکتر رئیسی\n، معاون بهداشت وزیر بهداشت، نکاتی را درباره استفاده از وسایل یکبار مصرف در بیمارستان‌ها مطرح کرد.\nمشکل اصلی: کمبود منابع مالی و تجهیزات پزشکی\nیکی از دلایل اصلی استفاده مکرر از تجهیزات پزشکی چند بار مصرف، کمبود منابع مالی و تأمین نشدن تجهیزات مورد نیاز بیمارستان‌ها به دلیل تحریم‌ها و نبود منابع مالی کافی در بیمارستان‌ها است. اما باید به سمت استفاده گسترده از وسایل یکبار مصرف حرکت کنیم، چرا که این کار به طور قابل‌توجهی میزان\nعفونت بیمارستانی\nرا کاهش می‌دهد. چرا؟ چون وقتی وسیله استریل می‌شود، نیازی به کشت نمونه نیست، اما در مورد وسایلی که چندین بار استفاده می‌شوند، نیاز به محلول ضدعفونی، نمونه‌گیری و نیروی انسانی وجود دارد.\nچرا وسایل یکبار مصرف نقش کلیدی در کاهش عفونت دارند؟\nوقتی یک وسیله چندین بار استفاده می‌شود، نیازمند فرآیند استریل‌سازی، محلول‌های ضدعفونی، نمونه‌گیری‌های مکرر و نیروی انسانی متخصص است. در حالی که در بسیاری از مراکز درمانی با موارد زیر مواجه هستیم:\nکمبود نیروی انسانی برای استریل‌سازی و ضدعفونی\nعدم تامین به‌موقع مواد ضدعفونی‌کننده\nنبود زیرساخت مناسب برای نگهداری تجهیزات (عدم تهویه مناسب و نظارت بر روند استریل‌سازی)\nعلاوه بر این، مشخص نیست که محلول‌های ضدعفونی پس از انقضا چه تأثیری بر منابع آبی زیرزمینی دارند.\nدر مقابل، وسایل یکبار مصرف مانند آمبوبگ،\nباتل‌های ساکشن یکبار مصرف\n، بیوپسی‌های آندوسکوپی و تجهیزات مشابه، این چالش‌ها را ندارند. هرچند افزایش\nپسماندهای عفونی\nممکن است نگرانی ایجاد کند، اما در مقایسه با خطرات استفاده مجدد از وسایل، مزایای وسایل یکبار مصرف قابل‌توجه‌تر است.\nلزوم ضمانت اجرایی برای جایگزینی روش‌های جدید\nیکی از موانع تغییر رویکرد در بیمارستان‌ها، مقاومت در برابر حذف روش‌های سنتی "
      },
      "keywords": "خبر اخبار دکتر محمدنژاد: وسایل یکبار مصرف، راهکار اصلی کاهش عفونت بیمارستانی"
    },
    {
      "id": "news-item-17448",
      "section": "news",
      "url": {
        "fa": "/news/17448/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: هزار درخت بلوط، هزار امید برای نجات زاگرس (/news/17448/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› هزار درخت بلوط، هزار امید برای نجات زاگرس\nهزار درخت بلوط، هزار امید برای نجات زاگرس\nخبر\n۱۴ اسفند ۱۴۰۳\nزمان مطالعه: ۲ دقیقه\nجنگل‌های زاگرس\n، به‌ویژه درختان بلوط، به‌عنوان یکی از باارزش‌ترین اکوسیستم‌های ایران، در سال‌های اخیر به دلایل مختلفی همچون خشکسالی، آتش‌سوزی و فعالیت‌های انسانی غیرمجاز دچار تخریب گسترده‌ای شده‌اند. این جنگل‌ها نه‌تنها زیستگاه گونه‌های نادر گیاهی و جانوری هستند، بلکه در حفظ تعادل محیط‌زیست، تولید اکسیژن و جلوگیری از فرسایش خاک نقشی اساسی دارند.\nزاگرس، ریه سبز ایران، در خطر است. جنگل‌های بلوط این منطقه که قرن‌ها حافظ تعادل اکوسیستم ایران بوده‌اند، به دلیل خشکسالی، آتش‌سوزی، و فعالیت‌های انسانی در حال نابودی‌اند. اما هنوز امید زنده است… با هر درختی که کاشته می‌شود، آینده‌ای سبزتر برای ایران ساخته می‌شود.\nتعهد آبادیس به احیای زاگرس\nآغاز مسیر؛\n۴۰۰\nنهال برای نجات زاگرس\nسال گذشته، در روز درخت‌کاری\nشرکت مخازن طبی آبادیس\nدر راستای\nمسئولیت اجتماعی\nخود و با هدف\nاحیای جنگل‌های زاگرس\n، ۴۰۰ نهال بلوط را در این منطقه کاشت. این نهال‌ها به نام بیمارستان‌ها، تشکل‌ها، همکاران، نمایندگان و تمامی عزیزانی که در مسیر سلامت و بهداشت همراه ما بودند، در حوزه سلامت کاشته شدند تا علاوه بر تقدیر از تلاش‌هایشان، گامی در جهت احیای این میراث ارزشمند برداشته باشیم.\nحرکتی کوچک اما پرمعنا برای حفظ این سرمایه ملی\n.\nبرای مشاهده شناسنامه بلوط‌ها به لینک زیر مراجعه نمایید.\nامسال؛ یک گام بزرگ‌تر،\n۶۰۰\nنهال دیگر\nاما تعهد آبادیس به زاگرس در همین‌جا متوقف نشد. امسال نیز، در ادامه این مسیر، ۶۰۰ نهال دیگر به این پروژه اضافه شد و مجموع درختان کاشته‌شده به ۱۰۰۰ اصله بلوط رسید.\nهدف ما فقط کاشتن درخت نیست؛ بلکه زنده نگه‌داشتن امید برای آینده است\n.\nآینده سبز، با\n۴۰۰۰\nدرخت بلوط\nاین تنها آغاز راه است.\nمخازن طبی آبادیس\nدر تلاش است که در آینده نزدیک، این تعداد را به ۴۰۰۰ درخت برساند و نقشی ماندگار در حفاظت از زاگرس ایفا کند.\nدرختانی که امروز می‌کاریم، میراثی برای نسل‌های آینده خوا"
      },
      "keywords": "خبر اخبار هزار درخت بلوط، هزار امید برای نجات زاگرس"
    },
    {
      "id": "news-item-17663",
      "section": "news",
      "url": {
        "fa": "/news/17663/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: معرفی کدینگ محصولات آبادیس (/news/17663/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› معرفی کدینگ محصولات آبادیس\nمعرفی کدینگ محصولات آبادیس\nخبر\n۷ خرداد ۱۴۰۴\nزمان مطالعه: ۴ دقیقه\nدر راستای بهبود فرآیند ثبت و پیگیری سفارش‌ها، شرکت مخازن طبی آبادیس اقدام به طراحی و پیاده‌سازی یک سیستم کدینگ دقیق و ساختارمند برای تمامی محصولات خود نموده است. این سیستم هم‌اکنون از طریق صفحه «پرسش‌های متداول» وب‌سایت شرکت در دسترس مشتریان قرار دارد.\nاز این پس، کاربران، نمایندگان فروش و مراکز درمانی می‌توانند برای هر محصول آبادیس، به مجموعه‌ای کامل از اطلاعات فنی و شناسایی دسترسی داشته باشند که شامل موارد زیر می‌شود:\nکد محصول (Product Code): مبنای سیستم کدینگ داخلی محصولات آبادیس که مشخص کننده طبقه محصول،نوع،ویژگی و دسته محصول است.\nمدل محصول (Model): شناسه دقیق مدل جهت تطابق با مستندات فنی.\nGTIN: کد بین‌المللی کالا (Global Trade Item Number) جهت ردیابی جهانی.\nHS Code: کد بین‌المللی طبقه‌بندی گمرکی کالا برای صادرات و واردات.\nIRC: شناسه ثبت محصول در سازمان غذا و دارو (ایران کد سلامت).\nISIC Code: کد طبقه‌بندی بین‌المللی صنایع مرتبط با تولید محصول.\nشناسه سامانه جامع تجارت: کد منحصر‌به‌فرد کالا در سامانه رسمی تجارت کشور (برای تأیید، پیگیری و ثبت رسمی).\nهدف از این اقدام:\nتسهیل در ثبت سفارش و جلوگیری از هرگونه ابهام.\nپشتیبانی از فرآیندهای صادراتی و وارداتی.\nارتقاء شفافیت در زنجیره تأمین کالا.\nانطباق کامل با الزامات نهادهای نظارتی از جمله سازمان غذا و دارو، گمرک و سامانه جامع تجارت.\nسهولت در رهگیری محصول در زنجیره پخش و مصرف.\nجدول کدینگ محصولات آبادیس\nردیف\nنام محصول\nکد محصول\nمدل محصول\nGTIN\nHSCODE\nISIC\nIRC\nشناسه سامانه جامع تجارت\nایران کد\n1\nکیسه با پودر نهایی 1 لیتری\n0401111\nSB-HF11\n06269319800013\n90189090\n3311513815\n6952056777153306\n2900053300028\n2132131931980001\n2\nکیسه بدون پودر نهایی 1 لیتری\n0401011\nSB-HF10\n06269319800136\n90189090\n3311513815\n7817505042353929\n2900053300028\n2162590931980001\n3\nکیسه با پودر نهایی 2 لیتری\n0401112\nSB-HF21\n06269319800020\n90189090\n331151"
      },
      "keywords": "خبر اخبار معرفی کدینگ محصولات آبادیس"
    },
    {
      "id": "news-item-17688",
      "section": "news",
      "url": {
        "fa": "/news/17688/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: تحلیل کیفی نمایشگاه‌های ایران مد و ایران هلث 1403 (/news/17688/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› تحلیل کیفی نمایشگاه‌های ایران مد و ایران هلث 1403\nتحلیل کیفی نمایشگاه‌های ایران مد و ایران هلث 1403\nخبر\n۱۲ خرداد ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nدر سال گذشته، تیم آبادیس با همکاری شرکت ویراکام اقدام به ارزیابی و تحلیل کیفی دو نمایشگاه شاخص صنعت تجهیزات پزشکی کشور، یعنی ایران‌مد و ایران‌هلث نمود. این تحلیل، بر اساس داده‌های استخراج‌شده از نظرسنجی‌های میدانی با بازدیدکنندگان و غرفه‌داران و همچنین پردازش اطلاعات با ابزارهای تحلیل داده و هوش تجاری (BI) صورت گرفت.\nاگرچه انتظار می‌رود چنین بررسی‌هایی به صورت رسمی توسط برگزارکنندگان نمایشگاه‌ها یا تشکل‌های تخصصی تجهیزات پزشکی انجام شود، اما ما به‌صورت کاملاً مستقل و داوطلبانه این مسیر را آغاز کردیم و با همکاری شرکت ویراکام در حوزه تحلیل داده و هوش تجاری، فاز نخست این پروژه را به سرانجام رساندیم.\nهدف ما از این تحلیل، ایجاد شفافیت، تقویت کیفیت نمایشگاه‌ها و کمک به تصمیم‌گیری بهتر فعالان صنعت برای حضور مؤثرتر در این رویدادها بود. اما متأسفانه به‌رغم تلاش‌های تیم اجرایی، به دلیل فشارهای بیرونی، بی‌مهری‌ها و موانع ناعادلانه، امکان ادامه این پروژه در فازهای بعدی فراهم نشد.\nبا اینکه نتوانستیم پروژه را آن‌طور که برنامه‌ریزی کرده بودیم، تا انتها پیش ببریم، اما همان فاز اول نیز شامل یافته‌های ارزشمند و قابل‌اتکایی است که در این گزارش نتایج آن منتشر شده است.\nمقایسه وب سایت دو نمایشگاه\nبررسی دو نمایشگاه در گوگل\nمقایسه دو نمایشگاه در فضای مجازی\nکیفیت سالن (تهویه، آماده سازی)\nمیزان اطلاع رسانی در قبل و حین نمایشگاه در شبکه های مجازی\nارزیابی زمان برگزاری نمایشگاه\nارزیابی محل برگزاری\nمیزان مشارکت شرکت های فعال تجهیزات پزشکی و مراجعین متخصص\nما همچنان معتقدیم تحلیل‌های مبتنی بر داده، مسیر توسعه، شفافیت و رشد صنعت تجهیزات پزشکی کشور را هموارتر خواهد کرد و امیدواریم در آینده در فضایی حرفه‌ای‌تر و حمایت‌گرانه‌تر بتوانیم این مسیر را ادامه دهیم.\nجهت مشاهده کامل گزارش نظرسنجی روی\nلینک\nکلیک نمایید.\nتاریخ انتشار: ۱۲ خرداد ۱۴۰۴\nاشتراک‌گذا"
      },
      "keywords": "خبر اخبار تحلیل کیفی نمایشگاه‌های ایران مد و ایران هلث 1403"
    },
    {
      "id": "news-item-17738",
      "section": "news",
      "url": {
        "fa": "/news/17738/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: برای زندگی ایستاده‌ایم؛ ارسال ۸ خاور تجهیزات پزشکی در سه روز اول جنگ (/news/17738/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› برای زندگی ایستاده‌ایم؛ ارسال ۸ خاور تجهیزات پزشکی در سه روز…\nبرای زندگی ایستاده‌ایم؛ ارسال ۸ خاور تجهیزات پزشکی در سه روز اول جنگ\nخبر\n۲۹ خرداد ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nدر روزهایی که کشور درگیر بحران است و اضطراب و ناامنی بر جامعه سایه انداخته، نقش شرکت‌های فعال در حوزه سلامت بیش از هر زمان دیگری حیاتی می‌شود.\nشرکت مخازن طبی آبادیس\n، به‌عنوان یکی از تولیدکنندگان پیشرو تجهیزات پزشکی، بار دیگر نشان داد که\nمسئولیت‌پذیری\nتنها یک شعار نیست، بلکه یک تعهد عملی است.\nما ایستاده‌ایم؛ حتی در میانه‌ی جنگ.\nدر روزهایی که بیمارستان‌ها پر از مجروح‌اند و هر ثانیه ارزش جان انسانی را دارد، ما در\nمخازن طبی آبادیس\nبی‌وقفه کنار مردم ماندیم.\nدر همان سه روز اول پس از جنگ با رکورد ارسال\nمحصولات آبادیس\nبه ۴۰ نقطه از کشور و به اندازه ۸ خاور تعهد خود را نسبت به\nمسئولیت\nخود به جا آوردیم.\nنه تحریم، نه بحران، نه ترس… هیچ‌چیز نمی‌تواند ما را از مسئولیتی که بر دوش داریم بازدارد.\nما برای زندگی، ایستاده‌ایم\n.\nحضور مستمر، ارسال سریع تجهیزات، و آمادگی در شرایط بحرانی، جزئی از هویت ما در\nآبادیس\nاست.\nدر زمانی که زیرساخت‌های درمانی به حمایت فوری نیاز دارند، شرکت‌هایی مانند ما، با تعهد به جان انسان‌ها، سکوت نمی‌کنند.\nاین فقط یک مأموریت تجاری نیست، این ادامه‌ی مسیر انسان‌دوستی است.\nآبادیس، همراه زندگی… حتی در سخت‌ترین لحظات.\nتاریخ انتشار: ۲۹ خرداد ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۸ تیر ۱۴۰۴\nمذاکرات بین المللی آبادیس در ایران هلث 1404\nدر تاریخ ۱۹ خرداد ۱۴۰۴، شرکت مخازن طبی آبادیس با حضور خانم نیلوفر شرفی، مسئول بازرگانی شرکت، در جلسات رسمی B2B برگزارشده در حاشیه نمایشگاه بین‌المللی ایران هلث ۱۴۰۴ شرکت کرد. این شرکت به عنو…\nادامه مطلب ←\n۱۲ خرداد ۱۴۰۴\nتحلیل کیفی نمایشگاه‌های ایران مد و ایران هلث 1403\nدر سال گذشته، تیم آبادیس با همکاری شرکت ویراکام اقدام به ارزیابی و تحلیل کیفی دو نمایشگاه شاخص صنعت تجهیزات پزشکی کشور، یعنی ایران‌مد و ایرا"
      },
      "keywords": "خبر اخبار برای زندگی ایستاده‌ایم؛ ارسال ۸ خاور تجهیزات پزشکی در سه روز اول جنگ"
    },
    {
      "id": "news-item-17760",
      "section": "news",
      "url": {
        "fa": "/news/17760/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مذاکرات بین المللی آبادیس در ایران هلث 1404 (/news/17760/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مذاکرات بین المللی آبادیس در ایران هلث 1404\nمذاکرات بین المللی آبادیس در ایران هلث 1404\nخبر\n۸ تیر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nدر تاریخ ۱۹ خرداد ۱۴۰۴، شرکت مخازن طبی آبادیس با حضور خانم نیلوفر شرفی، مسئول بازرگانی شرکت، در جلسات رسمی B2B برگزارشده در حاشیه نمایشگاه بین‌المللی ایران هلث ۱۴۰۴ شرکت کرد.\nاین شرکت به عنوان بزرگ‌ترین تولیدکننده کیسه ساکشن یکبار مصرف در ایران و یکی از برندهای پیشرو در حوزه کنترل عفونت بیمارستانی، در این جلسات با نمایندگان شرکت‌هایی از عمان، ارمنستان، عراق، ویتنام، اندونزی، ترکمنستان و قرقیزستان گفت‌وگو و مذاکره کرد. در این نشست‌ها، ظرفیت‌های فنی و صادراتی شرکت معرفی شد و فرصت‌های بالقوه همکاری با بازارهای منطقه‌ای مورد بررسی قرار گرفت.\nدر حاشیه این برنامه‌ها، مصاحبه‌ای با خانم نیلوفر شرفی توسط شبکه خبر صدا و سیما انجام شد. ایشان در این گفت‌وگو به معرفی محصولات شرکت، به‌ویژه نقش مؤثر کیسه‌های ساکشن یکبار مصرف در ارتقای بهداشت بیمارستانی و کاهش ریسک عفونت، پرداختند. همچنین نظر خود را درباره کیفیت برگزاری نمایشگاه و فرصت‌های ایجادشده برای توسعه همکاری‌های بین‌المللی مطرح کردند.\nاگرچه شرکت مخازن طبی آبادیس در این دوره از نمایشگاه غرفه نداشت، اما با حضور هدفمند در نشست‌های تجاری و بازتاب رسانه‌ای مؤثر، بار دیگر جایگاه خود را به عنوان یکی از شرکت‌های فعال و پیشرو در صنعت تجهیزات پزشکی کشور تثبیت کرد.\nمصاحبه شبکه خبر با مسئول بازرگانی شرکت مخازن طبی آبادیس :\nتاریخ انتشار: ۸ تیر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۶ مرداد ۱۴۰۴\nصرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبادیس\nبا توجه به وضعیت نگران‌کننده منابع آبی کشور، به‌ویژه در استان تهران، شرکت مخازن طبی آبادیس مفتخر است اعلام کند که در طی ۷ سال گذشته، با عرضه و استفاده گسترده از کیسه‌های ساکشن یکبار مصرف، تو…\nادامه مطلب ←\n۲۹ خرداد ۱۴۰۴\nبرای زندگی ایستاده‌ایم؛ ارسال ۸ خاور تجهیزات پزشکی در سه روز اول جنگ\nدر روزهای "
      },
      "keywords": "خبر اخبار مذاکرات بین المللی آبادیس در ایران هلث 1404"
    },
    {
      "id": "news-item-17912",
      "section": "news",
      "url": {
        "fa": "/news/17912/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: صرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبادیس (/news/17912/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› صرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبا…\nصرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبادیس\nخبر\n۶ مرداد ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nبا توجه به وضعیت نگران‌کننده منابع آبی کشور، به‌ویژه در استان تهران،\nشرکت مخازن طبی آبادیس\nمفتخر است اعلام کند که در طی ۷ سال گذشته، با عرضه و استفاده گسترده از\nکیسه‌های ساکشن یکبار مصرف\n، توانسته‌ایم از هدررفت نزدیک به ۴۰ میلیون لیتر آب جلوگیری کنیم.\nاین میزان صرفه‌جویی حاصل جایگزینی سیستم‌های سنتی مخازن ساکشن دائمی با محصولی نوآورانه و بهداشتی است که علاوه بر افزایش سرعت و ایمنی در مراکز درمانی، نیاز به شست‌وشوی مکرر با آب را به‌طور کامل از بین می‌برد.\nدر شرایطی که بحران بی‌آبی به یکی از جدی‌ترین چالش‌های کشور تبدیل شده، ما در آبادیس باور داریم که تنها با راه‌حل‌های خلاقانه و طراحی‌های هوشمندانه می‌توان هم نیازهای امروز را پاسخ داد و هم از منابع برای نسل‌های آینده محافظت کرد.\nتاریخ انتشار: ۶ مرداد ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۲ مرداد ۱۴۰۴\nانتشار مقاله مخازن طبی آبادیس در Medium\nشرکت دانش‌بنیان مخازن طبی آبادیس با تمرکز بر نوآوری در مدیریت پساب بیمارستانی و کنترل عفونت، مقاله‌ای علمی و تخصصی در پلتفرم بین‌المللی Medium.com منتشر کرده است. این مقاله با عنوان: “Improv…\nادامه مطلب ←\n۸ تیر ۱۴۰۴\nمذاکرات بین المللی آبادیس در ایران هلث 1404\nدر تاریخ ۱۹ خرداد ۱۴۰۴، شرکت مخازن طبی آبادیس با حضور خانم نیلوفر شرفی، مسئول بازرگانی شرکت، در جلسات رسمی B2B برگزارشده در حاشیه نمایشگاه بین‌المللی ایران هلث ۱۴۰۴ شرکت کرد. این شرکت به عنو…\nادامه مطلب ←\n۲۹ خرداد ۱۴۰۴\nبرای زندگی ایستاده‌ایم؛ ارسال ۸ خاور تجهیزات پزشکی در سه روز اول جنگ\nدر روزهای آغازین جنگ، آبادیس با ارسال ۸ خاور محصولا به ۴۰ نقطه کشور، تعهد خود به مسئولیت اجتماعی را ثابت کرد. ما برای زندگی ایستاده‌ایم.\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار صرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبادیس"
    },
    {
      "id": "news-item-17929",
      "section": "news",
      "url": {
        "fa": "/news/17929/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: انتشار مقاله مخازن طبی آبادیس در Medium (/news/17929/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› انتشار مقاله مخازن طبی آبادیس در Medium\nانتشار مقاله مخازن طبی آبادیس در Medium\nخبر\n۱۲ مرداد ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nشرکت دانش‌بنیان مخازن طبی آبادیس\nبا تمرکز بر نوآوری در مدیریت پساب بیمارستانی و کنترل عفونت، مقاله‌ای علمی و تخصصی در پلتفرم بین‌المللی Medium.com منتشر کرده است.\nاین مقاله با عنوان:\n“Improving the Environmental Effects of Nosocomial Infectious Effluents by Using Disposable Suction Liner Bags” نقش حیاتی\nکیسه‌های ساکشن یکبار مصرف\nرا در کاهش خطرات زیست‌محیطی و عفونت‌های بیمارستانی بررسی می‌کند.\nدر این مقاله، با اشاره به مشکلات رایج مخازن ساکشن دائمی از جمله ریسک بالای انتقال عفونت، نیاز به شست‌وشو و هزینه‌های بالای نگهداری، برتری‌های\nکیسه‌های ساکشن یکبار مصرف\nمانند کاهش زمان تخلیه، ایمنی بیشتر پرسنل، و کاهش چشمگیر عفونت بیمارستانی و آلودگی محیطی برجسته شده است.\nاین راهکار نوآورانه، با برخورداری از طراحی ایمن و بهداشتی، تاکنون در بیش از ۵۰۰ مرکز درمانی تا تاریخ آن گزارش (آمار به‌روز سال ۱۴۰۵: ۱٬۲۸۴ مرکز درمانی فعال در سراسر کشور) پیاده‌سازی شده و زمینه‌ساز توسعه صادرات محصولات مخازن طبی آبادیس به بازارهای منطقه‌ای و بین‌المللی بوده است.\nبرای مشاهده مقاله روی این\nلینک\nکلیک نمایید.\nتاریخ انتشار: ۱۲ مرداد ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۹ مرداد ۱۴۰۴\nبازخورد کار آماری آبادیس درباره نمایشگاه‌های ایران هلث و ایرانمد ۱۴۰۳ در سایت خبری تمپا\nآبادیس به‌تازگی گزارش تحلیل آماری و کیفی نمایشگاه‌های ایران‌هلث و ایران‌مد ۱۴۰۳ را منتشر کرده است. این گزارش شامل بررسی دقیق عملکرد شرکت‌کنندگان، روندهای تعامل بازدیدکنندگان، نحوه ارائه محصو…\nادامه مطلب ←\n۶ مرداد ۱۴۰۴\nصرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبادیس\nبا توجه به وضعیت نگران‌کننده منابع آبی کشور، به‌ویژه در استان تهران، شرکت مخازن طبی آبادیس مفتخر است اعلام کند که در طی ۷ سال گذشته، با عرضه و استفاده گسترده از کیسه‌های ساکشن یکبار مصرف، تو…\nادامه مطلب ←\n۸ تیر ۱۴۰۴\nمذاکرات بین المللی آبا"
      },
      "keywords": "خبر اخبار انتشار مقاله مخازن طبی آبادیس در Medium"
    },
    {
      "id": "news-item-17970",
      "section": "news",
      "url": {
        "fa": "/news/17970/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: بازخورد کار آماری آبادیس درباره نمایشگاه‌های ایران هلث و ایرانمد ۱۴۰۳ در سایت خبری تمپا (/news/17970/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› بازخورد کار آماری آبادیس درباره نمایشگاه‌های ایران هلث و ایر…\nبازخورد کار آماری آبادیس درباره نمایشگاه‌های ایران هلث و ایرانمد ۱۴۰۳ در سایت خبری تمپا\nخبر\n۲۹ مرداد ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nآبادیس به‌تازگی گزارش تحلیل آماری و کیفی نمایشگاه‌های ایران‌هلث و ایران‌مد ۱۴۰۳ را منتشر کرده است. این گزارش شامل بررسی دقیق عملکرد شرکت‌کنندگان، روندهای تعامل بازدیدکنندگان، نحوه ارائه محصولات و خدمات، و فرصت‌های بهبود نمایشگاه‌ها است و تصویری جامع از وضعیت صنعت سلامت و تجهیزات پزشکی ارائه می‌دهد.\nتحلیل آبادیس نشان می‌دهد که این نمایشگاه‌ها توانسته‌اند محلی مناسب برای تعامل بین تولیدکنندگان، توزیع‌کنندگان و فعالان حوزه سلامت باشند و روندهای نوآوری و بازاریابی در این صنعت را به خوبی به نمایش بگذارند.\nنتایج این بررسی در سایت خبری تمپا منتشر شده و توجه بسیاری از فعالان حوزه سلامت و تجهیزات پزشکی را به خود جلب کرده است. آبادیس با ارائه این گزارش قصد دارد تصمیم‌گیری‌های مبتنی بر داده، برنامه‌ریزی بهتر برای نمایشگاه‌های آینده و ارتقای کیفیت رویدادها را تسهیل کند.\nبرای مشاهده خبر کامل و جزئیات تحلیل، لطفاً به لینک زیر مراجعه کنید:\nمشاهده خبر در تمپا\nتاریخ انتشار: ۲۹ مرداد ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۲ شهریور ۱۴۰۴\nمصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده»\nرئیس هیئت‌مدیره شرکت دانش‌بنیان مخازن طبی آبادیس، جناب آقای ابوالفضل حسنعلی، روز چهارشنبه ۱۲ شهریورماه ۱۴۰۴ با حضور در برنامه تلویزیونی «عصر خانواده» از شبکه دو سیمای جمهوری اسلامی ایران، به…\nادامه مطلب ←\n۱۲ مرداد ۱۴۰۴\nانتشار مقاله مخازن طبی آبادیس در Medium\nشرکت دانش‌بنیان مخازن طبی آبادیس با تمرکز بر نوآوری در مدیریت پساب بیمارستانی و کنترل عفونت، مقاله‌ای علمی و تخصصی در پلتفرم بین‌المللی Medium.com منتشر کرده است. این مقاله با عنوان: “Improv…\nادامه مطلب ←\n۶ مرداد ۱۴۰۴\nصرفه‌جویی ۴۰ میلیون لیتر آب با کیسه‌های ساکشن یکبار مصرف آبادیس\nبا توجه به وض"
      },
      "keywords": "خبر اخبار بازخورد کار آماری آبادیس درباره نمایشگاه‌های ایران هلث و ایرانمد ۱۴۰۳ در سایت خبری تمپا"
    },
    {
      "id": "news-item-18088",
      "section": "news",
      "url": {
        "fa": "/news/18088/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: آبادیس واسط همکاری نمایشگاه ایران‌مد و بلوط دالاهو (/news/18088/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› آبادیس واسط همکاری نمایشگاه ایران‌مد و بلوط دالاهو\nآبادیس واسط همکاری نمایشگاه ایران‌مد و بلوط دالاهو\nخبر\n۷ مهر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nدر راستای مسئولیت اجتماعی بنگاه‌های دانش‌بنیان، شورای سیاستگذاری ایرانمد با مشارکت شرکت آبادیس و انجمن بلوط دالاهو، همکاری مشترکی را برای صیانت و احیای جنگل‌های زاگرس آغاز کرد. این ابتکار در چارچوب برنامه‌های «ایرانمد ۲۰۲۵» تعریف شده و در آیین افتتاحیه نمایشگاه ایرانمد با رونمایی از پوستر اختصاصی این طرح به‌طور رسمی معرفی خواهد شد. اتحادیه بازرگانان تجهیزات پزشکی، انجمن تولیدکنندگان تجهیزات پزشکی و انجمن شرکت‌های تجهیزات پزشکی نیز به‌عنوان تشکل‌های حامی ایرانمد، پشتیبانی خود را از این حرکت فرهنگی و زیست‌محیطی اعلام کردند.\n.\nبرای مشاهده ویدئو کاشت نهال ها روی این لینک کلیک نمایید.\nتاریخ انتشار: ۷ مهر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۸ مهر ۱۴۰۴\nگفت‌وگوی مدیرعامل شرکت دانش‌بنیان آبادیس در برنامه «تا ثریا» رادیو سلامت\nبرنامه‌ی «تا ثریا» از شبکه رادیو سلامت در گفت‌وگویی ویژه با علیرضا حسنعلی، مدیرعامل شرکت دانش‌بنیان مخازن طبی آبادیس، به بررسی دستاوردها و چالش‌های تولید ملی در حوزه تجهیزات پزشکی پرداخت. در…\nادامه مطلب ←\n۱۲ شهریور ۱۴۰۴\nمصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده»\nرئیس هیئت‌مدیره شرکت دانش‌بنیان مخازن طبی آبادیس، جناب آقای ابوالفضل حسنعلی، روز چهارشنبه ۱۲ شهریورماه ۱۴۰۴ با حضور در برنامه تلویزیونی «عصر خانواده» از شبکه دو سیمای جمهوری اسلامی ایران، به…\nادامه مطلب ←\n۲۹ مرداد ۱۴۰۴\nبازخورد کار آماری آبادیس درباره نمایشگاه‌های ایران هلث و ایرانمد ۱۴۰۳ در سایت خبری تمپا\nآبادیس به‌تازگی گزارش تحلیل آماری و کیفی نمایشگاه‌های ایران‌هلث و ایران‌مد ۱۴۰۳ را منتشر کرده است. این گزارش شامل بررسی دقیق عملکرد شرکت‌کنندگان، روندهای تعامل بازدیدکنندگان، نحوه ارائه محصو…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار آبادیس واسط همکاری نمایشگاه ایران‌مد و بلوط دالاهو"
    },
    {
      "id": "news-item-18108",
      "section": "news",
      "url": {
        "fa": "/news/18108/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گفت‌وگوی مدیرعامل شرکت دانش‌بنیان آبادیس در برنامه «تا ثریا» رادیو سلامت (/news/18108/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گفت‌وگوی مدیرعامل شرکت دانش‌بنیان آبادیس در برنامه «تا ثریا»…\nگفت‌وگوی مدیرعامل شرکت دانش‌بنیان آبادیس در برنامه «تا ثریا» رادیو سلامت\nخبر\n۸ مهر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nبرنامه‌ی «تا ثریا» از شبکه رادیو سلامت در گفت‌وگویی ویژه با علیرضا حسنعلی،\nمدیرعامل شرکت دانش‌بنیان مخازن طبی آبادیس\n، به بررسی دستاوردها و چالش‌های تولید ملی در حوزه تجهیزات پزشکی پرداخت.\nدر این گفت‌وگو، آقای علیرضا حسنعلی با اشاره به نقش نوآوری در ارتقای ایمنی و بهداشت بیمارستانی، به معرفی محصول دانش‌بنیان کیسه ساکشن یک‌بارمصرف پرداخت که شرکت آبادیس به عنوان بزرگ‌ترین تولیدکننده این محصول در کشور، آن را با هدف کاهش عفونت‌های بیمارستانی و صرفه‌جویی در مصرف آب تولید می‌کند.\nایشان در ادامه با تأکید بر اهمیت حمایت از شرکت‌های دانش‌بنیان داخلی، از ضرورت ایجاد بسترهای پایدار برای توسعه صادرات تجهیزات پزشکی ایرانی به کشورهای منطقه سخن گفت و تجربه‌های موفق شرکت آبادیس در این مسیر را تشریح کرد.\nبرنامه‌ی «تا ثریا» با محوریت معرفی دستاوردهای ملی در حوزه سلامت ، روز گذشته هفتم مهر ماه 1404 از شبکه رادیو سلامت پخش شد و مورد توجه کارشناسان و فعالان صنعت تجهیزات پزشکی قرار گرفت.\nتاریخ انتشار: ۸ مهر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۹ مهر ۱۴۰۴\nگفت‌وگوی کامل رادیو سلامت با مدیرعامل آبادیس در برنامه «تا ثریا»\nبرنامه‌ی «تا ثریا» از شبکه رادیو سلامت به بررسی نوآوری‌های داخلی در حوزه تجهیزات پزشکی اختصاص داشت و میزبان علیرضا حسنعلی، مدیرعامل شرکت دانش‌بنیان مخازن طبی آبادیس بود. این گفت‌وگو با اجرای…\nادامه مطلب ←\n۷ مهر ۱۴۰۴\nآبادیس واسط همکاری نمایشگاه ایران‌مد و بلوط دالاهو\nدر راستای مسئولیت اجتماعی بنگاه‌های دانش‌بنیان، شورای سیاستگذاری ایرانمد با مشارکت شرکت آبادیس و انجمن بلوط دالاهو، همکاری مشترکی را برای صیانت و احیای جنگل‌های زاگرس آغاز کرد. این ابتکار در…\nادامه مطلب ←\n۱۲ شهریور ۱۴۰۴\nمصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده»\nرئیس"
      },
      "keywords": "خبر اخبار گفت‌وگوی مدیرعامل شرکت دانش‌بنیان آبادیس در برنامه «تا ثریا» رادیو سلامت"
    },
    {
      "id": "news-item-18112",
      "section": "news",
      "url": {
        "fa": "/news/18112/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گفت‌وگوی کامل رادیو سلامت با مدیرعامل آبادیس در برنامه «تا ثریا» (/news/18112/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گفت‌وگوی کامل رادیو سلامت با مدیرعامل آبادیس در برنامه «تا ث…\nگفت‌وگوی کامل رادیو سلامت با مدیرعامل آبادیس در برنامه «تا ثریا»\nخبر\n۹ مهر ۱۴۰۴\nزمان مطالعه: ۳ دقیقه\nبرنامه‌ی «تا ثریا» از شبکه رادیو سلامت به بررسی نوآوری‌های داخلی در حوزه تجهیزات پزشکی اختصاص داشت و میزبان علیرضا حسنعلی، مدیرعامل\nشرکت دانش‌بنیان مخازن طبی آبادیس\nبود. این گفت‌وگو با اجرای خانم دکتر کیانا فرحی و آقای حسنی و حضور کاربران و کادر درمان برگزار شد و محور آن، معرفی کیسه‌های ساکشن یک‌بارمصرف، فناوری و صرفه‌جویی منابع بود.\nدر ابتدای برنامه، خانم دکتر فرحی با اشاره به اهمیت کاهش مصرف آب و کنترل آلودگی در مراکز درمانی گفت:\n«یکی از نمونه‌های موفق در این زمینه، محصولی است که در داخل کشور طراحی و تولید شده و می‌تواند جایگزین روش‌های سنتی و پرخطر دفع ترشحات جراحی شود. این کیسه‌ها باعث کاهش مصرف آب و افزایش ایمنی کارکنان بیمارستانی شده‌اند.»\nسپس آقای حسنی به سراغ علیرضا حسنعلی رفت و از او درباره فناوری و عملکرد\nکیسه‌های ساکشن یک‌بارمصرف\nپرسید.\nعلیرضا حسنعلی توضیح داد:\n«این کیسه‌ها محفظه‌هایی برای جمع‌آوری ضایعات ساکشن شده در حین عمل‌های جراحی هستند. پیش از این، مخازن ثابت استفاده می‌شدند که نیاز به شست‌وشو داشتند و فرآیند پرهزینه و پرمصرف آب بود. با استفاده از این کیسه‌های یک‌بارمصرف، ما توانستیم هم هزینه‌ها را کاهش دهیم و هم حدود ۴۰ میلیون لیتر آب صرفه‌جویی کنیم.»\nاو ادامه داد:\n«در گذشته، ضایعات عفونی و خونابه‌ها وارد مخازن می‌شد و پس از آن با مصرف آب و مواد ضدعفونی‌کننده شستشو انجام می‌شد. حالا با کیسه‌های جدید، این فرآیند حذف شده است و هیچ تماس مستقیم کارکنان با مواد آلوده ایجاد نمی‌شود.»\nحسنعلی درباره فناوری کیسه‌ها توضیح داد:\n«این کیسه‌ها از پلیمرهای متخلخل و فیلترهای خاص تولید می‌شوند که وقتی سطح کیسه پر شد، به دستگاه فرمان قطع می‌دهند. فیلترهای ما از سال ۱۴۰۱ کاملاً داخلی و با کیفیت بهتر تولید می‌شوند. پیش از ما تنها چهار کشور آمریکا، ژاپن، چین و تایوان این محصول را تولید می‌کرد"
      },
      "keywords": "خبر اخبار گفت‌وگوی کامل رادیو سلامت با مدیرعامل آبادیس در برنامه «تا ثریا»"
    },
    {
      "id": "news-item-18140",
      "section": "news",
      "url": {
        "fa": "/news/18140/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: بررسی سرمایه های انسانی در آبادیس (/news/18140/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› بررسی سرمایه های انسانی در آبادیس\nبررسی سرمایه های انسانی در آبادیس\nخبر\n۱۶ مهر ۱۴۰۴\nزمان مطالعه: ۵ دقیقه\nدر شرکت دانش‌بنیان\nمخازن طبی آبادیس\n، نگاه نو، جوان‌گرایی و چابکی سازمانی بخشی جدایی‌ناپذیر از فرهنگ کاری محسوب می‌شود. هیئت مدیره این مجموعه با تأکید بر\nشایسته‌سالاری\n، دو رویکرد کلیدی را به‌عنوان محور توسعه منابع انسانی در سال 1399 برگزید:\n۱.\nاستفاده از نیروهای جوان و مستعد\nبرای تزریق انرژی و نوآوری در تمامی سطوح کاری.\n۲.\nحمایت از حضور بانوان متخصص\nدر نقش‌های کلیدی سازمانی.\nاین نگاه باعث شده آبادیس نه تنها در عرصه فناوری تجهیزات پزشکی، بلکه در توسعه سرمایه انسانی نیز الگوی موفقی از\nمدیریت نوین و داده‌محور\nارائه دهد.\nترکیب جنسیتی نیروی انسانی\nدر حال حاضر، ۴4٪ از نیروهای شاغل در آبادیس را بانوان و ۵6٪ را آقایان تشکیل می‌دهند. این توازن نشان می‌دهد که شرکت به شکلی مؤثر توانسته میان تخصص، فرصت برابر و تنوع جنسیتی تعادل ایجاد کند؛ رویکردی که در بسیاری از سازمان‌های صنعتی هنوز نادر است.\nترکیب جنسیتی بر اساس واحدهای سازمانی\nبررسی داده‌های سال ۱۴۰۴ نشان می‌دهد توزیع نیروی انسانی در واحدهای کاری مختلف به شکل زیر است:\nاین آمار نشان می‌دهد که آبادیس نه تنها در واحدهای ستادی بلکه در خطوط تولید نیز فرصت برابر برای بانوان ایجاد کرده است.\nتوزیع سنی کارکنان\nبر اساس داده‌های منابع انسانی، ترکیب سنی کارکنان به شرح زیر است:\n• بازه سنی\n۱۸ تا ۲۴ سال:\n۷٪ از نیروها\n• بازه سنی\n۲۵ تا ۳۰ سال:\n۲۳٪ از نیروها\n• بازه سنی\n۳۱ تا ۳۶ سال:\n۳۵٪ از نیروها\n• بازه سنی\n۳۷ تا ۴۵ سال:\n۲۸٪ از نیروها\n• بازه سنی\n۴۶ سال و بالاتر:\n۸٪ از نیروها\nاین ترکیب نشان می‌دهد میانگین سنی نیروی انسانی در آبادیس 35.7 سال می باشد. بازه‌ای که ترکیب تجربه و انرژی جوانی را به بهترین شکل نشان می‌دهد.\nمیانگین سنی سهام‌داران و هیئت‌مدیره\nمیانگین سنی سهام‌داران شرکت\n۴۶٫۸ سال\nو میانگین سنی اعضای هیئت‌مدیره\n۳۹ سال\nاست.\nاین ترکیب، تلفیقی از تجربه مدیریتی نسل‌های باسابقه و نگاه نوآور نسل جوان‌تر را به نمایش می‌گذار"
      },
      "keywords": "خبر اخبار بررسی سرمایه های انسانی در آبادیس"
    },
    {
      "id": "news-item-18169",
      "section": "news",
      "url": {
        "fa": "/news/18169/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: دعوت به نشست تخصصی تولید پایدار در شرایط بحرانی و نوسانات ارزی (/news/18169/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› دعوت به نشست تخصصی تولید پایدار در شرایط بحرانی و نوسانات ار…\nدعوت به نشست تخصصی تولید پایدار در شرایط بحرانی و نوسانات ارزی\nخبر\n۱۷ مهر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nبه گزارش روابط عمومی شرکت دانش‌بنیان\nمخازن طبی آبادیس\n، نشست تخصصی با عنوان\n«تولید پایدار در شرایط بحرانی و نوسانات ارزی»\nروز\nیکشنبه ۲۰ مهرماه ۱۴۰۴\nساعت\n۱۱ صبح\nدر محل\nنمایشگاه ایران‌مد 2025\nبرگزار خواهد شد.\nاین نشست به\nمدیریت خانم مهندس اسما آقابابایی\n(مسئول فنی و کیفیت شرکت همدم طب) و با\nدبیری مهندس سهیل رحمانی\n، مدیر برگزاری نشست‌های تخصصی نمایشگاه ایران‌مد، برگزار می‌شود.\nدر این نشست جمعی از مدیران و متخصصان برجسته صنعت تجهیزات پزشکی کشور حضور خواهند داشت، از جمله:\nمهندس علیرضا حسنعلی\n، مدیرعامل شرکت دانش‌بنیان مخازن طبی آبادیس\nمهندس امیر عرفان رجایی\n، مدیر فروش شرکت فناوران پزشکی هیواد\nمهندس امید قادرزاده\n، مدیر تحقیق و توسعه شرکت داناول\nمهندس حسین سام‌آرام\n، مسئول فنی و CTO شرکت بهنیا زیست\nمهندس اسما آقابابایی\n، مسئول فنی و کیفیت شرکت همدم طب\nدر این نشست، موضوعاتی همچون\nچالش‌های تولید در شرایط نوسانات ارزی، پایداری زنجیره تأمین، نقش شرکت‌های دانش‌بنیان در مدیریت بحران و توسعه پایدار در صنعت تجهیزات پزشکی\nمورد بحث و بررسی قرار خواهد گرفت.\nشرکت دانش‌بنیان\nمخازن طبی آبادیس\nبا حضور در این رویداد، به‌عنوان یکی از فعالان پیشرو در حوزه تولید تجهیزات کنترل عفونت و بهداشت بیمارستانی، دیدگاه‌ها و تجربیات خود را در زمینه\nمدیریت تولید در شرایط اقتصادی ناپایدار\nارائه خواهد کرد.\nتاریخ انتشار: ۱۷ مهر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۰ مهر ۱۴۰۴\nسومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد\nگامی نو در دیجیتالی‌سازی، نوآوری صنعتی و مسئولیت اجتماعی سومین دوره‌ی نمایشگاه ایران‌مِد ۲۰۲۵ از ۱۷ تا ۲۰ مهرماه ۱۴۰۴، با حضور بیش از ۲۵۰ شرکت داخلی و خارجی در تهران برگزار شد. طبق اعلام برگ…\nادامه مطلب ←\n۱۶ مهر ۱۴۰۴\nبررسی سرمایه های انسانی در آبادیس\nدر شرکت دانش"
      },
      "keywords": "خبر اخبار دعوت به نشست تخصصی تولید پایدار در شرایط بحرانی و نوسانات ارزی"
    },
    {
      "id": "news-item-18195",
      "section": "news",
      "url": {
        "fa": "/news/18195/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: اولین گزارش اقدامات توسعه پایدار آبادیس منتشر شد (/news/18195/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› اولین گزارش اقدامات توسعه پایدار آبادیس منتشر شد\nاولین گزارش اقدامات توسعه پایدار آبادیس منتشر شد\nخبر\n۷ فروردین ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nشرکت دانش‌بنیان\nمخازن طبی آبادیس\n، به‌عنوان پیشگام تولید تجهیزات پزشکی پایدار در ایران، نخستین\nگزارش جامع توسعه پایدار خود تا پایان سال\n۱۴۰۳\nرا منتشر کرد.\nاین گزارش که بر اساس چارچوب اهداف توسعه پایدار سازمان ملل متحد (UN SDGs) تدوین شده، شامل اقدامات و دستاوردهای آبادیس در حوزه‌های\nسلامت و بهداشت\n(SDG3)\n،\nآب پاک و بهداشت\n(SDG6)\n،\nصنعت و نوآوری\n(SDG9)\n،\nمصرف و تولید مسئولانه\n(SDG12)\nو\nاقدام برای اقلیم\n(SDG13)\nاست.\nدر این گزارش، پروژه‌هایی همچون\nتولید محصولات پایدار و کاهش مصرف منابع در بیمارستان‌ها، حذف کامل کاتالوگ‌های کاغذی، کاشت درختان بلوط در زاگرس، توسعه هوش تجاری\n(BI)\nبرای پایش پایداری، و گسترش اشتغال سبز\nمورد بررسی قرار گرفته‌اند.\nبر اساس داده‌های تحلیلی این گزارش، استفاده از کیسه‌های ساکشن یک‌بارمصرف آبادیس تا پایان سال ۱۴۰۳ منجر به\nصرفه‌جویی بیش از\n۳۸\nمیلیون لیتر آب\n،\nکاهش چشمگیر پسماندهای عفونی بیمارستانی\nو\nافزایش ایمنی مراکز درمانی در سراسر کشور\nشده است.\nانتشار این گزارش، گامی دیگر در مسیر تعهد آبادیس به\nسلامت پایدار، محیط زیست پاک، و توسعه صنعتی مسئولانه\nبه شمار می‌رود.\nبرای مشاهده کامل گزارش روی\nاین لینک\nکلیک نمایید.\nتاریخ انتشار: ۷ فروردین ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۶ فروردین ۱۴۰۴\nجلسات مدیران آبادیس با رؤسای بیمارستان‌های ایران\nمجموعه آبادیس حامی کارزار درخواست نجات زاگرس که توسط انجمن‌های دوستدار طبیعت در تاریخ ۳۰ تیر ماه ۱۴۰۳ آغاز شده است؛ می‌باشد.\nادامه مطلب ←\n۱۴ اسفند ۱۴۰۳\nهزار درخت بلوط، هزار امید برای نجات زاگرس\nجنگل‌های زاگرس نه‌تنها زیستگاه گونه‌های نادر گیاهی و جانوری هستند، بلکه در حفظ تعادل محیط‌زیست نقشی اساسی دارند.\nادامه مطلب ←\n۱۸ بهمن ۱۴۰۳\nدکتر محمدنژاد: وسایل یکبار مصرف، راهکار اصلی کاهش عفونت بیمارستانی\nدکتر محمدنژاد، متخ"
      },
      "keywords": "خبر اخبار اولین گزارش اقدامات توسعه پایدار آبادیس منتشر شد"
    },
    {
      "id": "news-item-18205",
      "section": "news",
      "url": {
        "fa": "/news/18205/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: سومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد (/news/18205/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› سومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد\nسومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد\nخبر\n۲۰ مهر ۱۴۰۴\nزمان مطالعه: ۶ دقیقه\nگامی نو در دیجیتالی‌سازی، نوآوری صنعتی و مسئولیت اجتماعی\nسومین دوره‌ی نمایشگاه\nایران‌مِد ۲۰۲۵\nاز\n۱۷ تا ۲۰ مهرماه ۱۴۰۴\n، با حضور بیش از\n۲۵۰ شرکت داخلی و خارجی\nدر تهران برگزار شد.\nطبق اعلام برگزارکنندگان، این دوره با\n۱۴ هزار بازدیدکننده\nهمراه بوده و نسبت به سال گذشته،\nتغییرات چشمگیری\nرا تجربه کرده است.\nبه گفته‌ی تحلیلگران، یافته‌های تحقیقاتی شرکت‌های\nآبادیس\nو\nویراکام\nدر زمینه‌ی\nتحلیل داده‌های مقایسه‌ای نمایشگاهی\nکه سال گذشته منتشر شد نقشی مؤثر در\nافزایش مشارکت، بهبود تعاملات و رشد کیفی رویداد امسال\nداشته است.\nدیجیتالی‌شدن کامل ارتباطات نمایشگاهی\nدر\nایران‌مِد ۲۰۲۵\n، گامی نو در جهت\nدیجیتالی‌سازی و هوشمندسازی ارتباطات نمایشگاهی\nبرداشته شد؛ امسال، برای نخستین‌بار، قابلیت\nQR Code اختصاصی\nبر روی کارت‌های غرفه‌داران و بازدیدکنندگان فعال بود.\nبا اسکن\nکد QR\nدرج‌شده روی کارت هر غرفه، بازدیدکنندگان می‌توانستند\nاطلاعات کامل شرکت، محصولات و مسیرهای ارتباطی\nرا به‌صورت آنلاین مشاهده کنند.\nاین اقدام، علاوه بر\nحذف کاتالوگ‌های چاپی\n، گامی مؤثر در جهت\nتوسعه‌ی ارتباطات دیجیتال\nو\nپایش داده‌های بازدیدکنندگان\nبود.\nکاشت ۳۰۰ اصله نهال بلوط در زاگرس\nنمایشگاه\nایران‌مِد ۲۰۲۵\nبا نگاهی ویژه به\nمسئولیت اجتماعی\nو\nحفظ محیط‌زیست\nهمراه بود.\nبه ازای حضور هر شرکت در نمایشگاه، یک اصله\nنهال بلوط\nدر زاگرس کاشته شد تا در مجموع،\n۳۰۰ اصله نهال\nدر این منطقه سبز شود.\nدر بیانیه‌ی برگزارکنندگان آمده است:\n«امیدواریم در آینده و با گسترش نمایشگاه، ابعاد این کمپین توسعه یافته و نقش پررنگ‌تری در حفظ و ارتقای محیط‌زیست میهن عزیزمان ایفا کنیم.»\nبرای مشاهده خبر در سایت ایران‌مِد روی\nاین لینک\nکلیک نمایید.\nجایزه ملی ایران‌مِد\nدر حاشیه‌ی نمایشگاه،\nجایزه ملی ایران‌مِد\nبرای نخستین‌بار با هدف\nشناسایی و تقدیر از محصولات برتر داخلی، خدمات فنی و مهندسی، و طرح‌های دانشجویی نوآورانه\nبرگزار شد."
      },
      "keywords": "خبر اخبار سومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد"
    },
    {
      "id": "news-item-18210",
      "section": "news",
      "url": {
        "fa": "/news/18210/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: برگزاری مجمع عمومی عادی انجمن شرکت‌های مهندسی پزشکی در نمایشگاه ایران‌مد (/news/18210/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› برگزاری مجمع عمومی عادی انجمن شرکت‌های مهندسی پزشکی در نمایش…\nبرگزاری مجمع عمومی عادی انجمن شرکت‌های مهندسی پزشکی در نمایشگاه ایران‌مد\nخبر\n۲۲ مهر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nمجمع عمومی عادی (نوبت اول) انجمن صنفی کارفرمایی شرکت‌های مهندسی پزشکی ایران\nروز\nجمعه ۱۹ مهرماه ۱۴۰۴\nرأس ساعت\n۱۳:۰۰\nدر محل\nنمایشگاه بین‌المللی شهر آفتاب، سالن شماره ۵\nبرگزار گردید.\nاین جلسه با حضور اعضای محترم انجمن و نمایندگان شرکت‌های فعال در صنعت تجهیزات پزشکی کشور برگزار شد. در این نشست، علاوه بر ارائه گزارش عملکرد سالیانه هیئت‌مدیره و بازرس، انتخابات اعضای جدید هیئت‌مدیره و بازرس انجمن نیز مطابق اساسنامه انجام پذیرفت.\nبر اساس نتایج نهایی، اعضای منتخب به شرح زیر اعلام شدند:\nاعضای اصلی هیئت‌مدیره:\n۱. آقای\nحسین رضوانی\n۲. آقای\nرامین فلاح\n۳. آقای\nمحمد فرزد\n۴. آقای\nسیدرضا صالح\n۵. آقای\nابراهیم امیرآبادیان\n۶. آقای\nبامداد فخیم\n۷. آقای\nشهریار ارفعی\nاعضای علی‌البدل هیئت‌مدیره:\n۱. آقای\nحسن بیداری‌فرد\n۲. آقای\nمحمد کابلی\nبازرس اصلی:\nآقای\nسیدمجتبی معظمی\nبازرس علی‌البدل:\nآقای\nامیرحسین محمدی‌پارسا\nدر بخشی از این جلسه، گزارش مالی سال‌های ۱۴۰۲ و ۱۴۰۳ قرائت و پس از بررسی، مورد تصویب اعضا قرار گرفت. همچنین، اعضا ضمن قدردانی از زحمات هیئت‌مدیره پیشین، بر لزوم هم‌افزایی بیشتر شرکت‌های مهندسی پزشکی برای توسعه پایدار این صنعت در کشور تأکید کردند.\nتاریخ انتشار: ۲۲ مهر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۲ مهر ۱۴۰۴\nمجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار شد\nمجمع عمومی عادی سالیانه (نوبت اول) انجمن صنفی کارفرمایی تولیدکنندگان تجهیزات و ملزومات پزشکی، دندان‌پزشکی، آزمایشگاهی و دارویی در تاریخ ۲۰ مهرماه ۱۴۰۴ رأس ساعت ۱۵ در محل نمایشگاه بین‌المللی …\nادامه مطلب ←\n۲۰ مهر ۱۴۰۴\nسومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد\nگامی نو در دیجیتالی‌سازی، نوآوری صنعتی و مسئولیت اجتماعی سومین دوره‌ی نمایشگاه ایران‌مِد ۲۰۲۵ از ۱۷ تا ۲۰ مهرماه ۱۴۰۴، با"
      },
      "keywords": "خبر اخبار برگزاری مجمع عمومی عادی انجمن شرکت‌های مهندسی پزشکی در نمایشگاه ایران‌مد"
    },
    {
      "id": "news-item-18213",
      "section": "news",
      "url": {
        "fa": "/news/18213/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار شد (/news/18213/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار ش…\nمجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار شد\nخبر\n۲۲ مهر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nمجمع عمومی عادی سالیانه (نوبت اول)\nانجمن صنفی کارفرمایی تولیدکنندگان تجهیزات و ملزومات پزشکی، دندان‌پزشکی، آزمایشگاهی و دارویی\nدر تاریخ\n۲۰ مهرماه ۱۴۰۴\nرأس ساعت\n۱۵\nدر محل\nنمایشگاه بین‌المللی شهر آفتاب\nبرگزار شد.\nدر این نشست، که با حضور اعضای محترم انجمن، مدیران شرکت‌های فعال در حوزه تجهیزات پزشکی و نمایندگان قانونی اعضا همراه بود،\nگزارش عملکرد هیئت‌مدیره، گزارش مالی و گزارش بازرس\nمورد بررسی و تصویب قرار گرفت. همچنین، در ادامه‌ی جلسه،\nبازرس علی‌البدل انجمن\nنیز با رأی‌گیری از اعضا انتخاب شد.\nبرگزاری این مجمع، گامی مهم در جهت شفافیت عملکرد، تقویت ارتباط میان فعالان صنعت تجهیزات پزشکی کشور و هم‌افزایی برای توسعه پایدار این حوزه به شمار می‌رود.\nتاریخ انتشار: ۲۲ مهر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۲ مهر ۱۴۰۴\nمجمع اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران برگزار شد\nمجمع عمومی عادی به‌طور فوق‌العاده اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران روز سه‌شنبه، ۲۳ مهرماه ۱۴۰۴، ساعت ۱۴:۰۰ در محل ساختمان اتاق بازرگانی، صنایع، معادن و کشاورزی ایران بر…\nادامه مطلب ←\n۲۲ مهر ۱۴۰۴\nبرگزاری مجمع عمومی عادی انجمن شرکت‌های مهندسی پزشکی در نمایشگاه ایران‌مد\nمجمع عمومی عادی (نوبت اول) انجمن صنفی کارفرمایی شرکت‌های مهندسی پزشکی ایران روز جمعه ۱۹ مهرماه ۱۴۰۴ رأس ساعت ۱۳:۰۰ در محل نمایشگاه بین‌المللی شهر آفتاب، سالن شماره ۵ برگزار گردید. این جلسه ب…\nادامه مطلب ←\n۲۰ مهر ۱۴۰۴\nسومین دوره نمایشگاه ایران‌مد ۲۰۲۵ برگزار شد\nگامی نو در دیجیتالی‌سازی، نوآوری صنعتی و مسئولیت اجتماعی سومین دوره‌ی نمایشگاه ایران‌مِد ۲۰۲۵ از ۱۷ تا ۲۰ مهرماه ۱۴۰۴، با حضور بیش از ۲۵۰ شرکت داخلی و خارجی در تهران برگزار شد. طبق اعلام برگ…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار مجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار شد"
    },
    {
      "id": "news-item-18217",
      "section": "news",
      "url": {
        "fa": "/news/18217/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مجمع اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران برگزار شد (/news/18217/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مجمع اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران …\nمجمع اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران برگزار شد\nخبر\n۲۲ مهر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nمجمع عمومی عادی به‌طور فوق‌العاده اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران روز سه‌شنبه، ۲۳ مهرماه ۱۴۰۴، ساعت ۱۴:۰۰ در محل ساختمان اتاق بازرگانی، صنایع، معادن و کشاورزی ایران برگزار شد. این نشست با حضور اعضای محترم اتحادیه و نمایندگان شرکت‌های فعال در حوزه تولید و صادرات تجهیزات پزشکی کشور برگزار گردید.\nدر ابتدای جلسه، گزارش عملکرد هیأت‌مدیره، خزانه‌دار و بازرس اتحادیه ارائه و صورت‌های مالی منتهی به ۲۹ اسفند ۱۴۰۳ مورد بررسی و تصویب اعضا قرار گرفت. همچنین در ادامه، مواردی از جمله انتخاب روزنامه کثیرالانتشار، تعیین میزان ورودیه و حق عضویت سالیانه اعضا و برگزاری انتخابات جهت تعیین اعضای اصلی و علی‌البدل هیأت‌مدیره و بازرسان در دستور کار مجمع قرار گرفت.\nاین نشست با هدف هم‌افزایی و تصمیم‌سازی مؤثر در راستای ارتقای جایگاه صنفی تولیدکنندگان و صادرکنندگان تجهیزات پزشکی کشور برگزار شد.\nتاریخ انتشار: ۲۲ مهر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۹ مهر ۱۴۰۴\nگرامیداشت روز پرستار سال ۱۴۰۴\nبه‌مناسبت فرا رسیدن روز پرستار، شرکت دانش‌بنیان مخازن طبی آبادیس همچون سال‌های گذشته با افتخار از زحمات و فداکاری‌های جامعه‌ی پرستاری کشور تجلیل می‌نماید. پرستاران، قهرمانان گمنام نظام سلامت…\nادامه مطلب ←\n۲۲ مهر ۱۴۰۴\nمجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار شد\nمجمع عمومی عادی سالیانه (نوبت اول) انجمن صنفی کارفرمایی تولیدکنندگان تجهیزات و ملزومات پزشکی، دندان‌پزشکی، آزمایشگاهی و دارویی در تاریخ ۲۰ مهرماه ۱۴۰۴ رأس ساعت ۱۵ در محل نمایشگاه بین‌المللی …\nادامه مطلب ←\n۲۲ مهر ۱۴۰۴\nبرگزاری مجمع عمومی عادی انجمن شرکت‌های مهندسی پزشکی در نمایشگاه ایران‌مد\nمجمع عمومی عادی (نوبت اول) انجمن صنفی کارفرمایی شرکت‌های مهندسی پزشکی ایران روز جمعه ۱۹ م"
      },
      "keywords": "خبر اخبار مجمع اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران برگزار شد"
    },
    {
      "id": "news-item-18235",
      "section": "news",
      "url": {
        "fa": "/news/18235/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گرامیداشت روز پرستار سال ۱۴۰۴ (/news/18235/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گرامیداشت روز پرستار سال ۱۴۰۴\nگرامیداشت روز پرستار سال ۱۴۰۴\nخبر\n۲۹ مهر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nبه‌مناسبت فرا رسیدن روز پرستار، شرکت دانش‌بنیان مخازن طبی آبادیس همچون سال‌های گذشته با افتخار از زحمات و فداکاری‌های جامعه‌ی پرستاری کشور تجلیل می‌نماید.\nپرستاران، قهرمانان گمنام نظام سلامت‌اند که با صبر، تعهد و مهربانی، در سخت‌ترین شرایط از جان بیماران پاسداری می‌کنند. شرکت آبادیس ضمن قدردانی از تلاش‌های بی‌وقفه این عزیزان، امسال نیز در راستای مسئولیت اجتماعی خود، جشن روز پرستار ۱۴۰۴ را برگزار می‌کند.\nبه رسم تقدیر از مقام پرستار، جوایزی به پرستاران عزیزی که در قرعه کشی اینستاگرامی آبادیس شرکت خواهند کرد،اهدا خواهد شد:\nنفر اول: ۱۰ میلیون تومان\nنفر دوم: ۵ میلیون تومان\nنفر سوم: ۳ میلیون تومان\nبرای کسب اطلاعات بیشتر به این\nلینک\nمراجعه فرمایید.\nشرکت آبادیس این روز را به تمامی پرستاران شریف ایران تبریک گفته و توفیق روزافزون آنان را در مسیر خدمت به سلامت جامعه آرزو دارد.\nتاریخ انتشار: ۲۹ مهر ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۷ آبان ۱۴۰۴\nمقاله مدیرعامل مخازن طبی آبادیس در کنفرانس حکمرانی سبز ارائه شد\nسومین کنفرانس و نمایشگاه ملی «چالش‌های محیط‌زیستی: نقش صنعت، معدن و جامعه در گسترش حکمرانی سبز» با محوریت توسعه پایدار و با حضور جمعی از اساتید برجسته، پژوهشگران، مدیران صنعتی و مسئولان عالی…\nادامه مطلب ←\n۲۲ مهر ۱۴۰۴\nمجمع اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران برگزار شد\nمجمع عمومی عادی به‌طور فوق‌العاده اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی ایران روز سه‌شنبه، ۲۳ مهرماه ۱۴۰۴، ساعت ۱۴:۰۰ در محل ساختمان اتاق بازرگانی، صنایع، معادن و کشاورزی ایران بر…\nادامه مطلب ←\n۲۲ مهر ۱۴۰۴\nمجمع عمومی سالیانه انجمن تولیدکنندگان تجهیزات پزشکی برگزار شد\nمجمع عمومی عادی سالیانه (نوبت اول) انجمن صنفی کارفرمایی تولیدکنندگان تجهیزات و ملزومات پزشکی، دندان‌پزشکی، آزمایشگاهی و دارویی در تاریخ ۲۰ مهرماه ۱۴۰۴ رأ"
      },
      "keywords": "خبر اخبار گرامیداشت روز پرستار سال ۱۴۰۴"
    },
    {
      "id": "news-item-18415",
      "section": "news",
      "url": {
        "fa": "/news/18415/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس حکمرانی سبز ارائه شد (/news/18415/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس حکمرانی سبز ارائه…\nمقاله مدیرعامل مخازن طبی آبادیس در کنفرانس حکمرانی سبز ارائه شد\nخبر\n۲۷ آبان ۱۴۰۴\nزمان مطالعه: ۲ دقیقه\nسومین کنفرانس و نمایشگاه ملی\n«چالش‌های محیط‌زیستی: نقش صنعت، معدن و جامعه در گسترش حکمرانی سبز»\nبا محوریت توسعه پایدار و با حضور جمعی از اساتید برجسته، پژوهشگران، مدیران صنعتی و مسئولان عالی‌رتبه کشور، در\n۱۹ و ۲۰ آبان‌ماه ۱۴۰۴\nبه میزبانی\nدانشگاه تربیت مدرس\nبرگزار شد.\nاین رویداد معتبر که در\nپایگاه استنادی علوم جهان اسلام (ISC)\nنمایه می‌شود، یکی از مهم‌ترین گردهمایی‌های علمی کشور در حوزه حکمرانی محیط‌زیستی به شمار می‌رود.\nمشارکت مخازن طبی آبادیس و ارائه مقاله علمی\nدر این رویداد،\nجناب آقای علیرضا حسنعلی\nمدیرعامل و هم‌بنیان‌گذار شرکت دانش‌بنیان\nمخازن طبی آبادیس\nمقاله‌ای با عنوان:**«نقش صنایع دانش‌بنیان در تحقق حکمرانی سبز: مطالعه موردی نوآوری پایدار در تولید کیسه ساکشن یک‌بارمصرف به‌عنوان راهکاری برای کاهش مصرف آب و پسماند بیمارستانی»**را ارائه کردند.\nاین\nمقاله\nبه بررسی تأثیر فناوری‌های نوآورانه در صنعت تجهیزات پزشکی، به‌ویژه نقش کیسه‌های ساکشن یک‌بارمصرف در\nکاهش پسماند بیمارستانی، مدیریت بهینه منابع آب و ارتقای شاخص‌های حکمرانی سبز\nمی‌پردازد.\nزمان و مکان برگزاری کنفرانس\nافتتاحیه:\nساعت\n۹ صبح\nروز\n۱۹ آبان‌ماه ۱۴۰۴\nبه‌صورت حضوری و مجازی\nسالن جابر بن حیان – دانشگاه تربیت مدرس\n(جنب ساختمان جوانه)\nاختتامیه:\nساعت\n۸:۳۰ صبح\nروز\n۲۰ آبان‌ماه ۱۴۰۴\nبه‌صورت حضوری\nسالن جابر بن حیان – دانشگاه تربیت مدرس\nحضور چهره‌های برجسته و مقامات ارشد محیط زیست\nاین کنفرانس با حضور شخصیت‌های کلیدی حوزه محیط‌زیست برگزار شد؛ از جمله:\nخانم دکتر معصومه ابتکار\nخانم دکتر شینا انصاری\n(معاون رئیس‌جمهور و رئیس سازمان حفاظت محیط‌زیست)\nحضور این افراد بر اهمیت موضوع توسعه پایدار و نقش صنایع در تحقق حکمرانی سبز تأکید ویژه داشت.\nدریافت گواهی ارائه مقاله (Certificate) — نسخه منتشرشده در سایت کنفرانس\nبا پذیرش نهایی و ارائه موفق مقاله،\nگوا"
      },
      "keywords": "خبر اخبار مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس حکمرانی سبز ارائه شد"
    },
    {
      "id": "news-item-18446",
      "section": "news",
      "url": {
        "fa": "/news/18446/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: وبینار آموزشی “نقش هوش مصنوعی و هوش تجاری در صنعت تجهیزات پزشکی” برگزار می‌شود (/news/18446/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› وبینار آموزشی “نقش هوش مصنوعی و هوش تجاری در صنعت تجهیزات پز…\nوبینار آموزشی “نقش هوش مصنوعی و هوش تجاری در صنعت تجهیزات پزشکی” برگزار می‌شود\nخبر\n۲۸ آبان ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nیکشنبه ۲ آذرماه ۱۴۰۴\nوبینار تخصصی نقش هوش مصنوعی (AI) و هوش تجاری (BI) در صنعت تجهیزات پزشکی از ساعت\n۱۹ تا ۲۱\nبا حضور دو سخنران اصلی و با ارائه\nگواهینامه رسمی حضور در وبینار\nبرگزار خواهد شد.\nاین رویداد آموزشی با هدف افزایش آگاهی فعالان صنعت سلامت درباره کاربردهای نوین هوش مصنوعی و تحلیل داده در بهبود فرایندهای مهندسی پزشکی، تولید، مدیریت کیفیت، بازاریابی علمی و توسعه محصولات پزشکی برگزار می‌شود.\nسخنرانان وبینار\nجناب آقای علیرضا حسنعلی\n– مدیرعامل شرکت دانش‌بنیان\nمخازن طبی آبادیس\nموضوع ارائه:\nکاربرد هوش مصنوعی در بهینه‌سازی تولید، تضمین کیفیت و طراحی تجهیزات پزشکی نوآورانه\nجناب آقای علی‌سینا صالحی\n– مدیرعامل شرکت\nفنواران ویراکام\nموضوع ارائه:\nنقش هوش تجاری و تحلیل داده در تصمیم‌گیری هوشمند، توسعه محصول و مدیریت سازمانی\nمحورهای اصلی وبینار\nتحول صنعت تجهیزات پزشکی با هوش مصنوعی\nنقش داده‌کاوی در توسعه محصولات و خدمات سلامت\nهوش تجاری در مدیریت شرکت‌های تجهیزات پزشکی\nچالش‌ها و فرصت‌های هوشمندسازی صنعت مدیکال\nآینده AI و BI در زنجیره تأمین، R&D و واحدهای تولیدی\nنمونه‌های عملی از پیاده‌سازی موفق فناوری‌های هوشمند در صنعت مدیکال\nگواهینامه حضور\nشرکت‌کنندگان پس از حضور در وبینار،\nگواهینامه رسمی آموزشی\nدریافت خواهند کرد که توسط برگزارکننده صادر می‌شود و قابل استعلام است.\nبرگزارکننده\nاین وبینار توسط\nکمک‌رسان آیمد\nو با همکاری شرکت‌های\nمخازن طبی آبادیس\nو\nفناوران ویراکام\nبرگزار می‌شود.\nتاریخ انتشار: ۲۸ آبان ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۵ آذر ۱۴۰۴\nچرا «مخازن طبی آبادیس» در هیچ‌یک از نمایشگاه‌ها و کنگره‌های سال ۱۴۰۴ حضور پیدا نکرد؟\nدر حالی‌که سال ۱۴۰۴ برای صنعت تجهیزات پزشکی کشور سالی مملو از نمایشگاه‌ها، کنگره‌ها و رویدادهای تخصصی بود،"
      },
      "keywords": "خبر اخبار وبینار آموزشی “نقش هوش مصنوعی و هوش تجاری در صنعت تجهیزات پزشکی” برگزار می‌شود"
    },
    {
      "id": "news-item-18474",
      "section": "news",
      "url": {
        "fa": "/news/18474/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: چرا «مخازن طبی آبادیس» در هیچ‌یک از نمایشگاه‌ها و کنگره‌های سال ۱۴۰۴ حضور پیدا نکرد؟ (/news/18474/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› چرا «مخازن طبی آبادیس» در هیچ‌یک از نمایشگاه‌ها و کنگره‌های …\nچرا «مخازن طبی آبادیس» در هیچ‌یک از نمایشگاه‌ها و کنگره‌های سال ۱۴۰۴ حضور پیدا نکرد؟\nخبر\n۵ آذر ۱۴۰۴\nزمان مطالعه: ۲ دقیقه\nدر حالی‌که سال ۱۴۰۴ برای صنعت تجهیزات پزشکی کشور سالی مملو از نمایشگاه‌ها، کنگره‌ها و رویدادهای تخصصی بود، شرکت\nدانش‌بنیان مخازن طبی آبادیس\nبرخلاف سال‌های گذشته، تصمیم گرفت در هیچ‌یک از این رویدادها مشارکت نداشته باشد. این عدم حضور، پرسش‌هایی را در میان فعالان صنعت و مشتریان ایجاد کرده است.\nآبادیس برای شفاف‌سازی، دلایل رسمی این تصمیم را اعلام می‌کند:\n۱) نبود برنامه‌ریزی مؤثر برای افزایش فروش در رویدادهای سال ۱۴۰۴\nبا بررسی عملکرد سال‌های گذشته، روشن شد که بسیاری از نمایشگاه‌ها و کنگره‌های مرتبط حوزه تجهیزات پزشکی، بازده اقتصادی و تجاری لازم را برای شرکت‌های تولیدی ایجاد نمی‌کنند.\nدر واقع،\nفقدان استراتژی مشخص و حمایت عملی برگزارکنندگان\nباعث می‌شود حضور در این رویدادها عملاً دستاورد قابل توجهی نداشته باشد.\nبه همین دلیل، آبادیس ترجیح داد منابع مالی، انسانی و زمانی خود را به جای حضور در نمایشگاه‌ها،\nصرف توسعه محصول، بهبود تولید و تقویت سیستم‌های خدمات‌رسانی\nکند.\n۲) برنامه‌ریزی نامناسب و نبود حمایت‌های لازم از سوی برگزارکنندگان\nبسیاری از رویدادهای سال ۱۴۰۴ با مشکلات زیر همراه بودند:\nهماهنگی ضعیف و برنامه‌ریزی غیرحرفه‌ای\nهزینه‌های غیرمنطقی غرفه‌سازی و اجاره فضا\nکمبود امکانات برای شرکت‌های دانش‌بنیان\nعدم ارائه بسته‌های حمایتی و مذاکره‌محور\nنبود مخاطبان واقعی و تصمیم‌گیر در رویدادها\nبه همین دلیل، آبادیس این رویدادها را\nفاقد ارزش افزوده واقعی\nدانست و تصمیم گرفت به‌جای حضور تشریفاتی، تمرکز خود را بر پروژه‌های پایدار و نتیجه‌محور بگذارد.\n۳) عدم حضور نمادین در اعتراض به پرداخت‌نشدن مطالبات آبادیس توسط برخی دانشگاه‌های علوم پزشکی\nیکی از مهم‌ترین دلایل عدم حضور آبادیس،\nتاخیرهای گسترده در پرداخت مطالبات\nتوسط برخی دانشگاه‌ها و مراکز درمانی است.\nمتأسفانه، در حالی که تجهیزات و محصولات مصر"
      },
      "keywords": "خبر اخبار چرا «مخازن طبی آبادیس» در هیچ‌یک از نمایشگاه‌ها و کنگره‌های سال ۱۴۰۴ حضور پیدا نکرد؟"
    },
    {
      "id": "news-item-18478",
      "section": "news",
      "url": {
        "fa": "/news/18478/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: انتشار کتاب «تاریخ شفاهی صنعت تجهیزات پزشکی ایران» (/news/18478/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› انتشار کتاب «تاریخ شفاهی صنعت تجهیزات پزشکی ایران»\nانتشار کتاب «تاریخ شفاهی صنعت تجهیزات پزشکی ایران»\nخبر\n۹ آذر ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nانتشار کتاب «تاریخ شفاهی صنعت تجهیزات پزشکی ایران» با روایت چهل ساله از دل رنج تا جانِ شفا\nکتاب\n«تاریخ شفاهی صنعت تجهیزات پزشکی ایران»\nتألیف\nدکتر محمدجعفر حسینی شیرازی\n، پژوهشگر برجسته حوزه سلامت و دارنده\nنشان ارسطو از اتحادیه اروپا\n، منتشر شد. این اثر ارزشمند روایتی دقیق، تحلیلی و خواندنی از\nچهار دهه تحولات، چالش‌ها و دستاوردهای صنعت تجهیزات پزشکی کشور\nارائه می‌دهد و یکی از نخستین منابع مستقل و جامع در این حوزه به شمار می‌رود.\nروی جلد کتاب، عبارت\n«روایتی از دل رنج تا جانِ شفا»\nآمده است؛ شعاری که به‌خوبی مضمون اثر را نشان می‌دهد: سفری طولانی و پر فراز و نشیب در مسیر توسعه فناوری‌های پزشکی و مشارکت فعال صنعت در ارتقای سلامت جامعه.\nانتشار این کتاب می‌تواند برای مدیران صنعتی، پژوهشگران حوزه سلامت، شرکت‌های دانش‌بنیان، دانشجویان تجهیزات پزشکی و سیاست‌گذاران حوزه سلامت،\nیک منبع مرجع\nو قابل‌اتکا باشد.\nمخازن طبی آبادیس انتشار این اثر ارزشمند را به جامعه سلامت کشور، فعالان صنعت تجهیزات پزشکی و استاد ارجمند\nدکتر محمدجعفر حسینی شیرازی\nتبریک می‌گوید و امیدوار است این کتاب گامی مهم در ارتقای دانش و ثبت تجربه‌های ملی در حوزه سلامت باشد.\nاشاره ویژه به مخازن طبی آبادیس در صفحه ۳۴۵\nیکی از نکات قابل‌توجه این کتاب،\nذکر نام و عملکرد شرکت دانش‌بنیان «مخازن طبی آبادیس» در صفحه ۳۴۵\nاست.\nدر این بخش، نویسنده به نقش این شرکت در\nنوآوری، استانداردسازی تولید داخلی، توسعه محصولات یک‌بارمصرف بیمارستانی و ارتقای ایمنی سیستم‌های ساکشن\nاشاره می‌کند و آبادیس را یکی از نمونه‌های موفق در مسیر\nتوانمندسازی صنعت تجهیزات پزشکی ایران\nمعرفی می‌کند.\nاین اشاره، نشان‌دهنده\nاعتبار تخصصی و نقش اثرگذار آبادیس\nدر تاریخ تحولات این صنعت است.\nبرای دانلود تصویری کتاب روی این لینک\nکلیک\nنمایید.\nو برای برای دانلود صوتی کتاب روی این لینک\nکلیک\nنمایید.\nتاریخ انتشار: ۹ آذر"
      },
      "keywords": "خبر اخبار انتشار کتاب «تاریخ شفاهی صنعت تجهیزات پزشکی ایران»"
    },
    {
      "id": "news-item-18537",
      "section": "news",
      "url": {
        "fa": "/news/18537/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده» (/news/18537/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده»\nمصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده»\nخبر\n۱۲ شهریور ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nرئیس هیئت‌مدیره شرکت دانش‌بنیان مخازن طبی آبادیس، جناب آقای ابوالفضل حسنعلی، روز چهارشنبه ۱۲ شهریورماه ۱۴۰۴ با حضور در برنامه تلویزیونی «عصر خانواده» از شبکه دو سیمای جمهوری اسلامی ایران، به تشریح بخشی از فعالیت‌ها و مسئولیت‌های اجتماعی این مجموعه پرداخت.\nدر این گفت‌وگوی تلویزیونی، آقای حسنعلی با تأکید بر نقش بنگاه‌های اقتصادی در بهبود شرایط اجتماعی، به اقدامات انسان‌دوستانه‌ای اشاره کرد که طی سال‌های گذشته با مشارکت شرکت مخازن طبی آبادیس انجام شده است؛ اقداماتی که شامل حمایت از افراد ناتوان، یاری‌رسانی به بیماران نیازمند، سامان‌دهی کودکان بی‌سرپرست و کمک به آزادی افراد گرفتار در بند بوده است.\nوی در بخشی از این مصاحبه با اشاره به انگیزه اصلی این فعالیت‌ها اظهار داشت:\n«در عوض همه این کارهایی که انجام دادم، عشق گرفتم.»\nاین جمله، بازتاب‌دهنده نگاه انسانی و ارزش‌محور مدیریت آبادیس به مفهوم مسئولیت اجتماعی و تعهد اخلاقی در کنار فعالیت‌های صنعتی و اقتصادی است.\nرئیس هیئت‌مدیره آبادیس همچنین خاطرنشان کرد که توسعه پایدار، تنها در رشد تولید و فناوری خلاصه نمی‌شود، بلکه توجه به کرامت انسانی، کاهش رنج‌های اجتماعی و مشارکت فعال در بهبود کیفیت زندگی جامعه، از ارکان اصلی مسیر رشد واقعی هر سازمان محسوب می‌شود.\nشرکت مخازن طبی آبادیس به‌عنوان یکی از مجموعه‌های دانش‌بنیان فعال در صنعت تجهیزات پزشکی کشور، همواره تلاش کرده است تا در کنار نوآوری، تولید و اشتغال‌زایی، نقش مؤثری در ایفای مسئولیت‌های اجتماعی و حمایت از اقشار آسیب‌پذیر جامعه ایفا کند؛ رویکردی که در این گفت‌وگوی رسانه‌ای نیز مورد تأکید قرار گرفت.\nبرای مشاهده ویدئوی کامل این مصاحبه، روی این\nلینک\nکلیک نمایید.\nتاریخ انتشار: ۱۲ شهریور ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۷ مهر ۱۴۰۴\nآبادیس واسط همکاری نمایشگاه ایران‌مد"
      },
      "keywords": "خبر اخبار مصاحبه رئیس هیئت‌مدیره آبادیس در برنامه «عصر خانواده»"
    },
    {
      "id": "news-item-18554",
      "section": "news",
      "url": {
        "fa": "/news/18554/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: پروانه بهره برداری جدید آبادیس صادر گردید (/news/18554/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› پروانه بهره برداری جدید آبادیس صادر گردید\nپروانه بهره برداری جدید آبادیس صادر گردید\nخبر\n۳۰ دی ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nشرکت مخازن طبی آبادیس موفق به دریافت پروانه بهره‌برداری جدید از سوی وزارت صنعت، معدن و تجارت شد؛ این پروانه که در راستای توسعه زیرساخت‌های تولیدی و افزایش توان داخلی کشور در حوزه تجهیزات پزشکی صادر شده است، نشان‌دهنده رشد پایدار و برنامه‌ریزی‌شده این مجموعه در مسیر تأمین نیازهای مراکز درمانی کشور است.\nبر اساس پروانه بهره‌برداری جدید، شرکت مخازن طبی آبادیس در حال حاضر بیشترین ظرفیت تولید کیسه ساکشن یکبار مصرف در کشور ایران را در اختیار دارد. این دستاورد مهم، آبادیس را به یکی از بازیگران اصلی و اثرگذار صنعت تجهیزات پزشکی یکبار مصرف در سطح ملی تبدیل کرده است.\nافزایش دامنه محصولات تولیدی در پروانه جدید\nاز دیگر نکات مهم این پروانه بهره‌برداری می‌توان به افزوده شدن ظرفیت تولید ساکشن تیوب پزشکی و فیلتر دستگاه ساکشن اشاره کرد. با اضافه شدن این محصولات به سبد تولیدی آبادیس، امکان تأمین کامل‌تر زنجیره مصرف تجهیزات ساکشن در مراکز درمانی، بیمارستان‌ها، آمبولانس‌ها و مراکز اورژانسی فراهم شده است.\nاین توسعه، علاوه بر کاهش وابستگی به واردات، نقش مؤثری در افزایش کیفیت، دسترسی پایدار و استانداردسازی تجهیزات پزشکی مصرفی در کشور ایفا می‌کند.\nشرکت مخازن طبی آبادیس همواره با تکیه بر استانداردهای ملی و بین‌المللی، استفاده از مواد اولیه مدیکال‌گرید، کنترل کیفیت مستمر تلاش کرده است محصولاتی ایمن، قابل اعتماد و مطابق با نیاز واقعی مراکز درمانی ارائه دهد.\nدریافت پروانه بهره‌برداری جدید از وزارت صنعت، معدن و تجارت، گامی مهم در مسیر توسعه پایدار این شرکت بوده و بیانگر اعتماد نهادهای نظارتی به توان فنی، زیرساخت تولید و کیفیت محصولات آبادیس است.\nشرکت مخازن طبی آبادیس با تداوم این مسیر، خود را متعهد می‌داند که همچنان در جهت ارتقای سطح سلامت جامعه، حمایت از تولید ملی و پاسخ‌گویی به نیازهای روزافزون صنعت تجهیزات پزشکی کشور گام بردارد.\nتاریخ انتشار: ۳۰ دی ۱۴۰۴\nاشتر"
      },
      "keywords": "خبر اخبار پروانه بهره برداری جدید آبادیس صادر گردید"
    },
    {
      "id": "news-item-18586",
      "section": "news",
      "url": {
        "fa": "/news/18586/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: انتشار مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس بین‌المللی (/news/18586/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› انتشار مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس بین‌المللی\nانتشار مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس بین‌المللی\nخبر\n۴ اسفند ۱۴۰۴\nزمان مطالعه: ۱ دقیقه\nمقاله علمی جناب آقای\nعلیرضا حسنعلی\n، مدیرعامل شرکت\nمخازن طبی آبادیس\n، با عنوان:\n«طراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی: مطالعه موردی آبادیس»\nدر\nاولین کنفرانس بین المللی پژوهش های نوین در اقتصاد، حسابداری و بازرگانی\nپذیرفته و منتشر گردید.\nاین کنفرانس با همکاری دانشگاه‌ها، مراکز علمی و انجمن‌های معتبر تخصصی برگزار شده و مقالات ارسالی پس از طی فرآیند داوری علمی مورد ارزیابی قرار گرفته‌اند. مقاله ارائه‌شده توسط مدیرعامل مخازن طبی آبادیس نیز پس از داوری تخصصی موفق به دریافت\nگواهی رسمی پذیرش (Certificate)\nگردید.\nدر این پژوهش، با رویکردی داده‌محور و کاربردی، نقش سیستم‌های هوش تجاری (Business Intelligence) در بهبود مدیریت نقدینگی، تحلیل شاخص‌های مالی (DSO/DPO) و ارتقای دقت برنامه‌ریزی تولید در صنعت تجهیزات پزشکی بررسی شده است. شرکت مخازن طبی آبادیس به‌عنوان مطالعه موردی این تحقیق انتخاب شده و مدل طراحی‌شده به‌صورت عملیاتی در سازمان پیاده‌سازی گردیده است.\nانتشار این مقاله در یک رویداد علمی بین‌المللی، نشان‌دهنده تعهد شرکت مخازن طبی آبادیس به توسعه دانش‌محور، تصمیم‌گیری مبتنی بر تحلیل داده و ارتقای استانداردهای مدیریتی در صنعت تجهیزات پزشکی کشور است.\nمخازن طبی آبادیس همواره تلاش کرده است تا در کنار تولید محصولات تخصصی و باکیفیت، نقش فعالی در پیوند میان صنعت و پژوهش ایفا نماید و مسیر رشد پایدار را بر پایه دانش و نوآوری دنبال کند.\nگواهی رسمی پذیرش مقاله در اولین کنفرانس بین‌المللی پژوهش‌های نوین در اقتصاد، حسابداری و بازرگانی\nبرای مشاهده مقاله روی این\nلینک\nکلیک نمایید.\nتاریخ انتشار: ۴ اسفند ۱۴۰۴\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۰ فروردین ۱۴۰۵\nآبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون ح"
      },
      "keywords": "خبر اخبار انتشار مقاله مدیرعامل مخازن طبی آبادیس در کنفرانس بین‌المللی"
    },
    {
      "id": "news-item-18693",
      "section": "news",
      "url": {
        "fa": "/news/18693/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: آبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز توقف (/news/18693/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› آبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز…\nآبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز توقف\nخبر\n۲۰ فروردین ۱۴۰۵\nزمان مطالعه: ۲ دقیقه\n«تولید، پخش و خدمت‌رسانی ۱۰۰ درصدی آبادیس به مراکز درمانی کشور با همراهی مثال‌زدنی کارکنان و شبکه توزیع در سراسر ایران»\nدر روزهایی که کشور با شرایط ویژه و نگرانی‌های ناشی از جنگ رمضان روبه‌رو بود، خانواده بزرگ آبادیس بار دیگر نشان داد که مسئولیت‌پذیری در قبال نظام سلامت کشور تنها یک شعار نیست، بلکه بخشی از هویت این مجموعه است.\nبا وجود تمامی محدودیت‌ها، نگرانی‌ها و چالش‌های موجود، فعالیت شرکت آبادیس در تمامی بخش‌ها بدون وقفه ادامه یافت و هیچ‌یک از واحدهای تولید، فروش، پشتیبانی، انبار، لجستیک و توزیع تعطیل نشدند. از نخستین روزهای بحران تا امروز، تمامی همکاران آبادیس با حضور مسئولانه و مثال‌زدنی خود، اجازه ندادند کوچک‌ترین اختلالی در تأمین محصولات مورد نیاز مراکز درمانی کشور ایجاد شود.\nدر این مدت، خطوط تولید شرکت با ظرفیت کامل فعال بودند و فرآیند تأمین، تولید و ارسال محصولات به‌صورت مستمر ادامه پیدا کرد. همچنین شبکه توزیع و لجستیک آبادیس با برنامه‌ریزی دقیق، موفق شد سفارشات مشتریان را در تهران و تمامی استان‌ها و شهرستان‌های کشور در کوتاه‌ترین زمان ممکن به مقصد برساند.\nیکی از ارزشمندترین دستاوردهای این روزها، همراهی و همدلی کم‌نظیر کارکنان آبادیس بود. همکارانی که با وجود نگرانی‌های شخصی و خانوادگی، در کنار مجموعه باقی ماندند و با احساس مسئولیت بالا، نقش خود را در حفظ پایداری زنجیره تأمین تجهیزات پزشکی کشور ایفا کردند.\nدر طول این دوره:\n* تولید تمامی محصولات شرکت بدون وقفه ادامه یافت.\n* ارسال سفارشات به بیمارستان‌ها، مراکز درمانی و نمایندگان سراسر کشور انجام شد.\n* تیم‌های فروش و پشتیبانی به‌صورت کامل پاسخگوی مشتریان بودند.\n* ناوگان توزیع و لجستیک شرکت به‌صورت مستمر فعال ماند.\n* موجودی محصولات و مواد اولیه به‌گونه‌ای مدیریت شد که هیچ‌گونه کمبود یا اختلالی در تأمین بازار ایجاد نگردد.\n* تمامی"
      },
      "keywords": "خبر اخبار آبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز توقف"
    },
    {
      "id": "news-item-18779",
      "section": "news",
      "url": {
        "fa": "/news/18779/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: اعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی (/news/18779/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› اعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آب…\nاعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی\nخبر\n۳۱ تیر ۱۴۰۵\nزمان مطالعه: ۸ دقیقه\nشرکت مخازن طبی آبادیس همواره بر این باور بوده است که تشکل‌های صنفی، زمانی می‌توانند نقش واقعی خود را ایفا کنند که بر پایه شفافیت، پاسخگویی، استقلال، دفاع از منافع تولیدکنندگان و تحول مستمر اداره شوند. از همین رو، پس از سال‌ها عضویت، مشارکت و پیگیری مسائل صنفی، مدیرعامل این شرکت تصمیم گرفت حق عضویت خود را تمدید نکند و طی نامه‌ای سرگشاده، دلایل این تصمیم را به‌صورت مستند و شفاف با اعضای انجمن و فعالان صنعت در میان بگذارد. آنچه در ادامه می‌آید، متن کامل این نامه است؛ نامه‌ای که با هدف مطالبه اصلاحات بنیادین، ارتقای جایگاه تشکل‌های صنفی و تقویت تولید واقعی در صنعت تجهیزات پزشکی منتشر می‌شود.\nمتن نامه به شرح زیر است:\nاعضای محترم هیئت‌مدیره و اعضای انجمن تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی\nموضوع: پاسخ به نامه شماره\n110/\nالف/\n1405\nمورخ\n1405/01/23\nو اعلام انصراف از ادامه عضویت در انجمن\nبا سلام\nپیرو نامه شماره\n110\n/\nالف/\n1405\nمورخ\n1405/01/23\nآن انجمن، که در\nتیرماه\n۱۴۰۵\nبه اینجانب ابلاغ شد و طی آن درخواست پرداخت حق عضویت سال ۱۴۰۵ مطرح گردیده است، بدین‌وسیله اعلام می‌کنم که\nحق عضویت خود را تمدید نخواهم کرد و انصراف خود را از ادامه عضویت در انجمن اعلام می‌کنم\n.\nاین تصمیم نه حاصل یک دلخوری شخصی است و نه نتیجه یک اتفاق مقطعی؛ بلکه حاصل سال‌ها مشاهده، مشارکت، انتظار و امیدی است که امروز دیگر برای من باقی نمانده است.\nواقعیت این است که عضویت در انجمن تاکنون هیچ\nدستاورد صنفی\nملموس، قابل‌اندازه‌گیری و مؤثری برای مجموعه ما نداشته است.\nدر موضوعات کلان نیز، هرچند پیگیری‌هایی از سوی انجمن انجام شده، اما در عمل تأثیر محسوسی بر تصمیمات دولت مشاهده نشده است. در نهایت، دولت مطابق سیاست‌ها و اقتضائات خود تصمیم گرفته و انجمن نیز "
      },
      "keywords": "خبر اخبار اعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی"
    },
    {
      "id": "news-item-18804",
      "section": "news",
      "url": {
        "fa": "/news/18804/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: آغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد (/news/18804/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› آغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنع…\nآغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد\nخبر\n۱۵ مرداد ۱۴۰۵\nزمان مطالعه: ۱ دقیقه\nدر پی حادثه ناشی از انفجار مخزن تینر در شهرک صنعتی شمس‌آباد، با وجود تعطیلی کارخانه، تیم مدیریت آبادیس در همان ساعات اولیه در محل حاضر شد و فرآیند ارزیابی دقیق خسارات را آغاز کرد.\nپس از برآورد کامل خسارات، برنامه اجرایی بازسازی و احیای خطوط تولید در کوتاه‌ترین زمان تدوین و به تیم‌های تخصصی و پیمانکاران ابلاغ شد. همزمان، عملیات جابه‌جایی و اصلاح خطوط تولید، انتقال بخش‌های اداری، تأمین تجهیزات موردنیاز و آماده‌سازی فضاهای جایگزین به صورت شبانه‌روزی آغاز شد.\nبا بسیج تمامی ظرفیت‌های فنی، مهندسی و اجرایی شرکت، روند بازسازی با سرعت بالا دنبال شد تا ضمن حفظ ایمنی، کمترین وقفه در فرآیند تولید ایجاد شود.\nاین اقدام سریع و هماهنگ، نشان‌دهنده آمادگی، انسجام و تعهد خانواده بزرگ آبادیس در مدیریت بحران و استمرار خدمت‌رسانی به مراکز درمانی کشور است.\nتاریخ انتشار: ۱۵ مرداد ۱۴۰۵\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۷ مرداد ۱۴۰۵\n۱۷ مرداد؛ روز خبرنگار گرامی باد\nخبرنگاران، روایتگران آگاهی و حقیقت‌اند؛ کسانی که با مسئولیت‌پذیری، دقت و تعهد، پلی میان واقعیت‌های جامعه و افکار عمومی می‌سازند. شرکت مخازن طبی آبادیس ضمن تبریک ۱۷ مرداد، روز خبرنگار، از تلا…\nادامه مطلب ←\n۳۱ تیر ۱۴۰۵\nاعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی\nشرکت مخازن طبی آبادیس همواره بر این باور بوده است که تشکل‌های صنفی، زمانی می‌توانند نقش واقعی خود را ایفا کنند که بر پایه شفافیت، پاسخگویی، استقلال، دفاع از منافع تولیدکنندگان و تحول مستمر ا…\nادامه مطلب ←\n۲۰ فروردین ۱۴۰۵\nآبادیس در روزهای جنگ رمضان؛ تداوم خدمت‌رسانی بدون حتی یک روز توقف\n«تولید، پخش و خدمت‌رسانی ۱۰۰ درصدی آبادیس به مراکز درمانی کشور با همراهی مثال‌زدنی کارکنان و شب"
      },
      "keywords": "خبر اخبار آغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد"
    },
    {
      "id": "news-item-18810",
      "section": "news",
      "url": {
        "fa": "/news/18810/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: ۱۷ مرداد؛ روز خبرنگار گرامی باد (/news/18810/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› ۱۷ مرداد؛ روز خبرنگار گرامی باد\n۱۷ مرداد؛ روز خبرنگار گرامی باد\nخبر\n۱۷ مرداد ۱۴۰۵\nزمان مطالعه: ۱ دقیقه\nخبرنگاران، روایتگران آگاهی و حقیقت‌اند؛ کسانی که با مسئولیت‌پذیری، دقت و تعهد، پلی میان واقعیت‌های جامعه و افکار عمومی می‌سازند.\nشرکت مخازن طبی آبادیس ضمن تبریک ۱۷ مرداد، روز خبرنگار، از تلاش‌های ارزشمند تمامی فعالان عرصه خبر و رسانه قدردانی کرده و برای این عزیزان، سلامتی، موفقیت و اثرگذاری روزافزون آرزومند است.\nروز خبرنگار بر تمامی صاحبان قلم و اندیشه گرامی باد.\nتاریخ انتشار: ۱۷ مرداد ۱۴۰۵\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۴ شهریور ۱۴۰۵\nآبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد\nشرکت دانش‌بنیان مخازن طبی آبادیس، در پاسخ به فراخوان انجمن صنفی کارفرمایی تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی، مجموعه‌ای جامع از پیشنهادهای اص…\nادامه مطلب ←\n۱۵ مرداد ۱۴۰۵\nآغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد\nدر پی حادثه ناشی از انفجار مخزن تینر در شهرک صنعتی شمس‌آباد، با وجود تعطیلی کارخانه، تیم مدیریت آبادیس در همان ساعات اولیه در محل حاضر شد و فرآیند ارزیابی دقیق خسارات را آغاز کرد. پس از برآو…\nادامه مطلب ←\n۳۱ تیر ۱۴۰۵\nاعلام عدم تمدید عضویت و انتشار نامه سرگشاده مدیرعامل شرکت آبادیس خطاب به انجمن تولیدکنندگان تجهیزات پزشکی\nشرکت مخازن طبی آبادیس همواره بر این باور بوده است که تشکل‌های صنفی، زمانی می‌توانند نقش واقعی خود را ایفا کنند که بر پایه شفافیت، پاسخگویی، استقلال، دفاع از منافع تولیدکنندگان و تحول مستمر ا…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار ۱۷ مرداد؛ روز خبرنگار گرامی باد"
    },
    {
      "id": "news-item-19204",
      "section": "news",
      "url": {
        "fa": "/news/19204/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: آبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد (/news/19204/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› آبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید ر…\nآبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد\nخبر\n۱۴ شهریور ۱۴۰۵\nزمان مطالعه: ۲ دقیقه\nشرکت دانش‌بنیان مخازن طبی آبادیس، در پاسخ به فراخوان انجمن صنفی کارفرمایی تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی، مجموعه‌ای جامع از پیشنهادهای اصلاحی خود را با هدف تقویت مشارکت اعضا، صیانت از حق رأی تولیدکنندگان واقعی، افزایش شفافیت و بهبود ساختار حکمرانی انجمن ارائه کرد.\nآبادیس پیش از این، طی نامه‌ای رسمی و با اشاره به نبود شفافیت و پاسخ‌گویی کافی، ضعف در نتیجه‌محوری و کاهش اعتماد اعضا، تصمیم خود مبنی بر\nعدم تمدید عضویت\nو انصراف از ادامه حضور در انجمن را اعلام کرده بود.\nبااین‌حال، پس از تماس‌ها و اصرار تعدادی از اعضای هیئت‌مدیره و مسئولان انجمن برای ادامه حضور و مشارکت آبادیس در مسیر اصلاح، این شرکت با امید به فراهم‌شدن زمینه تغییرات واقعی و ساختاری، همچنان عضو انجمن باقی ماند و تصمیم گرفت بار دیگر مسیر گفت‌وگو و اصلاح از درون را دنبال کند.\nتداوم عضویت آبادیس به معنای عدول از نقدهای گذشته نیست؛ بلکه نشان‌دهنده مسئولیت‌پذیری این شرکت در قبال صنف و فراهم‌کردن فرصتی دوباره برای اصلاح ساختارها، بازسازی اعتماد اعضا و افزایش اثربخشی انجمن است.\nدر پیشنهادهای ارائه‌شده، موضوعاتی از جمله عضویت فراگیر فعالان صنعت، اختصاص حق رأی و حق نامزدی به تولیدکنندگان دارای پروانه بهره‌برداری و پروانه تولید معتبر، اجرای اصل «هر گروه اقتصادی، یک رأی»، جلوگیری از تجمیع و مهندسی آرا از طریق شرکت‌های وابسته، تعیین نمایندگان مجاز شرکت‌ها، شفاف‌سازی فهرست واجدان رأی، تشکیل کمیته مستقل انتخابات، اصلاح نصاب مجامع، شفافیت مالی، مدیریت تعارض منافع و تضمین حقوق اعضا مورد توجه قرار گرفته است.\nشرکت دانش‌بنیان مخازن طبی آبادیس امیدوار است فراخوان اصلاح اساسنامه، آغازگر تغییری واقعی و قابل‌اندازه‌گیری در انجمن باشد و پیشنهادهای اعضا پس از بررسی کارشناسی، به تصمیمات اجرای"
      },
      "keywords": "خبر اخبار آبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد"
    },
    {
      "id": "news-item-19271",
      "section": "news",
      "url": {
        "fa": "/news/19271/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: استخدام کارشناس فروش در شرکت دانش‌بنیان مخازن طبی آبادیس (/news/19271/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› استخدام کارشناس فروش در شرکت دانش‌بنیان مخازن طبی آبادیس\nاستخدام کارشناس فروش در شرکت دانش‌بنیان مخازن طبی آبادیس\nخبر\n۱ مهر ۱۴۰۵\nزمان مطالعه: ۱ دقیقه\nشرکت دانش‌بنیان مخازن طبی آبادیس برای تکمیل تیم فروش خود از علاقه‌مندان به فعالیت در حوزه تجهیزات پزشکی دعوت به همکاری می‌کند.\nاگر در برقراری ارتباط با مشتریان و پیگیری امور فروش توانمند هستید، می‌توانید شرح وظایف، شرایط همکاری و روش ارسال درخواست را در آگهی این موقعیت شغلی مشاهده کنید.\nمشاهده موقعیت شغلی کارشناس فروش و ارسال درخواست\nتاریخ انتشار: ۱ مهر ۱۴۰۵\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۴ شهریور ۱۴۰۵\nآبادیس پیشنهادهای جامع خود برای اصلاح اساسنامه انجمن تولید را ارائه کرد\nشرکت دانش‌بنیان مخازن طبی آبادیس، در پاسخ به فراخوان انجمن صنفی کارفرمایی تولیدکنندگان و صادرکنندگان تجهیزات و ملزومات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی، مجموعه‌ای جامع از پیشنهادهای اص…\nادامه مطلب ←\n۱۷ مرداد ۱۴۰۵\n۱۷ مرداد؛ روز خبرنگار گرامی باد\nخبرنگاران، روایتگران آگاهی و حقیقت‌اند؛ کسانی که با مسئولیت‌پذیری، دقت و تعهد، پلی میان واقعیت‌های جامعه و افکار عمومی می‌سازند. شرکت مخازن طبی آبادیس ضمن تبریک ۱۷ مرداد، روز خبرنگار، از تلا…\nادامه مطلب ←\n۱۵ مرداد ۱۴۰۵\nآغاز فوری عملیات بازسازی کارخانه آبادیس پس از حادثه شهرک صنعتی شمس‌آباد\nدر پی حادثه ناشی از انفجار مخزن تینر در شهرک صنعتی شمس‌آباد، با وجود تعطیلی کارخانه، تیم مدیریت آبادیس در همان ساعات اولیه در محل حاضر شد و فرآیند ارزیابی دقیق خسارات را آغاز کرد. پس از برآو…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار استخدام کارشناس فروش در شرکت دانش‌بنیان مخازن طبی آبادیس"
    },
    {
      "id": "news-item-19280",
      "section": "news",
      "url": {
        "fa": "/news/19280/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: آبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجاری شد (/news/19280/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› آبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجا…\nآبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجاری شد\nخبر\n۶ مهر ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nشرکت مخازن طبی آبادیس در راستای اجرای برنامه تحول دیجیتال خود، سامانه هوش تجاری (BI) را راه‌اندازی کرد و به نخستین شرکت فعال در صنعت تجهیزات پزشکی ایران تبدیل شد که فرایندهای مدیریتی و تصمیم‌گیری خود را بر پایه زیرساخت یکپارچه هوش تجاری توسعه می‌دهد.\nدر این سامانه، اطلاعات بخش‌های فروش، مالی، تولید و بازار جمع‌آوری و در قالب داشبوردهای مدیریتی تحلیل می‌شوند. مدیران آبادیس با استفاده از این زیرساخت می‌توانند عملکرد بخش‌های مختلف را به‌صورت مستمر پایش کرده، روندهای بازار را شناسایی و تصمیم‌های دقیق‌تر و سریع‌تری اتخاذ کنند.\nاین پروژه در راستای دیجیتالی‌شدن آبادیس و با الهام از مبانی بازاریابی نسل چهارم فیلیپ کاتلر اجرا شده است؛ رویکردی که بر تلفیق ارتباطات سنتی و دیجیتال، شناخت بهتر مسیر مشتری و استفاده از داده برای خلق تجربه‌ای ارزشمندتر تأکید دارد.\nآبادیس با اجرای این پروژه در شهریور ۱۳۹۸، علاوه بر حرکت به‌سوی یک سازمان داده‌محور و هوشمند، زیرساخت لازم برای ورود به نسل‌های آینده بازاریابی و بهره‌گیری گسترده‌تر از فناوری در شناخت بازار و نیاز مشتریان را فراهم کرده است.\nتاریخ انتشار: ۶ مهر ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۲ دی ۱۳۹۸\nقرعه کشی بزرگ روز پرستار ۹۸ آبادیس\nقرعه کشی بزرگ آبادیس روز پرستار سال ۹۸ برگزار شد … شما را به دیدن فیلم کامل قرعه کشی دعوت می نماییم .\nادامه مطلب ←\n۲۴ تیر ۱۳۹۸\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک آبادیس\nمصاحبه ماهنامه مهندسی پزشکی با مشاور استراتژیک مخازن طبی آبادیس\nادامه مطلب ←\n۲ تیر ۱۳۹۸\nبازتاب خبری مدیرنس از حضور آبادیس در ایران هلث 1398\nدر این گزارش، مدیرنس بیست و دومین نمایشگاه بین المللی ایران هلث که در خرداد 1398 برگزار شده را پوشش میدهد. در این گزارش مدیرنس با مدیران شرکت مخازن طبی آبادی"
      },
      "keywords": "خبر اخبار آبادیس، نخستین شرکت صنعت تجهیزات پزشکی ایران مجهز به هوش تجاری شد"
    },
    {
      "id": "news-item-19284",
      "section": "news",
      "url": {
        "fa": "/news/19284/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: آبادیس اجرای بازاریابی نسل چهارم و پنجم را تکمیل کرد (/news/19284/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› آبادیس اجرای بازاریابی نسل چهارم و پنجم را تکمیل کرد\nآبادیس اجرای بازاریابی نسل چهارم و پنجم را تکمیل کرد\nخبر\n۱۲ بهمن ۱۴۰۴\nزمان مطالعه: ۱۰ دقیقه\nاز تولید محصول تا شکل‌گیری یک سازمان هوشمند، داده‌محور و یادگیرنده\nبهمن ۱۴۰۴\nشرکت دانش‌بنیان مخازن طبی آبادیس، در ادامه برنامه تحول دیجیتال خود، از تکمیل زیرساخت‌ها و فرایندهای بازاریابی نسل چهارم و پنجم بر اساس چارچوب‌های مطرح‌شده توسط فیلیپ کاتلر خبر داد.\nدر این مرحله، اطلاعات حاصل از فروش، ارتباط با مشتریان، عملکرد نمایندگان، خدمات پس از فروش، شکایات، PMCF، وضعیت بازار و شاخص‌های مالی و تولیدی، در یک چرخه یکپارچه جمع‌آوری و تحلیل می‌شوند. این داده‌ها علاوه بر پشتیبانی از تصمیم‌های مدیریتی، برای پیش‌بینی رفتار مشتریان، خودکارسازی فرایندها و یادگیری مستمر سازمان مورد استفاده قرار می‌گیرند.\nاین تحول، نتیجه مسیری تدریجی است که آبادیس از زمان تأسیس در سال ۱۳۹۶ آغاز کرده و طی آن، از یک شرکت محصول‌محور به سازمانی مشتری‌محور، ارزش‌آفرین، دیجیتال و هوشمند در بهمن سال ۱۴۰۴ تبدیل شده است.\nنسل اول؛ تمرکز بر محصول، کیفیت و ایجاد ظرفیت تولید\nنخستین مرحله توسعه آبادیس با تمرکز بر بازاریابی نسل اول و تولید یک محصول ایمن، باکیفیت و موردنیاز مراکز درمانی آغاز شد.\nدر این دوره، اولویت اصلی آبادیس طراحی، تولید و تجاری‌سازی کیسه ساکشن یک‌بارمصرف و ایجاد زیرساخت صنعتی لازم برای تأمین پایدار نیاز بیمارستان‌ها بود. توسعه دانش فنی، انتخاب مواد اولیه مناسب، طراحی قالب‌ها، استقرار کنترل کیفیت، افزایش ظرفیت تولید و دستیابی به استانداردهای موردنیاز صنعت تجهیزات پزشکی، مهم‌ترین اقدامات آبادیس در این مرحله بودند.\nهدف اصلی در نسل اول، ارائه محصولی مطمئن و استاندارد بود که بتواند جایگزین روش‌های سنتی جمع‌آوری سیالات بیمارستانی شود و ضمن ارتقای ایمنی، وابستگی مراکز درمانی به محصولات وارداتی را کاهش دهد.\nنسل دوم؛ حرکت از محصول‌محوری به مشتری‌محوری\nبا توسعه بازار و افزایش تعداد مصرف‌کنندگان، آبادیس وارد مرحله دوم بازاریابی شد؛ مرحله‌ای که د"
      },
      "keywords": "خبر اخبار آبادیس اجرای بازاریابی نسل چهارم و پنجم را تکمیل کرد"
    },
    {
      "id": "news-item-3524",
      "section": "news",
      "url": {
        "fa": "/news/3524/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: اخذ گواهی CE اتحادیه اروپا (/news/3524/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› اخذ گواهی CE اتحادیه اروپا\nاخذ گواهی CE اتحادیه اروپا\nخبر\n۳۱ شهریور ۱۴۰۰\nزمان مطالعه: ۱ دقیقه\nبا نهایت افتخار اخذ\nگواهی CE\nاتحادیه اروپا برای\nمخازن طبی آبادیس\nبه عنوان اولین تولیدکننده\nکیسه ساکشن یک بار مصرف\nایرانی را به همه دست اندرکاران مجموعه آبادیس، همکاران و مشتریان عزیز تبریک می‌گوییم.\nبرای استعلام CE آبادیس می‌توانید از این\nلینک\nاستفاده نمایید.\nبا ما در تعامل باشید…\nتاریخ انتشار: ۳۱ شهریور ۱۴۰۰\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۶ مهر ۱۴۰۰\nمحصولات جدید آبادیس رونمایی شد\nمخازن طبی آبادیس بزرگترین تولید کننده کیسه ساکشن یکبار مصرف در ایران چندی پیش از ۲ محصول جدید خود به نام ساکشن دیواری و رگولاتور رونمایی کرد. رگولاتور که یکی از محصولات جدید تولیدی این شرکت …\nادامه مطلب ←\n۲۵ فروردین ۱۳۹۹\nفعالیت های آبادیس در بحران کرونا\nمخازن طبی آبادیس به عنوان یکی از تولید کنندگان حوزه تجهیزات پزشکی در بحران کرونا سعی بر این داشت طبق وظیفه و تکلیف خود در کنار مراکز درمانی کشور حضور...\nادامه مطلب ←\n۵ بهمن ۱۳۹۸\nحضور آبادیس در نمایشگاه تجهیزات پزشکی اصفهان 1398\nچهاردهمین نمایشگاه بین المللی صنایع و تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و خدمات وابسته در تاریخ 2 الی 5 بهمن ماه سال 1398 از ساعت15 الی 21 با حضور بیش از 110 شرکت داخلی و تعدادی از نماین…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار اخذ گواهی CE اتحادیه اروپا"
    },
    {
      "id": "news-item-3704",
      "section": "news",
      "url": {
        "fa": "/news/3704/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: محصولات جدید آبادیس رونمایی شد (/news/3704/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› محصولات جدید آبادیس رونمایی شد\nمحصولات جدید آبادیس رونمایی شد\nخبر\n۶ مهر ۱۴۰۰\nزمان مطالعه: ۱ دقیقه\nمخازن طبی آبادیس\nبزرگترین تولید کننده\nکیسه ساکشن یکبار مصرف\nدر ایران چندی پیش از ۲ محصول جدید خود به نام ساکشن دیواری و رگولاتور رونمایی کرد.\nرگولاتور\nکه یکی از محصولات جدید تولیدی این شرکت برای اولین بار در ایران می‌باشد، قطعه‌ای است مابین خروجی وکیوم و مخزن ساکشن که به وسیله آن میزان وکیوم را می‌توان تنظیم نمود این رگولاتور دارای طراحی زیبا و کیفیت بالای ساخت می‌باشد.\nبرای کسب اطلاعات بیشتر به این\nصفحه\nمراجعه نمایید.\nساکشن دیواری\nدیگر محصول رو نمایی شده‌است که وظیفه آن تنظیم وکیوم مرکزی می‌باشد، از این رو به آن ساکشن رگولاتور نیز گفته می‌شود. نحوه کار این وسیله به این صورت است که توسط آداپتور وکیوم بر روی آتلت وکیوم نصب می‌شود و میتوان میزان وکیوم مورد نیاز را به وسیله این دستگاه تنظیم نمود.\nبرای کسب اطلاعات بیشتر به این\nصفحه\nمراجعه نمایید.\nبا ما در تعامل باشید…\nتاریخ انتشار: ۶ مهر ۱۴۰۰\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۹ آبان ۱۴۰۰\nرونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون\nشرکت مخازن طبی آبادیس برای تکمیل سبد محصولات خود فیلتر قطع کننده جریان و فیلتر آنتی باکتریال را وارد چرخه تولید خود کرده است. فیلتر قطع کننده آبادیس مناسب برای قرار گرفتن بر سر راه دستگاه ها…\nادامه مطلب ←\n۳۱ شهریور ۱۴۰۰\nاخذ گواهی CE اتحادیه اروپا\nبا نهایت افتخار اخذ گواهی CE اتحادیه اروپا برای مخازن طبی آبادیس به عنوان اولین تولیدکننده کیسه ساکشن یک بار مصرف ایرانی را به همه دست اندرکاران مجموعه آبادیس، همکاران و مشتریان عزیز تبریک م…\nادامه مطلب ←\n۲۵ فروردین ۱۳۹۹\nفعالیت های آبادیس در بحران کرونا\nمخازن طبی آبادیس به عنوان یکی از تولید کنندگان حوزه تجهیزات پزشکی در بحران کرونا سعی بر این داشت طبق وظیفه و تکلیف خود در کنار مراکز درمانی کشور حضور...\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار محصولات جدید آبادیس رونمایی شد"
    },
    {
      "id": "news-item-4968",
      "section": "news",
      "url": {
        "fa": "/news/4968/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: رونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون (/news/4968/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› رونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون\nرونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون\nخبر\n۲۹ آبان ۱۴۰۰\nزمان مطالعه: ۱ دقیقه\nشرکت مخازن طبی آبادیس\nبرای تکمیل سبد محصولات خود\nفیلتر قطع کننده جریان\nو\nفیلتر آنتی باکتریال\nرا وارد چرخه تولید خود کرده است.\nفیلتر قطع کننده آبادیس\nمناسب برای قرار گرفتن بر سر راه دستگاه های ساکشن برای طول عمر بیشتر برای جلوگیری از ورود میکروارگانیزم‌ها به محیط اطراف\nفیلتر آنتی باکتریال آبادیس\nمناسب برای قرار گرفتن بر سر راه دستگاه های ساکشن برای طول عمر بیشتر و جلوگیری از ورود گرد و خاک به دستگاه‌هابرای دیدن اطلاعات بیشتر به این\nصفحه\nمراجعه فرمایید.\nبا ما در تعامل باشید\nتاریخ انتشار: ۲۹ آبان ۱۴۰۰\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۲ آذر ۱۴۰۰\nبرندگان روز پرستار سال ۱۴۰۰ آبادیس\nاسامی برندگان قرعه‌کشی روز پرستار مخازن طبی آبادیس به شرح زیر می‌باشد: سرکار خانم فاطمه امیدیان از بیمارستان امام سجاد شهریار سرکار خانم معصومه گودرزی از بیمارستان امیرالمومنین جوادیه سرکار …\nادامه مطلب ←\n۶ مهر ۱۴۰۰\nمحصولات جدید آبادیس رونمایی شد\nمخازن طبی آبادیس بزرگترین تولید کننده کیسه ساکشن یکبار مصرف در ایران چندی پیش از ۲ محصول جدید خود به نام ساکشن دیواری و رگولاتور رونمایی کرد. رگولاتور که یکی از محصولات جدید تولیدی این شرکت …\nادامه مطلب ←\n۳۱ شهریور ۱۴۰۰\nاخذ گواهی CE اتحادیه اروپا\nبا نهایت افتخار اخذ گواهی CE اتحادیه اروپا برای مخازن طبی آبادیس به عنوان اولین تولیدکننده کیسه ساکشن یک بار مصرف ایرانی را به همه دست اندرکاران مجموعه آبادیس، همکاران و مشتریان عزیز تبریک م…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار رونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون"
    },
    {
      "id": "news-item-535",
      "section": "news",
      "url": {
        "fa": "/news/535/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش نمایشگاه بین المللی ایران هلث 1397 (/news/535/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش نمایشگاه بین المللی ایران هلث 1397\nگزارش نمایشگاه بین المللی ایران هلث 1397\nخبر\n۱ تیر ۱۳۹۷\nزمان مطالعه: ۱ دقیقه\nبیست و یکمین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ 29 خرداد الی 1 تیرماه سال 1397 از ساعت 10 الی 18 برگزار گردید و بیش از 20000 نفر از این نمایشگاه بازدید به عمل آوردند.\nشرکت دانش بنیان\nمخازن طبی آبادیس\nنیز در این رویداد شرکت کرد و به معرفی آخرین محصولات، فناوری‌ها و توانمندی‌های خود در حوزه سیستم‌های ساکشن پزشکی و ملزومات یک‌بارمصرف بیمارستانی پرداخت.\nغرفه آبادیس در طی چهار روز برگزاری نمایشگاه، میزبان مدیران تجهیزات پزشکی، کارشناسان دانشگاه‌های علوم پزشکی، متخصصان بیمارستانی، شرکت‌های پخش و فعالان صنعت سلامت بود و بازدیدکنندگان با جدیدترین محصولات این شرکت شامل کیسه‌های ساکشن یک‌بارمصرف و مخازن ساکشن آشنا شدند.\nگزارش تصویری از حضور\nشرکت مخازن طبی آبادیس\nدر بیست و یکمین نمایشگاه بین المللی ایران هلث\nجمع‌بندی\nحضور شرکت مخازن طبی آبادیس در نمایشگاه ایران‌هلث ۱۳۹۷ نقطه عطفی در گسترش تعامل با جامعه پزشکی و تقویت جایگاه برند در صنعت تجهیزات پزشکی کشور بود. معرفی محصولات جدید، ثبت همکاری‌های تازه، و آشنایی با نیازهای واقعی مراکز درمانی از مهم‌ترین نتایج حضور در این نمایشگاه محسوب می‌شود.\nشرکت دانش بنیان مخازن طبی آبادیس همواره تلاش کرده است با تکیه بر توان دانش‌بنیان، کیفیت بالا و تعهد به سلامت بیماران، نقش مهمی در ارتقای سیستم‌های ساکشن بیمارستانی کشور ایفا کند.\nتاریخ انتشار: ۱ تیر ۱۳۹۷\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۴ مرداد ۱۳۹۷\nگزارش کنگره کنترل عفونت ۱۳۹۷\nهشتمین کنگره تخصصی و دومین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی در تاریخ ۲۱ و ۲۲ مرداد سال ۱۳۹۷، از ساعت ۸ صبح الی ۶ بعد از ظهر در سالن همایش های رازی‌ توسط دان…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار گزارش نمایشگاه بین المللی ایران هلث 1397"
    },
    {
      "id": "news-item-5985",
      "section": "news",
      "url": {
        "fa": "/news/5985/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: برندگان روز پرستار سال ۱۴۰۰ آبادیس (/news/5985/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› برندگان روز پرستار سال ۱۴۰۰ آبادیس\nبرندگان روز پرستار سال ۱۴۰۰ آبادیس\nخبر\n۲۲ آذر ۱۴۰۰\nزمان مطالعه: ۱ دقیقه\nاسامی برندگان قرعه‌کشی روز پرستار\nمخازن طبی آبادیس\nبه شرح زیر می‌باشد:\nسرکار خانم فاطمه امیدیان از بیمارستان امام سجاد شهریار\nسرکار خانم معصومه گودرزی از بیمارستان امیرالمومنین جوادیه\nسرکار خانم زینب کارگر از بیمارستان البرز\nجناب آقای سعید اسماعیلی فر از بیمارستان خاتم الانبیاء شوشتر\nسرکار خانم حکیمه عباسپور از بیمارستان آیت الله خوانساری اراک\nسرکارخانم زهرا توکلی از بیمارستان مهدیه\nسرکار خانم بتول شیخی از بیمارستان مدائن\nسرکار خانم صدیقه آقا زیارتی از مطب دکتر جلالی نسب\nسرکار خانم سکینه مردانی از بیمارستان فیروزگر\nسرکار خانم الهام چوپانی ثانی از بیمارستان فرهیختگان\nسرکار خانم شهین خاکپور از بیمارستان شهید بهشتی کاشان\nتاریخ انتشار: ۲۲ آذر ۱۴۰۰\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۴ اسفند ۱۴۰۰\nمصاحبه مدیران مخازن طبی آبادیس با مدیرنس\nمصاحبه مدیران مخازن طبی آبادیس با مدیرنس برای مشاهده مصاحبه مدیران شرکت مخازن طبی آبادیس با مدیرعامل شرکت مدیرنس که به صورت لایو اینستاگرامی با موضوع مهندسی پزشکی و حوزه تجهیزات پزشکی در تار…\nادامه مطلب ←\n۲۹ آبان ۱۴۰۰\nرونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون\nشرکت مخازن طبی آبادیس برای تکمیل سبد محصولات خود فیلتر قطع کننده جریان و فیلتر آنتی باکتریال را وارد چرخه تولید خود کرده است. فیلتر قطع کننده آبادیس مناسب برای قرار گرفتن بر سر راه دستگاه ها…\nادامه مطلب ←\n۶ مهر ۱۴۰۰\nمحصولات جدید آبادیس رونمایی شد\nمخازن طبی آبادیس بزرگترین تولید کننده کیسه ساکشن یکبار مصرف در ایران چندی پیش از ۲ محصول جدید خود به نام ساکشن دیواری و رگولاتور رونمایی کرد. رگولاتور که یکی از محصولات جدید تولیدی این شرکت …\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار برندگان روز پرستار سال ۱۴۰۰ آبادیس"
    },
    {
      "id": "news-item-6708",
      "section": "news",
      "url": {
        "fa": "/news/6708/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه مدیران مخازن طبی آبادیس با مدیرنس (/news/6708/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه مدیران مخازن طبی آبادیس با مدیرنس\nمصاحبه مدیران مخازن طبی آبادیس با مدیرنس\nخبر\n۱۴ اسفند ۱۴۰۰\nزمان مطالعه: ۱ دقیقه\nمصاحبه مدیران مخازن طبی آبادیس با مدیرنس\nبرای مشاهده مصاحبه مدیران\nشرکت مخازن طبی آبادیس\nبا مدیرعامل شرکت مدیرنس که به صورت لایو اینستاگرامی با موضوع مهندسی پزشکی و حوزه تجهیزات پزشکی در تاریخ ۳۰ آبان سال ۱۴۰۰ صورت پذیرفت به\nاین لینک\nمراجعه نمایید.\nتاریخ انتشار: ۱۴ اسفند ۱۴۰۰\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۷ اردیبهشت ۱۴۰۱\nمصاحبه مدیران آبادیس با خبرگزاری فارس\nمتن مصاحبه خبر گزاری فارس با مدیران شرکت دانش بنیان مخازن طبی آبادیس به صورت زیر می‌باشد. مصاحبه ای با مدیران جوان و موفق شرکت دانش بنیان مخازن طبی آبادیس فعال در حوزه تولید محصولات تجهیزات …\nادامه مطلب ←\n۲۲ آذر ۱۴۰۰\nبرندگان روز پرستار سال ۱۴۰۰ آبادیس\nاسامی برندگان قرعه‌کشی روز پرستار مخازن طبی آبادیس به شرح زیر می‌باشد: سرکار خانم فاطمه امیدیان از بیمارستان امام سجاد شهریار سرکار خانم معصومه گودرزی از بیمارستان امیرالمومنین جوادیه سرکار …\nادامه مطلب ←\n۲۹ آبان ۱۴۰۰\nرونمایی از محصولات جدید آبادیس در حوزه فیلتراسیون\nشرکت مخازن طبی آبادیس برای تکمیل سبد محصولات خود فیلتر قطع کننده جریان و فیلتر آنتی باکتریال را وارد چرخه تولید خود کرده است. فیلتر قطع کننده آبادیس مناسب برای قرار گرفتن بر سر راه دستگاه ها…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار مصاحبه مدیران مخازن طبی آبادیس با مدیرنس"
    },
    {
      "id": "news-item-8008",
      "section": "news",
      "url": {
        "fa": "/news/8008/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه مدیران آبادیس با خبرگزاری فارس (/news/8008/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه مدیران آبادیس با خبرگزاری فارس\nمصاحبه مدیران آبادیس با خبرگزاری فارس\nخبر\n۲۷ اردیبهشت ۱۴۰۱\nزمان مطالعه: ۶ دقیقه\nمتن مصاحبه خبر گزاری فارس با مدیران\nشرکت دانش بنیان مخازن طبی آبادیس\nبه صورت زیر می‌باشد.\nمصاحبه ای با مدیران جوان و موفق شرکت\nدانش بنیان مخازن طبی آبادیس\nفعال در حوزه تولید محصولات تجهیزات پزشکی و بزرگترین تولید کننده\nکیسه ساکشن یکبار مصرف\nدر ایران.\nعلیرضا حسنعلی مدیر عامل\nشرکت مخازن طبی آبادیس\nو نوید حسنعلی معاونت بازرگانی و فروش شرکت مخازن طبی آبادیس به عنوان هم بنیان گذاران این شرکت پاسخ گوی سوالات ما در مورد عوامل موفقیت و همچنین موانع تولید محصولات این صنعت به ما بودند.\nنوید حسنعلی معاونت بازرگانی و فروش شرکت مخازن طبی آبادیس می گوید: ما در سال 1389 نمایندگی انحصاری کیسه ساکشن یکبار مصرف را از دایکن ژاپن گرفتیم و پس از آن شروع به فرهنگ سازی استفاده از این محصول در ایران کردیم و در سال 96 با برند\nمخازن طبی آبادیس\nدر امتداد فرهنگ سازی استفاده از این محصول و اثرگذاری در کنترل عفونت تولید کیسه ساکشن را شروع کردیم و اکنون تنها برند فعال در حوزه مصرفی در کنترل عفونت بیمارستانی در ایران هستیم.\nما در حوزه تجهیزات مصرفی بیمارستانی فعالیت می‌کنیم و تولیدکننده\nکیسه ساکشن یکبار مصرف\nهستیم و سعی کردیم با تولید کیسه ساکشن یکبار مصرف عفونت بیمارستانی را تا حد قابل توجهی کنترل کنیم و آمار مرگ و میر ناشی از آن را کاهش دهیم و همچنین با مدیریت مایعات عفونی حاصل از بیمارستان ها از ورود این ضایعات به طبیعت و محیط زیست جلوگیری کنیم.\nعلیرضا حسنعلی مدیر عامل شرکت مخازن طبی آبادیس می گوید: برای موفقیت در این حوزه عوامل متعددی نقش داشتند مانند گارانتی و وارانتی محصولات، ارائه محصولات با کیفیت، ارتباط مستمر تیم فروش و فنی با مراکز درمانی، تحویل محصولات در کوتاه ترین زمان ممکن، استفاده و نصب آسان محصولات\nآبادیس\nو از همه مهم‌تر نگاه درست به مبانی فکری مدیریت و جاری‌سازی آن در شرکت و واحد تولیدی و به روز بودن اطلاعات و داده‌های آماری از وضعیت تولید، فروش و "
      },
      "keywords": "خبر اخبار مصاحبه مدیران آبادیس با خبرگزاری فارس"
    },
    {
      "id": "news-item-9013",
      "section": "news",
      "url": {
        "fa": "/news/9013/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: دعوت نامه نمایشگاه ایران هلث 1401 (/news/9013/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› دعوت نامه نمایشگاه ایران هلث 1401\nدعوت نامه نمایشگاه ایران هلث 1401\nخبر\n۳ خرداد ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nپس از ۵ سال تلاش مستمر، به لطف خداوند و همراهی شما عزیز گرانقدر، توانستیم، با بیشترین اثرگذاری در حوزه کنترل عفونت مراکز درمانی، در حفاظت از محیط زیست کوشا و اثرگذار باشیم.\nدر همین راستا\nآبادیس\nبعنوان حامی ویژه بیست و سومین نمایشگاه بین المللی ایران هلث شما را به بازدید از دستاوردهای ۵ ساله خود، دعوت می‌نماید.\nبرای مشاهده دعوت نامه به این\nلینک\nمراجعه نمایید.\nمنتظرتان هستیم…\nمسیریابی Waze\nمسیریابی گوگل\nبرای مشاهده گزارش بیست و سومین نمایشگاه بین المللی ایران هلث به این\nلینک\nمراجعه نمایید.\nتاریخ انتشار: ۳ خرداد ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۱۱ خرداد ۱۴۰۱"
      },
      "keywords": "خبر اخبار دعوت نامه نمایشگاه ایران هلث 1401"
    },
    {
      "id": "news-item-9036",
      "section": "news",
      "url": {
        "fa": "/news/9036/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: مصاحبه مدیران آبادیس با خبرگزاری اخبار رسمی (/news/9036/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› مصاحبه مدیران آبادیس با خبرگزاری اخبار رسمی\nمصاحبه مدیران آبادیس با خبرگزاری اخبار رسمی\nخبر\n۱۱ خرداد ۱۴۰۱\nزمان مطالعه: ۴ دقیقه\nمصاحبه مدیران آبادیس با خبرگزاری اخبار رسمی\nنوید حسنعلی، معاون بازرگانی و فروش، هم بنیانگذار مخازن طبی آبادیس با سابقه مدیریتی ۱۳ ساله تا زمان این مصاحبه در خرداد ۱۴۰۱ (معادل بیش از ۱۶ سال سابقه مدیریتی در حوزه تجهیزات پزشکی تا سال ۱۴۰۵) و کارشناس مهندسی پزشکی گرایش بیوالکتریک، در معرفی فعالیت های این شرکت می‌گوید: «\nکیسه های یکبار مصرف ساکشن\nدر دنیا از سال ۱۹۹۰ میلادی مورد استفاده کشور های توسعه یافته قرار گرفته است و ما در سال ۱۳۸۹، نمایندگی انحصاری کیسه ساکشن یکبار مصرف را از دایکن ژاپن گرفتیم و پس از آن شروع به فرهنگ سازی استفاده از این محصول در ایران کردیم و در سال ۹۶ با برند\nمخازن طبی آبادیس\n، در امتداد فرهنگ سازی استفاده از این محصول و اثر گذاری در کنترل عفونت، تولید کیسه ساکشن را شروع کردیم و اکنون تنها برند فعال در حوزه مصرفی در کنترل عفونت بیمارستانی در ایران هستیم.»\nنوید حسنعلی با اشاره به این موضوع که ‌ما در برنامه پنج ساله اول، با لیدر شدن در بازار کیسه ساکشن یکبار مصرف و افزایش ارتباطات در صنعت تجهیزات پزشکی کشور، اقدامات لازم را جهت زیرساخت مدیریتی مناسب و مدرن با سخت افزارها و نرم افزار های نوین انجام داده ایم، می‌گوید «:ما همچنین با ایجاد بستری مناسب در واحد تولیدی آبادیس که احداث Clean Room بوده است گام های موثری در محصولات نوین ایجاد کرده ایم و در برنامه پنج ساله دوم، این اهداف را دنبال می کنیم:\nبرندینگ\nمدیریت زباله های عفونی و مایع بیمارستانی\nحذف یا کنترل عفونت های ناشی از زباله ها و سیالات بیمارستانی\nفرهنگ سازی درست برای استفاده حداکثری مراکز درمانی و بیمارستان‌ها\nنوید حسنعلی در تحلیل وضعیت صنعت می‌گوید «:مهم ترین چالش موجود در صنعت تجهیزات پزشکی، عدم وجود نقدینگی مراکز درمانی جهت وصول مطالبات برای تولید کنندگان و شرکت های فعال در این حوزه است. به خصوص در مراکز درمانی دولتی که منتظر تخصیص بودجه هستند، دومین چالش این صنعت، مدیریت سنتی افراد فعال در این حوزه است که موجب بروز مشکلات عدی"
      },
      "keywords": "خبر اخبار مصاحبه مدیران آبادیس با خبرگزاری اخبار رسمی"
    },
    {
      "id": "news-item-9354",
      "section": "news",
      "url": {
        "fa": "/news/9354/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: گزارش نمایشگاه ایران هلث 1401 (/news/9354/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› گزارش نمایشگاه ایران هلث 1401\nگزارش نمایشگاه ایران هلث 1401\nخبر\n۱۸ خرداد ۱۴۰۱\nزمان مطالعه: ۵ دقیقه\nبیست و سومین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ ۳ الی ۶ خرداد ماه از ساعت ۹ الی ۱۶ برگزار گردید و بیش از ۲۴۰۰۰ نفر از این نمایشگاه بازدید به عمل آوردند.\nشرکت مخازن طبی آبادیس\nنیز در این نمایشگاه حضور به عمل رسانید و غرفه آبادیس در سالن ۳۸ مورد بازدید بیش از ۵۰۰۰ نفر از بازدید کنندگان قرار گرفت و به لطف خداوند توانست نتایج بسیار خوبی در این نمایشگاه کسب کند و کمک بیشتری در حوزه کنترل عفونت بیمارستانی به مراکز درمانی و دانشگاه های علوم پزشکی داشته باشد.\nتعداد بسیار زیادی بازدیدکننده از تمامی استانهای کشور و همچنین از کشورهای روسیه، ارمنستان، عراق، سوریه، ترکیه و گرجستان به غرفه آبادیس مراجعه کردند.\nدر ادامه این گزارش بازتاب خبری حضور آبادیس در خبرگزاری‌های متفاوت و همچنین افراد شاخصی که در غرفه آبادیس حضور به عمل رسانیدند، مورد بررسی قرار گرفته است.\nبازتاب رسانه‌ای:\nایران پرس : مصاحبه خبرگزاری ایران پرس با سرکار خانم نیلوفر شرفی مدیر تحقیق و‌ توسعه\nآبادیس\nدر نمایشگاه ایران هلث در خصوص دستاورد های آبادیس.\nمدیرنس: مصاحبه مدیرنس با معاونت فروش و بازرگانی\nآبادیس\nدر ایران هلث ۱۴۰۱\nمديرنس : مصاحبه مدیرنس با مدیرعامل\nآبادیس\nدرباره چالش اثر‌گذاری آبادیس\nایران کالا: مصاحبه آقای بهمن هاشمی با مدیران شرکت مخازن طبی\nآبادیس\nدر شبکه ایران کالا در حوزه تجهیزات پزشکی و\nکیسه ساکشن یک بار مصرف آبادیس\nروزنامه اقتصاد و نمایشگاه: مصاحبه مدیران شرکت مخازن طبی\nآبادیس\nبا نشریه اقتصاد و نمایشگاه.\nگزارش تصویری غرفه آبادیس در نشریه اقتصاد و نمایشگاه\nافراد شاخصی که از غرفه\nآبادیس\nحضور به عمل رسانیدند:\nدر نخستین روز از بیست و سومین نمایشگاه بین المللی ایران هلث جناب آقای سید‌مهدی نیازی معاون طرح و برنامه ریزی وزارت صمت در نمایشگاه شرکت و از غرفه آبادیس بازدید نمودند؛ ایشان به این نکته ا"
      },
      "keywords": "خبر اخبار گزارش نمایشگاه ایران هلث 1401"
    },
    {
      "id": "news-item-994",
      "section": "news",
      "url": {
        "fa": "/news/994/"
      },
      "text": {
        "fa": "خبر رسمی آبادیس: رونمایی از فیکسر لوله تراشه آبادیس (/news/994/) [آرشیو خبر تاریخی — در صورت تفاوت آمار یا سمت‌های قدیمی داخل متن خبر با آمار رسمی سال ۱۴۰۵، آمار به‌روز سال ۱۴۰۵ ملاک است]\nخانه\n›\nآخرین اخبار\n› رونمایی از فیکسر لوله تراشه آبادیس\nرونمایی از فیکسر لوله تراشه آبادیس\nخبر\n۱۹ خرداد ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\nمحصول جدید\nآبادیس\nبا عنوان\nفیکسر لوله تراشه\nدر اولین روز از بیست و دومین نمایشگاه بین المللی تجهیزات پزشکی داروئی و آزمایشگاهی رونمایی گردید و موردتوجه بازدیدکنندگان قرار گرفت.\nتاریخ انتشار: ۱۹ خرداد ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به آخرین اخبار ←\nمطالب مرتبط\n۲۰ خرداد ۱۳۹۸\nگزارش تصویری از حضور آبادیس در ایران هلث 1398\nبیست و دومین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ 19 الی 22 خرداد ماه سال 1398 از ساعت 10 الی …\nادامه مطلب ←\n۲۴ مرداد ۱۳۹۷\nگزارش کنگره کنترل عفونت ۱۳۹۷\nهشتمین کنگره تخصصی و دومین کنگره بین المللی کنترل عفونت و استریلیزاسیون،‌مواد‌و‌تجهیزات پزشکی در تاریخ ۲۱ و ۲۲ مرداد سال ۱۳۹۷، از ساعت ۸ صبح الی ۶ بعد از ظهر در سالن همایش های رازی‌ توسط دان…\nادامه مطلب ←\n۱ تیر ۱۳۹۷\nگزارش نمایشگاه بین المللی ایران هلث 1397\nبیست و یکمین نمایشگاه بین المللی ایران هلث در حوزه تجهیزات پزشکی، دندانپزشکی، آزمایشگاهی و دارویی در محل دائمی نمایشگاه بین المللی تهران در تاریخ 29 خرداد الی 1 تیرماه سال 1397 از ساعت 10 ال…\nادامه مطلب ←"
      },
      "keywords": "خبر اخبار رونمایی از فیکسر لوله تراشه آبادیس"
    },
    {
      "id": "article-item-1041",
      "section": "academy",
      "url": {
        "fa": "/articles/1041/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: دستگاه ساکشن در کنار پزشکان، مبارزهای درمانی هستند (/articles/1041/)\nخانه\n›\nمقالات\n› دستگاه ساکشن در کنار پزشکان، مبارزهای درمانی هستند\nدستگاه ساکشن در کنار پزشکان، مبارزهای درمانی هستند\nمقاله\n۲۲ خرداد ۱۴۰۱\nزمان مطالعه: ۱۱ دقیقه\nامروزه تکنولوژی در صنعت پزشکی نیز قدم گذاشته و دستگاه‌ها و تجهیزات بی‌نظیری را برای دنیای پزشکی به ارمغان آورده است. یکی از این تجهیزات که تحولی در دنیای پزشکی محسوب می‌شود، دستگاه ساکشن است.\nتجهیزات و دستگاه‌های پزشکی برای پزشکان مسیری هموار برای کمک به بیماران ایجاد می‌کنند که بتوانند راحت‌تر به کسانی که نیاز به کمک پزشکی دارند، خدمات‌رسانی را انجام دهند.\nتاکنون در فیلم‌ها یا در واقعیت، کلمه ساکشن به گوشتان خورده است؟ مخصوصاً در فیلم‌های پزشکی در اتاق عمل که با هیجان می‌گویند «ساکشن!». در ذهنمان می‌گوییم ساکشن چیست؟! چه کاربردی دارد که این‌قدر در فیلم‌ها با هیجان این کلمه را بیان می‌کنند؟\nدر این مقاله قصد داریم که شما را به دنیای تجهیزات و دستگاه‌های پزشکی دعوت کنیم و با فناوری ساکشن که یکی از مهم‌ترین تجهیزات اتاق عمل محسوب می‌شود، آشنا سازیم. ساکشن کاربردهای بیشتری از اتاق عمل دارد که قرار است همه آن‌ها بررسی شوند، بنابراین با ما همراه باشید.\nنگاهی به تاریخچه دستگاه ساکشن\nنسل اولیه یا بهتر است بگوییم اولین مدل از دستگاه ساکشن در سال ۱۹۰۷ توسط\nYankauer\nاختراع شد که دستگاه‌های امروزی شباهت بسیار کمتری با نسخه اولیه آن دارند. البته اولین بار TIP (لوله) ساکشن در قرن 1800 در بیمارستان سینای شهر نیویورک برای بیماران سرپایی مورد استفاده قرار گرفت.\nوی بسیاری از دستگاه‌های پزشکی را اختراع کرده بود که تأثیر مثبتی بر این حرفه تا به امروز گذاشته است. اما شهرت او بیشتر به خاطر ساخت نوک کاتتر ساکشن سفت و سختش، یانکاور بود. این وسیله در ابتدا برای کمک به پاکسازی نواحی جراحی حین برداشتن لوزه طراحی شده بود.\nاما استفاده از این دستگاه (کاتتر) گسترش یافته و امروزه شامل بسیاری از روش‌های جراحی و همچنین ساکشن اوروفارنکس داخل بیمارستانی و پیش بیمارستانی (آمبولانسی) شده است.\nآشنایی بیشتر با کاتتر:\nکاتتر Yankauer از پلاستیک یا فولاد "
      },
      "keywords": "مقاله علمی آموزشی دستگاه ساکشن در کنار پزشکان، مبارزهای درمانی هستند"
    },
    {
      "id": "article-item-1050",
      "section": "academy",
      "url": {
        "fa": "/articles/1050/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: انواع دستگاه ساکشن (/articles/1050/)\nخانه\n›\nمقالات\n› انواع دستگاه ساکشن\nانواع دستگاه ساکشن\nمقاله\n۱۵ تیر ۱۳۹۸\nزمان مطالعه: ۲ دقیقه\nانواع دستگاه ساکشن\n-ساکشن پرتابل (قابل حمل)\n-ساکشن مرکزی\nدر مراکزی با ساکشن مرکزی در تجهیزات موتورخانه این مرکز یک پمپ خلاء وجود دارد که محفظه‌هایی از خلاء تولید می‌کند این خلاء بواسطه لوله‌های مسی آنتی باکتریال به اتاق‌های عمل لوله کشی می‌شوند و مورد استفاده قرار می‌گیرد.\nساکشن‌های پرتابل (قابل حمل)\nساکشن‌های پرتابل قابلیت حمل و جابجایی را دارند و به سهولت میتوان آن را به مکان مورد نظر برد. از این رو از این نوع ساکشن‌‌ها در منازل، آمبولانس‌ها و کلینیک‌ها و برخی بیمارستان‌ها استفاده می‌شود. نمونه‌هایی از ساکشن پرتابل به صورت زیر است\nساکشن تک شیشه برقی\nساکشن تک شیشه شارژی (آمبولانسی)\nساکشن دو شیشه بلند\nساکشن دوشیشه کوتاه\nساکشن دستی\nساکشن پایی(پدالی)\nساکشن تک شیشه برقی و ساکشن تک شیشه شارژی (آمبولانسی) : ساکشن تک شیشه دارای یک مخزن یک لیتری برای جمع آوری مخاط و سایر ترشحات بیمار مخصوصا بیماران ریوی استفاده می‌شود وعموما برای مصارف خانگی می‌باشد، ساکشن تک شیشه شارژی (آمبولانسی) علاوه بر خصوصیات ساکشن تک شیشه برقی قابلیت شارژ شدن را نیز دارد. موضوع مهم درمورد دستگاه ساکشن این است که هیچ گاه مواد داخل شیشه از نصف بالاتر نیاید و شیشه خالی و شسته شود.\nساکشن دوشیشه بلند و کوتاه: این نوع ساکشن به دلیل دارا بدون دو مخزن برای جمع آوری مواد ساکشن شده عموما در مراکز بیمارستانی و کلینیک‌های داندانپزشکی استفاده می‌شود. اصطلاح ساکشن بلند و کوتاه از ظاهر ساکشن گرفته شده است.\nپارامترهای فنی مهم در خرید ساکشن های پزشکی\n– ظرفیت مکش ( لیتر بردقیقه ) و کیفیت موتور و مکش بالا – فشار منفی ماکسیمم خلاء نسبی (بار ، میلی متر جیوه ، کیلو پاسکال یا سانتیمتر آب)\n– دارا بودن تأییدیه ها مثل (\nFDA\n) یا نشان‌ها مثل (\nCE\n) یا استانداردهای لازم\n– ظرفیت و توان خروجی بالا\n– بدون صدا و لرزش بودن\n– هزینه پایین تعمیر و نگهداری\n– سیستم( Irrigation ) دارا بودن یا به صورت آپشن\n– بالا بودن قابلیت استریل بدنه\n– حجم پذیری زی"
      },
      "keywords": "مقاله علمی آموزشی انواع دستگاه ساکشن"
    },
    {
      "id": "article-item-1133",
      "section": "academy",
      "url": {
        "fa": "/articles/1133/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: چگونه کرونا را از سرماخوردگی و آنفلوانزا تشخیص دهیم؟ (/articles/1133/)\nخانه\n›\nمقالات\n› چگونه کرونا را از سرماخوردگی و آنفلوانزا تشخیص دهیم؟\nچگونه کرونا را از سرماخوردگی و آنفلوانزا تشخیص دهیم؟\nمقاله\n۸ اسفند ۱۳۹۸\nزمان مطالعه: ۲ دقیقه\nاکثر مردم فرق بین ویروس کرونا، سرماخوردگی و آنفلوانزا را تشخیص نمی‌دهند این باعث شده با هر علامتی فکر کنند به کرونا مبتلا شده اند.فصل زمستان امسال با شیوع ویروس کرونا در جهان و با وجود علائم مشترک بین ویروس کرونا و آنفلوانزا باعث شده است تا تشخیص آن‌ها از یکدیگر برای مردم سخت شود.آب ریزش بینی، سرفه، گلودرد و تب، علائم مشابه در بیماری‌های مختلفی هستند که در آغاز نمی‌توان تشخیص داد که آیا ناشی از باکتری و یا ویروس‌ است یا یک سرما خوردگی ساده. این باعث شده مردم با هر علائمی بترسند و نگران شوند اما نشانه‌هایی وجود دارد که تشخیص این بیماری‌ها را از یکدیگر راحت‌تر می‎‌کند.\nراه‌های انتشار ویروس کرونا\nویروس کرونا از طریق تماس مستقیم با قطره‌های تنفسی فرد آلوده (ازطریق سرفه و عطسه) و تماس با سطوح آلوده به ویروس منتقل می‌شود. ویروس COVID-۱۹ می‌­تواند ساعت‌ها روی سطوح زنده بماند و با یک ضدعفونی کنند قوی مانند الکل ازبین می رود.\nعلائم ویروس کرونا\nتب کمتر از ۴۰ درجه سانتی گراد، سرفه (خشک)، گلو درد، لرز خفیف، احساس خستگی، احساس گرفتگی بینی، احساس ناراحتی در قفسه سینه، بی اشتهایی، نفس تنگی یا مشکل تنفسی، درد عضلات\nعلائم نادر ویروس کرونا\nحالت تهوع و استفراغ، سردرد، اسهال، شکم درد، آب ریزش بینی، گرفتاری دستگاه تنفس تحتانی، بدون درگیری قسمت‌های فوقانی در بیماری کرونا ویروس شایع است.\nعلائم آنفلوانزا\nآنفلوانزا شما را یکباره زمین گیر می‌کند، سر و تمام اندام بدن فرد شروع به درد گرفتن می‌کند، سرفه خشک و خشکی گلو دارد. تب تا ۴۱ درجه سانتیگراد بالا می رود و غالباً همراه با لرز است و فرد احساس گرسنگی نمی‌کند.\nتب و لرز، خستگی شدید، بدن درد، حالت تهوع، تب شدید, سردرد و درد عضلانی شدید در آنفلوآنزا از شیوع بالایی برخوردار است.\nعلائم سرما خوردگی ساده\nدر سرماخوردگی ساده، معمولا خارش گلو و آب ریزش بینی وجود دارد و بعدا سرفه شروع می‌شود. چندین"
      },
      "keywords": "مقاله علمی آموزشی چگونه کرونا را از سرماخوردگی و آنفلوانزا تشخیص دهیم؟"
    },
    {
      "id": "article-item-1140",
      "section": "academy",
      "url": {
        "fa": "/articles/1140/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: تاریخچه و نکات بهداشتی مهم در پیشگیری و کنترل ویروس کرونا ۲۰۱۹ (/articles/1140/)\nخانه\n›\nمقالات\n› تاریخچه و نکات بهداشتی مهم در پیشگیری و کنترل ویروس کرونا ۲۰…\nتاریخچه و نکات بهداشتی مهم در پیشگیری و کنترل ویروس کرونا ۲۰۱۹\nمقاله\n۱۱ اسفند ۱۳۹۸\nزمان مطالعه: ۱۷ دقیقه\nگردآورنده : دکتر پونه رحیمی ( دکتری تخصصی ویروس شناسی پزشکی و دانشیار بخش هپاتیت و ایدز انستیتو پاستور ایران)\nمطلب ذیل بر اساس آخرین اطلاعات منتشر شده از منابع معتبر تا تاریخ 08/12/ 99 گردآوری شده است و قطعا در روزها وماه های آتی با انتشار یافته های جدیدتر ، نیاز به تکمیل و یا بازنگری خواهد داشت. امید است مطالعه این مقاله در پاسخ به سوالات متعددی که این روزها برای بسیاری از ما مطرح شده است و همچنین روشن شدن ابهامات در لزوم و چگونگی رعایت توصیه های بهداشتی پیشگیرانه از بیماری COVID-19 راهگشا باشد، با آرزوی تندرستی و بهروزی برای همه ایرانیان.\nکرونا ویروسها سالها پیش در دهه ۱۹۶۰ بعنوان عوامل ایجاد کننده برونشیت در جوجه و پس از آن بعنوان عامل سرماخوردگی های زودگذر ، در حفره بینی افراد بیمار، شناسایی شدند و بدلیل نقش آنها در ایجاد عفونت تنفسی مختصر، در کتابهای مرجع ویروس شناسی بخش کوچکی را به خود اختصاص داده بودند. نام این ویروسها نیز بدلیل وجود گیرنده هایی بر روی پوشش بیرونی یا همان انولوپ (Envelope) آنهاست که ظاهری شبیه تاج خورشید به ویروس داده اند زیرا در زبان لاتین Corona به معنای تاج است. این خانواده ویروسی دارای ۴ جنس آلفاکرونا ویروس ، بتاکروناویروس ، گاما کرونا ویروس و دلتا کروناویروس است .\nاین ویروس‌ها با اندازه ۸۰-۱۶۰ نانومتر ، دارای ژنوم تک زنجیره مثبت RNA با طول ۲۷ تا ۳۴ کیلو باز هستند که بزرگترین ژنوم در بین RNA ویروس هاست. ژنوم درون کپسید ۲۰ وجهی بسته بندی شده است و در بیرونی ترین بخش ویروس ، پوشش دو لایه فسفولیپیدی یا همان envelope قرار گرفته است. ویروس این پوشش فسفولیپیدی را از غشا سلول میزبان بدست می آورد .سپس در داخل این غشا، گلیکو پروتئین های ویروسی قرار میگیرند که یکی از وظایف آنها متصل کردن ویروس به گیرنده های سطح سلول میزبان است و بخش پروتئینی آن توسط خود ویروس رمز دهی شده و"
      },
      "keywords": "مقاله علمی آموزشی تاریخچه و نکات بهداشتی مهم در پیشگیری و کنترل ویروس کرونا ۲۰۱۹"
    },
    {
      "id": "article-item-11455",
      "section": "academy",
      "url": {
        "fa": "/articles/11455/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: مخزن ساکشن چیست و انواع آن | شرکت تجهیزات پزشکی مخازن طبی آبادیس (/articles/11455/)\nخانه\n›\nمقالات\n› مخزن ساکشن چیست و انواع آن | شرکت تجهیزات پزشکی مخازن طبی آب…\nمخزن ساکشن چیست و انواع آن | شرکت تجهیزات پزشکی مخازن طبی آبادیس\nمقاله\n۲۲ آذر ۱۴۰۱\nزمان مطالعه: ۴ دقیقه\nمقدمه\nترکیب علم پزشکی با تکنولوژی، منجر به تولید ابزار های متناسب با نیاز پزشکان و درمان ساده تر بیماران شده است. یکی از دستگاه هایی که تقریبا در تمام مراکز بهداشتی و درمانی دیده می‌شود؛ انواع دستگاه ساکشن است. اما دستگاه ساکشن را در مقالات دیگر معرفی و بررسی کردیم. این مقاله به یکی از اجزای تشکیل دهنده دستگاه ساکشن یعنی «مخزن ساکشن» اختصاص دارد. قبل از بررسی مخزن ساکشن، نگاهی جزئی به دستگاه ساکشن و انواع آن نیز انداخته‌ایم.\nدستگاه ساکشن\nمعرفی دستگاه ساکشن\nدستگاه ساکشن یا وکیوم پمپ، یکی از تجهیزات پرکاربرد پزشکی محسوب می‌شود که با مکانیزم ایجاد خلاء و فشار منفی، مکش قوی برای مصارف پزشکی ایجاد می‌کند. این دستگاه به منظور خارج کردن خون و مایعات اضافی از بدن بیمار مورد استفاده قرار می‌گیرد. این دستگاه کمک دست جراحان در اتاق عمل، به منظور دید بهتر هنگام جراحی استفاده می‌شود. دیگر کاربرد دستگاه ساکشن، خارج کردن مخاط و ترشحات از دهان و گلوی بیماران است.\nدستگاه ساکشن برای کمک به بیماران تنفسی\nدیگر کاربرد های دستگاه ساکشن، برای کمک به بیماران تنفسی است که از عفونت ریه ها جلوگیری می‌کند. چرا که با خارج کردن مایعات زائد از رشد\nمیکروارگانیزم ها\nجلوگیری می‌کند. این دستگاه هم با باتری و هم با برق شهری کار می‌‎کند. دستگاه ساکشن در انواع ثابت، بیمارستانی، آمبولانسی، بهداشتی و زیبایی، پرتابل؛ هستند. برخی از این دستگاه ها تا 4 مخزن ساکشن بر روی آنها قابل نصب است.\nقطعا معرفی کامل دستگاه ساکشن، خارج از حوصله این مقاله است و از توضیح بیشتر برای آن صرف نظر می‌کنیم. در اینجا صرفا برای آشنایی شما با دستگاه ساکشن و کمک به شناخت بهتر مخازن هر کدام، به صورت اجمالی توضیحاتی را آوردیم. برای اطلاعات بیشتر در رابطه با دستگاه ساکشن، می‌توانید مقاله\n(\nدستگاه ساکشن چیست\n)\nرا مطالعه بفرمایید.\nمخزن ساکشن چیست؟\nهمانطور که در ب"
      },
      "keywords": "مقاله علمی آموزشی مخزن ساکشن چیست و انواع آن | شرکت تجهیزات پزشکی مخازن طبی آبادیس"
    },
    {
      "id": "article-item-14956",
      "section": "academy",
      "url": {
        "fa": "/articles/14956/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: بهبود اثرات زیست محیطی با استفاده از کیسه ساکشن یکبار مصرف (/articles/14956/)\nخانه\n›\nمقالات\n› بهبود اثرات زیست محیطی با استفاده از کیسه ساکشن یکبار مصرف\nبهبود اثرات زیست محیطی با استفاده از کیسه ساکشن یکبار مصرف\nمقاله\n۲۶ شهریور ۱۴۰۲\nزمان مطالعه: ۱۰ دقیقه\nبهبود اثرات زیست محیطی ناشی از پساب های عفونی بیمارستان ها با استفاده از کیسه ساکشن یکبار مصرف\nاین مقاله توسط سرکارخانم نیلوفر شرفی نوشته شده است و در دهمین کنگره کنترل عفونت توسط ایشان ارائه گردید.\nچکیده\nمقدمه و هدف:\nحفظ محیط زیست یک مسئله کلیدی است و دفع نادرست مایعات عفونی بیمارستان ها برای سلامتی انسان و محیط زیست خطرات جبران ناپذیری را به همراه دارد و سبب ایجاد بیماری میگردد.\nهمچنین مدیریت پساب های عفونی به اندازه دفع آن ها مهم و حیاتی است از این رو استفاده از محصولاتی نظیر کیسه ساکشن یکبار مصرف که سبب جمع آوری مایعات عفونی گردیده و از انتشار آن‌ها به محیط اطراف جلوگیری می نماید؛ ضروری است.\nدر این مقاله به بررسی موضوع عفونت‌های بیمارستانی و روش‌های جلوگیری از انتشار این عفونت و همچنین مدیریت پساب‌های عفونی به روش جدید (\nکیسه ساکشن یکبار مصرف\n) و روش قدیمی (\nمخازن ساکشن دائمی\n) می پردازیم.\nروش پژوهش:\nمطالعه صورت گرفته توسط مدل AHP Method که یکی از روش های تصمیم گیری چند معیاره است و ارزیابی پارامتر ها را به روش کمی و کیفی مورد آنالیز قرار می دهد انجام شده است؛ و برای استفاده از این مدل نرم افزار Expert Choice استفاده گردیده است.\nیافته ها:\nآنچه در این مطالعه مشخص و معلوم است مخازن ساکشن دائمی سبب ایجاد عفونت بیمارستانی و افزایش هزینه های مراکز درمانی و همچنین باعث افزایش پسماند عفونی بیمارستان ها می گردد که هزینه امحا این پسماندها به سبب عفونی بودن 10 تا 15 برابر بیش تر از سایر\nزباله های بیمارستانی\nاست همچنین استفاده از کیسه ساکشن یکبار مصرف نه تنها سبب کاهش و\nکنترل عفونت بیمارستانی\nمی گردد،بلکه باعث کاهش هزینه های دفع و امحا پسماند عفونی و تصفیه پساب های عفونی و همچنین صرفه جویی در مصرف آب،برق و منابع انسانی می گردد.\nنتایج و بحث:\nنتایج این مطالعه به مدیران و مسئولین مراکز درمانی این امکان را "
      },
      "keywords": "مقاله علمی آموزشی بهبود اثرات زیست محیطی با استفاده از کیسه ساکشن یکبار مصرف"
    },
    {
      "id": "article-item-15088",
      "section": "academy",
      "url": {
        "fa": "/articles/15088/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: باتل ساکشن یکبار مصرف در ایران: آیا مقرون به صرفه است؟ (/articles/15088/)\nخانه\n›\nمقالات\n› باتل ساکشن یکبار مصرف در ایران: آیا مقرون به صرفه است؟\nباتل ساکشن یکبار مصرف در ایران: آیا مقرون به صرفه است؟\nمقاله\n۱۷ مهر ۱۴۰۲\nزمان مطالعه: ۱۸ دقیقه\nاین مقاله توسط جناب آقای دکتر اسمعیل محمدنژاد نوشته شده و در\nنشریه پرستاری قلب و عروق، دوره یازدهم، شماره ۱، سال ۱۴۰۱\nچاپ شده است.\nخلاصه\nهدف:\nدر این مقاله مروری، مقرون به صرفه بودن\nباتل ساکشن یکبار مصرف آبادیس\nدر ایران مورد بحث و بررسی قرار گرفته است.\nزمینه:\nعفونت های مرتبط با مراقبت های بهداشتی باعث بروز مرگ و ناخوشی در بیماران، به ویژه در بخش مراقبت ویژه می شوند. روشها و دستورالعمل های مختلفی برای\nکنترل این عفونت ها\nوجود دارد که بخشی از این دستورالعمل ها درباره\nساکشن\nو تجهیزات آن است.\nروش کار:\nجستجوی مقالات از طریق پایگاه ­های داده ­ای شامل Science Direct، PubMed، Cochrane، Medline، SID، Scopus، CINAHL، OVID، Iran Doc و Magiran با استفاده از کلید واژه ­های ”\nساکشن یکبار مصرف\n“، ”\nعفونت بیمارستانی\n“، ”\nمدیریت پسماند\n“و معادل­ های انگلیسی آنها انجام شد. مقالاتی که در بازه زمانی 2000 تا 2022 میلادی منتشر شده بودند و با محوریت اصلی موضوع تحقیق ارتباط بیشتری داشتند، انتخاب شدند. معیارهای ورود مقالات شامل انتشار آنها در مجلات علمی معتبر، انتشار به زبان فارسی یا انگلیسی، امکان دسترسی به متن کامل مقاله بودند. معیارهای خروج از مطالعه شامل چاپ مقاله در مجلات ضعیف و نامعتبر بود.\nیافته­ ها:\nباتل ساکشن یکبار مصرف در پنج محور\nکنترل و پیشگیری عفونت بیمارستانی\n، مدیریت مصرف آب، سهولت در کاربرد، مدیریت پسماند، و بارمالی مورد ارزیابی قرار گرفت.\nنتیجه گیری:\nبا توجه کمبود نیروی انسانی برای ضدعفونی باتل ساکشن های چندبار مصرف، هزینه محلول های ضدعفونی و استفاده نادرست در رقیق سازی آن، مدیریت پسماند فاضلاب های محلول های استفاده شده و تخلیه ساکشن ها، برای کشور ایران، استفاده از\nباتل ساکشن یکبار مصرف آبادیس\nنسبت به\nباتل ساکشن چندبار مصرف\nارجح است.\nکلیدواژه\nها\n:ساکشن، عفونت بیمارستانی، باتل یکبار مصرف، مقرون به صرفه\nمقدمه\nعفونت های"
      },
      "keywords": "مقاله علمی آموزشی باتل ساکشن یکبار مصرف در ایران: آیا مقرون به صرفه است؟"
    },
    {
      "id": "article-item-15731",
      "section": "academy",
      "url": {
        "fa": "/articles/15731/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: مقایسه‌ی‌ نانو-واکسن ها و واکسن های بر پایه‌ی mRNA در پیش گیری و کنترل مقاومت میکروبی (/articles/15731/)\nخانه\n›\nمقالات\n› مقایسه‌ی‌ نانو-واکسن ها و واکسن های بر پایه‌ی mRNA در پیش گی…\nمقایسه‌ی‌ نانو-واکسن ها و واکسن های بر پایه‌ی mRNA در پیش گیری و کنترل مقاومت میکروبی\nمقاله\n۳۰ دی ۱۴۰۱\nزمان مطالعه: ۹ دقیقه\nاین مقاله توسط سرکار خانم هما فقیهی نوشته شده؛ و برای\nدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه و هدف:\nمقاومت میکروبی، Resistance Microbial-Anti(AMR)، در نتیجه مصرف بی رویه و بعضا نادرست آنتی‌بیوتیک‌های موجود، به عنوان یک فاجعه بشری رو به گسترش، از جدی ترین انواع تهدیدها علیه بهداشت عمومی و سالمت مردم جهان به شمار می‌رود. مطابق محاسبات انجام شده، مرگ و میر سالیانه‌ی ناشی از عفونت‌های بیماری‌زا در نتیجه AMR، 700000 مورد بوده و پیش بینی می‌شود تا سال 2050 به 10 میلیون نفر برسد که از مرگ و میر ناشی از انواع سرطان بیشتر خواهد بود با ظهور پاندمی کووید 19 و افزایش تجویز انواع آنتی‌بیوتیک‌ها در درمان عفونت‌های ثانویه‌ی ناشی از بیماری، این بحران به میزان قابل توجهی افزایش یافت. بنابراین، بایستی اقدام و برنامه‌ریزی به موقع در جهت کاهش و کنترل AMR از جمله اهداف اصلی کادر درمان و سازمان های ذیربط قرار گیرد. توسعه و تجاری سازی آنتی‌بیوتیک‌های جدید جهت درمان عفونت‌های بیماری‌زای ناشی از AMR از جمله اقداماتی است که همواره مورد توجه بوده است. با این وجود، طی 40 سال اخیر، تعداد بسیار اندکی از آنتی‌بیوتیک‌های جدید وارد بازار دارویی دنیا شده‌اند. از طرف دیگر، مولکول‌های جدید نیز با مکانیسم‌های مشابه در معرض ایجاد مقاومت میکروبی می‌باشند. سایر اقدامات انجام شده در این زمینه شامل توسعه‌ی باکتریوفاژها، ترکیبات دارویی بر پایه فناوری نانو، آنتی‌بادی‌ها، پروبیوتیک‌ها، میکروبیوتا و واکسن‌ها می‌باشد. توسعه و معرفی واکسن‌ها از جمله رویکردهای کارآمد و مقرون به صرفه در کنترل عفونت‌ها و کاهش مقاومت میکروبی محسوب می‌گردد. دلایل متعددی برای کارایی بیشتر واکسن‌ها نسبت به سایر روش‌ها وجود دارد. از یک منظر، واکسن جهت پیشگیری از بیماری خاص تجویز می‌شود، در این حالت عامل پاتوژن به میزان قابل توجهی وجود ند"
      },
      "keywords": "مقاله علمی آموزشی مقایسه‌ی‌ نانو-واکسن ها و واکسن های بر پایه‌ی mRNA در پیش گیری و کنترل مقاومت میکروبی"
    },
    {
      "id": "article-item-15748",
      "section": "academy",
      "url": {
        "fa": "/articles/15748/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: بررسی آلودگی های قارچی به ويژه عوامل موكورال (قارچ سياه) در هوای بخش های بستری بيماران مبتلا به كرونا در شهر مشهد در سال 1400 (/articles/15748/)\nخانه\n›\nمقالات\n› بررسی آلودگی های قارچی به ويژه عوامل موكورال (قارچ سياه) در …\nبررسی آلودگی های قارچی به ويژه عوامل موكورال (قارچ سياه) در هوای بخش های بستری بيماران مبتلا به كرونا در شهر مشهد در سال 1400\nمقاله\n۱ بهمن ۱۴۰۱\nزمان مطالعه: ۹ دقیقه\nاین مقاله توسط سرکارخانم شبنم بينايی تولايی، جناب آقای حسين شعبانی و سرکارخانم صفورا صفوی نوشته شده؛ و برای\nدهمین کنگره کنترل عفونت\nارسال شده است.\nبررسی آلودگی های قارچی به ويژه عوامل موكورال (قارچ سياه) در هوای بخش‌های بستری بيماران مبتلا به كرونا در بيمارستان امام رضا (ع) شهر مشهد در سال1400\nچکيده\nمقدمه:\nعفونت‌های قارچی مهاجم،يکی از مسائل حائز اهميت در بخش‌های پر خطر بيمارستانی می‌باشند.\nقارچ‌های فرصت طلب، اين عفونت‌ها را در اكثر موارد در بيماران دچار نقص ايمنی و ساير نقص‌های سلامتی به وجود می‌آورند. اسپورهای قارچی از جمله بيوآئروسل‌ها بوده كه در همه‌جا يافت شده و انتشار وسيع آنها می‌تواند باعث ايجاد اشکال مختلف بيماری به ويژه در افراد با سيستم ايمنی پايين شود.\nهدف:\nهدف از انجام اين مطالعه، بررسي تنوع آلودگی های قارچی فرصت طلب به ويژه عوامل موكورال (قارچ سياه) در هوای بخش‌های بستری بيماران مبتلا به كرونا بيمارستان امام رضا(ع) در شهر مشهد می‌باشد.\nروش كار:\nدر اين مطالعه به منظور ارزيابي و تعيين تراكم آلاينده های قارچی از دستگاه نمونه بردار SPAR MAX VACUME PUMP ساخت كشور تايوان استفاده گرديد. دبي پمپ نمونه برداری ۲۸l/min/۳ و مدت زمان نمونه برداری ۱۰ دقيقه برای نمونه برداری هوای بيمارستان انتخاب شد. محيط كشت مورد استفاده سابورو دكستروز آگار حاوی كلرآمفنيکل مي باشد .\nدر اين پژوهش برای گرد آوری دادههای مورد نياز، از روش ميدانی استفاده شده است. مطالعه توصيفي حاضر به صورت مقطعي در شهريور – مهر ماه سال ۱۴۰۰ خورشيدی در موج پنجم بيماری كرونا انجام گرديد. جامعه مورد نظر شامل بخش های بستری بيماران كرونا به شرح ذيل مي باشد: كويد1، كويد2، كويد 3،كويد4، ICU1 و ICU2 كه در زمان انجام نمونه برداری، بيمار در اين بخش ها بستری بوده است..لازم به ذكر ا"
      },
      "keywords": "مقاله علمی آموزشی بررسی آلودگی های قارچی به ويژه عوامل موكورال (قارچ سياه) در هوای بخش های بستری بيماران مبتلا به كرونا در شهر مشهد در سال 1400"
    },
    {
      "id": "article-item-15757",
      "section": "academy",
      "url": {
        "fa": "/articles/15757/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: دستورالعمل اجرایی نحوه ضدعفونی ابزار و تجهيزات پزشكی (/articles/15757/)\nخانه\n›\nمقالات\n› دستورالعمل اجرایی نحوه ضدعفونی ابزار و تجهيزات پزشكی\nدستورالعمل اجرایی نحوه ضدعفونی ابزار و تجهيزات پزشكی\nمقاله\n۲ بهمن ۱۴۰۱\nزمان مطالعه: ۶ دقیقه\nاین مقاله توسط سرکارخانم آرزو پورداد،‌زهرا فروغی و منیژه شمس نوشته شده؛ و برای\nدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه\nدر جهان هر ساله صدها میلیون نفر از مردم توسط عفونت های قابل اجتناب مرتبط با مراقبت های بهداشتی درمانی تحت تاثیر قرار می گیرند عوامل تعیین کننده عفونت های مذکور توسط ترکیب پیچیده شامل شکاف موجود در زیر ساخت ها، سازمان دهی و دانش، نقص در رفتار کارکنان مراقبت های بهداشتی و عوامل مرتبط با بیمار تحت تاثیر قرار می گیرند. در این بین ضد عفونی و استریلیزاسیون ابزارهای پزشکی نقش مهمی در پیشگیری, کنترل و یا بروز عفونت های بیمارستانی دارد. جهت جلوگیری از این عفونت‌ها, هدف باید نابودی تمام میکروارگانیسم های زنده باشد .در مواردی که نابودی تمام آنها امکان‌پذیر نباشد باید تعداد میکروارگانیسم‌ها حتی المقدور کاهش داده شود یعنی بار میکروبی وسایل و ابزار مورد استفاده برای بیمار کم شود .عمده ترین عفونت‌های مرتبط با مراقبت های بهداشتی درمانی که به سبب استفاده مجدد از وسایل خطرناک یا ضد عفونی نامناسب پدیدار می شوند شامل عفونت های محل جراحی, هپاتیت B و C،‌ایدز، عفونت های مرتبط با دستگاه ادراری و کاتتر های عروقی و عفونت های مرتبط با ونتیلاتور می باشند .برای پیشگیری از این عفونت‌ها،‌پاکسازی و ضدعفونی از اهمیت بالایی برخوردار است.برای ضدعفونی باید از موارد گندزدا و نحوه گندزدایی آنها اطلاعات کافی بدست آورد.‌از این رو با توجه به اهمیت این کار و ضرورت ضدعفونی تجهیزات بیمارستانی به خصوص در دوران همه گیری کووید ۱۹، دستورالعمل پیش رو جهت راهنمایی کاربران در خصوص نحوه ضدعفونی وسایل و تجهیزات پزشکی در دوران کووید در بخش اورژانس و سایر بخش های بالینی در مرکز آموزشی درمانی الزهرا تدوین شده است .همچنین آشنایی با آلودگی زادیی ملزومات پزشکی، آشنایی پرسنل با نحوه استفاده صحیح ازماده گندزدا،‌تهیه غلطت مناسب از مواد گندزدا و آشنایی"
      },
      "keywords": "مقاله علمی آموزشی دستورالعمل اجرایی نحوه ضدعفونی ابزار و تجهيزات پزشكی"
    },
    {
      "id": "article-item-15766",
      "section": "academy",
      "url": {
        "fa": "/articles/15766/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: بررسی علل ایجاد پریتونیت در بخش دیالیز صفاقی مرکز آموزشی درمانی الزهرا (س) (/articles/15766/)\nخانه\n›\nمقالات\n› بررسی علل ایجاد پریتونیت در بخش دیالیز صفاقی مرکز آموزشی درم…\nبررسی علل ایجاد پریتونیت در بخش دیالیز صفاقی مرکز آموزشی درمانی الزهرا (س)\nمقاله\n۳ بهمن ۱۴۰۱\nزمان مطالعه: ۳ دقیقه\nاین مقاله توسط سرکارخانم آرزو پورداد،‌زهرا فروغی و زهرا بابایی نوشته شده؛ و برای\nدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه\nپریتونیت عبارت است از التهاب صفاق یا بخشی از آن می باشد و به عنوان یکی از اورژانس‌های جراحی عمومی محسوب می‌شود که در صورت عدم تشخیص و درمان به‌موقع مرگ و میر را تا سه برابر افزایش می‌دهد. در پرده صفاق ممکن است بر اثر آلودگی با میکروارگانیسم‌ها، مواد شیمایی محرک یا هر دو آماس بوجود آید.\nبه طور کلی پریتونیت عفونی را به دو گره کلی تقسیم می کنند:\n1) پریتونیت اولیه (خود به خودی یا ایدیوپاتیک) که در آن منشا اصلی عفونت داخل شکم مشخص نیست.\n2) پریتونیت ثانویه که همراه با یک کانون عفونی مشخص در داخل شکم (پارگی آپاندیست و زخم معده و اثنی عشر) می‌باشد.\nبراین اساس و با توجه به اهمیت و افزایش پریتونیت(خصوصاً پریتونیت قارچی)در واحد دیالیز صفاقی مرکز آموزشی درمانی الزهرا از آنجایی که پریتونیت قارچی در مددجویان دیالیز صفاقی قابل درمان مدیکال به تنهایی نبوده و می بایست کاتتر بیمار خارج و بطور کامل از پروسه دیالیز صفاقی خارج شود و در بعضی از بیماران خارج شده از دیالیز صفاقی امکان همودیالیز نیز وجود نداشته و متعاقب آن دچار عوارض شدید و بستری مکرر و مرگ می‌گردند. در این مطالعه به بررسی علل ایجاد پریتونیت در بخش دیالیز صفاقی مرکز آموزشی درمانی الزهرا (س) در طی سال های ۱۴۰۰-۱۳۹۵ پرداخته شد.\nروش بررسی\nاین مطالعه در مرکز آموزشی درمانی الزهرا (س)انجام شد. کارشناسان کنترل عفونت مرکز در مرحله اول با بازدید از واحد دیالیز صفاقی مرکز مواردی مانند رعایت بهداشت دست را در مددجویان, پرسنل و نحوه ضدعفونی تجهیزات و محلول‌ها را مورد بررسی قرار دادند و آموزش‌های مجدد در خصوص رعایت کامل بهداشت دست و سطوح را ارائه کردند.\nدر مرحله بعد آزمایش کشت از محلول دیالیز صفاقی مصرفی مددجویان به عمل آمد که در"
      },
      "keywords": "مقاله علمی آموزشی بررسی علل ایجاد پریتونیت در بخش دیالیز صفاقی مرکز آموزشی درمانی الزهرا (س)"
    },
    {
      "id": "article-item-15774",
      "section": "academy",
      "url": {
        "fa": "/articles/15774/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: نظام مراقبت عفونت های بیمارستانی و پیشگیری و کنترل عفونت های ناشی از ارایه خدمات سلامت (/articles/15774/)\nخانه\n›\nمقالات\n› نظام مراقبت عفونت های بیمارستانی و پیشگیری و کنترل عفونت های…\nنظام مراقبت عفونت های بیمارستانی و پیشگیری و کنترل عفونت های ناشی از ارایه خدمات سلامت\nمقاله\n۴ بهمن ۱۴۰۱\nزمان مطالعه: ۱۵ دقیقه\nمقدمه\nعفونت های مرتبط با خدمات/ مراقبت سلامت مشکلی مشترک در تمام کشورهای دنیا بوده و به عنوان تهدیدی مداوم برای عملکرد موثر و صحیح مراکز ارائه دهنده خدمات سلامت می باشند و می توانند به طور ناخواسته منجر به کاهش کیفیت خدمات سلامت شوند(1). در متون پزشکی گاهی این عفونت ها را عفونت های اکتسابی از بیمارستان Hospital Aquired infection (HAI) می نامند. اما اصطلاح رایج آن عفونت های نوزوکومیال (Nosocomial infections) می باشد. اصطلاح Nosocomial از کلمات یونانیNosos (بیماری) و Komeion (مواظبت) منشاء می گیرد. سازمان جهانی بهداشت تعریف جامع تری از این عفونت ها ارائه کرده و آنها را عفونت های ناشی از مراقبتهای بهداشتی(Health care-associated infection ) می خواند(6). همزمان با افزایش جمعیت، افزایش تعداد مراکز ارائه خدمات/مراقبت های سلامت، افزایش در تنوع خدمات درمانی، افزایش طول عمر و امید به زندگی در سراسر جهان، مشکل عفونت های ناشی از ارائه خدمات / مراقبت سلامت به یک اولویت مهم سلامت تبدیل شده است. بر اساس گزارش سازمان بهداشت جهانی به طور کلی از هر11 نفری که تحت مراقبت سلامت قرار می گیرند، یک نفر به عفونت مبتلا می شود. (1) بطوریکه در کشورهای توسعه یافته 7% و در کشورهای در حال توسعه 10% بیماران حداقل به یک نوع از عفونت های بیمارستانی مبتلا شده و ابتلا به این عفونت ها تقریبا در 10% از مبتلایان به مرگ منجر می شود(2). به طور کلی7/8درصد بیماران بستری شده، به عفونت های بیمارستانی مبتلا می شوند.(4) شیوع عفونت های بیمارستانی در ایران از9/1تا25درصد گزارش شده است (5).عفونت های بیمارستانی، علاوه بر افزایش طول مدت بستری در بیمارستان، افزایش مقاومت های میکروبی، افزایش مرگ و میر و عوارض بیماری ها، منجر به تحمیل بار اقتصادی سنگینی به بیماران و مراکز ارائه دهنده خدمات سلامت می شوند. درصد قابل توجهی از "
      },
      "keywords": "مقاله علمی آموزشی نظام مراقبت عفونت های بیمارستانی و پیشگیری و کنترل عفونت های ناشی از ارایه خدمات سلامت"
    },
    {
      "id": "article-item-15884",
      "section": "academy",
      "url": {
        "fa": "/articles/15884/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: لوله ساکشن (ساکشن تیوب) چیست؟ (/articles/15884/)\nخانه\n›\nمقالات\n› لوله ساکشن (ساکشن تیوب) چیست؟\nلوله ساکشن (ساکشن تیوب) چیست؟\nمقاله\n۲۳ بهمن ۱۴۰۲\nزمان مطالعه: ۱۲ دقیقه\nمقدمه\nساکشن تیوب یا لوله ساکشن\nیک لوله رابط پزشکی قابل انعطاف از جنس پلی وینیل کلراید (PVC) است که برای تخلیه خون و ترشحات از بدن بیمار به\nدستگاه ساکشن\nمتصل می شود.\nلوله ساکشن (ساکشن تیوب) آبادیس\nدر در سه سایز 25(آبی)، 30(طوسی) و 35(مشکی) تولید می شود.\nساختار و عملکرد لوله ساکشن (ساکشن تیوب)\nاجزای تشکیل دهنده لوله ساکشن:\nساکشن تیوب آبادیس\nیک وسیله پزشکی است که با ترکیب دقیق اجزاء مختلف، به تخلیه ترشحات از بدن کمک می‌کند. این وسیله از دو اجزاء اساسی تشکیل شده است:\nلوله ساکشن یا ساکشن تیوب از جنس سیلیکون شفاف و PVC پزشکی\nسر ساکشن یا رابط اتصال به دستگاه (شبیه به قیف و در دو سر لوله موجود است)\nترکیب این دو اجزاء اصلی، یعنی لوله شفاف و سر ساکشن، به تیم درمانی اجازه می‌دهد که به‌طور دقیق و کارآمد ترشحات و مایعات را از بدن خارج کنند. این ساختار با کیفیت، به بهبود وضعیت بیماران در جریان مراقبت‌های پزشکی بسیار کمک می‌کند.\nکاربردهای لوله ساکشن (ساکشن تیوب)\nاستفاده از\nساکشن تیوب\nآبادیس در جراحی ها\nاستفاده از\nساکشن تیوب\nآبادیس در واحد های اورژانسی و حوادث\nاستفاده از\nساکشن تیوب\nآبادیس در مراقبت‌های تنفسی\nاستفاده از\nساکشن تیوب\nآبادیس در دندانپزشکی ها\nاهمیت استفاده از لوله ساکشن (ساکشن تیوب)\nاطمینان از کیفیت مراقبت:\nاستفاده از\nلوله ساکشن\nبا کیفیت آبادیس سبب تخلیه ترشحات و مایعات بدن به بهترین شکل می‌شود که می‌تواند به بهبود سریع‌تر بیمار کمک کند.\nکاهش ریسک عفونت:\nعدم تخلیه ترشحات و مایعات مانند خون، مخاط و ادرار می‌تواند منجر به انباشت و رشد باکتری‌ها و میکروب‌ها شود که با عوارض جانبی مانند عفونت‌ها و تشدید بیماری‌ها همراه است.\nبهبود تنفس و عملکرد قلبی:\nوقتی که مجرای تنفسی یا قلبی با مایعات پر می‌شوند موجب اختلال در عملکرد قلب و ریه می گردد؛ به همین روی تخلیه این مواد از این مجاری با کمک\nلوله ساکشن با کیفیت آبادیس\nمی‌تواند به بهبود تنفس و عملکرد قلبی کمک کند.\nافزایش کا"
      },
      "keywords": "مقاله علمی آموزشی لوله ساکشن (ساکشن تیوب) چیست؟"
    },
    {
      "id": "article-item-15898",
      "section": "academy",
      "url": {
        "fa": "/articles/15898/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: پروتکل جامع فرآیند ضد عفونی با نور فرابنفش UVC (/articles/15898/)\nخانه\n›\nمقالات\n› پروتکل جامع فرآیند ضد عفونی با نور فرابنفش UVC\nپروتکل جامع فرآیند ضد عفونی با نور فرابنفش UVC\nمقاله\n۵ دی ۱۴۰۲\nزمان مطالعه: ۱۸ دقیقه\nاین مقاله توسط جناب آقای هومن سرکان،‌ سید علیرضا ظفر میرمحمدی و محمدحامد ازمیری نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه\nدر حوزه مراقبت‌های بهداشتی مدرن، مبارزه با بیماری‌های عفونی یک چالش مداوم و بزرگ بوده و بیمارستان‌ها بعنوان مراکز درمانی، پیوسته در تلاش برای بهبود شیوه‌های بهداشتی و کاهش خطر عفونت‌های مرتبط می باشند. در طول سال‌های اخیر، فناوری‌های مختلفی برای تقویت پروتکل‌های ضدعفونی توسعه یافته‌اند و یکی از این نوآوری‌های شهرت یافته، سیستم‌های نور فرابنفش (UV) است. اشعه ماوراء بنفش سابقه طولانی در گندزدایی دارد و کاربرد آن در بیمارستان‌ها به طور قابل توجهی تکامل یافته است. مفهوم استفاده از اشعه ماوراء بنفش برای ضدعفونی به اواخر قرن نوزدهم برمی‌گردد، زمانی که دانشمندان خواص میکروب کشی اشعه UV را کشف کردند. در سال 1877، آرتور داونز و توماس پی بلانت مشاهده کردند که نور خورشید یک اثر باکتری‌کش دارد و این کشف پیشگام، پایه و اساس تحقیقات بیشتر در مورد پتانسیل ضد عفونی اشعه UV را ایجاد کرد. کشف اینکه نور UVC با طول موج کوتاه‌تر، به ویژه در محدوده 200 تا 280 نانومتر (nm)، مؤثرترین نور در کشتن میکروارگانیسم‌ها بود، منجر به توسعه سیستم‌های نور UV برای اهداف ضدعفونی شد.\nتکامل سیستم‌های نور\nUV\nدر بیمارستان‌ها:\nاستفاده از سیستم‌های نور فرابنفش در بیمارستان‌ها برای مقاصد ضد عفونی تحول قابل توجهی را ایجاد کرده است. در ابتدا، لامپ های UVC به صورت دستی برای ضدعفونی سطوح و هوا کار می کردند. این سیستم‌ها محدودیت‌هایی مانند عدم توانایی در دسترسی به همه مناطق و خطر قرار گرفتن انسان در معرض اشعه‌های مضر UV را به همراه داشتند .با پیشرفت تکنولوژی، سیستم‌های خودکار نور UV برای رفع این نگرانی‌ها توسعه یافتند.\nلامپ‌های میکروب کش UVC: اولین سیستم‌های UVC خودکار در اوایل قرن بیستم در بیمارستان ها معرفی شدند. این سیستم‌ها ا"
      },
      "keywords": "مقاله علمی آموزشی پروتکل جامع فرآیند ضد عفونی با نور فرابنفش UVC"
    },
    {
      "id": "article-item-16051",
      "section": "academy",
      "url": {
        "fa": "/articles/16051/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: سیستم شستشوی بیمار و ضدعفونی‌کننده تجھیزات با استفاده از سیستم ونتوری (/articles/16051/)\nخانه\n›\nمقالات\n› سیستم شستشوی بیمار و ضدعفونی‌کننده تجھیزات با استفاده از سیس…\nسیستم شستشوی بیمار و ضدعفونی‌کننده تجھیزات با استفاده از سیستم ونتوری\nمقاله\n۵ دی ۱۴۰۲\nزمان مطالعه: ۵ دقیقه\nاین مقاله توسط جناب آقای نامدار جانان نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه\nعفونت‌ھای بیمارستانی یکی از مھم‌ترین علل مرگ و میر و افزایش ھزینه‌ھا محسوب می‌شوند. 25 تا 50 درصد از بیماران بستری در بخش‌ھای مراقبت‌ھای ویژه دچار عفونت بیمارستانی می‌شوند. حدود 30 درصد عفونت‌ھای بیمارستانی را عفونت محل جراحی تشکیل می‌دھد. امروزه با وجود پیشرفت در اقدامات پیشگیرانه، روش‌ھای استریلازیسیون، و داروھای پروفلاکسی، عفونت محل عمل همچنان باعث اقامت طولاتی‌تر، عوارض و مرگ و میر در بیماران می‌گردد. کشف موارد عفونت و گزارش آنھا به تیم جراحی ،قسمت مھمی از استراتژی‌ھای بیماریابی صحیح است. یکی از عوامل مستعدکننده بیمار به عفونت محل عمل، اقامت طولانی دربیمارستان قبل از عمل و کلونازیساسیون باکتری در محیط می‌باشد. حمام بیمار با یک محلول آنتی سپتیک قبل از عمل در کاھش ابتلا به عفونت بی‌تاثیر نمی‌باشد.\nبیان مسئله\nبی گمان یکی از مھمترین حلقه‌ھای سلامت، بھداشت محیط است و علاوه بر نقش پیش درآمدی و پیشگیرانه، جایگاه مھمی درامر درمان دارد. گاھی با وجود حداکثر تلاش درمانی، به‌دلیل عوارض عدم رعایت بھداشت، کل فرایند درمان ناکام می‌ماند. به نظر می‌رسد این رکن مھم بیمارستانی، به قدر کفایت مورد اھتمام قرار نگرفته است و شیوع مقاومت‌ھای دارویی و عفونت‌ھای بیمارستانی و افزایش دوره‌ھای بستری و بالا رفتن ھزینه سلامت در جامعه، از نتایج آن است.\nمحیط بیمارستان نقش مھمی در ایجاد و گسترش عفونت‌ھای بیمارستانی بازی می‌کند. بنابراین به منظور کاھش انتقال عوامل بیماری‌زا از وسایل به محیط اطراف، روش‌ھای کارآمد نظافت و ضدعفونی مورد نیاز است. شستشو با آب و مواد پاک کننده رایج‌ترین روش برای انجام این کار است. 90 درصد میکروارگانیسم ھا در جرم‌ھای قابل مشاھده وجود دارند. ھدف از نظافت روزانه حذف یا کاھش این جرم‌ھا می‌باشد."
      },
      "keywords": "مقاله علمی آموزشی سیستم شستشوی بیمار و ضدعفونی‌کننده تجھیزات با استفاده از سیستم ونتوری"
    },
    {
      "id": "article-item-16135",
      "section": "academy",
      "url": {
        "fa": "/articles/16135/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: آشنایی با اتحادیه‌ها و تشکل‌های تجهیزات پزشکی (/articles/16135/)\nخانه\n›\nمقالات\n› آشنایی با اتحادیه‌ها و تشکل‌های تجهیزات پزشکی\nآشنایی با اتحادیه‌ها و تشکل‌های تجهیزات پزشکی\nمقاله\n۱۱ اردیبهشت ۱۴۰۳\nزمان مطالعه: ۱۹ دقیقه\nهدف این مقاله آشنایی و به‌دست آوردن تصویری از تشکل‌های صنعت تجهیزات پزشکی است؛ که در این مقاله قصد داریم به معرفی برخی از این تشکل‌ها و اتحادیه‌ها بپردازیم.\nاتحادیه تولید کنندگان و صادر کنندگان تجهیزات پزشکی ایران\n(ISOMEE)\nمعرفی اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی\nاتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی\nایران فعالیت خود را از سال 89 آغاز نموده است؛ در حال حاضر بیش از 130 شرکت تجهیزات پزشکی عضو این اتحادیه هستند.\nاعضای هیئت مدیره کنونی این اتحادیه:\nعبدالرضا یعقوب زاده (رئیس هیئت مدیره اتحاديه توليدکنندگان و صادرکنندگان تجهيزات پزشکي ايران و مدیر عامل شرکت پویندگان راه سعادت)، دکتر ساقی باقری نیا (منشی هیئت مدیره اتحاديه توليدکنندگان و صادرکنندگان تجهيزات پزشکي ايران و مدیرعامل شرکت صنایع آزمایشگاهی و داروئی انیسان)، دکتر علی عماری اللهیاری (نایب رئیس دوم اتحاديه توليدکنندگان و صادرکنندگان تجهيزات پزشکي ايران و رئیس هیئت مدیره پویندگان پزشکی پردیس)، مهران رضایی (عضو اصلی هیئت مدیره اتحاديه توليدکنندگان و صادرکنندگان تجهيزات پزشکي ايران)، محمدرضا محمد (خزانه دار)، سعید باغبانی جاوید (منشی)، سید یوسف ابطحی (بازرس اصلی)، حمیدرضا کاویانی (بازرس علی البدل)\nاساسنامه اتحادیه تولیدکنندگان و صادرکنندگان تجهیزات پزشکی\nاهداف اتحادیه تولید‌کنندگان و صادر‌کنندگان تجهیزات پزشکی\nهدف اصلی این اتحادیه ارتقا سطح تولید تجهیزات پزشکی ایرانی، بالابردن کیفیت و رقابت با علم روز دنیا، صادرات به بازارهای جهانی و حمایت از شرکت‌های دانش بنیان می باشد.\nهمچنین از دیگر اهداف این اتحادیه می توان به موارد زیر اشاره کرد:\nبرنامه‌ریزی برای حضور موثر در مراکز مهم سیاستگذاری و تصمیم‌گیری مرتبط با حیطه فعالیت اتحادیه.\nشناسایی و ایجاد فرصت‌های سرمایه‌گذاری، صادراتی و همکاری برای ورود به بازارهای خارجی، رونق صادرات تولیدات اعضای اتحادیه "
      },
      "keywords": "مقاله علمی آموزشی آشنایی با اتحادیه‌ها و تشکل‌های تجهیزات پزشکی"
    },
    {
      "id": "article-item-16170",
      "section": "academy",
      "url": {
        "fa": "/articles/16170/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: الگوی مقاومت آنتی بیوتیکی باکتری‌های جدا شده از عفونت های بیمارستانی (/articles/16170/)\nخانه\n›\nمقالات\n› الگوی مقاومت آنتی بیوتیکی باکتری‌های جدا شده از عفونت های بی…\nالگوی مقاومت آنتی بیوتیکی باکتری‌های جدا شده از عفونت های بیمارستانی\nمقاله\n۶ دی ۱۴۰۲\nزمان مطالعه: ۴ دقیقه\nاین مقاله توسط سرکارخانم دکتر ساره باقری جوشقانی، زهره سادات میرحسینی، سعیده مهماندوست، نسرین شادمهر، لیلا عباسی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه و هدف\nامروزه با پیدایش مقاومت دارویی در میان باکتری‌های بیماری زا،درمان این دسته از بیماری‌های عفونی با مشکلات بسیاری مواجه شده است. به دنبال توسعه‌ی ارگانیسم‌های مقاوم به ترکیبات آنتی بیوتیکی، امروزه شاهد گزارش‌های متعددی مبنی بر شیوع گسترده‌ی آنها در بخش‌های مختلف بیمارستان‌ها هستیم که غالبا به دلیل مصرف داروهای بتالاکتام وسیع الطیف می باشد. بستری شدن طولانی مدت بیماران و استفاده از وسایلی از جمله کاتترهای ادراری و داخل عروقی از دیگر عوامل افزایش الگوی مقاومت دارویی در بیمارستان می‌باشد. عفونت ادراری (Infection Tract Urinary) یا UTI یکی از شایع‌ترین عفونت‌هاي باکتریایی در انسان است که تخمین زده میشود سالانه 150 میلیون نفر به آن مبتلا می شوند. این عفونت دومین علت شایع مراجعه سرپایی با حدود 8/1 میلیون مراجعه به مراکز پزشکی است که بعضی اوقات نیاز به بستری دارد. معمولا UTI در زنان شایع‌تر از مردان است، تقریبا 50 تا% 60 از زنان حداقل یک بار در طول زندگی خود UTI را تجربه می‌کنند و معمولًا در 20 تا% 30 از آن ها عود عفونت رخ میدهد. شایع ترین عاملUTI ، اشرشیا کلی است، اما در عفونت های ادراری اکتسابی از بیمارستان انتروکوک ها و اسیتافیلوکوک‌های کوآگولاز منفی با شیوع بیشتری همراه بوده‌اند. کلبسیلا پنومونیه، استرپتوکوک گروهB، پروتئوس میرابیلیس،سودوموناس ائروژینوزا، انتروباکتر کلواکه و استافیلوکوکوس اورئوس نیز به عنوان عوامل اتیولوژیک UTI شناخته شده اند.\nبه جایگزینی و رشد میکروارگانیسیم‌ها در خون، همراه با علائم بالینی، عفونت خونی (BSI=Infections Bloodstream) گفته می شود،که در صورت عدم درمان با مرگ و میر بالینی همراه خواهد بو"
      },
      "keywords": "مقاله علمی آموزشی الگوی مقاومت آنتی بیوتیکی باکتری‌های جدا شده از عفونت های بیمارستانی"
    },
    {
      "id": "article-item-16173",
      "section": "academy",
      "url": {
        "fa": "/articles/16173/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: اجرا و رعایت توصیه نامه های بهداشتی ارائه خدمات دندانپزشکی در زمان پاندمی کووید ۱۹ (/articles/16173/)\nخانه\n›\nمقالات\n› اجرا و رعایت توصیه نامه های بهداشتی ارائه خدمات دندانپزشکی د…\nاجرا و رعایت توصیه نامه های بهداشتی ارائه خدمات دندانپزشکی در زمان پاندمی کووید ۱۹\nمقاله\n۶ دی ۱۴۰۲\nزمان مطالعه: ۷ دقیقه\nاین مقاله توسط جناب آقای دکتر امیر محمد قانی، مهندس محمد بهرامی، مهندس محمد آقابابایی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nاجرا و رعایت توصیه نامه های بهداشتی ارائه خدمات دندانپزشکی و تامین تجهیزات مورد نیاز در مراکز دندانپزشکی در زمان پاندمی کووید 19\nخلاصه\nبا آغاز شیوع ویروس کرونا در اواخر سال 1398 و باتوجه به این که مراکز دندانپزشکی از نظر خطر شیوع ویروس کرونا و عوارض و مشکلات این ویروس از اهمیت ویژه‌ای برخوردار بودند و با انتشار و ابلاغ توصیه نامه‌های بهداشتی مختلف جهت ارائه خدمات دندانپزشکی در شرایط پاندمی کووید 19 از طرف وزارت بهداشت و با عنایت به اینکه اکثر مراکز دندانپزشکی استان از نظر حداقل استاندارد ها و الزامات ارائه خدمات دندانپزشکی در شرایط پاندمی کووید19 (مطابق با توصیه نامه های بهداشتی ابلاغ شده) دارای برخی کمبود ها و مشکلات بودند، در اواخر سال 1398 و با آغاز شیوع ویروس کووید 19، با همکاری مسئولین و کارشناسان معاونت های درمان، آموزشی و توسعه و همچنین ریاست دانشگاه علوم پزشکی شهرکرد تصمیم به اجرا و فراهم نمودن حداقل الزامات و استاندارد های مرتبط با توصیه نامه‌های بهداشتی ارائه شده از طرف وزارت بهداشت و رفع کمبودها در این زمینه در مراکز ارائه دهنده خدمات دندانپزشکی در سطح استان به ویژه کلینیک و دانشکده دندانپزشکی رسالت شهرکرد و کلینیک دندانپزشکی صدف شهرکرد (مراکز دندانپزشکی دولتی) در کمترین زمان ممکن گرفته شد و در ابتدای سال 1399 ایده و تجربه مذکور اجرایی گردید.\nکلمات کلیدی:\nدندانپزشکی-کووید 19-الزامات-کنترل-پیشگیری\nرویداد یا مسئله\nدر اواخر سال 1398 و با آغاز شیوع ویروس کرونا و با عنایت به اینکه مراکز دندانپزشکی از مهترین مراکز از نظر میزان خطر ابتلا به ویروس کووید 19 و عوارض و مشکلات متعدد پس از آن بودند در سطح دانشگاه علوم پزشکی شهرکرد و ب"
      },
      "keywords": "مقاله علمی آموزشی اجرا و رعایت توصیه نامه های بهداشتی ارائه خدمات دندانپزشکی در زمان پاندمی کووید ۱۹"
    },
    {
      "id": "article-item-16208",
      "section": "academy",
      "url": {
        "fa": "/articles/16208/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فیلترهای متخلخل در صنعت پزشکی (/articles/16208/)\nخانه\n›\nمقالات\n› فیلترهای متخلخل در صنعت پزشکی\nفیلترهای متخلخل در صنعت پزشکی\nمقاله\n۳ خرداد ۱۴۰۳\nزمان مطالعه: ۷ دقیقه\nمقدمه\nفیلتر های متخلخل یا فیلتر‌های زینتر شده (Porous Sinter Filter) در طیف وسیعی از صنایع برای جداسازی گازها و مایعات استفاده می شوند؛ برخی از این صنایع عبارتند از: بیوشیمی، داروسازی، نساجی، مراقبت‌های بهداشتی و حتی خودروها. این فیلترها به گونه‌ای طراحی شده اند که دارای منافذی با اندازه معین باشند تا ذرات آلوده را فیلتر کرده و بقیه را تخلیه نمایند.\nفیلترهای متخلخل یا فیلترهای سینتر شده (Porous Sinter Filter) نوعی فیلتر هستند که از مواد متخلخل ساخته شده‌اند. این فیلترها از طریق فرایند تف جوشی یا سینترینگ (sintering) ساخته می‌شوند که شامل فشرده‌سازی و گرم کردن پودرهای فلزی یا سرامیکی تا دمایی است که ذرات به هم جوش بخورند، بدون اینکه ذوب شوند.\nفیلترهای زینتر شده به دلیل ساختار متخلخلشان، جریان آزاد مایعات یا گازها را امکان‌پذیر می‌سازند در حالی که ذرات معلق را به دام می‌اندازند. این ویژگی‌ها باعث می‌شود که این نوع فیلترها در کاربردهای مختلفی از جمله فیلتراسیون گازها، فیلتراسیون مایعات، صنایع شیمیایی، پزشکی، خودروسازی و هوافضا استفاده شوند.\nمزایای اصلی فیلترهای متخلخل یا فیلترهای سینتر شده (Porous Sinter Filter)\n1.\nدوام و استحکام بالا:\nبه دلیل ساختار محکم و مواد استفاده شده در آنها\n2.\nمقاومت در برابر خوردگی و دماهای بالا:\nبه ویژه اگر از مواد فلزی یا سرامیکی ساخته شده باشند.\n3.\nقابلیت شستشو و استفاده مجدد:\nاین فیلترها می‌توانند شسته و تمیز شوند و به طور مکرر استفاده شوند.\n4.\nکارایی فیلتراسیون بالا:\nتوانایی حذف ذرات بسیار ریز از جریان‌های مایع یا گازی.\nدر کل، فیلترهای زینتر شده به دلیل خواص منحصر به فردشان در بسیاری از صنایع و کاربردهای مختلف محبوبیت زیادی دارند.\nکاربردهای فیلتر متخلخل\nتجهیزات پزشکی:\nدر علوم پزشکی و زیستی، در دستگاه هایی مانند فیلترهای IV، ونتیلاتورها و جلوگیری از آلودگی استفاده می شود.\nحفاظت از محیط زیست:\nاز این فیلترها در سیستم های تصفیه آب و"
      },
      "keywords": "مقاله علمی آموزشی فیلترهای متخلخل در صنعت پزشکی"
    },
    {
      "id": "article-item-16244",
      "section": "academy",
      "url": {
        "fa": "/articles/16244/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: بررسی مشكلات استفاده از وسايل حفاظت فردى در كادر درمانی بيمارستان دكتر مسيح دانشورى (/articles/16244/)\nخانه\n›\nمقالات\n› بررسی مشكلات استفاده از وسايل حفاظت فردى در كادر درمانی بيما…\nبررسی مشكلات استفاده از وسايل حفاظت فردى در كادر درمانی بيمارستان دكتر مسيح دانشورى\nمقاله\n۱۵ دی ۱۴۰۲\nزمان مطالعه: ۱۶ دقیقه\nاین مقاله برای\nیازدهمین کنگره کنترل عفونت\nنوشته و ارسال شده است.\nچكيده\nمقدمه\nدر زمان طغيان بيمارى كوويد۱۹، پرسنل درماني خط مقدم مي بايست از وسايل حفاظتی فردى براى طولانی مدت استفاده نمايند كه موجب بروز مشكلات متعددى براى ايشان گرديدند. اين مطالعه نيز با هدف ”بررسی مشكلات مرتبط با استفاده از وسايل حفاظت فردى در كادر درمانی و نقش آن در اختلال عملكرد مراقبتی درمانی و استفاده نامناسب از وسايل حفاظت فردى پرسنل ” انجام گرديد.\nروش كار\nدر اين مطالعه مقطعی تحليلی اطلاعات دموگرافيک،مدت زمان استفاده از وسايل حفاظت فردى و آسيب هاى پوستی،‌سردرد،‌مشكلات حركتی،‌استرس گرما‌،‌آسيب‌هاى چشمی ناشی از آنها در پرسنل پرستارى خط مقدم با استفاده از يک پرسشنامه محقق ساخته جمع آورى شدند. در ضمن تاثير مشكلات مرتبط با استفاده از وسايل حفاظت فردى بر توانايی انجام كار و استفاده نامناسب و غيرصحيح از وسايل حفاظت فردى نيز بررسی شدند.\nنتايج: ١٩٨ پرسنل پرستارى خط مقدم پر سشنامه را تكميل نموده و اكثر آنها از ماسک N95/FFP3 ، ماسك هاى 3M با فيلتر P100، عينک يا شيلد،گان هاى يكسره (COVERALL) و دستكش استفاده نموده بودند. آسيب هاى پوستی ناشی از ماسک N95/FFP3 و عوارض استرس گرما در اثر استفاده از گان يكسره نيز بعنوان شايعترين مشكلات،گزارش شدند. ۸۸.۶٪ از شركت كنندگان اظهار نمودند كه مشكلات ناشی از استفاده وسايل حفاظت فردى بخصوص عوارض استرس گرما(۶۷.۹٪) و سردرد (۵۸.۹٪) بر توانايی و انجام كار آنها تاثير داشته و ۵۱.۱٪ بيان كردند كه اين مشكلات بخصوص عوارض استرس گرما موجب استفاده نامناسب و غير صحيح آنها از وسايل حفاظت فردى شده است.\nنتيجه گيرى\nشيوع آسيب‌هاى ناشی از پوشيدن وسايل حفاظت فردى در پرسنل درمانی خط مقدم بخصوص با افزايش زمان استفاده از آنها،خيلی بالا می باشد و بر سلامت و تندرستی پرسنل درمانی، ايمنی و بهره ورى محل كار"
      },
      "keywords": "مقاله علمی آموزشی بررسی مشكلات استفاده از وسايل حفاظت فردى در كادر درمانی بيمارستان دكتر مسيح دانشورى"
    },
    {
      "id": "article-item-16273",
      "section": "academy",
      "url": {
        "fa": "/articles/16273/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ارزيابي و تحليل مواجهات شغلی کادر درمانی بيمارستان حجت كوه كمری مرند در 6 ماهه اول 1402 (/articles/16273/)\nخانه\n›\nمقالات\n› ارزيابي و تحليل مواجهات شغلی کادر درمانی بيمارستان حجت كوه ك…\nارزيابي و تحليل مواجهات شغلی کادر درمانی بيمارستان حجت كوه كمری مرند در 6 ماهه اول 1402\nمقاله\n۱۲ دی ۱۴۰۲\nزمان مطالعه: ۵ دقیقه\nاین مقاله توسط سرکار‌خانم رويا ذاكرى، سرکار خانم طيبه رضائی، جناب آقای قنبر گلدوست، جناب آقای علی روكا و سرکارخانم معصومه عابدينی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه\nهرگونه تماس با خون و مايعات بدن افراد از راه‌هايی نظير صدمات ناشی از اجسام نوک تيز مانند سوزن و تيغ جراحی يا تماس مخاطي با قطرات تنفسی و يا پاشيده شدن خون بزاق و ادرار و يا گاز گرفتگی و خراش توسط بيمارانی كه تعادل رفتارى ندارند را مواجهه شغلی (Exposure Occupational) گويند. پرسنل حرفه پزشكی بطور روزمره در معرض ابتلا به عفونت‌هاى ويروسی از جمله هپاتيتB و هپاتيتC و HIV قرار می‌گيرند اجتناب از تماس شغلی با خون اولين راه جلوگيرى از انتقال ويروس‌هاى فوق در پرسنل می‌باشد و همچنين واكسيناسيون هپاتيتB جزء مهمی از پيشگيرى از عفونت HBV پرسنل می‌باشد. انواع مواجهه شغلی كه ممكن است نيروهاى ارائه دهنده خدمات بهداشتی و درمانی را در خطر عفونت با ويروس‌هاى Hepatitis C (HCV)،(HBV) Hepatitis B،يا ويروس نقص ايمنی انسانیHuman Immunodeficiency Virus (HIV) قرار دهد، ممكن است به يكی از سه شكل مواجهه از راه پوست، مواجهه از راه غشاءهاى مخاطی، مواجهه از راه پوست ناسالم حادث شود. تماس با مايعات آلوده بدن يكی ديگر از مواجهات شغلی می‌باشد اين مايعات كه بالقوه ميتوانند عوامل عفونی مهمی همچون HCV،HBV و HIV را از طريق تماس شغلی منتقل كنند، عبارتند از: خون، سرم و پلاسما، تمام مايعات زيستی كه به خون آلوده باشند، مايع منی و ترشحات مهبل (بجز در مورد HCV، بزاق اگر آغشته به خون باشد و كشت‌هاى غليظ شده آزمايشگاهیHIV.)\nبا توجه به گستردگی مواجهات شغلی در سطح جهاني و صرف هزينه‌هاى هنگفت براى درمان و پيگيرى افراد مواجهه يافته لازم است تا جهت پيشگيرى از حوادث شغلی براى كاهش هزينه‌هاى مربوط به آن برنظام سلامت برنامه‌هايی ت"
      },
      "keywords": "مقاله علمی آموزشی ارزيابي و تحليل مواجهات شغلی کادر درمانی بيمارستان حجت كوه كمری مرند در 6 ماهه اول 1402"
    },
    {
      "id": "article-item-16317",
      "section": "academy",
      "url": {
        "fa": "/articles/16317/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: رسیور پزشکی چیست؟ (/articles/16317/)\nخانه\n›\nمقالات\n› رسیور پزشکی چیست؟\nرسیور پزشکی چیست؟\nمقاله\n۱۰ تیر ۱۴۰۳\nزمان مطالعه: ۷ دقیقه\nمقدمه\nدر محیط‌های پزشکی،‌اعم از مراکز درمانی و بیمارستان‌ها،‌دندانپزشکی‌ها و خانه سالمندان رسیور پزشکی نقش حیاتی و کاربردی دارد. از\nرسیور پزشکی آبادیس\nجهت نگهداری از تجهیزات پزشکی و جراحی مانند پنس و قیچی و نگهداری نمونه‌های به دست آمده،‌ترشحات جمع آوری شده از بیماران و شست‌و‌شو یا ضدعفونی کننده ابزار جراحی استفاده می‌شود.\nدر این مقاله به بررسی\nرسیور پزشکی\n،طراحی، کاربردها و اهمیت آن در مراقبت‌های بهداشتی پرداخته شده است.\nرسیور پزشکی (\nKidney Dish, Emesis Basin) چیست؟\nرسیور پزشکی، که در برخی موارد به عنوان ظرف استفراغ (Emesis Basin) هم شناخته می‌شود، یک ظرف کم عمق و به شکل کلیه است که اساساً برای نگهداری و جمع‌آوری مایعات، بافت‌ها یا وسایل پزشکی در طول روندهای پزشکی استفاده می‌شود. این ظرف نام خود (Kidney Dish) را از شباهت شکلی آن با کلیه انسان گرفته است.\nرسیور پزشکی به عنوان ظرفی برای استفراغ یا ترشحات دهانی بیماران طراحی شده است؛ و همچنین برای نگهداری و حمل ابزار جراحی و پزشکی، پانسمان‌های کثیف و سایر زباله‌های پزشکی و برای شستشو وسایل پزشکی در طی جراحی استفاده می شود.\nدر گذشته، رسیور پزشکی از جنس فولاد ضد زنگ مانند استیل ساخته می‌شد؛‌ و در اوایل قرن بیستم رسیور پزشکی معمولا از آهن لعابی ساخته می شد. اما امروزه\nرسیورهای پزشکی آبادیس\nاغلب از پلاستیک های مقاوم ساخته می‌شوند و جایگزین رسیور پزشکی چندبار مصرف شد؛ تا از نظر استفاده، تمیز کردن و دور انداختن آسان‌تر باشند.\nمحصولات یکبار مصرف آبادیس\nدر صنعت پزشکی می‌توانند انتقال پاتوژن‌ها و عوامل بیماری‌زا را به صورت چشمگیری کاهش دهند.\nسالانه بیش از ۱۰ میلیون\nرسیور پزشکی یکبار مصرف\nدر بیمارستان‌ها و مراکز درمانی مورد استفاده قرار می‌گیرد.\nرسیور های پزشکی چندبارمصرف که از جنس فولاد ضد زنگ هستند؛ قابلیت ضدعفونی و اتوکلاو دارند و برای ضدعفونی ابزارهای جراحی و جمع‌آوری ترشحات بیماران قابل استفاده هستند.\nرسیورهای پزشکی یکبارمصرف آبادیس\nکه ا"
      },
      "keywords": "مقاله علمی آموزشی رسیور پزشکی چیست؟"
    },
    {
      "id": "article-item-16340",
      "section": "academy",
      "url": {
        "fa": "/articles/16340/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: حذف آنتی‌بیوتیک ونکومایسین با استفاده از روش فتوکاتالیستی (/articles/16340/)\nخانه\n›\nمقالات\n› حذف آنتی‌بیوتیک ونکومایسین با استفاده از روش فتوکاتالیستی\nحذف آنتی‌بیوتیک ونکومایسین با استفاده از روش فتوکاتالیستی\nمقاله\n۱۴ دی ۱۴۰۲\nزمان مطالعه: ۱۵ دقیقه\nاین مقاله توسط سرکار‌خانم فاطمه دهقانی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nخلاصه\nآنتی‌بیوتیک‌ها در آب‌های سطحی، زیرزمینی،‌تصفیه خانه‌های فاضلاب و حتی آب آشامیدنی شناسایی شده اند. یکی از رایج ترین روش های از بین بردن آنتی‌بیوتیک‌ها در محیط‌های آبی، اکسیداسیون پیشرفته است. بنابراین،‌مطالعه حاضر با هدف ارزیابی تجزیه وانکومایسین توسط دی اکسید تیتانیوم( TiO2) – کلینوپتیلولیت و بهینه‌سازی آن با استفاده از طرح مرکب مرکزی (CCD) انجام شد. وانکومایسین از طریق کروماتوگرافی مایع با کارایی بالا اندازه گیری شد.علاوه بر این، روش سطح پاسخ (RSM) برای بررسی رابطه بین تخریب وانکومایسین و متغیرهای مستقل از جمله pH، غلظت وانکومایسین، غلظت کاتالیست، دما و زمان استفاده شد. اعتبار و کفایت مدل با آمارهای مربوطه تایید شد (ضریب همبستگی 0.98 = 2 R). راندمان تخریب وانکومایسین در شرایط بهینه 97% بود(pH معادل 5، غلظت وانکومایسین معادل 30 میلی گرم در لیتر، محتوای TiO2-کلینوپتیلولیت معادل 50.2 میلی گرم در راکتور 250 میلی لیتر، دما معادل 32.24 درجه سانتیگراد، و زمان واکنش معادل 50.9 دقیقه). نتایج نشان داد که استفاده از کاتالیست دی اکسید تیتانیوم( TiO2 ) – کلینوپتیلولیت می تواند خواص فوتوکاتالیستی را افزایش و میزان تخریب ونکومایسین قابل قبولی ایجاد نماید.\nکلمات کلیدی:\nتجزیه آنتی بیوتیک، ونکومایسین، کلینوپتیلولیت، دی اکسید تیتانیوم، طراحی مرکب مرکزی\nمقدمه\nاستفاده از آنتی‌بیوتیک‌ها به طور قابل توجهی در سراسر جهان افزایش یافته است. Bayan و همکاران توضیح داد که استفاده از آنتی‌بیوتیک‌ها به دنبال بیماری کروناویروس( 19-COVID) افزایش یافته است. این مواد از مسیرهای مختلفی مانند فاضلاب صنایع داروسازی، فاضلاب بیمارستانی و فضولات انسان و حیوان وارد محیط می شوند. تصفیه خانه‌های فاضلاب به عنوان منبع اصلی ورود آنتی‌بیوتیک‌ها ب"
      },
      "keywords": "مقاله علمی آموزشی حذف آنتی‌بیوتیک ونکومایسین با استفاده از روش فتوکاتالیستی"
    },
    {
      "id": "article-item-16394",
      "section": "academy",
      "url": {
        "fa": "/articles/16394/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کلاس خطر تجهیزات پزشکی چیست ؟ (/articles/16394/)\nخانه\n›\nمقالات\n› کلاس خطر تجهیزات پزشکی چیست ؟\nکلاس خطر تجهیزات پزشکی چیست ؟\nمقاله\n۲۸ تیر ۱۴۰۳\nزمان مطالعه: ۵ دقیقه\nمقدمه\nتجهیزات پزشکی براساس میزان خطر، ریسک، اهمیت محصول و همچنین میزان تماس آن با بدن انسان طبقه بندی می شوند؛ در سال ۱۹۷۶ قانون فدرال مصوب سازمان غذا و دارو آمریکا (FDA)، سیستم کلاس بندی تجهیزات پزشکی مبتنی بر میزان خطر دستگاه‌های پزشکی ( کلاس خطر دستگاه‌های پزشکی ) ایجاد گردید. در این سیستم هر دستگاه بر اساس سطح کنترل لازم برای اطمینان از ایمنی و اثربخشی آن، به یکی از چهار کلاس اختصاص داده می‌شوند: کلاس A، کلاس B، کلاس C و کلاسD. در این مقاله به بررسی و طبقه بندی تجهیزات پزشکی بر اساس ریسک آن‌ها می‌پردازدیم.\nانواع کلاس خطر تجهیزات پزشکی عبارتند از:\nکلاس I (خطر کم) یا A : کنترل های عمومی\nکلاس II (خطر کم تا متوسط) یا B : کنترل های عمومی و کنترل های ویژه\nکلاس III (خطر متوسط تا زیاد) یا C : کنترل‌های عمومی و تأیید پیش از بازار (PMA)\nکلاس IV (خطر زیاد) یا D : کنترل‌های عمومی و تأیید پیش از بازار (PMA)\nکلاس خطر A:\nاین کلاس خطر مربوط به تجهیزات پزشکی است که غیر تهاجمی بوده و با بافت های داخلی بدن انسان در ارتباط نیستند؛ مانند پانسمان های زخم، چسب زخم، بطری های جمع اوری ادرار، جوراب واریس، تخت بیمارستانی، الکترود‌های غیرتهاجمی، تجهیزات ام.آر.آی و سونوگرافی، نازال کانولا، ماسک اکسیژن دریل ها و اره های جراحی که به صورت دستی کار می‌کنند و وسایل تنقیه از جمله تجهیزات پزشکی کلاس خطر A به شمار می آید. لازم به ذکر است ۴۷ درصد از تجهیزات پزشکی در این دسته قرار می‌گیرند و ۹۵ درصد آنها از فرآیند نظارتی معاف هستند.\nکلاس خطر B\n: در صورتی که تجهیزات پزشکی کلاس خطر A استریل شده باشند در گروه کلاس خطر B قرار می گیرد. مثل سرنگ استریل، پانسمان استریل، ویلچر برقی، برخی از کیت های تست بارداری.\n۴۳ درصد از تجهیزات پزشکی در کلاس B قرار می گیرند.\nکلاس خطر C:\nدر این کلاس تجهیزاتی قرار دارند که جان بیمار وابسته به عملکرد درست آنها است و این وسایل تاثیر بسیار زیادی بر روی تشخیص، کنترل و ی"
      },
      "keywords": "مقاله علمی آموزشی کلاس خطر تجهیزات پزشکی چیست ؟"
    },
    {
      "id": "article-item-16419",
      "section": "academy",
      "url": {
        "fa": "/articles/16419/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: بررسی فراوانی پنومونی ناشی از ونتیلاتور به تفکیک نوع میکروارگانیسم در بخش‌های مراقبت‌های ویژه مرکز آموزشی درمانی شهید باهنر کرمان (/articles/16419/)\nخانه\n›\nمقالات\n› بررسی فراوانی پنومونی ناشی از ونتیلاتور به تفکیک نوع میکروار…\nبررسی فراوانی پنومونی ناشی از ونتیلاتور به تفکیک نوع میکروارگانیسم در بخش‌های مراقبت‌های ویژه مرکز آموزشی درمانی شهید باهنر کرمان\nمقاله\n۲۲ دی ۱۴۰۲\nزمان مطالعه: ۷ دقیقه\nاین مقاله توسط سرکار‌خانم الهام حاجی پور، جناب آقای نادر اسکندری، سرکار‌خانم نجمه شهسواری، سرکار‌خانم گیتی افشاری پور سرکارخانم اسماء حاج علیزاده و جمیله عسکری نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nچکیده\nزمینه و هدف\nعفونت‌های بیمارستانی به عنوان یکی از عوامل مهم در افزایش موربیدیتی و مورتالیتی بیماران بستری در بیمارستان خصوصا بخش مراقبت‌های ویژه به حساب می‌آیند. پنومونی وابسته به ونتیلاتور (VAP) در بین عفونت‌های بیمارستانی در بخش مراقبت ویژه از اهمیت بالایی برخوردار است اولین گام در کنترل و درمان این عفونت‌ها، شناسایی باکتری‌های ایجادکننده این عفونت‌ها می‌باشد. این امر می‌تواند به برنامه‌ریزی جهت پیشگیری و کاهش عفونت‌ها کمک کند.\nمواد و روش ها\nاین مطالعه توصیفی تحلیلی در بازه زمانی 6 ماهه ابتدای سال 1402 در بخش‌های ویژه مرکز آموزشی درمانی شهید باهنر کرمان انجام شد. از بیماران بستری تحت ونتیلاتور با علائم پنومونی کشت مینی بال ارسال شد و نتایج با استفاده از سیستم HIS و سامانه INIS و نرم افزار SPSS مورد بررسی قرار گرفت.\nیافته‌ها\nاز ۳۷۱ کشت مینی بال ارسالی، ۲۷۳ کشت مثبت گزارش شد که در بین سایر عفونت‌های شناسایی شده در این بازه زمانی میزان VAP بیشترین بود (۶۵.۵۶ درصد کل عفونت‌ها). تست‌های آزمایشگاهی به منظور شناسایی میکروارگانیسم‌ها مشخص کرد که به ترتیب کلبسیلا ۳۹.۶۶ درصد، آسینتوباکتر ۲۸.۵ درصد ،و سودومونا ۱۶.۲ درصد عامل ایجاد VAP بوده اند.\nبحث و نتیجه‌گیری\nیافته‌ها نشان می‌دهد که عامل ۸۴.۳۶ درصد پنومونی ناشی از ونتیلاتور در بخش‌های ویژه این مرکز درمانی، سه میکروارگانیسم کلبسیلا، آسینتوباکتر و سودومونا می‌باشند .شناسایی میکروارگانیسم‌ها اولین قدم جهت برنامه‌ریزی برای درمان، اقدامات پیشگیرانه و کنترل عفونت می باشد"
      },
      "keywords": "مقاله علمی آموزشی بررسی فراوانی پنومونی ناشی از ونتیلاتور به تفکیک نوع میکروارگانیسم در بخش‌های مراقبت‌های ویژه مرکز آموزشی درمانی شهید باهنر کرمان"
    },
    {
      "id": "article-item-16427",
      "section": "academy",
      "url": {
        "fa": "/articles/16427/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: میزان دانش مراقبت در پیشگیری و کنترل پنومونی ناشی از ونتیلاتور پرستاران ICU مراکز آموزشی درمانی و بیمارستان‌های گیلان در سال 1402 (/articles/16427/)\nخانه\n›\nمقالات\n› میزان دانش مراقبت در پیشگیری و کنترل پنومونی ناشی از ونتیلات…\nمیزان دانش مراقبت در پیشگیری و کنترل پنومونی ناشی از ونتیلاتور پرستاران ICU مراکز آموزشی درمانی و بیمارستان‌های گیلان در سال 1402\nمقاله\n۲۲ دی ۱۴۰۲\nزمان مطالعه: ۵ دقیقه\nمیزان دانش مراقبت بسته ای در پیشگیری و کنترل پنومونی ناشی از ونتیلاتور (\nVAP\n) پرستاران شاغل در بخش های مراقبت ویژه مراکز آموزشی درمانی و بیمارستان های تابعه دانشگاه علوم پزشکی گیلان در سال\n1402\nاین مقاله توسط سرکار‌خانم‌‌ها ماندانا جوانک، زهرا قیداری، طاهره خلخالی، مرضیه جعفرزاده و رقیه عاقبتی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه\nپنومونی بیمارستانی با حدود 30% نرخ مورتالیتی خام ،یکی از علل اصلی مرگ و میر ناشی از عفونت‌های بیمارستانی است. پنومونی ناشی از ونتیلاتور (VAP) به طور خاص به پنومونی باکتریایی بیمارستانی اشاره دارد که در بیمارانی که تهویه مکانیکی دریافت می‌کنند، ایجاد شده است. بین 5 تا 15 درصد از بیماران بستری در بیمارستان در طول پذیرش در بخش مراقبت های ویژه (ICU) دچار عفونت می‌شوند. احتمال ابتلا به عفونت‌های بیمارستانی در بیماران آی‌سی‌یو ۵ تا ۱۰ برابر بیشتر از بیماران بستری است و تقریباً ۸۶ درصد از پنومونی مرتبط با بیمارستان، با تهویه مکانیکی مرتبط است. بنابراین پیشگیری از پنومونی ناشی از ونتیلاتور (VAP)، که با نرخ بالای عوارض، مرگ و میر، طول مدت اقامت و هزینه های بیمارستانی همراه است، یک چالش بالینی بزرگ در میان بیماران مراقبت‌های ویژه محسوب می شود. اجرای راهبردهای مراقبت بسته ای در بیماران تحت تهویه مکانیکی در بخش ICU بطور گسترده مورد حمایت قرار گرفته و با کاهش خطر پنومونی ناشی از ونتیلاتور (VAP) همراه است. هدف مراقبت بسته‌ای بهبود پیامد‌های بالینی از طریق تسهیل و ترویج تغییرات در مراقبت از بیمار و تشویق به رعایت دستورالعمل‌هاست. مطالعات بسیاری کاهش میزان VAP را از طریق مداخلات مراقبت بسته‌ای گزارش نموده‌اند. نتایج بهبود یافته باعث کوتاه شدن مدت اقامت بیمار در ICU، بستری شدن در بیمارستان "
      },
      "keywords": "مقاله علمی آموزشی میزان دانش مراقبت در پیشگیری و کنترل پنومونی ناشی از ونتیلاتور پرستاران ICU مراکز آموزشی درمانی و بیمارستان‌های گیلان در سال 1402"
    },
    {
      "id": "article-item-16430",
      "section": "academy",
      "url": {
        "fa": "/articles/16430/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: رسانه ها در صنعت سلامت، دارو و تجهیزات پزشکی (/articles/16430/)\nخانه\n›\nمقالات\n› رسانه ها در صنعت سلامت، دارو و تجهیزات پزشکی\nرسانه ها در صنعت سلامت، دارو و تجهیزات پزشکی\nمقاله\n۲۵ تیر ۱۴۰۳\nزمان مطالعه: ۱۷ دقیقه\nمقدمه\nدر دنیای امروز، رسانه‌ها نقش حیاتی در تمامی صنایع و همچنین صنعت سلامت، دارو و تجهیزات پزشکی ایفا می‌کنند. این نقش شامل طیف گسترده‌ای از فعالیت‌ها است که از اطلاع‌رسانی و آموزش عمومی تا تبلیغات و بازاریابی تخصصی را در بر می‌گیرد. رسانه‌ها به عنوان پل ارتباطی بین متخصصان سلامت، تولیدکنندگان دارو و تجهیزات پزشکی و عموم مردم عمل می‌کنند و اطلاعات به‌روز و دقیقی را در اختیار مخاطبان قرار می‌دهند.\nتاثیر رسانه‌ها در این صنعت به حدی است که می‌توان گفت بدون حضور آن‌ها، ارتباط مؤثری بین اجزای مختلف این اکوسیستم پیچیده برقرار نخواهد شد. از طریق رسانه‌ها، اطلاعات حیاتی مانند معرفی محصولات جدید، نتایج تحقیقات علمی، توصیه‌های بهداشتی و تغییرات مقرراتی به سرعت به دست مخاطبان می‌رسد. همچنین، رسانه‌ها بستری برای تبادل نظر و تجربیات میان حرفه‌ای‌های این حوزه فراهم می‌کنند که منجر به ارتقای کیفیت خدمات و محصولات می‌شود.\nرسانه‌های مختلف از جمله مجلات تخصصی، سایت‌های خبری، شبکه‌های اجتماعی و تلویزیون، هر یک با ویژگی‌ها و مزایای خاص خود، به توسعه و پیشرفت این صنعت کمک می‌کنند. بررسی نقش و تأثیرات این رسانه‌ها نه تنها به شناخت بهتر از عملکرد آنها منجر می‌شود، بلکه به تبیین راهکارهای مؤثر برای بهبود ارتباطات و افزایش آگاهی عمومی کمک می‌کند.\nدر این مقاله، به معرفی چندین رسانه فعال در صنعت سلامت، دارو و تجهیزات پزشکی ایران خواهیم پرداخت.\nشبکه سلامت سیما\nشبکه سلامت\n، یک شبکه تخصصی در حوزه سلامت است؛ که در سال ۱۳۹۱ با پخش آزمایشی فعالیت خود را شروع کرد و سپس به صورت رسمی مطالب و محتوای خود را در ۴ محور «سلامت جسم»، «سلامت روان»، «سلامت اجتماعی» و «سلامت معنوی» به صورت ۲۴ ساعته پخش می‌نماید. هدف اصلی شبکه ارتقای سلامت جامعه و افزایش آگاهی افراد جامعه در حوزه سلامت است.\nمدیریت این شبکه بر عهده دکتر محمدمهدی قاسمی، رئیس شورای سیاست‌گذاری سلامت سازمان "
      },
      "keywords": "مقاله علمی آموزشی رسانه ها در صنعت سلامت، دارو و تجهیزات پزشکی"
    },
    {
      "id": "article-item-16437",
      "section": "academy",
      "url": {
        "fa": "/articles/16437/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: پودر جاذب در صنعت تجهیزات پزشکی (/articles/16437/)\nخانه\n›\nمقالات\n› پودر جاذب در صنعت تجهیزات پزشکی\nپودر جاذب در صنعت تجهیزات پزشکی\nمقاله\n۳۱ تیر ۱۴۰۳\nزمان مطالعه: ۷ دقیقه\nمقدمه\nپودر جاذب (SAP) ماده‌ای است که قابلیت جذب و نگهداری مقادیر زیادی از مایعات را داراست. این مواد عمدتاً به شکل شکر پودر یا ذرات ریز هستند و می‌توانند مایعات را به سرعت جذب کرده و آنها را درون ساختار خود نگه دارند. پودرهای جاذب در طیف گسترده‌ای از صنایع، مانند کشاورزی، بسته بندی مواد غذایی، ساختمان‌سازی و بتن‌سازی، استخراج نفت و به ویژه در صنعت پزشکی، به کار می‌روند. پودرهای جاذب به عنوان یکی از اجزای حیاتی در تولید بسیاری از محصولات پزشکی شناخته می‌شوند. این مواد به دلیل توانایی بالا در جذب مایعات، نقش مهمی در مدیریت و کنترل رطوبت در محصولات بهداشتی و درمانی ایفا می‌کنند؛ از پوشک‌های بچه و نوارهای بهداشتی گرفته تا پانسمان‌های پیشرفته و حین جراحی از پودر جاذب استفاده می شود. با توجه به اهمیت بالای این مواد در بهداشت و درمان، درک دقیق‌تر از انواع مختلف پودرهای جاذب، ویژگی‌ها و کاربردهای آن‌ها ضروری به نظر می‌رسد. در این مقاله به بررسی پودر جاذب، ویژگی‌ها، کاربرد در صنعت پزشکی، مزایا و چالش‌های مرتبط با آن‌ها خواهیم پرداخت.\nپودر جاذب چیست؟\nدر دهه ۱۹۶۰، دانشمندان به دنبال موادی بودند که بتوانند آب را به طور مؤثر جذب کرده و نگه دارند. در این دوره، وزارت کشاورزی ایالات متحده آمریکا (USDA) نخستین تحقیقات را در زمینه توسعه پلیمرهای سوپرجاذب آغاز کرد. پودر جاذب برای اولین بار در دهه ۱۹۶۰ میلادی در امریکا برای مصرف در کشاورزی به عنوان یک ماده برای افزایش ظرفیت جذب آب در خاک و زمان آبیاری استفاده شد.\nدر دهه ۱۹۷۰ میلادی سوپرجاذب ها برای نخستین بار وارد صنعت بهداشتی شدند و در پوشک‌های یکبار مصرف کودکان مورد استفاده قرار گرفتند.\nدر دهه ۱۹۸۰، استفاده از پلیمرهای سوپرجاذب گسترش یافت و در صنایع دیگری مانند محصولات بهداشتی زنانه و محصولات پزشکی راه پیدا کرد. این دهه شاهد بهبود فناوری‌های تولید و افزایش ظرفیت جذب پلیمرهای سوپرجاذب بود.\nپلیمرهای سوپرجاذب (SAP:Super Abs"
      },
      "keywords": "مقاله علمی آموزشی پودر جاذب در صنعت تجهیزات پزشکی"
    },
    {
      "id": "article-item-16445",
      "section": "academy",
      "url": {
        "fa": "/articles/16445/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: مديريت پسماند هاى عفونی بيمارستان (/articles/16445/)\nخانه\n›\nمقالات\n› مديريت پسماند هاى عفونی بيمارستان\nمديريت پسماند هاى عفونی بيمارستان\nمقاله\n۱۸ دی ۱۴۰۲\nزمان مطالعه: ۱۵ دقیقه\nاین مقاله توسط سرکارخانم دكتر منصوره ابوفاضلی، جناب آقای نيمارضاعلی و سرکارخانم نيلوفررضاعلی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nچكيده\nپسماندهاى بيمارستانی، زائداتی هستند كه در نتيجه فعاليت‌هاى پزشكی، آزمايشگاهی، پرستارى، دندانپزشكی، دارویی و ساير فعاليت‌هاى مشابه در بيمارستان‌ها و ديگر مراكز درمانی و همچنين در مراكز تحقيقاتی مربوطه توليد می‌شود. زائـدات بيمارستانی ويژگی‌هاى خاصی نسبت به ساير موادزائد و زباله‌هاى شهرى دارد، در عين حال، بايد بيمارستان‌ها را از مؤسسـات نادرى به حساب آورد كه در آنها از موادشيميایی به مقدار وسيع و متنوعی اسـتفاده مي‌شود. سـازمان بهداشت جهانی (WHO)، پسماندهاى خطرناک را به ٩ دسته شامل زباله هاى عفونی، زباله‌هاى پاتولوژى و آسيب شناسی، اجسام نوك تيز، زباله هاى دارویی، زباله هاى ناشی از درمان سرطان يا ژنوتوكسيک، زباله هاى شيميایی، زباله‌هاى حاوى مقدار زياد فلزات سنگين، كپسول‌هاى فشار و زباله هاى راديواكتيو تقسيم می‌كند. براساس برآورد انجام شده در بيمارستان‌ها، بيش از ٦٣٠ نوع مواد شيميایی مختلف استفاده می‌شود كه ٣٠٠ نوع غيرسمی و ۳۰ نوع آن سمی و خطرناک و حدود ٣٠٠ نوع آن كم خطر هستند. اغلب اين مواد، آلوده به ذرات عفونی بوده و منبع بيماری‌هاى خونی همچون هپاتيت، HIV و… هستند. تفكيک زباله‌هاى عفونی از غيرعفونی نه تنها باعث حفظ محيط زيست خواهد شد، بلكه از انتقال آلودگی و انتشار آن در سـطح شهر توسط افراد سودجو جلوگيرى می‌نمايد و احتمال آلودگی پرسنل پرستارى و خدماتی را كاهش می‌دهد. عدم تفكيک به موقع زباله‌هاى عفونی دلايل متعددى دارد، يكی از اين عوامل، ضعف آموزش خدمات و پرسنل مربوطه، پرستاران و كمبود نيروى آگاه جهت تجهيزات و دستگاه‌هاى به روز از ديگر عوامل مؤثر در اين مسئله است ،نامناسب بودن روش‌هاى جمع آورى زباله هاى مراكز درمانی و نامناسب بودن روش انتقال زباله‌ها نيز در اين مسئله تأثير به سزایی دارد. مراحـل م"
      },
      "keywords": "مقاله علمی آموزشی مديريت پسماند هاى عفونی بيمارستان"
    },
    {
      "id": "article-item-16452",
      "section": "academy",
      "url": {
        "fa": "/articles/16452/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: طراحی و اجرای دستورالعمل مدیریت مصرف ونکومایسین در بخش ارتوپدی (/articles/16452/)\nخانه\n›\nمقالات\n› طراحی و اجرای دستورالعمل مدیریت مصرف ونکومایسین در بخش ارتوپ…\nطراحی و اجرای دستورالعمل مدیریت مصرف ونکومایسین در بخش ارتوپدی\nمقاله\n۹ دی ۱۴۰۲\nزمان مطالعه: ۱۱ دقیقه\nاین مقاله توسط سرکار‌خانم رویا توکلی کرمانی و راضیه غفوری نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nخلاصه\nمقدمه\nمقاومت ضد میکروبی (AMR) در قرن بیست و یکم به یک اورژانس جهانی تبدیل شده است.سازمان جهانی بهداشت AMR (WHO) را به عنوان یکی از ده چالش جهانی بهداشت عمومی که بشریت با آن مواجه است به رسمیت شناخته است و افزایش پاتوژن های مقاوم به دارو را در درجه اول به سوء استفاده و استفاده بیش از حد از داروهای ضد میکروبی نسبت می دهد. مصرف بی رویه آنتی بیوتیک ها یکی از چالش های اساسی در این زمینه است. یکی از راهکارها مدیریت مصرف آنتی بیوتیک ها طبق دستورالعمل می‌باشد. لذا این مطالعه با هدف مدیریت مصرف ونکومایسین در بخش ارتوپدی انجام شده است.\nروش\nمطالعه حاضر به روش اقدام پژوهی انجام شد. در فاز اول مقدار مصرف ماهیانه بخش مشخص شد .سپس در تحلیل اولیه با شرکت ذینفعان انجام شد. سپس با مرور متون و پنل متخصصین (ارتوپدی، عفونی و فارماکولوژی) راهنمای مصرف ونکومایسین در بیماران ارتوپدی تدوین شد. راهنمای مصرف به دستیاران و پزشکان بخش ارتوپدی آموزش داده شد و ونکومایسین طبق دستورالعمل جهت بیماران نسخه می شد. پس از سه ماه از اجرای دستورالعمل، مصرف ونکومایسین در بخش ارتوپدی ارزیابی و مقایسه شد.\nیافته ها\nدر فصل بهار ۱۴۰۲ تعداد ونکومایسین نسخه شده ۲۷۷۲ ویال برای ۱۸۸ نفر از بیماران بستری، و در فصل تابستان ۱۴۰۲ تعداد ونکومایسین نسخه شده ۲۱۶۸ ویال برای ۱۳۹ نفر از بیماران بستری ، تجویز گردید .نتایج حاکی از کاهش مقدار مصرف ونکومایسین در بخش ارتوپدی می باشد. بروز عفونت بعد از جراحی در زمان اجرای برنامه مدیریت مصرف ونکومایسین به صورت ماهیانه بررسی شد و تفاوت معنی دار در بروز عفونت بعد از جراحی مشاهده نشد(۰.۰۵<P).\nنتیجه\nنتایج پژوهش نشان می دهد که دستورالعمل تدوین شده جهت مدیریت مصرف ونکومایسین و اجرای آن می تواند "
      },
      "keywords": "مقاله علمی آموزشی طراحی و اجرای دستورالعمل مدیریت مصرف ونکومایسین در بخش ارتوپدی"
    },
    {
      "id": "article-item-16714",
      "section": "academy",
      "url": {
        "fa": "/articles/16714/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فیلم PVA در صنعت تجهیزات پزشکی (/articles/16714/)\nخانه\n›\nمقالات\n› فیلم PVA در صنعت تجهیزات پزشکی\nفیلم PVA در صنعت تجهیزات پزشکی\nمقاله\n۱۰ مرداد ۱۴۰۳\nزمان مطالعه: ۸ دقیقه\nمقدمه\nفیلم پلی‌وینیل الکل (PVA) به عنوان یک ماده پیشرفته که به دلیل ویژگی‌های قابل توجهی مانند حلالیت در آب و تجزیه‌پذیری در صنایع مختلف مورد توجه قرار گرفته است. این فیلم ابتدا برای کاربردهای صنعتی استفاده می‌شد، اما امروزه در صنایع گوناگونی مانند بسته‌بندی، کشاورزی، نساجی و به‌ویژه حوزه پزشکی جایگاه ویژه‌ای پیدا کرده است.\nبا افزایش تقاضای جهانی برای موادی که هم عملکرد بالا و هم پایداری محیطی دارند، فیلم PVA به عنوان یک راه‌حل چندمنظوره و سازگار با محیط زیست یاد می‌شود. این مقاله به بررسی ویژگی‌های منحصربه‌فرد فیلم PVA و کاربردهای متنوع آن به ویژه در صنعت پزشکی و تجهیزات پزشکی می‌پردازد.\nتاریخچه فیلم PVA\nپلی‌وینیل الکل (PVA) برای اولین بار در اوایل قرن بیستم توسط شیمی‌دانان آلمانی زمانیکه که به دنبال تولید پلیمرهای مصنوعی با خواص منحصر به فرد بودند؛ استفاده و کشف شد. تحقیقات اولیه بر روی تولید یک پلیمر محلول در آب که می‌تواند در صنایع نساجی و چسب‌ها استفاده شود، متمرکز بود. با گذشت زمان و پیشرفت دانش شیمی پلیمر، PVA به طور مداوم تصفیه و به فرم فیلم توسعه یافت. این فیلم به سرعت به دلیل ویژگی‌های منحصر به فرد خود، مانند توانایی حل شدن در آب و مقاومت بالا مورد توجه قرار گرفت. تا اواسط قرن بیستم، فیلم PVA در کاربردهای صنعتی مختلف به کار گرفته شد و زمینه را برای پذیرش گسترده آن در بخش‌های متعدد فراهم کرد.\nتحقیقات اولیه درباره فیلم PVA عمدتاً بر روی پتانسیل آن به عنوان ماده‌ای محلول در آب برای استفاده در اندازه‌گیری منسوجات و پوشش‌های کاغذ متمرکز بود. مطالعات اولیه به ویژگی‌های چسبندگی قوی و سهولت استفاده در مصارف مبتنی بر آب اشاره کردند. تا دهه 1960، پژوهشگران به بررسی استفاده از فیلم PVA در بسته‌بندی، به ویژه برای کاربردهای یکبار مصرف و زیست‌پذیر پرداختند.\nفیلم\nPVA\nچیست؟\nفیلم PVA، یا فیلم پلی‌وینیل الکل، نوعی ماده پلاستیکی مصنوعی و محلول در آب است که از پل"
      },
      "keywords": "مقاله علمی آموزشی فیلم PVA در صنعت تجهیزات پزشکی"
    },
    {
      "id": "article-item-16727",
      "section": "academy",
      "url": {
        "fa": "/articles/16727/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: بررسی شاخص‌های میکروبی و شیمیایی آب ورودی به دستگاه همودیالیز در بیمارستان امام رضا (ع) مشهد (/articles/16727/)\nخانه\n›\nمقالات\n› بررسی شاخص‌های میکروبی و شیمیایی آب ورودی به دستگاه همودیال…\nبررسی شاخص‌های میکروبی و شیمیایی آب ورودی به دستگاه همودیالیز در بیمارستان امام رضا (ع) مشهد\nمقاله\n۲۴ دی ۱۴۰۲\nزمان مطالعه: ۱۲ دقیقه\nبررسی شاخص‌های میکروبی و شیمیایی آب ورودی به دستگاه‌های\nRO\nهمودیالیز در مجتمع بیمارستانی امام رضا (\nع\n)\nشهر مشهد در سال\n1401\nاین مقاله برای\nیازدهمین کنگره کنترل عفونت\nنوشته و ارسال شده است.\nچکیده\nمقدمه\nکیفیت آب مصرفی برای آماده سازی محلول دیالیز به دلیل ارتباط مستقیم این محلول با خون بیماران دارای نارسایی کلیوی، از اهمیت بالایی برخوردار است.\nوجود هر نوع آلودگی شیمیایی و میکروبی در آب مورد استفاده در دستگاه‌های RO همودیالیز می‌تواند برای این بیماران بسیار خطرناک بوده وباعث بروز مشکلاتی از جمله: مسمومیت‌های حاد، بیماری‌های مغزی، استخوانی و … گردد.\nلذا رعایت استانداردها برای آب دیالیز حیاتی بوده و اهمیت کنترل کیفیت آب مصرفی در این دستگاه‌ها ضروری است. این مطالعه به بررسی کیفیت میکروبی و شیمیایی آب ورودی به دستگاه‌های RO همودیالیز در مجتمع بیمارستانی امام رضا (ع) شهر مشهد در سال ۱۴۰۱ می پردازد.\nروش بررسی\nاین مطالعه به صورت توصیفی-مقطعی به منظور بررسی شاخص‌های میکروبی و شیمیایی آب مصرفی در دستگاه‌های همودیالیز مجتمع بیمارستانی امام رضا(ع) مطابق روش های استاندارد نمونه برداری آب و فاضلاب در سال 1401 انجام گرفت. تعداد نمونه‌های برداشتی ۹۴ مورد که ۷۲ مورد میکروبی و ۲۲ مورد شیمیایی بود که در طول سال ۱۴۰۱ به صورت ماهیانه و فصلی از دستگاه‌های ROهمودیالیز در بخش دیالیز و بخش‌های مراقبت ویژه که دارای تخت دیالیز می باشند برداشت شد.\nیافته ها\nبررسی نتایج آزمایشات میکروبی آب دستگاه RO دیالیز نشان داد از مجموع 72 نمونه آزمایش میکروبی ۸۲٪ از نمونه‌های میکروبی کمتر از حد استاندارد بوده و ۱۸٪ بالاتر از حد استاندارد می‌باشد. غلظت کاتیون و آنیون ها و ترکیبات اندازه‌گیری شده به جز نیترات و منیزیم کمتر از حد استاندارد گزارش گردید. از مجموع 22 نمونه آزمایش شیمیایی انجام شده در 13 % از نمو"
      },
      "keywords": "مقاله علمی آموزشی بررسی شاخص‌های میکروبی و شیمیایی آب ورودی به دستگاه همودیالیز در بیمارستان امام رضا (ع) مشهد"
    },
    {
      "id": "article-item-16744",
      "section": "academy",
      "url": {
        "fa": "/articles/16744/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: بررسی میزان رعایت بهداشت دست کارکنان درمانی در بیمارستان تأمین اجتماعی زاهدان درسال ۱۴۰۲ (/articles/16744/)\nخانه\n›\nمقالات\n› بررسی میزان رعایت بهداشت دست کارکنان درمانی در بیمارستان تأم…\nبررسی میزان رعایت بهداشت دست کارکنان درمانی در بیمارستان تأمین اجتماعی زاهدان درسال ۱۴۰۲\nمقاله\n۱۶ دی ۱۴۰۲\nزمان مطالعه: ۱۲ دقیقه\nاین مقاله توسط سرکار‌خانم صدیقه تیموری و محبوبه فروزنده نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nخلاصه\nمقدمه\nشستشوی دست از ساده ترین استراتژی‌های پیشگیری کننده از عفونت است و شیوع عفونت در اثر رعایت نامناسب بهداشت دست منجر به افزایش مرگ و میر و هزینه‌های بستری طولانی و مجدد می شود و رعایت بهداشت دست به صورت اثربخش می‌تواند عفونت‌های بیمارستانی را کاهش دهد. وجود یک روش یکسان برای اندازه گیری میزان رعایت بهداشت دست در بیمارستان در پیشگیری از عفونت می‌تواند تاثیر زیادی داشته باشد. دراین مطالعه میزان رعایت بهداشت دست توسط کارکنان درمانی بیمارستان تامین اجتماعی زاهدان بررسی گردید.\nروش کار\nاین پژوهش یک مطالعه توصیفی مقطعی بر روی شرکت کنندگان از جامعه‌ی کادر درمان اعم از پرستار و بهیار، ماما و بیمار بر پزشکان عمومی و متخصص و کارکنان اتاق عمل و دانشجویان فیزیوتراپ تکنسین آزمایشگاه بر اساس چک لیست وزارت بهداشت انجام شد.\nیافته\nدراین مطالعه میانگین رعایت بهداشت دست در بیمارستان تامین اجتماعی زاهدان به تفکیک گروه درمانی انجام شده ۶۴.۶ درصد بود. بیشترین میزان رعایت بهداشت دست در موقعیت بعد از تماس با مایعات بدن( ۶۴.۳ درصد) وکمترین میزان رعایت مربوط به موقعیت قبل از اقدام اسپتیک (۴۴.۶درصد) بود.وهمچنین استفاده از محلول الکلی برای شستن دست بیشتر از آب و صابون بود.\nنتیجه گیری\nباتوجه به نتایج این بررسی لازم است آموزش ونظارت بیشتر در زمینه بهبود رعایت بهداشت دست صورت گیرد و فراهم آوری تجهیزات مورد نیاز براین رفتار بهداشتی که اولین گام در پیشگیری از عفونت‌های بیمارستانی است ضروری می‌باشد.\nواژگان کلیدی:\nبهداشت دست، عفونت، کادر درمان\nمقدمه و بیان مساله\nتعاریف متنوعی از عفونت بیمارستانی بیان شده است. یکی از جامع‌ترین آنها عفونت بیمارستانی را مواردی از عفونت دانسته است که "
      },
      "keywords": "مقاله علمی آموزشی بررسی میزان رعایت بهداشت دست کارکنان درمانی در بیمارستان تأمین اجتماعی زاهدان درسال ۱۴۰۲"
    },
    {
      "id": "article-item-16752",
      "section": "academy",
      "url": {
        "fa": "/articles/16752/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: معرفی سایت های اینترنتی خرید آنلاین تجهیزات پزشکی (/articles/16752/)\nخانه\n›\nمقالات\n› معرفی سایت های اینترنتی خرید آنلاین تجهیزات پزشکی\nمعرفی سایت های اینترنتی خرید آنلاین تجهیزات پزشکی\nمقاله\n۲۰ مرداد ۱۴۰۳\nزمان مطالعه: ۱۲ دقیقه\nمقدمه\nبا گسترش فناوری و افزایش دسترسی به اینترنت، روش‌های خرید و فروش نیز دستخوش تحولات چشمگیری شده‌اند. در این میان، خرید آنلاین به عنوان یکی از مهم‌ترین و پرکاربردترین شیوه‌های تجاری دنیای امروز شناخته می‌شود.\nبا شیوع جهانی ویروس کرونا (کووید-۱۹)، بسیاری از جوانب زندگی روزمره ما را تحت تأثیر قرار گرفت؛ یکی از این تغییرات تغییر در الگوی خرید و مصرف بود. در زمان پاندمی خریدهای اینترنتی به طرز چشم‌گیری افزایش یافت؛ حتی در حوزه‌هایی که پیش از آن کمتر به صورت آنلاین فعالیت داشتند، همچون تجهیزات پزشکی، رشد چشمگیری مشاهده شد.\nسایت‌های اینترنتی خرید آنلاین تجهیزات پزشکی، به عنوان پلتفرم‌های جدیدی برای تامین نیازهای مردم، بیمارستان‌ها و کلینیک‌ها امکان دسترسی آسان‌تر و سریع‌تر به انواع وسایل و تجهیزات پزشکی و دارویی را فراهم کرده‌اند. این سایت‌ها نه تنها روند خرید را تسهیل کرده‌اند، بلکه با ارائه اطلاعات جامع و مقایسه‌ای، به خریداران این امکان را می‌دهند تا بهترین انتخاب را داشته باشند. این مقاله، به معرفی سایت‌های اینترنتی خرید آنلاین تجهیزات پزشکی می‌پردازد.\n۱. گروه درمان کالا\nگروه درمان کالا\nدر سال ۱۳۹۱ با هدف ارائه یک مرجع قابل اعتماد و تخصصی برای تحلیل و فروش تجهیزات پزشکی و درمانی راه‌اندازی شد. این مجموعه از زمان تاسیس، تلاش خود را بر ایجاد بستری متمرکز کرده است که کاربران بتوانند با اطمینان و سهولت به تمامی نیازهای پزشکی و درمانی خود دسترسی پیدا کنند. اولویت اصلی درمان کالا، تامین سریع و مقرون به صرفه محصولات با بالاترین سطح کیفیت و خدمات است. برای کاربرانی که ترجیح می‌دهند از طریق تلفن سفارش خود را ثبت کنند، سیستم سفارش‌گیری تلفنی نیز در کنار پرتال الکترونیکی راه‌اندازی شده است تا فرآیند خرید برای همه کاربران به بهترین شکل ممکن انجام شود.\nمحصولات ارائه‌شده در درمان کالا به چهار دسته اصلی شامل پزشکی حرفه ای، مصرف "
      },
      "keywords": "مقاله علمی آموزشی معرفی سایت های اینترنتی خرید آنلاین تجهیزات پزشکی"
    },
    {
      "id": "article-item-16765",
      "section": "academy",
      "url": {
        "fa": "/articles/16765/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ایزو در صنعت تجهیزات پزشکی (/articles/16765/)\nخانه\n›\nمقالات\n› ایزو در صنعت تجهیزات پزشکی\nایزو در صنعت تجهیزات پزشکی\nمقاله\n۳۰ مرداد ۱۴۰۳\nزمان مطالعه: ۶ دقیقه\nمقدمه\nISO (سازمان بین المللی استاندارد) ‌فدراسیون جهانی استانداردهای ملی است؛ ایزو 13485 یک استاندارد بین المللی است که الزامات یک سیستم مدیریت کیفیت در صنعت تجهیزات پزشکی را مشخص می کند؛ این استاندارد مختص دستگاه‌های پزشکی است و کل چرخه عمر یک دستگاه از مرحله طراحی و توسعه گرفته تا تولید، نصب و خدمات پس از فروش را پوشش می دهد.\nانطباق با ایزو 13485 اغلب برای تأیید نظارتی دستگاه‌های پزشکی در بسیاری از کشورهای جهان مورد نیاز است، این استاندارد به گونه‌ای طراحی شده است که انعطاف‌پذیر و مقیاس‌پذیر باشد و همچنین این امکان را فراهم می‌نماید تا با نیازهای سازمان‌ها در هر اندازه و نوع در صنعت تجهیزات پزشکی سازگار گردد؛ در این مقاله به بررسی ایزو 13485 برای دستگاه های پزشکی می‌پردازیم.\nهدف ایزو 13485 چیست؟\nایزو 13485 پرکاربردترین استاندارد بین المللی صنعت تجهیزات پزشکی برای مدیریت کیفیت است که توسط سازمان بین المللی استاندارد (ISO) صادر گردیده و راه حلی موثر برای برآورد الزامات جامع برای سیستم مدیریت کیفیت در صنعت تجهیزات پزشکی است.\nدلیل اهمیت ایزو 13485\nایزو 13485 برای تولیدکنندگان تجهیزات پزشکی بسیار حائز اهمیت است زیرا چارچوبی را برای اطمینان از اینکه محصولات آنها به طور مداوم الزامات نظارتی را برای مشتری برآورده می‌کند، فراهم می‌نماید. انطباق با این استاندارد نشان‌دهنده تعهد یک شرکت به تولید تجهیزات پزشکی ایمن و با کیفیت است؛ ایزو 13485 می‌تواند به شرکت‌ها کمک کند تا خطرات مرتبط با طراحی، توسعه و تولید تجهیزات پزشکی را شناسایی و کاهش دهند. در نهایت، می‌تواند به شرکت‌ها کمک کند تا فرآیندهای خود را بهبود بخشند و بهره‌وری را افزایش دهند، که منجر به تولید محصولات با کیفیت و رضایت بیشتر مشتریان می‌گردد.\nنسخه فعلی ایزو 13485\nآخرین ویرایش ISO 13485 برای دستگاه‌های پزشکی ISO از مارس 2016 است. از جمله موارد اضافه شده به این به روز رسانی عبارتند از: تمرکز بر ریسک، شفاف سازی م"
      },
      "keywords": "مقاله علمی آموزشی ایزو در صنعت تجهیزات پزشکی"
    },
    {
      "id": "article-item-16786",
      "section": "academy",
      "url": {
        "fa": "/articles/16786/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ارزیابی مقایسه‌ای مدیریت مصرف آنتی بیوتیک‌های پرهزینه در ۶ ماهه اول سال ۱۴۰۱ و ۱۴۰۲ (/articles/16786/)\nخانه\n›\nمقالات\n› ارزیابی مقایسه‌ای مدیریت مصرف آنتی بیوتیک‌های پرهزینه در ۶ م…\nارزیابی مقایسه‌ای مدیریت مصرف آنتی بیوتیک‌های پرهزینه در ۶ ماهه اول سال ۱۴۰۱ و ۱۴۰۲\nمقاله\n۱۶ دی ۱۴۰۲\nزمان مطالعه: ۵ دقیقه\nاین مقاله توسط جناب آقای علی روکا، سرکار‌خانم رویا ذاکری، سرکار‌خانم طیبه رضایی و جناب آقای قنبر گلدوست نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nمقدمه\nتلاش برای منطقی کردن مصرف دارو به عنوان یکی از موارد مهم سیاست گذاری‌های دارویی همواره مورد توجه بوده است. طبق نظر سازمان جهانی بهداشت جهت دستیابی به مصرف منطقی دارو نیاز به استفاده از داروهایی با اثر درمانی مناسب می‌باشد که بتواند نیازهای بالینی بیماران را در محدوده زمان جغرافیایی خاص با کمترین عوارض و کمترین هزینه برطرف نماید ضمن اینکه توجه به دوز و مدت زمان مصرف دارو از اهمیت بالایی برخوردار می‌باشد. در بسیاری از کشورها آنتی‌بیوتیک‌ها در حدود 30 تا 50 درصد داروهای تجویزی در بین عوامل درمانی را شامل می‌شود. علی‌رغم اینکه تجویز آنتی‌بیوتیک در بیشتر عفونت‌های باکتریایی ضروری است و عدم مصرف آن باعث تهدید زندگی بیمار می‌شود اما اغلب مطالعات نشان داده است 30 تا 60 درصد موارد تجویزی نادرست و نامناسب بوده است که معمولا این اشتباهات توسط پزشک و توزیع کنندگان و یا خود درمانی صورت گرفته است افزایش گونه‌های مقاوم و کاهش کارایی آنتی‌بیوتیک‌ها نیز باعث تحمیل هزینه‌های هنگفتی به سیستم بهداشتی شده است و از آنجایی که بیشترین بروز مقاومت در کشورهایی که بیشترین مصرف را داشته‌اند رخ داده است لزوم اجرای سیاست‌های جدید و موثر برای کنترل مصرف بی‌رویه آنتی‌بیوتیک‌ها در سراسر جهان ضروری است. با توجه به اینکه کاهش مصرف آنتی‌بیوتیک‌های پرهزینه که وسیع الطیف هستند باعث کاهش مقاومت‌های آنتی‌بیوتیکی نیز خواهد شد. لذا این مطالعه با هدف اجرا و ارزیابی برخی تدابیر در جهت کاهش مصرف این آنتی‌بیوتیک‌ها انجام گردید.\nروش کار\nاین یک مطالعه توصیفی-مقطعی است. در این مطالعه، کلیه موارد مصرف آنتی بیوتیک های پرهزینه در ۶ ماهه اول ۱۴۰۱، به تفکیک تش"
      },
      "keywords": "مقاله علمی آموزشی ارزیابی مقایسه‌ای مدیریت مصرف آنتی بیوتیک‌های پرهزینه در ۶ ماهه اول سال ۱۴۰۱ و ۱۴۰۲"
    },
    {
      "id": "article-item-16791",
      "section": "academy",
      "url": {
        "fa": "/articles/16791/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: وسایل‌ یکبار مصرف پزشکی‌ و استانداردهای‌ فرآوری‌ مجدد ایمن‌ و پایداری‌ در محیط‌های‌ بهداشتی‌ (/articles/16791/)\nخانه\n›\nمقالات\n› وسایل‌ یکبار مصرف پزشکی‌ و استانداردهای‌ فرآوری‌ مجدد ایمن‌ …\nوسایل‌ یکبار مصرف پزشکی‌ و استانداردهای‌ فرآوری‌ مجدد ایمن‌ و پایداری‌ در محیط‌های‌ بهداشتی‌\nمقاله\n۱۹ دی ۱۴۰۲\nزمان مطالعه: ۱۰ دقیقه\nاین مقاله توسط سرکار‌خانم آناهید زارع و زهرا قاسمی‌ نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nچکیده\nوسایل‌ یکبار مصرف پزشکی‌ با توجه‌ به‌ جایگاه اساسی‌ در ارتقا بهداشت‌ عمومی‌ و پیشگیری‌ از انتقال عفونت‌، مورد توجه‌ ویژه ای‌ قرار گرفته‌ است‌. این‌ مقاله‌ به‌ بررسی‌ این‌ وسایل‌ و اهمیت‌ استانداردهای‌ فرآوری‌ مجدد آنها با تاکید بر ایمنی‌ و پایداری‌ در محیط‌‌های‌ پزشکی‌ می‌‌پردازد.\nمقدمه‌\nدستگاه پزشکی‌ به‌ هر وسیله‌، دستگاه، ماشین‌ یا نرم افزاری‌ گفته‌ می‌شود که‌ برای‌ تشخیص‌، درمان یا پیشگیری‌ از بیماری‌ استفاده می‌شود. می‌توان آن را به‌ تنهایی‌ یا به‌ صورت ترکیبی‌ برای‌ استفاده انسان در بازار عرضه‌ کرد. این‌ تعریف‌ توسعه‌ یافته‌ منجر به‌ تنوع بسیار زیادی‌ از محصولات در بازار تجهیزات پزشکی‌ می‌شود. تنوع محصول در بازار تجهیزات پزشکی‌ قوانین‌ پیچیده‌ای‌ را به‌ همراه دارد و به‌ استراتژی‌ها، برنامه‌ها و سیاست‌های‌ تودرتو نیاز دارد. WHO گزارش داده است‌ که‌ در دو سوم جهان هیچ‌ مقررات قانونی‌ کافی‌ در ارتباط با وسایل‌ پزشکی‌ وجود ندارد.\nپیشرفت‌ تکنولوژی‌ منجر به‌ توسعه‌ روزافزون دستگاه‌های‌ پزشکی‌ پیچیده مانند دستگاه‌هایی‌ برای‌ حداقل‌ تهاجمی‌ روش ها، با لومن‌‌های‌ کوچکتر و با مکانیسم‌ های‌ کاری‌ ظریف‌ تر، تمیز کردن صحیح‌ برخی‌ از دستگاه‌ها دشوار یا حتی‌ غیرممکن‌ می‌کند. عموما وسایل‌ یکبار مصرف پزشکی‌ از مواد پلیمری‌ مانند پلاستیک‌، که‌ در برابر فرآیندهای‌ استریلیزاسیون (نیاز به‌ دمای‌ بالا یا سایر درمان های‌ فیزیکی‌ یا شیمیایی‌ تهاجمی‌ ) مقاوم نیستند ساخته‌ می‌شوند.علاوه بر این‌، ظهور بیماری‌های‌ منتقله‌ از طریق‌ خون مانند هپاتیت‌ و HIV باعث‌ تسریع‌ توسعه‌ و افزایش‌ استفاده از وسایل‌ پزشکی‌ یکبار مصرف شده است‌. برای‌ وسایل‌ پزشکی‌ در نظر گرفته‌ شده توسط‌"
      },
      "keywords": "مقاله علمی آموزشی وسایل‌ یکبار مصرف پزشکی‌ و استانداردهای‌ فرآوری‌ مجدد ایمن‌ و پایداری‌ در محیط‌های‌ بهداشتی‌"
    },
    {
      "id": "article-item-16798",
      "section": "academy",
      "url": {
        "fa": "/articles/16798/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: برترین شرکت‌های تجهیزات پزشکی جهان براساس نوآوری در سال ۲۰۲۴ (/articles/16798/)\nخانه\n›\nمقالات\n› برترین شرکت‌های تجهیزات پزشکی جهان براساس نوآوری در سال ۲۰۲۴\nبرترین شرکت‌های تجهیزات پزشکی جهان براساس نوآوری در سال ۲۰۲۴\nمقاله\n۱۰ شهریور ۱۴۰۳\nزمان مطالعه: ۳۶ دقیقه\nمقدمه\nدر دنیای پرشتاب و در حال تحول صنعت بهداشت و درمان، شرکت‌های تجهیزات پزشکی نقشی حیاتی در پیشرفت‌های نوین و بهبود کیفیت زندگی دارند. در سال‌های اخیر، پیشرفت‌های چشمگیر در فناوری دستگاه‌های پزشکی، مانند نظارت سلامت از راه دور و به‌کارگیری هوش مصنوعی، نقش اساسی در تحول حوزه بهداشت و درمان ایفا کرده‌اند. بر اساس گزارش‌های GlobalData، پیش‌بینی می‌شود که تا سال ۲۰۳۰، نوآوری عامل کلیدی موفقیت شرکت‌های پیشرو در صنعت تجهیزات پزشکی خواهد بود.\nهر ساله، نوآوری‌ها و فناوری‌های جدیدی وارد این حوزه می‌شوند؛ و توانایی در تشخیص، درمان و مدیریت بیماری‌ها را متحول می‌سازند. به منظور شناسایی و معرفی برترین شرکت‌های این عرصه، سایت\nThe Healthcare Technology Report\nگزارشی از ۲۶ شرکت برتر تجهیزات پزشکی در سال ۲۰۲۴ منتشر کرده است. شرکت‌های برجسته و کسب‌وکارهای نوظهور در این فهرست، با تمرکز بر نوآوری، راهکارهای موثری ارائه داده‌اند که در هر جایی از خانه‌ها تا بیمارستان‌ها مورد استفاده قرار می‌گیرند.\nاین مقاله با استناد به این\nگزارش\n، به بررسی شرکت‌هایی می‌پردازد که با تمرکز بر نوآوری و ارائه راه‌حل‌های مؤثر، جایگاه خود را در صدر این صنعت تثبیت کرده‌اند.\n۱. GE HealthCare\nشرکت\nGE HealthCare\nدر سال ۱۹۹۴ تأسیس شد و بخشی از شرکت بزرگ جنرال الکتریک است. این شرکت به عنوان یکی از پیشروان جهانی در زمینه فناوری‌های پزشکی و تشخیص‌های دارویی، و راه‌حل‌های دیجیتال است که به ارائه راهکارهای یکپارچه، خدمات و تحلیل‌های داده‌ای و توسعه و ارائه نوآوری‌های پیشرفته اختصاص دارد تا بیمارستان‌ها را کارآمدتر، پزشکان را مؤثرتر، درمان‌ها را دقیق‌تر و بیماران را سالم‌تر و شادتر سازد GE HealthCare .با تمرکز بر بهبود کارآیی بیمارستان‌ها و ارتقاء کیفیت مراقبت از بیماران، محصولات و خدمات متنوعی ارائه می‌دهد.\nفعالیت‌های اصلی GE HealthCare شامل "
      },
      "keywords": "مقاله علمی آموزشی برترین شرکت‌های تجهیزات پزشکی جهان براساس نوآوری در سال ۲۰۲۴"
    },
    {
      "id": "article-item-16804",
      "section": "academy",
      "url": {
        "fa": "/articles/16804/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: منسوجات پزشکی چیست؟ (/articles/16804/)\nخانه\n›\nمقالات\n› منسوجات پزشکی چیست؟\nمنسوجات پزشکی چیست؟\nمقاله\n۱۹ شهریور ۱۴۰۳\nزمان مطالعه: ۱۷ دقیقه\nمقدمه\nمنسوجات پزشکی، به عنوان بخشی تخصصی از نساجی‌های فنی، نقش حیاتی در مراقبت‌های بهداشتی مدرن ایفا می‌کنند و به‌طور عمده در بهبود درمان، مراقبت از بیماران و مدیریت کلی سلامت مورد استفاده قرار می‌گیرند. با پیشرفت‌های سریع در صنعت بهداشت و درمان، تقاضا برای نساجی‌های پزشکی به طور چشمگیری افزایش یافته است. این نوع نساجی‌ها به طور خاص برای برآورده کردن نیازهای خاص بهداشتی طراحی شده‌اند و ویژگی‌هایی نظیر سازگاری با بدن، دوام و استریلیتی که برای کاربردهای مختلف پزشکی ضروری هستند؛ را دارا هستند.\nمنسوجات پزشکی شامل دامنه وسیعی از محصولات هستند از بخیه‌های جراحی و پانسمان‌های زخم گرفته تا دستگاه‌های کاشتنی و لباس‌های محافظ، که برای بهبود نتایج درمانی و ارتقای کیفیت مراقبت طراحی شده‌اند. تلاقی فناوری نساجی با علم پزشکی منجر به دستاوردهای چشمگیری شده است که امکان توسعه مواد را فراهم کرده است که نه تنها نیازهای حرفه‌ای‌های بهداشتی و بیماران را برآورده می‌کند بلکه در بسیاری از موارد، فراتر از آن‌ها می‌رود.\nدر این مقاله، به بررسی و تعریف، دسته‌بندی‌ها، مواد و فناوری‌های مورد استفاده در منسوجات پزشکی خواهیم پرداخت. همچنین ویژگی‌ها، کاربردها و لیست کاملی از این نساجی‌ها را مورد بحث قرار خواهیم داد.\nتعریف منسوجات پزشکی\nمنسوجات پزشکی به دسته‌ای از محصولات نساجی اطلاق می‌شود که به‌طور خاص برای استفاده در کاربردهای پزشکی و بهداشتی طراحی و مهندسی شده‌اند. این منسوجات به گونه‌ای توسعه یافته‌اند که نیازهای سختگیرانه محیط‌های بهداشتی، از جمله سازگاری با بدن، دوام و قابلیت استریل شدن را برآورده کنند. منسوجات پزشکی شامل طیف گسترده‌ای از مواد مانند پارچه‌های بافته‌شده، غیربافته و بافتنی هستند که در کاربردهای مختلف پزشکی از جمله مراقبت از زخم، بخیه‌های جراحی، ایمپلنت‌ها، لباس‌های محافظ و محصولات بهداشتی به کار می‌روند. وظیفه اصلی منسوجات پزشکی، ارائه مزایای درمانی و حفاظتی است که ایمنی و سلامت بیما"
      },
      "keywords": "مقاله علمی آموزشی منسوجات پزشکی چیست؟"
    },
    {
      "id": "article-item-16849",
      "section": "academy",
      "url": {
        "fa": "/articles/16849/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: تبعیت از دستورالعمل های پیشگیری کننده از انتقال کووید-19 در اتاق عمل (/articles/16849/)\nخانه\n›\nمقالات\n› تبعیت از دستورالعمل های پیشگیری کننده از انتقال کووید-19 در …\nتبعیت از دستورالعمل های پیشگیری کننده از انتقال کووید-19 در اتاق عمل\nمقاله\n۱۴ دی ۱۴۰۲\nزمان مطالعه: ۴ دقیقه\nاین مقاله توسط جناب آقای امین درخشان، جناب آقای آرمین فریدونی، جناب آقای اسماعیل تیموری، سرکار‌خانم مریم قنواتی، سرکار‌خانم زهرا ملکی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nچکیده\nمقدمه\nاتاق عمل یکی از مهم‌ترین بخش‌های یک بیمارستان و مراقبت‌های جراحی جز کلیدی هر سیستم بهداشتی می‌باشد. در حین جراحی‌های فوری و اوژانسی و در طی مراحل بیهوشی، تولید آئروسل‌ها و دود جراحی در اتاق عمل از انتقال 19-Covid به اعضای تیم جراحی حمایت می‌کند. بنابراین، تبعیت اعضای تیم جراحی از دستورالعمل‌های WHO برای پیشگیری از ابتلا به 19-Covid در اتاق عمل در شرایط پاندمیک ویروس کووید-19 ضروری خواهد بود. اگرچه امروزه تولید واکسن باعث کاهش مرگ و میر و ابتلا به بیماری کووید-19 شده است اما به گزارش مجله ساینس ایجاد واریانت‌های جدید ویروس کووید-19به علت جهش‌های متوالی در این ویروس، احتمال اثربخشی واکسیناسیون را به مخاطره انداخته است. از طرفی رضایت شغلی متخصصین مراقبت سلامت تحت تاثیر عوامل متعددی مانند تنش‌های جسمی و روحی، وضعیت رفاهی، شرایط محیط کار و حجم کار قرار دارد. مطالعات گذشته رضایت شغلی نسبتا مناسب را در پاندمیک کووید-19 گزارش می‌دهد. محققین معتقدند که رضایت شغلی ممکن است مستقیما با اجرای موثر دستورالعمل‌های پیشگیری از کووید-19 در ارتباط باشد. لذا مطالعه حاضر برای اولین بار در ایران با هدف تعیین تبعیت از دستورالعمل‌های پیشگیری کننده از انتقال کووید-19 و ارتباط آن با میزان رضایت شغلی در پرستاران اتاق عمل طراحی و اجرا شد.\nروش کار\nاین مطالعه مقطعی بر روی ۹۶۲ پرستاران اتاق عمل در ۱۵ کلان شهر ایران در سال ۱۴۰۰ انجام شد. روش نمونه‌گیری در این پژوهش چند مرحله‌ای بود. در ابتدا ۱۵ کلان شهر در کشور ایران انتخاب شد و سپس ۳ بیمارستان اصلی پذیرش‌کننده بیماران کووید-19 در هر کلان شهر (خوشه) به صورت تصادفی ساد"
      },
      "keywords": "مقاله علمی آموزشی تبعیت از دستورالعمل های پیشگیری کننده از انتقال کووید-19 در اتاق عمل"
    },
    {
      "id": "article-item-16856",
      "section": "academy",
      "url": {
        "fa": "/articles/16856/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ارتقا فرايند بیولوژيک تصفیه خانه فاضلاب بیمارستان خیريه غیاثی (/articles/16856/)\nخانه\n›\nمقالات\n› ارتقا فرايند بیولوژيک تصفیه خانه فاضلاب بیمارستان خیريه غیاث…\nارتقا فرايند بیولوژيک تصفیه خانه فاضلاب بیمارستان خیريه غیاثی\nمقاله\n۲۰ دی ۱۴۰۲\nزمان مطالعه: ۵ دقیقه\nارتقا فرايند بیولوژيک تصفیه خانه فاضلاب بیمارستان خیريه غیاثی با الحاق راكتورآنوكسیک به سیستم لجن فعال\nاین مقاله توسط سرکار‌خانم حکيمه دست پاک و سرکارخانم سميه توكلی نوشته شده؛ و برای\nیازدهمین کنگره کنترل عفونت\nارسال شده است.\nخلاصه\nفاضلاب خروجی بیمارستان ها که داراي انواع میکروارگانیسم‌های بیماری‌زا، رادیواکتیو، مواد دارویی و مواد سمی شیمیایی هستند چنانچه بدون تصفیه دفع گردند موجب آلودگی و اشاعه بیماری می‌شوند؛ لذا بررسی وضعیت خروجی فاضلاب بیمارستان‌ها برای برنامه ریزی ضروری است. هدف از این پژوهش بررسی کارایی حوضچه انوکسیک در تصفیه خانه فاضلاب بیمارستان خیریه غیاثی بوده است. نتایج نشان داد که شاخص هاي نیترات (COD،BOD، (NO3، کلیه کلی فرم‌ها و کلی فرم‌های گوارشی دارای کاهش واضحی بعد از نصب حوضچه آنوکسیک نسبت به قبل از ارتقا سیستم و نصب حوضچه بوده است.\nكلمات كلیدی:\nفاضلاب، آنوکسیک، بیمارستان\nمقدمه\nامروزه همگام با افزایش جمعیت، سرعت تولید فاضلاب نیز افزایش یافته و همین امر سبب تحمیل بار آلودگی بسیاري به محیط زیست اطراف و اکوسیستم‌هاي آبی گردیده است. بیمارستان‌ها در زمره منابع مهم تولیدکننده فاضلاب‌هاي خطرناک به شمار می آیند که حاوی ترکیبات شیمیایی خطرناک، باقیمانده‌های دارویی، مواد سمی، میکروارگانیزم های بیماری زا و نوترینت‌ها می‌باشند. امروزه رشد جلبکی اساسا در اثر نیتروژن موجود در پسابهای خروجی ایجاد می‌شود یکی از حیاتی ترین مشکلات زیست محیطی می‌باشند.\nبا توجه به حجم بسیار زیاد مصرف آب در مراکز درمانی به خصوص بیمارستان‌های عمومی باعث شده، نه تنها ، تهیه این میزان آب بسیار سخت و پرهزینه بوده بلکه تصفیه و دفع فاضلاب این مراکز از نظر اقتصادی و حفظ محیط زیست بسیار حائز اهمیت باشد، به طوري که اکثر بیمارستان هاي کشور جهت تصفیه و دفع فاضلاب با مشکلات عدیده‌ای روبرو می‌باشند. جمع آوری و تصفیه فاضلاب‌های ب"
      },
      "keywords": "مقاله علمی آموزشی ارتقا فرايند بیولوژيک تصفیه خانه فاضلاب بیمارستان خیريه غیاثی"
    },
    {
      "id": "article-item-16870",
      "section": "academy",
      "url": {
        "fa": "/articles/16870/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فیلتر متخلخل و انواع آن (فلزی ،پلیمری،PTFE) (/articles/16870/)\nخانه\n›\nمقالات\n› فیلتر متخلخل و انواع آن (فلزی ،پلیمری،PTFE)\nفیلتر متخلخل و انواع آن (فلزی ،پلیمری،PTFE)\nمقاله\n۳۰ شهریور ۱۴۰۳\nزمان مطالعه: ۱۹ دقیقه\nهمانطور که در مقاله\nفیلترهای متخلخل در صنعت پزشکی\nگفته شد؛ فیلترهای متخلخل اجزای اساسی در سیستم‌های فیلتراسیون هستند که برای تصفیه، جداسازی یا به دام انداختن ذرات مایعات و گازها، طراحی شده‌اند. این فیلترها به دلیل شبکه‌ای از منافذ یا حفره‌های کوچک که امکان عبور مایعات را فراهم می‌کنند و هم‌زمان ذرات بزرگ‌تر را به دام می‌اندازند، شناخته می‌شوند. اندازه و توزیع این منافذ نقشی کلیدی در تعیین کارایی فیلتر و مناسب بودن آن برای کاربردهای خاص دارد.\nمکانیسم فیلتراسیون بر اساس چندین اصل استوار است، از جمله\nدفع ذرات بر اساس اندازه\n،\nجذب سطحی\nو\nانتشار\n، که همگی تعیین می‌کنند که چگونه ذرات به دام افتاده و از مایع جدا می‌شوند. علاوه بر این، فیلترهای متخلخل می‌توانند از مواد بسیار متنوعی ساخته شوند، مانند\nفلزات\n،\nپلیمرها\nو\nPTFE\n(پلی‌تترافلوئورواتیلن)،\nکه هر کدام ویژگی‌های منحصربه‌فردی را برای محیط‌ها و نیازهای عملیاتی مختلف فراهم می‌کنند.\nبا جداسازی مؤثر جامدات از مایعات، فیلترهای متخلخل به بهبود خلوص، ایمنی و کارایی فرآیندهای صنعتی و تجاری کمک می‌کنند. کاربردهای گسترده و طیف وسیعی از مواد موجود باعث شده است که این فیلترها در صنایعی مانند\nتولید\n،\nبهداشت\n،\nحفاظت از محیط زیست\nو\nمحصولات مصرفی\nنقش مهمی ایفا کنند.\nدر این مقاله می‌خواهیم به صورت تخصصی به انواع فیلترهای متخلخل بر اساس مواد آن بپردازیم.\nانواع فیلترهای متخلخل بر اساس مواد\nفیلترهای متخلخل می‌توانند از مواد مختلفی ساخته شوند که هر یک دارای ویژگی‌های منحصر به فردی هستند و آن‌ها را برای کاربردهای خاصی مناسب می‌سازند. از میان رایج‌ترین مواد مورد استفاده در فیلترهای متخلخل، می‌توان به\nفلزات\n،\nپلیمرها\nو\nPTFE\n(پلی‌تترافلوئورواتیلن)\nاشاره کرد. در این بخش، هر یک از این مواد را با تمرکز بر ویژگی‌ها، مزایا و کاربردهای کلیدی آن‌ها بررسی خواهیم کرد.\n۱\n.\nفیلترهای فلزی\nفلزات رایج مورد استفاده\n:\nفو"
      },
      "keywords": "مقاله علمی آموزشی فیلتر متخلخل و انواع آن (فلزی ،پلیمری،PTFE)"
    },
    {
      "id": "article-item-16927",
      "section": "academy",
      "url": {
        "fa": "/articles/16927/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کنترل عفونت در دندانپزشکی (/articles/16927/)\nخانه\n›\nمقالات\n› کنترل عفونت در دندانپزشکی\nکنترل عفونت در دندانپزشکی\nمقاله\n۱۰ مهر ۱۴۰۳\nزمان مطالعه: ۱۴ دقیقه\nمقدمه\nکنترل عفونت یکی از جنبه‌های حیاتی دندانپزشکی مدرن است که هدف آن حفظ سلامت بیماران و حرفه‌ای‌های بهداشت دندان است. با توجه به نزدیکی که دندانپزشکان با دهان بیماران دارند—محیطی که پر از باکتری‌ها، ویروس‌ها و دیگر\nپاتوژن‌ها\nاست—باید پروتکل‌های دقیقی برای جلوگیری از\nانتشار عفونت‌ها\nرعایت شود.\nاز معاینات روتین تا جراحی‌های پیچیده در محیط‌های دندانپزشکی می‌توانند منبعی بالقوه برای آلودگی متقابل باشند. در صورت عدم رعایت احتیاطات لازم، بیماری‌های جدی مانند هپاتیت، HIV و عفونت‌های تنفسی به آسانی می‌توانند از طریق خون، بزاق یا حتی هوا منتقل شوند.\nدر این مقاله، به بررسی اجزای ضروری کنترل عفونت در دندانپزشکی، از جمله استفاده از تجهیزات حفاظت فردی (PPE)، بهداشت دست، استریلیزاسیون ابزارها، ضدعفونی سطوح و موارد دیگر می‌پردازیم. با رعایت این دستورالعمل‌ها، مراکز دندانپزشکی می‌توانند محیطی ایمن برای بیماران و کارکنان فراهم کنند و بالاترین استانداردهای مراقبت را حفظ نمایند.\nچرا کنترل عفونت در دندانپزشکی مهم است؟\nدندانپزشکان و کادر درمان با دهان بیماران که منبع انواع باکتری‌ها و ویروس‌ها است، ارتباط نزدیکی دارند. بدون رعایت دقیق اصول کنترل عفونت، عوامل بیماری‌زا می‌توانند از یک بیمار به بیمار دیگر یا به کارکنان درمانی منتقل شوند و باعث بروز بیماری‌هایی مانند هپاتیت B و C، ایدز و عفونت‌های تنفسی شوند.\nکنترل عفونت تحت نظارت سازمان‌های بهداشتی مانند مرکز کنترل و پیشگیری از بیماری‌ها (CDC) و سازمان بهداشت جهانی (WHO) است که دستورالعمل‌هایی را برای کاهش این خطرات تدوین کرده‌اند.\nاجزای کلیدی کنترل عفونت در دندانپزشکی\n۱.تجهیزات حفاظت فردی (Personal Protective Equipment)\nتجهیزات حفاظت فردی (PPE) یکی از اجزای اساسی کنترل عفونت در دندانپزشکی است. تجهیزات حفاظت فردی به عنوان یک مانع بین حرفه‌ای‌های بهداشت دندان و عوامل عفونی عمل می‌کند و به طور قابل توجهی خطر انتقال پاتوژن‌ها را کاهش می‌"
      },
      "keywords": "مقاله علمی آموزشی کنترل عفونت در دندانپزشکی"
    },
    {
      "id": "article-item-17000",
      "section": "academy",
      "url": {
        "fa": "/articles/17000/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: تجهیزات و ملزومات پزشکی (/articles/17000/)\nخانه\n›\nمقالات\n› تجهیزات و ملزومات پزشکی\nتجهیزات و ملزومات پزشکی\nمقاله\n۲۰ مهر ۱۴۰۳\nزمان مطالعه: ۱۵ دقیقه\nمقدمه\nتجهیزات پزشکی و ملزومات بیمارستانی، به عنوان جز اصلی مراقبت‌های بهداشتی مدرن، نقش مهمی در تشخیص، درمان و مدیریت بیماری‌ها ایفا می‌کنند. از دستگاه‌های پیشرفته تشخیصی مانند اسکنرهای MRI گرفته تا لوازم مصرفی مانند\nکیسه ساکشن یکبار مصرف\nو دستکش در این دسته قرار می‌گیرند. این ابزارها باعث بهبود کارایی و ایمنی خدمات درمانی می‌شوند.\nصنعت تجهیزات پزشکی و تولید ملزومات مصرفی بیمارستانی، از جمله تولید\nکیسه ساکشن یکبار مصرف آبادیس\n، در دهه‌های اخیر به دلیل پیشرفت‌های فناورانه و افزایش تقاضای جهانی، رشد چشمگیری داشته است. در این مقاله، دسته‌بندی‌های مختلف تجهیزات پزشکی و لوازم مصرفی بررسی شده و اهمیت آنها در ارتقای کیفیت خدمات بهداشتی مورد بحث قرار می‌گیرد.\nتجهیزات پزشکی و ملزومات مصرفی بیمارستانی چیست؟\nتجهیزات پزشکی\nبه دستگاه‌ها و ابزارهایی گفته می‌شود که برای اهداف درمانی یا تشخیصی طراحی شده‌اند. این تجهیزات شامل دستگاه‌های تصویربرداری پزشکی مانند MRI، تجهیزات جراحی، و دستگاه‌های پیشرفته مانند دستگاه دیالیز می‌شوند.\nدر مقابل،\nملزومات پزشکی\n، اقلام مصرفی و یکبار مصرفی هستند که در بیمارستان‌ها و مراکز درمانی استفاده می‌شوند. این ملزومات شامل محصولاتی مانند دستکش، سرنگ، بانداژ و\nکیسه ساکشن یکبار مصرف\nاست. این محصولات به طور مستقیم به بهداشت و\nپیشگیری از عفونت\nکمک می‌کنند و در فعالیت‌های روزمره پزشکی نقش حیاتی دارند.\nاهمیت تجهیزات و ملزومات پزشکی\nتجهیزات پزشکی\nو ملزومات مصرفی نقش اساسی در بهبود کیفیت خدمات درمانی دارند:\nتشخیص دقیق‌تر:\nاستفاده از سیستم‌های تصویربرداری پیشرفته مانند سونوگرافی و MRI به پزشکان اجازه می‌دهد مشکلات داخلی بدن را بدون روش‌های تهاجمی تشخیص دهند.\nدرمان کارآمدتر:\nابزارهایی مانند پمپ تزریق و لیزرهای جراحی درمان‌های دقیق‌تری ارائه می‌دهند.\nارتقای ایمنی بیمار:\nملزوماتی مانند کیسه ساکشن یکبار مصرف، خطر عفونت و انتقال بیماری را کاهش می‌دهند.\nکاهش استرس کارکن"
      },
      "keywords": "مقاله علمی آموزشی تجهیزات و ملزومات پزشکی"
    },
    {
      "id": "article-item-17226",
      "section": "academy",
      "url": {
        "fa": "/articles/17226/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: شاخص‌های کنترل عفونت بیمارستانی (/articles/17226/)\nخانه\n›\nمقالات\n› شاخص‌های کنترل عفونت بیمارستانی\nشاخص‌های کنترل عفونت بیمارستانی\nمقاله\n۳۰ مهر ۱۴۰۳\nزمان مطالعه: ۱۳ دقیقه\nشاخص‌های کنترل عفونت بیمارستانی: راهکاری برای کاهش هزینه‌ها و بهبود کیفیت خدمات پزشکی\nمقدمه\nکنترل عفونت‌های بیمارستانی\nیکی از مهم‌ترین چالش‌هایی است که نظام‌های بهداشتی و درمانی در سراسر دنیا با آن مواجه هستند. این عفونت‌ها نه تنها سلامت بیماران را به خطر می‌اندازند، بلکه باعث افزایش هزینه‌های درمانی، طولانی‌تر شدن مدت بستری بیماران و کاهش اعتماد عمومی به بیمارستان‌ها می‌شوند.\nراهکارهای موجود برای مدیریت این چالش چیست؟\nاستفاده از\nشاخص‌های کنترل عفونت\n، یکی از مؤثرترین روش‌ها برای پیشگیری و مدیریت این مشکل است. این شاخص‌ها به بیمارستان‌ها و مراکز درمانی کمک می‌کنند تا کیفیت خدمات بهداشتی را ارتقا دهند، از هزینه‌های اضافی جلوگیری کنند و رضایت بیماران را افزایش دهند.\nدر این مقاله، تلاش شده است تا با بررسی شاخص‌های کنترل عفونت بیمارستانی و ارائه اطلاعات دقیق، گامی مؤثر در ارتقای کیفیت خدمات درمانی و پیشگیری از\nعفونت‌های بیمارستانی\nبرداشته شود. همچنین نقش تجهیزات پزشکی مانند\nکیسه‌های ساکشن یکبار مصرف آبادیس\nدر کاهش عفونت‌ها و اهمیت آن‌ها در بیمارستان‌های ایران بررسی خواهد شد.\nتعریف و اهمیت شاخص‌های کنترل عفونت\nتعریف شاخص‌های کنترل عفونت\nشاخص‌های کنترل عفونت، ابزارها و معیارهای علمی هستند که به منظور ارزیابی و سنجش اثربخشی برنامه‌های پیشگیری و کنترل عفونت در بیمارستان‌ها و مراکز درمانی استفاده می‌شوند. این شاخص‌ها شامل مجموعه‌ای از اطلاعات کمی و کیفی هستند که جنبه‌های مختلف مدیریت عفونت، از جمله رعایت اصول بهداشت، نظارت بر روند ضدعفونی تجهیزات، و اجرای پروتکل‌های استاندارد را مورد بررسی قرار می‌دهند.\nبه بیان ساده‌تر، شاخص‌های کنترل عفونت به بیمارستان‌ها این امکان را می‌دهند که با جمع‌آوری داده‌های دقیق و قابل اعتماد، عملکرد خود را پایش کرده و نقاط ضعف و قوت برنامه‌های خود را شناسایی کنند. این شاخص‌ها هم در سطح ملی و هم در سطح بیمارستانی قابل استفاده هستند و "
      },
      "keywords": "مقاله علمی آموزشی شاخص‌های کنترل عفونت بیمارستانی"
    },
    {
      "id": "article-item-17269",
      "section": "academy",
      "url": {
        "fa": "/articles/17269/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: شرکت‌های دانش‌بنیان در صنعت تجهیزات پزشکی ایران (/articles/17269/)\nخانه\n›\nمقالات\n› شرکت‌های دانش‌بنیان در صنعت تجهیزات پزشکی ایران\nشرکت‌های دانش‌بنیان در صنعت تجهیزات پزشکی ایران\nمقاله\n۱۶ آبان ۱۴۰۳\nزمان مطالعه: ۸ دقیقه\nمقدمه\nامروزه پیشرفت‌های علمی و فناوری، صنایع مختلف را دستخوش تحول کرده‌اند و صنعت تجهیزات پزشکی نیز از این قاعده مستثنا نیست. در این میان، شرکت‌های دانش‌بنیان نقش مهمی در توسعه فناوری‌های نوین و ارائه راهکارهای بومی ایفا می‌کنند. این شرکت‌ها با تکیه بر دانش تخصصی، تحقیق و توسعه، و نوآوری‌های فناورانه، توانسته‌اند تحولی چشمگیر در تولید تجهیزات پزشکی ایجاد کنند و وابستگی به واردات را کاهش دهند و سهم قابل‌توجهی در تأمین نیازهای داخلی داشته باشند.\nبا رشد فناوری و افزایش نیاز مراکز درمانی به تجهیزات پیشرفته، حمایت از شرکت‌های دانش‌بنیان به یک ضرورت تبدیل شده است. این شرکت‌ها نه‌تنها کیفیت خدمات درمانی را بهبود می‌بخشند، بلکه موجب کاهش هزینه‌های نظام سلامت و افزایش توان رقابتی کشور در بازارهای بین‌المللی می‌شوند. بااین‌حال، مسیر رشد و توسعه برای این کسب‌وکارهای فناورانه همواره هموار نیست و چالش‌هایی مانند تأمین مالی، دریافت مجوزهای قانونی و رقابت با برندهای خارجی از موانع پیش روی آن‌ها محسوب می‌شوند.\nدر این مقاله، نقش شرکت‌های دانش‌بنیان در صنعت تجهیزات پزشکی را بررسی خواهیم کرد و به فرصت‌ها، چالش‌ها و راهکارهای توسعه این صنعت می‌پردازیم. همچنین، نمونه‌هایی از شرکت‌های موفق، ازجمله\nشرکت دانش‌بنیان مخازن طبی آبادیس\n، را معرفی خواهیم کرد که با نوآوری در تولید\nکیسه ساکشن یکبار مصرف\n، توانسته‌اند جایگاه ویژه‌ای در بازار تجهیزات پزشکی به دست آورند. هدف این مقاله، ارائه بینشی جامع در مورد تأثیر شرکت‌های دانش‌بنیان بر رشد و پیشرفت صنعت تجهیزات پزشکی و ضرورت حمایت از این بخش است.\nشرکت‌های دانش‌بنیان حوزه تجهیزات پزشکی\nتعریف شرکت‌های دانش‌بنیان\nشرکت‌های دانش‌بنیان حوزه تجهیزات پزشکی نقش مهمی در توسعه صنعت سلامت دارند. شرکت‌های دانش‌بنیان فعال در حوزه تجهیزات پزشکی، کسب‌وکارهایی هستند که با اتکا بر دانش فنی، فناوری‌های پیشرفته و تحقیقات"
      },
      "keywords": "مقاله علمی آموزشی شرکت‌های دانش‌بنیان در صنعت تجهیزات پزشکی ایران"
    },
    {
      "id": "article-item-17305",
      "section": "academy",
      "url": {
        "fa": "/articles/17305/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: صرفه‌جویی در مصرف آب با کیسه‌های ساکشن یکبار مصرف آبادیس (/articles/17305/)\nخانه\n›\nمقالات\n› صرفه‌جویی در مصرف آب با کیسه‌های ساکشن یکبار مصرف آبادیس\nصرفه‌جویی در مصرف آب با کیسه‌های ساکشن یکبار مصرف آبادیس\nمقاله\n۲۶ آبان ۱۴۰۳\nزمان مطالعه: ۲۳ دقیقه\nبررسی نقش‌ کیسه‌های ساکشن یکبار مصرف آبادیس در کاهش مصرف آب و بهبود عملکرد مراکز درمانی\nچکیده\nاستفاده از کیسه ساکشن یکبار مصرف در مراکز درمانی به عنوان یک راهکار مؤثر و کارآمد برای بهینه‌سازی مدیریت پساب های بیمارستانی، کاهش خطر انتقال عفونت‌های بیمارستانی و کاهش مصرف آب در بیمارستان ها شناخته شده است. سازمان بهداشت جهانی (WHO) نیز بر اهمیت مدیریت صحیح پساب ها و پسماندهای بیمارستانی تأکید دارد و توصیه می‌کند که با استفاده از روش‌های نوین، خطرات زیست‌محیطی و بهداشتی پسماندهای بیمارستانی کاهش یابد.\nشرکت آبادیس\nبا بهره‌گیری از فناوری‌های پیشرفته در تولید تجهیزات پزشکی، توانسته است نیاز مراکز درمانی را به روش‌های سنتی و پرهزینه کاهش داده و گام مهمی در راستای حفظ منابع زیست‌محیطی بردارد. این مقاله به بررسی اثرات\nکیسه ساکشن یکبار مصرف آبادیس\nدر مراکز درمانی و میزان صرفه‌جویی در مصرف آب می‌پردازد.\nبا توجه به افزایش نگرانی‌ها در مورد کمبود منابع آب و نیاز به کاهش مصرف آن در بخش‌های مختلف مراکز درمانی، استفاده از\nکیسه های ساکشن یکبار مصرف\nمی‌تواند نقش مهمی در کاهش مصرف آب در مراکز درمانی ایفا کند. در این مطالعه، داده‌های مربوط به مصرف آب قبل و بعد از استفاده از\nکیسه ساکشن یکبار مصرف آبادیس\nدر چندین مراکز درمانی تهران جمع‌آوری و تحلیل شده است. نتایج نشان می‌دهد که استفاده از این کیسه‌ها نه تنها باعث کاهش قابل توجه مصرف آب می‌شود، بلکه هزینه‌های مرتبط با شستشو و ضدعفونی تجهیزات ساکشن را نیز کاهش می‌دهد. این مقاله همچنین به بررسی مزایای بهداشتی و اقتصادی استفاده از\nکیسه ساکشن یکبار مصرف آبادیس\nمی‌پردازد و پیشنهاداتی را برای گسترش استفاده از این فناوری در مراکز درمانی ارائه می‌دهد.\nهمچنین، همکاری و ارتباط بین کادر درمان بیمارستان ها و شرکت\nآبادیس\nدر بهینه‌سازی کیفیت این محصول از طریق فرآیند PMCF مورد ارزیابی قرار گ"
      },
      "keywords": "مقاله علمی آموزشی صرفه‌جویی در مصرف آب با کیسه‌های ساکشن یکبار مصرف آبادیس"
    },
    {
      "id": "article-item-17402",
      "section": "academy",
      "url": {
        "fa": "/articles/17402/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: تجهیزات پزشکی مصرفی و ملزومات پزشکی مصرفی (/articles/17402/)\nخانه\n›\nمقالات\n› تجهیزات پزشکی مصرفی و ملزومات پزشکی مصرفی\nتجهیزات پزشکی مصرفی و ملزومات پزشکی مصرفی\nمقاله\n۷ آذر ۱۴۰۳\nزمان مطالعه: ۹ دقیقه\nتجهیزات پزشکی مصرفی و ملزومات پزشکی مصرفی: نقش کلیدی در بهبود ایمنی و کارایی مراکز درمانی\nچکیده\nتجهیزات و ملزومات پزشکی مصرفی از جمله مهم‌ترین اجزای سیستم‌های درمانی و بیمارستانی محسوب می‌شوند که تأثیر مستقیم بر کیفیت خدمات پزشکی و ایمنی بیماران دارند. این دسته از تجهیزات شامل انواع کیسه‌های ساکشن یکبار مصرف، سرنگ‌ها، دستکش‌های پزشکی، گازهای استریل و سایر اقلام ضروری برای فرایندهای درمانی و جراحی است. انتخاب صحیح و استاندارد این تجهیزات نقش بسزایی در کاهش عفونت‌های بیمارستانی و بهبود عملکرد مراکز درمانی دارد. در این مقاله، به بررسی جامع تجهیزات و ملزومات پزشکی مصرفی، ویژگی‌های کلیدی، استانداردهای لازم، و تأثیر آن‌ها بر بهبود روند درمان پرداخته خواهد شد. همچنین، اهمیت استفاده از محصولات دانش‌بنیان در این حوزه و نقش نوآوری در ارتقای کیفیت و کاهش هزینه‌های درمانی مورد بحث قرار می‌گیرد.\nکلمات کلیدی\n:\nتجهیزات پزشکی، ملزومات پزشکی مصرفی، کیسه ساکشن یکبار مصرف، استانداردهای پزشکی، کنترل عفونت بیمارستانی، نوآوری در تجهیزات پزشکی\nمقدمه\nدر سیستم‌های درمانی و بیمارستانی، کیفیت\nتجهیزات و ملزومات پزشکی\nمصرفی تأثیر مستقیمی بر سلامت بیماران و ایمنی کادر درمان دارد. در سال‌های اخیر، استفاده از\nتجهیزات پزشکی مصرفی\nو\nملزومات پزشکی مصرفی\nبه دلیل نقش حیاتی آن‌ها در\nکنترل عفونت‌های بیمارستانی\n، افزایش بهره‌وری و کاهش هزینه‌های درمانی، بیش از پیش مورد توجه قرار گرفته است. استفاده از این تجهیزات، به‌ویژه\nمحصولات یکبار مصرف،\nبه دلیل نقش حیاتی در\nکنترل عفونت‌های بیمارستانی\n، افزایش بهره‌وری و کاهش هزینه‌های درمانی، روزبه‌روز اهمیت بیشتری پیدا می‌کند.\nچرا تجهیزات پزشکی و ملزومات مصرفی اهمیت دارند؟\nتجهیزات پزشکی مصرفی شامل طیف گسترده‌ای از ابزارهای پزشکی یکبار مصرف و اقلام بهداشتی هستند که در بیمارستان‌ها و مراکز درمانی استفاده می‌شوند. این محصولات نه‌تنها از ا"
      },
      "keywords": "مقاله علمی آموزشی تجهیزات پزشکی مصرفی و ملزومات پزشکی مصرفی"
    },
    {
      "id": "article-item-17425",
      "section": "academy",
      "url": {
        "fa": "/articles/17425/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فینگرتیپ (رابط ساکشن) چیست؟ (/articles/17425/)\nخانه\n›\nمقالات\n› فینگرتیپ (رابط ساکشن) چیست؟\nفینگرتیپ (رابط ساکشن) چیست؟\nمقاله\n۱۷ آذر ۱۴۰۳\nزمان مطالعه: ۱۳ دقیقه\nبررسی جامع فینگرتیپ (رابط ساکشن) در تجهیزات پزشکی: ساختار، کاربردها و تأثیر آن در کنترل عفونت‌های بیمارستانی\nچکیده\nفینگرتیپ یا رابط ساکشن یکی از اجزای کلیدی سیستم‌های ساکشن پزشکی است که نقش مهمی در کنترل و تنظیم مکش مایعات و ترشحات ایفا می‌کند. این ابزار کوچک اما کاربردی، با قرار گرفتن میان\nلوله ساکشن\nو کاتتر مکش، امکان کنترل دقیق‌تر جریان مکش را برای کادر درمانی فراهم می‌سازد. کاربرد گسترده این ابزار در بخش‌های مختلف درمانی از جمله جراحی، مراقبت‌های ویژه، دندانپزشکی و کلینیک‌های زیبایی، موجب افزایش کارایی سیستم‌های ساکشن و بهبود عملکرد تجهیزات پزشکی شده است.\nیکی از مهم‌ترین مزایای فینگرتیپ، نقش آن در کاهش خطر\nانتقال عفونت‌های بیمارستانی\nاست.\nعفونت‌های بیمارستانی\nاز چالش‌های اساسی مراکز درمانی محسوب می‌شوند که می‌توانند منجر به افزایش مرگ‌ومیر، هزینه‌های درمانی و طولانی‌تر شدن دوره بستری بیماران شوند. استفاده از فینگرتیپ‌های یکبار مصرف، در مقایسه با مدل‌های قابل استریل، به میزان قابل توجهی خطر انتقال آلودگی و انتشار عوامل بیماری‌زا را کاهش می‌دهد. این ابزار با کاهش تماس مستقیم کادر درمان با ترشحات آلوده، به بهبود استانداردهای بهداشتی بیمارستان‌ها کمک کرده و نقش مهمی در پیشگیری از عفونت‌های بیمارستانی ایفا می‌کند.\nعلاوه بر این، فینگرتیپ‌ها از مواد با گرید پزشکی مانند PVC ساخته شده‌اند و طراحی ارگونومیک آن‌ها استفاده آسان و سریع را برای پزشکان و پرستاران فراهم می‌کند. کنترل دستی مکش، جلوگیری از آسیب به بافت‌های حساس و بهبود شرایط بهداشتی از دیگر مزایای این ابزار محسوب می‌شوند. با این حال، هزینه‌های جایگزینی مداوم در مدل‌های یکبار مصرف و تأثیرات زیست‌محیطی ناشی از پسماندهای پزشکی، از چالش‌های مرتبط با استفاده گسترده از این محصول به شمار می‌روند.\nنتایج بررسی‌ها نشان می‌دهند که نوآوری در طراحی و استفاده از مواد آنتی‌باکتریال می‌تواند به بهبود عملکرد فینگرتیپ‌ها و ک"
      },
      "keywords": "مقاله علمی آموزشی فینگرتیپ (رابط ساکشن) چیست؟"
    },
    {
      "id": "article-item-17431",
      "section": "academy",
      "url": {
        "fa": "/articles/17431/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: دستاوردهای شرکت مخازن طبی آبادیس در توسعه کیسه ساکشن یکبار مصرف (/articles/17431/)\nخانه\n›\nمقالات\n› دستاوردهای شرکت مخازن طبی آبادیس در توسعه کیسه ساکشن یکبار م…\nدستاوردهای شرکت مخازن طبی آبادیس در توسعه کیسه ساکشن یکبار مصرف\nمقاله\n۲۷ آذر ۱۴۰۳\nزمان مطالعه: ۹ دقیقه\nدستاوردهای شرکت مخازن طبی آبادیس در توسعه کیسه ساکشن یکبار مصرف: تحولی در مدیریت بیمارستانی و حفاظت از محیط زیست\nچکیده\nکیسه ساکشن یکبار مصرف یکی از فناوری‌های نوین در مدیریت مایعات عفونی بیمارستانی است که نقش مهمی در\nکنترل عفونت بیمارستانی\n، کاهش هزینه‌های عملیاتی و\nحفاظت از محیط زیست\nایفا می‌کند؛ روش‌های سنتی دفع مایعات عفونی، مانند استفاده از مخازن ساکشن دائمی، مشکلات متعددی از جمله مصرف بالای آب، نیاز به مواد ضدعفونی‌کننده، خطر انتقال آلودگی و هزینه‌های بالا را به همراه دارند؛ در این راستا، شرکت مخازن طبی آبادیس با تولید و توسعه کیسه ساکشن یکبار مصرف، تحولی اساسی در این حوزه ایجاد کرده است.\nدر این مقاله تأثیرات مثبت این فناوری را از جنبه‌های مختلف بررسی می‌ نماییم، نتایج نشان می‌دهد که استفاده از کیسه‌های ساکشن یکبار مصرف توانسته است میزان مصرف آب بیمارستانی را به‌طور چشمگیری کاهش دهد، از ورود پساب‌های عفونی به محیط زیست جلوگیری کند و بهره‌وری پرسنل درمانی را افزایش دهد. همچنین، این محصول با حذف نیاز به شست‌وشوی مخازن ساکشن آلوده، ایمنی کادر درمان را ارتقا داده و هزینه‌های مرتبط با مواد ضدعفونی‌کننده و نیروی انسانی را کاهش داده است.\nبررسی داده‌های آماری نشان می‌دهد که شرکت مخازن طبی آبادیس طی سال‌های اخیر، با توسعه کیسه‌های ساکشن، موفق به صرفه‌جویی میلیون‌ها لیتر آب در بیمارستان‌های ایران، عراق و عمان شده است. این نوآوری نه‌تنها باعث بهبود فرآیندهای بیمارستانی شده، بلکه با جلوگیری از انتشار عوامل بیماری‌زا به محیط زیست، گامی مؤثر در جهت توسعه پایدار و بهداشت عمومی برداشته است.\nبا توجه به این دستاوردها، کیسه ساکشن یکبار مصرف به‌عنوان یک راهکار مؤثر و استاندارد برای کنترل عفونت بیمارستانی و صرفه‌جویی در مصرف آب توصیه می‌شود. شرکت مخازن طبی آبادیس با تمرکز بر توسعه کیسه ساکشن و ارائه محصولات "
      },
      "keywords": "مقاله علمی آموزشی دستاوردهای شرکت مخازن طبی آبادیس در توسعه کیسه ساکشن یکبار مصرف"
    },
    {
      "id": "article-item-17488",
      "section": "academy",
      "url": {
        "fa": "/articles/17488/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: معرفی رشته مهندسی پزشکی (/articles/17488/)\nخانه\n›\nمقالات\n› معرفی رشته مهندسی پزشکی\nمعرفی رشته مهندسی پزشکی\nمقاله\n۴ دی ۱۴۰۳\nزمان مطالعه: ۹ دقیقه\nچکیده\nرشته مهندسی پزشکی یکی از مهم‌ترین حوزه‌های میان‌رشته‌ای است که ترکیبی از علوم مهندسی و پزشکی را برای توسعه فناوری‌های مرتبط با سلامت به کار می‌گیرد. این رشته با بهره‌گیری از اصول فیزیک، ریاضیات، الکترونیک، مکانیک و علوم زیستی، نقش مهمی در تولید و بهبود تجهیزات پزشکی دارد. هدف اصلی این رشته، ارتقای کیفیت مراقبت‌های پزشکی، افزایش دقت تشخیص بیماری‌ها و بهینه‌سازی روش‌های درمانی است.\nدر این مقاله، به معرفی کامل مهندسی پزشکی، تعداد واحدهای درسی، مقاطع تحصیلی، گرایش‌ها، دانشگاه‌های ارائه‌دهنده، بازار کار و فرصت‌های شغلی پرداخته می‌شود. همچنین، شرایط پذیرش در دانشگاه‌های معتبر داخلی و خارجی بررسی خواهد شد. علاوه بر این، مهارت‌های موردنیاز برای موفقیت در این رشته نیز مورد بحث قرار خواهد گرفت. در نهایت، نگاهی به آینده این رشته و پیش‌بینی‌های مرتبط با آن خواهیم داشت.\nمقدمه\nمهندسی پزشکی یکی از مهم‌ترین رشته‌های مهندسی است که به توسعه، طراحی، تولید و نگهداری تجهیزات پزشکی و فناوری‌های مرتبط با سلامت می‌پردازد. این رشته به دلیل ارتباط تنگاتنگ با علم پزشکی، مستلزم درک عمیقی از مفاهیم زیست‌شناسی، فیزیک، ریاضیات و مهندسی است.\nبا پیشرفت علم و فناوری، نقش مهندسان پزشکی در بهبود کیفیت زندگی بیماران، کاهش خطای انسانی در تشخیص بیماری‌ها و افزایش دقت در درمان بسیار پررنگ شده است. تجهیزات پیشرفته‌ای مانند دستگاه‌های تصویربرداری پزشکی، پروتزهای هوشمند، سیستم‌های مانیتورینگ بیماران و روبات‌های جراحی از جمله دستاوردهای این رشته هستند.\nاهمیت رشته مهندسی پزشکی در دنیای امروز\nرشد سریع فناوری‌های پزشکی و نیاز به دستگاه‌های دقیق و پیشرفته، این رشته را به یکی از حیاتی‌ترین زمینه‌های علمی تبدیل کرده است. برخی از کاربردهای حیاتی این رشته شامل:\nافزایش دقت در تشخیص بیماری‌ها: تصویربرداری پزشکی با کمک MRI، سی‌تی‌اسکن و سونوگرافی.\nبهبود روش‌های درمانی: طراحی تجهیزات پیشرفته جراحی و سیستم‌های کنترل از ر"
      },
      "keywords": "مقاله علمی آموزشی معرفی رشته مهندسی پزشکی"
    },
    {
      "id": "article-item-17496",
      "section": "academy",
      "url": {
        "fa": "/articles/17496/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: توسعه پایدار در تجهیزات پزشکی؛ گامی به‌سوی حفظ محیط زیست (/articles/17496/)\nخانه\n›\nمقالات\n› توسعه پایدار در تجهیزات پزشکی؛ گامی به‌سوی حفظ محیط زیست\nتوسعه پایدار در تجهیزات پزشکی؛ گامی به‌سوی حفظ محیط زیست\nمقاله\n۱۴ دی ۱۴۰۳\nزمان مطالعه: ۲۵ دقیقه\nچکیده\nتوسعه پایدار به‌عنوان یک رویکرد جامع در جهت حفاظت از محیط زیست، بهبود کیفیت زندگی بشر و بهره‌برداری بهینه از منابع طبیعی، به یک ضرورت جهانی تبدیل شده است. در این مقاله، ارتباط میان توسعه پایدار و صنعت تجهیزات پزشکی بررسی شده است. این صنعت که نقشی حیاتی در بهبود سلامت انسان‌ها ایفا می‌کند، همزمان با چالش‌هایی نظیر مصرف زیاد پلاستیک،\nپسماندهای پزشکی\nو اثرات منفی زیست‌محیطی روبرو است. مقاله به معرفی اهداف جهانی توسعه پایدار (SDGs) و ارکان آن شامل ابعاد اقتصادی، اجتماعی و زیست‌محیطی پرداخته و نقش کلیدی صنعت تجهیزات پزشکی در تحقق این اهداف را مورد توجه قرار داده است. همچنین، به راهکارهایی برای هم‌راستاسازی این صنعت با اهداف توسعه پایدار، مانند استفاده از مواد زیست‌تخریب‌پذیر و طراحی‌های قابل بازیافت، اشاره شده است.\nدر این راستا، شرکت‌هایی نظیر\nSerres\n،\nPhilips\nو\nمخازن طبی آبادیس\nبه‌عنوان نمونه‌هایی از پیشگامان در این مسیر معرفی شده‌اند. در نهایت، مقاله تأکید دارد که برای دستیابی به یک صنعت تجهیزات پزشکی پایدار در ایران و منطقه، مشارکت همه‌جانبه از سوی تمامی ذینفعان، از جمله دولت‌ها، صنایع و مصرف‌کنندگان، ضروری است.\nکلمات کلیدی:\nتوسعه پایدار، تجهیزات پزشکی، محیط زیست، مواد زیست‌تخریب‌پذیر، بازیافت، مسئولیت اجتماعی، نوآوری سبز، پسماند پزشکی، شرکت مخازن طبی آبادیس\nمقدمه\nتوسعه پایدار مفهومی است که هدف آن ایجاد تعادل بین رشد اقتصادی،\nحفظ محیط زیست\nو بهبود کیفیت زندگی اجتماعی است. این مفهوم، اساس ساخت آینده‌ای پایدار و مسئولانه برای نسل‌های حال و آینده به شمار می‌آید.\nدر این میان، صنعت تجهیزات پزشکی به عنوان یکی از ارکان حیاتی نظام سلامت، نقشی کلیدی در بهبود کیفیت زندگی ایفا می‌کند. با این حال، تولید، مصرف و دفع تجهیزات پزشکی نیز می‌تواند پیامدهای قابل‌توجهی برای محیط زیست داشته باشد؛ از جمله تولید زباله‌های "
      },
      "keywords": "مقاله علمی آموزشی توسعه پایدار در تجهیزات پزشکی؛ گامی به‌سوی حفظ محیط زیست"
    },
    {
      "id": "article-item-17551",
      "section": "academy",
      "url": {
        "fa": "/articles/17551/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: معرفی رشته پرستاری | بازار کار، دانشگاه‌ها، مهاجرت (/articles/17551/)\nخانه\n›\nمقالات\n› معرفی رشته پرستاری | بازار کار، دانشگاه‌ها، مهاجرت\nمعرفی رشته پرستاری | بازار کار، دانشگاه‌ها، مهاجرت\nمقاله\n۲۰ دی ۱۴۰۳\nزمان مطالعه: ۱۳ دقیقه\nراهنمای کامل رشته پرستاری | بازار کار، دانشگاه‌ها، مهاجرت و نقش در کنترل عفونت\nچکیده\nرشته پرستاری یکی از مهم‌ترین و پرطرفدارترین شاخه‌های علوم پزشکی است که نقش اساسی در ارتقاء سلامت فردی و اجتماعی دارد. در این مقاله، به معرفی جامع رشته پرستاری، ساختار تحصیلی این رشته در ایران، فرصت‌های شغلی در داخل و خارج از کشور، مسیرهای اپلای و مهاجرت، و ویژگی‌های شخصیتی مورد نیاز برای موفقیت در این حرفه می‌پردازیم.\nهمچنین با توجه به نقش کلیدی پرستاران در کنترل عفونت، اهمیت استفاده از تجهیزات پزشکی استاندارد و ایمن مانند کیسه ساکشن یکبار مصرف مورد بررسی قرار گرفته است.\nهدف این مقاله، افزایش آگاهی عمومی، ارتقاء جایگاه علمی و شغلی پرستاران، است.\nکلمات کلیدی:\nپرستاری، رشته پرستاری، بازار کار پرستاری، اپلای پرستاری، آموزش پرستاری\nمقدمه\nپرستاری یکی از ستون‌های اصلی نظام سلامت در هر جامعه است. این حرفه، علاوه بر اینکه یک مسیر شغلی پایدار و انسانی به شمار می‌رود، نقش بسیار مهمی در پیشگیری، مراقبت و کنترل عفونت‌ها در بیمارستان‌ها و مراکز درمانی ایفا می‌کند.\nبا افزایش جمعیت، سالمند شدن جوامع و بروز بحران‌های بهداشتی در سراسر جهان، نیاز به پرستاران متخصص و توانمند بیش از هر زمان دیگری احساس می‌شود.\nدر سال‌های اخیر، رشته پرستاری به یکی از محبوب‌ترین گزینه‌های تحصیلی در میان داوطلبان علوم پزشکی تبدیل شده است. ترکیبی از امنیت شغلی، فرصت‌های مهاجرتی، و امکان خدمت به جامعه، این رشته را به چشم‌اندازی جذاب برای علاقه‌مندان به حوزه سلامت تبدیل کرده است. در این مقاله با نگاهی جامع و کاربردی، به بررسی همه‌جانبه رشته پرستاری می‌پردازیم.\nرشته پرستاری چیست؟\nتعریف و اهمیت رشته پرستاری\nرشته پرستاری یکی از مهم‌ترین و حساس‌ترین شاخه‌های علوم پزشکی است که تمرکز آن بر ارائه مراقبت‌های درمانی، حمایتی و آموزشی به بیماران در تمامی مراحل زندگی قرار دارد.\nپرستاران"
      },
      "keywords": "مقاله علمی آموزشی معرفی رشته پرستاری | بازار کار، دانشگاه‌ها، مهاجرت"
    },
    {
      "id": "article-item-17561",
      "section": "academy",
      "url": {
        "fa": "/articles/17561/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: محصولات و تجهیزات پزشکی پلیمری (/articles/17561/)\nخانه\n›\nمقالات\n› محصولات و تجهیزات پزشکی پلیمری\nمحصولات و تجهیزات پزشکی پلیمری\nمقاله\n۱۰ بهمن ۱۴۰۳\nزمان مطالعه: ۱۲ دقیقه\nمحصولات پزشکی پلیمری؛ دسته‌بندی، ویژگی‌ها و نقش آن‌ها در کنترل عفونت بیمارستانی\nچکیده\nتجهیزات پزشکی پلیمری نقش مهمی در صنعت سلامت و درمان ایفا می‌کنند. این مقاله به بررسی ویژگی‌ها، مزایا، معایب و دسته‌بندی تجهیزات پزشکی پلیمری می‌پردازد. هدف از این مطالعه، تحلیل اهمیت پلیمرها در تولید تجهیزات پزشکی، ارزیابی تأثیرات آن‌ها بر بهبود کیفیت خدمات درمانی، و بررسی چالش‌های زیست‌محیطی مرتبط با این محصولات است.\nنتایج نشان می‌دهد که پلیمرها به دلیل سبکی، انعطاف‌پذیری، مقاومت شیمیایی و زیست‌سازگاری، جایگاه ویژه‌ای در تولید تجهیزات پزشکی دارند. در عین حال، چالش‌هایی مانند مشکلات بازیافت، پایداری زیستی و مخاطرات زیست‌محیطی نیز وجود دارد. پیشرفت در فناوری‌های پلیمرهای زیست‌تخریب‌پذیر و توسعه روش‌های پایدار تولید تجهیزات پزشکی، می‌تواند آینده‌ای روشن‌تر برای این صنعت رقم بزند. در نهایت، به بررسی نقش شرکت‌های دانش‌بنیان، از جمله\nمخازن طبی آبادیس\n، در توسعه تجهیزات پزشکی پلیمری نوین پرداخته شده است.\nواژه‌های کلیدی:\nتجهیزات پزشکی، محصولات پزشکی پلیمری، پلیمرهای زیست‌سازگار\nمقدمه\nتعریف تجهیزات پزشکی پلیمری\nتجهیزات پزشکی پلیمری به دسته‌ای از محصولات و ابزارهای پزشکی گفته می‌شود که در ساخت آن‌ها از مواد پلیمری استفاده شده است. این تجهیزات شامل انواع وسایل یکبار مصرف، دستگاه‌های پزشکی، ایمپلنت‌ها، بسته‌بندی‌های استریل و سایر ابزارهای کاربردی در حوزه سلامت هستند. پلیمرها به دلیل خواص فیزیکی و شیمیایی منحصربه‌فرد خود، جایگزین بسیاری از مواد سنتی مانند فلز و شیشه در تولید تجهیزات پزشکی شده‌اند.\nاهمیت استفاده از پلیمرها در پزشکی\nپلیمرها نقش کلیدی در توسعه تجهیزات پزشکی مدرن دارند. ویژگی‌هایی مانند\nسبکی، انعطاف‌پذیری، زیست‌سازگاری، مقاومت در برابر شکستگی، و قابلیت استریل‌سازی\n، پلیمرها را به انتخابی ایده‌آل برای تولید تجهیزات پزشکی تبدیل کرده است. علاوه بر این، پلیمرها می‌توانند "
      },
      "keywords": "مقاله علمی آموزشی محصولات و تجهیزات پزشکی پلیمری"
    },
    {
      "id": "article-item-17588",
      "section": "academy",
      "url": {
        "fa": "/articles/17588/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: چرا کیسه ساکشن یکبار مصرف می‌تواند جان بیماران را نجات دهد؟ (/articles/17588/)\nخانه\n›\nمقالات\n› چرا کیسه ساکشن یکبار مصرف می‌تواند جان بیماران را نجات دهد؟\nچرا کیسه ساکشن یکبار مصرف می‌تواند جان بیماران را نجات دهد؟\nمقاله\n۲۲ اردیبهشت ۱۴۰۴\nزمان مطالعه: ۱۵ دقیقه\nهدف\nبررسی مقرون به صرفه بودن باتل ساکشن یکبار مصرف در بیمارستان امام حسن(ع) با استفاده از مقالات مروری\nمقدمه\nعفونت‌های مرتبط با مراقبت‌های بهداشتی باعث بروز مرگ و ناخوشی در بیماران، به ویژه در بخش مراقبت ویژه می‌شوند؛ روش‌ها و دستورالعمل‌های مختلفی برای کنترل این عفونت‌ها وجود دارد که بخشی از این دستورالعمل ها درباره ساکشن وتجهیزات آن است.\nعفونت های مرتبط با مراقبت های بهداشتی (HAIs)علت اصلی مرگ و ناتوانی قابل پیشگیری در بین بیماران بستری در بیمارستان است. با توجه به مراکز کنترل و پیشگیری از بیماری(CDC)، عوارض یا عفونت‌های ثانویه به کاشت دستگاه یا جراحی به عنوان HAI شناخته می شود. به طور خاص، CDCعفونت های محل جراحی، عفونت جریان خون، عفونت های دستگاه ادراری مرتبط با کاتتر و پنومونی های مرتبط با ونتیلاتور را نظارت می کند (بوئو و کیس، 2017.).\nوجود لوله تراشه شانس VAP را افزایش می دهد، زیرا مکانیسم های دفاعی طبیعی مجاری هوایی بیماران را کاهش می دهد. به عنوان مثال،کاهش رفلکس سرفه به میکروارگانیسم ها اجازه می دهد تا به دستگاه تنفسی تحتانی دسترسی پیدا کنند. استنشاق مداوم قطرات کوچک اوروفارنکس (Subglottic) مکانیسم اصلی VAP است(واترز و همکاران، 2018).\nپنومونی اولیه معموالً به دلیل میکرواسپیراسیون کلونی های باکتریایی نازوفارنکس رخ می دهد، اما ارتباط ضعیفی بین پنومونی دیررس و میکروآسپیراسیون وجود دارد. برای کاهش آسپیراسیون ترشحات، استفاده از کاف لوله تراشه در بیماران انتوبه شده و استفاده از ساکشن متناوب یا مداوم ترشحات اوروفارنکس پیشنهاد می شود.(پاگوتو و همکاران، 2008؛ دزفولیان و همکاران، 2005).\nپنومونی بیمارستانی یک عارضه شایع در بیماران بستری در بخش مراقبت های ویژه (ICU) است. از ساکشن داخل تراشه در پاکسازی مجاری هوایی از ترشحات در بیماران تحت تهویه مکانیکی استفاده می شود. انجام دقیق ساکشن برای جلوگیری"
      },
      "keywords": "مقاله علمی آموزشی چرا کیسه ساکشن یکبار مصرف می‌تواند جان بیماران را نجات دهد؟"
    },
    {
      "id": "article-item-17605",
      "section": "academy",
      "url": {
        "fa": "/articles/17605/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: اولین گزارش توسعه پایدار شرکت دانش‌بنیان مخازن طبی آبادیس تا پایان سال ۱۴۰۳ (/articles/17605/)\nخانه\n›\nمقالات\n› اولین گزارش توسعه پایدار شرکت دانش‌بنیان مخازن طبی آبادیس تا…\nاولین گزارش توسعه پایدار شرکت دانش‌بنیان مخازن طبی آبادیس تا پایان سال ۱۴۰۳\nمقاله\n۷ فروردین ۱۴۰۴\nزمان مطالعه: ۲۱ دقیقه\n(بر اساس سند تعهد به اهداف توسعه پایدار سازمان ملل متحد\n– UN SDGs\n، مصوب هیئت‌مدیره و سهام‌داران در اسفند\n۱۴۰۲)\nچکیده\nدر عصر حاضر، توسعه پایدار به یکی از مهم‌ترین الزامات صنایع بهداشتی و درمانی، به‌ویژه در حوزه تجهیزات پزشکی، تبدیل شده است؛\nشرکت دانش‌بنیان مخازن طبی آبادیس\n، به‌عنوان نخستین و بزرگ‌ترین تولیدکننده\nکیسه ساکشن یک‌بارمصرف\nدر ایران، با رویکردی مسئولانه، گام‌های مؤثری در راستای حفظ محیط زیست و ارتقای سلامت جامعه برداشته است.\nاز جمله این اقدامات می‌توان به\nپروژه کاشت درخت در زاگرس\n(در دو فاز ۴۰۰ و ۶۰۰ اصله نهال)،\nطراحی کارخانه سبز\nبا هدف کاهش مصرف انرژی، و\nتولید محصولات پایدار و ایمن\nاشاره کرد.\nاستفاده از کیسه‌های ساکشن آبادیس، علاوه بر کنترل بهینه پسماندهای بیمارستانی، منجر به\nصرفه‌جویی\n۳۸\nمیلیون لیتر آب تا پایان سال\n۱۴۰۳\nو افزایش قابل توجه ایمنی محیط درمانی شده است.\nاین گزارش با هدف بررسی اقدامات زیست‌محیطی آبادیس و برنامه‌های توسعه پایدار تا سال 1403 تدوین شده است. نتایج نشان می‌دهد که توجه هم‌زمان به جنبه‌های زیست‌محیطی، اقتصادی و اجتماعی\nتوسعه پایدار\n، می‌تواند نقشی کلیدی در ارتقاء کیفیت خدمات درمانی و حفاظت از منابع طبیعی ایفا کند.\nمقدمه\nتوسعهٔ پایدار\n، به‌عنوان یکی از محورهای اصلی پیشرفت در قرن بیست‌ویکم، جایگاهی کلیدی در صنایع حساس و حیاتی، به‌ویژه در حوزهٔ\nتجهیزات پزشکی\nیافته است. توجهِ هم‌زمان به\nحفظ محیط‌زیست، بهره‌وری منابع\nو\nارتقای کیفیت خدمات درمانی\n، سه رکن اساسی این رویکرد را تشکیل می‌دهند.\nشرکت دانش‌بنیان مخازن طبی آبادیس\n، به‌عنوان نخستین و بزرگ‌ترین تولیدکنندهٔ\nکیسه‌های ساکشن یک‌بارمصرف\nدر ایران، با درک این ضرورت، از ابتدای تأسیس تاکنون\nرویکردی پایدار و مسئولانه\nرا در دستور کار خود قرار داده است. اقدامات این شرکت در زمینهٔ\nحفاظت از محیط‌زیست، کنترل"
      },
      "keywords": "مقاله علمی آموزشی اولین گزارش توسعه پایدار شرکت دانش‌بنیان مخازن طبی آبادیس تا پایان سال ۱۴۰۳"
    },
    {
      "id": "article-item-17748",
      "section": "academy",
      "url": {
        "fa": "/articles/17748/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: طبقه بندی تجهیزات پزشکی T1 تا T4 و فرصت‌های تولید داخل (/articles/17748/)\nخانه\n›\nمقالات\n› طبقه بندی تجهیزات پزشکی T1 تا T4 و فرصت‌های تولید داخل\nطبقه بندی تجهیزات پزشکی T1 تا T4 و فرصت‌های تولید داخل\nمقاله\n۱ خرداد ۱۴۰۴\nزمان مطالعه: ۶ دقیقه\nچکیده\nبا توجه به اهمیت روزافزون تجهیزات پزشکی در نظام سلامت و چالش‌های واردات ناشی از تحریم‌ها و نوسانات ارزی، بومی‌سازی تولید تجهیزات پزشکی به یک ضرورت راهبردی تبدیل شده است. طبقه‌بندی تجهیزات پزشکی به سطوح T1 تا T4، چارچوبی برای سیاست‌گذاری و حمایت از تولیدکنندگان داخلی فراهم کرده که هر سطح دارای ویژگی‌ها، فرصت‌ها و چالش‌های خاص خود است. این مقاله به بررسی دقیق سیاست‌های حمایتی موجود، فرصت‌های سرمایه‌گذاری، موانع و راهکارهای توسعه تولید داخلی تجهیزات پزشکی در ایران می‌پردازد.\nمقدمه\nتجهیزات پزشکی از جمله کالاهای حیاتی در ارائه خدمات بهداشتی و درمانی هستند که نقش مستقیم در حفظ و ارتقای سلامت جامعه دارند. وابستگی کشور به واردات این تجهیزات، به ویژه در شرایط تحریم و نوسانات ارزی، مشکلات فراوانی به همراه داشته است. علاوه بر هزینه‌های بالای واردات، وابستگی به فناوری خارجی می‌تواند منجر به تاخیر در تامین و کاهش کیفیت خدمات شود. در این شرایط، تولید داخل تجهیزات پزشکی نه تنها از منظر اقتصادی بلکه از نظر امنیت ملی و سلامت عمومی اهمیت فراوان دارد.\nیکی از راهکارهای موثر در مدیریت این موضوع، طبقه‌بندی تجهیزات پزشکی به سطوح مختلف است تا با شناخت توانمندی‌ها و نیازهای هر سطح، سیاست‌های حمایتی دقیق‌تری تدوین شود. طبقه‌بندی T1 تا T4، از تجهیزات ساده و پایه تا دستگاه‌های پیچیده و فناوری‌محور را شامل می‌شود.\nطبقه‌بندی تجهیزات پزشکی T1 تا T4\nسطح T1:\nتجهیزات ساده و پرمصرف که فناوری ساخت آن‌ها در سطح ابتدایی است و اغلب مواد اولیه و فناوری آن در داخل کشور قابل تامین است. نمونه‌هایی از این تجهیزات شامل سرنگ‌ها، دستکش‌های پزشکی، بانداژها و فشارسنج‌های مکانیکی هستند. تولید این تجهیزات اغلب توسط شرکت‌های کوچک و متوسط قابل انجام است و بازار داخلی به شدت نیازمند آن‌هاست.\nسطح T2:\nتجهیزات نیمه‌پیشرفته که علاوه بر نیاز به مواد اولیه خاص"
      },
      "keywords": "مقاله علمی آموزشی طبقه بندی تجهیزات پزشکی T1 تا T4 و فرصت‌های تولید داخل"
    },
    {
      "id": "article-item-17756",
      "section": "academy",
      "url": {
        "fa": "/articles/17756/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: لیبل اصالت در تجهیزات پزشکی (/articles/17756/)\nخانه\n›\nمقالات\n› لیبل اصالت در تجهیزات پزشکی\nلیبل اصالت در تجهیزات پزشکی\nمقاله\n۱۵ خرداد ۱۴۰۴\nزمان مطالعه: ۴ دقیقه\nچکیده\nدر دنیای امروز که تجهیزات پزشکی نقشی حیاتی در تشخیص، درمان و مراقبت‌های بهداشتی ایفا می‌کنند، نظارت بر اصالت و سلامت این محصولات اهمیت بسزایی دارد. ورود تجهیزات تقلبی و فاقد مجوز می‌تواند عواقب جبران‌ناپذیری برای بیماران و نظام سلامت به همراه داشته باشد. در همین راستا، «لیبل اصالت» به‌عنوان ابزاری کلیدی برای شناسایی و رهگیری تجهیزات مجاز معرفی شده است. این لیبل شامل اطلاعاتی همچون کد رهگیری (UID)، سری ساخت، تاریخ تولید و انقضا، بارکد دوبعدی، نام شرکت تولیدکننده و واردکننده، و همچنین رنگ‌هایی با معانی مشخص (سبز، زرد، آبی، نارنجی، قرمز) است که هرکدام نشان‌دهنده‌ی وضعیت مجوز و سلامت قانونی محصول می‌باشند.\nاین مقاله به بررسی ساختار، عملکرد، مزایا، نحوه استعلام و چالش‌های اجرایی سیستم لیبل اصالت پرداخته و بر اهمیت آموزش و آگاه‌سازی مصرف‌کنندگان و مسئولان فنی تأکید می‌کند. با اجرای صحیح این سیستم و افزایش شفافیت اطلاعات، می‌توان گامی مؤثر در مسیر ایمن‌سازی بازار تجهیزات پزشکی و ارتقای سلامت جامعه برداشت.\nمقدمه\nبا گسترش روزافزون بازار تجهیزات پزشکی در کشور، لزوم نظارت بر اصالت و سلامت این محصولات بیش از پیش احساس می‌شود. تجهیزات تقلبی و غیرمجاز می‌توانند سلامت بیماران را به خطر بیندازند و کیفیت خدمات درمانی را کاهش دهند. به همین منظور، سازمان غذا و دارو، لیبل اصالت را به عنوان ابزاری برای کنترل و تایید محصولات وارداتی و تولید داخل طراحی کرده است.\nلیبل اصالت چیست؟\nلیبل اصالت یک برچسب حاوی اطلاعات شناسنامه‌ای و امنیتی است که بر روی بسته‌بندی محصولات سلامت‌محور مانند داروها، تجهیزات پزشکی، مکمل‌ها و فرآورده‌های آرایشی-بهداشتی درج می‌شود. این لیبل امکان استعلام قانونی بودن محصول را به کمک سامانه‌های دیجیتال برای مصرف‌کننده فراهم می‌کند.\nاجزای اصلی لیبل اصالت\n1. UID: کد رهگیری یکتای ۱۶ رقمی که برای هر بسته منحصر به‌فرد است.\n2. GTIN: شماره جهانی کالا که نوع محصول را"
      },
      "keywords": "مقاله علمی آموزشی لیبل اصالت در تجهیزات پزشکی"
    },
    {
      "id": "article-item-17781",
      "section": "academy",
      "url": {
        "fa": "/articles/17781/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کاربرد PVC مدیکال گرید در تولید لوله ساکشن (/articles/17781/)\nخانه\n›\nمقالات\n› کاربرد PVC مدیکال گرید در تولید لوله ساکشن\nکاربرد PVC مدیکال گرید در تولید لوله ساکشن\nمقاله\n۱۷ تیر ۱۴۰۴\nزمان مطالعه: ۹ دقیقه\nمقدمه\nدر صنعت تجهیزات پزشکی، انتخاب مواد اولیه‌ای که هم از نظر عملکردی مؤثر باشند و هم از نظر بهداشتی ایمن باشند اهمیت بالایی دارد. یکی از موادی که طی دهه‌های اخیر جایگاه ویژه‌ای در تولید لوازم مصرفی پزشکی پیدا کرده، PVC مدیکال گرید (پلی‌وینیل کلراید درجه پزشکی) است. این ماده به دلیل خواص خاص فیزیکی، شیمیایی و زیستی خود، گزینه‌ای بسیار مناسب برای ساخت تجهیزات پزشکی یک‌بار مصرف مانند لوله ساکشن (ساکشن تیوب) به شمار می‌رود.\nدر این مقاله که توسط مجموعه‌ی ما در «مخازن طبی آبادیس» تهیه شده، به بررسی دقیق ویژگی‌ها و کاربردهای PVC مدیکال گرید در تولید ساکشن تیوب می‌پردازیم، شرکت‌های معتبر جهانی استفاده‌کننده از آن را معرفی می‌کنیم و دلایل انتخاب این ماده در تولیدات خودمان را شرح می‌دهیم.\nPVC\nمدیکال گرید چیست؟\nPVC مدیکال گرید نوعی پلیمر ترموپلاستیک است که به‌طور خاص برای استفاده در کاربردهای پزشکی و دارویی طراحی شده است. این ماده از مونومر وینیل کلراید ساخته می‌شود، اما ترکیب شیمیایی آن به گونه‌ای اصلاح شده است که برای تماس مستقیم با بدن ایمن باشد. به این منظور از پلاستی‌سایزرهای زیست‌سازگار و فاقد DEHP مانند TOTM و DINCH استفاده می‌شود. آنچه PVC مدیکال گرید را از دیگر انواع PVC متمایز می‌کند، ترکیب خاص آن و رعایت دقیق استانداردهای بهداشتی و زیست‌سازگار است. این ماده با بدن انسان کاملاً سازگار بوده، غیرسمی است و هیچ‌گونه واکنش آلرژیک یا التهابی ایجاد نمی‌کند. ویژگی‌های منحصربه‌فرد PVC مدیکال گرید، آن را به گزینه‌ای ایده‌آل برای تولید تجهیزات پزشکی تبدیل کرده است. انعطاف‌پذیری بالا، شفافیت، قابلیت استریل‌پذیری، پایداری شیمیایی و دوام مناسب در برابر تغییرات دما و محیطی از جمله مزایای اصلی این ماده هستند.\nهمچنین، PVC پزشکی برخلاف برخی پلاستیک‌های صنعتی، فاقد ترکیبات مضر مانند فتالات‌های خطرناک یا لاتکس حساسیت‌زا است. این ویژگی به‌ویژه در محصو"
      },
      "keywords": "مقاله علمی آموزشی کاربرد PVC مدیکال گرید در تولید لوله ساکشن"
    },
    {
      "id": "article-item-17796",
      "section": "academy",
      "url": {
        "fa": "/articles/17796/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: نحوه شست و شوی مخازن ساکشن ثابت و مدیریت ایمن کیسه‌های ساکشن یکبار مصرف در مراکز درمانی (/articles/17796/)\nخانه\n›\nمقالات\n› نحوه شست و شوی مخازن ساکشن ثابت و مدیریت ایمن کیسه‌های ساکشن…\nنحوه شست و شوی مخازن ساکشن ثابت و مدیریت ایمن کیسه‌های ساکشن یکبار مصرف در مراکز درمانی\nمقاله\n۱۴ تیر ۱۴۰۴\nزمان مطالعه: ۶ دقیقه\nراهنمای علمی، عملی و مدیریتی بر مبنای استانداردهای WHO و CDC\nمقدمه\nدر دهه‌های اخیر، افزایش مقاومت میکروبی، گسترش بیماری‌های عفونی و الزامات روزافزون ایمنی بیمار، بیمارستان‌ها و مراکز درمانی را با چالش‌های جدی مواجه کرده است. بر اساس گزارش سازمان جهانی بهداشت (WHO)، عفونت‌های مرتبط با مراقبت‌های بهداشتی (Healthcare-Associated Infections, HAIs) سالانه میلیون‌ها بیمار را در سراسر جهان درگیر می‌کنند و یکی از منابع بالقوه این آلودگی‌ها، تجهیزات پزشکی است که به‌طور مستقیم با ترشحات و مایعات بدن بیمار در تماس هستند.\nیکی از مهم‌ترین این تجهیزات، دستگاه‌های ساکشن است که برای جمع‌آوری خون، ترشحات تنفسی، مایعات جراحی و سایر مواد آلوده به‌کار می‌رود. در صورت عدم مدیریت صحیح، این دستگاه‌ها می‌توانند منبع انتقال عفونت‌هایی مانند هپاتیت B و C، HIV، MRSA، و باکتری‌های مقاوم چندگانه باشند.\nبه طور کلی، دستگاه‌های ساکشن بیمارستانی در دو گروه اصلی قرار می‌گیرند:\n1. مخازن ساکشن ثابت (قابل شست‌وشو)\n2.\nکیسه‌های ساکشن یکبار مصرف\n(Disposable suction liner bags)\nاین مقاله با رویکردی تحلیلی و بر پایه استانداردهای بین‌المللی از جمله WHO، CDC و AAMI، به بررسی علمی و کاربردی هر دو سیستم پرداخته، سپس برتری‌های سیستم مدرن یعنی\nکیسه‌‌ های ساکشن یکبار مصرف\nرا در مقایسه با سیستم سنتی نشان می‌دهد.\nبخش اول: شست‌وشو و ضدعفونی مخازن ساکشن ثابت\n۱-۱. ویژگی‌های ساختاری\nمخازن ساکشن ثابت عموماً از پلی‌کربنات یا پلی‌پروپیلن ساخته می‌شوند که قابلیت مقاومت در برابر حرارت و مواد شیمیایی را دارند. این مخازن بخشی از سیستم مرکزی مکش بیمارستانی هستند و پس از هر بار استفاده باید کاملاً شسته، ضدعفونی و خشک شوند.\n۱-۲. مراحل استاندارد شست‌وشو (طبق WHO و CDC)\n1. ایمنی فردی (PPE): استفاده از دستکش مقاوم، ماسک N95 یا جراحی، عی"
      },
      "keywords": "مقاله علمی آموزشی نحوه شست و شوی مخازن ساکشن ثابت و مدیریت ایمن کیسه‌های ساکشن یکبار مصرف در مراکز درمانی"
    },
    {
      "id": "article-item-17936",
      "section": "academy",
      "url": {
        "fa": "/articles/17936/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: استانداردهای موجود در تولید کیسه ساکشن یکبار مصرف (/articles/17936/)\nخانه\n›\nمقالات\n› استانداردهای موجود در تولید کیسه ساکشن یکبار مصرف\nاستانداردهای موجود در تولید کیسه ساکشن یکبار مصرف\nمقاله\n۱۹ مرداد ۱۴۰۴\nزمان مطالعه: ۱۱ دقیقه\nمقدمه\nامروزه با پیشرفت علوم پزشکی و گسترش خدمات درمانی، استفاده از تجهیزات پزشکی یکبار مصرف به عنوان بخشی جدایی‌ناپذیر از فرآیند درمان و جراحی مطرح شده است. یکی از این تجهیزات،\nکیسه ساکشن یکبار مصرف\nاست که نقش حیاتی در جمع‌آوری، ذخیره و دفع ایمن مایعات و ترشحات پزشکی ایفا می‌کند. این وسیله به ظاهر ساده، در عمل می‌تواند تأثیر مستقیمی بر ایمنی بیمار، کنترل عفونت‌های بیمارستانی و حتی حفاظت از محیط زیست داشته باشد.\nدر گذشته، استفاده از مخازن و سیستم‌های ساکشن دائمی رایج بود که نیاز به شست‌وشو و ضدعفونی داشتند. این فرآیند نه تنها وقت‌گیر و پرهزینه بود، بلکه در صورت انجام ناقص، می‌توانست به انتشار عوامل بیماری‌زا و افزایش خطر ابتلا به عفونت‌های بیمارستانی منجر شود. به همین دلیل، تولید و استفاده از کیسه‌های ساکشن یکبار مصرف به عنوان یک راهکار ایمن، بهداشتی و مقرون‌به‌صرفه در بسیاری از مراکز درمانی جهان گسترش یافته است.\nبا این حال، استفاده ایمن و مؤثر از این محصول تنها در صورتی امکان‌پذیر است که مطابق با استانداردهای ملی و بین‌المللی طراحی و تولید شود. استانداردها مجموعه‌ای از الزامات فنی و کیفی هستند که رعایت آن‌ها تضمین می‌کند محصول نهایی از نظر ایمنی، کارایی، دوام، و سازگاری زیستی در بالاترین سطح ممکن باشد. این الزامات، علاوه بر تضمین سلامت بیمار و کادر درمان، نقش مهمی در کاهش اثرات زیست‌محیطی و حمایت از توسعه پایدار ایفا می‌کنند.\nدر سطح جهانی، استانداردهایی همچون ISO 13485:2016)سیستم مدیریت کیفیت تجهیزات پزشکی(، ISO 14971 (مدیریت ریسک در تجهیزات پزشکی)، و مقررات MDR اتحادیه اروپا، چارچوب‌های جامعی را برای تولیدکنندگان فراهم می‌آورند تا محصولاتی مطابق با نیازهای بازار و الزامات قانونی عرضه کنند. در ایران نیز سازمان ملی استاندارد (ISIRI) و اداره کل تجهیزات پزشکی (IMED) به عنوان مراجع رسمی، الزامات خاصی را برای تولید، وار"
      },
      "keywords": "مقاله علمی آموزشی استانداردهای موجود در تولید کیسه ساکشن یکبار مصرف"
    },
    {
      "id": "article-item-17949",
      "section": "academy",
      "url": {
        "fa": "/articles/17949/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: استانداردهای موجود در تولید ساکشن تیوب پزشکی (/articles/17949/)\nخانه\n›\nمقالات\n› استانداردهای موجود در تولید ساکشن تیوب پزشکی\nاستانداردهای موجود در تولید ساکشن تیوب پزشکی\nمقاله\n۲۵ مرداد ۱۴۰۴\nزمان مطالعه: ۱۲ دقیقه\nمقدمه\nصنعت تجهیزات پزشکی یکی از حیاتی‌ترین صنایع جهان به شمار می‌رود، زیرا کوچک‌ترین خطا در طراحی یا تولید محصولات آن می‌تواند منجر به عواقب جبران‌ناپذیر برای سلامت بیماران شود. در میان ابزارها و وسایل پرکاربرد این صنعت،\nساکشن تیوب\n(Suction Tube) جایگاه ویژه‌ای دارد.\nاین وسیله به ظاهر ساده اما بسیار کاربردی، نقش مهمی در تخلیه ترشحات، خون و مایعات بدن در حین جراحی، مراقبت‌های ویژه و بخش‌های ICU و اورژانس ایفا می‌کند. استفاده از ساکشن تیوب استاندارد می‌تواند سرعت عمل جراح و ایمنی بیمار را به طور مستقیم افزایش دهد و از مشکلاتی مانند انسداد راه‌های تنفسی و آلودگی محیط عمل جلوگیری کند.\nساکشن تیوب‌ها معمولاً از مواد پلاستیکی مدیکال گرید ساخته شده و به صورت استریل بسته‌بندی می‌شوند. به دلیل تماس مستقیم با بدن و مایعات حیاتی بیماران، کیفیت و ایمنی این وسیله اهمیت بسیار بالایی دارد. تولیدکنندگان موظف‌اند در تمامی مراحل، از طراحی و انتخاب مواد اولیه گرفته تا فرآیند استریل و بسته‌بندی، مجموعه‌ای از استانداردهای بین‌المللی و ملی را رعایت کنند.\nدر این مقاله، مهم‌ترین استانداردهای تولید ساکشن تیوب پزشکی بررسی شده و دلایل اهمیت رعایت آن‌ها برای تولیدکنندگان و مراکز درمانی تشریح می‌شود.\nاهمیت رعایت استانداردها در تولید ساکشن تیوب\n1. تضمین ایمنی بیمار:\nاستفاده از ساکشن تیوب استاندارد باعث کاهش احتمال انتقال عفونت‌ها و آلودگی‌ها می‌شود. یک تیوب غیر استاندارد می‌تواند باعث آلودگی متقاطع، واکنش‌های آلرژیک یا حتی انتقال عوامل بیماری‌زا شود.\n2. ارتقای کیفیت محصول:\nرعایت استانداردها باعث می‌شود تیوب تولید شده مقاومت کافی در برابر پارگی، انسداد و خم‌شدگی داشته باشد. همچنین انعطاف‌پذیری و دوام محصول در شرایط مختلف درمانی تضمین می‌شود، که نقش مستقیم در عملکرد تیم پزشکی دارد.\n3. رعایت مقررات جهانی:\nتولید محصول مطابق با استانداردهای بین‌المللی مانند IS"
      },
      "keywords": "مقاله علمی آموزشی استانداردهای موجود در تولید ساکشن تیوب پزشکی"
    },
    {
      "id": "article-item-17992",
      "section": "academy",
      "url": {
        "fa": "/articles/17992/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کیسه ساکشن یکبار مصرف استریل چیست؟ (/articles/17992/)\nخانه\n›\nمقالات\n› کیسه ساکشن یکبار مصرف استریل چیست؟\nکیسه ساکشن یکبار مصرف استریل چیست؟\nمقاله\n۱۸ شهریور ۱۴۰۴\nزمان مطالعه: ۸ دقیقه\nمقدمه\nدر پزشکی مدرن، به ویژه در جراحی‌های تهاجمی و تخصصی، کنترل عفونت و ایمنی بیمار یکی از اصول بنیادین است که مستقیماً با موفقیت عمل جراحی و کاهش عوارض پس از عمل مرتبط است. انتقال میکروب‌ها، باکتری‌ها یا ذرات آلوده در محیط اتاق عمل می‌تواند منجر به عفونت‌های بیمارستانی (Hospital-Acquired Infections) شود که نه تنها سلامت بیمار را تهدید می‌کند، بلکه هزینه‌های درمانی و زمان نقاهت را به‌طور قابل توجهی افزایش می‌دهد.\nدر این زمینه، استفاده از تجهیزات پزشکی یکبار مصرف استریل به عنوان یک راهکار پیشگیرانه بسیار مؤثر شناخته شده است. یکی از این تجهیزات، کیسه ساکشن یکبار مصرف استریل است که به طور ویژه برای جمع‌آوری و مدیریت مایعات، خون، ترشحات و حتی بافت‌های استخراج‌شده در طول جراحی طراحی شده است. این کیسه‌ها با بهره‌گیری از مواد اولیه پزشکی (Medical Grade)، طراحی مکانیکی مقاوم و بسته‌بندی استریل، ایمنی بیماران و کادر درمان را تضمین می‌کنند و امکان استفاده مستقیم در اتاق عمل را بدون نیاز به فرآیندهای ضدعفونی مجدد فراهم می‌آورند.\nکیسه ساکشن یکبار مصرف استریل\nبه ویژه در جراحی‌های زیبایی مانند لیپوساکشن اهمیت ویژه‌ای دارد، زیرا چربی یا بافت جمع‌آوری‌شده ممکن است برای تزریق مجدد به سایر نقاط بدن استفاده شود. در چنین شرایطی، وجود کیسه‌ای کاملاً استریل و قابل اعتماد، نه تنها سلامت بیمار را تضمین می‌کند بلکه کیفیت و خلوص بافت جمع‌آوری‌شده را نیز حفظ می‌نماید.\nبا توجه به اهمیت روزافزون استانداردهای بین‌المللی در تولید تجهیزات پزشکی، این کیسه‌ها باید مطابق با الزامات ISO 10993، ISO 13485، CE و FDA تولید شوند تا ایمنی و کیفیت آن‌ها تضمین شود. استفاده از کیسه ساکشن استریل یکبار مصرف، به عنوان یک استاندارد جهانی در اتاق‌های عمل، نمونه‌ای از همگرایی علم مواد، مهندسی پزشکی و بهداشت بالینی است که با هدف حفظ جان و سلامت بیماران طراحی و به کار گرفته شده است.\nکیسه ساکشن یک"
      },
      "keywords": "مقاله علمی آموزشی کیسه ساکشن یکبار مصرف استریل چیست؟"
    },
    {
      "id": "article-item-18409",
      "section": "academy",
      "url": {
        "fa": "/articles/18409/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فیلترهای آبادیس؛ حداکثر ایمنی در کنترل عفونت در سیستم‌های ساکشن بیمارستانی‎ (/articles/18409/)\nخانه\n›\nمقالات\n› فیلترهای آبادیس؛ حداکثر ایمنی در کنترل عفونت در سیستم‌های سا…\nفیلترهای آبادیس؛ حداکثر ایمنی در کنترل عفونت در سیستم‌های ساکشن بیمارستانی‎\nمقاله\n۲۷ آبان ۱۴۰۴\nزمان مطالعه: ۴ دقیقه\nدر مراکز درمانی، کنترل عفونت یکی از اساسی‌ترین معیارهای حفظ سلامت بیماران و کادر درمان است. سیستم‌های\nکیسه ساکشن یک‌بارمصرف\nبه دلیل تماس مستقیم با ترشحات، خون و ذرات آلوده، یکی از حساس‌ترین نقاط در گردش عفونت بیمارستانی به شمار می‌روند.\nهرگونه نقص در فیلتراسیون، می‌تواند زمینه انتقال آلودگی به\nپمپ مرکزی، لوله‌های ساکشن، محیط بیمارستان و حتی کادر درمان\nرا فراهم کند.\nشرکت\nآبادیس\nبا توسعه و تولید مجموعه‌ای از\nفیلترهای ویروسی–آنتی‌باکتریال\nو\nفیلترهای قطع‌کننده سینتره (Sintered Safety Filters)\n، راهکاری علمی، مطمئن و کاملاً مطابق استانداردهای بین‌المللی برای تأمین ایمنی در سیستم‌های ساکشن ارائه کرده است.\nاهمیت شاخص‌های BFE و VFE در فیلتراسیون پزشکی\nکیفیت عملکرد فیلترهای بیمارستانی معمولاً بر اساس دو شاخص کلیدی سنجیده می‌شود:\nBFE\nو\nVFE\n. این شاخص‌ها تعیین می‌کنند که فیلتر تا چه حد توانایی جلوگیری از عبور عوامل بیماری‌زا را دارد.\nBFE چیست؟ (Bacterial Filtration Efficiency)\nشاخص\nBFE\nراندمان فیلتراسیون باکتریایی را نشان می‌دهد و بیان می‌کند که یک فیلتر چند درصد از ذرات باکتریایی را می‌تواند حذف کند.\nبرای مثال:\nBFE بالاتر از 99.999%\nیعنی فیلتر تقریباً تمام باکتری‌ها را متوقف می‌کند.\nدر محیط‌هایی مانند اتاق عمل، ICU و CCU، این عملکرد برای جلوگیری از انتقال آلودگی کاملاً حیاتی است.\nVFE چیست؟ (Viral Filtration Efficiency)\nشاخص\nVFE\nمیزان کارایی فیلتر در مسدود کردن ذرات ویروسی را اندازه می‌گیرد. ویروس‌ها کوچک‌تر از باکتری‌ها هستند، بنابراین دستیابی به:\nVFE > 99.999%\nنشان‌دهنده عملکرد بسیار قوی و قابل‌اعتماد فیلتر در حذف ویروس‌هاست.\nاین شاخص‌ها در کنار یکدیگر توصیف‌کننده راندمان فیلترهای ویروسی–آنتی‌باکتریال هستند.\nاستانداردهای جهانی مرتبط با تست BFE و VFE\nفیلترهای حرفه‌ای ساکشن باید مطابق استان"
      },
      "keywords": "مقاله علمی آموزشی فیلترهای آبادیس؛ حداکثر ایمنی در کنترل عفونت در سیستم‌های ساکشن بیمارستانی‎"
    },
    {
      "id": "article-item-18410",
      "section": "academy",
      "url": {
        "fa": "/articles/18410/"
      },
      "text": {
        "fa": "آرشیو تاریخی — معیار سال ۱۴۰۵ نیست. اگر در متن زیر «۱۰ میلیون لیتر» یا «۲۲ میلیون لیتر» (از جمله صرفه‌جویی کل تا پایان ۱۴۰۲) آمده، آن رقم تاریخچه گزارش قبلی است. معیار جاری سال ۱۴۰۵: صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر.\nمقاله علمی و تخصصی آبادیس: نقش صنایع دانش‌بنیان در تحقق حکمرانی سبز (/articles/18410/)\nخانه\n›\nمقالات\n› نقش صنایع دانش‌بنیان در تحقق حکمرانی سبز\nنقش صنایع دانش‌بنیان در تحقق حکمرانی سبز\nمقاله\n۲۷ آبان ۱۴۰۴\nزمان مطالعه: ۱۳ دقیقه\nنقش صنایع دانش‌بنیان در تحقق حکمرانی سبز:مطالعه موردی نوآوری پایدار در تولید کیسه ساکشن یک‌بارمصرف به‌عنوان راهکاری برای کاهش مصرف آب و پسماند بیمارستانی\nاین مقاله در سومین کنفرانس و نمایشگاه ملی چالش های محیط زیستی نقش صنعت، معدن و جامعه در گسترش حکمرانی سبز ارائه شده است.\nچکیده\nهدف و زمینه:\nبا افزایش نگرانی‌های جهانی نسبت به آلودگی‌های ناشی از پسماندهای بیمارستانی و مصرف بالای منابع آب در فرآیندهای استریل‌سازی تجهیزات، ضرورت حرکت به‌سوی حکمرانی سبز در صنعت سلامت بیش از پیش احساس می‌شود. در این راستا، صنایع دانش‌بنیان می‌توانند با ارائه‌ی نوآوری‌های فناورانه، نقش مهمی در کاهش اثرات زیست‌محیطی ایفا کنند. این پژوهش به بررسی نقش نوآوری پایدار در تولید کیسه ساکشن یک‌بارمصرف به‌عنوان نمونه‌ای از فناوری‌های صنعت سبز در ایران می‌پردازد.\nروش کار:\nمطالعه حاضر با رویکرد توصیفی–تحلیلی انجام شده و بر داده‌های تجربی حاصل از عملکرد محصول در بیش از 5۰۰ بیمارستان کشور استوار است. شاخص‌های کلیدی مانند صرفه‌جویی در مصرف آب، کاهش پسماند عفونی، کاهش انرژی مصرفی و بهبود بهداشت محیط کار مورد بررسی قرار گرفتند. داده‌ها با استفاده از تحلیل مقایسه‌ای بین سیستم‌های سنتی شست‌وشوی مخزن ساکشن و سامانه‌های نوین یک‌بارمصرف تجزیه و تحلیل شدند.\nیافته‌ها:\nنتایج نشان داد استفاده از کیسه ساکشن یک‌بارمصرف باعث کاهش چشمگیر مصرف آب تا حدود ۱۰ میلیون لیتر در سال در شبکه بیمارستانی کشور می‌شود. همچنین این فناوری منجر به کاهش حجم پسماند عفونی، کاهش خطر آلودگی متقاطع، صرفه‌جویی در انرژی، و کاهش هزینه‌های شست‌وشو و نیروی انسانی گردید. بررسی‌ها نشان داد که این نوآوری هم‌راستا با اهداف توسعه پایدار (SDGs) به‌ویژه اهداف ۳ (سلامت و رفاه)، ۶ (آب پاک و بهداشت)، ۸ (رشد اقتصادی و اشتغال شایسته)، ۹ (نوآوری و زیرساخت صنعتی)، و ۱۲ (الگوی تولید و مصرف مسئولانه) است.\nنتیجه‌گیری:\nتجربه شرک"
      },
      "keywords": "مقاله علمی آموزشی نقش صنایع دانش‌بنیان در تحقق حکمرانی سبز"
    },
    {
      "id": "article-item-18499",
      "section": "academy",
      "url": {
        "fa": "/articles/18499/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: رویدادها و نمایشگاه‌های حوزه سلامت و تجهیزات پزشکی ایران (/articles/18499/)\nخانه\n›\nمقالات\n› رویدادها و نمایشگاه‌های حوزه سلامت و تجهیزات پزشکی ایران\nرویدادها و نمایشگاه‌های حوزه سلامت و تجهیزات پزشکی ایران\nمقاله\n۲۲ آذر ۱۴۰۴\nزمان مطالعه: ۱۰ دقیقه\nمقدمه\nصنعت تجهیزات پزشکی یکی از راهبردی‌ترین بخش‌های نظام سلامت هر کشور به‌شمار می‌رود؛ صنعتی که به‌طور مستقیم با کیفیت خدمات درمانی، ایمنی بیماران و کارایی مراکز بهداشتی و درمانی در ارتباط است. در ایران، هم‌زمان با رشد تولید داخلی، توسعه شرکت‌های دانش‌بنیان و افزایش نیاز مراکز درمانی به تجهیزات استاندارد و به‌روز، نمایشگاه‌های تخصصی تجهیزات پزشکی به یکی از مهم‌ترین بسترهای تعامل میان تولیدکنندگان، تأمین‌کنندگان، سیاست‌گذاران و مصرف‌کنندگان نهایی تبدیل شده‌اند.\nنمایشگاه‌های تجهیزات پزشکی، فراتر از یک رویداد صرفاً تجاری، نقش مؤثری در\nانتقال فناوری، معرفی نوآوری‌ها، ارزیابی رقبا، شکل‌گیری همکاری‌های صنعتی و تسهیل تصمیم‌گیری‌های خرید\nایفا می‌کنند. این رویدادها امکان مواجهه مستقیم بازار با محصولات جدید، بررسی عملی کیفیت تجهیزات و ایجاد ارتباط بدون واسطه میان فعالان صنعت و مدیران حوزه سلامت را فراهم می‌سازند؛ امری که در هیچ ابزار بازاریابی دیگری با این سطح از اثرگذاری قابل دستیابی نیست.\nدر ایران، ساختار نمایشگاه‌های تجهیزات پزشکی به‌طور کلی در دو سطح اصلی قابل بررسی است: نمایشگاه‌های ملی و بین‌المللی که عمدتاً در تهران برگزار می‌شوند و نمایشگاه‌های منطقه‌ای و استانی که در شهرهای مختلف کشور شکل می‌گیرند. نمایشگاه‌های تهران به‌عنوان محور سیاست‌گذاری، برندینگ و تعاملات کلان صنعت شناخته می‌شوند، در حالی که نمایشگاه‌های استانی نقش مکمل و اجرایی‌تری در توسعه بازار، فروش مستقیم و پاسخ‌گویی به نیازهای بومی مراکز درمانی ایفا می‌کنند. بررسی هم‌زمان این دو سطح، تصویری جامع از زیست‌بوم نمایشگاهی صنعت تجهیزات پزشکی ایران ارائه می‌دهد.\nاین مقاله با هدف\nمعرفی و تحلیل نمایشگاه‌های مهم تجهیزات پزشکی ایران\nتدوین شده و تلاش دارد ضمن بررسی رویدادهای شاخص تهران، به نقش و کارکرد نمایشگاه‌های استانی در توسعه بازار داخلی نیز بپرداز"
      },
      "keywords": "مقاله علمی آموزشی رویدادها و نمایشگاه‌های حوزه سلامت و تجهیزات پزشکی ایران"
    },
    {
      "id": "article-item-18529",
      "section": "academy",
      "url": {
        "fa": "/articles/18529/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فیکسر لوله تراشه؛ ایمنی بیشتر، مراقبت آسان‌تر (/articles/18529/)\nخانه\n›\nمقالات\n› فیکسر لوله تراشه؛ ایمنی بیشتر، مراقبت آسان‌تر\nفیکسر لوله تراشه؛ ایمنی بیشتر، مراقبت آسان‌تر\nمقاله\n۶ دی ۱۴۰۴\nزمان مطالعه: ۱۲ دقیقه\nمقدمه\nتأمین و حفظ راه هوایی ایمن، یکی از بنیادی‌ترین اصول مراقبت از بیماران در بخش‌های مراقبت ویژه، اتاق عمل و اورژانس به شمار می‌رود. لوله‌گذاری تراشه به‌عنوان یک مداخله حیاتی، نقش کلیدی در پشتیبانی تنفسی بیماران بدحال، بی‌هوش یا دچار نارسایی تنفسی ایفا می‌کند. با وجود اهمیت این اقدام، چالش‌های متعددی در تثبیت و نگهداشت صحیح لوله تراشه وجود دارد که در صورت مدیریت نامناسب می‌تواند منجر به عوارض بالینی قابل توجهی شود.\nحرکت یا جابه‌جایی ناخواسته لوله تراشه، آسیب به مخاط دهان و لب‌ها، ایجاد زخم‌های فشاری، دشواری در انجام مراقبت‌های بهداشتی دهان و افزایش خطر عفونت‌های بیمارستانی از جمله مشکلات شایع در بیماران اینتوبه‌شده هستند. این چالش‌ها به‌ویژه در بیمارانی با سطح هوشیاری پایین، بی‌قراری، دلیریوم یا همکاری محدود تشدید می‌شوند و فشار مضاعفی بر کادر درمان وارد می‌کنند. از این رو، استفاده از ابزارهای تخصصی برای تثبیت ایمن و پایدار لوله تراشه، به یک ضرورت بالینی تبدیل شده است.\nفیکسر (نگهدارنده) لوله تراشه به‌عنوان یک وسیله تخصصی تثبیت‌کننده، با هدف حفظ موقعیت صحیح لوله، کاهش آسیب‌های بافتی و تسهیل مراقبت‌های پرستاری طراحی شده است. این ابزار با ایجاد ثبات مکانیکی مناسب و فراهم کردن دسترسی بهتر به حفره دهان، می‌تواند نقش مؤثری در بهبود ایمنی بیمار، افزایش کیفیت مراقبت و ارتقای کنترل عفونت ایفا کند. توجه روزافزون به استانداردهای مراقبت بیمارمحور و پیشگیری از عوارض قابل اجتناب، جایگاه فیکسر لوله تراشه را به‌عنوان بخشی مهم از مراقبت‌های تنفسی مدرن بیش از پیش برجسته ساخته است.\nچالش‌های بیماران با همکاری پایین در تثبیت لوله تراشه\nیکی از مهم‌ترین چالش‌ها در مراقبت از بیماران اینتوبه‌شده، تثبیت ایمن و پایدار لوله تراشه در بیمارانی است که\nسطح همکاری پایینی\nدارند. این گروه شامل بیماران با کاهش سطح هوشیاری، بی‌قراری، دلیریوم، آسیب‌های مغزی، مصر"
      },
      "keywords": "مقاله علمی آموزشی فیکسر لوله تراشه؛ ایمنی بیشتر، مراقبت آسان‌تر"
    },
    {
      "id": "article-item-18540",
      "section": "academy",
      "url": {
        "fa": "/articles/18540/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ساکشن پرتابل آمبولانسی و اهمیت استفاده از مخازن و کیسه‌های ساکشن یکبار مصرف استاندارد (/articles/18540/)\nخانه\n›\nمقالات\n› ساکشن پرتابل آمبولانسی و اهمیت استفاده از مخازن و کیسه‌های س…\nساکشن پرتابل آمبولانسی و اهمیت استفاده از مخازن و کیسه‌های ساکشن یکبار مصرف استاندارد\nمقاله\n۱۶ دی ۱۴۰۴\nزمان مطالعه: ۶ دقیقه\nمقدمه\nدر خدمات اورژانس پیش‌بیمارستانی، مدیریت صحیح و به‌موقع راه هوایی بیمار یکی از حیاتی‌ترین مداخلات درمانی محسوب می‌شود. بسیاری از بیماران اورژانسی، به‌ویژه در حوادث ترومایی، ایست‌های قلبی–ریوی، کاهش سطح هوشیاری و شرایط بحرانی تنفسی، با تجمع ترشحات، خون یا مایعات در مسیر تنفسی مواجه هستند؛ وضعیتی که در صورت عدم تخلیه سریع و مؤثر، می‌تواند منجر به انسداد راه هوایی، کاهش اکسیژن‌رسانی، آسیب‌های برگشت‌ناپذیر مغزی و حتی مرگ شود.\nدر این میان،\nساکشن پرتابل آمبولانسی\nبه‌عنوان یکی از تجهیزات کلیدی اورژانس پیش‌بیمارستانی، نقش تعیین‌کننده‌ای در حفظ باز بودن راه هوایی و تأمین شرایط پایدار برای ادامه اقدامات درمانی ایفا می‌کند. عملکرد مؤثر این تجهیز نه‌تنها به قدرت مکش دستگاه، بلکه به طراحی و انتخاب صحیح اجزای جانبی آن، از جمله مخزن و کیسه ساکشن، وابسته است.\nبا توجه به محدودیت فضای داخلی آمبولانس، تعداد بالای مأموریت‌ها، شرایط متغیر محیطی و ضرورت رعایت دقیق اصول\nکنترل عفونت (Infection Control)\n، استفاده از سیستم‌های ساکشن سنتی با مخازن حجیم و نیازمند شست‌وشو، چالش‌های متعددی را برای پرسنل اورژانس ایجاد می‌کند. این چالش‌ها شامل افزایش زمان آماده‌سازی، افزایش ریسک آلودگی متقاطع، تماس مستقیم با ترشحات عفونی و کاهش بهره‌وری عملیاتی آمبولانس است.\nدر سال‌های اخیر، رویکردهای نوین در طراحی تجهیزات پزشکی اورژانسی بر پایه کاهش ریسک‌های بهداشتی، افزایش ایمنی بیمار و پرسنل و تسهیل فرآیندهای کاری شکل گرفته‌اند. یکی از مصادیق بارز این رویکرد، استفاده از\nکیسه‌های ساکشن یکبار مصرف استاندارد\nدر کنار\nمخازن ساکشن پرتابل با حجم بهینه، به‌ویژه مخازن ۱ لیتری\nاست؛ راهکاری که ضمن تأمین ظرفیت کافی برای اغلب مأموریت‌های پیش‌بیمارستانی، کارایی، ایمنی و سرعت عمل سیستم ساکشن آمبولانسی را به‌طور قابل توجهی ارتق"
      },
      "keywords": "مقاله علمی آموزشی ساکشن پرتابل آمبولانسی و اهمیت استفاده از مخازن و کیسه‌های ساکشن یکبار مصرف استاندارد"
    },
    {
      "id": "article-item-18568",
      "section": "academy",
      "url": {
        "fa": "/articles/18568/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: نمایشگاه‌های تجهیزات پزشکی جهان (/articles/18568/)\nخانه\n›\nمقالات\n› نمایشگاه‌های تجهیزات پزشکی جهان\nنمایشگاه‌های تجهیزات پزشکی جهان\nمقاله\n۱۴ بهمن ۱۴۰۴\nزمان مطالعه: ۱۳ دقیقه\nمقدمه\nصنعت تجهیزات پزشکی یکی از راهبردی‌ترین و حساس‌ترین صنایع جهان به شمار می‌رود؛ صنعتی که به‌طور مستقیم با سلامت، ایمنی و جان انسان‌ها در ارتباط است و هرگونه نقص در طراحی، تولید یا عملکرد محصولات آن می‌تواند پیامدهای جبران‌ناپذیری به همراه داشته باشد. به همین دلیل، این صنعت همواره در خط مقدم نوآوری‌های فناورانه، الزامات سخت‌گیرانه کیفی و استانداردهای بین‌المللی قرار دارد.\nدر دهه‌های اخیر، رشد جمعیت، افزایش میانگین سنی، توسعه خدمات درمانی، گسترش جراحی‌های پیشرفته و افزایش آگاهی عمومی نسبت به کیفیت تجهیزات پزشکی، موجب شده است تقاضا برای تجهیزات ایمن، دقیق و استاندارد به‌طور چشمگیری افزایش یابد. در چنین شرایطی، تولیدکنندگان تجهیزات پزشکی ناگزیرند همگام با تحولات جهانی حرکت کرده و همواره از آخرین فناوری‌ها، مواد اولیه نوین، قطعات تخصصی و الزامات قانونی بین‌المللی آگاهی داشته باشند.\nنمایشگاه‌های بین‌المللی تجهیزات پزشکی، به‌عنوان یکی از مهم‌ترین ابزارهای توسعه این صنعت، نقش کلیدی در انتقال دانش، معرفی فناوری‌های نوظهور و ایجاد ارتباط میان بازیگران اصلی زنجیره تأمین ایفا می‌کنند. این نمایشگاه‌ها صرفاً محل نمایش محصولات نهایی نیستند، بلکه بستری جامع برای تبادل تجربه میان تولیدکنندگان، تأمین‌کنندگان مواد و قطعات، مراکز تحقیقاتی، نهادهای استانداردگذار و تصمیم‌گیران حوزه سلامت محسوب می‌شوند.\nدر این رویدادهای تخصصی، جدیدترین دستاوردها در حوزه‌هایی نظیر تجهیزات بیمارستانی، سیستم‌های ساکشن و مکش پزشکی، تجهیزات یکبار مصرف، فیلترها و قطعات متخلخل، فناوری‌های استریلیزاسیون، طراحی صنعتی تجهیزات پزشکی و استانداردهای بین‌المللی مانند ISO، CE و FDA معرفی و بررسی می‌شود. حضور در چنین نمایشگاه‌هایی یا حتی رصد حرفه‌ای آن‌ها، به تولیدکنندگان کمک می‌کند تا کیفیت محصولات خود را ارتقا داده، با روندهای آینده بازار همسو شوند و مسیر توسعه پایدار خود را به‌درستی ترسیم کنند.\nبرای"
      },
      "keywords": "مقاله علمی آموزشی نمایشگاه‌های تجهیزات پزشکی جهان"
    },
    {
      "id": "article-item-18578",
      "section": "academy",
      "url": {
        "fa": "/articles/18578/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: طراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی: مطالعه موردی آبادیس (/articles/18578/)\nخانه\n›\nمقالات\n› طراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصم…\nطراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی: مطالعه موردی آبادیس\nمقاله\n۴ اسفند ۱۴۰۴\nزمان مطالعه: ۱۹ دقیقه\nچکیده\nبی‌ثباتی اقتصادی، نوسانات جریان نقدینگی و تأخیر طولانی‌مدت در وصول مطالبات بیمارستانی، از مهم‌ترین چالش‌های شرکت‌های فعال در حوزه تجهیزات پزشکی در ایران محسوب می‌شود. هدف این پژوهش، طراحی و پیاده‌سازی یک سیستم هوش تجاری (Business Intelligence) جهت ارتقای مدیریت نقدینگی، بهبود تصمیم‌گیری تولید و افزایش تاب‌آوری عملیاتی در شرکت دانش‌بنیان\nآبادیس\nاست. در این مطالعه، داده‌های عملیاتی شامل فروش، تولید، موجودی، هزینه‌ها و چرخه نقدینگی در قالب یک انبار داده متمرکز یکپارچه‌سازی شده و مجموعه‌ای از داشبوردهای مدیریتی مبتنی بر Power BI توسعه یافته است. از مدل‌های تحلیلی پیشرفته همچون تحلیل DSO/DPO، بخش‌بندی RFM مشتریان بیمارستانی، تحلیل و برنامه‌ریزی تولید، و مدل‌سازی پیش‌بینی برای برآورد تقاضا استفاده شده است. نتایج نشان می‌دهد که سیستم طراحی‌شده موجب بهبود ۲۳ درصدی عملکرد نقدینگی، کاهش ۱۸ درصدی موجودی راکد، و افزایش ۱۵ درصدی دقت برنامه‌ریزی تولید شده است. یافته‌ها بیانگر آن است که بهره‌گیری از هوش تجاری می‌تواند نقش اساسی در ارتقای کارایی مالی و عملیاتی شرکت‌های تجهیزات پزشکی در محیط اقتصاد متلاطم ایران ایفا کند.\nواژگان كليدي:\nهوش تجاری؛ بهینه‌سازی جریان نقدینگی؛ تحلیل و برنامه‌ریزی تولید؛ انبار داده؛ مدل‌سازی پیش‌بینی؛ تحلیل DSO/DPO؛ بخش‌بندی RFM؛ تصمیم‌گیری مدیریتی؛ تاب‌آوری عملیاتی\nمقدمه\nبی‌ثباتی‌های اقتصاد کلان، نوسانات نرخ ارز، محدودیت‌های زنجیره تأمین و تأخیرهای طولانی‌مدت در پرداخت مطالبات بیمارستانی طی سال‌های اخیر، محیطی پرریسک و غیرقابل پیش‌بینی برای شرکت‌های فعال در صنعت تجهیزات پزشکی ایران ایجاد کرده است. این صنعت، به دلیل وابستگی بالا به مواد اولیه وارداتی، تغییرات سریع سیاست‌های دولتی در خرید تجهیزات، و حساسیت استانداردهای "
      },
      "keywords": "مقاله علمی آموزشی طراحی و پیاده‌سازی سیستم هوش تجاری برای مدیریت نقدینگی و تصمیم‌گیری تولید در شرکت‌های تجهیزات پزشکی: مطالعه موردی آبادیس"
    },
    {
      "id": "article-item-18597",
      "section": "academy",
      "url": {
        "fa": "/articles/18597/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ویروس هانتا چیست؟ (/articles/18597/)\nخانه\n›\nمقالات\n› ویروس هانتا چیست؟\nویروس هانتا چیست؟\nمقاله\n۲۸ اردیبهشت ۱۴۰۵\nزمان مطالعه: ۱۷ دقیقه\nبررسی جامع هانتاویروس، راه‌های انتقال، علائم، تشخیص، درمان و روش‌های پیشگیری\nچکیده\nهانتاویروس‌ها (Hantaviruses) گروهی از ویروس‌های RNA دار و پوشش‌دار متعلق به خانواده Hantaviridae هستند که عمدتاً از طریق جوندگان به انسان منتقل می‌شوند و به‌عنوان یکی از مهم‌ترین عوامل بیماری‌های مشترک بین انسان و حیوان (Zoonotic Diseases) شناخته می‌شوند. این ویروس‌ها قادرند دو سندرم بالینی اصلی شامل «تب خونریزی‌دهنده همراه با سندرم کلیوی» (Hemorrhagic Fever with Renal Syndrome – HFRS) و «سندرم ریوی هانتاویروس» (Hantavirus Pulmonary Syndrome – HPS) را ایجاد کنند که هر دو با نرخ مرگ‌ومیر قابل‌توجه همراه هستند. انتقال بیماری اغلب از طریق استنشاق ذرات معلق آلوده به ادرار، بزاق یا مدفوع جوندگان صورت می‌گیرد و در برخی گونه‌ها احتمال انتقال محدود انسان به انسان نیز گزارش شده است.\nدر دهه‌های اخیر، تغییرات اقلیمی، گسترش شهرنشینی، تخریب زیستگاه‌های طبیعی و افزایش تماس انسان با جوندگان، موجب افزایش نگرانی جهانی درباره گسترش هانتاویروس شده است. بر اساس گزارش‌های سازمان جهانی بهداشت (WHO) و مرکز کنترل بیماری‌های آمریکا (CDC)، شیوع این بیماری در مناطق مختلف آسیا، اروپا و قاره آمریکا مشاهده شده و برخی گونه‌های ویروس می‌توانند موجب نارسایی شدید ریوی، شوک، خونریزی داخلی و نارسایی کلیوی شوند.\nاین مقاله با رویکردی علمی و مروری، به بررسی جامع تاریخچه کشف هانتاویروس، ساختار ویروس، مخازن طبیعی، اپیدمیولوژی جهانی، راه‌های انتقال، علائم بالینی، پاتوفیزیولوژی، روش‌های تشخیص آزمایشگاهی، درمان و راهکارهای پیشگیری می‌پردازد. همچنین اهمیت کنترل عفونت در مراکز درمانی، مدیریت پسماندهای عفونی، و استفاده از تجهیزات پزشکی ایمن برای جلوگیری از انتشار آلودگی مورد بررسی قرار گرفته است.\nنتایج مطالعات نشان می‌دهد که در حال حاضر درمان ضدویروسی اختصاصی قطعی برای هانتاویروس وجود ندارد و مؤثرترین راهکار مقابله با بیماری، پیشگیری از تم"
      },
      "keywords": "مقاله علمی آموزشی ویروس هانتا چیست؟"
    },
    {
      "id": "article-item-18609",
      "section": "academy",
      "url": {
        "fa": "/articles/18609/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: نقش کیسه ساکشن یک‌بارمصرف در کاهش خطر انتقال هانتاویروس در مراکز درمانی (/articles/18609/)\nخانه\n›\nمقالات\n› نقش کیسه ساکشن یک‌بارمصرف در کاهش خطر انتقال هانتاویروس در م…\nنقش کیسه ساکشن یک‌بارمصرف در کاهش خطر انتقال هانتاویروس در مراکز درمانی\nمقاله\n۳۰ اردیبهشت ۱۴۰۵\nزمان مطالعه: ۱۴ دقیقه\nچکیده\nهانتاویروس‌ها (Hantaviruses) از جمله ویروس‌های نوپدید و خطرناک مشترک بین انسان و حیوان هستند که عمدتاً از طریق تماس با ترشحات، ادرار و مدفوع جوندگان آلوده به انسان منتقل می‌شوند. این ویروس‌ها می‌توانند منجر به بروز بیماری‌های شدیدی مانند سندرم ریوی هانتاویروس (HPS) و تب خونریزی‌دهنده همراه با سندرم کلیوی (HFRS) شوند که میزان مرگ‌ومیر قابل‌توجهی دارند. با توجه به ماهیت انتقال ویروس از طریق ذرات معلق و ترشحات آلوده، رعایت اصول کنترل عفونت و استفاده از تجهیزات ایمن در مراکز درمانی اهمیت بسیار زیادی دارد.\nیکی از مهم‌ترین چالش‌های بیمارستان‌ها در مواجهه با بیماری‌های ویروسی نوظهور، مدیریت ایمن ترشحات بیماران و کاهش تماس مستقیم کارکنان درمانی با مایعات آلوده است. در فرآیندهای ساکشن تنفسی و تخلیه ترشحات، استفاده از سیستم‌های سنتی قابل شست‌وشو می‌تواند خطر انتشار آئروسل‌های عفونی، آلودگی متقاطع و تماس شغلی با عوامل بیماری‌زا را افزایش دهد. در این میان، سیستم‌های ساکشن بسته و کیسه‌های ساکشن یک‌بارمصرف به‌عنوان یکی از فناوری‌های نوین کنترل عفونت، نقش مهمی در کاهش ریسک انتقال عوامل ویروسی ایفا می‌کنند.\nاین مقاله با رویکرد مروری–تحلیلی، نقش کیسه ساکشن یک‌بارمصرف در کاهش خطر انتقال هانتاویروس در محیط‌های درمانی را بررسی می‌کند. نتایج مطالعات بین‌المللی و تجربیات بیمارستانی نشان می‌دهد که استفاده از سیستم‌های ساکشن یک‌بارمصرف می‌تواند موجب کاهش تماس مستقیم با ترشحات عفونی، کاهش انتشار ذرات آلوده در هوا، کاهش آلودگی محیطی و افزایش ایمنی کارکنان درمانی شود. همچنین حذف فرآیند شست‌وشوی مخازن سنتی، علاوه بر کاهش مصرف آب و مواد ضدعفونی‌کننده، در کاهش تولید پساب‌های آلوده بیمارستانی نیز مؤثر است.\nبررسی‌ها نشان می‌دهد که به‌کارگیری فناوری‌های نوین ساکشن یک‌بارمصرف نه‌تنها بخشی از راهبردهای کنتر"
      },
      "keywords": "مقاله علمی آموزشی نقش کیسه ساکشن یک‌بارمصرف در کاهش خطر انتقال هانتاویروس در مراکز درمانی"
    },
    {
      "id": "article-item-18681",
      "section": "academy",
      "url": {
        "fa": "/articles/18681/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ساکشن دیواری چیست؟ (/articles/18681/)\nخانه\n›\nمقالات\n› ساکشن دیواری چیست؟\nساکشن دیواری چیست؟\nمقاله\n۲۰ خرداد ۱۴۰۵\nزمان مطالعه: ۵ دقیقه\nراهنمای جامع انتخاب، کاربرد و مزایای ساکشن دیواری در بیمارستان‌ها\nمقدمه\nدر محیط‌های درمانی، حفظ راه هوایی بیمار و تخلیه مؤثر ترشحات یکی از مهم‌ترین اقدامات مراقبتی محسوب می‌شود. بیماران بستری در بخش‌های مراقبت ویژه، اتاق عمل، اورژانس و حتی برخی کلینیک‌های تخصصی ممکن است به دلایل مختلفی از جمله اختلالات تنفسی، کاهش سطح هوشیاری، جراحی‌های سنگین یا استفاده از ونتیلاتور، قادر به تخلیه طبیعی ترشحات نباشند. در چنین شرایطی استفاده از تجهیزات ساکشن پزشکی نقش حیاتی در حفظ عملکرد تنفسی و پیشگیری از عوارض جدی ایفا می‌کند.\nساکشن دیواری (Wall Suction Regulator) یکی از پرکاربردترین تجهیزات سیستم وکیوم پزشکی در بیمارستان‌ها است که با استفاده از خلأ تولیدشده توسط شبکه وکیوم سانترال، امکان جمع‌آوری ترشحات، خون، مایعات و سایر مواد ناخواسته را فراهم می‌کند. این تجهیز به دلیل عملکرد پایدار، دقت بالا در تنظیم فشار منفی و عدم نیاز به موتور مستقل، به عنوان انتخاب اصلی بسیاری از مراکز درمانی شناخته می‌شود.\nامروزه با توسعه فناوری‌های کنترل عفونت، ساکشن دیواری تنها یک ابزار مکش ساده نیست، بلکه بخشی از زیرساخت ایمنی بیمارستان محسوب می‌شود. استفاده از مخازن استاندارد، فیلترهای محافظ و کیسه‌های ساکشن یکبارمصرف می‌تواند خطر انتقال عفونت‌های بیمارستانی را به میزان قابل توجهی کاهش دهد و ایمنی بیماران و کارکنان درمانی را ارتقا بخشد.\nساکشن دیواری چیست؟\nساکشن دیواری تجهیزی است که به خروجی سیستم وکیوم مرکزی بیمارستان متصل شده و امکان کنترل و تنظیم فشار منفی مورد نیاز برای تخلیه ترشحات و مایعات بدن را فراهم می‌کند. این سیستم معمولاً از یک رگولاتور تنظیم فشار، گیج نمایشگر، مخزن جمع‌آوری ترشحات، فیلترهای ایمنی و اتصالات مرتبط تشکیل شده است.\nبرخلاف ساکشن‌های پرتابل که دارای موتور الکتریکی مستقل هستند، ساکشن دیواری انرژی مورد نیاز خود را از شبکه وکیوم مرکزی بیمارستان دریافت می‌کند. به همین دلیل عملکرد آن یکنواخت‌تر، "
      },
      "keywords": "مقاله علمی آموزشی ساکشن دیواری چیست؟"
    },
    {
      "id": "article-item-18699",
      "section": "academy",
      "url": {
        "fa": "/articles/18699/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: 20 ژورنال معتبر تجهیزات پزشکی (/articles/18699/)\nخانه\n›\nمقالات\n› 20 ژورنال معتبر تجهیزات پزشکی\n20 ژورنال معتبر تجهیزات پزشکی\nمقاله\n۱۴ اردیبهشت ۱۴۰۵\nزمان مطالعه: ۱۶ دقیقه\nمقدمه\nصنعت تجهیزات پزشکی یکی از پیشرفته‌ترین و پویاترین صنایع جهان به شمار می‌رود. رشد سریع فناوری‌های سلامت، توسعه تجهیزات تشخیصی و درمانی، گسترش هوش مصنوعی در پزشکی، پیشرفت سامانه‌های مانیتورینگ بیمار و ظهور فناوری‌های نوینی مانند اینترنت اشیای پزشکی (IoMT) و رباتیک جراحی، موجب شده است که دانش و نوآوری به مهم‌ترین عامل موفقیت در این صنعت تبدیل شود.\nدر چنین شرایطی، دسترسی به منابع علمی معتبر برای پژوهشگران، مهندسان پزشکی، تولیدکنندگان تجهیزات پزشکی، مدیران تحقیق و توسعه (R&D)، دانشجویان و حتی مدیران بیمارستانی اهمیت ویژه‌ای پیدا کرده است. ژورنال‌های علمی معتبر، اصلی‌ترین مسیر انتقال دانش، انتشار نتایج تحقیقات و معرفی فناوری‌های نوظهور در صنعت تجهیزات پزشکی هستند.\nبسیاری از فناوری‌هایی که امروزه در بیمارستان‌ها مورد استفاده قرار می‌گیرند، سال‌ها قبل در قالب مقالات علمی در ژورنال‌های تخصصی منتشر شده‌اند. از تجهیزات تصویربرداری پزشکی گرفته تا سیستم‌های کنترل عفونت، حسگرهای زیستی، ایمپلنت‌های هوشمند و تجهیزات پزشکی متصل، همگی مسیر توسعه خود را از پژوهش‌های علمی آغاز کرده‌اند.\nمطالعه مستمر ژورنال‌های معتبر به فعالان صنعت تجهیزات پزشکی کمک می‌کند تا از آخرین دستاوردهای علمی، فناوری‌های نوظهور، استانداردهای بین‌المللی و روندهای آینده این صنعت آگاه شوند و تصمیمات آگاهانه‌تری در حوزه تحقیق، تولید و توسعه محصولات اتخاذ کنند.\nچرا آشنایی با ژورنال‌های تجهیزات پزشکی اهمیت دارد؟\nامروزه فاصله میان تحقیقات دانشگاهی و محصولات تجاری بسیار کمتر از گذشته شده است. شرکت‌های پیشرو در صنعت MedTech به‌طور مستمر مقالات علمی را رصد می‌کنند تا بتوانند فناوری‌های آینده را شناسایی و در محصولات خود به‌کار گیرند.\nمطالعه ژورنال‌های علمی معتبر مزایای متعددی دارد:\nآگاهی از فناوری‌های نوظهور\nبسیاری از فناوری‌های نوین ابتدا در مقالات علمی معرفی می‌شوند و سال‌ها بعد وارد بازار تجهیزات پز"
      },
      "keywords": "مقاله علمی آموزشی 20 ژورنال معتبر تجهیزات پزشکی"
    },
    {
      "id": "article-item-18736",
      "section": "academy",
      "url": {
        "fa": "/articles/18736/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: ساکشن مرکزی یا ساکشن پرتابل؟ راهنمای جامع انتخاب سیستم ساکشن برای مراکز درمانی (/articles/18736/)\nخانه\n›\nمقالات\n› ساکشن مرکزی یا ساکشن پرتابل؟ راهنمای جامع انتخاب سیستم ساکشن…\nساکشن مرکزی یا ساکشن پرتابل؟ راهنمای جامع انتخاب سیستم ساکشن برای مراکز درمانی\nمقاله\n۳ خرداد ۱۴۰۵\nزمان مطالعه: ۱۶ دقیقه\nمقدمه\nحفظ راه هوایی بیمار و تخلیه مؤثر ترشحات، خون و سایر مایعات بدن، یکی از اساسی‌ترین اقدامات در مراقبت‌های پزشکی به شمار می‌رود. در بسیاری از شرایط درمانی، از جمله جراحی‌ها، مراقبت از بیماران بستری در بخش‌های مراقبت ویژه (ICU)، اورژانس، بخش‌های تنفسی، اتاق ریکاوری و حتی آمبولانس‌ها، استفاده از تجهیزات ساکشن پزشکی نقش حیاتی در حفظ عملکرد تنفسی و افزایش ایمنی بیمار دارد.\nسیستم‌های ساکشن پزشکی با ایجاد فشار منفی کنترل‌شده، امکان خارج کردن ترشحات، خون، مایعات و سایر مواد ناخواسته را از راه هوایی، محل جراحی یا سایر حفرات بدن فراهم می‌کنند. عملکرد صحیح این تجهیزات می‌تواند از انسداد راه هوایی، آسپیراسیون، کاهش اکسیژن‌رسانی و بسیاری از عوارض جدی پیشگیری کند.\nامروزه در مراکز درمانی دو نوع سیستم ساکشن بیش از سایر تجهیزات مورد استفاده قرار می‌گیرند:\nساکشن مرکزی (Central Vacuum System)\nو\nساکشن پرتابل (Portable Suction Unit)\n. هر یک از این سیستم‌ها بر اساس محل استفاده، زیرساخت‌های موجود، نوع خدمات درمانی و شرایط بیمار طراحی شده‌اند و مزایا و محدودیت‌های خاص خود را دارند.\nدر بیمارستان‌های مجهز، شبکه وکیوم مرکزی امکان استفاده هم‌زمان از ساکشن در بخش‌های مختلف را فراهم می‌کند، در حالی که ساکشن‌های پرتابل به دلیل قابلیت حمل، انتخابی مناسب برای آمبولانس‌ها، کلینیک‌ها، مراکز درمانی کوچک و مراقبت‌های خانگی هستند.\nعلاوه بر عملکرد مکش، موضوع\nکنترل عفونت\nنیز امروزه به یکی از مهم‌ترین معیارهای انتخاب سیستم‌های ساکشن تبدیل شده است. استفاده از مخازن استاندارد، رگولاتورهای دقیق، فیلترهای محافظ و به‌ویژه کیسه‌های ساکشن یک‌بارمصرف، نقش مهمی در کاهش انتقال عفونت‌های بیمارستانی و افزایش ایمنی بیماران و کارکنان درمانی ایفا می‌کند.\nدر این مقاله، ضمن معرفی ساختار و عملکرد ساکشن مرکزی و ساکشن پرتابل، تفاوت"
      },
      "keywords": "مقاله علمی آموزشی ساکشن مرکزی یا ساکشن پرتابل؟ راهنمای جامع انتخاب سیستم ساکشن برای مراکز درمانی"
    },
    {
      "id": "article-item-18758",
      "section": "academy",
      "url": {
        "fa": "/articles/18758/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: نقش کیسه ساکشن یکبار مصرف در مدیریت پسماند عفونی بیمارستانی (/articles/18758/)\nخانه\n›\nمقالات\n› نقش کیسه ساکشن یکبار مصرف در مدیریت پسماند عفونی بیمارستانی\nنقش کیسه ساکشن یکبار مصرف در مدیریت پسماند عفونی بیمارستانی\nمقاله\n۱۷ تیر ۱۴۰۵\nزمان مطالعه: ۱۶ دقیقه\nمقدمه\nمدیریت پسماندهای عفونی یکی از ارکان اصلی ایمنی در مراکز درمانی است و نقش مهمی در پیشگیری از انتقال عوامل بیماری‌زا، حفظ سلامت کارکنان و بیماران و همچنین کاهش مخاطرات زیست‌محیطی ایفا می‌کند. بیمارستان‌ها، مراکز جراحی، درمانگاه‌ها و سایر مراکز ارائه‌دهنده خدمات سلامت، روزانه حجم قابل‌توجهی از پسماندهای پزشکی تولید می‌کنند که بخشی از آن‌ها را پسماندهای مایع عفونی تشکیل می‌دهد. این پسماندها شامل خون، ترشحات، مایعات حاصل از جراحی، ترشحات دستگاه تنفسی و سایر مایعات بیولوژیکی هستند که در صورت مدیریت نادرست، می‌توانند به یکی از مهم‌ترین منابع انتشار آلودگی در محیط درمانی تبدیل شوند.\nبر اساس دستورالعمل‌های سازمان جهانی بهداشت (WHO)، مدیریت پسماندهای مراکز درمانی تنها به مرحله دفع نهایی محدود نمی‌شود، بلکه از لحظه تولید پسماند آغاز شده و مراحل تفکیک، جمع‌آوری، نگهداری، حمل‌ونقل، بی‌خطرسازی و دفع نهایی را در بر می‌گیرد. هرگونه نقص در این چرخه، احتمال انتقال عوامل بیماری‌زا، آلودگی محیط بیمارستان و افزایش مواجهه شغلی کارکنان با عوامل عفونی را افزایش می‌دهد. به همین دلیل، استفاده از تجهیزات استاندارد برای مدیریت ایمن پسماندهای پزشکی، به‌ویژه پسماندهای مایع، به یکی از الزامات مراکز درمانی تبدیل شده است.\nدر این میان،\nکیسه ساکشن یکبار مصرف (Disposable Suction Liner)\nیکی از تجهیزاتی است که نقش آن فراتر از جمع‌آوری ساده مایعات است. این محصول با ایجاد یک سیستم بسته برای جمع‌آوری و انتقال مایعات عفونی، احتمال نشت، پاشش، تماس مستقیم و آلودگی متقاطع را کاهش می‌دهد و به اجرای صحیح فرآیند مدیریت پسماندهای عفونی کمک می‌کند. در این مقاله، نقش\nکیسه ساکشن یکبار مصرف\nرا در تمامی مراحل چرخه مدیریت پسماندهای مایع بیمارستانی بررسی می‌کنیم و نشان می‌دهیم که چرا امروزه استفاده از این محصول در بسیاری از مراکز درمانی به یک راه"
      },
      "keywords": "مقاله علمی آموزشی نقش کیسه ساکشن یکبار مصرف در مدیریت پسماند عفونی بیمارستانی"
    },
    {
      "id": "article-item-18761",
      "section": "academy",
      "url": {
        "fa": "/articles/18761/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: چست تیوب چیست؟ (/articles/18761/)\nخانه\n›\nمقالات\n› چست تیوب چیست؟\nچست تیوب چیست؟\nمقاله\n۱۸ تیر ۱۴۰۵\nزمان مطالعه: ۱۷ دقیقه\nچست تیوب چیست؟ بررسی کاربرد، انواع و نقش آن در درمان بیماران تنفسی و جراحی\nمقدمه\nسیستم تنفسی یکی از حیاتی‌ترین بخش‌های بدن انسان است و عملکرد صحیح ریه‌ها نقش مستقیمی در تأمین اکسیژن مورد نیاز بافت‌ها و حفظ حیات دارد. ریه‌ها برای انجام فرآیند تنفس، نیازمند فضای مناسبی در داخل قفسه سینه هستند که به آن\nفضای پلور (Pleural Space)\nگفته می‌شود. هرگونه تجمع غیرطبیعی هوا، خون یا مایع در این فضا می‌تواند عملکرد طبیعی ریه را مختل کرده و در برخی شرایط، یک وضعیت اورژانسی برای بیمار ایجاد کند.\nدر بسیاری از بیماری‌ها و شرایط بالینی مانند\nپنوموتوراکس (Pneumothorax)\n،\nهموتوراکس (Hemothorax)\n، تجمع مایع پلورال، عفونت فضای پلور و همچنین پس از برخی جراحی‌های قلب و قفسه سینه، نیاز به تخلیه محتویات غیرطبیعی فضای پلور وجود دارد. یکی از مهم‌ترین تجهیزات پزشکی که برای این هدف مورد استفاده قرار می‌گیرد،\nچست تیوب (Chest Tube)\nیا\nلوله درناژ قفسه سینه (Thoracic Drainage Tube)\nاست.\nچست تیوب با ایجاد یک مسیر کنترل‌شده برای خروج هوا و مایعات اضافی، به بازگشت فشار طبیعی فضای پلور، باز شدن مجدد ریه و بهبود وضعیت تنفسی بیمار کمک می‌کند. این تجهیز معمولاً به یک سیستم جمع‌آوری و درناژ متصل می‌شود که وظیفه کنترل جریان خروجی، جلوگیری از برگشت هوا و مایعات، و حفظ ایمنی فرآیند درمان را بر عهده دارد.\nبا توجه به اهمیت این سیستم در شرایط حساس پزشکی، انتخاب تجهیزات استاندارد، طراحی مناسب مخزن جمع‌آوری و عملکرد مطمئن سیستم درناژ، نقش مهمی در افزایش ایمنی بیمار و کاهش عوارض احتمالی دارد.\nدر این مقاله، به بررسی کامل چست تیوب، کاربردها، انواع، نحوه عملکرد سیستم درناژ قفسه سینه، ویژگی‌های تجهیزات استاندارد و اهمیت استفاده از سیستم‌های ایمن در مراکز درمانی می‌پردازیم.\nچست تیوب چیست؟\nچست تیوب (Chest Tube)\nیک لوله پزشکی انعطاف‌پذیر و استریل است که از طریق ایجاد یک مسیر دسترسی در دیواره قفسه سینه، وارد فضای پلور می‌شود تا هوا، خون، مایعات"
      },
      "keywords": "مقاله علمی آموزشی چست تیوب چیست؟"
    },
    {
      "id": "article-item-18768",
      "section": "academy",
      "url": {
        "fa": "/articles/18768/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فیلتر آنتی‌باکتریال و فیلتر هیدروفوبیک چیست؟ (/articles/18768/)\nخانه\n›\nمقالات\n› فیلتر آنتی‌باکتریال و فیلتر هیدروفوبیک چیست؟\nفیلتر آنتی‌باکتریال و فیلتر هیدروفوبیک چیست؟\nمقاله\n۲۳ تیر ۱۴۰۵\nزمان مطالعه: ۱۶ دقیقه\nمقدمه\nسیستم‌های ساکشن پزشکی از تجهیزات ضروری در مراکز درمانی هستند و نقش مهمی در تخلیه خون، ترشحات، مایعات بیولوژیکی و سایر مواد از بدن بیمار ایفا می‌کنند. این سیستم‌ها در اتاق‌های عمل، بخش‌های مراقبت ویژه (ICU و CCU)، اورژانس، اتاق‌های زایمان، بخش‌های بستری و بسیاری از اقدامات درمانی به‌طور گسترده مورد استفاده قرار می‌گیرند. عملکرد صحیح آن‌ها علاوه بر کمک به روند درمان، در حفظ ایمنی بیمار، جلوگیری از انتقال آلودگی و محافظت از تجهیزات پزشکی نیز اهمیت زیادی دارد.\nدر ظاهر، عملکرد یک سیستم ساکشن ساده به نظر می‌رسد؛ مایعات از طریق فشار منفی ایجادشده توسط دستگاه یا شبکه وکیوم بیمارستان جمع‌آوری می‌شوند و در یک مخزن نگهداری می‌شوند. اما در عمل، هم‌زمان با انتقال مایعات، هوا نیز از داخل سیستم عبور می‌کند و همین موضوع می‌تواند در صورت نبود تجهیزات حفاظتی مناسب، مشکلاتی مانند ورود مایعات به سیستم خلأ، آلودگی تجهیزات، کاهش عملکرد دستگاه و حتی افزایش خطر انتشار عوامل بیماری‌زا را به همراه داشته باشد.\nبه همین دلیل، تولیدکنندگان تجهیزات پزشکی در سال‌های اخیر از فناوری‌های مختلفی برای افزایش ایمنی سیستم‌های ساکشن استفاده کرده‌اند. در میان این فناوری‌ها،\nفیلتر آنتی‌باکتریال (Antibacterial Filter)\nو\nفیلتر هیدروفوبیک (Hydrophobic Filter)\nاز مهم‌ترین اجزایی هستند که در بسیاری از سیستم‌های مدرن به کار می‌روند.\nاگرچه این دو فیلتر معمولاً در کنار یکدیگر استفاده می‌شوند، اما عملکرد و هدف طراحی آن‌ها کاملاً متفاوت است. فیلتر آنتی‌باکتریال برای کاهش عبور میکروارگانیسم‌ها در مسیر جریان هوا طراحی شده است، در حالی که فیلتر هیدروفوبیک با جلوگیری از عبور مایعات، از ورود خون و ترشحات به سیستم خلأ جلوگیری می‌کند و در بسیاری از مدل‌ها، هنگام پر شدن مخزن یا کیسه، به‌عنوان یک\nقطع‌کننده خودکار جریان\nنیز عمل می‌کند.\nاز آنجا که این دو فناوری گاهی با یکدیگر اشتباه"
      },
      "keywords": "مقاله علمی آموزشی فیلتر آنتی‌باکتریال و فیلتر هیدروفوبیک چیست؟"
    },
    {
      "id": "article-item-18772",
      "section": "academy",
      "url": {
        "fa": "/articles/18772/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: اکستنشن تیوب چیست؟ (/articles/18772/)\nخانه\n›\nمقالات\n› اکستنشن تیوب چیست؟\nاکستنشن تیوب چیست؟\nمقاله\n۲۴ تیر ۱۴۰۵\nزمان مطالعه: ۱۷ دقیقه\nاکستنشن تیوب (Extension Tube) چیست؟ راهنمای کامل کاربردها، انواع و ویژگی‌ها\nمقدمه\nدر بسیاری از فرآیندهای درمانی، تنها وجود یک کاتتر، آنژیوکت یا سرنگ برای انتقال ایمن مایعات و داروها کافی نیست. در بسیاری از شرایط بالینی، لازم است بین بیمار و تجهیزات پزشکی یک مسیر ارتباطی انعطاف‌پذیر، ایمن و مطمئن ایجاد شود تا تزریق دارو، انتقال محلول‌ها یا نمونه‌گیری بدون ایجاد فشار اضافی بر محل ورود کاتتر انجام گیرد.\nیکی از تجهیزات پرکاربردی که دقیقاً برای این منظور طراحی شده است،\nاکستنشن تیوب (Extension Tube)\nاست. این وسیله اگرچه از نظر ظاهری قطعه‌ای ساده به نظر می‌رسد، اما نقش مهمی در افزایش ایمنی بیمار، کاهش خطر جابه‌جایی کاتتر، تسهیل انجام اقدامات درمانی و بهبود عملکرد کادر درمان دارد.\nامروزه اکستنشن تیوب در بخش‌های مختلف بیمارستان از جمله اتاق عمل، بخش‌های مراقبت ویژه (ICU و CCU)، اورژانس، دیالیز، آنژیوگرافی، شیمی‌درمانی، اتاق‌های بستری و حتی مراقبت‌های خانگی به‌طور گسترده مورد استفاده قرار می‌گیرد.\nپیشرفت فناوری تجهیزات پزشکی نیز باعث شده است که امروزه انواع مختلفی از اکستنشن تیوب‌ها با طول‌های متفاوت، قطرهای گوناگون، شیرهای کنترل جریان، کانکتورهای ایمن و قابلیت تحمل فشار بالا تولید شوند تا پاسخگوی نیازهای متنوع مراکز درمانی باشند.\nدر این مقاله، با اکستنشن تیوب، ساختار، نحوه عملکرد، انواع، کاربردها، ویژگی‌های یک محصول استاندارد و نکات مهم در انتخاب این تجهیز پزشکی آشنا خواهیم شد\nاکستنشن تیوب (Extension Tube) چیست؟\nاکستنشن تیوب (Extension Tube) یک لوله پزشکی استریل و انعطاف‌پذیر است که به‌عنوان یک رابط بین تجهیزات تزریق و مسیر دسترسی عروقی یا سایر کاتترهای پزشکی استفاده می‌شود. این وسیله با ایجاد یک مسیر انتقال اضافی، امکان تزریق دارو، انتقال مایعات، نمونه‌گیری یا اتصال تجهیزات مختلف را بدون وارد شدن فشار مستقیم به محل ورود کاتتر فراهم می‌کند.\nاکستنشن تیوب معمولاً از پلیمرهای پزشکی شفاف و "
      },
      "keywords": "مقاله علمی آموزشی اکستنشن تیوب چیست؟"
    },
    {
      "id": "article-item-18786",
      "section": "academy",
      "url": {
        "fa": "/articles/18786/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: قیمت کیسه ساکشن یکبار مصرف؛ هر آنچه مدیران خرید مراکز درمانی باید بدانند (/articles/18786/)\nخانه\n›\nمقالات\n› قیمت کیسه ساکشن یکبار مصرف؛ هر آنچه مدیران خرید مراکز درمانی…\nقیمت کیسه ساکشن یکبار مصرف؛ هر آنچه مدیران خرید مراکز درمانی باید بدانند\nمقاله\n۱ مرداد ۱۴۰۵\nزمان مطالعه: ۲۰ دقیقه\nقیمت کیسه ساکشن یکبار مصرف به چه عواملی بستگی دارد؟ در این راهنمای جامع با عوامل مؤثر بر قیمت، استانداردها، کیفیت مواد اولیه، کنترل عفونت، هزینه‌های پنهان و نکات مهم خرید برای بیمارستان‌ها و مراکز درمانی آشنا شوید.\nمقدمه\nدر مدیریت مراکز درمانی، تصمیم‌گیری درباره خرید تجهیزات و ملزومات پزشکی تنها بر اساس پایین‌ترین قیمت، رویکردی منطقی و پایدار محسوب نمی‌شود. تجهیزات پزشکی، به‌ویژه اقلام مصرفی که به‌طور مستقیم در فرآیند مراقبت از بیمار، کنترل عفونت و مدیریت پسماندهای عفونی نقش دارند، باید علاوه بر قیمت مناسب، از کیفیت، ایمنی، دوام و انطباق با استانداردهای معتبر نیز برخوردار باشند.\nیکی از این تجهیزات،\nکیسه ساکشن یکبار مصرف (Disposable Suction Liner Bag)\nاست که امروزه به عنوان بخشی جدایی‌ناپذیر از سیستم‌های مدرن ساکشن بیمارستانی شناخته می‌شود. این محصول وظیفه جمع‌آوری ترشحات، خون، مایعات جراحی و سایر مایعات عفونی را بر عهده دارد و استفاده از آن، علاوه بر تسهیل مدیریت پسماندهای عفونی، خطر تماس مستقیم کارکنان درمانی با مایعات آلوده را نیز به میزان قابل توجهی کاهش می‌دهد.\nبا افزایش آگاهی مراکز درمانی نسبت به اهمیت کنترل عفونت و همچنین توسعه استانداردهای بین‌المللی، استفاده از کیسه‌های ساکشن یکبار مصرف در بسیاری از بیمارستان‌ها جایگزین روش‌های سنتی جمع‌آوری ترشحات شده است. در نتیجه، مدیران خرید، کارشناسان تجهیزات پزشکی و مسئولان تدارکات همواره با این پرسش مواجه هستند که\nچه عواملی باعث تفاوت قیمت کیسه‌های ساکشن یکبار مصرف موجود در بازار می‌شود؟\nدر نگاه اول ممکن است دو محصول از نظر ظاهری شباهت زیادی به یکدیگر داشته باشند، اما اختلاف قیمت آن‌ها گاهی قابل توجه است. این تفاوت معمولاً تنها به نام برند یا کشور سازنده مربوط نمی‌شود، بلکه مجموعه‌ای از عوامل فنی، مهندسی، استانداردی و اقتصادی در تعیی"
      },
      "keywords": "مقاله علمی آموزشی قیمت کیسه ساکشن یکبار مصرف؛ هر آنچه مدیران خرید مراکز درمانی باید بدانند"
    },
    {
      "id": "article-item-18793",
      "section": "academy",
      "url": {
        "fa": "/articles/18793/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: سوند نلاتون چیست؟ (/articles/18793/)\nخانه\n›\nمقالات\n› سوند نلاتون چیست؟\nسوند نلاتون چیست؟\nمقاله\n۵ مرداد ۱۴۰۵\nزمان مطالعه: ۱۹ دقیقه\nمقدمه\nتخلیه ایمن و مؤثر ادرار یکی از مهم‌ترین اقدامات در مراقبت از بسیاری از بیماران بستری و سرپایی است. در شرایطی مانند احتباس ادرار، برخی بیماری‌های نورولوژیک، آسیب‌های نخاعی، جراحی‌های اورولوژی یا زمانی که بیمار قادر به تخلیه طبیعی مثانه نیست، استفاده از سوندهای ادراری به یکی از ضروری‌ترین تجهیزات پزشکی تبدیل می‌شود.\nدر میان انواع مختلف کاتترهای ادراری،\nسوند نلاتون (Nelaton Catheter)\nبه دلیل ساختار ساده، انعطاف‌پذیری مناسب و کاربرد گسترده، یکی از پرمصرف‌ترین سوندهای یکبارمصرف در مراکز درمانی محسوب می‌شود. این سوند برای\nتخلیه موقت مثانه\nطراحی شده و برخلاف سوند فولی، فاقد بالن نگهدارنده است؛ به همین دلیل پس از تخلیه ادرار از بدن خارج می‌شود و برای استفاده طولانی‌مدت مناسب نیست.\nامروزه سوند نلاتون در بیمارستان‌ها، اتاق‌های عمل، بخش‌های اورژانس، مراکز توانبخشی، کلینیک‌های تخصصی و حتی در برخی بیماران نیازمند\nسونداژ متناوب (Intermittent Catheterization)\nکاربرد گسترده‌ای دارد. انتخاب صحیح سایز، رعایت اصول استریل و استفاده از محصولی باکیفیت، نقش مهمی در کاهش خطر عفونت‌های دستگاه ادراری، آسیب به مجرای ادرار و افزایش ایمنی بیمار دارد.\nدر این مقاله، با ساختار، کاربردها، انواع، سایزبندی، رنگ‌بندی استاندارد، تفاوت سوند نلاتون با سایر سوندهای ادراری، نکات مهم در انتخاب و استفاده، عوارض احتمالی و استانداردهای مرتبط با تولید این محصول آشنا خواهید شد.\nسوند نلاتون چیست؟\nسوند نلاتون (Nelaton Catheter)\nیک کاتتر ادراری\nیکبارمصرف، استریل، انعطاف‌پذیر و بدون بالن\nاست که برای تخلیه موقت ادرار از مثانه یا نمونه‌گیری استریل ادرار استفاده می‌شود. این سوند از طریق مجرای ادرار (Urethra) وارد مثانه شده و پس از تخلیه کامل ادرار، از بدن خارج می‌شود.\nنام این سوند از\nآگوست نلاتون (Auguste Nélaton)\n، جراح برجسته فرانسوی قرن نوزدهم، گرفته شده است که در توسعه ابزارهای جراحی و پزشکی نقش مهمی داشت.\nبرخلاف سوند فول"
      },
      "keywords": "مقاله علمی آموزشی سوند نلاتون چیست؟"
    },
    {
      "id": "article-item-18814",
      "section": "academy",
      "url": {
        "fa": "/articles/18814/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: راهنمای خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی (/articles/18814/)\nخانه\n›\nمقالات\n› راهنمای خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی\nراهنمای خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی\nمقاله\n۷ مرداد ۱۴۰۵\nزمان مطالعه: ۱۴ دقیقه\nچکیده\nکیسه ساکشن یکبار مصرف\nیکی از تجهیزات مهم برای جمع‌آوری ترشحات، خون و سایر مایعات بدن در بیمارستان‌ها و مراکز درمانی است. انتخاب درست این محصول می‌تواند به کاهش تماس کادر درمان با ترشحات عفونی، جلوگیری از سرریز مایعات، حفاظت از سیستم ساکشن مرکزی و مدیریت بهتر پسماندهای بیمارستانی کمک کند.\nکیسه‌های ساکشن از نظر ظرفیت، نوع فیلتر، وجود پودر ژل‌کننده و استریل یا غیراستریل بودن با یکدیگر تفاوت دارند. به همین دلیل، واحد خرید باید محصول را متناسب با نوع دستگاه ساکشن، حجم ترشحات و نیاز هر بخش انتخاب کند.\nدر این مقاله، مهم‌ترین نکات خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی و ویژگی‌های مدل‌های مختلف کیسه ساکشن یکبار مصرف آبادیس را بررسی می‌کنیم.\nکیسه ساکشن یکبار مصرف چیست؟\nدر زمان انجام ساکشن، ترشحات، خون و سایر مایعات بدن از طریق\nساکشن تیوب\nدر کیسه ساکشن جمع‌آوری می‌شوند. در سیستم‌های قدیمی، این مایعات داخل مخازن ثابت یا چندبارمصرف جمع‌آوری می‌شدند و کارکنان خدمات باید پس از هر بار استفاده، مخزن را تخلیه، شست‌وشو و ضدعفونی می‌کردند.\nاین روش علاوه بر مصرف آب، مواد ضدعفونی‌کننده و زمان کارکنان، احتمال تماس مستقیم با ترشحات و ضایعات عفونی را نیز افزایش می‌دهد.\nکیسه ساکشن یکبارمصرف\nداخل یک مخزن نگهدارنده قرار می‌گیرد و مایعات ساکشن‌شده را در خود جمع آوری می نماید و پس از پرشدن کیسه، ورودی‌ها بسته می‌شوند و کیسه مطابق دستورالعمل مدیریت پسماند مرکز درمانی دفع می‌شود.\nاستفاده صحیح از کیسه ساکشن یکبارمصرف می‌تواند مزایای زیر را به همراه داشته باشد:\nکاهش تماس مستقیم کارکنان با ترشحات بیماران\nکمک به کنترل عفونت در مراکز درمانی\nکاهش نیاز به شست‌وشوی مخازن دائمی\nکاهش مصرف آب و مواد ضدعفونی‌کننده\nجلوگیری از ورود مایعات به سیستم ساکشن مرکزی\nتعویض سریع و آسان کیسه\nکمک به جمع‌آوری و دفع بهداشتی‌تر ترشحات\nکاهش زمان مورد نیاز ب"
      },
      "keywords": "مقاله علمی آموزشی راهنمای خرید کیسه ساکشن یکبار مصرف برای مراکز درمانی"
    },
    {
      "id": "article-item-18824",
      "section": "academy",
      "url": {
        "fa": "/articles/18824/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: لوله هوا (ایروی) چیست؟ (/articles/18824/)\nخانه\n›\nمقالات\n› لوله هوا (ایروی) چیست؟\nلوله هوا (ایروی) چیست؟\nمقاله\n۱۸ مرداد ۱۴۰۵\nزمان مطالعه: ۱۲ دقیقه\nلوله هوا (ایروی) چیست؟ راهنمای انتخاب سایز و استفاده ایمن در مراکز درمانی\nحفظ باز بودن راه هوایی یکی از نخستین اولویت‌ها در مراقبت از بیماران بدحال، بیهوش یا دچار کاهش سطح هوشیاری است. در چنین شرایطی، کاهش تون عضلات فک و زبان ممکن است باعث حرکت زبان به سمت عقب و انسداد مسیر عبور هوا شود. اگر این انسداد به‌سرعت برطرف نشود، اکسیژن‌رسانی بیمار مختل شده و خطر بروز هیپوکسی، آسیب مغزی و ایست قلبی افزایش پیدا می‌کند.\nیکی از\nتجهیزات\nساده و کاربردی برای کمک به باز نگه داشتن راه هوایی، «لوله هوا» یا «ایروی دهانی‌ـ‌حلقی» است. این وسیله با نام‌های Oropharyngeal Airway، OPA و Guedel Airway نیز شناخته می‌شود و در بخش‌هایی مانند اورژانس، اتاق عمل، مراقبت‌های ویژه، آمبولانس و واحدهای احیا مورد استفاده قرار می‌گیرد.\nبا وجود طراحی نسبتاً ساده ایروی، انتخاب سایز نامناسب یا استفاده از آن برای بیمار نامناسب می‌تواند انسداد راه هوایی را تشدید کند. به همین دلیل، هنگام خرید و استفاده از ایروی باید علاوه بر کیفیت ساخت محصول، به سایزبندی، شرایط بالینی بیمار و دستورالعمل استفاده توجه شود.\nلوله هوا یا ایروی چیست؟\nایروی دهانی‌ـ‌حلقی یک وسیله پزشکی منحنی‌شکل است که از طریق دهان وارد حلق می‌شود و با جلوگیری از عقب رفتن زبان، به باز ماندن مسیر عبور هوا کمک می‌کند.\nاین وسیله معمولاً از مواد پلیمری پزشکی ساخته می‌شود و دارای انحنایی متناسب با ساختار دهان و حلق است. قسمت خارجی ایروی دارای یک لبه یا فلنج است که بیرون دهان باقی می‌ماند و از ورود بیش‌ازحد وسیله به داخل راه هوایی جلوگیری می‌کند.\nایروی یک وسیله کمکی و موقت برای مدیریت راه هوایی است. بنابراین نباید آن را با لوله تراشه، ماسک حنجره‌ای یا سایر تجهیزات پیشرفته مدیریت راه هوایی اشتباه گرفت.\nاجزای اصلی ایروی دهانی‌ـ‌حلقی\nطراحی ایروی ممکن است با توجه به شرکت سازنده متفاوت باشد، اما بیشتر مدل‌های استاندارد از اجزای زیر تشکیل شده‌اند:\nفلنج یا لبه خار"
      },
      "keywords": "مقاله علمی آموزشی لوله هوا (ایروی) چیست؟"
    },
    {
      "id": "article-item-18883",
      "section": "academy",
      "url": {
        "fa": "/articles/18883/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: دستگاه تزریق چربی چیست؟ (/articles/18883/)\nخانه\n›\nمقالات\n› دستگاه تزریق چربی چیست؟\nدستگاه تزریق چربی چیست؟\nمقاله\n۲۹ مرداد ۱۴۰۵\nزمان مطالعه: ۱۷ دقیقه\nچکیده\nدستگاه تزریق چربی عنوانی عمومی برای سامانه‌ای است که چربی برداشت‌شده در جریان لیپوساکشن را جمع‌آوری کرده و پس از آماده‌سازی، به کمک پمپ و از طریق یک مسیر کنترل‌شده به کانولای تزریق منتقل می‌کند. در بعضی سامانه‌ها، مراحل برداشت و تزریق به یکدیگر متصل‌اند؛ به این معنا که چربی در حین لیپوساکشن وارد مخزن مخصوص می‌شود و پس از پایان مرحله برداشت، خروجی همان مخزن به بخش پمپ تزریق دستگاه لیپوساکشن متصل می‌شود. در نتیجه، انتقال چربی بدون جابه‌جایی‌های مکرر میان ظروف و سرنگ‌ها و در همان جلسه جراحی انجام می‌گیرد.\nدستگاه تزریق چربی به‌تنهایی مسئول موفقیت پیوند نیست. نتیجه نهایی به کیفیت چربی برداشت‌شده، روش آماده‌سازی، فشار و دبی انتقال، قطر شیلنگ و کانولا، نیروی برشی، نحوه توزیع گرافت، خون‌رسانی بافت گیرنده، شرایط بیمار و مهارت جراح وابسته است. بسته‌بودن مدار می‌تواند تماس غیرضروری نمونه با محیط و تعداد انتقال‌های دستی را کاهش دهد؛ اما استریلیتی سامانه فقط زمانی قابل اتکا است که تمام اجزا استریل باشند، اتصالات به‌صورت آسپتیک انجام شوند و روش تمیزکردن و استریلیزاسیون اجزای چندبارمصرف اعتبارسنجی شده باشد.\nاین مقاله ساختار، سازوکار، اجزا، مزایا، محدودیت‌ها و الزامات ایمنی دستگاه‌های تزریق چربی مدار بسته را بررسی می‌کند. در پایان نیز طرح مفهومی دستگاه تزریق چربی آبادیس، به‌عنوان یک محصول در حال تحقیق و توسعه، به‌صورت کوتاه معرفی می‌شود.\nواژگان کلیدی:\nدستگاه تزریق چربی، پیوند چربی اتولوگ، لیپوفیلینگ، لیپوساکشن، مدار بسته، پمپ تزریق، گرافت چربی، کانولا.\n1.مقدمه\nپیوند چربی اتولوگ روشی است که در آن بافت چربی از یک ناحیه بدن بیمار برداشت و پس از آماده‌سازی به ناحیه دیگری از بدن همان فرد منتقل می‌شود. این روش در جراحی‌های زیبایی، ترمیمی و بازسازی برای اصلاح کمبود حجم، بهبود کانتور، بازسازی پستان، جوان‌سازی صورت، اصلاح اسکار و درمان بعضی نقایص بافت نرم کاربرد دارد.\nچربی پیوندی برخل"
      },
      "keywords": "مقاله علمی آموزشی دستگاه تزریق چربی چیست؟"
    },
    {
      "id": "article-item-2615",
      "section": "academy",
      "url": {
        "fa": "/articles/2615/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: راهنمای نصب مخازن (/articles/2615/)\nخانه\n›\nمقالات\n› راهنمای نصب مخازن\nراهنمای نصب مخازن\nمقاله\n۲۵ خرداد ۱۴۰۰\nزمان مطالعه: ۱۰ دقیقه\n[av_section min_height=” min_height_pc=’25’ min_height_px=’500px’ padding=’default’ custom_margin=’0px’ custom_margin_sync=’true’ color=’main_color’ background=’bg_gradient’ custom_bg=” background_gradient_color1=’#00332e’ background_gradient_color2=’#007975′ background_gradient_direction=’horizontal’ src=” attachment=” attachment_size=” attach=’scroll’ position=’top left’ repeat=’no-repeat’ video=” video_ratio=’16:9′ overlay_opacity=’0.5′ overlay_color=” overlay_pattern=” overlay_custom_pattern=” shadow=’no-border-styling’ bottom_border=’no-border-styling’ bottom_border_diagonal_color=’#333333′ bottom_border_diagonal_direction=” bottom_border_style=” custom_arrow_bg=” id=” custom_class=” aria_label=” av_element_hidden_in_editor=’0′ av_uid=’av-kljf3bvw’]\n[av_hr class=’invisible’ icon_select=’yes’ icon=’ue808′ font=’entypo-fontello’ position=’center’ shadow=’no-shadow’ height=’20’ custom_border=’av-border-thin’ custom_width=’50px’ custom_margin_top=’30px’ custom_margin_bottom=’30px’ custom_border_color=” custom_icon_color=” id=” custom_class=” template_class=” av_uid=’av-kpxnn463′ sc_version=’1.0′ admin_preview_bg=”]\n[av_heading heading=’راهنمای نصب مخازن’ tag=’h1′ style=’blockquote modern-quote modern-centered’ subheading_active=” show_icon=” icon=’ue800′ font=’entypo-fontello’ size=” av-medium-font-size-title=” av-small-font-size-title=” av-mini-font-size-title=” subheading_size=” av-medium-font-size=” av-small-font-size=” av-mini-font-size=” icon_size=” av-medium-font-size-1=” av-small-font-size-1=” av-mini-font-size-1=” color=’custom-color-heading’ custom_font=’#ffffff’ icon_color=” margin=” margin_sync=’true’ padding=’10’ icon_padding=’10’ link=” link_target=” id=” custom_c"
      },
      "keywords": "مقاله علمی آموزشی راهنمای نصب مخازن"
    },
    {
      "id": "article-item-3341",
      "section": "academy",
      "url": {
        "fa": "/articles/3341/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کنترل عفونت بیمارستانی در دوران پسا کرونا (/articles/3341/)\nخانه\n›\nمقالات\n› کنترل عفونت بیمارستانی در دوران پسا کرونا\nکنترل عفونت بیمارستانی در دوران پسا کرونا\nمقاله\n۳۱ مرداد ۱۴۰۰\nزمان مطالعه: ۷ دقیقه\nشیوع ویروس کرونا از۳۰ بهمن سال ۱۳۹۸ زندگی جامعه بشری را دستخوش تغییرات فراوانی کرده است و در حال حاضر نیز تمام ابعاد زندگی انسان ها را تحت تاثیر خود قرار داده است .\nپسا کرونا یعنی دوران زندگی با کرونا ، این شرایط انسان ها را مستلزم به انجام اقداماتی کرده است که از خود در برابر ویروس کرونا محافظت کنند که این اقدامات از انجام دستورالعمل های بهداشتی گرفته تا استفاده از محصولات ضد عفونی کننده و دستگاه هایی که برای از بین بردن میکروب ها ، ویروس ها و میکروارگانیسم ها استفاده می شود.\nدر بیمارستان تراکم بالای جمعیت و تعداد زیادی از افراد مستعد از عوامل موثر در عفونت های بیمارستانی هستند؛ عفونت بیمارستانی یک خطر بسیار جدی بعد از عمل های جراحی است چون بیمار در حین اینکه در بیمارستان بستری است به این عفونت دچار میگردد. عفونت های بیمارستانی در طی بیماری همه گیر ویروس کرونا چالش جدی را برای کادر درمان در سطح جهان به وجود آورده است ، و همچنین منجر به پرداخت هزینه های اضافی در بیمارستان ها شده است.\nدر بیمارستان ها ، که انتقال عفونت از هر جای دیگری بیشتر صورت میگیرد مخصوصا در شرایط کرونایی ، بیمارستان ها مستلزم به استفاده از تجهیزات یکبار مصرف هستند که هم از شیوع ویروس کرونا جلوگیری شود و هم عفونت بیمارستانی کاهش یابد.\nافراد در هرسنی به کووید ۱۹ حساس هستند به خصوص افراد مسن که بیماری زمینه ای دارند مثل دیابت فشار خون بالا و بیماری های قلبی عروقی و هم چنین افرادی که سیستم ایمنی ضعیفی دارند در معرض کووید ۱۹ قرار دارند. کووید ۱۹ می تواند از طریق تماس مستقیم با خون ، مایعات بدن، قطرات و سطوح آلوده به ویروس منتقل شود\nمبارزه با ویروس کرونا می تواند درس های مهمی برای پیشگیری و کنترل عفونت های بیمارستانی در آینده به ما بدهد ؛ در این مقاله قصد داریم به برخی از راهکار های اصلی پیشگیری و کنترل عفونت های بیمارستانی در دوران کرونا و پسا کرونا بپردازیم .\nبیمارس"
      },
      "keywords": "مقاله علمی آموزشی کنترل عفونت بیمارستانی در دوران پسا کرونا"
    },
    {
      "id": "article-item-3404",
      "section": "academy",
      "url": {
        "fa": "/articles/3404/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: خطرات ناشی از استفاده مخزن های ساکشن دائم (/articles/3404/)\nخانه\n›\nمقالات\n› خطرات ناشی از استفاده مخزن های ساکشن دائم\nخطرات ناشی از استفاده مخزن های ساکشن دائم\nمقاله\n۲۱ شهریور ۱۴۰۰\nزمان مطالعه: ۲ دقیقه\nخلاصه\nمخزن های ساکشن به طور معمول در هر مرکز درمانی مورد استفاده قرار میگیرند. این مخزن ها سبب می شود که هیچ جزء جامد و مایعی معلق روی هوا باقی نماند و سبب ایجاد عفونت نگردد. همچنین شواهد نشان داده استفاده از مخازن ساکشن می تواند باعث کاهش هزینه ها در حدود 1000 دلار در سال برای هر تخت ICU شود.\nمخزن های ساکشن به طور معمول دارای حجم ۸۰۰-۲۰۰۰ میلیمتر و حاوی کیسه ساکشن یکبار مصرف می باشند. جنس دیواره این مخازن سبب می شود مایعات بیولوژیکی در دمای اتاق نگهداری شوند.\nبرای مشاهده مخزن های ساکشن شرکت مخازن طبی آبادیس کلیک کنید!\nاینجا کلیک کنید\nتاریخچه\nسیستم ساکشن مرکزی در بیمارستان ها از سال ۱۹۵۰ رواج یافت؛ مخزن های جمع آوری در ابتدا شیشه ای بودند و در هر نوبت یا به صورت روزانه تخلیه می شدند و قبل از استفاده بیمار ضد عفونی و یا اتوکلاو می شدند، اما در اوایل دهه ۱۹۸۰ استفاده از کیسه های ساکشن یکبار مصرف رایج تر شد و امروزه در ایالات متحده از کیسه های ساکشن یکبار مصرف استفاده می شود اما هنوز هم مناطقی وجود دارند که از مخازن ساکشن دائمی استفاده می کنند.\nسیستم های ساکشن بیمارستانی به اجزا زیر تقسیم می شوند:\n۱) پمپ مرکزی : این پمپ ها معمولا در زیر زمین بیمارستان قرار دارند.\n۲) لوله کشی : لوله با قطر های بزرگ به پمپ مرکزی با خروجی های اتصال سریع متصل می شوند که اندازه لوله ها از ½ تا۳ دیامتر است و با توجه به محل قرار گیری تاسیسات متفاوت است.\n۳) تنظیم کننده ساکشن : در محلی که بیمار است قرار دارد و خلا موجود در سیستم های لوله کشی را کاهش می دهد.\n۴) مخزن جمع آوری: مخزن هایی از دیواره های سخت می باشند که برای جمع آوری استفاده می شوند و با استفاده از نیروی جاذبه مانع رسیدن این مایعات به ساکشن تنظیم کننده می شود.\nمخازن جمع آوری ساکشن برای جمع آوری مایعات در نظر گرفته شده تا از وارد شدن این مایعات به ساکشن مرکزی جلوگیری گردد.\nنظرسنجی از بیمارستان ها\nدر"
      },
      "keywords": "مقاله علمی آموزشی خطرات ناشی از استفاده مخزن های ساکشن دائم"
    },
    {
      "id": "article-item-3489",
      "section": "academy",
      "url": {
        "fa": "/articles/3489/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: اصول و مبانی کنترل عفونت های بیمارستانی (/articles/3489/)\nخانه\n›\nمقالات\n› اصول و مبانی کنترل عفونت های بیمارستانی\nاصول و مبانی کنترل عفونت های بیمارستانی\nمقاله\n۲۸ شهریور ۱۴۰۰\nزمان مطالعه: ۲۱ دقیقه\nعفونت چیست؟\nبشر از ابتدای آفرینش همواره در‌حال پیدا کردن راه‌هایی جهت محافظت خود در مقابل عوامل طبیعی مثل سرما، گرما و بسیاری از عوامل بیماری‌زا و عفونت‌زا بوده و هدف وی بقای نسل خویش بوده است.\nدر تعریف لغوی عفونت، فاسد شدن یا برگشتن طعم چیزی بیان می‌شود؛ اما به‌خاطر وجود ابعاد گسترده آن به‌ذکر برخی تعاریف تخصصی می‌پردازیم.\n۱‍- اختلال در علائم حیاتی اعم از درجه حرارت و تغییر تعداد گلبول‌های خون و بر هم زدن تعادل طبیعی بدن، توسط ارگانیزم‌های بیماری‌زا\n۲- استقرار عوامل متنوع بیماری‌زا شامل انواع باکتری، ویروس، قارچ و انگل‌ها در بخش‌های مختلف بدن میزبان\nدر نتیجه عفونت زمانی بروز می‌کند که عامل بیماری‌زا وارد بدن میزبان شده و با تحریک سیستم ایمنی باعث اختلال در عملکرد طبیعی بدن می‌شود.\nلازم به ذکر است، حالت حاد بیماری زمانی اتفاق می‌افتد که عامل مهاجم بتواند به طور فعال و زنده در خارج از سیستم ایمنی بدن فرد باقی بماند. اما در صورتی که وارد سیستم ایمنی بدن شده و به جهت مقاومت در برابر انهدام خود، نقطه‌ای از بدن میزبان را برای تجمع انتخاب کند، شاهد حالت مزمن بیماری خواهیم‌بود.\nپس در ابتلا به یک عفونت، نه تنها وجود قابلیت پذیرش بیماری در انسان و کاهش مقاومت عمومی بدن او لازم است، بلکه میکروب مهاجم نیز باید از قدرت بیماری زایی کافی برخوردار باشد. تا بتواند شرایط مناسب و مساعدی برای ابتلاء به بیماری‌ها را فراهم نماید.\nچگونگی مقاومت بدن در برابر عفونت\nعوامل مهمی برای مقاومت بدن در برابر عفونت تاثیر گذارند.\nبدن ما برای دفاع در برابر عوامل ایجاد‌کننده عفونت یا همان میکروارگانیسم‌ها (که مهمترین آن‌ها عبارت‌اند از: ویروس‌ها، باکتری‌ها، ریکتزیا‌ها، قارچ‌ها و انگل‌ها) مجهز به موانع بازدارنده و سیستم‌های دفاعی قوی به شرح زیر می‌باشد:\n۱- پوست: به دلیل دارا بودن\nPH\nویژه، اسید‌های چرب و لیزوریم‌ها اولین و قوی‌ترین سد دفاعی بدن است.\n۲- سطوح مخاطی: معده ب"
      },
      "keywords": "مقاله علمی آموزشی اصول و مبانی کنترل عفونت های بیمارستانی"
    },
    {
      "id": "article-item-3691",
      "section": "academy",
      "url": {
        "fa": "/articles/3691/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: اصول و مبانی کنترل عفونت های بیمارستانی ( قسمت2) (/articles/3691/)\nخانه\n›\nمقالات\n› اصول و مبانی کنترل عفونت های بیمارستانی ( قسمت2)\nاصول و مبانی کنترل عفونت های بیمارستانی ( قسمت2)\nمقاله\n۳ مهر ۱۴۰۰\nزمان مطالعه: ۸ دقیقه\nعفونت های بیمارستانی شایع\nاز جمله شایعترین\nعفونت های بیمارستانی\nمی توان به عفونت های ادراری اشاره کرد که به دلیل عدم کفایت روش های ضدعفونی در هنگام قرار دادن سوند ایجاد می شود و حدود ۴۰ درصد موارد را به خود اختصاص می دهد.\n– زخم های جراحی از دیگر عفونت های بیمارستانی می باشند که ۱۰ درصد کل عفونت ها را تشکیل می دهند و در اعمال جراحی هایی که میکروارگانیسم های زیادی وجود دارد حتی به بالاتر از ۳۰ درصد هم می رسند.\n– گذاشتن کاتتر، متصل کردن بیمار به ونتیلاتور، دیالیز، ،TPNتراکئوستومی و غیره از جمله اقداماتی هستند که می توانند به عفونت های بیمارستانی منجر شوند.\nنکته: بنابراین رعایت اصول بهداشتی و ضدعفونی توسط پزشکان، پرستاران و کارکنان بیمارستان در بخشهای مختلف بخصوص بخش هایی که امکان عفونت در آنها بالاست مثل اطاقهای عمل، ،CCU ،ICUدیالیز و زایشگاه ها که شرایط خاص دارند و بیمارانی با شرایط ویژه و ضعف سیستم ایمنی در آنها بستری می باشد، بسیار حائز اهمیت است.\nمیکروارگانیسم های شایع\nمیکروارگانیسمهای شایع در عفونتهای بیمارستانی عبارتند از: اشرشیاکلی، سودوموناس، استرپتوکوک، استافیلوکوک طلایی که هریک مسئول گروه بخصوصی از بیماری ها هستند.\nعامل اصلی عفونتهای اداری : (Gram Negative Bacillus) GNBو اشرشیاکلی (E.coli)\nعامل اصلی عفونتهای تنفسی: کلبسیلا\nعامل اصلی عفونت زخم های جراحی : استافیلوکوک اورئوس\nعامل اصلی عفونت ناشی از گذاشتن کاتتر های داخل عروقی : استافیلوکوک اپیدرمیس\nعامل اصلی در عفونت های سوختگی: سودوموناس آئروژینوزا\nراه های پیشگیری از عفونت های بیمارستانی\nبرای پیشگیری از بروز عفونت های بیمارستانی می توان به موارد زیر اشاره کرد:\nآلودگی زدائی\nآلودگی زدائی می تواند شامل حالات زیر شود:\nالف) فردی: شامل تمام اقداماتی می شود که بیماران و کارکنان بیمارستان را تا حد امکان از عوامل عفونی دور نگه می دارد مثل شستشو و ضدعفونی دست ها، رعایت اصول "
      },
      "keywords": "مقاله علمی آموزشی اصول و مبانی کنترل عفونت های بیمارستانی ( قسمت2)"
    },
    {
      "id": "article-item-382",
      "section": "academy",
      "url": {
        "fa": "/articles/382/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: پیشگیری و کنترل عفونت‌ های بیمارستانی (/articles/382/)\nخانه\n›\nمقالات\n› پیشگیری و کنترل عفونت‌ های بیمارستانی\nپیشگیری و کنترل عفونت‌ های بیمارستانی\nمقاله\n۷ تیر ۱۳۹۶\nزمان مطالعه: ۱۲ دقیقه\nشاید برای شما سؤال شده باشد که کنترل عفونت در بیمارستان چگونه صورت می‌گیرد؟ با ما همراه باشید که پاسخ سؤال خود را دریابید. همچنین در این مقاله سعی کردیم که درباره تاریخچه و ویژگی‌های چنین کاری برای شما مطالبی جمع‌آوری کنیم و بتوانید به اطلاعات خود بیفزایید.\nکنترل عفونت در بیمارستان نخستین بار در سال ۱۹۵۰ در کشور ایالات متحده آمریکا اجرا شد. البته این طرح اجرا شده بیشتر در پاسخ به اپیدمی سراسری\nاستافیلوکوکوس اورئوس\nانجام شد. زیرا لازم بود تمامی بیمارستان‌ها چنین کاری را به رسمیت بشناسند و نظارتی بر عفونت بیمارستان‌ها داشته باشند.\nبیمارستان‌ها و کلینیک‌ها منبع بیماری هستند!\nهمه ما خوب می‌دانیم که مراکز بهداشتی به خاطر رفت و آمد بیماران همیشه منبعی برای انواع و اقسام گوناگونی از بیماری‌ها به شمار می‌روند! البته این امر همیشه این‌طور نیست و تمامی مراکز بهداشتی باید یک سری از پروتکل‌ها را رعایت کنند.\nاین پروتکل‌ها در واقع کنترل عفونت در بیمارستان یا مراکز بهداشتی هستند. اگر چنین کاری انجام نشود، مشکلات و بیماری‌های بسیاری به مردم سرایت خواهد کرد. حتی ممکن است بیماری‌ها به صورت گسترده‌ای شیوع پیدا کرده و کل دنیا را درگیر خود کنند.\nراه های کنترل گسترش بیماری ها و آلودگی ها چیست؟\nبه راستی برای کنترل عفونت در بیمارستان باید چه اقداماتی انجام شود؟ در ادامه برخی از راه‌های ساده جهت کنترل بیماری‌ها و عفونت‌ها را به شما ارائه خواهیم کرد. رعایت کردن این اصول، حتی ممکن است شما را تا ۸۰ درصد در برابر بیماری‌ها مقاوم‌تر کند.\nاستفاده از کیسه ساکشن یکبارمصرف\nاستفاده از کیسه ساکشن از مؤثرترین راه‌ها برای کنترل عفونت در بیمارستان‌ها است.\nدستگاه ساکشن\nیکی از پر استفاده‌ترین دستگاه‌ها در تمامی مراکز بهداشتی به شمار می‌رود. این دستگاه‌ها به طور کلی ۲ نوع هستند: سانترال و پرتابل. دستگاه‌های سانترال معمولاً مخازن ساکشنی دارند که می‌توان از آن‌ها چندین بار برای عمل سا"
      },
      "keywords": "مقاله علمی آموزشی پیشگیری و کنترل عفونت‌ های بیمارستانی"
    },
    {
      "id": "article-item-393",
      "section": "academy",
      "url": {
        "fa": "/articles/393/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کیسه ساکشن یکبار مصرف (/articles/393/)\nخانه\n›\nمقالات\n› کیسه ساکشن یکبار مصرف\nکیسه ساکشن یکبار مصرف\nمقاله\n۲ شهریور ۱۳۹۶\nزمان مطالعه: ۱۱ دقیقه\nکیسه ساکشن یکبار مصرف\nدفع مایعات و ترشحات بیمار در حین عمل جراحی یکی از مهمترین مسائلی است که در هر مرکز درمانی برای جلوگیری از انتشار عفونت و محافظت بیمار و پرسنل بیمارستان مورد توجه جدی قرار میگیرد.\nپرسنل بیمارستان‌ها نیز همه روزه درمعرض ویروس\nهپاتیت ب (HBV)\n،\nویروس نقص ایمنی اکتسابی (HIV)\nو دیگر پاتوژن‌های خطرناک هستند.\nیک سیستم کنترل مهندسی شده که میتواند در جلوگیری از انتشار مایعات و ترشحات حین عمل جراحی مفید باشد استفاده از کیسه ساکشن یکبار مصرف مجهز به پودر ژل کننده می‌باشد. با این پروسه سر ریز شدن، ریخته شدن یا بخار شدن (در معرض هوا قرار گرفتن) به حداقل ممکن رسیده که در نهایت موجب کاهش چشمگیر انتشار عفونت و همچنین افزایش ایمنی بیمار و پرسنل بیمارستان خواهد شد.\nدر حال حاضر در بسیاری از کشورهای پیشرفته، جمع آوری مایعات و ترشحات حین عمل جراحی توسط این کیسه ساکشن یکبار مصرف انجام می‌گیرد.\nدر این راستا شرکت\nمخازن طبی آبادیس\nبا اتکا به سال‌ها تجربه اقدام به تولید کیسه ساکشن یکبار مصرف با استفاده از تکنولوژی روز اروپا نموده است که برای بسیاری از جراحی‌ها شامل موارد زیر قابل استفاده می‌باشد:\n– جراحی پلاستیک\n– جراحی پستان (برای جلوگیری از تجمع خون و لنف)\n– جراحی ارتوپدی\n– جراحی قفسه سینه\n– جراحی انواع کیست‌های عفونی\n– جراحی پانکراس (ساکشن ترشحات Secretions)\n– جراحی کیسه صفرا\n– جراحی تیروئید\n– جراحی مغز و اعصاب\n– جراحی کلیه\nویژگی های کیسه ساکشن یکبار مصرف آبادیس\nکیسه ساکشن یکبار مصرف شرکت مخازن طبی آبادیس سیستم کاملا بسته ای را جهت ساکشن ترشحات و ژل کردن آنها ارایه می دهد که دارای مزایا و قابلیت‌های زیر است:\n– جلوگیری از تجمع ترشحات ( خون، ذرات و ترشحات عفونی )\n– جلوگیری از تجمع هوا ( فضای مرده )\n– جلوگیری از انتشار عفونت، باکتری و بیماری\n– امحا امن و آسان\n– عدم نیاز به آب و مواد ضدعفونی کننده\n– استفاده راحت و سریع\n– جلوگیری از انتشار بخار و بوی ناشی از عفونت\n– کاهش هزینه"
      },
      "keywords": "مقاله علمی آموزشی کیسه ساکشن یکبار مصرف"
    },
    {
      "id": "article-item-452",
      "section": "academy",
      "url": {
        "fa": "/articles/452/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت اول) (/articles/452/)\nخانه\n›\nمقالات\n› مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت اول)\nمقاله بررسی میزان بروز عفونت بیمارستانی (قسمت اول)\nمقاله\n۳۰ دی ۱۳۹۶\nزمان مطالعه: ۴ دقیقه\nبررسی میزان بروز عفونت بیمارستانی دریکی از بیمارستان‌های استان قم(سال ۸۶)\nمحدثه لاری پور۱*(نویسنده مسئول)،شیرین فرساد۲\n۱. دانشجوی دکتری قارچ شناسی دامپزشکی، دانشگاه آزاد اسلامی‌ واحد علوم و تحقیقات تهران\n۲. عضو هیئت علمی‌دانشگاه پیام نور قم\nآدرس مکاتبه ای: تهران–صندوق پستی:۱۴۵۶۶–۱۴۵۱۶،تلفاکس:۶۶۰۳۵۰۳۱\nپست الکترونیک:mlarypoor@yahoo.com\nمقاله پیش رو در مجله میکرب شناسی پزشکی ایران، سال ۵ شماره ۶، پاییز ۱۳۹۰ به چاپ رسیده است.\nچکیده\nزمینه و اهداف\nاین مطالعه به ارائه اطلاعات جدید در زمینه شیوع نوع عوامل میکروبی دخیل در عفونتهای بیمارستانی وعوامل محیطی موثر بر آن در یکی از بیمارستانهای استان قم می‌پردازد.\nمقدمه\nهر سال دو میلیون نفر بیمار در بیمارستان دچار عفونت می‌شوند این عفونتها را که\nعفونت‌های بیمارستانی (Infection Nosocomial)\nمی‌نامند، عبارتند ازعفونت‌هایی که به هنگام پذیرش بیمار در بیمارستان وجود نداشته یا در دوره کمون خود بیماری نباشد، که موجب مرگ بیش از ۱۹٫۰۰۰ نفر و تحمیل هزینه‌ای بیش از ۴٫۵ میلیون دلار در سال می‌باشد.\nعلیرغم اینکه یک سوم از عفونت‌های بیمارستانی قابل کنترل هستند، اما این شکل همچنان در کشورهای توسعه یافته و نیز در حال توسعه به عنوان یک خطر کاملا جدی مطرح است.\nمواد و روش‌ها\nدر این مطالعه توصیفی آینده‌نگر، بیماران بستری در بخشهای CCU ،ICU، جراحی مردان و زنان، نفرولوژی، نوزادان، عفونی وغیره از ۱/۱/ ۱۳۸۶ تا۱۳۸۷/۱/۱ مورد بررسی قرار گرفتند.\nبه این ترتیب که پرستاران در این بخشها اقدام به پر کردن پرسشنامه‌های با بیان پارامترهایی از جمله نام ونام خانوادگی، سن، جنس، تاریخ بستری، بخش بستری، بیماری علت بستری شدن، بروز عفونت بیمارستانی، محل بروز عفونت بیمارستانی، تاریخ بروز عفونت بیمارستانی، می‌کردند.\nسپس از محل بروز عفونت نمونه‌گیری کرده و با بررسی نمونه مستقیم وکشت نوع عامل را مشخص می‌نمودند. نمونه‌های گرفته شده"
      },
      "keywords": "مقاله علمی آموزشی مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت اول)"
    },
    {
      "id": "article-item-467",
      "section": "academy",
      "url": {
        "fa": "/articles/467/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت سوم) (/articles/467/)\nخانه\n›\nمقالات\n› مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت سوم)\nمقاله بررسی میزان بروز عفونت بیمارستانی (قسمت سوم)\nمقاله\n۱۹ اسفند ۱۳۹۶\nزمان مطالعه: ۴ دقیقه\nبررسی میزان بروز عفونت بیمارستانی\nاز آنجایی که بیمارستان‌ها مهمترین مرکز در ارائه خدمات بهداشتی، درمانی محسوب می‌شوند به دلیل داشتن شرایط خاص از نظر پذیرش افراد با بیماری‌های مختلف ،وجود افراد مختلف ارائه دهنده خدمات، رفت و آمد ملاقات کنندگان و همراهان بیمار به عنوان مرکز انتقال عفونت به شمار رود. پیشرفت‌های تکنولوژیکی، کاهش مقاومت انسانها، پیدایش داروهای جدید و در نتیجه کاهش مقاومت دفاعی بدن باعث شده که به تنوع و تعداد عفونت‌های بیمارستانی اضافه شود. این تحقیق با توجه به اهمیت بالینی این مشکل که در بالا توضیح داده شد و عدم وجود آمار دقیق عفونت بیمارستانی در سطح کشور به ویژه در استان قم، در بیماران بستری در یکی از بیمارستان‌های بزرگ قم در سال ۱۳۸۶ که به دلایل خاص از ذکر نام آن معذوریم انجام شده. نتایج این مطالعه ضمن مقایسه با آمارهای بین المللی و کشف اشکالات موجود در سیستم خدمات رسانی، ما را به تبیین مقررات خاص جهت کاهش میزان مرگ و میر بیماران بستری شده مبتلا به عفونت بیمارستانی، ملزم می‌نماید.\nمواد و روشها\nاین تحقیق یک مطالعه بروز (\nIncidennce study\n) بوده و داده ها به صورت آینده نگر جمع شده است. جمعیت مورد بررسی ،بیماران بستری در بخشهای CCU و ICU\nجراحی مردان و زنان،نفرولوژی،نوزادان وعفونی یکی از بیمارستانهای شهر مقدس قم در طول سال ‍۱۳۸۶ – ۱۳۸۷ به تعداد ۲۹۳۱ بودند. در ابتدای مطالعه پرسشنامه‌هایی تهیه و تنظیم گردید و کلیه نکات مربوط به تشخیص عفونت‌های بیمارستانی به پرستاران شاغل در بخش‌ها به ویژه سر پرستاران آموزش داده شد و سپس با نظارت مستقیم پزشک و پرستار کنترل عفونت و همکاران این تحقیق، بیماران دارای شرایط و علائم بالینی عمومی شامل: تب، ضعف، بی‌حالی، راش‌های پوستی و درد عضلانی و علائم اختصاصی شامل عفونت ادراری، ریوی و عفونت‌های پوستی که بعد از ۴۸ ساعت که در بیمارستان بستری شدند این علائم ظاهر شده بود، ایزوله شد"
      },
      "keywords": "مقاله علمی آموزشی مقاله بررسی میزان بروز عفونت بیمارستانی (قسمت سوم)"
    },
    {
      "id": "article-item-516",
      "section": "academy",
      "url": {
        "fa": "/articles/516/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: گیره T شکل (/articles/516/)\nخانه\n›\nمقالات\n› گیره T شکل\nگیره T شکل\nمقاله\n۳۰ خرداد ۱۳۹۷\nزمان مطالعه: ۱ دقیقه\nاز این گیره برای اتصال سری بین مخازن استفاده می شود\nتاریخ انتشار: ۳۰ خرداد ۱۳۹۷\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به مقالات ←\nمطالب مرتبط\n۷ بهمن ۱۳۹۷\nاستفاده از تجهیزات و محصولات بیمارستانی با کیفیت\nصرف نظر از این که یک بیمارستان به صورت دولتی اداره شود یا خصوصی، کیفیت تجهیزات و محصولات بیمارستانی به کار برده شده در آن می تواند امری کاملا تعیین کننده باشد.\nادامه مطلب ←\n۱۹ اسفند ۱۳۹۶\nمقاله بررسی میزان بروز عفونت بیمارستانی (قسمت سوم)\nبررسی میزان بروز عفونت بیمارستانی از آنجایی که بیمارستان‌ها مهمترین مرکز در ارائه خدمات بهداشتی، درمانی محسوب می‌شوند به دلیل داشتن شرایط خاص از نظر پذیرش افراد با بیماری‌های مختلف ،وجود افر…\nادامه مطلب ←\n۳۰ دی ۱۳۹۶\nمقاله بررسی میزان بروز عفونت بیمارستانی (قسمت اول)\nبررسی میزان بروز عفونت بیمارستانی دریکی از بیمارستان‌های استان قم(سال ۸۶) محدثه لاری پور۱*(نویسنده مسئول)،شیرین فرساد۲ ۱. دانشجوی دکتری قارچ شناسی دامپزشکی، دانشگاه آزاد اسلامی‌ واحد علوم و …\nادامه مطلب ←"
      },
      "keywords": "مقاله علمی آموزشی گیره T شکل"
    },
    {
      "id": "article-item-6370",
      "section": "academy",
      "url": {
        "fa": "/articles/6370/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: زباله های بیمارستانی (/articles/6370/)\nخانه\n›\nمقالات\n› زباله های بیمارستانی\nزباله های بیمارستانی\nمقاله\n۲۵ بهمن ۱۴۰۰\nزمان مطالعه: ۵ دقیقه\nزباله های بیمارستانی\nزباله های بیمارستانی یا پزشکی که حاصل از فعالیت بیمارستان ها ، مراکز درمانی ، آزمایشگاه ها و درمانگاه ها هستند، تهدیدی بسیار جدی برای انسان و محیط زیست می باشند و می توانند سلامت انسان را به خطر بیاندازند.\nطبق آمار سازمان جهانی بهداشت\nWHO\nبیش از ۴۰ درصد پسماند های بیمارستانی عفونی هستند و سالانه ۶ میلیون نفر در جهان به علت عدم مدیریت صحیح زائدات بیمارستانی، جان خود را از دست می دهند.\nدر این مقاله قصد داریم انواع زباله ‌های بیمارستانی و روش های دفع آن‌ها را به اختصار توضیح دهیم ، تا بتوانیم اقداماتی برای مدیریت ایمن و مناسب پسماند های بیمارستانی انجام دهیم و از اثرات مخرب این زائدات جلوگیری کنیم .\nدر بیمارستان ها حجم انبوهی از زباله تولید می شود ، از مجموع زباله های تولید شده حدود ۸۵ درصد آن ها زائدات غیر خطرناک نظیر زباله های خانگی و اداری هستند که از نظر حمل و نقل مشکلی ایجاد نمی کنند ؛ و ۱۵ درصد باقی مانده مواد زائدی هستند که ممکن است سمی ، عفونی و رادیواکتیو باشند.\nتقسیم بندی زباله های بیمارستانی\nمواد زائد معمولی\nزباله هایی که خطر بیولوژیکی ، شیمیایی ، رادیواکتیو ندارند و از نظر حمل و نقل خطرناک نیستند.\nمواد زائد پاتوبیولوژیک\nاین زائدات عامل بیماری زا هستند و شامل بافت ها و اندام های بدن انسان و حتی لاشه حیوانات نیز می شوند.\nمواد زائد رادیواکتیو\nشامل زباله های جامد ومایع آلوده به رادیونوکلئید ها مثل مواد رادیو اکتیو و مواد پرتو درمانی می باشند.\nمواد زائد شیمیایی\nزباله هایی که حاصل ازفعالیت های ضد عفونی و همچنین فلزات موجود در دستگاه های پزشکی مانند جیوه هستند.\nمواد زائد عفونی\nاین زائدات شامل زباله های آلوده به خون، مایعات ساکشن شده از بدن و مواد زائد آزمایشگاهی مانند محیط کشت و همچنین زباله های بیماران مبتلا به عفونت می باشد که از مجموع زباله ها حداقل ۳ درصد و حداکثر ۹۰ درصد زباله های بیمارستانی عفونی هستند.\nزباله های تیز و برنده\nمانند سرنگ ، سوزن ، "
      },
      "keywords": "مقاله علمی آموزشی زباله های بیمارستانی"
    },
    {
      "id": "article-item-709",
      "section": "academy",
      "url": {
        "fa": "/articles/709/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: استفاده از تجهیزات و محصولات بیمارستانی با کیفیت (/articles/709/)\nخانه\n›\nمقالات\n› استفاده از تجهیزات و محصولات بیمارستانی با کیفیت\nاستفاده از تجهیزات و محصولات بیمارستانی با کیفیت\nمقاله\n۷ بهمن ۱۳۹۷\nزمان مطالعه: ۲ دقیقه\nصرف نظر از اینکه یک بیمارستان به صورت دولتی اداره شود یا خصوصی، کیفیت تجهیزات و محصولات بیمارستانی به کار برده شده در آن می‌تواند امری کاملا تعیین کننده باشد. البته که وجود یک کادر خبره، کاربلد و دلسوز عاملی بسیار مهم در خوبی یا بدی یک بیمارستان به شمار می‌رود.\nاما به همان اندازه امکانات بیمارستان و همچنین با کیفیت بودن آن امکانات می‌تواند مسئله ای سرنوشت ساز به شمار رود.\nدر صورتی که تجهیزات و محصولات یک بیمارستان از کیفیت مناسبی برخوردار نباشند و با استاندارد‌های تعیین‌شده از سوی سازمان‌های مربوطه سازگاری نداشته باشند، ممکن است در روند بهبود و مدت زمان ترخیص بیماران از بیمارستان اختلال ایجاد شود. بدین ترتیب پایین بودن کیفیت تجهیزات، علاوه بر این که بر سلامت بیماران تاثیر منفی می‌گذارد، در بلند مدت موجب تحمیل هزینه‌های گزاف به مدیران بیمارستان خواهد شد. تصور کنید که صرفا به خاطر بی‌کیفیت بودن تجهیزات، بیمار مجبور به مراجعه مجدد به بیمارستان شود یا مدت زمان بستری وی در بیمارستان طولانی شود. از سویی دیگر استفاده از محصولات بیمارستانی با کیفیت، رضایت بیمار و کادر پزشکی از روند درمان را به همراه خواهد داشت.\nهمانطور که برای طراحی بخش‌های مختلف ساختمان یک بیمارستان استاندارد‌هایی وجود دارد، برای تجهیزات و امکانات داخلی بیمارستان نیز استاندارد‌های به خصوصی در نظر گرفته شده است. یک محصول با کیفیت به محصولی اطلاق می‌شود که از تمامی جوانب با این استاندارد‌ها همخوانی داشته باشد. سازگاری با این استاندارد‌ها علاوه بر اینکه طول عمر تجهیزات را بالا می برد، کاربری آن‌ها را آسان‌تر می‌نماید و باعث می‌شود که کادر پزشکی و پرستاری در به کاربردن آن‌ها سرعت عمل بیشتری داشته باشند. لازم به ذکر است که این استاندارد‌ها جهانی بوده و برای برقراری آن‌ها زمان مدیدی صرف گردیده است. بنابراین عمل کردن به این استاندارد‌ها به طور قطع موجب تولید و عرضه م"
      },
      "keywords": "مقاله علمی آموزشی استفاده از تجهیزات و محصولات بیمارستانی با کیفیت"
    },
    {
      "id": "article-item-713",
      "section": "academy",
      "url": {
        "fa": "/articles/713/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: انواع عفونت‌های بیمارستانی (/articles/713/)\nخانه\n›\nمقالات\n› انواع عفونت‌های بیمارستانی\nانواع عفونت‌های بیمارستانی\nمقاله\n۹ بهمن ۱۳۹۷\nزمان مطالعه: ۱۰ دقیقه\nعفونت‌های بیمارستانی انواع متفاوتی دارند که از مهم ترین آنها می توان به موارد زیر اشاره نمود:\nعفونت‌ زخم عمل‌ جراحی‌\nعفونت خون یا سپسیس\nعفونت های ادراری\nعفونت زخم جراحی\nبه عنوان یکی از عفونت های بیمارستانی، ناشی از عفونت باکتری می باشد. این آلودگی عموما در حین جراحی و یا پس از آن ایجاد مشکل می کند. این مشکلات شامل، آسیب در عضو، عفونت در خون، نقص در فرایند محل جراحی و حتی مرگ فرد، می شود.\nبه طور معمول عوارض شایع در این عفونت ۵ تا ۱۰ روز پس از جراحی بروز می کند، ولی در برخی از موارد این علائم می تواند بعد از چند هفته نیز بروز کند. از مهم ترین این علائم می توان به چرک و تجمع‌ سایر مایعات‌ در اطراف‌ بخیه‌ها، درد و قرمزی‌ اطراف زخم‌ جراحی‌ و در برخی از موارد\nتب نیز، اشاره نمود. بروز این علائم دلایلی دارد. این دلایل عمدتا ناشی از برخی از باکتری ها شامل استرپتوکوک‌ها، استافیلوکوک‌ها یا سایر میکروب‌ها می شود.\nبروز و خطر این میکروب ها بسیار زیاد است؛ به طوری که علی‌رغم‌ انجام روش‌های‌ ضدعفونی‌کننده‌ جدید قبل‌ از عمل‌ جراحی‌ و مراقبت‌های‌ سطح بالای‌ پس‌ از عمل‌، این عفونت ها همچنان فرصت بروز را پیدا می کنند.\nبرخی از موارد زمینه ای در بدن و ویژگی بیماران، می تواند افراد را در معرض بیشتر این عفونت قرار دهد. برای مثال افراد مسن بیشتر از جوانان دچار این نوع عفونت می شوند. تغذیه ناکافی و ناصحیح، هر گونه بیماری‌ مزمن‌ به‌ ویژه‌\nدیابت\n، استفاده‌ از داروهای‌ سرکوبگر دستگاه ایمنی‌، جراحی‌\nدستگاه‌ گوارش‌، چاقی بیش از حد افراد و ابتلا به بیماری صرع، می تواند احتمال ابتلا به عفونت های این چنینی در بیمارستان را افزایش دهد.\nبرای پیشگری از ابتلا به این عفونت، راه های زیر در نظر گرفته می شود:\nتجویز آنتی‌بیوتیک قبل از عمل جراحی در زمان مناسب\n• اطمینان از انتخاب بهترین وضعیت ممکن قبل از جراحی، برای بیمار\n• استفاده از محلول‌های ضدمیکروبی در اطراف برش جراحی\n• استفاده‌ از آنتی‌بیوتیک‌های‌ خاص"
      },
      "keywords": "مقاله علمی آموزشی انواع عفونت‌های بیمارستانی"
    },
    {
      "id": "article-item-716",
      "section": "academy",
      "url": {
        "fa": "/articles/716/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: معرفی متداول ترین پاتوژن ها | تعریف پاتوژن (/articles/716/)\nخانه\n›\nمقالات\n› معرفی متداول ترین پاتوژن ها | تعریف پاتوژن\nمعرفی متداول ترین پاتوژن ها | تعریف پاتوژن\nمقاله\n۱۱ بهمن ۱۳۹۷\nزمان مطالعه: ۴ دقیقه\nپاتوژن یک کلمه ریشه فرانسوی است که در فرهنگ معین به‌معنی هر عاملی که سبب ایجاد بیماری شود را پاتوژن می‌گویند.\nدر این مقاله قصد داریم شما را با متداول‌ترین از انواع پاتوژن‌های موجود آشنا کنیم.\nمتداول‌ترین پاتوژن‌ها\nاشرشیاکولی، انتروکوکسی ها و باسیل‌های گرم منفی(پسودومونا،پروتئوس) پاتوژن‌های متداول هستند. تکرار کشت ادرار در ارزیابی درمان صحیح، ضروری می‌باشد؛ چرا که استفاده یک قطعه از کاتتر برای کشت میکروب‌های بیوفیلم و کروت می‌باشد و ممکن است با کشت پاتو‍ژن واقعی متفاوت نشان داده شود.\n• علائم در ادرار بیماران دیابتی و بیماران کاتتر و همچنین بیماراتی که آنتی‌بیوتیک استفاده کرده‌اند، شایع‌تر است. این موضوع مربوط به کولینیزاسیون قارچ تلقی می شود. باید در نظر داشت امکان کاندیمی در حدود ۱۰٪ موارد بیماران نقص ایمنی و تونرو پنی و بیماران ICU همواره گزارش می‌شود. در مورد درمان کاندیدوری بحث و اختلاف نظر وجود دارد. بعضی از افراد، شستشو مثانه با امفوتریسین B یا فلوکونازول خوراکی به مدت ۳ تا ۵ روز توصیه می‌کنند.\n• پنومونی ( عفونت تنفسی)\n• پنومونی بیمارستانی دومین عفونت بیمارستانی شایع بعد از عفونت ادراری در ایالات متحده آمریکا به شمار می‌آید. این نکته قابل توجه می‌باشد که ۸۶٪ این پنومونی ها ناشی از ونتیلاتور می‌باشند . همچنین خطر پنومونی در افرادی که در بخش‌های ویژه نیاز به ونتیلاتور و متعاقب آن اینتوبه می‌شوند بسیار بالا می‌رود.\n• پنومونی ناشی از\nونتیلاتور (VAP)\nنیاز به اقامت در ICU را افزایش می‌دهد و هزینه‌های درمانی را نیز بسیار بالا می‌برد در نتیجه پیشگیری آن بیشتر اهمیت پیدا می‌کند. دو عامل اصلی که در ایجاد VAP نقش دارند. این دو عامل عبارتند از آسپیراسیون باکتری‌های گرم منفی، انتقال آن‌ها به قسمت‌های تحتانی راه هوایی و همچنین تجمع آنها در راه‌های هوایی فوقانی.\n• باید در نظر داشت که راه‌های دیگری نیز برای این انتقال وجود دارد. برای مثال اس"
      },
      "keywords": "مقاله علمی آموزشی معرفی متداول ترین پاتوژن ها | تعریف پاتوژن"
    },
    {
      "id": "article-item-719",
      "section": "academy",
      "url": {
        "fa": "/articles/719/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: تعریف عفونت های بیمارستانی و انواع آن (/articles/719/)\nخانه\n›\nمقالات\n› تعریف عفونت های بیمارستانی و انواع آن\nتعریف عفونت های بیمارستانی و انواع آن\nمقاله\n۱۳ بهمن ۱۳۹۷\nزمان مطالعه: ۶ دقیقه\nعفونت\nعفونت چیست؟ بشر از ابتدای آفرینش همواره در حال پیدا کردن راه هایی جهت محافظت خود در مقابل عوامل طبیعی مثل سرما، گرما و بسیاری از عوامل بیماری زا و عفونت زا بوده و هدف وی بقای نسل خویش بوده است.\nدر تعریف لغوی عفونت، فاسد شدن یا برگشتن طعم چیزی بیان می شود؛ اما به خاطر وجود ابعاد گسترده آن به ذکر برخی تعاریف تخصصی می پردازیم.\n۱‍- اختلال در علائم حیاتی اعم از درجه حرارت و تغییر تعداد گلبول های خون و بر هم زدن تعادل طبیعی بدن، توسط ارگانیزم های بیماری زا\n۲- استقرار عوامل متنوع بیماری زا شامل انواع باکتری، ویروس، قارچ و انگل ها در بخش های مختلف بدن میزبان\nدر نتیجه عفونت زمانی بروز می کند که عامل بیماری زا وارد بدن میزبان شده و با تحریک سیستم ایمنی باعث اختلال در عملکرد طبیعی بدن می شود.\nلازم به ذکر است، حالت حاد بیماری زمانی اتفاق می افتد که عامل مهاجم بتواند به طور فعال و زنده در خارج از سیستم ایمنی بدن فرد باقی بماند. اما در صورتی که وارد سیستم ایمنی بدن شده و به جهت مقاومت در برابر انهدام خود، نقطه ای از بدن میزبان را برای تجمع انتخاب کند، شاهد حالت مزمن بیماری خواهیم بود.\nپس در ابتلا به یک عفونت، نه تنها وجود قابلیت پذیرش بیماری در انسان و کاهش مقاومت عمومی بدن او لازم است، بلکه میکروب مهاجم نیز باید از قدرت بیماری زایی کافی برخوردار باشد. تا بتواند شرایط مناسب و مساعدی برای ابتلاء به بیماری ها را فراهم نماید.\nبدن ما برای دفاع در برابر عوامل ایجاد کننده عفونت یا همان میکروارگانیسم ها (که مهمترین آنها عبارت اند از: ویروس ها، باکتری ها، ریکتزیا ها، قارچ ها و انگل ها) مجهز به موانع بازدارنده و سیستم های دفاعی قوی به شرح زیر می باشد.\n۱- پوست: به دلیل دارا بودن\nPH\nویژه، اسید های چرب و لیزوریم ها اولین و قوی ترین سد دفاعی بدن است.\n۲- سطوح مخاطی: معده با تغییرات PH و دستگاه فوقانی تنفس با حرکات مداوم مژک ها و ترکیب ویژه ترشحات بزاق و مجاری مخ"
      },
      "keywords": "مقاله علمی آموزشی تعریف عفونت های بیمارستانی و انواع آن"
    },
    {
      "id": "article-item-738",
      "section": "academy",
      "url": {
        "fa": "/articles/738/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: معرفی کیسه ساکشن یکبارمصرف (/articles/738/)\nخانه\n›\nمقالات\n› معرفی کیسه ساکشن یکبارمصرف\nمعرفی کیسه ساکشن یکبارمصرف\nمقاله\n۲۲ بهمن ۱۳۹۷\nزمان مطالعه: ۱۰ دقیقه\nابتدا به شرح مساله کنترل عفونت های بیمارستانی پرداخته و سپس\nکیسه ساکشن های یکبار مصرف\nدفع بهداشتی ساکشن را که در این مقوله بسیار موثرند معرفی و ویژگی های مختلف آن ها را بیان می کنیم.\nریسک ابتلای بیمارانی که در بخش های مراقبت ویژه بستری هستند و یا مورد جراحی قرار می گیرند، به عفونت بیمارستانی بسیار بالاست.\nبرای نمونه، اندکی قبل بیمارانی که در بخش مراقبت های ویژه یکی از بیمارستان های تهران بستری بودند، به دلیل ابتلا به عفونت بیمارستانی دار فانی را وداع گفتند و عده ای دیگر با افزایش چشمگیر طول مدت درمان مواجه گشتند.\nدر بیشتر موارد این دست از بیماران به درمان با آنتیبیوتیک مقاوم می شوند. در تعریف عفونت های بیمارستانی باید گفت آن دسته از عفونت هایی هستند که در زمان پذیرش شدن بیمار در وی وجود نداشته و در حین مدت بستری شدن در بیمارستان ایجاد می شوند.\nآمارها نشان می دهند در کشورهای توسعه یافته صنعتی بین ۵ تا ۱۰ درصد بیماران بستری شده در بیمارستان مبتلا به عفونت های بیمارستانی می شوند و این رقم در کشورهای در حال توسعه تا حدود ۲۵ درصد افزایش پیدا می کند.\nالبته با اجرای صحیح برنامه های کنترل عفونت و استفاده از ابزار مناسب، می توان از نیمی از این تعداد کاست. امروزه با سرمایه گذاری وسیعی که در زمینه کنترل عفونت انجام می شود و با توجه به استفاده از تجهیزات و امکاناتی نظیر ظروف یک بار مصرف مخصوص عفونت های بیمارستانی به شکل قابل توجهی کاهش یافته اند.\nبرای درک اهمیت سرمایه گذاری در زمینه کنترل عفونت و به کارگیری تجهیزات مناسب، در اینجا به حقایقی در زمینه عفونت های بیمارستانی که توسط سازمان جهانی بهداشت منتشر شده است اشاره می‌کنیم.\n* روزانه ۴۰۰۰ کودک در کشورهای در حال توسعه در اثر عفونت های بیمارستانی دچار مرگ و میر می شوند.\n* یکی از عواقب عفونت های بیمارستانی طولانی شدن مدت زمان بستری بیماران در بیمارستان است. به طوری که عفونت های بیمارستانی مجاری ادراری تقریبا ۳ روز، عفونت های"
      },
      "keywords": "مقاله علمی آموزشی معرفی کیسه ساکشن یکبارمصرف"
    },
    {
      "id": "article-item-7439",
      "section": "academy",
      "url": {
        "fa": "/articles/7439/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: مبارزه با خطرات ناشی از عفونت (کنترل عفونت) با مدیریت هوشمند پسماند مایعات (/articles/7439/)\nخانه\n›\nمقالات\n› مبارزه با خطرات ناشی از عفونت (کنترل عفونت) با مدیریت هوشمند…\nمبارزه با خطرات ناشی از عفونت (کنترل عفونت) با مدیریت هوشمند پسماند مایعات\nمقاله\n۲۱ فروردین ۱۴۰۱\nزمان مطالعه: ۳ دقیقه\nمبارزه با خطرات ناشی از عفونت (کنترل عفونت) با مدیریت هوشمند پسماند مایعات\nپیشرفت در علم و مراقبت های بهداشتی منجر به بهبود کنترل عفونت برای ایمنی بیماران و متخصصان می شود تا سال های گذشته کنترل عفونت در مراکز درمانی به این گستردگی وجود نداشت ،\nآبادیس\nبا استفاده از راهکار هایی که برای مدیریت پسماند مایعات ارائه می دهد خطرات ناشی از عفونت بیمارستانی را کاهش می دهد.\nبرای تمامی مراکز بهداشتی کنترل عفونت امری ضروری است طبق گزارش سازمان بهداشت جهانی ۳۲ درصد از بیمارانی که جراحی می شوند به\nعفونت بیمارستانی\nدچار می شوند ؛ عفونت های بیمارستانی دومین نوع شایع عفونت مرتبط با مراقبت های بهداشتی در اروپا و ایالات متحده است .\nامروزه روش ها و فناوری های بسیاری برای اطمینان از ایمنی بیماران و متخصصان مراقبت های بهداشتی مشخص شده است ، دنبال کردن دستورالعمل های دقیق و مطالعه در این باره تاثیر بسزایی در کنترل عفونت بیمارستانی دارد از جمله روش های ساده برای از بین بردن این نوع عفونت شامل بهداشت دست، تجهیزات محافظتی شخصی ، تمیز کردن و ضدعفونی تا پایان دفع مواد زائد است. با این حال هنوز فضای زیادی برای پیشرفت وجود دارد.\nمدیریت مایعات از نکات مهم برای افزایش کنترل عفونت است ما در آبادیس کیسه ساکشن یکبار مصرف را تولید کرده ایم و سعی در به حداقل رساندن خطر ناشی از عفونت بیمارستانی داریم و تمام هدف خود را در این راستا قرار داده ایم . ما با طراحی محصولات خود به ایجاد امنیت در محل کار متخصصان مراقبت های بهداشتی کمک می کنیم\nکیفیت کلید کنترل عفونت است\nآیا شرایطی را تجربه کرده اید که استفاده از کیسه ساکشن نادرست باعث ایجاد خطر آلودگی شده باشد؟ این می تواند دلایل مختلفی داشته باشد : در طول یک عمل ممکن است کیسه های ساکشن خراب شوند و یا پس از اتمام مراحل ممکن است هنگام خالی شدن کیسه ساکشن مایع به بیرون پاشیده "
      },
      "keywords": "مقاله علمی آموزشی مبارزه با خطرات ناشی از عفونت (کنترل عفونت) با مدیریت هوشمند پسماند مایعات"
    },
    {
      "id": "article-item-7451",
      "section": "academy",
      "url": {
        "fa": "/articles/7451/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: زباله های پلاستیکی معضل قدیمی و افزایشی بهداشت جهانی (/articles/7451/)\nخانه\n›\nمقالات\n› زباله های پلاستیکی معضل قدیمی و افزایشی بهداشت جهانی\nزباله های پلاستیکی معضل قدیمی و افزایشی بهداشت جهانی\nمقاله\n۲۱ فروردین ۱۴۰۱\nزمان مطالعه: ۱ دقیقه\nاستفاده از پلاستیک در جهان در حال رشد است. طبق گفته\nZero Waste France\n، مصرف جهانی پلاستیک از سال ۲۰۰۰ تاکنون دو برابر شده است و می تواند تا سال ۲۰۵۰ چهار برابر شود. زباله های بیمارستانی ممکن است اولین انجمن در مورد زباله های پلاستیکی نباشند‌، با این وجود حجم قابل توجهی را تشکیل می‌دهند. کبک به تنهایی سالانه ۵۰۰۰ تن زباله پلاستیکی تولید می کند و ۸۵٪ آن بازیافت نمی شود.\nبیمارستان های سراسر جهان در حال بررسی استفاده هوشمندانه از پلاستیک و جلوگیری از افزایش زباله‌های پلاستیکی هستند.\nما در آبادیس بر ساخت محصولات پلاستیکی تسلط داریم. تخصص ما بر اساس یک فرایند یکپارچه است که از تحقیق و توسعه تا تولید محصول در شهرک صنعتی شمس آباد انجام می‌شود‌، و همین دانش فنی نادر است که به آبادیس کمک کرده است تا به یک بازیگر اصلی در بازار کیسه های ساکشن یکبار مصرف تبدیل شود. ما راه حل های با کیفیت و ایمن را در اختیار کادر درمان قرار داده ایم و از کمترین میزان خرابی محصول لذت می بریم.\nمحصول پلاستیکی کمتر\nداشتن تولید در دستان خود و درک روند کار در بیمارستان‌ها بدان معنی است که ما مستقیماً توانسته‌ایم تأثیر مثبت بر زباله‌های پلاستیکی ایجاد کنیم. ما همواره از پلاستیک هوشمندانه استفاده کرده‌ایم و کیسه‌های ساکشن یکبار مصرف تولید کردیم که با پلاستیک قابل توجهی کمتر از محصولات قابل مقایسه در این رده ساخته شده اند. این نمونه‌ای از شروع اثر گذاری بر طبیعت با طراحی یک محصول و کیفیت بالای آن است. کیسه‌های ساکشن یکبار مصرف آبادیس نه تنها با پلاستیک کمتری ساخته می شوند بلکه از دوام و اطمینان بالایی نیز برخوردار هستند.\nتاریخ انتشار: ۲۱ فروردین ۱۴۰۱\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به مقالات ←\nمطالب مرتبط\n۵ اردیبهشت ۱۴۰۱\nکیسه ساکشن چیست؟ تمامی اطلاعات در رابطه با کیسه ساکشن\nآیا می‌دانید کیسه ساکشن چیست؟ برای پاسخ به این سوال"
      },
      "keywords": "مقاله علمی آموزشی زباله های پلاستیکی معضل قدیمی و افزایشی بهداشت جهانی"
    },
    {
      "id": "article-item-7643",
      "section": "academy",
      "url": {
        "fa": "/articles/7643/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کیسه ساکشن چیست؟ تمامی اطلاعات در رابطه با کیسه ساکشن (/articles/7643/)\nخانه\n›\nمقالات\n› کیسه ساکشن چیست؟ تمامی اطلاعات در رابطه با کیسه ساکشن\nکیسه ساکشن چیست؟ تمامی اطلاعات در رابطه با کیسه ساکشن\nمقاله\n۵ اردیبهشت ۱۴۰۱\nزمان مطالعه: ۱۸ دقیقه\nکیسه ساکشن\nچیست؟ آیا تا به حال فردی از\nSuction Bag\nبرای شما توضیحی ارائه داده است؟ سعی کردیم در این مقاله کیسه ساکشن، تاریخچه، کاربردها و ویژگی‌های آن را برای شما توضیح دهیم که درک بهتری نسبت به آن به دست آورید. پس تا انتهای این مقاله با ما همراه باشید.\nآشنایی اولیه با دستگاه ساکشن\nبرای اینکه مبحث “\nکیسه ساکشن\nچیست؟” را شروع کنیم، بهتر است که نگاهی کلی به\nدستگاه ساکشن\nبیندازیم و همچنین با کارایی آن آشنا شویم.\nواژه انگلیسی Suction در زبان پارسی به معنی مکش است. این دستگاه توسط پمپی عمل مکش را شروع می‌کند و با استفاده از خلأ باعث ایجاد فشار منفی می‌شود که هوا یا مایعات را به درون مخزن تعبیه شده وارد کند. بیشترین مورد استفاده از این دستگاه مربوط به صنعت پزشکی است که بصورت اختصار می توان به تخلیه خون، کمک به پیدا کردن محل خونریزی، برداشتن یا گرفتن تومور، نخلیه یا پاک کردن مجاری تنفسی بیماران، فعال کردن اندام های جنسی مردان و بانوان اشاره کرد.مبحث “\nکیسه ساکشن\nچیست؟” را شروع کنیم، بهتر است که نگاهی کلی به\nدستگاه ساکشن\nبیندازیم و همچنین با کارایی آن آشنا شویم.\nآشنایی بیشتر با کیسه ساکشن\nدر ادامه پاسخ به سوال\nکیسه ساکشن\nچیست؟ باید توضیح دهیم که\nکیسه ساکشن یکبار مصرف\nجزئی از مجموعه دستگاه ساکشن است که مایعات یا هوای مکیده شده وارد آن می‌شود. این کیسه انواع مختلفی دارد. اغلب از این کیسه‌ها برای موارد پزشکی در اتاق عمل یا کاربردهای پزشکی دیگر استفاده می‌شود.\nاما کار برد آن صرفا به عمل جراحی ختم نمی‌شود، از دستگاه ساکشن برای بیماران تنفسی که به دلیل وجود ترشحات در ریه، قادر به تنفس نیستند هم کاربرد دارد.\nبرای اینکه میزان عفونت و انتقال بیماری‌ها به صفر سوق پیدا کند، از کیسه‌های ساکشن یکبار مصرف استفاده می‌شود. همچنین استفاده و مصرف این کیسه‌ها بسیار آسان و راحت است و همین دلیل باعث شده طرفداران بسیاری پیدا کند.\nکارب"
      },
      "keywords": "مقاله علمی آموزشی کیسه ساکشن چیست؟ تمامی اطلاعات در رابطه با کیسه ساکشن"
    },
    {
      "id": "article-item-773",
      "section": "academy",
      "url": {
        "fa": "/articles/773/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: معرفی سایت‌های معتبر مهندسی پزشکی (/articles/773/)\nخانه\n›\nمقالات\n› معرفی سایت‌های معتبر مهندسی پزشکی\nمعرفی سایت‌های معتبر مهندسی پزشکی\nمقاله\n۲۷ بهمن ۱۳۹۷\nزمان مطالعه: ۷ دقیقه\nدر این بخش از سایت می خواهیم شما را با چند وب سایت در زمینه مهندسی پزشکی آشنا کنیم.\nهر یک از این وب سایت ها، بخشی از رشته مهندسی پزشکی شامل: منابع اطلاعاتی و آموزشی، جوامع فعال در زمینه مهندسی پزشکی، تاریخچه علم پزشکی و توسعه سلامتی، مقالات علمی و … است.\nتمامی سایت های جمع آوری شده توسط آبادیس، دارای منابع علمی و از لحاظ ارزشی، دارای اعتبار زیادی می باشند.\nبا ما همراه باشید.\nاین سایت\nبه معرفی رشته مهندسی پزشکی می پردازد. در سایت می توان به مواردی مثل: ژورنال های مهندسی پزشکی ، بولتن منتشر شده موسسه BMES ، موسسات بین المللی مهندسی پزشکی و اخبار و رویدادهای مهندسی پزشکی دست پیدا کرد. همچنین اطلاعاتی درباره کاربرد الکترونیک در مهندسی پزشکی را می توان در سایت مشاهده کرد.\nاین سایت\nبه ارائه مطالبی درباره مهندسی پزشکی می پرازد. شامل منابع اطلاعاتی و آموزشی ، جوامع فعال در زمینه مهندسی پزشکی ، کنفرانس های برگزار شده ، اطلاعات دانشگاهی و علمی و اخبار و رویدادهای مهندسی پزشکی می باشد.\nاین سایت\nبه تاریخچه علم پزشکی و توسعه سلامتی می پردازد . در این سایت مطالبی را در رابطه با حیوانات ، منابع ژورنالی و منابع علمی مختلف ، اخبار و یافته های جدید پزشکی و مهندسی پزشکی را نیز می توان یافت.\nدر\nاین سایت\nمی توان مطالبی در زمینه تحقیقات بیو مدیکالی را یافت\nاین سایت\nارائه کننده اخبار تحقیقات انجام شده، مقالات علمی، برنامه های عمومی، مطالب فیزیولوژیکی و بیوشیمیایی می باشد.\nاین سایت\nاخبار مفیدی را در رابطه با علوم مختلف مربوط به مهندسی پزشکی نظیر علوم آزمایشگاهی ، علوم بیومدیکال ، سلولی ، هماتولوژی و تصاویر مختلف را در اختیار قرار می دهد. و همچنین به معرفی ژورنالها و مجلات نظیر BIOMEDICAL SCIENTIDT هم می پردازد.\nاین سایت\nدارای ARCHIVE جدید ترین کتابها و مجلات می باشد.\nاین سایت\nبه معرفی برخی شرکت ها و تولیدات می پردازد.\nاین سایت\nمحصولات خود را در زمینه ایمپلنت های دندانپزشک"
      },
      "keywords": "مقاله علمی آموزشی معرفی سایت‌های معتبر مهندسی پزشکی"
    },
    {
      "id": "article-item-7890",
      "section": "academy",
      "url": {
        "fa": "/articles/7890/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: رگولاتور ساکشن چیست؟ نحوه کارکرد و ویژگی‌های آن (/articles/7890/)\nخانه\n›\nمقالات\n› رگولاتور ساکشن چیست؟ نحوه کارکرد و ویژگی‌های آن\nرگولاتور ساکشن چیست؟ نحوه کارکرد و ویژگی‌های آن\nمقاله\n۲۰ اردیبهشت ۱۴۰۱\nزمان مطالعه: ۶ دقیقه\nرگولاتور ساکشن چیست؟ آیا تا به حال چنین سؤالی به ذهنتان رسیده است؟ در این مقاله سعی داریم که شما را با این دستگاه به طور کامل آشنا کنیم. در رابطه با ویژگی‌های این دستگاه و همچنین نحوه کارکرد آن مطالبی جمع‌آوری کرده‌ایم که قطعاً برای شما مفید خواهند بود. بنابراین جهت کسب اطلاعات مربوط به رگولاتور ساکشن در این مقاله با ما همراه باشید.\nرگولاتور ساکشن (Medical Vacuum System) چه نوع دستگاهی است؟\nرگولاتور ساکشن یا تنظیم‌کننده ساکشن یک دستگاه پزشکی است که به همراه دستگاه‌های ساکشن سانترال فشار خلأ را تنظیم می‌کند. این دستگاه خلأ فشار بالا ارائه شده توسط سیستم خلأ مرکزی بیمارستان‌ها را به سطح ایمنی مطلوبی می‌رساند که برای بیماران قابل استفاده شود.\nوکیوم بیمارستانی قدرت بسیار بالایی دارد که ممکن است در بیشتر مواردی که تماس مستقیم دستگاه با بافت انسانی وجود دارد، استفاده نشود. یک دستگاه تنظیم‌کننده ساکشن یا خلأ، فشار خلأ بالا را از طریق مکانیسم محدودکننده فشار به فشاری مناسب و ایمن کاهش می‌دهد.\nمکانیسم محدودکننده فشار، معمولاً از طریق یک قطعه فنر و جو، برای محدود کردن فشار ساکشن استفاده می‌کند. اما نکته قابل توجه اینجا است که کادر بیمارستان نباید آن را با یک شیر ساده مانند شیر آب سینک اشتباه بگیرند! مکانیسم محدودکننده فشار را تنظیم کنید که سطح مورد نظر فشار برای شما فراهم شود.\nاین مکانیسم‌ها با تغییر کشش در فنر و استفاده از اتمسفر برای محدود کردن\nدستگاه ساکشن\nبه سطح مورد نظر قابل تنظیم می‌رسند.\nتنظیم‌کننده‌های ساکشن (مکش) همچنین مکانیسم‌های ایمنی بالینی را به کار می‌گیرند که منحصر به کاربرد بالینی هستند. علاوه بر مکانیسم محدودکننده فشار، تنظیم‌کننده‌های ساکشن از یک گیج نشان‌دهنده استفاده می‌کنند و همچنین به کادر پزشکی اجازه می‌دهند که فشار مکش اعمال شده به بیمار را تنظیم کنند.\nدر ادامه پاسخ دادن به سوال “رگولاتور ساکشن چیست؟” "
      },
      "keywords": "مقاله علمی آموزشی رگولاتور ساکشن چیست؟ نحوه کارکرد و ویژگی‌های آن"
    },
    {
      "id": "article-item-7930",
      "section": "academy",
      "url": {
        "fa": "/articles/7930/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: انواع فیلترهای کیسه ساکشن به همراه توضیحات و کاربردهای آن‌ها (/articles/7930/)\nخانه\n›\nمقالات\n› انواع فیلترهای کیسه ساکشن به همراه توضیحات و کاربردهای آن‌ها\nانواع فیلترهای کیسه ساکشن به همراه توضیحات و کاربردهای آن‌ها\nمقاله\n۲۵ اردیبهشت ۱۴۰۱\nزمان مطالعه: ۷ دقیقه\nدر این مقاله قصد داریم شما را با\nانواع فیلترهای کیسه ساکشن\nآشنا کنیم. همچنین در کنار این اطلاعات ارزشمند، درباره تاریخچه این نوع تجهیزات پزشکی و ویژگی‌های آنها هم مطالبی جمع‌آوری کردیم. سعی بر آن است که سطح اطلاعات شما را افزایش دهیم که هنگام خرید، قدرت تشخیص بهتر و بیشتری داشته باشید. پس تا انتهای مقاله ما را همراهی کنید.\nفیلتر HME دستگاه ساکشن شرکت مخازن طبی آبادیس\nسفری در تاریخ دستگاه‌های ساکشن\nاولین بار\nدستگاه ساکشن\nتوسط فردی به اسم یانکاور اختراع شد. ابتدا این دستگاه برای بیماران سرپایی توسط بیمارستانی در شهر نیویورک ایالات متحده آمریکا مورد استفاده قرار گرفته بود. این دستگاه با کمک فشار منفی و خلا باعث می‌شود که مایعات، ضایعات و هوا به صورت مکش وارد دستگاه شوند.\nاین مایعات یا ضایعات مورد نظر توسط کاتتر از ناحیه مد نظر مکیده و جمع آوری می‌شوند. کاتتر لوله‌ای است تقریبا منحنی شکل بوده و سر نازل آن دارای حفره‌هایی برای مکیدن مایعات است. انحنای کاتتر برای قدرت مانور بهتر در عمل‌های جراحی به این صورت طراحی شده است.\nدر کنار این موارد می‌دانیم که هر دستگاهی دارای قطعات جانبی دیگری هم است! برای مثال لوله‌های رابط، چرخ نقاله، فیلتر، مخزن ساکشن و غیره. در این مقاله یعنی “\nانواع فیلترهای کیسه ساکشن\n” قصد داریم شما را بیشتر با این قطعه آشنا کنیم.\nنسخه اولیه این کاتترهای از جنس استیل و فولاد ضد زنگ ساخته می‌شد. آخرین بازمانده از قطعات اولین ساکشن که در سال‌های ۱۸۰۰ میلادی ساخته شده بود، در سال ۱۹۰۷ کشف شد. امروزه نسخه‌های مدرنیزه شده این کاتترها تولید می‌شوند که در بیمارستان‌ها یا کلینیک‌ها مورد استفاده قرار می‌گیرند.\nفیلترهای کیسه ساکشن در دستگاه ساکشن چه استفاده‌هایی می‌شود؟\nاز دستگاه ساکشن استفاده‌های بسیار زیادی در صنعت پزشکی می‌شود. برای مثال اغلب استفاده از این دستگاه برای تخلیه خون از ناحیه "
      },
      "keywords": "مقاله علمی آموزشی انواع فیلترهای کیسه ساکشن به همراه توضیحات و کاربردهای آن‌ها"
    },
    {
      "id": "article-item-910",
      "section": "academy",
      "url": {
        "fa": "/articles/910/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: فیکسر - نگهدارنده لوله تراشه (/articles/910/)\nخانه\n›\nمقالات\n› فیکسر - نگهدارنده لوله تراشه\nفیکسر - نگهدارنده لوله تراشه\nمقاله\n۲۹ اردیبهشت ۱۳۹۸\nزمان مطالعه: ۱ دقیقه\n[:fa]دستورات استفاده­ی فیكسر (نگهدارنده) لوله­ تراشه (غیر استریل)\nیك بار مصرف\nفیكسر (نگهدارنده لوله تراشه) آبادیس چیست؟\nبرای محكم كردن لوله تراشه در یك موقعیت مناسب در دهان بیمار از فیكسر (نگهدارنده لوله تراشه) استفاده می شود كه سبب بهبود آسایش بیمار می گردد.\nویژگی­ های محصول\n۱- عملكرد ایمن\n۲- استفاده آسان\n۳- دارای بند قابل تنظیم\n۴- ارتقای كنترل عفونت بیمارستانی\n۵- جلوگیری از زخم شدن لب و دهان بیمار\n۶- حذف هزینه های مربوط به گاز و مواد ضدعفونی كننده\n۷- آسایش بیماران را به همراه می آورد\nمشخصات محصول و لوله های تراشه ای كه می توان از آنها استفاده كرد.\nطراحی شده برای مطابقت با لوله­های تراشه، که قطر داخلی (I.D) آنها در محدوده­ی ۶/۰ تا ۹/۰ میلی متر و قطر خارجی (O.D) در محدوده­ی ۸/۷ میلی متر تا ۱۲/۷ میلی متر می­باشد. لطفا توجه نمایید که لوله­ های تراشه مطابق با محدوده­های فیكسر (نگهدارنده لوله تراشه) هستند.\n[:]\nتاریخ انتشار: ۲۹ اردیبهشت ۱۳۹۸\nاشتراک‌گذاری:\nتلگرام\nواتس‌اپ\nلینکدین\nکپی پیوند\nبازگشت به مقالات ←\nمطالب مرتبط\n۴ خرداد ۱۳۹۸\nکیسه‌ هاى یکبار مصرف ساکشن\nیسه‌هاى یکبار مصرف ساکشن بعد از شرح مساله کنترل عفونت‌هاى بیمارستانى، کیسه‌هاى یکبار مصرف دفع بهداشتى ساکشن را که در این مقوله بسیار موثرند معرفى و ...\nادامه مطلب ←\n۲۷ بهمن ۱۳۹۷\nمعرفی سایت‌های معتبر مهندسی پزشکی\nدر این بخش از سایت می خواهیم شما را با چند وب سایت در زمینه مهندسی پزشکی آشنا کنیم. هر یک از این وب سایت ها، بخشی از رشته مهندسی پزشکی شامل...\nادامه مطلب ←\n۲۲ بهمن ۱۳۹۷\nمعرفی کیسه ساکشن یکبارمصرف\nابتدا به شرح مساله کنترل عفونت های بیمارستانی پرداخته و سپس کیسه ساکشن های یکبار مصرف دفع بهداشتی ساکشن را که در این مقوله بسیار موثرند معرفی و ویژگی های مختلف آن ها را بیان می کنیم. ریسک اب…\nادامه مطلب ←"
      },
      "keywords": "مقاله علمی آموزشی فیکسر - نگهدارنده لوله تراشه"
    },
    {
      "id": "article-item-945",
      "section": "academy",
      "url": {
        "fa": "/articles/945/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کیسه‌ هاى یکبار مصرف ساکشن (/articles/945/)\nخانه\n›\nمقالات\n› کیسه‌ هاى یکبار مصرف ساکشن\nکیسه‌ هاى یکبار مصرف ساکشن\nمقاله\n۴ خرداد ۱۳۹۸\nزمان مطالعه: ۶ دقیقه\nمقدمه\nکنترل عفونت بیمارستانی\nمسئله بسیار مهمی است که همیشه مورد توجه افرادی که مسئولیت مراقبت از بیماران را بر عهده دارند بوده است؛این مشکل علاوه بر افزایش میزان مرگ و میر، منجر به افزایش هزینه های درمان نیز می گردد.\nبرآوردی از میزان هزینه ناشی از عفونت بیمارستانی در سال ۱۹۹۵ در آمریکا در حدود ۵.۴ میلیارد دلار بوده است.\nبا افزایش پیچیدگی مراقبت های پزشکی و افزایش تعداد بیماران حساسیت به عفونت‌ها نیز بیشتر شده و در نتیجه رعایت اصول خاص جهت کنترل عفونت ها و همچنین تحقیق و بررسی علل آن بیش از پیش احساس می گردد.\nتعریف عفونت بیمارستانی\nعفونت\nبیمارستانی به عفونتی گفته می‌شود که افراد بستری در مدت زمانی که در بیمارستان اقامت دارند به آن مبتلا می‌شوند.\nبه طور معمول، عفونت‌هایی که بعد از ۴۸ تا ۷۲ ساعت تظاهر می‌کنند، بعنوان عفونت‌های بیمارستانی قلمداد می‌شوند و اگر در مدت کمتر از ۴۸ ساعت بعد از بستری شدن بیمار عفونتی اتفاق بیفتد.\nاز سال ۱۹۸۴ بحث احتیاط استاندارد (Standard precautin) مطرح شد که به طور کلی همه‌ی مایعات و ترشحات بدن را اعم از اینکه حاوی خون باشند یا خیر عفونی تلقی می‌کند و احتیاط عمومی را در خصوص آنها به کار می‌برد.\nافراد مبتلا به عفونت بیمارستانی\nدر کل سه گروه از افراد در معرض خطر ابتلا به عفونت های بیمارستانی می‌باشند:\n– بیماران\n– پرسنل کادر درمانی\n– افرد جامعه\n– استاندارد های حفاظت از کارکنان بیمارستانی\nپیشگیری از عفونت‌های بیمارستانی با تشکیل کمیته کنترل عفونت\nسازمان بهداشت جهانی\n، مقرراتی را تحت عنوان Universal Precautins یا احتیاطات عمومی وضع کرد و اجرای آن را به تمام کارکنان مراکز پزشکی به طور اعم توصیه نموده است.\nاین اصول که برای اولین بار به وسیله مرکز کنترل بیماری‌ها در ایلات متحده (CDC) در سال ۱۹۸۷ میلادی تدوین گردید.\nخیلی زود جنبه جهانی به خود گرفت و سازمان بهداشت جهانی و بسیاری از سازمان‌های بهداشتی کشور‌های بزرگ بر آن صحه گذاشتند.\nبه طوری که ام"
      },
      "keywords": "مقاله علمی آموزشی کیسه‌ هاى یکبار مصرف ساکشن"
    },
    {
      "id": "article-item-9724",
      "section": "academy",
      "url": {
        "fa": "/articles/9724/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: کنترل عفونت در بیمارستان (/articles/9724/)\nخانه\n›\nمقالات\n› کنترل عفونت در بیمارستان\nکنترل عفونت در بیمارستان\nمقاله\n۲۹ خرداد ۱۴۰۱\nزمان مطالعه: ۵ دقیقه\nکنترل عفونت در بیمارستان\nشاید برای شما سؤال شده باشد که\nکنترل عفونت در بیمارستان\nچگونه صورت می‌گیرد؟ با ما همراه باشید که پاسخ سؤال خود را دریابید. همچنین در این مقاله سعی کردیم که درباره تاریخچه و ویژگی‌های چنین کاری برای شما مطالبی جمع‌آوری کنیم و بتوانید به اطلاعات خود بیفزایید.\nاستفاده از کیسه ساکشن از مؤثرترین راه‌ها برای کنترل عفونت در بیمارستان‌ها است.\nآشنایی با تاریخچه کنترل عفونت\nکنترل عفونت در بیمارستان\nنخستین بار در سال 1950 در کشور ایالات متحده آمریکا اجرا شد. البته این طرح اجرا شده بیشتر در پاسخ به اپیدمی سراسری\nاستافیلوکوکوس اورئوس\nانجام شد. زیرا لازم بود تمامی بیمارستان‌ها چنین کاری را به رسمیت بشناسند و نظارتی بر عفونت بیمارستان‌ها داشته باشند.\nبیمارستان‌ها و کلینیک‌ها منبع بیماری هستند!\nهمه ما خوب می‌دانیم که مراکز بهداشتی به خاطر رفت و آمد بیماران همیشه منبعی برای انواع و اقسام گوناگونی از بیماری‌ها به شمار می‌روند! البته این امر همیشه این‌طور نیست و تمامی مراکز بهداشتی باید یک سری از پروتکل‌ها را رعایت کنند.\nاین پروتکل‌ها در واقع\nکنترل عفونت در بیمارستان\nیا مراکز بهداشتی هستند. اگر چنین کاری انجام نشود، مشکلات و بیماری‌های بسیاری به مردم سرایت خواهد کرد. حتی ممکن است بیماری‌ها به صورت گسترده‌ای شیوع پیدا کرده و کل دنیا را درگیر خود کنند.\nراه‌های کنترل گسترش بیماری‌ها و آلودگی‌ها چیست؟\nبه راستی برای\nکنترل عفونت در بیمارستان\nباید چه اقداماتی انجام شود؟ در ادامه برخی از راه‌های ساده جهت کنترل بیماری‌ها و عفونت‌ها را به شما ارائه خواهیم کرد. رعایت کردن این اصول، حتی ممکن است شما را تا 80 درصد در برابر بیماری‌ها مقاوم‌تر کند.\nپروتکل‌هایی که برای کنترل عفونت باید رعایت کرد.\n1. استفاده از کیسه ساکشن یکبار مصرف\nدستگاه ساکشن\nیکی از پر استفاده‌ترین دستگاه‌ها در تمامی مراکز بهداشتی به شمار می‌رود. این دستگاه‌ها به طور کلی 2 نوع هستند: سانترال و پرتابل. دستگ"
      },
      "keywords": "مقاله علمی آموزشی کنترل عفونت در بیمارستان"
    },
    {
      "id": "article-item-9920",
      "section": "academy",
      "url": {
        "fa": "/articles/9920/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: پسماندهای عفونی بیمارستانی (/articles/9920/)\nخانه\n›\nمقالات\n› پسماندهای عفونی بیمارستانی\nپسماندهای عفونی بیمارستانی\nمقاله\n۲۸ تیر ۱۴۰۱\nزمان مطالعه: ۷ دقیقه\nاز جمله خطرناک‌ترین نوع زباله‌ها، می‌توان به\nپسماندهای عفونی بیمارستانی\nاشاره کرد؛ این پسماندها می‌توانند از جمله عوامل بیماری‌زا و تهدیدکننده سلامت انسان و حتی دیگر موجودات باشند. برای دفع این زباله‌ها باید پروتکل‌های بهداشتی را به درستی رعایت کرد؛ چون در اثر سهل انگاری، ممکن است خسارات جبران ناپذیری به افراد زده شود.\nبرای اینکه به عمق اهمیت ماجرا پی برد، ابتدا باید دانست که پسماند‌های بیمارستانی دقیقا به چه نوع پسماندهایی گفته می‌شود؛ آیا تمام این پسماند‌ها خطرناک هستند؟ راه‌های دفع این زباله‌ها به چه صورتی است؟ در ادامه می‌خواهیم به این سوالات پاسخ دهیم. از شما دعوت می‌کنیم تا انتهای مقاله همراه ما باشید.\nانواع پسماندهای عفونی بیمارستانی\nبه گفته\nCDC\n(مرکز کنترل و پیشگیری بیماری آمریکا) شواهد اپیدمیولوژیک حاکی از آن هستند که پسماندهای عفونی متعلق به بیمارستان‌ها نسبت به پسماندها و زباله‌های خانگی آلودگی بیشتری ندارند. با این حال در جهان افراد زیادی که سهوا در معرض پسماندهای بیمارستانی قرار می‌گیرند، به انواع بیماری‌های هپاتیت و HIV مبتلا شده‌اند.\nطبق مطالعات و تحقیقات صورت گرفته، در 10 تا 52 درصد پسماندهای بیمارستانی و دیگر مراکز بهداشتی حتی پس از ضدعفونی شدن، همچنان احتمال سرایت بیماری‌های مختلف وجود دارد.\nبرای آشنایی با کنترل عفونت در بیمارستان و انواع آن کلیک کنید!\nانواع مختلف پسماندهای بیمارستانی به چهار گروه زباله‌های عفونی، زباله‌های خطرناک، زباله رادیواکتیو و ضایعات عمومی تقسیم می‌شوند که هرکدام را به اختصار توضیح خواهیم داد.\nزباله‌های عفونی\nهمانطور که از اسمش پیدا است، زباله‌های عفونی به مجموعه‌ای از پسماندهای عفونی گفته می‌شود که خطر ابتلا به عفونت در انسان یا حیوانی که در معرض آن‌ها قرار می‌گیرند را به همراه دارند. این زباله‌ها می‌توانند شامل بافت‌های انسانی و حیوانی نمونه برداری شده، بانداژهای خونی، دستکش‌های جراحی استفاده شده، گوش پاک‌کنی که با آن ن"
      },
      "keywords": "مقاله علمی آموزشی پسماندهای عفونی بیمارستانی"
    },
    {
      "id": "article-item-9939",
      "section": "academy",
      "url": {
        "fa": "/articles/9939/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: تصفیه فاضلاب بیمارستانی با استفاده از فناوری­های نوظهور که باید بشناسید (/articles/9939/)\nخانه\n›\nمقالات\n› تصفیه فاضلاب بیمارستانی با استفاده از فناوری­های نوظهور که ب…\nتصفیه فاضلاب بیمارستانی با استفاده از فناوری­های نوظهور که باید بشناسید\nمقاله\n۵ مرداد ۱۴۰۱\nزمان مطالعه: ۷ دقیقه\nبیمارستان‌ها در تامین رفاه انسان نقش مهمی دارند. آنها به سیستم سلامت جامعه کمک می­کنند و خدماتی در این جهت به افراد ارائه می­دهند. در این میان فاضلاب بیمارستان‌ها باعث ایجاد آلاینده‌های خطرناکی می­شوند که از ترکیبات فعال دارویی\nمیکروارگانیسم‌ها\nاز جمله باکتری­های مقاوم به آنتی بیوتیک، ژن­ های مقاوم به آنتی بیوتیک، ویروس ­های زنده و دیگر موارد به وجود می­ آیند. مقدار اکسیژن لازم برای تجزیه این میکروارگانیسم­ ها در مقایسه با فاضلاب خانگی بیشتر است.\nتصفیه فاضلاب بیمارستانی کار آسانی نیست، توجه به حذف ویروس حائز اهمیت است که متاسفانه این موضوع، مورد توجه قرار نمی‌گیرد. این فاضلاب­ ها از فاضلاب­ های خانگی خطرناک­ تر هستند، به طوری که پس از نابودی ویروس­ هایی مانند ژن­های مقاوم به آنتی ­بیوتیک و ویروس­ های زنده حتی پس از تصفیه فاضلاب‌های بیمارستانی به زندگی خود ادامه می‌دهند و در اکوسیستم آبی رشد می­کنند که این موضوع تهدید قابل ‌توجهی برای محیط زیست به شمار می ­آید.\nبرای مشاهده مقاله کنترل عفونت در بیمارستان کلیک کنید!\nمصرف آب و تولید پساب از بیمارستان­ها\nتمام بیمارستان­ های سراسر دنیا برای عملکرد مناسب مراکز مراقبتی، بهداشتی به مقدار آب زیادی نیاز دارند. فاضلاب بیمارستان­ها امکان ورود به حوزه‌های آب خیز، آلودگی سطحی و آب‌های زیرزمینی را دارند. در صورت مدیریت نامناسب، تصفیه فاضلاب بیمارستانی خطر بزرگی برای سلامت انسان و محیط زیست محسوب می‌شوند.\nطی تحقیقات انجام شده، مشخص شده است که تولید فاضلاب بیمارستانی در کشورهای در حال توسعه از 200 تا 400 لیتر برای هر نفر در روز متغیر است، در حالی که در کشورهای توسعه یافته این مقدار از 400 تا 1200 لیتر به صورت متغیر برای هر نفر در روز در نظر گرفته می‌شود.\nمیزان فاضلاب تولید شده از بیمارستان­ها تنها زمانی باعث نگرانی می­شود که با رعایت استانداردها و دست"
      },
      "keywords": "مقاله علمی آموزشی تصفیه فاضلاب بیمارستانی با استفاده از فناوری­های نوظهور که باید بشناسید"
    },
    {
      "id": "article-item-9953",
      "section": "academy",
      "url": {
        "fa": "/articles/9953/"
      },
      "text": {
        "fa": "مقاله علمی و تخصصی آبادیس: امحا زباله های بیمارستانی مهم ترین مسائل مربوط به مدیریت پسماندها (/articles/9953/)\nخانه\n›\nمقالات\n› امحا زباله های بیمارستانی مهم ترین مسائل مربوط به مدیریت پسم…\nامحا زباله های بیمارستانی مهم ترین مسائل مربوط به مدیریت پسماندها\nمقاله\n۱۲ مرداد ۱۴۰۱\nزمان مطالعه: ۱۱ دقیقه\nزباله های بیمارستانی یا پزشکی که حاصل از فعالیت بیمارستان ها ، مراکز درمانی ، آزمایشگاه ها و درمانگاه ها هستند، تهدیدی بسیار جدی برای انسان و محیط زیست می باشند و می توانند سلامت انسان را به خطر بیاندازند زیرا منجر به تولید زباله­ می­شوند که ممکن است اثرات نامطلوبی بر سلامتی داشته باشند. برخی از این زباله­ های پر خطر ضایعات عفونی­ اند که شامل زباله­ های تیز، زباله ­های اعضای بدن، زباله­ های شیمیایی یا دارویی و زباله ­های رادیواکتیو،\nسیتوتوکسیک\nو دماسنج ­های خراب هستند.\nطبق آمار سازمان جهانی بهداشت\nWHO\nبیش از ۴۰ درصد پسماند های بیمارستانی عفونی هستند و سالانه ۶ میلیون نفر در جهان به علت عدم مدیریت صحیح زائدات بیمارستانی، جان خود را از دست می دهند.\nبه گفته\nCDC\n(مرکز کنترل و پیشگیری بیماری آمریکا) شواهد اپیدمیولوژیک حاکی از آن هستند که پسماندهای عفونی متعلق به بیمارستان‌ها نسبت به پسماندها و زباله‌های خانگی آلودگی بیشتری ندارند. با این حال در جهان افراد زیادی که سهوا در معرض پسماندهای بیمارستانی قرار می‌گیرند، به انواع بیماری‌های هپاتیت و HIV مبتلا شده‌اند.\nطبق مطالعات و تحقیقات صورت گرفته، در ۱۰ تا ۵۲ درصد پسماندهای بیمارستانی و دیگر مراکز بهداشتی حتی پس از ضدعفونی شدن، همچنان احتمال سرایت بیماری‌های مختلف وجود دارد.\nدر این مقاله قصد داریم انواع زباله ‌های بیمارستانی و روش های دفع آن‌ها و همچنین امحا زباله های بیمارستانی را به اختصار توضیح دهیم ، تا بتوانیم اقداماتی برای مدیریت ایمن و مناسب پسماند های بیمارستانی انجام دهیم و از اثرات مخرب این زائدات جلوگیری کنیم .\nدر بیمارستان ها حجم انبوهی از زباله تولید می شود ، از مجموع زباله های تولید شده حدود ۸۵ درصد آن ها زائدات غیر خطرناک نظیر زباله های خانگی و اداری هستند که از نظر حمل و نقل مشکلی ایجاد نمی کنند ؛ و ۱۵ درصد باقی مانده مواد زائدی هس"
      },
      "keywords": "مقاله علمی آموزشی امحا زباله های بیمارستانی مهم ترین مسائل مربوط به مدیریت پسماندها"
    }
  ]
}
;
