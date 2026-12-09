// Edit this file to change all visible text, profile details, translations and links.
// Bilingual fields use { en, ar }; fixed names use a single string.
export const profile = {
  settings: { defaultLanguage: 'en', defaultTheme: 'dark', homeProjectLimit: 6 },
  // Public address of the published site; used for the canonical link and share previews.
  site: { url: 'https://amjedaltamimi.github.io/', shareImage: 'assets/images/og-image.jpg' },
  name: 'Amjed Al-Tamimi',
  title: { en: 'AI Engineer | Python & FastAPI | LLMs, RAG & Agents', ar: 'مهندس ذكاء اصطناعي | Python وFastAPI | النماذج اللغوية وRAG والوكلاء' },
  location: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  // Short metadata description; the full summary is displayed in About.
  introduction: {
    en: 'Software developer with a BSc in Artificial Intelligence and hands-on experience in Python-based enterprise systems and AI-enabled web applications.',
    ar: 'مطوّر برمجيات حاصل على بكالوريوس الذكاء الاصطناعي، ولديه خبرة عملية في أنظمة المؤسسات باستخدام Python وتطبيقات الويب المدعومة بالذكاء الاصطناعي.'
  },
  about: {
    en: 'Software developer with a BSc in Artificial Intelligence and hands-on experience in Python-based enterprise systems and AI-enabled web applications. Contributed to a Django/Next.js application and completed an internal AI content-automation project.',
    ar: 'مطوّر برمجيات حاصل على بكالوريوس الذكاء الاصطناعي، ولديه خبرة عملية في أنظمة المؤسسات باستخدام Python وتطبيقات الويب المدعومة بالذكاء الاصطناعي. ساهم في تطبيق Django/Next.js وأنجز مشروعاً داخلياً لأتمتة المحتوى بالذكاء الاصطناعي.'
  },
  availability: { en: 'Open to junior AI engineering and Python backend roles.', ar: 'متاح لفرص العمل بمستوى Junior في هندسة الذكاء الاصطناعي وتطوير الأنظمة الخلفية بـ Python.' },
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
      role: { en: 'IT Officer', ar: 'مسؤول تقنية المعلومات' },
      company: { en: 'iValue — Ideal Value for Management Consulting', ar: 'iValue — Ideal Value for Management Consulting' },
      period: { en: 'Jan – Oct 2026', ar: 'كانون الثاني – تشرين الأول 2026' },
      type: { en: 'Professional experience', ar: 'خبرة مهنية' },
      points: [
        { en: 'Developed Python and Frappe customizations for enterprise workflows, including Full and Final Settlement, backend validation, reports and print formats.', ar: 'طوّرت تخصيصات باستخدام Python وFrappe لإجراءات المؤسسات، تشمل المخالصة النهائية والتحقق من البيانات في النظام الخلفي والتقارير ونماذج الطباعة.' },
        { en: 'Contributed to frontend, backend and AI-related features in a Django and Next.js application, supporting troubleshooting and delivery.', ar: 'ساهمت في تطوير الواجهات والأنظمة الخلفية والميزات المرتبطة بالذكاء الاصطناعي ضمن تطبيق Django وNext.js، ودعمت معالجة المشكلات وتسليم العمل.' }
      ],
      stack: ['Python', 'Frappe', 'ERPNext', 'Django', 'Next.js']
    },
    {
      role: { en: 'Odoo Developer Intern', ar: 'متدرب تطوير Odoo' },
      company: { en: 'FlexOps', ar: 'FlexOps' },
      period: { en: 'Jul – Sep 2024', ar: 'تموز – أيلول 2024' },
      type: { en: 'Internship', ar: 'تدريب مهني' },
      points: [
        { en: 'Developed a quotation and coupon-management module to customize quotations and automate discount calculations within sales workflows.', ar: 'طوّرت وحدة لإدارة عروض الأسعار وقسائم الخصم، لتخصيص العروض وأتمتة حساب الخصومات ضمن إجراءات المبيعات.' }
      ],
      stack: ['Python', 'Odoo ORM', 'XML']
    }
  ],
  // Duplicate a project object to add a project. The first six appear on the home page.
  // repositoryUrl and url are optional; leave them empty for private work.
  // url is a live demo or project page, repositoryUrl is the source code link.
  projects: [
    {
      name: { en: 'AI-Powered Visual Content Automation Platform', ar: 'منصة أتمتة المحتوى المرئي بالذكاء الاصطناعي' },
      context: { en: 'iValue · Completed company project', ar: 'iValue · مشروع شركة مكتمل' },
      description: { en: 'Completed an internal workflow transforming real-estate images into marketing-video content through image analysis, AI prompting, voiceover scripts, captions and content automation.', ar: 'أنجزت سير عمل داخلياً يحوّل صور العقارات إلى محتوى فيديو تسويقي عبر تحليل الصور وتوجيه نماذج الذكاء الاصطناعي ونصوص التعليق الصوتي والتسميات وأتمتة المحتوى.' },
      stack: ['Image analysis', 'AI prompting', 'Content automation'], repositoryUrl: '', url: ''
    },
    {
      name: { en: 'Real-Time Cheating Detection System', ar: 'نظام رصد مؤشرات الغش في الوقت الفعلي' },
      context: { en: 'University graduation project', ar: 'مشروع تخرج جامعي' },
      description: { en: 'Built a Python computer-vision application using OpenCV, YOLOv8 and MediaPipe for real-time face, hand and gaze monitoring; developed a PyQt5 interface with SQLite storage and PDF reports via ReportLab.', ar: 'طوّرت تطبيق رؤية حاسوبية باستخدام Python وOpenCV وYOLOv8 وMediaPipe لمراقبة الوجه واليدين واتجاه النظر في الوقت الفعلي، مع واجهة PyQt5 وتخزين SQLite وتقارير PDF باستخدام ReportLab.' },
      stack: ['Python', 'OpenCV', 'YOLOv8', 'MediaPipe', 'PyQt5', 'SQLite', 'ReportLab'], repositoryUrl: '', url: ''
    }
  ],
  skills: [
    { name: { en: 'LLM engineering', ar: 'هندسة النماذج اللغوية' }, items: [{ en: 'LLM integration', ar: 'دمج النماذج اللغوية' }, 'RAG', 'Embeddings', { en: 'Prompt engineering', ar: 'هندسة الأوامر' }, { en: 'AI agents', ar: 'الوكلاء الذكيون' }, 'Milvus'] },
    { name: { en: 'Web & programming', ar: 'الويب والبرمجة' }, items: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'SQL', { en: 'Responsive interfaces', ar: 'واجهات متجاوبة' }] },
    { name: { en: 'Backend & databases', ar: 'الأنظمة الخلفية وقواعد البيانات' }, items: ['FastAPI', 'REST APIs', 'PostgreSQL', 'SQLite', { en: 'Validation', ar: 'التحقق من البيانات' }, { en: 'Automation', ar: 'الأتمتة' }] },
    { name: { en: 'AI & computer vision', ar: 'الذكاء الاصطناعي والرؤية الحاسوبية' }, items: ['OpenCV', 'YOLOv8', 'MediaPipe', 'scikit-learn', 'Pandas', 'Matplotlib'] },
    { name: { en: 'Enterprise development', ar: 'تطوير أنظمة المؤسسات' }, items: ['Frappe', 'ERPNext', 'Odoo ORM'] },
    { name: { en: 'Framework familiarity', ar: 'معرفة بأطر العمل' }, items: ['React fundamentals', 'Django', 'Next.js'] },
    { name: { en: 'Development tools', ar: 'أدوات التطوير' }, items: ['Git', 'GitHub', 'Linux', 'VS Code', 'ChatGPT', 'Claude'] }
  ],
  training: [
    {
      title: { en: 'AI in Action — Practical AI Engineering', ar: 'AI in Action — هندسة الذكاء الاصطناعي العملية' },
      provider: { en: 'Step by Step Academy · 80 hours · 30 sessions', ar: 'Step by Step Academy · 80 ساعة · 30 جلسة' },
      description: { en: 'Hands-on training in Python, FastAPI AI services, REST APIs, LLM integration and prompt engineering. Covered document ingestion, embeddings, RAG, Milvus, PostgreSQL and MinIO; practiced agent workflows, Langflow, MCP, Langfuse and LLM evaluation. Curriculum included an integrated capstone project.', ar: 'تدريب عملي على Python وخدمات FastAPI وREST APIs ودمج النماذج اللغوية وهندسة الأوامر. شمل معالجة المستندات والتضمينات وRAG وMilvus وPostgreSQL وMinIO، وتطبيقات على الوكلاء وLangflow وMCP وLangfuse وتقييم النماذج. تضمن المنهاج مشروعاً ختامياً متكاملاً.' }
    },
    {
      title: { en: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents', ar: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents' },
      provider: { en: 'Udemy · Ed Donner / Ligency · Completed', ar: 'Udemy · Ed Donner / Ligency · مكتمل' },
      description: { en: 'Coursework in LLM applications, retrieval-augmented generation, fine-tuning and agent workflows.', ar: 'دراسة تطبيقات النماذج اللغوية والتوليد المعزز بالاسترجاع والضبط الدقيق وسير عمل الوكلاء.' }
    },
    {
      title: { en: 'The Web Developer Bootcamp 2026', ar: 'The Web Developer Bootcamp 2026' },
      provider: { en: 'Udemy · Colt Steele · Completed', ar: 'Udemy · Colt Steele · مكتمل' },
      description: { en: 'Full-stack coursework covering HTML, CSS, JavaScript, React, Node.js, Express and MongoDB.', ar: 'دراسة تطوير الويب المتكامل باستخدام HTML وCSS وJavaScript وReact وNode.js وExpress وMongoDB.' }
    }
  ],
  // All interface labels and section headings are editable here too.
  ui: {
    // Decorative builder names and the accessible animation skip control.
    builders: [{ en: 'Draw', ar: 'رسم' }, { en: 'Write', ar: 'كتابة' }, { en: 'Paint', ar: 'تلوين' }],
    skipBuild: { en: 'Skip animation', ar: 'تجاوز الحركة' },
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
    experience: { en: 'Experience', ar: 'الخبرة العملية' },
    projects: { en: 'Selected projects', ar: 'مشاريع مختارة' },
    skills: { en: 'Technical skills', ar: 'المهارات التقنية' },
    training: { en: 'Training & courses', ar: 'التدريب والدورات' },
    contact: { en: 'Contact', ar: 'التواصل' },
    details: { en: 'Details', ar: 'التفاصيل' },
    allProjects: { en: 'All projects', ar: 'جميع المشاريع' },
    viewAllProjects: { en: 'View all projects', ar: 'عرض جميع المشاريع' },
    backHome: { en: 'Back to home', ar: 'العودة للرئيسية' },
    repository: { en: 'View on GitHub', ar: 'عرض المستودع على GitHub' },
    noProjects: { en: 'No projects to display yet.', ar: 'لا توجد مشاريع لعرضها حالياً.' },
    projectLink: { en: 'View project', ar: 'عرض المشروع' },
    top: { en: 'Back to top', ar: 'العودة للأعلى' },
    footer: { en: 'Personal portfolio', ar: 'الموقع المهني الشخصي' }
  }
};
