export type Language = "en" | "zh";

export interface PersonalInfo {
  name: string;
  title: Record<Language, string>;
  location: string;
  initials: string;
  description: Record<Language, string[]>;
  stats: {
    projectsShipped: string;
    yearsExperience: string;
    usersReached: string;
  };
}

export interface Project {
  title: string;
  description: Record<Language, string>;
  tags: string[];
  accent: string;
  year: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface NavItem {
  key: string;
  labelKey: string;
}

export const personalInfo: PersonalInfo = {
  name: "Alex Chen",
  title: {
    en: "Full-Stack Developer",
    zh: "全栈开发者",
  },
  location: "San Francisco",
  initials: "AC",
  description: {
    en: [
      "Crafting digital experiences at the intersection of design and engineering",
      "Building products that people love to use",
    ],
    zh: [
      "在设计与工程的交汇处打造数字体验",
      "构建用户喜爱的产品",
    ],
  },
  stats: {
    projectsShipped: "50+",
    yearsExperience: "8",
    usersReached: "3M+",
  },
};

export const projects: Project[] = [
  {
    title: "Lumina Dashboard",
    description: {
      en: "Real-time analytics platform with AI-powered insights and predictive modeling",
      zh: "实时分析平台,提供AI驱动的洞察和预测建模",
    },
    tags: ["React", "D3.js", "Python", "TensorFlow"],
    accent: "#00e5ff",
    year: "2024",
  },
  {
    title: "Meridian E-Commerce",
    description: {
      en: "Headless commerce solution processing 2M+ daily transactions",
      zh: "无头商务解决方案,日处理交易超200万笔",
    },
    tags: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    accent: "#ff3366",
    year: "2024",
  },
  {
    title: "Sonora Music Studio",
    description: {
      en: "Collaborative music production suite with real-time audio streaming",
      zh: "协作式音乐制作套件,支持实时音频流传输",
    },
    tags: ["WebAudio", "WebSocket", "Rust", "WASM"],
    accent: "#ffd700",
    year: "2023",
  },
  {
    title: "Vault Security Suite",
    description: {
      en: "Enterprise authentication platform with zero-knowledge cryptography",
      zh: "企业级身份验证平台,采用零知识加密技术",
    },
    tags: ["Go", "gRPC", "Kubernetes", "HashiCorp Vault"],
    accent: "#00e5ff",
    year: "2023",
  },
];

export const skills: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Kubernetes",
  "AWS",
  "GraphQL",
  "REST APIs",
  "WebSocket",
  "WebAssembly",
  "Rust",
  "Figma",
  "Three.js",
  "D3.js",
  "TensorFlow",
  "PyTorch",
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Dribbble", href: "#" },
];

export const navItems: NavItem[] = [
  { key: "about", labelKey: "nav.about" },
  { key: "work", labelKey: "nav.work" },
  { key: "skills", labelKey: "nav.skills" },
  { key: "contact", labelKey: "nav.contact" },
];

export const translations: Record<string, Record<Language, string>> = {
  // Nav
  "nav.about": { en: "About", zh: "关于" },
  "nav.work": { en: "Work", zh: "作品" },
  "nav.skills": { en: "Skills", zh: "技能" },
  "nav.contact": { en: "Contact", zh: "联系" },
  // Hero
  "hero.subtitle": { en: "Full-Stack Developer", zh: "全栈开发者" },
  "hero.desc1": { en: "design", zh: "设计" },
  "hero.desc2": { en: "engineering", zh: "工程" },
  "hero.viewWork": { en: "View Work", zh: "查看作品" },
  "hero.getInTouch": { en: "Get in Touch", zh: "联系我" },
  // Marquee
  "marquee.design": { en: "Design", zh: "设计" },
  "marquee.develop": { en: "Develop", zh: "开发" },
  "marquee.deploy": { en: "Deploy", zh: "部署" },
  // About
  "about.label": { en: "About", zh: "关于" },
  "about.title1": { en: "Building the web,", zh: "打造卓越网页," },
  "about.title2": { en: "one pixel at a time", zh: "精益求精" },
  "about.p1": {
    en: "Based in San Francisco, I'm a creative developer with 8+ years of experience building products that people love to use. My approach combines rigorous engineering with an eye for design — because great software should feel as good as it works.",
    zh: "我是一名位于旧金山的创意开发者,拥有8年以上打造用户喜爱产品的经验。我的方法将严谨的工程技术与设计眼光相结合——因为优秀的软件应该既好用又好看。",
  },
  "about.p2": {
    en: "Currently leading frontend architecture at a Series B startup, where I've scaled our design system to serve 3M+ users. Previously at Stripe and Airbnb, working on the interfaces that handle billions in transactions.",
    zh: "目前在一家B轮创业公司担任前端架构负责人,将设计系统扩展至服务300万以上用户。此前曾在Stripe和Airbnb工作,参与处理数十亿美元交易的界面开发。",
  },
  "about.projects": { en: "Projects Shipped", zh: "项目交付" },
  "about.years": { en: "Years Experience", zh: "年经验" },
  "about.users": { en: "Users Reached", zh: "用户覆盖" },
  // Work
  "work.label": { en: "Selected Work", zh: "精选作品" },
  "work.title": { en: "Recent Projects", zh: "近期项目" },
  // Skills
  "skills.label": { en: "Expertise", zh: "专业技能" },
  "skills.title": { en: "Tech Stack", zh: "技术栈" },
  "skills.desc": {
    en: "A curated collection of tools and technologies I use to bring ideas to life. From frontend frameworks to backend infrastructure, every piece serves a purpose.",
    zh: "我用来将创意变为现实的精选工具和技术集合。从前端框架到后端基础设施,每一个技术都有其用途。",
  },
  // Contact
  "contact.label": { en: "Get in Touch", zh: "联系我" },
  "contact.title": { en: "Let's Build", zh: "让我们一起" },
  "contact.title2": { en: "Something Great", zh: "创造卓越" },
  "contact.desc": {
    en: "Have a project in mind? I'm currently open to freelance opportunities and interesting collaborations.",
    zh: "有项目想法?我目前承接自由职业和有趣的合作项目。",
  },
  "contact.name": { en: "Name", zh: "姓名" },
  "contact.email": { en: "Email", zh: "邮箱" },
  "contact.subject": { en: "Subject", zh: "主题" },
  "contact.message": { en: "Message", zh: "留言" },
  "contact.send": { en: "Send Message", zh: "发送消息" },
  "contact.placeholder.name": { en: "John Doe", zh: "张三" },
  "contact.placeholder.email": { en: "john@example.com", zh: "zhang@example.com" },
  "contact.placeholder.subject": { en: "Project Inquiry", zh: "项目咨询" },
  "contact.placeholder.message": { en: "Tell me about your project...", zh: "请描述您的项目..." },
  // Footer
  "footer.copyright": { en: "© 2024 Alex Chen. Crafted with precision.", zh: "© 2024 Alex Chen. 精工打造。" },
};
