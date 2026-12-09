// Edit this file to change all visible text, profile details, translations and links.
// Bilingual fields use { en, ar }; fixed names use a single string.
// The Arabic is written for Arabic readers, not translated line by line from the English.
export const profile = {
  settings: { defaultLanguage: 'en', defaultTheme: 'dark', homeProjectLimit: 6 },
  // Public address of the published site; used for the canonical link and share previews.
  site: { url: 'https://amjedaltamimi.github.io/', shareImage: 'assets/images/og-image.jpg' },
  name: 'Amjed Al-Tamimi',
  title: { en: 'AI Engineer | Python & FastAPI | LLMs, RAG & Agents', ar: 'مهندس ذكاء اصطناعي | Python وFastAPI | النماذج اللغوية وRAG والوكلاء الأذكياء' },
  location: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  // Short metadata description; the full summary is displayed in About.
  introduction: {
    en: 'AI engineer with a BSc in Artificial Intelligence and hands-on experience delivering Python enterprise systems and AI-enabled web applications.',
    ar: 'مهندس ذكاء اصطناعي، أبني الأنظمة الخلفية بلغة Python وأضيف قدرات الذكاء الاصطناعي إلى التطبيقات، ولي خبرة عملية في أنظمة المؤسسات.'
  },
  about: {
    en: 'I’m an AI engineer with a BSc in Artificial Intelligence. I build Python backends and AI-powered features, and I’ve delivered work on Frappe/ERPNext enterprise systems and on a Django/Next.js application with AI capabilities. I also built an internal platform that turns real-estate photos into marketing-video content. My current focus is LLM engineering: RAG pipelines, AI agents and FastAPI services.',
    ar: 'أحمل بكالوريوس في الذكاء الاصطناعي، وأعمل على بناء الأنظمة الخلفية بلغة Python وإدخال الذكاء الاصطناعي في التطبيقات. طوّرت تخصيصات لأنظمة مؤسسية مبنية على Frappe وERPNext، وشاركت في تطوير تطبيق بـ Django وNext.js يتضمّن ميزات ذكاء اصطناعي، وبنيت منصة داخلية تحوّل صور العقارات إلى فيديوهات تسويقية. ينصبّ تركيزي اليوم على هندسة النماذج اللغوية الكبيرة: أنظمة RAG، والوكلاء الأذكياء، وخدمات FastAPI.'
  },
  availability: { en: 'Open to junior AI engineering and Python backend roles.', ar: 'أبحث عن فرصة بمستوى Junior في هندسة الذكاء الاصطناعي أو تطوير الأنظمة الخلفية بلغة Python.' },
  cv: { path: './assets/documents/cv.pdf', filename: 'Amjed-Al-Tamimi-CV.pdf' },
  // Replace the placeholder image with your own photo, or set path to '' to hide it.
  photo: { path: './assets/images/profile.webp', alt: 'Amjed Al-Tamimi', position: 'top' },
  // Replace this file to change the repository icon used by all project cards.
  projectIcons: { repository: './assets/icons/github.svg' },
  // Empty URLs are hidden. Add a valid international number without + or spaces to wa.me.
  // To add a platform, copy an entry and point iconPath to a local image or HTTPS URL.
  socialLinks: [
    { iconPath: './assets/icons/email.svg', label: { en: 'Email', ar: 'البريد الإلكتروني' }, url: 'mailto:p.amjedtamimi@gmail.com' },
    { iconPath: './assets/icons/linkedin.svg', label: { en: 'LinkedIn', ar: 'LinkedIn' }, url: 'https://linkedin.com/in/amjedaltamimi' },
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
        { en: 'Built Python and Frappe customizations for ERPNext workflows, including the Full and Final Settlement process, server-side validation, custom reports and print formats.', ar: 'بنيت تخصيصات على ERPNext بلغة Python وإطار Frappe، منها إجراء المخالصة النهائية للموظفين، والتحقق من صحة البيانات على الخادم، وتقارير ونماذج طباعة مخصّصة.' },
        { en: 'Contributed across the frontend, backend and AI features of a Django and Next.js application, and supported debugging and releases.', ar: 'شاركت في تطوير تطبيق مبني على Django وNext.js، من الواجهة والخادم وصولاً إلى ميزات الذكاء الاصطناعي، وساعدت في تتبّع الأعطال وإصلاحها وتسليم الإصدارات.' }
      ],
      stack: ['Python', 'Frappe', 'ERPNext', 'Django', 'Next.js']
    },
    {
      role: { en: 'Odoo Developer Intern', ar: 'مطوّر Odoo — تدريب عملي' },
      company: { en: 'FlexOps', ar: 'FlexOps' },
      period: { en: 'Jul – Sep 2024', ar: 'تموز – أيلول 2024' },
      type: { en: 'Internship', ar: 'تدريب عملي' },
      points: [
        { en: 'Built an Odoo module for quotations and coupons that lets sales teams customize quotes and applies discounts automatically within the sales workflow.', ar: 'بنيت وحدة في Odoo لإدارة عروض الأسعار وكوبونات الخصم، تتيح لفريق المبيعات تخصيص العروض وتحسب الخصومات تلقائياً ضمن دورة البيع.' }
      ],
      stack: ['Python', 'Odoo ORM', 'XML']
    }
  ],
  // Duplicate a project object to add a project. The first six appear on the home page.
  // repositoryUrl and url are optional; leave them empty for private work.
  // url is a live demo or project page, repositoryUrl is the source code link.
  projects: [
    {
      name: { en: 'AI-Powered Visual Content Automation Platform', ar: 'منصة لإنتاج المحتوى التسويقي المرئي بالذكاء الاصطناعي' },
      context: { en: 'iValue · Internal company project', ar: 'iValue · مشروع داخلي للشركة' },
      description: { en: 'An internal pipeline that turns real-estate photos into marketing-video content: it analyzes the images, prompts AI models, generates voiceover scripts and captions, and automates content production end to end.', ar: 'منظومة داخلية تأخذ صور العقارات وتخرج منها محتوى فيديو تسويقياً جاهزاً: تحلّل الصور، وتوجّه نماذج الذكاء الاصطناعي، وتولّد نصوص التعليق الصوتي والعناوين، وتؤتمت مراحل الإنتاج كاملة.' },
      stack: [{ en: 'Image analysis', ar: 'تحليل الصور' }, { en: 'Prompt engineering', ar: 'هندسة الموجّهات' }, { en: 'Content automation', ar: 'أتمتة المحتوى' }], repositoryUrl: '', url: ''
    },
    {
      name: { en: 'Real-Time Cheating Detection System', ar: 'نظام لرصد الغش لحظياً بالرؤية الحاسوبية' },
      context: { en: 'Graduation project', ar: 'مشروع التخرج' },
      description: { en: 'A Python computer-vision application that monitors faces, hands and gaze in real time with OpenCV, YOLOv8 and MediaPipe, featuring a PyQt5 desktop interface, SQLite storage and PDF reports generated with ReportLab.', ar: 'تطبيق رؤية حاسوبية بلغة Python يتابع الوجه وحركة اليدين واتجاه النظر لحظياً باستخدام OpenCV وYOLOv8 وMediaPipe، بواجهة مكتبية مبنية بـ PyQt5، ويحفظ النتائج في SQLite ويُصدر تقارير PDF عبر ReportLab.' },
      stack: ['Python', 'OpenCV', 'YOLOv8', 'MediaPipe', 'PyQt5', 'SQLite', 'ReportLab'], repositoryUrl: '', url: ''
    }
  ],
  skills: [
    { name: { en: 'LLM engineering', ar: 'هندسة النماذج اللغوية الكبيرة' }, items: [{ en: 'LLM integration', ar: 'ربط النماذج اللغوية بالتطبيقات' }, 'RAG', 'Embeddings', { en: 'Prompt engineering', ar: 'هندسة الموجّهات' }, { en: 'AI agents', ar: 'الوكلاء الأذكياء' }, 'Milvus'] },
    { name: { en: 'Languages & web', ar: 'لغات البرمجة والويب' }, items: ['Python', 'JavaScript', 'SQL', 'HTML5', 'CSS3', { en: 'Responsive UI', ar: 'واجهات متجاوبة' }] },
    { name: { en: 'Backend & databases', ar: 'الأنظمة الخلفية وقواعد البيانات' }, items: ['FastAPI', 'REST APIs', 'PostgreSQL', 'SQLite', { en: 'Data validation', ar: 'التحقق من صحة البيانات' }, { en: 'Workflow automation', ar: 'أتمتة الإجراءات' }] },
    { name: { en: 'Computer vision & data', ar: 'الرؤية الحاسوبية وتحليل البيانات' }, items: ['OpenCV', 'YOLOv8', 'MediaPipe', 'scikit-learn', 'Pandas', 'Matplotlib'] },
    { name: { en: 'Enterprise systems', ar: 'أنظمة المؤسسات' }, items: ['Frappe', 'ERPNext', 'Odoo ORM'] },
    { name: { en: 'Web frameworks', ar: 'أطر تطوير الويب' }, items: ['Django', 'Next.js', { en: 'React (basics)', ar: 'أساسيات React' }] },
    { name: { en: 'Tools', ar: 'أدوات العمل' }, items: ['Git', 'GitHub', 'Linux', 'VS Code', { en: 'AI coding assistants', ar: 'مساعدات البرمجة الذكية' }] }
  ],
  training: [
    {
      title: { en: 'AI in Action — Practical AI Engineering', ar: 'AI in Action — هندسة الذكاء الاصطناعي التطبيقية' },
      provider: { en: 'Step by Step Academy · 80 hours · 30 sessions', ar: 'Step by Step Academy · ‏80 ساعة تدريبية على 30 جلسة' },
      description: { en: 'Intensive hands-on program covering Python and FastAPI AI services, REST APIs, LLM integration and prompt engineering; document ingestion, embeddings and RAG with Milvus, PostgreSQL and MinIO; agent workflows with Langflow and MCP; and LLM observability and evaluation with Langfuse. Includes an integrated capstone project.', ar: 'برنامج تطبيقي مكثّف يتناول بناء خدمات ذكاء اصطناعي بـ Python وFastAPI وواجهات REST، وربط النماذج اللغوية وهندسة الموجّهات، ثم معالجة المستندات والتضمينات وأنظمة RAG باستخدام Milvus وPostgreSQL وMinIO، وسير عمل الوكلاء عبر Langflow وMCP، ومراقبة النماذج وتقييمها بـ Langfuse. يُختتم بمشروع تطبيقي متكامل.' }
    },
    {
      title: { en: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents', ar: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents' },
      provider: { en: 'Udemy · Ed Donner / Ligency · Completed', ar: 'Udemy · Ed Donner / Ligency · مكتمل' },
      description: { en: 'Specialized track on building LLM applications: retrieval-augmented generation, fine-tuning with QLoRA and agent workflows.', ar: 'مسار متخصص في بناء تطبيقات النماذج اللغوية الكبيرة، من التوليد المعزّز بالاسترجاع (RAG) إلى الضبط الدقيق بتقنية QLoRA وتصميم سير عمل الوكلاء.' }
    },
    {
      title: { en: 'The Web Developer Bootcamp 2026', ar: 'The Web Developer Bootcamp 2026' },
      provider: { en: 'Udemy · Colt Steele · Completed', ar: 'Udemy · Colt Steele · مكتمل' },
      description: { en: 'Full-stack web development with HTML, CSS, JavaScript, React, Node.js, Express and MongoDB.', ar: 'تطوير الويب من الواجهة إلى الخادم باستخدام HTML وCSS وJavaScript وReact وNode.js وExpress وMongoDB.' }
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
