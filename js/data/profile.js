// Edit this file to change all visible text, profile details, translations and links.
// Bilingual fields use { en, ar }; fixed names use a single string.
// The Arabic is written for Arabic readers, not translated line by line from the English.
export const profile = {
  // defaultTheme is only the no-JavaScript fallback; the site follows the visitor's device theme.
  settings: { defaultLanguage: 'en', defaultTheme: 'dark', homeProjectLimit: 6 },
  // Public address of the published site; used for the canonical link and share previews.
  // goatcounter: the counter's code name from goatcounter.com (e.g. 'amjedaltamimi'); empty turns analytics off.
  site: { url: 'https://amjedaltamimi.github.io/', shareImage: 'assets/images/og-image.jpg', goatcounter: 'amjedaltamimi' },
  name: 'Amjed Al-Tamimi',
  title: { en: 'AI Engineer | Python & FastAPI | LLMs, RAG & Agents', ar: 'مهندس ذكاء اصطناعي | تطوير Backend بلغة Python | النماذج اللغوية الكبيرة' },
  location: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  // Short metadata description; the full summary is displayed in About.
  introduction: {
    en: 'AI engineer with a BSc in Artificial Intelligence and hands-on experience building Python backends, ERP customizations and AI-enabled web applications.',
    ar: 'مهندس ذكاء اصطناعي، أطوّر خدمات Backend بلغة Python وتطبيقات تعتمد على الذكاء الاصطناعي، ولديّ خبرة عملية في أنظمة تخطيط موارد المؤسسات (ERP).'
  },
  about: {
    en: 'I’m an AI engineer with a BSc in Artificial Intelligence. I build Python backends and AI-powered features, and I’ve delivered work on Frappe/ERPNext enterprise systems and on a Django/Next.js application with AI capabilities. I also built an internal platform that turns real-estate photos into marketing videos. My current focus is LLM engineering: RAG pipelines, AI agents and FastAPI services.',
    ar: 'مهندس ذكاء اصطناعي، حاصل على بكالوريوس في الذكاء الاصطناعي. أعمل على تطوير خدمات Backend بلغة Python، ودمج حلول الذكاء الاصطناعي في التطبيقات. عملت على تخصيص أنظمة ERP للمؤسسات، وشاركت في تطوير تطبيق ويب يتضمّن ميزات ذكاء اصطناعي، وطوّرت منصة داخلية تحوّل صور العقارات إلى فيديوهات تسويقية. أركّز حالياً على هندسة النماذج اللغوية الكبيرة، وخاصة أنظمة الاسترجاع المعزّز (RAG) والوكلاء الأذكياء.'
  },
  // Stats strip under the hero. Only facts already stated on the site; the project count is computed.
  highlights: [
    { value: '3', label: { en: 'countries running my ERPNext settlement automation', ar: 'دول تعمل فيها أتمتة المخالصات التي بنيتها' } },
    { value: 'projects', label: { en: 'featured projects', ar: 'مشاريع مختارة' } },
    { value: '80', label: { en: 'hours of hands-on AI engineering training', ar: 'ساعة تدريب عملي في هندسة الذكاء الاصطناعي' } },
    { value: 'BSc', label: { en: 'in Artificial Intelligence', ar: 'بكالوريوس في الذكاء الاصطناعي' } }
  ],
  availability: { en: 'Open to junior AI engineering and Python backend roles.', ar: 'متاح لوظائف Junior في هندسة الذكاء الاصطناعي وتطوير Backend.' },
  cv: { path: './assets/documents/cv.pdf', filename: 'Amjed-Al-Tamimi-CV.pdf' },
  // Replace the placeholder image with your own photo, or set path to '' to hide it.
  photo: { path: './assets/images/profile.webp', alt: 'Amjed Al-Tamimi', position: 'top' },
  // Replace this file to change the repository icon used by all project cards.
  projectIcons: { repository: './assets/icons/github.svg' },
  // Empty URLs are hidden. Add a valid international number without + or spaces to wa.me.
  // To add a platform, copy an entry and point iconPath to a local image or HTTPS URL.
  socialLinks: [
    { iconPath: './assets/icons/email.svg', label: { en: 'Email', ar: 'البريد الإلكتروني' }, url: 'mailto:p.amjedtamimi@gmail.com' },
    { iconPath: './assets/icons/linkedin.svg', label: { en: 'LinkedIn', ar: 'LinkedIn' }, url: 'https://www.linkedin.com/in/amjed-altamimi' },
    { iconPath: './assets/icons/whatsapp.svg', label: { en: 'WhatsApp', ar: 'واتساب' }, url: 'https://wa.me/962796317345' },
    { iconPath: './assets/icons/facebook.svg', label: { en: 'Facebook', ar: 'فيسبوك' }, url: '' }
  ],
  // Work experience is kept separate from personal projects and coursework.
  experience: [
    {
      role: { en: 'IT Officer', ar: 'مسؤول تقنية معلومات' },
      company: { en: 'iValue — Ideal Value for Management Consulting', ar: 'iValue — Ideal Value for Management Consulting' },
      period: { en: 'Jan – Oct 2026', ar: 'كانون الثاني – تشرين الأول 2026' },
      type: { en: 'Professional experience', ar: 'خبرة عملية' },
      points: [
        { en: 'Automated employee final settlements on ERPNext across iValue’s three branches in Jordan, the UAE and Saudi Arabia: dues, entitlements and leave balances calculated under each country’s labor law, with the settlement report sent to Zoho for e-signature.', ar: 'أتمتة المخالصة النهائية للموظفين على ERPNext في فروع iValue الثلاثة في الأردن والإمارات والسعودية: احتساب المستحقات ورصيد الإجازات وفق قانون العمل في كل دولة، وإرسال تقرير المخالصة إلى Zoho للتوقيع الإلكتروني.' },
        { en: 'Built Python and Frappe customizations for ERPNext, including server-side validation, custom reports and print formats.', ar: 'تطوير تخصيصات لنظام ERPNext باستخدام Python وFrappe، شملت التحقق من صحة البيانات على الخادم، وتقارير مخصّصة، ونماذج طباعة.' },
        { en: 'Contributed across the frontend, backend and AI features of a Django and Next.js application, and supported debugging and releases.', ar: 'المشاركة في تطوير تطبيق ويب على مستوى الواجهة والخادم وميزات الذكاء الاصطناعي، إلى جانب معالجة الأعطال ودعم تسليم الإصدارات.' }
      ],
      stack: ['Python', 'Frappe', 'ERPNext', 'Zoho', 'Django', 'Next.js']
    },
    {
      role: { en: 'Python Instructor — Introduction to Python Workshop', ar: 'مدرّب Python — ورشة Introduction to Python' },
      company: { en: 'KIT - Jordan · Liwan Space, Amman', ar: 'KIT - Jordan · مساحة ليوان، عمّان' },
      period: { en: 'Oct 2025', ar: 'تشرين الأول 2025' },
      type: { en: 'Teaching', ar: 'تدريس' },
      points: [
        { en: 'Designed and taught a three-week Python workshop for 30 beginners: three Saturday sessions of three hours each (11, 18 and 25 October 2025).', ar: 'إعداد وتقديم ورشة Python لـ 30 طالباً مبتدئاً على مدى ثلاثة أسابيع: ثلاث جلسات أيام السبت، مدة كل منها ثلاث ساعات (11 و18 و25 تشرين الأول 2025).' },
        { en: 'Covered Python fundamentals and an introduction to object-oriented programming (OOP), as a foundation for data science and AI.', ar: 'تغطية أساسيات Python ومقدمة في البرمجة كائنية التوجه (OOP)، تمهيداً للانتقال إلى علم البيانات والذكاء الاصطناعي.' }
      ],
      stack: ['Python', 'OOP', { en: 'Teaching', ar: 'التدريس' }]
    },
    {
      role: { en: 'Odoo Developer Intern', ar: 'متدرّب في تطوير Odoo' },
      company: { en: 'FlexOps', ar: 'FlexOps' },
      period: { en: 'Jul – Sep 2024', ar: 'تموز – أيلول 2024' },
      type: { en: 'Internship', ar: 'تدريب' },
      points: [
        { en: 'Built an Odoo module for quotations and coupons that lets sales teams customize quotes and applies discounts automatically within the sales workflow.', ar: 'تطوير وحدة لإدارة عروض الأسعار وكوبونات الخصم، تتيح تخصيص العروض واحتساب الخصومات تلقائياً ضمن دورة المبيعات.' }
      ],
      stack: ['Python', 'Odoo ORM', 'XML']
    },
    {
      role: { en: 'Data Preparation for AI Training', ar: 'تجهيز البيانات لتدريب نماذج الذكاء الاصطناعي' },
      company: { en: 'Self-employed', ar: 'لحسابي الخاص' },
      period: { en: '2023', ar: '2023' },
      type: { en: 'Freelance', ar: 'عمل حر' },
      points: [
        { en: 'Cleaned and prepared datasets for machine-learning model training: removing duplicates and errors, fixing inconsistent records and organizing the data into a training-ready format.', ar: 'تنظيف البيانات وتجهيزها لتدريب نماذج تعلّم الآلة: إزالة التكرار والأخطاء، ومعالجة السجلات غير المتسقة، وتنظيم البيانات بصيغة جاهزة للتدريب.' }
      ],
      stack: [{ en: 'Data cleaning', ar: 'تنظيف البيانات' }, { en: 'Data preparation', ar: 'تجهيز البيانات' }, { en: 'Training datasets', ar: 'بيانات التدريب' }]
    }
  ],
  // Duplicate a project object to add a project. The first six appear on the home page.
  // repositoryUrl and url are optional; leave them empty for private work.
  // url is a live demo or project page, repositoryUrl is the source code link.
  projects: [
    {
      name: { en: 'AI-Powered Visual Content Automation Platform', ar: 'منصة لأتمتة المحتوى التسويقي المرئي بالذكاء الاصطناعي' },
      context: { en: 'iValue · Internal company project', ar: 'iValue · مشروع داخلي' },
      description: { en: 'An internal pipeline that turns real-estate photos into marketing-video content: it analyzes the images, prompts AI models, generates voiceover scripts and captions, and automates content production end to end.', ar: 'منصة تحوّل صور العقارات إلى فيديوهات تسويقية بشكل آلي؛ إذ تحلّل الصور، ثم تولّد نصوص التعليق الصوتي والعناوين باستخدام نماذج الذكاء الاصطناعي، وتُنجز مراحل الإنتاج دون تدخّل يدوي.' },
      stack: [{ en: 'Image analysis', ar: 'تحليل الصور' }, { en: 'Prompt engineering', ar: 'هندسة الموجّهات' }, { en: 'Content automation', ar: 'أتمتة المحتوى' }], repositoryUrl: '', url: ''
    },
    {
      name: { en: 'Automated Employee Final Settlement on ERPNext', ar: 'أتمتة المخالصة النهائية للموظفين على ERPNext' },
      context: { en: 'iValue · Jordan, UAE and Saudi Arabia branches', ar: 'iValue · فروع الأردن والإمارات والسعودية' },
      description: { en: 'Automates end-of-service settlements for employees: it calculates dues, entitlements and leave balances under each country’s labor law, generates the settlement report and uploads it to Zoho for the employee’s e-signature. It runs across iValue’s three branches in Jordan, the UAE and Saudi Arabia.', ar: 'نظام يؤتمت المخالصة النهائية عند انتهاء خدمة الموظف؛ يحسب المستحقات ورصيد الإجازات تلقائياً وفق قانون العمل في كل دولة، ثم يُصدر تقرير المخالصة ويرفعه إلى Zoho ليوقّعه الموظف إلكترونياً. يعمل في فروع الشركة الثلاثة في الأردن والإمارات والسعودية.' },
      stack: ['Python', 'Frappe', 'ERPNext', { en: 'Zoho integration', ar: 'التكامل مع Zoho' }, { en: 'Labor law rules (JO · UAE · KSA)', ar: 'قوانين العمل (الأردن · الإمارات · السعودية)' }], repositoryUrl: '', url: ''
    },
    {
      name: { en: 'FolderMap — Live Project Structure Map', ar: 'FolderMap — خريطة حيّة لهيكل المشاريع' },
      context: { en: 'Open-source desktop app · Windows', ar: 'تطبيق مكتبي مفتوح المصدر · Windows' },
      description: { en: 'A desktop app that draws any project’s folder structure as a tree or a pan-and-zoom mind map and updates it live: new, modified and deleted files are badged as they change, and reopening a project lists everything changed since the last visit. It shows Git status, previews code, images, video and PDF, clones public GitHub repositories, and ships as a Windows installer with an “Open with FolderMap” Explorer menu.', ar: 'تطبيق مكتبي يعرض هيكل مجلدات أي مشروع كشجرة أو كخريطة ذهنية قابلة للتكبير والتحريك، ويحدّثها لحظياً؛ إذ يُميّز الملفات الجديدة والمعدّلة والمحذوفة لحظة تغيّرها، ويعرض عند إعادة فتح المشروع كل ما تغيّر منذ آخر مرة. يُظهر حالة الملفات في Git، ويعاين الأكواد والصور والفيديو وملفات PDF، ويستنسخ مستودعات GitHub العامة، ويتوفّر بمثبّت لنظام Windows يضيف خيار "Open with FolderMap" إلى قائمة المستكشف.' },
      stack: ['Electron', 'Node.js', 'JavaScript', 'HTML & CSS', 'Git & GitHub'], repositoryUrl: 'https://github.com/amjedaltamimi/foldermap', url: ''
    },
    {
      name: { en: 'Real-Time Cheating Detection System', ar: 'نظام لكشف الغش لحظياً بالرؤية الحاسوبية' },
      context: { en: 'Graduation project', ar: 'مشروع التخرج' },
      description: { en: 'A Python computer-vision application that monitors faces, hands and gaze in real time with OpenCV, YOLOv8 and MediaPipe, featuring a PyQt5 desktop interface, SQLite storage and PDF reports generated with ReportLab.', ar: 'تطبيق مكتبي بلغة Python يرصد حركة الوجه واليدين واتجاه النظر لحظياً باستخدام تقنيات الرؤية الحاسوبية، ويحفظ النتائج في قاعدة بيانات، ويُصدر تقارير بصيغة PDF.' },
      stack: ['Python', 'OpenCV', 'YOLOv8', 'MediaPipe', 'PyQt5', 'SQLite', 'ReportLab'], repositoryUrl: '', url: ''
    },
    {
      name: { en: 'Masrofi — Personal Finance Manager', ar: 'مصروفي — إدارة المصروف الشخصي' },
      context: { en: 'Personal project · In progress', ar: 'مشروع شخصي · قيد التطوير' },
      description: { en: 'A personal finance manager that brings accounts, income and expenses together in one place. A dashboard shows total balance, income and spending with charts. The interface is built in HTML, CSS and JavaScript; the next stage is a FastAPI backend with a PostgreSQL database, SQLAlchemy models, Pydantic validation and JWT authentication.', ar: 'تطبيق يجمع الحسابات والدخل والمصروفات في مكان واحد، مع لوحة تعرض الرصيد الكلي وإجمالي الدخل والمصروف برسوم بيانية. الواجهة مبنية بـ HTML وCSS وJavaScript، والمرحلة التالية بناء الـ Backend باستخدام FastAPI وقاعدة بيانات PostgreSQL، مع SQLAlchemy للتعامل مع البيانات، وPydantic للتحقق منها، وتسجيل دخول آمن عبر JWT.' },
      stack: ['HTML', 'CSS', 'JavaScript', 'Chart.js', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'JWT'], repositoryUrl: '', url: ''
    }
  ],
  // Four short groups; related tools are named by their umbrella skill to keep the list scannable.
  skills: [
    { name: { en: 'AI & machine learning', ar: 'الذكاء الاصطناعي وتعلّم الآلة' }, items: [{ en: 'LLMs & RAG', ar: 'النماذج اللغوية وRAG' }, { en: 'AI agents & MCP', ar: 'الوكلاء الأذكياء وMCP' }, { en: 'Prompt engineering', ar: 'هندسة الموجّهات' }, { en: 'Fine-tuning (QLoRA)', ar: 'الضبط الدقيق (QLoRA)' }, { en: 'Computer vision', ar: 'الرؤية الحاسوبية' }, { en: 'Machine learning', ar: 'تعلّم الآلة' }] },
    { name: { en: 'Backend & databases', ar: 'Backend وقواعد البيانات' }, items: ['Python', 'FastAPI', 'Django', 'REST APIs', { en: 'SQL & PostgreSQL', ar: 'SQL وPostgreSQL' }, { en: 'Vector databases', ar: 'قواعد البيانات المتجهية' }, 'Git & GitHub'] },
    { name: { en: 'Web & business systems', ar: 'الويب وأنظمة الأعمال' }, items: ['JavaScript', 'React & Next.js', 'HTML & CSS', 'ERPNext & Odoo'] },
    { name: { en: 'IT & technical support', ar: 'الدعم الفني وتقنية المعلومات' }, items: [{ en: 'Microsoft 365 administration', ar: 'إدارة Microsoft 365' }, { en: 'User accounts & onboarding', ar: 'إنشاء حسابات الموظفين وإدارتها' }, { en: 'Roles & permissions', ar: 'الصلاحيات والأدوار' }, { en: 'Troubleshooting & user support', ar: 'حل المشكلات ودعم المستخدمين' }, 'Linux'] }
  ],
  training: [
    {
      title: { en: 'AI in Action — Practical AI Engineering', ar: 'AI in Action — هندسة الذكاء الاصطناعي التطبيقية' },
      provider: { en: 'Step by Step Academy · 80 hours · 30 sessions', ar: 'Step by Step Academy · ‏80 ساعة · 30 جلسة' },
      description: { en: 'Intensive hands-on program covering Python and FastAPI AI services, REST APIs, LLM integration and prompt engineering; document ingestion, embeddings and RAG with Milvus, PostgreSQL and MinIO; agent workflows with Langflow and MCP; and LLM observability and evaluation with Langfuse. Concludes with an end-to-end capstone project.', ar: 'برنامج تطبيقي مكثّف في بناء خدمات الذكاء الاصطناعي، يشمل تكامل النماذج اللغوية، وهندسة الموجّهات، وأنظمة الاسترجاع المعزّز وقواعد البيانات المتجهية، وسير عمل الوكلاء، ومراقبة النماذج وتقييمها. يُختتم بمشروع تطبيقي متكامل.' }
    },
    {
      title: { en: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents', ar: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents' },
      provider: { en: 'Udemy · Ed Donner / Ligency · Completed', ar: 'Udemy · Ed Donner / Ligency · مكتمل' },
      description: { en: 'Specialized track on building LLM applications: retrieval-augmented generation, fine-tuning with QLoRA and agent workflows.', ar: 'مسار متخصص في بناء تطبيقات النماذج اللغوية الكبيرة، يشمل أنظمة الاسترجاع المعزّز، والضبط الدقيق للنماذج، والوكلاء الأذكياء.' }
    },
    {
      title: { en: 'The Web Developer Bootcamp 2026', ar: 'The Web Developer Bootcamp 2026' },
      provider: { en: 'Udemy · Colt Steele · Completed', ar: 'Udemy · Colt Steele · مكتمل' },
      description: { en: 'Full-stack web development with HTML, CSS, JavaScript, React, Node.js, Express and MongoDB.', ar: 'دورة شاملة في تطوير الويب، من بناء الواجهات إلى الخوادم وقواعد البيانات.' }
    }
  ],
  // All interface labels and section headings are editable here too.
  ui: {
    // Decorative builder names and the accessible animation skip control.
    builders: [{ en: 'Draw', ar: 'رسم' }, { en: 'Write', ar: 'كتابة' }, { en: 'Paint', ar: 'تلوين' }],
    skipBuild: { en: 'Skip animation', ar: 'تخطّي الحركة' },
    skip: { en: 'Skip to content', ar: 'انتقل إلى المحتوى' },
    navigation: { en: 'Main navigation', ar: 'القائمة الرئيسية' },
    menu: { en: 'Menu', ar: 'القائمة' },
    language: { en: 'العربية', ar: 'English' },
    languageLabel: { en: 'Switch to Arabic', ar: 'التبديل إلى الإنجليزية' },
    dark: { en: 'Dark mode', ar: 'الوضع الداكن' },
    light: { en: 'Light mode', ar: 'الوضع الفاتح' },
    download: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
    connect: { en: 'Get in touch', ar: 'تواصل معي' },
    about: { en: 'About', ar: 'نبذة عني' },
    experience: { en: 'Experience', ar: 'الخبرات' },
    projects: { en: 'Selected projects', ar: 'أبرز المشاريع' },
    skills: { en: 'Technical skills', ar: 'المهارات التقنية' },
    training: { en: 'Training & courses', ar: 'الدورات والتدريب' },
    contact: { en: 'Contact', ar: 'للتواصل' },
    details: { en: 'Details', ar: 'التفاصيل' },
    allProjects: { en: 'All projects', ar: 'جميع المشاريع' },
    viewAllProjects: { en: 'View all projects', ar: 'عرض جميع المشاريع' },
    backHome: { en: 'Back to home', ar: 'العودة إلى الرئيسية' },
    repository: { en: 'View on GitHub', ar: 'المستودع على GitHub' },
    noProjects: { en: 'No projects to display yet.', ar: 'لا توجد مشاريع معروضة بعد.' },
    projectLink: { en: 'View project', ar: 'عرض المشروع' },
    top: { en: 'Back to top', ar: 'إلى الأعلى' }
  }
};
