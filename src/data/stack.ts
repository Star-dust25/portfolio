import type { SkillCategory } from '../types/portfolio';

export const stack: SkillCategory[] = [
  {
    id: 'core',
    label: { es: 'Stack principal', en: 'Core stack' },
    skills: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Angular', icon: 'angular' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL' },
    ],
  },
  {
    id: 'applied',
    label: { es: 'Aplicado en proyectos', en: 'Applied in projects' },
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI' },
      { name: 'Go', icon: 'golang' },
      { name: 'React', icon: 'react' },
      { name: 'SvelteKit' },
      { name: 'Astro', icon: 'astro' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Electron' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
  {
    id: 'infra',
    label: { es: 'Infraestructura y datos', en: 'Infrastructure & data' },
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitHub Actions' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Excel & Power BI' },
    ],
  },
];
