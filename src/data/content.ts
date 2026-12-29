export const SKILLS = [
  { name: 'HTML', icon: 'devicon-html5-plain colored' },
  { name: 'CSS', icon: 'devicon-css3-plain colored' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
  { name: 'Python', icon: 'devicon-python-plain colored' },
  { name: 'Java', icon: 'devicon-java-plain colored' },
  { name: 'C#', icon: 'devicon-csharp-plain colored' },
  { name: 'PHP', icon: 'devicon-php-plain colored' },
  { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
  { name: 'Firebase', icon: 'devicon-firebase-plain colored' },
  { name: 'Flutter', icon: 'devicon-flutter-plain colored' },
  { name: 'ASP.NET', icon: 'devicon-dot-net-plain colored' },
  { name: 'Next.js', icon: 'devicon-nextjs-plain colored' },
  { name: 'Git', icon: 'devicon-git-plain colored' },
  { name: 'GitHub', icon: 'devicon-github-original' },
  { name: 'VS Code', icon: 'devicon-vscode-plain colored' },
  { name: 'Vite + TS', icon: 'devicon-vite-plain colored' },
];

export const PROJECTS = [
  {
    index: '01',
    category: 'WEB APPLICATION',
    file: 'books_villa',
    title: 'BooksVilla',
    description: 'A responsive book discovery website where users can browse books and explore categories.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Live Demo ↗', href: 'https://samrrakhalid25.github.io/BooksVilla/' },
      { label: 'GitHub →', href: 'https://github.com/samrrakhalid25/BooksVilla' },
    ],
    wip: false,
    accent: '#00C8FF',
  },
  {
    index: '02',
    category: 'MOBILE & AI',
    file: 'sign_detect',
    title: 'Sign Language Detection System',
    description: 'Real-time sign language recognition system using Flutter, Firebase and MediaPipe.',
    tags: ['Flutter', 'Firebase', 'MediaPipe'],
    links: [],
    wip: true,
    accent: '#9B5CFF',
  },
  {
    index: '03',
    category: 'MANAGEMENT SYSTEM',
    file: 'orders_app',
    title: 'Order Management System',
    description: 'A responsive system for managing customer orders, tracking status, and keeping records organized through a clean interface.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    links: [],
    wip: false,
    accent: '#7EA8FF',
  },
];

export const STAGES = [
  { key: 'intro', label: 'INTRO', zone: 'DIGITAL VOID', mid: 0.05 },
  { key: 'studio', label: 'STUDIO', zone: 'ENTERING WORKSPACE', mid: 0.22 },
  { key: 'about', label: 'ABOUT', zone: 'HOLO DECK', mid: 0.38 },
  { key: 'skills', label: 'SKILLS', zone: 'MONITOR UPLINK', mid: 0.55 },
  { key: 'work', label: 'WORK', zone: 'PROJECT SHOWCASE', mid: 0.72 },
  { key: 'contact', label: 'CONTACT', zone: 'TERMINAL', mid: 0.94 },
];

export const CONTACT = {
  email: 'samrrakhalid2005@gmail.com',
  github: 'https://github.com/samrrakhalid25',
  githubLabel: 'github.com/samrrakhalid25',
  phone: '+92 316 2583914',
};
