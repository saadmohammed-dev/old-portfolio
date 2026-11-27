export const CONTACT = {
  email: 'saadmohammed.dev@gmail.com',
  phone: '+201065643380',
  whatsapp: 'https://wa.me/201065643380',
  linkedin: 'https://www.linkedin.com/in/saad-mohammed-907330289/',
  github: 'https://github.com/Saadmohammed16',
};

export type Tech = 'HTML/CSS' | 'Bootstrap' | 'Tailwind' | 'JavaScript' | 'TypeScript' | 'React';
export const FILTERS: (Tech | 'All')[] = ['All', 'HTML/CSS', 'JavaScript', 'TypeScript', 'React', 'Bootstrap', 'Tailwind'];

export type Project = {
  id: string; name: string; featured: boolean; tech: Tech[]; stack: string[];
  img: string; live: string; repo: string; en: string; ar: string;
};
const GH = 'https://github.com/Saadmohammed16/';
const GP = 'https://saadmohammed16.github.io/';

export const PROJECTS: Project[] = [
  { id: 'freshcart', name: 'FreshCart', featured: true, tech: ['React', 'TypeScript', 'Tailwind', 'JavaScript', 'HTML/CSS'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'i18n AR/EN'], img: 'freshcart.jpg',
    live: 'https://ecommerce-react-seven-wheat.vercel.app', repo: GH + 'Ecommerce_React',
    en: 'E-commerce store with auth, products, cart, wishlist, checkout and orders. English and Arabic (RTL).',
    ar: 'متجر إلكتروني فيه تسجيل دخول، منتجات، سلة، مفضلة، دفع وطلبات. بالعربي والإنجليزي.' },
  { id: 'social', name: 'Social App', featured: true, tech: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS'],
    stack: ['React', 'TypeScript', 'TanStack Query', 'HeroUI', 'Zod'], img: 'social.jpg',
    live: 'https://social-app-omega-kohl.vercel.app', repo: GH + 'Social_app',
    en: 'Social media app with JWT auth, posts and forms validated with react-hook-form and zod.',
    ar: 'تطبيق سوشيال ميديا بتسجيل دخول JWT وبوستات وفورمز متراجعة بـ react-hook-form وzod.' },
  { id: 'adasa', name: 'Adasa', featured: true, tech: ['React', 'JavaScript', 'HTML/CSS'],
    stack: ['React', 'Vite', 'React Router', 'RTL'], img: 'adasa.jpg',
    live: 'https://adasa-react-sevr.vercel.app', repo: GH + 'Adasa_react',
    en: 'Arabic photography blog and learning site with a dark, animated design.',
    ar: 'موقع عربي لمدونة وتعليم التصوير بتصميم داكن وحركات ناعمة.' },
  { id: 'nutriplan', name: 'NutriPlan', featured: true, tech: ['JavaScript', 'HTML/CSS'],
    stack: ['JavaScript', 'REST APIs', 'Plotly', 'SweetAlert2'], img: 'nutriplan.jpg',
    live: GP + 'NutriPlan---Food-Nutrition-Fitness-Planner/', repo: GH + 'NutriPlan---Food-Nutrition-Fitness-Planner',
    en: 'Food, nutrition and fitness planner: recipes by cuisine, product scanner, food log and charts.',
    ar: 'مخطط أكل وتغذية ولياقة: وصفات حسب المطبخ، سكانر للمنتجات، سجل أكل ورسوم بيانية.' },
  { id: 'cosmos', name: 'COSMOS', featured: true, tech: ['JavaScript', 'HTML/CSS'],
    stack: ['JavaScript', 'NASA API', 'CSS'], img: 'cosmos.jpg',
    live: GP + 'COSMOS---Space-Dashboard/', repo: GH + 'COSMOS---Space-Dashboard',
    en: 'Space dashboard with the NASA picture of the day, launches and planets.',
    ar: 'داشبورد فضاء: صورة ناسا اليومية، الإطلاقات والكواكب.' },
  { id: 'kanban', name: 'Kanban Board', featured: true, tech: ['TypeScript', 'JavaScript', 'Tailwind', 'HTML/CSS'],
    stack: ['TypeScript', 'Tailwind', 'LocalStorage'], img: 'kanban.jpg',
    live: GP + 'Kanban-Board-Task-Manager/', repo: GH + 'Kanban-Board-Task-Manager',
    en: 'Task manager with To Do, In Progress and Completed columns.',
    ar: 'مدير مهام بأعمدة: للعمل، جاري، ومكتمل.' },

  { id: 'dinner', name: "What's For Dinner", featured: false, tech: ['JavaScript', 'Bootstrap', 'HTML/CSS'], stack: ['JavaScript', 'Bootstrap'], img: 'dinner.jpg',
    live: GP + 'What-s-For-Dinner/', repo: GH + 'What-s-For-Dinner', en: 'Recipe finder with ingredients, steps and nutrition.', ar: 'موقع وصفات بالمكونات والخطوات والقيم الغذائية.' },
  { id: 'contacthub', name: 'ContactHub', featured: false, tech: ['JavaScript', 'Bootstrap', 'HTML/CSS'], stack: ['JavaScript', 'Bootstrap'], img: 'contacthub.jpg',
    live: GP + 'ContactHub---Smart-Contact-Manager/', repo: GH + 'ContactHub---Smart-Contact-Manager', en: 'Contact manager with favorites and emergency contacts.', ar: 'مدير جهات اتصال بالمفضلة وجهات الطوارئ.' },
  { id: 'quizapp', name: 'QuizMaster', featured: false, tech: ['JavaScript', 'HTML/CSS'], stack: ['JavaScript', 'CSS'], img: 'quizapp.jpg',
    live: GP + 'QuizApp/', repo: GH + 'QuizApp', en: 'Quiz game with categories, difficulty levels and scoring.', ar: 'لعبة كويز بتصنيفات ومستويات صعوبة ونتيجة.' },
  { id: 'clarity', name: 'Clarity', featured: false, tech: ['Bootstrap', 'Tailwind', 'HTML/CSS'], stack: ['HTML', 'Bootstrap', 'Tailwind'], img: 'clarity.jpg',
    live: GP + 'Clarity---Digital-Solutions-Platform/', repo: GH + 'Clarity---Digital-Solutions-Platform', en: 'Landing page for a digital solutions platform.', ar: 'صفحة هبوط لمنصة حلول رقمية.' },
  { id: 'games', name: 'GameArena', featured: false, tech: ['Bootstrap', 'HTML/CSS'], stack: ['HTML', 'Bootstrap'], img: 'games.jpg',
    live: GP + 'Games-website/', repo: GH + 'Games-website', en: 'Gaming and eSports landing page.', ar: 'صفحة هبوط للألعاب والإي سبورتس.' },
  { id: 'mudabbir', name: 'Mudabbir Dashboard', featured: false, tech: ['HTML/CSS'], stack: ['HTML', 'CSS', 'RTL'], img: 'mudabbir.jpg',
    live: GP + 'mudabbir-dashboard/', repo: GH + 'mudabbir-dashboard', en: 'Arabic personal finance dashboard (RTL).', ar: 'داشبورد مالي عربي (RTL).' },
  { id: 'fitcore', name: 'FitCore Gym', featured: false, tech: ['HTML/CSS'], stack: ['HTML', 'CSS'], img: 'fitcore.jpg',
    live: GP + 'FitCore-Gym/', repo: GH + 'FitCore-Gym', en: 'Gym website landing page.', ar: 'صفحة هبوط لجيم.' },
  { id: 'dji', name: 'DJI Mavic 4 Pro', featured: false, tech: ['HTML/CSS'], stack: ['HTML', 'CSS'], img: 'dji.jpg',
    live: GP + 'DJI-Mavic-4-Pro-The-Ultimate-Drone/', repo: GH + 'DJI-Mavic-4-Pro-The-Ultimate-Drone', en: 'Product page for a drone.', ar: 'صفحة منتج لدرون.' },
  { id: 'uxblog', name: 'The UX Review', featured: false, tech: ['HTML/CSS'], stack: ['HTML', 'CSS'], img: 'uxblog.jpg',
    live: GP + 'The-UX-Review-Blog/', repo: GH + 'The-UX-Review-Blog', en: 'Blog layout about UX.', ar: 'تصميم مدونة عن تجربة المستخدم.' },
];

export const SKILLS = [
  { en: 'Languages', ar: 'اللغات', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Sass'] },
  { en: 'Frameworks & Libraries', ar: 'الفريمورك والمكتبات', items: ['React', 'Next.js', 'Bootstrap', 'Tailwind CSS'] },
  { en: 'Tools & Practices', ar: 'الأدوات والممارسات', items: ['Git & GitHub', 'Vite', 'REST APIs', 'Responsive Design', 'RTL / i18n'] },
];

export const T = {
  en: {
    nav: ['Home', 'About', 'Skills', 'Projects', 'Contact'],
    hello: 'Hi, I am', role: 'Frontend Developer',
    tagline: 'I build fast, responsive web apps with React and Next.js.',
    cta1: 'See my work', cta2: 'Contact me',
    aboutT: 'About me',
    about: [
      'I am a frontend developer working with React and Next.js. I build clean, responsive interfaces and connect them to real APIs.',
      'I learned frontend at Route Academy and since then I have shipped e-commerce, social, dashboard and content projects, in English and Arabic (RTL).',
    ],
    stats: [['25+', 'Projects on GitHub'], ['6', 'Featured apps'], ['AR / EN', 'Bilingual UIs']],
    skillsT: 'Skills', projectsT: 'Projects', featured: 'Featured projects', others: 'More projects',
    live: 'Live Demo', code: 'GitHub', contactT: "Let's work together",
    contactP: 'Open to frontend roles and freelance projects. Send me a message.',
    allGh: 'See all my projects on GitHub', email: 'Email', phone: 'Phone', rights: 'Built with Next.js and Tailwind.',
    filterAll: 'All',
    hint: 'Scroll to move through the projects', simple: 'Simple view', view3d: '3D view', prev: 'Previous', next: 'Next', allProjects: 'All projects',
  },
  ar: {
    nav: ['الرئيسية', 'نبذة عني', 'المهارات', 'المشاريع', 'تواصل معي'],
    hello: 'أهلاً، أنا', role: 'مطور واجهات أمامية',
    tagline: 'بعمل تطبيقات ويب سريعة ومتجاوبة بـ React وNext.js.',
    cta1: 'شوف أعمالي', cta2: 'تواصل معي',
    aboutT: 'نبذة عني',
    about: [
      'أنا مطور واجهات أمامية بشتغل بـ React وNext.js. بعمل واجهات نظيفة ومتجاوبة وببطها بـ APIs حقيقية.',
      'اتعلمت الفرونت إند في روت أكاديمي، ومن وقتها عملت مشاريع متاجر وسوشيال وداشبورد ومحتوى، بالعربي والإنجليزي (RTL).',
    ],
    stats: [['+25', 'مشروع على GitHub'], ['6', 'مشاريع مميزة'], ['عربي / EN', 'واجهات بلغتين']],
    skillsT: 'المهارات', projectsT: 'المشاريع', featured: 'مشاريع مميزة', others: 'مشاريع تانية',
    live: 'لايف ديمو', code: 'GitHub', contactT: 'يلا نشتغل مع بعض',
    contactP: 'متاح لوظائف فرونت إند ومشاريع فريلانس. ابعتلي رسالة.',
    allGh: 'شوف كل مشاريعي على GitHub', email: 'الإيميل', phone: 'الموبايل', rights: 'مبني بـ Next.js وTailwind.',
    filterAll: 'الكل',
    hint: 'اسكرول عشان تتنقل بين المشاريع', simple: 'عرض بسيط', view3d: 'عرض 3D', prev: 'السابق', next: 'التالي', allProjects: 'كل المشاريع',
  },
};
